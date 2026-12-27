import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { EXP01_CARDS } from '../src/expansions/exp01/cards.ts';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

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

async function checkNoScroll(page, label) {
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    sh: document.documentElement.scrollHeight,
    iw: window.innerWidth,
    ih: window.innerHeight,
  }));
  console.log(`[Viewport Check: ${label}] ${m.iw}x${m.ih} | scroll=${m.sw}x${m.sh}`);
  if (m.sh > m.ih + 1 || m.sw > m.iw + 1) {
    throw new Error(`Overflow detected in ${label}: scroll=${m.sw}x${m.sh} > viewport=${m.iw}x${m.ih}`);
  }
}

async function checkAllImagesLoaded(page, label) {
  const broken = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    return imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src'));
  });
  if (broken.length > 0) {
    throw new Error(`Broken images in ${label}: ${broken.join(', ')}`);
  }
}

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

if (!chromePath) {
  throw new Error('Chrome or Edge executable not found');
}

const { server, url } = await startStaticServer();
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
});

try {
  const consoleErrors = [];
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`console.error: ${msg.text()}`);
  });

  // 1. Verify all 18 card images exist and load cleanly
  await page.goto(url, { waitUntil: 'networkidle' });
  const missingArts = await page.evaluate(async (paths) => {
    const failed = [];
    for (const p of paths) {
      const ok = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img.naturalWidth > 0);
        img.onerror = () => resolve(false);
        img.src = p;
      });
      if (!ok) failed.push(p);
    }
    return failed;
  }, EXP01_CARDS.map((c) => c.artPath));
  if (missingArts.length > 0) {
    throw new Error(`Failed to load card arts: ${missingArts.join(', ')}`);
  }
  console.log('All 18 card illustrations loaded cleanly in browser.');

  // ===== v0.9 SCREENS VERIFICATION & SCREENSHOTS (Title / Match Select / Dex / Settings) =====
  // 0a. Launch must start on Title Screen
  const initialScreen = await page.evaluate(() => window.__TURN_TA__.getScreen());
  if (initialScreen !== 'title') {
    throw new Error(`Expected app to launch on title screen, got ${initialScreen}`);
  }
  await checkAllImagesLoaded(page, 'Mobile Title');
  await checkNoScroll(page, 'Mobile Title (390x844)');

  // Verify center showcase piece is a threat card & v1.0 story is enabled with onboarding badge (before Ep1 clear)
  const titleCheck = await page.evaluate(() => {
    const centerThreat = !!document.querySelector('.title-piece-btn.is-center-piece .piece.is-threat');
    const storyBtn = document.querySelector('[data-action="open-story"]');
    const storyDisabled = !!storyBtn?.hasAttribute('disabled');
    const storyStamp = storyBtn?.querySelector('.shikomi-stamp')?.textContent?.trim() || null;
    const onboardingBadge = storyBtn?.querySelector('.kifuda-onboarding-badge')?.textContent?.trim() || null;
    const hasOnboardingClass = !!storyBtn?.classList.contains('is-onboarding');
    return { centerThreat, storyDisabled, storyStamp, onboardingBadge, hasOnboardingClass };
  });
  if (!titleCheck.centerThreat) throw new Error('Title center showcase piece is not a threat card!');
  if (titleCheck.storyDisabled || titleCheck.storyStamp !== null) {
    throw new Error(`Story button should be enabled with no 仕込み中 in v1.0: ${JSON.stringify(titleCheck)}`);
  }
  if (titleCheck.onboardingBadge !== 'まずはここから' || !titleCheck.hasOnboardingClass) {
    throw new Error(`Onboarding badge "まずはここから" + amber frame missing before Ep1 clear: ${JSON.stringify(titleCheck)}`);
  }

  // Test flipping a showcase piece on tap
  const showcaseBefore = await page.evaluate(() => window.__TURN_TA__.getShowcase());
  await page.locator('.title-piece-btn[data-slot="1"]').click();
  await page.waitForTimeout(180);
  const showcaseAfter = await page.evaluate(() => window.__TURN_TA__.getShowcase());
  if (showcaseBefore[1] === showcaseAfter[1]) {
    throw new Error('Tapping title showcase piece did not flip to another card!');
  }
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT_DIR, '12-mobile-title.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '24-mobile-title-v1-onboarding.png') });

  // Compact iPhone SE (375x667) zero-scroll check on Title
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Mobile Title iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // 0b. First-time Match Select click must trigger Soft Guard modal (v1.0)
  await page.locator('[data-action="open-match-select"]').click();
  await page.waitForTimeout(180);
  if (!(await page.locator('[data-action="soft-guard-battle"]').isVisible())) {
    throw new Error('First-time click on 対戦 did not show story soft-guard modal!');
  }
  await checkNoScroll(page, 'Mobile Soft Guard Modal (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '25-mobile-soft-guard-modal.png') });

  // Click "このまま対戦する" -> enters match-select & marks battleSoftGuardSeen
  await page.locator('[data-action="soft-guard-battle"]').click();
  await page.waitForTimeout(180);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'match-select') {
    throw new Error('Failed to navigate to match-select screen after soft guard!');
  }
  await checkNoScroll(page, 'Mobile Match Select (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '13-mobile-match-select.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Mobile Match Select iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // Verify 2nd click on 対戦 skips soft-guard modal immediately!
  await page.locator('[data-action="go-title"]').click();
  await page.waitForTimeout(140);
  await page.locator('[data-action="open-match-select"]').click();
  await page.waitForTimeout(150);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'match-select') {
    throw new Error('Second click on 対戦 should bypass soft-guard modal!');
  }

  // Return to Title -> Card Dex Screen
  await page.locator('[data-action="go-title"]').click();
  await page.waitForTimeout(150);
  await page.locator('[data-action="open-dex"]').click();
  await page.waitForTimeout(200);
  const dexCardCount = await page.locator('.dex-card').count();
  if (dexCardCount !== 18) throw new Error(`Expected 18 cards in Dex, got ${dexCardCount}`);
  await checkAllImagesLoaded(page, 'Mobile Dex Cards');
  await page.screenshot({ path: path.join(OUT_DIR, '14a-mobile-dex-cards.png') });

  // Tap a card in Dex to verify detail modal opens
  await page.locator('.dex-card').first().click();
  await page.waitForTimeout(150);
  if (!(await page.locator('.modal-sheet').isVisible())) {
    throw new Error('Dex card detail modal did not open!');
  }
  await page.locator('button[data-action="close-modal"]').click();
  await page.waitForTimeout(120);

  // Switch to Glossary tab
  await page.locator('[data-action="set-dex-tab"][data-value="glossary"]').click();
  await page.waitForTimeout(180);
  const glossaryCount = await page.locator('.glossary-item').count();
  if (glossaryCount < 10) throw new Error(`Expected >=10 glossary items, got ${glossaryCount}`);
  await page.screenshot({ path: path.join(OUT_DIR, '14b-mobile-dex-glossary.png') });

  // Return to Title -> Settings Screen (all 3 tabs + localStorage persistence test!)
  await page.locator('[data-action="go-title"]').click();
  await page.waitForTimeout(150);
  await page.locator('[data-action="open-settings-screen"]').click();
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Mobile Settings General (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '15a-mobile-settings-general.png') });

  // Test persistence: set sound OFF + speed fast -> reload -> verify persisted!
  await page.locator('[data-action="set-mute"][data-value="off"]').click();
  await page.locator('[data-action="set-speed"][data-value="fast"]').click();
  await page.waitForTimeout(120);
  await page.reload({ waitUntil: 'networkidle' });
  const persisted = await page.evaluate(() => window.__TURN_TA__.getSettings());
  if (!persisted.muted || persisted.animSpeed !== 'fast') {
    throw new Error(`Settings did not persist across reload! got ${JSON.stringify(persisted)}`);
  }
  console.log('Settings localStorage persistence verified across reload!');
  // Restore defaults for screenshots
  await page.locator('[data-action="open-settings-screen"]').click();
  await page.locator('[data-action="set-mute"][data-value="on"]').click();
  await page.locator('[data-action="set-speed"][data-value="normal"]').click();
  await page.waitForTimeout(120);

  // Rules & Credits tabs + zero-scroll check on both 390x844 and 375x667
  await page.locator('[data-action="set-settings-tab"][data-value="rules"]').click();
  await page.waitForTimeout(150);
  await checkNoScroll(page, 'Mobile Settings Rules (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '15b-mobile-settings-rules.png') });

  await page.locator('[data-action="set-settings-tab"][data-value="credits"]').click();
  await page.waitForTimeout(150);
  await checkNoScroll(page, 'Mobile Settings Credits (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '15c-mobile-settings-credits.png') });

  await page.setViewportSize({ width: 375, height: 667 });
  for (const tab of ['general', 'rules', 'credits']) {
    await page.locator(`[data-action="set-settings-tab"][data-value="${tab}"]`).click();
    await page.waitForTimeout(100);
    await checkNoScroll(page, `Mobile Settings ${tab} iPhone SE (375x667)`);
  }

  // Desktop (1280x800) screenshots of Title / Match Select / Dex / Settings
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.locator('[data-action="go-title"]').click();
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Desktop Title (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '16-desktop-title.png') });

  await page.locator('[data-action="open-match-select"]').click();
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Desktop Match Select (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '17-desktop-match-select.png') });

  await page.locator('[data-action="go-title"]').click();
  await page.locator('[data-action="open-dex"]').click();
  await page.waitForTimeout(180);
  await page.screenshot({ path: path.join(OUT_DIR, '18-desktop-dex-cards.png') });

  await page.locator('[data-action="go-title"]').click();
  await page.locator('[data-action="open-settings-screen"]').click();
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Desktop Settings (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '19-desktop-settings.png') });

  // Restore Mobile 390x844 for full gameplay E2E verification
  await page.setViewportSize({ width: 390, height: 844 });

  // Start deterministic game (seed 1024)
  await page.evaluate(() => window.__TURN_TA__.startNewGame({ lottery: 'competitive', killsToWin: 3, seed: 1024 }));
  await page.waitForTimeout(650);

  // Wait until it's player A's pick turn and at least 1 pick has happened (or pick 1 ourselves + wait CPU)
  let st = await page.evaluate(() => window.__TURN_TA__.getState());
  if (st.pickTurn === 'A') {
    // Pick first available card
    await page.locator('.draft-card:not(.picked)').first().click();
    await page.locator('[data-action="confirm-draft-pick"]').click();
    await page.waitForTimeout(600);
  }
  // Pick a second card so both sides have picks visible
  st = await page.evaluate(() => window.__TURN_TA__.getState());
  if (st.phase === 'draft' && st.pickTurn === 'A' && st.picks.B.length === 0) {
    await page.locator('.draft-card:not(.picked)').first().click();
    await page.locator('[data-action="confirm-draft-pick"]').click();
    await page.waitForTimeout(600);
  }

  // Focus an unpicked card for a rich mid-draft screenshot
  await page.locator('.draft-card:not(.picked)').first().click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Draft (390x844)');
  await checkAllImagesLoaded(page, 'Mobile Draft');
  await page.screenshot({ path: path.join(OUT_DIR, '01-mobile-draft.png') });

  // Requirement 2: Tap an enemy picked card in the top enemy ribbon -> verify modal opens!
  await page.locator('.pick-strip.enemy .pick-slot.filled').first().click();
  await page.waitForTimeout(200);
  const modalVisible = await page.locator('.modal-sheet').isVisible();
  if (!modalVisible) throw new Error('Enemy pick detail modal did not open!');
  await page.screenshot({ path: path.join(OUT_DIR, '02-mobile-enemy-card-detail.png') });
  await page.locator('button[data-action="close-modal"]').click();
  await page.waitForTimeout(150);

  // Finish remaining draft picks
  for (let safety = 0; safety < 10; safety++) {
    st = await page.evaluate(() => window.__TURN_TA__.getState());
    if (st.phase !== 'draft') break;
    if (st.pickTurn === 'A') {
      await page.locator('.draft-card:not(.picked)').first().click();
      await page.locator('[data-action="confirm-draft-pick"]').click();
    }
    await page.waitForTimeout(550);
  }

  // Wait for CPU placement if CPU places first
  await page.waitForTimeout(600);
  st = await page.evaluate(() => window.__TURN_TA__.getState());
  if (st.phase !== 'place' || st.placeTurn !== 'A') {
    throw new Error(`Expected player placement turn, got phase=${st.phase}, placeTurn=${st.placeTurn}`);
  }

  // Requirement 4: Test pointer Drag & Drop from tray to back-row cell 0, then auto-fill rest, then drag-swap slot 0 <-> slot 2!
  const trayBox = await page.locator('.tray-card').first().boundingBox();
  const slot0Box = await page.locator('[data-place-cell="0"]').boundingBox();
  if (!trayBox || !slot0Box) throw new Error('Missing tray or slot0 bounding box');
  await page.mouse.move(trayBox.x + trayBox.width / 2, trayBox.y + trayBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(slot0Box.x + slot0Box.width / 2, slot0Box.y + slot0Box.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(200);

  // Place remaining 2 via tap/auto-fill so all 3 are placed on board
  await page.locator('[data-action="auto-fill-place"]').click();
  await page.waitForTimeout(200);

  // Now drag-swap slot 0 -> slot 2!
  const beforeOrder = await page.evaluate(() =>
    [0, 1, 2].map((i) => document.querySelector(`[data-place-cell="${i}"] [data-drag-card]`)?.getAttribute('data-drag-card')),
  );
  const p0 = await page.locator('[data-place-cell="0"]').boundingBox();
  const p2 = await page.locator('[data-place-cell="2"]').boundingBox();
  await page.mouse.move(p0.x + p0.width / 2, p0.y + p0.height / 2);
  await page.mouse.down();
  await page.mouse.move(p2.x + p2.width / 2, p2.y + p2.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(200);
  const afterOrder = await page.evaluate(() =>
    [0, 1, 2].map((i) => document.querySelector(`[data-place-cell="${i}"] [data-drag-card]`)?.getAttribute('data-drag-card')),
  );
  if (beforeOrder[0] !== afterOrder[2] || beforeOrder[2] !== afterOrder[0]) {
    throw new Error(`Drag-swap failed! before=${beforeOrder} after=${afterOrder}`);
  }
  console.log(`Placement drag-swap verified: ${beforeOrder.join(',')} -> ${afterOrder.join(',')}`);

  await checkNoScroll(page, 'Mobile Placement (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '03-mobile-placement.png') });

  // Commit placement -> Battle begins
  await page.locator('[data-action="commit-placement"]').click();
  await page.waitForTimeout(750);

  // Ensure it's Player A's turn in battle
  st = await page.evaluate(() => window.__TURN_TA__.getState());
  if (st.phase !== 'battle') throw new Error(`Expected battle phase, got ${st.phase}`);
  if (st.turnSide === 'B') await page.waitForTimeout(700);

  // Select a player unit to show move highlights + inspector
  await page.locator('.piece-wrap .piece.side-A').first().click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Battle (390x844)');
  await checkAllImagesLoaded(page, 'Mobile Battle');
  await page.screenshot({ path: path.join(OUT_DIR, '04-mobile-battle.png') });

  // Also test compact iPhone SE viewport (375x667) for zero scroll!
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(150);
  await checkNoScroll(page, 'Mobile Battle iPhone SE (375x667)');

  // Restore 390x844 and showcase Erosion in progress (Round 8 「焦」 & Round 12 「滅」)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    const erosionState = {
      ...base,
      phase: 'battle',
      round: 8,
      turnCount: 15,
      turnSide: 'A',
      battleFirst: 'A',
      winner: null,
      winReason: null,
      picks: {
        A: ['maap', 'sasaki', 'doctor'],
        B: ['ham', 'taakaku', 'karaage'],
      },
      units: [
        { uid: 'u1', cardId: 'maap', side: 'A', x: 0, y: 2, hp: 5, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'u2', cardId: 'sasaki', side: 'A', x: 1, y: 2, hp: 3, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 2 },
        { uid: 'u3', cardId: 'doctor', side: 'A', x: 2, y: 3, hp: 2, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'u4', cardId: 'ham', side: 'B', x: 2, y: 0, hp: 3, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'u5', cardId: 'taakaku', side: 'B', x: 1, y: 1, hp: 3, maxhp: 4, charged: false, sealed: 1, moveLock: 0, centerCount: 0 },
        { uid: 'u6', cardId: 'karaage', side: 'B', x: 0, y: 1, hp: 4, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [{ id: 't1', x: 2, y: 2, side: 'A' }],
      log: [
        '侵食ペナルティ（R7終了時）：最後列に1ダメージ',
        '[R8 CPU] 「宝石をちりばめた生ハーム」チャージ',
        '佐々木強さ議論スレ 中央列カウント2/3',
        '第8巡 侵食拡大（2列目まで焦げ目・1ダメージ）',
      ],
      lastEvents: [{ type: 'erosion_expand', round: 8, level: 1 }],
    };
    window.__TURN_TA__.setStateForVisualCheck(erosionState);
  });
  await page.waitForTimeout(200);
  // Select Maap (u1) so move & active targets (karaage at 0,1) both highlight!
  await page.locator('.piece-wrap[data-uid="u1"]').click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Erosion R8 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '05-mobile-erosion-r8.png') });

  // Round 12 「滅」 full-board erosion
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...cur,
      round: 12,
      turnCount: 23,
      log: [...cur.log, '第12巡 侵食加速：全15マスに「滅（2ダメージ）」'],
      lastEvents: [{ type: 'erosion_expand', round: 12, level: 2 }],
    });
  });
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Erosion R12 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '06-mobile-erosion-r12.png') });

  // Desktop viewport (1280x800) screenshots: Battle with Erosion & Draft
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...cur,
      round: 8,
      turnCount: 15,
      log: cur.log.filter((l) => !l.includes('第12巡')),
      lastEvents: [],
    });
  });
  await page.waitForTimeout(200);
  await page.locator('.piece-wrap[data-uid="u1"]').click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Desktop Battle Erosion (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '07-desktop-battle-erosion.png') });

  // Desktop Draft
  await page.evaluate(() => window.__TURN_TA__.startNewGame({ lottery: 'competitive', killsToWin: 3, seed: 2048 }));
  await page.waitForTimeout(650);
  const st2 = await page.evaluate(() => window.__TURN_TA__.getState());
  if (st2.pickTurn === 'A') {
    await page.locator('.draft-card:not(.picked)').first().click();
    await page.locator('[data-action="confirm-draft-pick"]').click();
    await page.waitForTimeout(600);
  }
  await page.locator('.draft-card:not(.picked)').first().click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Desktop Draft (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '08-desktop-draft.png') });

  // ===== v0.8.1 POLISH VERIFICATION & CONTINUOUS-FRAME SCREENSHOTS (390x844 Mobile) =====
  await page.setViewportSize({ width: 390, height: 844 });

  // Helper to set up a clean battle sandbox for live animation captures
  const setupAnimSandbox = async (overrides = {}) => {
    await page.evaluate((ov) => {
      const base = window.__TURN_TA__.getState();
      window.__TURN_TA__.setStateForVisualCheck({
        ...base,
        phase: 'battle',
        round: 4,
        turnCount: 7,
        turnSide: 'A',
        battleFirst: 'A',
        winner: null,
        winReason: null,
        winDetail: null,
        picks: {
          A: ['maap', 'nafuda', 'sokudo'],
          B: ['karaage', 'wani', 'ham'],
        },
        units: [
          { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'nafuda', side: 'A', x: 0, y: 3, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a3', cardId: 'sokudo', side: 'A', x: 2, y: 3, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b3', cardId: 'ham', side: 'B', x: 0, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        traps: [],
        log: ['第4巡 開始（侵食開始まであと2巡）'],
        lastEvents: [],
        ...ov,
      });
    }, overrides);
  };

  // 09a & 09b: Active Cut-in + Lunge + Push Trail + Damage Pop (continuous frames!)
  await setupAnimSandbox();
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({
      type: 'ACTIVE',
      uid: 'a1',
      targetUid: 'b1',
      x: 1,
      y: 1,
      label: 'マープ: 前に2ダメージ＋押し出し',
    });
  });
  await page.waitForTimeout(160);
  const cutinVisible = await page.locator('.active-cutin').isVisible();
  if (!cutinVisible) throw new Error('Active cut-in did not appear during Maap attack!');
  await checkNoScroll(page, 'Mobile Anim Cut-in (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '09a-anim-active-cutin-lunge.png') });

  await page.waitForTimeout(210);
  await page.screenshot({ path: path.join(OUT_DIR, '09b-anim-push-impact.png') });

  // 09c: CPU Turn Active Cut-in + Pull Animation (ワニ（本物）)
  await setupAnimSandbox({ turnSide: 'B' });
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({
      type: 'ACTIVE',
      uid: 'b2',
      targetUid: 'a3',
      x: 2,
      y: 3,
      label: 'ワニ（本物）: 「秒速5タームメートルで通り過ぎた何か」を引き寄せ1ダメージ',
    });
  });
  await page.waitForTimeout(300);
  const cpuCutinVisible = await page.locator('.active-cutin.side-B').isVisible();
  if (!cpuCutinVisible) throw new Error('CPU Active cut-in did not appear!');
  await page.screenshot({ path: path.join(OUT_DIR, '09c-anim-cpu-cutin-pull.png') });

  // 09d: Swap Curved Crossing Animation (佐々木の名札)
  await setupAnimSandbox();
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({
      type: 'ACTIVE',
      uid: 'a2',
      targetUid: 'b1',
      x: 1,
      y: 1,
      label: '佐々木の名札: 「唐揚げコンボ」と入替（1ダメ）',
    });
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT_DIR, '09d-anim-swap-arcs.png') });

  // 09e: Warp Movement Animation (秒速5タームメートル)
  await setupAnimSandbox();
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({
      type: 'MOVE',
      uid: 'a3',
      x: 0,
      y: 1,
      label: '「秒速5タームメートルで通り過ぎた何か」移動 → (1,2)',
    });
  });
  await page.waitForTimeout(160);
  await page.screenshot({ path: path.join(OUT_DIR, '09e-anim-warp.png') });

  // 10a: Erosion Countdown HUD + Non-blocking Round Start Toast (Round 4)
  await setupAnimSandbox({
    round: 4,
    lastEvents: [{ type: 'round_start', round: 4 }],
  });
  await page.waitForTimeout(180);
  const toastVisible = await page.locator('.round-toast').isVisible();
  if (!toastVisible) throw new Error('Round start toast did not appear!');
  await checkNoScroll(page, 'Mobile Erosion Countdown R4 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '10a-erosion-countdown-r4.png') });

  // 10b: Erosion Expand Moment (Round 8 -> newly scorched 2nd rows highlighted + expand toast)
  await setupAnimSandbox({
    round: 8,
    turnCount: 15,
    log: ['第8巡 侵食拡大（2列目まで焦げ目・1ダメージ）'],
    lastEvents: [
      { type: 'round_start', round: 8 },
      { type: 'erosion_expand', round: 8, level: 1 },
    ],
  });
  await page.waitForTimeout(200);
  const expandToastVisible = await page.locator('.round-toast.is-expand').isVisible();
  if (!expandToastVisible) throw new Error('Erosion expand toast did not appear!');
  const newlyScorchedCount = await page.locator('.cell.erosion-newly-scorched').count();
  if (newlyScorchedCount !== 6) throw new Error(`Expected 6 newly scorched cells at R8, got ${newlyScorchedCount}`);
  await checkNoScroll(page, 'Mobile Erosion Expand R8 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '10b-erosion-expand-r8.png') });

  // 11a: Victory Presentation (Andon lit + Hanko stamp + Special Win reason)
  await setupAnimSandbox({
    phase: 'end',
    round: 7,
    turnCount: 13,
    winner: 'A',
    winReason: 'sasaki',
    winDetail: 'sasaki',
    picks: { A: ['maap', 'sasaki', 'doctor'], B: ['karaage', 'wani', 'ham'] },
    units: [
      { uid: 'a1', cardId: 'maap', side: 'A', x: 0, y: 2, hp: 4, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a2', cardId: 'sasaki', side: 'A', x: 1, y: 2, hp: 2, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 3 },
      { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 2, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ],
    lastEvents: [{ type: 'win', winner: 'A', reason: 'sasaki', detail: 'sasaki' }],
  });
  await page.waitForTimeout(350);
  if (!(await page.locator('.match-result-overlay.outcome-win').isVisible())) {
    throw new Error('Victory overlay did not appear!');
  }
  await checkNoScroll(page, 'Mobile Result Victory (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '11a-result-victory.png') });

  // 11b: Defeat Presentation (Andon extinguished + dignified dusk + Erosion reason)
  await setupAnimSandbox({
    phase: 'end',
    round: 10,
    turnCount: 20,
    winner: 'B',
    winReason: 'annihilation',
    winDetail: 'erosion',
    units: [
      { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 2, hp: 2, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ],
    lastEvents: [{ type: 'win', winner: 'B', reason: 'annihilation', detail: 'erosion' }],
  });
  await page.waitForTimeout(450);
  if (!(await page.locator('.match-result-overlay.outcome-lose').isVisible())) {
    throw new Error('Defeat overlay did not appear!');
  }
  await checkNoScroll(page, 'Mobile Result Defeat (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '11b-result-defeat.png') });

  // 11c: Draw Presentation (Erosion simultaneous annihilation)
  await setupAnimSandbox({
    phase: 'end',
    round: 12,
    turnCount: 24,
    winner: 'draw',
    winReason: 'draw',
    winDetail: 'erosion',
    units: [],
    lastEvents: [{ type: 'win', winner: 'draw', reason: 'draw', detail: 'erosion' }],
  });
  await page.waitForTimeout(350);
  if (!(await page.locator('.match-result-overlay.outcome-draw').isVisible())) {
    throw new Error('Draw overlay did not appear!');
  }
  await checkNoScroll(page, 'Mobile Result Draw (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '11c-result-draw.png') });

  // Verify Return to Title button on result overlay returns cleanly to Title screen
  await page.locator('.match-result-overlay [data-action="go-title"]').click();
  await page.waitForTimeout(200);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'title') {
    throw new Error('Return to Title button on result overlay failed!');
  }

  // Re-open result overlay and verify rematch button starts a fresh game cleanly
  await setupAnimSandbox({
    phase: 'end',
    round: 7,
    turnCount: 13,
    winner: 'A',
    winReason: 'annihilation',
    winDetail: 'annihilation',
    units: [],
    lastEvents: [{ type: 'win', winner: 'A', reason: 'annihilation', detail: 'annihilation' }],
  });
  await page.waitForTimeout(250);
  await page.locator('.match-result-overlay [data-action="new-game"]').click();
  await page.waitForTimeout(250);
  const restarted = await page.evaluate(() => window.__TURN_TA__.getState());
  if (restarted.phase !== 'draft') {
    throw new Error(`Rematch button failed to start new game, got phase=${restarted.phase}`);
  }

  // ===== v1.0 STORY MODE FULL E2E VERIFICATION & SCREENSHOTS =====
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([], true);
    window.__TURN_TA__.navigate('title');
  });
  await page.waitForTimeout(150);

  // Open Story Select from Title
  await page.locator('[data-action="open-story"]').click();
  await page.waitForTimeout(180);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'story-select') {
    throw new Error('Failed to navigate to story-select screen!');
  }
  const epLocksInitial = await page.evaluate(() =>
    [...document.querySelectorAll('.story-ep-card')].map((el) => el.hasAttribute('disabled')),
  );
  if (JSON.stringify(epLocksInitial) !== JSON.stringify([false, true, true, true])) {
    throw new Error(`Expected only Ep1 unlocked initially, got ${JSON.stringify(epLocksInitial)}`);
  }
  await checkNoScroll(page, 'Mobile Story Select (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '26-mobile-story-select.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Mobile Story Select iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // Enter Ep1 Intro ADV -> verify tap advances dialogue
  await page.locator('.story-ep-card[data-ep-id="1"]').click();
  await page.waitForTimeout(180);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'story-adv') {
    throw new Error('Failed to enter Ep1 ADV!');
  }
  // Advance to line 8 (女将登場「いらっしゃいませ。『ター宿』へようこそ」) to check scene & zero-spoiler emblem
  for (let i = 0; i < 8; i++) {
    await page.locator('.adv-dialogue-box').click();
    await page.waitForTimeout(40);
  }
  const okamiImgCheck = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('.story-adv-screen img')].map((el) => el.getAttribute('src'));
    const speaker = document.querySelector('.adv-speaker-tag')?.textContent?.trim();
    return { imgs, speaker };
  });
  if (okamiImgCheck.speaker !== '女将' || okamiImgCheck.imgs.some((s) => s?.includes('maap'))) {
    throw new Error(`Okami reveal spoiler check failed: ${JSON.stringify(okamiImgCheck)}`);
  }
  await checkNoScroll(page, 'Mobile Story ADV Ep1 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '27-mobile-story-adv-ep1.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Mobile Story ADV Ep1 iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // Click Skip -> starts Ep1 Fixed Battle Draft
  await page.locator('[data-action="story-adv-skip"]').click();
  await page.waitForTimeout(200);
  const ep1BattleState = await page.evaluate(() => window.__TURN_TA__.getState());
  if (
    ep1BattleState.phase !== 'draft' ||
    JSON.stringify(ep1BattleState.picks.B) !== JSON.stringify(['karaage', 'neko', 'celebu'])
  ) {
    throw new Error(`Ep1 fixed CPU deck mismatch: ${JSON.stringify(ep1BattleState.picks.B)}`);
  }
  await checkNoScroll(page, 'Mobile Story Battle Ep1 Draft (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '28-mobile-story-battle-ep1-draft.png') });

  // Draft 3 cards (karaage, neko, celebu) -> transitions cleanly to placement & battle!
  for (const cid of ['karaage', 'neko', 'celebu']) {
    await page.locator(`.draft-card[data-card-id="${cid}"]`).click();
    await page.waitForTimeout(60);
    await page.locator('[data-action="confirm-draft-pick"]').click();
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(600); // CPU places first
  const afterDraftPhase = await page.evaluate(() => window.__TURN_TA__.getState().phase);
  if (afterDraftPhase !== 'place') {
    throw new Error(`Expected place phase after Ep1 story draft, got ${afterDraftPhase}`);
  }

  // Test Story Defeat -> retry directly from battle without replaying intro!
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'end',
        round: 7,
        turnCount: 14,
        winner: 'B',
        winReason: 'annihilation',
        winDetail: 'annihilation',
        units: [],
        lastEvents: [{ type: 'win', winner: 'B', reason: 'annihilation', detail: 'annihilation' }],
      },
      { showResultOverlay: true, storyEpisodeId: 1 },
    );
  });
  await page.waitForTimeout(200);
  if (!(await page.locator('.match-result-overlay [data-action="story-retry-battle"]').isVisible())) {
    throw new Error('Story defeat retry button not visible!');
  }
  await page.locator('.match-result-overlay [data-action="story-retry-battle"]').click();
  await page.waitForTimeout(180);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'game') {
    throw new Error('Retry battle did not jump straight back to story battle!');
  }

  // Simulate Ep1 Victory -> click "結末会話へ進む" -> verify Ep1 clear saved & persists across reload & onboarding badge removed!
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1], true);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'end',
        round: 6,
        turnCount: 11,
        winner: 'A',
        winReason: 'annihilation',
        winDetail: 'erosion',
        units: [],
        lastEvents: [{ type: 'win', winner: 'A', reason: 'annihilation', detail: 'erosion' }],
      },
      { showResultOverlay: true, storyEpisodeId: 1 },
    );
  });
  await page.waitForTimeout(200);
  await page.locator('.match-result-overlay [data-action="story-to-epilogue"]').click();
  await page.waitForTimeout(180);
  if ((await page.evaluate(() => window.__TURN_TA__.getStoryState().advPhase)) !== 'epilogue') {
    throw new Error('Did not enter Ep1 epilogue after victory!');
  }
  // Skip epilogue -> returns to story-select with Ep1 cleared and Ep2 unlocked
  await page.locator('[data-action="story-adv-skip"]').click();
  await page.waitForTimeout(180);
  await page.reload({ waitUntil: 'networkidle' });
  const afterReloadTitle = await page.evaluate(() => ({
    cleared: window.__TURN_TA__.getStoryState().clearedEpisodes,
    hasOnboarding: !!document.querySelector('.kifuda-onboarding-badge'),
  }));
  if (
    JSON.stringify(afterReloadTitle.cleared) !== JSON.stringify([1]) ||
    afterReloadTitle.hasOnboarding
  ) {
    throw new Error(`Story clear persistence or onboarding removal failed: ${JSON.stringify(afterReloadTitle)}`);
  }
  console.log('Story Ep1 clear persistence & onboarding badge removal verified across reload!');

  // Capture Ep2 Mobile Story Battle (ミズノ 生ハーム vs ワニ)
  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(2);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'battle',
        round: 3,
        turnCount: 5,
        turnSide: 'A',
        picks: { A: ['wani', 'sokudo', 'karaage'], B: ['ham', 'ishi', 'doctor'] },
        units: [
          { uid: 'b1', cardId: 'ham', side: 'B', x: 1, y: 0, hp: 4, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b2', cardId: 'ishi', side: 'B', x: 0, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b3', cardId: 'doctor', side: 'B', x: 2, y: 0, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a1', cardId: 'wani', side: 'A', x: 1, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'sokudo', side: 'A', x: 2, y: 3, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a3', cardId: 'karaage', side: 'A', x: 0, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        log: ['[R2 ミズノ] 生ハームがチャージした'],
        lastEvents: [],
      },
      { storyEpisodeId: 2 },
    );
  });
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Story Battle Ep2 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '29-mobile-story-battle-ep2.png') });

  // Capture Ep4 Epilogue Reveal line (index 8: 最古参の客「ああ、すまないな、マープ」) on Mobile
  await page.evaluate(() => {
    window.__TURN_TA__.openStoryEpisode(4, 'epilogue', 8);
  });
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Mobile Story Epilogue Ep4 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '30-mobile-story-epilogue-ep4.png') });

  // Capture Story Select with Ep1-4 all cleared
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1, 2, 3, 4], true);
    window.__TURN_TA__.navigate('story-select');
  });
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Mobile Story Select All Cleared (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '31-mobile-story-select-cleared.png') });

  // Desktop (1280x800) Story Screenshots: Select / ADV / Battle / Epilogue
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1, 2], true);
    window.__TURN_TA__.navigate('story-select');
  });
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Desktop Story Select (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '32-desktop-story-select.png') });

  await page.evaluate(() => {
    window.__TURN_TA__.openStoryEpisode(2, 'intro', 7);
  });
  await page.waitForTimeout(180);
  await checkAllImagesLoaded(page, 'Desktop Story ADV Ep2');
  await checkNoScroll(page, 'Desktop Story ADV Ep2 (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '33-desktop-story-adv-ep2.png') });

  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(4);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'battle',
        round: 6,
        turnCount: 11,
        turnSide: 'A',
        picks: { A: ['soutou', 'wani', 'kisei'], B: ['maap', 'neko', 'uyu'] },
        units: [
          { uid: 'b1', cardId: 'maap', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b2', cardId: 'neko', side: 'B', x: 0, y: 1, hp: 4, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b3', cardId: 'uyu', side: 'B', x: 2, y: 1, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a1', cardId: 'soutou', side: 'A', x: 1, y: 3, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'wani', side: 'A', x: 2, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a3', cardId: 'kisei', side: 'A', x: 0, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        log: ['第6巡 侵食開始（最後列1ダメージ）', '[R6 最古参の客] マープを中央へ移動'],
        lastEvents: [],
      },
      { storyEpisodeId: 4 },
    );
  });
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Desktop Story Battle Ep4 (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '34-desktop-story-battle-ep4.png') });

  await page.evaluate(() => {
    window.__TURN_TA__.openStoryEpisode(4, 'epilogue', 14);
  });
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Desktop Story Epilogue Finale (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '35-desktop-story-epilogue-ep4.png') });

  // Verify direct file:// opening works without errors
  const fileUrl = 'file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await checkAllImagesLoaded(page, 'Direct file:// load');

  if (consoleErrors.length > 0) {
    throw new Error(`Console/page errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log('ALL BROWSER E2E CHECKS & SCREENSHOTS PASSED WITH ZERO ERRORS!');
} finally {
  await browser.close();
  server.close();
}
