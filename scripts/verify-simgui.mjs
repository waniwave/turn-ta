import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const full = path.join(ROOT, rel);
  if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
});

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));
if (!chromePath) throw new Error('Chrome or Edge executable not found');

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}/`;

const consoleErrors = [];
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

try {
  // ===== 1. Desktop Verification (HTTP) =====
  const ctxDesktop = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    acceptDownloads: true,
  });
  const page = await ctxDesktop.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[desktop] ${msg.text()}`);
  });
  page.on('pageerror', (err) => consoleErrors.push(`[desktop pageerror] ${String(err)}`));

  await page.goto(`${baseUrl}sim.html`, { waitUntil: 'networkidle' });

  // Verify required versions & controls exist
  const exp02Opts = await page.locator('select[data-exp-version="exp02"] option').allTextContents();
  const exp03Opts = await page.locator('select[data-exp-version="exp03"] option').allTextContents();
  if (!exp02Opts.some((t) => t.includes('v0.2')) || !exp02Opts.some((t) => t.includes('v0.3.2'))) {
    throw new Error(`Missing exp02 versions: ${JSON.stringify(exp02Opts)}`);
  }
  if (!exp03Opts.some((t) => t.includes('v0.1')) || !exp03Opts.some((t) => t.includes('v0.3.2'))) {
    throw new Error(`Missing exp03 versions: ${JSON.stringify(exp03Opts)}`);
  }
  console.log('[OK] Version dropdowns verified:', { exp02: exp02Opts.length, exp03: exp03Opts.length });

  // Test 1: Standard preset (3x5), 100 games, efficient_strong(v1) vs efficient_strong(v0)
  await page.click('button[data-format-preset="standard"]');
  await page.selectOption('#sel-cpu-a', 'efficient_strong');
  await page.selectOption('#sel-weights-a', 'weights-v1');
  await page.selectOption('#sel-cpu-b', 'efficient_strong');
  await page.selectOption('#sel-weights-b', 'weights-v0');
  await page.click('button[data-games-preset="100"]');
  await page.click('#btn-run-sim');

  await page.waitForSelector('#sim-results', { timeout: 60000 });
  await page.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 60000 },
  );

  const stdLog = await page.locator('#sim-log-output').inputValue();
  if (
    !stdLog.includes('meta | run_info | 実行条件 |') ||
    !stdLog.includes('board=3x5') ||
    !stdLog.includes('cpu_a=efficient_strong(weights-v1)') ||
    !stdLog.includes('cpu_b=efficient_strong(weights-v0)') ||
    !stdLog.includes('games=100/100')
  ) {
    throw new Error(`Standard log validation failed:\n${stdLog.slice(0, 500)}`);
  }
  console.log('[OK] Standard preset (3x5) 100 games completed & log verified');

  // Test .log download button
  const downloadPromise = page.waitForEvent('download');
  await page.click('#btn-download-log');
  const download = await downloadPromise;
  const suggestedName = download.suggestedFilename();
  if (!suggestedName.endsWith('.log')) {
    throw new Error(`Expected .log download filename, got: ${suggestedName}`);
  }
  console.log('[OK] .log download verified:', suggestedName);

  // Test Copy button
  await page.click('#btn-copy-log');
  const copyFeedback = await page.locator('#copy-feedback').textContent();
  if (!copyFeedback || !copyFeedback.includes('コピー')) {
    throw new Error(`Copy feedback missing: ${copyFeedback}`);
  }
  console.log('[OK] Copy button feedback verified:', copyFeedback);

  // Capture desktop screenshot
  await page.screenshot({ path: path.join(OUT_DIR, 'simgui-desktop-results.png'), fullPage: true });

  // Test 2: Big Match preset (7x7, 50T) + historical versions (exp02 v0.2 & exp03 v0.1) + normal vs human_strong
  await page.click('button[data-format-preset="big_50t"]');
  await page.selectOption('select[data-exp-version="exp02"]', 'v0.2');
  await page.selectOption('select[data-exp-version="exp03"]', 'v0.1');
  await page.selectOption('#sel-cpu-a', 'human_strong');
  await page.selectOption('#sel-cpu-b', 'normal');
  await page.click('button[data-games-preset="100"]');
  await page.click('#btn-run-sim');
  await page.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 60000 },
  );

  const bigLog = await page.locator('#sim-log-output').inputValue();
  if (
    !bigLog.includes('board=7x7') ||
    !bigLog.includes('pool=15') ||
    !bigLog.includes('picks=5') ||
    !bigLog.includes('reserve=2') ||
    !bigLog.includes('exp02@v0.2') ||
    !bigLog.includes('exp03@v0.1') ||
    !bigLog.includes('card | spicy_thali | カード成績[激辛ターリー] | 弾=exp02@v0.2, 区分=要注意, HP=5') ||
    !bigLog.includes('card | crow_pigeon_turf | カード成績[カラスとハトの縄張り争い] | 弾=exp03@v0.1, 区分=対策, HP=5')
  ) {
    throw new Error(`Big Match + Historical log validation failed:\n${bigLog.slice(0, 1200)}`);
  }
  console.log('[OK] Big Match (7x7) + Historical versions (exp02@v0.2, exp03@v0.1) verified');

  // Test 3: Benchmark 1,000 games of efficient_strong on Standard 3x5 in browser Web Worker Pool
  await page.click('button[data-format-preset="standard"]');
  await page.click('#btn-versions-latest');
  await page.selectOption('#sel-cpu-a', 'efficient_strong');
  await page.selectOption('#sel-cpu-b', 'efficient_strong');
  await page.click('button[data-games-preset="1000"]');
  const tBench0 = Date.now();
  await page.click('#btn-run-sim');
  await page.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 120000 },
  );
  const benchMs = Date.now() - tBench0;
  const est25kSec = ((benchMs / 1000) * 25).toFixed(1);
  console.log(`[OK] Browser Worker Pool benchmark: 1,000 games (3x5 efficient_strong) = ${(benchMs / 1000).toFixed(2)}s (extrapolated 25,000 games ≈ ${est25kSec}s)`);

  // Test 4: Abort button during 25,000-game run
  await page.click('button[data-games-preset="25000"]');
  await page.click('#btn-run-sim');
  await page.waitForTimeout(600);
  await page.click('#btn-abort-sim');
  await page.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 10000 },
  );
  console.log('[OK] Abort button stopped 25,000-game run cleanly');
  await ctxDesktop.close();

  // ===== 2. Mobile Viewport Verification (375x812) =====
  const ctxMobile = await browser.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 2,
  });
  const mPage = await ctxMobile.newPage();
  mPage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[mobile] ${msg.text()}`);
  });
  mPage.on('pageerror', (err) => consoleErrors.push(`[mobile pageerror] ${String(err)}`));

  await mPage.goto(`${baseUrl}sim.html`, { waitUntil: 'networkidle' });
  const overflowBefore = await mPage.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflowBefore > 2) {
    throw new Error(`Mobile horizontal overflow before run: ${overflowBefore}px`);
  }
  await mPage.selectOption('#sel-cpu-a', 'human_strong');
  await mPage.selectOption('#sel-cpu-b', 'human_strong');
  await mPage.click('button[data-games-preset="100"]');
  await mPage.click('#btn-run-sim');
  await mPage.waitForSelector('#sim-results', { timeout: 60000 });
  await mPage.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 60000 },
  );
  const overflowAfter = await mPage.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflowAfter > 2) {
    throw new Error(`Mobile horizontal overflow after run: ${overflowAfter}px`);
  }
  await mPage.screenshot({ path: path.join(OUT_DIR, 'simgui-mobile.png'), fullPage: false });
  console.log('[OK] Mobile viewport (375x812) verified: 0 overflow, 100-game run & results OK');
  await ctxMobile.close();

  // ===== 3. file:// Direct Open Check (Blob Web Worker fallback) =====
  const ctxFile = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const fPage = await ctxFile.newPage();
  fPage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[file://] ${msg.text()}`);
  });
  fPage.on('pageerror', (err) => consoleErrors.push(`[file:// pageerror] ${String(err)}`));

  const fileUrl = `file:///${ROOT.replace(/\\/g, '/')}/sim.html`;
  await fPage.goto(fileUrl, { waitUntil: 'load' });
  await fPage.selectOption('#sel-cpu-a', 'normal');
  await fPage.selectOption('#sel-cpu-b', 'normal');
  await fPage.click('button[data-games-preset="100"]');
  await fPage.click('#btn-run-sim');
  await fPage.waitForSelector('#sim-results', { timeout: 30000 });
  await fPage.waitForFunction(
    () => !document.getElementById('btn-run-sim')?.hasAttribute('disabled'),
    { timeout: 30000 },
  );
  console.log('[OK] file:// direct open + Blob Web Worker Pool verified');
  await ctxFile.close();

  // ===== 4. Main Game Title Screen Untouched Check (No link to sim.html) =====
  const ctxMain = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mainPage = await ctxMain.newPage();
  mainPage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[main index.html] ${msg.text()}`);
  });
  mainPage.on('pageerror', (err) => consoleErrors.push(`[main pageerror] ${String(err)}`));
  await mainPage.goto(`${baseUrl}index.html`, { waitUntil: 'networkidle' });
  const hasSimLink = await mainPage.evaluate(() => {
    return document.body.innerHTML.includes('sim.html');
  });
  if (hasSimLink) {
    throw new Error('Main game UI must NOT link to sim.html!');
  }
  console.log('[OK] Main game index.html verified: 0 errors, no link to sim.html');
  await ctxMain.close();

  if (consoleErrors.length > 0) {
    throw new Error(`Console/page errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log('ALL SIMULATOR GUI E2E CHECKS PASSED (0 console errors)');
} finally {
  await browser.close();
  server.close();
}
