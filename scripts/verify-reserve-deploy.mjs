import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'screenshots', 'reserve-fix');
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

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));
if (!chromePath) throw new Error('Chrome or Edge executable not found');

const { server, url } = await startStaticServer();
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

const consoleErrors = [];
const screenshots = [];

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

async function snap(page, name) {
  const full = path.join(OUT_DIR, `${name}.png`);
  await page.screenshot({ path: full, fullPage: false });
  screenshots.push(`screenshots/reserve-fix/${name}.png`);
}

try {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await ctx.newPage();
  attachErrorTrap(page, 'PC');
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);

  // =========================================================================
  // 1. CPU対戦 (PC 1366x768 & 1920x1080): Full flow, deploy highlights, cancel,
  //    blocked back row reason, opponent turn reason, and deploy under erosion!
  // =========================================================================
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      mode: 'cpu',
      round: 14,
      turnCount: 26,
      turnSide: 'A',
      battleFirst: 'A',
      expansionIds: ['exp01', 'exp02', 'exp03'],
      picks: { A: ['spicy_thali', 'turmeric', 'one_frame_chance'], B: ['maap', 'karaage', 'ham'] },
      reserve: { A: 'one_frame_chance', B: 'ham' },
      reserves: { A: ['one_frame_chance'], B: ['ham'] },
      units: [
        { uid: 'a1', cardId: 'spicy_thali', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'turmeric', side: 'A', x: 1, y: 4, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'maap', side: 'B', x: 0, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'karaage', side: 'B', x: 2, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['第14巡 あなたの手番（侵食中）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);

  // Verify compact bottom reserve bar is hidden on PC and Left Banzuke reserve card is visible & actionable
  const pcReserveSel = '.pc-left-banzuke .pc-bz-card[data-action="tap-own-reserve"]';
  await page.waitForSelector(pcReserveSel, { state: 'visible', timeout: 5000 });
  const preState = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return {
      reserveState: el?.getAttribute('data-reserve-state'),
      text: el?.textContent?.replace(/\s+/g, ' ').trim() || '',
      hiddenMobileBar: getComputedStyle(document.querySelector('.board-wrap > .reserve-bar.side-A')).display === 'none',
    };
  }, pcReserveSel);
  assert(preState.hiddenMobileBar, 'Bottom compact reserve-bar should be hidden on PC >= 1024px');
  assert(preState.reserveState === 'ready', `Expected ready reserve state, got ${preState.reserveState}`);
  assert(preState.text.includes('出撃可（空き2）'), `Expected open-slot count on reserve CTA, got "${preState.text}"`);

  // Click Left Banzuke reserve card -> enters deploy mode and highlights ONLY empty back-row cells (0,4) and (2,4)
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(140);
  const deployHighlight = await page.evaluate(() => ({
    cells: Array.from(document.querySelectorAll('[data-cell-deploy]')).map((el) => el.getAttribute('data-cell-deploy')).sort(),
    activeCard: Boolean(document.querySelector('.pc-bz-card.is-deploy-active')),
    deckHint: document.querySelector('.pc-center-action-deck .deck-hint.is-deploy')?.textContent?.trim() || '',
    inspectorText: document.querySelector('.pc-right-inspector')?.textContent || '',
  }));
  assert(
    JSON.stringify(deployHighlight.cells) === JSON.stringify(['0,4', '2,4']),
    `Expected deploy cells ['0,4','2,4'], got ${JSON.stringify(deployHighlight.cells)}`,
  );
  assert(deployHighlight.activeCard, 'Reserve card should have .is-deploy-active class');
  assert(deployHighlight.deckHint.includes('空き2'), `Expected deploy deck hint, got "${deployHighlight.deckHint}"`);
  assert(deployHighlight.inspectorText.includes('出撃可能（最後列空き2マス'), 'Inspector should show deploy eligibility');

  await snap(page, '01-pc-cpu-deploy-highlight');

  // Test Escape cancel & re-enter
  await page.keyboard.press('Escape');
  await page.waitForTimeout(80);
  assert((await page.locator('[data-cell-deploy]').count()) === 0, 'Escape should cancel deploy mode');

  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  assert((await page.locator('[data-cell-deploy]').count()) === 2, 'Re-clicking reserve card should highlight deploy cells');

  // Click highlighted cell (2,4) to actually deploy under erosion!
  await page.locator('[data-cell-deploy="2,4"]').click();
  await page.waitForTimeout(180);
  const afterCpuDeploy = await page.evaluate(() => window.__TURN_TA__.getState());
  assert(afterCpuDeploy.reserve.A === null, 'Reserve A should be null after deploy');
  const deployedCpuUnit = afterCpuDeploy.units.find((u) => u.side === 'A' && u.cardId === 'one_frame_chance' && u.hp > 0);
  assert(Boolean(deployedCpuUnit), 'Deployed unit one_frame_chance should exist on board');
  assert(deployedCpuUnit.x === 2 && deployedCpuUnit.y === 4, `Expected deployed at (2,4), got (${deployedCpuUnit.x},${deployedCpuUnit.y})`);
  assert(afterCpuDeploy.turnCount >= 27, 'Deploy should consume 1 turn');
  console.log('[E2E] 1. CPU対戦 (PC 1366x768, erosion back row) reserve deploy PASSED!');

  // 1b. Test BACK-ROW FULL blocked reason on PC (1920x1080)
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      mode: 'cpu',
      round: 5,
      turnCount: 8,
      turnSide: 'A',
      battleFirst: 'A',
      expansionIds: ['exp01'],
      picks: { A: ['wani', 'celebu', 'dangan'], B: ['ham', 'sokudo', 'nafuda'] },
      reserve: { A: 'dangan', B: 'nafuda' },
      reserves: { A: ['dangan'], B: ['nafuda'] },
      units: [
        { uid: 'a1', cardId: 'wani', side: 'A', x: 0, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'celebu', side: 'A', x: 1, y: 4, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'ham', side: 'B', x: 2, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'sokudo', side: 'B', x: 1, y: 0, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['自陣最後列がすべて埋まっている局面'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  const blockedBefore = await page.evaluate((sel) => ({
    state: document.querySelector(sel)?.getAttribute('data-reserve-state'),
    text: document.querySelector(sel)?.textContent?.replace(/\s+/g, ' ').trim() || '',
  }), pcReserveSel);
  assert(blockedBefore.state === 'blocked', `Expected blocked state when back row full, got ${blockedBefore.state}`);
  assert(blockedBefore.text.includes('出撃不可：最後列満員'), `Expected blocked label, got "${blockedBefore.text}"`);

  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(140);
  const blockedAfterClick = await page.evaluate(() => ({
    deployCells: document.querySelectorAll('[data-cell-deploy]').length,
    blockedCells: document.querySelectorAll('.cell.hl-deploy-blocked').length,
    warnText: document.querySelector('.pc-center-action-deck .deck-hint.is-warn')?.textContent?.trim() || '',
    inspectorText: document.querySelector('.pc-right-inspector')?.textContent || '',
  }));
  assert(blockedAfterClick.deployCells === 0, 'No cells should be deployable when back row is full');
  assert(blockedAfterClick.blockedCells === 3, `All 3 back-row cells should show blocked cue, got ${blockedAfterClick.blockedCells}`);
  assert(blockedAfterClick.warnText.includes('最後列3マスがすべて埋まっています'), `Expected clear warn reason, got "${blockedAfterClick.warnText}"`);
  assert(blockedAfterClick.inspectorText.includes('出撃不可（自陣最後列が満員）'), 'Inspector should show blocked reason');
  await snap(page, '02-pc-blocked-backrow-full');
  console.log('[E2E] 1b. PC Blocked reason (back row full) display PASSED!');

  // 1c. Test OPPONENT TURN waiting reason on PC
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      mode: 'online', // keep CPU idle so turnSide stays B
      turnSide: 'B',
      picks: { A: ['wani', 'celebu', 'dangan'], B: ['ham', 'sokudo', 'nafuda'] },
      reserve: { A: 'dangan', B: 'nafuda' },
      reserves: { A: ['dangan'], B: ['nafuda'] },
      units: [
        { uid: 'a1', cardId: 'wani', side: 'A', x: 0, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'ham', side: 'B', x: 1, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
    });
  });
  await page.waitForTimeout(120);
  const waitText = await page.locator(pcReserveSel).textContent();
  assert(waitText && waitText.includes('出撃待機（相手手番）'), `Expected waiting reason on opponent turn, got "${waitText}"`);
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  assert((await page.locator('[data-cell-deploy]').count()) === 0, 'Should not highlight deploy cells on opponent turn');
  const waitInsp = await page.locator('.pc-right-inspector').textContent();
  assert(waitInsp && waitInsp.includes('出撃待機（相手の手番）'), 'Inspector should display opponent-turn waiting reason');
  console.log('[E2E] 1c. PC Waiting reason (opponent turn) display PASSED!');

  // =========================================================================
  // 2. ホットシート (Hotseat): Both 1P (Side A, y=4) and 2P (Side B, y=0) deploy via PC clicks!
  // =========================================================================
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      mode: 'hotseat',
      round: 2,
      turnCount: 2,
      turnSide: 'A',
      battleFirst: 'A',
      expansionIds: ['exp01'],
      picks: { A: ['wani', 'celebu', 'dangan'], B: ['ham', 'sokudo', 'nafuda'] },
      reserve: { A: 'dangan', B: 'nafuda' },
      reserves: { A: ['dangan'], B: ['nafuda'] },
      units: [
        { uid: 'a1', cardId: 'wani', side: 'A', x: 0, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'celebu', side: 'A', x: 1, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'ham', side: 'B', x: 0, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'sokudo', side: 'B', x: 1, y: 1, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['ホットシート対局テスト'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);

  // 1P (Side A) clicks reserve and deploys to (2,4)
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  await page.locator('[data-cell-deploy="2,4"]').click();
  await page.waitForTimeout(150);
  const hsMid = await page.evaluate(() => window.__TURN_TA__.getState());
  assert(hsMid.reserve.A === null, 'Hotseat 1P reserve should be deployed');
  assert(hsMid.turnSide === 'B', `Expected turnSide B after 1P deploy, got ${hsMid.turnSide}`);

  // 2P (Side B) clicks reserve in Left Banzuke and deploys to (2,0)
  await page.waitForSelector(pcReserveSel, { state: 'visible', timeout: 5000 });
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  const bCells = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-cell-deploy]')).map((el) => el.getAttribute('data-cell-deploy')).sort(),
  );
  assert(JSON.stringify(bCells) === JSON.stringify(['1,0', '2,0']), `Hotseat 2P deploy cells should be ['1,0','2,0'], got ${JSON.stringify(bCells)}`);
  await page.locator('[data-cell-deploy="2,0"]').click();
  await page.waitForTimeout(150);
  const hsEnd = await page.evaluate(() => window.__TURN_TA__.getState());
  assert(hsEnd.reserve.B === null, 'Hotseat 2P reserve should be deployed');
  const bDeployed = hsEnd.units.find((u) => u.side === 'B' && u.cardId === 'nafuda' && u.hp > 0);
  assert(Boolean(bDeployed) && bDeployed.x === 2 && bDeployed.y === 0, 'Hotseat 2P reserve should land at (2,0)');
  console.log('[E2E] 2. ホットシート (1P & 2P both deploy via PC Left Banzuke) PASSED!');

  // =========================================================================
  // 3. チャレンジモード (Challenge exp01-30: 控え出撃で全滅を回避せよ)
  // =========================================================================
  await page.evaluate(() => window.__TURN_TA__.startChallengeForTest('exp01-30'));
  await page.waitForTimeout(160);
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  const chCells = await page.locator('[data-cell-deploy]').count();
  assert(chCells === 3, `Expected 3 empty back-row cells in exp01-30, got ${chCells}`);
  await page.locator('[data-cell-deploy="1,4"]').click();
  // Wait for defender AI response and return to Side A turn
  await page.waitForFunction(() => {
    const s = window.__TURN_TA__.getState();
    return s.reserve.A === null && s.turnSide === 'A';
  }, { timeout: 8000 });
  const chAfter = await page.evaluate(() => window.__TURN_TA__.getState());
  const kiseiUnit = chAfter.units.find((u) => u.side === 'A' && u.cardId === 'kisei' && u.hp > 0);
  assert(Boolean(kiseiUnit), 'Challenge Mode deployed kisei should be alive on board');
  // Finish puzzle by attacking enemy with deployed kisei
  await page.locator(`.piece-wrap[data-uid="${kiseiUnit.uid}"]`).click();
  await page.waitForTimeout(100);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-cell-active]').first().click();
  await page.waitForSelector('[data-challenge-banner="won"]', { timeout: 5000 });
  console.log('[E2E] 3. チャレンジモード (exp01-30 reserve deploy -> clear) PASSED!');

  // =========================================================================
  // 4. チュートリアル道場 (Lesson 3: 控え出撃のタイミング)
  // =========================================================================
  await page.evaluate(() => window.__TURN_TA__.startTutorialLessonForTest('reserve'));
  await page.waitForTimeout(160);
  await page.locator(pcReserveSel).click();
  await page.waitForTimeout(100);
  await page.locator('[data-cell-deploy="1,4"]').click();
  await page.waitForFunction(() => {
    const s = window.__TURN_TA__.getState();
    return s.reserve.A === null && s.turnSide === 'A';
  }, { timeout: 8000 });
  const dojoAfter = await page.evaluate(() => window.__TURN_TA__.getState());
  const dojoKisei = dojoAfter.units.find((u) => u.side === 'A' && u.cardId === 'kisei' && u.hp > 0);
  assert(Boolean(dojoKisei), 'Tutorial Dojo deployed kisei should be alive');
  await page.locator(`.piece-wrap[data-uid="${dojoKisei.uid}"]`).click();
  await page.waitForTimeout(100);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-cell-active]').first().click();
  await page.waitForSelector('.mode-top-banner.is-dojo.is-won', { timeout: 5000 });
  console.log('[E2E] 4a. チュートリアル道場 第3課 (reserve deploy -> clear) PASSED!');

  // =========================================================================
  // 4b. ストーリー第1話 固定チュートリアル (Turn 11: レオンの弾丸 出撃 -> C5(2,4))
  // =========================================================================
  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(1);
  });
  await page.waitForTimeout(180);

  // Step through fixed tutorial cleanly up to Turn 11 DEPLOY step via real UI clicks!
  // Helper: advance any reading lines
  async function flushTutorialDialogue() {
    for (let i = 0; i < 20; i++) {
      const reading = await page.evaluate(() => window.__TURN_TA__.getTutorialState().reading);
      if (!reading) break;
      await page.locator('[data-action="tut-next-line"]').first().click();
      await page.waitForTimeout(40);
    }
  }

  // Draft phase (wait for CPU picks and click player's 3 target picks)
  for (let guard = 0; guard < 80; guard++) {
    await flushTutorialDialogue();
    const st = await page.evaluate(() => window.__TURN_TA__.getState());
    if (st.phase !== 'draft') break;
    if (st.pickTurn === 'A') {
      const target = page.locator('.draft-card.tut-target-card');
      if (await target.count()) {
        await target.first().click();
        await page.waitForTimeout(60);
        const confirmBtn = page.locator('[data-action="confirm-draft-pick"]:not([disabled])');
        if (await confirmBtn.count()) {
          await confirmBtn.first().click();
        }
      }
    }
    await page.waitForTimeout(200);
  }
  await page.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 10000 });
  await page.waitForFunction(() => window.__TURN_TA__.getState().placeTurn === 'A', { timeout: 10000 });
  await flushTutorialDialogue();

  // Placement phase: click target slot A5 then B5 then commit
  await page.locator('.cell.tut-target-cell').click();
  await page.waitForTimeout(80);
  await page.locator('.cell.tut-target-cell').click();
  await page.waitForTimeout(80);
  await page.locator('[data-action="commit-placement"]').click();
  await page.waitForFunction(() => window.__TURN_TA__.getState().phase === 'battle', { timeout: 10000 });

  // Battle phase: advance turnCount 0..9 (手番1..10) using UI clicks until turnCount === 10 (手番11: DEPLOY)
  for (let guard = 0; guard < 120; guard++) {
    await flushTutorialDialogue();
    const st = await page.evaluate(() => window.__TURN_TA__.getState());
    if (st.turnCount === 10 && st.turnSide === 'A') break;
    if (st.turnSide === 'B') {
      const skipChip = page.locator('[data-action="skip-anim"]');
      if (await skipChip.count()) {
        await skipChip.first().click();
      }
      await page.waitForTimeout(160);
      continue;
    }
    // Side A guided move/active
    const tutUnit = page.locator('.piece-wrap.tut-target-unit');
    if (await tutUnit.count()) {
      await tutUnit.first().click();
      await page.waitForTimeout(70);
    }
    const targetCell = page.locator('.cell.tut-target-cell');
    if (await targetCell.count()) {
      await targetCell.first().click();
    } else {
      const dockAct = page.locator('.piece-action-dock [data-action="dock-mode-active"]');
      if (await dockAct.count()) {
        await dockAct.first().click();
        await page.waitForTimeout(70);
        if (await page.locator('.cell.tut-target-cell').count()) {
          await page.locator('.cell.tut-target-cell').first().click();
        }
      }
    }
    await page.waitForTimeout(160);
  }

  await flushTutorialDialogue();
  const ep1Pre = await page.evaluate(() => ({
    turnCount: window.__TURN_TA__.getState().turnCount,
    reserveA: window.__TURN_TA__.getState().reserve.A,
    hasTutTargetOnBanzuke: Boolean(document.querySelector('.pc-left-banzuke .pc-bz-card.tut-target-reserve')),
  }));
  assert(ep1Pre.turnCount === 10, `Expected Ep1 tutorial Turn 11 (turnCount=10), got ${ep1Pre.turnCount}`);
  assert(ep1Pre.reserveA === 'dangan', `Expected dangan in reserve, got ${ep1Pre.reserveA}`);
  assert(ep1Pre.hasTutTargetOnBanzuke, 'Ep1 tutorial DEPLOY step MUST highlight Left Banzuke reserve card with .tut-target-reserve');

  await snap(page, '03-pc-ep1-tutorial-reserve-target');

  // Click Left Banzuke highlighted reserve -> verify ONLY C5 (2,4) is deployable -> click (2,4)!
  await page.locator('.pc-left-banzuke .pc-bz-card.tut-target-reserve').click();
  await page.waitForTimeout(120);
  const ep1DeployCells = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-cell-deploy]')).map((el) => el.getAttribute('data-cell-deploy')),
  );
  assert(JSON.stringify(ep1DeployCells) === JSON.stringify(['2,4']), `Expected only ['2,4'] in Ep1 tutorial, got ${JSON.stringify(ep1DeployCells)}`);
  await page.locator('[data-cell-deploy="2,4"]').click();
  await page.waitForTimeout(180);
  const ep1Post = await page.evaluate(() => window.__TURN_TA__.getState());
  assert(ep1Post.reserve.A === null, 'Ep1 tutorial dangan should be deployed');
  assert(
    ep1Post.units.some((u) => u.side === 'A' && u.cardId === 'dangan' && u.x === 2 && u.y === 4 && u.hp > 0),
    'Ep1 tutorial dangan should stand at (2,4)',
  );
  console.log('[E2E] 4b. ストーリー第1話固定チュートリアル (Turn 11 レオンの弾丸 出撃) PASSED!');

  // =========================================================================
  // 5. モバイルフォールバック (390x844): Compact bottom reserve-slot deploy still works!
  // =========================================================================
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.__TURN_TA__.startTutorialLessonForTest('reserve'));
  await page.waitForTimeout(150);
  const mobReserveSel = '.board-wrap > .reserve-bar.side-A .reserve-slot[data-action="tap-own-reserve"]';
  await page.waitForSelector(mobReserveSel, { state: 'visible', timeout: 5000 });
  await page.locator(mobReserveSel).click();
  await page.waitForTimeout(100);
  await page.locator('[data-cell-deploy="0,4"]').click();
  await page.waitForTimeout(150);
  const mobAfter = await page.evaluate(() => window.__TURN_TA__.getState());
  assert(mobAfter.reserve.A === null, 'Mobile fallback reserve deploy should succeed');
  console.log('[E2E] 5. モバイルフォールバック (390x844) reserve deploy PASSED!');

  await ctx.close();

  // =========================================================================
  // 6. オンライン対戦 (PeerJS 2-Tab PC 1366x768): BOTH Host (A) and Guest (B)
  //    click Left Banzuke reserve card -> click highlighted back-row cell -> sync!
  // =========================================================================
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

  await guestPage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
  await guestPage.locator('[data-action="open-online-guest"]').click();
  await guestPage.locator('#online-code-input').fill(roomCode);
  await guestPage.locator('[data-action="online-guest-connect"]').click();
  await guestPage.waitForSelector('[data-guest-synced-config="1"]', { timeout: 20000 });
  await guestPage.locator('[data-action="online-guest-agree"]').click();
  await hostPage.waitForSelector('[data-online-status="ready"]', { timeout: 10000 });

  await hostPage.locator('[data-action="online-host-start"]').click();
  await hostPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'draft', { timeout: 12000 });
  await guestPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'draft', { timeout: 12000 });

  // Complete Draft via UI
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

  // Complete Placement via UI (2 placed -> 1 open reserve + 1 empty back-row slot each!)
  await hostPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 12000 });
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

  // First two battle turns: whichever side is active clicks Left Banzuke reserve -> deploys to empty back-row cell!
  for (let t = 0; t < 2; t++) {
    const curSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
    const actor = curSt.turnSide;
    const active = actor === 'A' ? hostPage : guestPage;
    const other = actor === 'A' ? guestPage : hostPage;
    const expectedReserveId = curSt.reserve[actor];
    assert(Boolean(expectedReserveId), `Online ${actor} should have a reserve before deploy`);

    await active.waitForSelector(pcReserveSel, { state: 'visible', timeout: 8000 });
    await active.locator(pcReserveSel).click();
    await active.waitForTimeout(120);
    const destCount = await active.locator('[data-cell-deploy]').count();
    assert(destCount >= 1, `Online ${actor} should have >=1 highlighted deploy cell, got ${destCount}`);
    const cellCoord = await active.locator('[data-cell-deploy]').first().getAttribute('data-cell-deploy');
    await active.locator('[data-cell-deploy]').first().click();

    // Wait for BOTH tabs to reflect the deploy!
    await other.waitForFunction(
      (side) => window.__TURN_TA__.getState().reserve[side] === null,
      actor,
      { timeout: 12000 },
    );
    const syncedOther = await other.evaluate(() => window.__TURN_TA__.getState());
    const [dx, dy] = cellCoord.split(',').map(Number);
    const syncedUnit = syncedOther.units.find(
      (u) => u.side === actor && u.cardId === expectedReserveId && u.x === dx && u.y === dy && u.hp > 0,
    );
    assert(Boolean(syncedUnit), `Online ${actor} deployed unit should sync at (${dx},${dy}) on peer tab`);
    console.log(`[E2E] 6.${t + 1} オンライン対戦 Side ${actor} (${expectedReserveId} -> ${cellCoord}) synced PASSED!`);
  }

  await hostCtx.close();
  await guestCtx.close();

  if (consoleErrors.length > 0) {
    throw new Error(`Console/page errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log(`ALL RESERVE DEPLOY REGRESSION TESTS PASSED! Screenshots: ${screenshots.join(', ')}`);
} finally {
  await browser.close();
  server.close();
}
