import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { chooseCpuAction } from '../src/engine/index.ts';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'screenshots', 'graphics-update');
fs.mkdirSync(OUT_DIR, { recursive: true });
const HAS_STORY_BGM = fs.existsSync(path.join(ROOT, 'assets/audio/bgm-story.mp3'));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.map': 'application/json',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.join(ROOT, rel);
      if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));
if (!chromePath) throw new Error('Chrome or Edge executable not found');

const { server, url } = await startStaticServer();
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

const consoleErrors = [];
const capturedScreenshots = [];

function attachErrorTrap(page, label) {
  page.on('pageerror', (err) => consoleErrors.push(`${label} pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const locUrl = msg.location()?.url || '';
      if (!HAS_STORY_BGM && locUrl.includes('bgm-story.mp3')) return;
      consoleErrors.push(`${label} console.error: ${msg.text()} (${locUrl})`);
    }
  });
}

async function snap(page, resTag, name) {
  const filename = `${resTag}-${name}.png`;
  const full = path.join(OUT_DIR, filename);
  await page.screenshot({ path: full, fullPage: false });
  capturedScreenshots.push(`screenshots/graphics-update/${filename}`);
}

async function runFullScreenSweep(page, width, height, resTag) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(150);

  // 1. Title Screen
  await page.evaluate(() => window.__TURN_TA__.navigate('title'));
  await page.waitForTimeout(180);
  await snap(page, resTag, '01-title');

  // 2. Draft Screen (rich 9-card pool with enemy & player picks + hover preview check)
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'draft',
      mode: 'cpu',
      expansionIds: ['exp01', 'exp02', 'exp03'],
      initialPool: ['ham', 'wani', 'maap', 'soutou', 'turmeric_rice', 'spicy_thali', 'onomatopoeia_gamer', 'crouching_mp', 'one_frame_chance'],
      pool: ['maap', 'soutou', 'turmeric_rice', 'spicy_thali', 'onomatopoeia_gamer', 'crouching_mp', 'one_frame_chance'],
      picks: { A: ['wani'], B: ['ham'] },
      draftFirst: 'B',
      pickTurn: 'A',
      battleFirst: 'A',
      units: [],
      traps: [],
      log: ['ドラフト先手: CPU（バトル後攻）／バトル先攻: あなた', 'CPUが「宝石をちりばめた生ハーム」を獲得', 'あなたが「ワニ（本物）」を獲得'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(150);
  // Hover over 'turmeric_rice' to verify permanent right inspector updates on hover!
  await page.locator('.draft-card[data-card-id="turmeric_rice"]').hover();
  await page.waitForTimeout(120);
  const draftCheck = await page.evaluate(() => ({
    inspectedCard: document.querySelector('[data-inspector-card-id]')?.getAttribute('data-inspector-card-id'),
    hasMoveDiagram: Boolean(document.querySelector('.pc-right-inspector .move-diagram-lg')),
    hasRangeDiagram: Boolean(document.querySelector('.pc-right-inspector .range-preview-svg')),
    enemyPickedStamped: Boolean(document.querySelector('.draft-card.picked-enemy .picked-stamp')),
    poolCount: document.querySelectorAll('.draft-card').length,
  }));
  if (
    draftCheck.inspectedCard !== 'turmeric_rice' ||
    !draftCheck.hasMoveDiagram ||
    !draftCheck.hasRangeDiagram ||
    !draftCheck.enemyPickedStamped ||
    draftCheck.poolCount !== 9
  ) {
    throw new Error(`[${resTag}] Draft check failed: ${JSON.stringify(draftCheck)}`);
  }
  await snap(page, resTag, '02-draft');

  // 3. Battle Screen (3-column PC layout, permanent banzuke + erosion + damage predictions + hover check)
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 14,
      turnCount: 26,
      turnSide: 'A',
      battleFirst: 'A',
      expansionIds: ['exp01', 'exp02', 'exp03'],
      picks: { A: ['spicy_thali', 'turmeric', 'one_frame_chance'], B: ['maap', 'karaage', 'ham'] },
      reserve: { A: 'one_frame_chance', B: 'ham' },
      units: [
        { uid: 'a1', cardId: 'spicy_thali', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'turmeric', side: 'A', x: 1, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'maap', side: 'B', x: 0, y: 1, hp: 3, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'karaage', side: 'B', x: 2, y: 1, hp: 3, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      comboState: {
        A: { initiatorUid: 'a2', initiatorCardId: 'turmeric', targetUids: ['b1'], turnCount: 25 },
        B: null,
      },
      traps: [],
      log: ['第13巡 終了：最後列に侵食-1', '第14巡 開始：2列目まで侵食拡大！', 'ターメリックがマープに連繋マークを付与', '第14巡 あなたの手番'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(150);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(120);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(120);
  // Hover over enemy b1 while a1 remains selected -> right panel previews b1 without clearing a1's predictions!
  await page.locator('.piece-wrap[data-uid="b1"]').hover();
  await page.waitForTimeout(120);
  const battleCheck = await page.evaluate(() => ({
    hasLeftBanzuke: Boolean(document.querySelector('.pc-left-banzuke')),
    hasErosionHud: Boolean(document.querySelector('.pc-left-banzuke .erosion-hud')),
    hasRightInspector: Boolean(document.querySelector('.pc-right-inspector .pc-inspector-card')),
    hasMoveDiagram: Boolean(document.querySelector('.pc-right-inspector .move-diagram-lg')),
    hasRangeDiagram: Boolean(document.querySelector('.pc-right-inspector .range-preview-svg')),
    hasLog: Boolean(document.querySelector('.pc-right-inspector .desktop-log')),
    hoveredCard: document.querySelector('[data-inspector-card-id]')?.getAttribute('data-inspector-card-id'),
    predBadges: document.querySelectorAll('.cell-pred-badge').length,
  }));
  if (
    !battleCheck.hasLeftBanzuke ||
    !battleCheck.hasErosionHud ||
    !battleCheck.hasRightInspector ||
    !battleCheck.hasMoveDiagram ||
    !battleCheck.hasRangeDiagram ||
    !battleCheck.hasLog ||
    battleCheck.hoveredCard !== 'maap' ||
    battleCheck.predBadges === 0
  ) {
    throw new Error(`[${resTag}] Battle check failed: ${JSON.stringify(battleCheck)}`);
  }
  await snap(page, resTag, '03-battle');

  // 4. Match Select Screen
  await page.evaluate(() => window.__TURN_TA__.navigate('match-select'));
  await page.waitForTimeout(150);
  await snap(page, resTag, '04-match-select');

  // 5. Card Dex Screen (Sortable Table + Hover Preview)
  await page.evaluate(() => window.__TURN_TA__.navigate('dex'));
  await page.waitForTimeout(160);
  await page.locator('.dex-sort-btn[data-value="hp"]').click();
  await page.waitForTimeout(100);
  await page.locator('.dex-table-row').nth(2).hover();
  await page.waitForTimeout(100);
  const dexCheck = await page.evaluate(() => ({
    rowCount: document.querySelectorAll('.dex-table-row').length,
    hasPreviewMove: Boolean(document.querySelector('[data-dex-preview-slot="1"] .move-diagram-lg')),
    hasPreviewRange: Boolean(document.querySelector('[data-dex-preview-slot="1"] .range-preview-svg')),
  }));
  if (dexCheck.rowCount !== 54 || !dexCheck.hasPreviewMove || !dexCheck.hasPreviewRange) {
    throw new Error(`[${resTag}] Dex table check failed: ${JSON.stringify(dexCheck)}`);
  }
  await snap(page, resTag, '05-dex-table');

  // 6. Settings Screen
  await page.evaluate(() => window.__TURN_TA__.navigate('settings'));
  await page.waitForTimeout(140);
  await snap(page, resTag, '06-settings');

  // 7. Story Select Screen
  await page.evaluate(() => window.__TURN_TA__.navigate('story-select'));
  await page.waitForTimeout(140);
  await snap(page, resTag, '07-story-select');

  // 8. Story ADV Screen (Event Illustration + Large Dialogue)
  await page.evaluate(() => window.__TURN_TA__.openStoryEpisode(1, 'intro', 1));
  await page.waitForTimeout(260);
  await snap(page, resTag, '08-story-adv');

  // 9. Tutorial Dojo Select + Interactive Lesson
  await page.evaluate(() => window.__TURN_TA__.navigate('tutorial-dojo'));
  await page.waitForTimeout(140);
  await snap(page, resTag, '09-tutorial-dojo-select');

  await page.evaluate(() => window.__TURN_TA__.startTutorialLessonForTest('chougou'));
  await page.waitForTimeout(160);
  await snap(page, resTag, '10-tutorial-dojo-lesson');

  // 10. Challenge Select + Challenge Mode Gameplay (with Hint revealed!)
  await page.evaluate(() => window.__TURN_TA__.navigate('challenge-select'));
  await page.waitForTimeout(160);
  await snap(page, resTag, '11-challenge-select');

  await page.evaluate(() => window.__TURN_TA__.startChallengeForTest('exp03-21'));
  await page.waitForTimeout(160);
  await page.locator('[data-action="challenge-hint"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-action="challenge-hint"]').click();
  await page.waitForTimeout(120);
  await snap(page, resTag, '12-challenge-play-hint');
}

async function playOneOnlineGame(hostPage, guestPage) {
  await hostPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'draft', { timeout: 15000 });
  await guestPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'draft', { timeout: 15000 });
  for (let i = 0; i < 6; i++) {
    const hSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
    const active = hSt.pickTurn === 'A' ? hostPage : guestPage;
    const other = hSt.pickTurn === 'A' ? guestPage : hostPage;
    const nextCid = hSt.pool[0];
    await active.locator(`.draft-card[data-card-id="${nextCid}"]`).click();
    await active.locator('[data-action="confirm-draft-pick"]').click();
    await other.waitForFunction(
      (len) => window.__TURN_TA__.getState().pool.length === len,
      hSt.pool.length - 1,
      { timeout: 12000 },
    );
  }
  await hostPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 12000 });
  await guestPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 12000 });
  for (let p = 0; p < 2; p++) {
    const curSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
    const active = curSt.placeTurn === 'A' ? hostPage : guestPage;
    const other = curSt.placeTurn === 'A' ? guestPage : hostPage;
    await active.locator('[data-action="auto-fill-place"]').click();
    await active.waitForTimeout(50);
    await active.locator('[data-action="commit-placement"]').click();
    if (p === 0) {
      await other.waitForFunction(
        (side) => window.__TURN_TA__.getState().placeTurn === side,
        curSt.placeTurn === 'A' ? 'B' : 'A',
        { timeout: 12000 },
      );
    } else {
      await other.waitForFunction(() => window.__TURN_TA__.getState().phase === 'battle', { timeout: 12000 });
    }
  }
  for (let guard = 0; guard < 220; guard++) {
    const hSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
    if (hSt.phase === 'end') break;
    const actor = hSt.turnSide;
    const active = actor === 'A' ? hostPage : guestPage;
    const other = actor === 'A' ? guestPage : hostPage;
    const act = chooseCpuAction(hSt, actor, 'normal');
    await active.evaluate((a) => window.__TURN_TA__.dispatchForTest(a), act);
    await other.waitForFunction(
      (tc) => window.__TURN_TA__.getState().turnCount >= tc || window.__TURN_TA__.getState().phase === 'end',
      hSt.turnCount + 1,
      { timeout: 12000 },
    );
  }
  await hostPage.waitForSelector('[data-result-overlay="1"]', { timeout: 10000 });
  await guestPage.waitForSelector('[data-result-overlay="1"]', { timeout: 10000 });
  const hOn = await hostPage.evaluate(() => window.__TURN_TA__.getOnlineState());
  return hOn.series;
}

try {
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await ctx.newPage();
  attachErrorTrap(page, 'PC');
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);

  // Full screen sweeps at 1920x1080 AND 1366x768
  await runFullScreenSweep(page, 1920, 1080, '1920x1080');
  await runFullScreenSweep(page, 1366, 768, '1366x768');

  // Verify Challenge Mode live solve + localStorage clear persistence!
  await page.evaluate(() => window.__TURN_TA__.startChallengeForTest('exp01-01'));
  await page.waitForTimeout(120);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(80);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(80);
  await page.locator('[data-cell-active="1,1"]').click();
  await page.waitForSelector('[data-challenge-banner="won"]', { timeout: 5000 });
  const chCleared = await page.evaluate(() => window.__TURN_TA__.getChallengeState().cleared);
  if (!chCleared.includes('exp01-01')) {
    throw new Error(`Challenge clear persistence failed: ${JSON.stringify(chCleared)}`);
  }
  console.log('[Verify] Challenge Mode live solve & localStorage clear persistence PASSED!');

  // Verify Tutorial Dojo live completion + localStorage persistence!
  await page.evaluate(() => window.__TURN_TA__.startTutorialLessonForTest('special'));
  await page.waitForTimeout(120);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(80);
  await page.locator('[data-cell-move="0,2"]').click();
  await page.waitForSelector('.mode-top-banner.is-dojo.is-won', { timeout: 5000 });
  const dojoCleared = await page.evaluate(() => window.__TURN_TA__.getTutorialDojoState().cleared);
  if (!dojoCleared.includes('special')) {
    throw new Error(`Tutorial Dojo persistence failed: ${JSON.stringify(dojoCleared)}`);
  }
  console.log('[Verify] Tutorial Dojo live lesson completion & persistence PASSED!');

  // Verify Arcade Record Card PNG export still works cleanly!
  await page.evaluate(() => {
    window.__TURN_TA__.openArcadeForTest(true, 42);
    window.__TURN_TA__.finishArcadeToResultForTest(true);
  });
  await page.waitForTimeout(180);
  const pngCheck = await page.evaluate(async () => {
    const res = await window.__TURN_TA__.generateArcadeImageForTest();
    return res ? { type: res.blob?.type ?? '', size: res.blob?.size ?? 0, filename: res.filename ?? '' } : null;
  });
  if (!pngCheck || pngCheck.type !== 'image/png' || pngCheck.size < 5000) {
    throw new Error(`Arcade PNG export regression: ${JSON.stringify(pngCheck)}`);
  }
  console.log(`[Verify] Arcade Record Card PNG output PASSED (${pngCheck.filename}, ${pngCheck.size} bytes)!`);

  // Verify Mobile Fallback (390x844) loads and navigates cleanly without errors
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.__TURN_TA__.navigate('title'));
  await page.waitForTimeout(120);
  await page.locator('[data-action="open-challenge-select"]').click();
  await page.waitForTimeout(120);
  console.log('[Verify] Mobile fallback (390x844) operability PASSED!');
  await ctx.close();

  // Verify Online 2-Tab BO3 Complete Match on PC Viewport!
  const hostCtx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const guestCtx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const hostPage = await hostCtx.newPage();
  const guestPage = await guestCtx.newPage();
  attachErrorTrap(hostPage, 'OnlineHost');
  attachErrorTrap(guestPage, 'OnlineGuest');

  await hostPage.goto(url, { waitUntil: 'networkidle' });
  await guestPage.goto(url, { waitUntil: 'networkidle' });

  await hostPage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
  await hostPage.locator('[data-action="open-online-host"]').click();
  await hostPage.waitForSelector('[data-room-code]', { timeout: 20000 });
  const roomCode = await hostPage.locator('[data-room-code]').getAttribute('data-room-code');
  await hostPage.locator('[data-host-config-panel="1"] [data-action="set-kills"][data-value="2"]').click();
  await hostPage.locator('[data-host-config-panel="1"] [data-action="set-online-match-format"][data-value="bo3"]').click();

  await guestPage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
  await guestPage.locator('[data-action="open-online-guest"]').click();
  await guestPage.locator('#online-code-input').fill(roomCode);
  await guestPage.locator('[data-action="online-guest-connect"]').click();
  await guestPage.waitForSelector('[data-guest-synced-config="1"]', { timeout: 20000 });
  await guestPage.locator('[data-action="online-guest-agree"]').click();
  await hostPage.waitForSelector('[data-online-status="ready"]', { timeout: 10000 });

  await hostPage.locator('[data-action="online-host-start"]').click();
  await hostPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 12000 });
  await guestPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 12000 });

  let series = null;
  for (let g = 1; g <= 7; g++) {
    series = await playOneOnlineGame(hostPage, guestPage);
    console.log(`[Online BO3 G${g}] A=${series.scores.A} B=${series.scores.B} draws=${series.draws} winner=${series.seriesWinner}`);
    if (series.seriesWinner !== null) break;
    await guestPage.locator('.match-result-overlay [data-action="online-next-game-ready"]').click();
    await hostPage.waitForSelector('.online-rematch-note.is-ready', { timeout: 10000 });
    await hostPage.locator('.match-result-overlay [data-action="online-next-game"]').click();
    await hostPage.waitForFunction((n) => window.__TURN_TA__.getOnlineState().series?.gameNumber === n, g + 1, { timeout: 12000 });
    await guestPage.waitForFunction((n) => window.__TURN_TA__.getOnlineState().series?.gameNumber === n, g + 1, { timeout: 12000 });
  }
  if (!series || !series.seriesWinner) {
    throw new Error('Online BO3 did not complete to a series winner!');
  }
  console.log(`[Verify] Online 2-tab BO3 complete playthrough PASSED (Winner=${series.seriesWinner}, ${series.scores.A}-${series.scores.B})!`);
  await hostCtx.close();
  await guestCtx.close();

  if (consoleErrors.length > 0) {
    throw new Error(`Console/page errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log(`ALL GRAPHICS UPDATE CHECKS PASSED! Captured ${capturedScreenshots.length} screenshots with ZERO console errors.`);
} finally {
  await browser.close();
  server.close();
}
