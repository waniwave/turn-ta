import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium, firefox } from 'playwright-core';
import { EXP01_CARDS } from '../src/expansions/exp01/cards.ts';
import { CURRY_TRANSFORMED_ART, EXP02_CARDS } from '../src/expansions/exp02/cards.ts';
import { STORY_EPISODES } from '../src/data/story.ts';
import {
  chooseCpuAction,
  chooseCpuDraftPick,
  chooseCpuPlacement,
} from '../src/engine/index.ts';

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
  '.mp3': 'audio/mpeg',
  '.map': 'application/json',
};

const HAS_STORY_BGM = fs.existsSync(path.join(ROOT, 'assets/audio/bgm-story.mp3'));
if (!HAS_STORY_BGM) {
  console.warn('[WARN] assets/audio/bgm-story.mp3 is not present on disk (bgm-story.mp3 was missing from build root).');
}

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
  const missingStoryBgm404s = [];
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const locUrl = msg.location()?.url || '';
      if (!HAS_STORY_BGM && locUrl.includes('bgm-story.mp3')) {
        missingStoryBgm404s.push(msg.text());
        return;
      }
      consoleErrors.push(`console.error: ${msg.text()} (${locUrl})`);
    }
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

  // Verify v1.3 GitHub sync: title-showcase removed, enlarged logo clamp(190px,44vw,260px), & v1.0 story onboarding badge
  const titleCheck = await page.evaluate(() => {
    const hasShowcase = !!document.querySelector('.title-showcase');
    const storyBtn = document.querySelector('[data-action="open-story"]');
    const storyDisabled = !!storyBtn?.hasAttribute('disabled');
    const storyStamp = storyBtn?.querySelector('.shikomi-stamp')?.textContent?.trim() || null;
    const onboardingBadge = storyBtn?.querySelector('.kifuda-onboarding-badge')?.textContent?.trim() || null;
    const hasOnboardingClass = !!storyBtn?.classList.contains('is-onboarding');
    const logoImg = document.querySelector('.title-logo-img');
    const logoRect = logoImg ? logoImg.getBoundingClientRect() : null;
    const bgmInit = window.__TURN_TA__.getBgmState();
    return {
      hasShowcase,
      storyDisabled,
      storyStamp,
      onboardingBadge,
      hasOnboardingClass,
      logoOk: Boolean(logoImg && logoImg.getAttribute('src') === 'assets/logo.png' && logoImg.complete && logoImg.naturalWidth > 0),
      logoHeight: logoRect ? Math.round(logoRect.height) : 0,
      bgmInit,
    };
  });
  if (titleCheck.hasShowcase) throw new Error('v1.3 check failed: .title-showcase section should be removed!');
  if (titleCheck.storyDisabled || titleCheck.storyStamp !== null) {
    throw new Error(`Story button should be enabled with no 仕込み中 in v1.0+: ${JSON.stringify(titleCheck)}`);
  }
  if (titleCheck.onboardingBadge !== 'まずはここから' || !titleCheck.hasOnboardingClass) {
    throw new Error(`Onboarding badge "まずはここから" + amber frame missing before Ep1 clear: ${JSON.stringify(titleCheck)}`);
  }
  if (!titleCheck.logoOk || titleCheck.logoHeight < 185 || titleCheck.logoHeight > 265) {
    throw new Error(`Enlarged title logo assets/logo.png check failed: ${JSON.stringify(titleCheck)}`);
  }
  if (titleCheck.bgmInit.desiredTrack !== null || titleCheck.bgmInit.unlocked !== false) {
    throw new Error(`Expected silent title & locked autoplay before first gesture: ${JSON.stringify(titleCheck.bgmInit)}`);
  }
  await page.screenshot({ path: path.join(OUT_DIR, '12-mobile-title.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '24-mobile-title-v1-onboarding.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '44-mobile-v12-title-logo-png.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '45-mobile-v13-title-large-logo.png') });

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
  // v1.2 check: verify opponent picked card has big vermilion 相手 stamp & player has teal 自分 stamp, and tapping enemy card inspects it
  const draftStampCheck = await page.evaluate(() => {
    const enemyCard = document.querySelector('.draft-card.picked-enemy');
    const enemyMark = enemyCard?.querySelector('.picked-stamp.side-B .picked-stamp-mark')?.textContent?.trim();
    const playerCard = document.querySelector('.draft-card.picked-player');
    const playerMark = playerCard?.querySelector('.picked-stamp.side-A .picked-stamp-mark')?.textContent?.trim();
    return {
      hasEnemyCard: Boolean(enemyCard),
      enemyMark,
      hasPlayerCard: Boolean(playerCard),
      playerMark,
    };
  });
  if (
    !draftStampCheck.hasEnemyCard ||
    draftStampCheck.enemyMark !== '相手' ||
    !draftStampCheck.hasPlayerCard ||
    draftStampCheck.playerMark !== '自分'
  ) {
    throw new Error(`v1.2 normal draft stamp check failed: ${JSON.stringify(draftStampCheck)}`);
  }
  // Tap the opponent-picked card in the 3x3 pool to verify effect inspection works
  await page.locator('.draft-card.picked-enemy').first().click();
  await page.waitForTimeout(120);
  const enemyInspectTag = await page.evaluate(
    () => document.querySelector('.banzuke-card .inspector-tag.tag-B')?.textContent?.trim() || null,
  );
  if (enemyInspectTag !== '相手') {
    throw new Error(`Tapping opponent-picked draft card did not show 相手 inspector tag: ${enemyInspectTag}`);
  }
  await page.screenshot({ path: path.join(OUT_DIR, '41-mobile-v12-draft-normal-opponent-cards.png') });
  // Refocus an unpicked card for standard 01-mobile-draft.png
  await page.locator('.draft-card:not(.picked)').first().click();
  await page.waitForTimeout(100);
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

  // Restore 390x844 and showcase Erosion in progress (Round 14 「焦」 & Round 18 「滅」)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    const erosionState = {
      ...base,
      phase: 'battle',
      round: 14,
      turnCount: 27,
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
        '侵食ペナルティ（R13終了時）：最後列に1ダメージ',
        '[R14 CPU] 「宝石をちりばめた生ハーム」チャージ',
        '佐々木強さ議論スレ 中央列カウント2/3',
        '第14巡 侵食拡大（2列目まで焦げ目・1ダメージ）',
      ],
      lastEvents: [{ type: 'erosion_expand', round: 14, level: 1 }],
    };
    window.__TURN_TA__.setStateForVisualCheck(erosionState);
  });
  await page.waitForTimeout(200);
  // Select Maap (u1) so move & active targets (karaage at 0,1) both highlight!
  await page.locator('.piece-wrap[data-uid="u1"]').click();
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Erosion R14 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '05-mobile-erosion-r8.png') });

  // Round 18 「滅」 full-board erosion
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...cur,
      round: 18,
      turnCount: 35,
      log: [...cur.log, '第18巡 侵食加速：全15マスに「滅（2ダメージ）」'],
      lastEvents: [{ type: 'erosion_expand', round: 18, level: 2 }],
    });
  });
  await page.waitForTimeout(200);
  await checkNoScroll(page, 'Mobile Erosion R18 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '06-mobile-erosion-r12.png') });

  // Desktop viewport (1280x800) screenshots: Battle with Erosion & Draft
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...cur,
      round: 14,
      turnCount: 27,
      log: cur.log.filter((l) => !l.includes('第18巡')),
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

  // 10a: Erosion Countdown HUD + Non-blocking Round Start Toast (Round 10)
  await setupAnimSandbox({
    round: 10,
    lastEvents: [{ type: 'round_start', round: 10 }],
  });
  await page.waitForTimeout(180);
  const toastVisible = await page.locator('.round-toast').isVisible();
  if (!toastVisible) throw new Error('Round start toast did not appear!');
  await checkNoScroll(page, 'Mobile Erosion Countdown R10 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '10a-erosion-countdown-r4.png') });

  // 10b: Erosion Expand Moment (Round 14 -> newly scorched 2nd rows highlighted + expand toast)
  await setupAnimSandbox({
    round: 14,
    turnCount: 27,
    log: ['第14巡 侵食拡大（2列目まで焦げ目・1ダメージ）'],
    lastEvents: [
      { type: 'round_start', round: 14 },
      { type: 'erosion_expand', round: 14, level: 1 },
    ],
  });
  await page.waitForTimeout(200);
  const expandToastVisible = await page.locator('.round-toast.is-expand').isVisible();
  if (!expandToastVisible) throw new Error('Erosion expand toast did not appear!');
  const newlyScorchedCount = await page.locator('.cell.erosion-newly-scorched').count();
  if (newlyScorchedCount !== 6) throw new Error(`Expected 6 newly scorched cells at R14, got ${newlyScorchedCount}`);
  await checkNoScroll(page, 'Mobile Erosion Expand R14 (390x844)');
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
    await page.locator('.story-dlg-box').click();
    await page.waitForTimeout(40);
  }
  const okamiImgCheck = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('.story-vn-screen img')].map((el) => el.getAttribute('src'));
    const speaker = document.querySelector('.story-dlg-speaker')?.textContent?.trim();
    const bodyText = document.querySelector('.story-dlg-body')?.textContent?.trim();
    return { imgs, speaker, bodyText };
  });
  if (
    okamiImgCheck.speaker !== '女将' ||
    !okamiImgCheck.bodyText ||
    okamiImgCheck.imgs.some((s) => s?.includes('maap'))
  ) {
    throw new Error(`Okami reveal spoiler or text check failed: ${JSON.stringify(okamiImgCheck)}`);
  }
  await checkNoScroll(page, 'Mobile Story ADV Ep1 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '27-mobile-story-adv-ep1.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Mobile Story ADV Ep1 iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // Click Skip -> starts Ep1 Fixed Tutorial Draft (Tanaka picks D1 automatically)
  await page.locator('[data-action="story-adv-skip"]').click();
  await page.waitForTimeout(650);
  const ep1BattleState = await page.evaluate(() => window.__TURN_TA__.getState());
  if (
    ep1BattleState.phase !== 'draft' ||
    JSON.stringify(ep1BattleState.picks.B) !== JSON.stringify(['ham']) ||
    ep1BattleState.pickTurn !== 'A'
  ) {
    throw new Error(`v1.7 Ep1 tutorial draft D1 mismatch: ${JSON.stringify(ep1BattleState.picks.B)} turn=${ep1BattleState.pickTurn}`);
  }
  await checkNoScroll(page, 'Mobile Story Battle Ep1 Draft (390x844)');
  // Advance D1->D2 dialogue lines to reach D2 player pick prompt (wani highlighted, others masked)
  while (await page.evaluate(() => window.__TURN_TA__.getTutorialState().reading)) {
    await page.locator('[data-action="tut-next-line"]').first().click();
    await page.waitForTimeout(80);
  }
  const ep1DraftCheck = await page.evaluate(() => {
    const targetIds = [...document.querySelectorAll('.draft-card.tut-target-card')]
      .map((el) => el.getAttribute('data-card-id'));
    const enemyStampedIds = [...document.querySelectorAll('.draft-card.picked-enemy')]
      .map((el) => el.getAttribute('data-card-id'));
    const enemyMarks = [...document.querySelectorAll('.draft-card.picked-enemy .picked-stamp-mark')]
      .map((el) => el.textContent?.trim());
    return { targetIds, enemyStampedIds, enemyMarks };
  });
  if (
    JSON.stringify(ep1DraftCheck.targetIds) !== JSON.stringify(['wani']) ||
    JSON.stringify(ep1DraftCheck.enemyStampedIds) !== JSON.stringify(['ham']) ||
    ep1DraftCheck.enemyMarks.some((m) => m !== '相手')
  ) {
    throw new Error(`v1.7 Ep1 tutorial draft highlight check failed: ${JSON.stringify(ep1DraftCheck)}`);
  }
  await page.screenshot({ path: path.join(OUT_DIR, '28-mobile-story-battle-ep1-draft.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '42-mobile-v12-draft-story-ep1-opponent-cards.png') });
  // Also verify iPhone SE (375x667) zero-scroll on Story Ep1 Draft
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile Story Battle Ep1 Draft iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(80);

  // Complete guided D2 (wani), D4 (celebu), D6 (dangan) -> transitions to placement & battle
  for (const cid of ['wani', 'celebu', 'dangan']) {
    while (await page.evaluate(() => window.__TURN_TA__.getTutorialState().reading)) {
      await page.locator('[data-action="tut-next-line"]').first().click();
      await page.waitForTimeout(60);
    }
    await page.locator(`.draft-card.tut-target-card[data-card-id="${cid}"]`).click();
    await page.waitForTimeout(650);
  }
  const afterDraftPhase = await page.evaluate(() => window.__TURN_TA__.getState().phase);
  if (afterDraftPhase !== 'place') {
    throw new Error(`Expected place phase after Ep1 tutorial draft, got ${afterDraftPhase}`);
  }
  while (await page.evaluate(() => window.__TURN_TA__.getTutorialState().reading)) {
    await page.locator('[data-action="tut-next-line"]').first().click();
    await page.waitForTimeout(60);
  }
  await page.locator('[data-place-cell="0"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-place-cell="1"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-action="commit-placement"]').click();
  await page.waitForTimeout(350);
  const ep1PhaseNow = await page.evaluate(() => window.__TURN_TA__.getState().phase);
  if (ep1PhaseNow !== 'battle') {
    throw new Error(`Expected battle phase after Ep1 placement commit, got ${ep1PhaseNow}`);
  }
  await page.locator('.piece-wrap.tut-target-unit').click();
  await page.waitForTimeout(150);
  await checkNoScroll(page, 'Mobile Story Ep1 Battle (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '43-mobile-v12-ep1-battle.png') });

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

  // ===== v1.1 VERIFICATION: ALL STORY LINES TEXT VISIBILITY + 4 EVENT ARTS + AD-BLOCKER GUARD =====
  await page.setViewportSize({ width: 390, height: 844 });
  // Inject EasyList / AdGuard Base cosmetic filter ##.adv-text to guarantee immunity
  await page.addStyleTag({ content: '.adv-text { display: none !important; }' });

  let totalLinesChecked = 0;
  let totalEventArtLinesChecked = 0;
  for (const ep of STORY_EPISODES) {
    for (const phase of ['intro', 'epilogue']) {
      const lines = phase === 'intro' ? ep.intro : ep.epilogue;
      for (let i = 0; i < lines.length; i++) {
        const expected = lines[i];
        await page.evaluate(
          ({ epId, ph, idx }) => window.__TURN_TA__.openStoryEpisode(epId, ph, idx),
          { epId: ep.id, ph: phase, idx: i },
        );
        const check = await page.evaluate(() => {
          const body = document.querySelector('.story-dlg-body');
          const cs = body ? getComputedStyle(body) : null;
          const rect = body ? body.getBoundingClientRect() : null;
          const eventImg = document.querySelector('.story-vn-event-img');
          const stage = document.querySelector('.story-vn-stage');
          const stageRect = stage ? stage.getBoundingClientRect() : null;
          const imgRect = eventImg ? eventImg.getBoundingClientRect() : null;
          const badAdvClasses = [...document.querySelectorAll('[class]')].filter((el) =>
            [...el.classList].some((c) => c.startsWith('adv-')),
          ).length;
          return {
            exists: Boolean(body),
            text: body?.textContent?.trim() ?? '',
            display: cs?.display ?? null,
            visibility: cs?.visibility ?? null,
            opacity: cs ? Number(cs.opacity) : 0,
            width: rect?.width ?? 0,
            height: rect?.height ?? 0,
            hasEventImg: Boolean(eventImg),
            eventImgSrc: eventImg?.getAttribute('src') ?? null,
            eventImgComplete: eventImg ? eventImg.complete && eventImg.naturalWidth > 0 : false,
            eventImgFitsStage:
              imgRect && stageRect
                ? imgRect.width > 80 &&
                  imgRect.height > 60 &&
                  imgRect.left >= stageRect.left - 2 &&
                  imgRect.right <= stageRect.right + 2 &&
                  imgRect.top >= stageRect.top - 2 &&
                  imgRect.bottom <= stageRect.bottom + 2
                : false,
            badAdvClasses,
          };
        });

        if (
          !check.exists ||
          check.text !== expected.text ||
          check.display === 'none' ||
          check.visibility !== 'visible' ||
          check.opacity <= 0 ||
          check.width <= 0 ||
          check.height <= 0 ||
          check.badAdvClasses > 0
        ) {
          throw new Error(
            `Story text visibility check failed at Ep${ep.id} ${phase} ${i + 1}/${lines.length}: ${JSON.stringify(check)}`,
          );
        }

        if (expected.eventArt) {
          // Wait briefly if image still decoding on first visit
          if (!check.eventImgComplete) {
            await page.waitForTimeout(150);
            await checkAllImagesLoaded(page, `EventArt Ep${ep.id} ${phase} ${i + 1}`);
          }
          if (!check.hasEventImg || check.eventImgSrc !== expected.eventArt.src) {
            throw new Error(
              `Event art mismatch at Ep${ep.id} ${phase} ${i + 1}: expected ${expected.eventArt.src}, got ${check.eventImgSrc}`,
            );
          }
          // Spoiler guard: Maap event art must NEVER appear before Ep4 epilogue line 9/15 (idx 8)
          if (expected.eventArt.src.includes('maap') && !(ep.id === 4 && phase === 'epilogue' && i >= 8)) {
            throw new Error(`Spoiler violation: Maap event art shown early at Ep${ep.id} ${phase} ${i + 1}`);
          }
          totalEventArtLinesChecked++;
        } else if (check.hasEventImg) {
          throw new Error(`Unexpected event art shown on non-event line Ep${ep.id} ${phase} ${i + 1}`);
        }
        totalLinesChecked++;
      }
    }
  }
  console.log(
    `[Chromium] Verified ALL ${totalLinesChecked} story lines visible (with ##.adv-text active) & ${totalEventArtLinesChecked} event-art line bindings!`,
  );

  // Capture the 4 v1.1 Event Art + 4 Curry Story Event Art screenshots on Mobile (390x844) + check iPhone SE (375x667) zero-scroll
  const eventShots = [
    { ep: 1, phase: 'intro', idx: 1, file: '37-mobile-event-art-ep1-hole-inn.png', label: 'Event Art 1 (Ep1 Intro 2/23)' },
    { ep: 2, phase: 'intro', idx: 8, file: '38-mobile-event-art-ep2-bath-ham.png', label: 'Event Art 2 (Ep2 Intro 9/13)' },
    { ep: 3, phase: 'intro', idx: 7, file: '39-mobile-event-art-ep3-hall-debate.png', label: 'Event Art 3 (Ep3 Intro 8/12)' },
    { ep: 4, phase: 'epilogue', idx: 8, file: '40-mobile-event-art-ep4-annex-maap.png', label: 'Event Art 4 (Ep4 Epilogue 9/15)' },
    { ep: 5, phase: 'intro', idx: 0, file: '89-mobile-curry-event-ep1-corridor.png', label: 'Curry Event Art 1 (Curry Ep1 Intro 1/14)' },
    { ep: 6, phase: 'intro', idx: 0, file: '90-mobile-curry-event-ep2-silent-guest.png', label: 'Curry Event Art 2 (Curry Ep2 Intro 1/12)' },
    { ep: 7, phase: 'intro', idx: 0, file: '91-mobile-curry-event-ep3-naan-mountain.png', label: 'Curry Event Art 3 (Curry Ep3 Intro 1/11)' },
    { ep: 8, phase: 'intro', idx: 0, file: '92-mobile-curry-event-ep4-makanai-chef.png', label: 'Curry Event Art 4 (Curry Ep4 Intro 1/13)' },
  ];
  for (const s of eventShots) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(({ ep, phase, idx }) => window.__TURN_TA__.openStoryEpisode(ep, phase, idx), s);
    await page.waitForTimeout(200);
    await checkAllImagesLoaded(page, s.label);
    await checkNoScroll(page, `${s.label} Mobile (390x844)`);
    await page.screenshot({ path: path.join(OUT_DIR, s.file) });
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(100);
    await checkNoScroll(page, `${s.label} iPhone SE (375x667)`);
  }

  // ===== CURRY STORY (EXP02) FULL E2E VERIFICATION & SCREENSHOTS =====
  await page.setViewportSize({ width: 390, height: 844 });
  // 1) Locked before Ep4 clear
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1, 2, 3], true);
    window.__TURN_TA__.navigate('story-select');
  });
  await page.locator('[data-action="set-story-arc"][data-value="exp02"]').click();
  await page.waitForTimeout(140);
  const curryLocksBeforeEp4 = await page.evaluate(() =>
    [...document.querySelectorAll('.story-ep-card')].map((el) => el.hasAttribute('disabled')),
  );
  if (JSON.stringify(curryLocksBeforeEp4) !== JSON.stringify([true, true, true, true])) {
    throw new Error(`Expected Curry Ep1-4 all locked before Ep4 clear, got ${JSON.stringify(curryLocksBeforeEp4)}`);
  }

  // 2) Ep4 cleared -> Curry Ep1 (id 5) unlocked!
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1, 2, 3, 4], true);
    window.__TURN_TA__.navigate('story-select');
    window.__TURN_TA__.setStoryArc('exp02');
  });
  await page.waitForTimeout(160);
  const curryLocksAfterEp4 = await page.evaluate(() =>
    [...document.querySelectorAll('.story-ep-card')].map((el) => el.hasAttribute('disabled')),
  );
  if (JSON.stringify(curryLocksAfterEp4) !== JSON.stringify([false, true, true, true])) {
    throw new Error(`Expected only Curry Ep1 unlocked after Ep4 clear, got ${JSON.stringify(curryLocksAfterEp4)}`);
  }
  await checkNoScroll(page, 'Mobile Curry Story Select (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '88-mobile-curry-story-select.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile Curry Story Select iPhone SE (375x667)');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Desktop Curry Story Select (1280x800)');
  await page.setViewportSize({ width: 390, height: 844 });

  // 3) Enter Curry Ep1 -> skip intro -> draft with fixed CPU picks & recommended highlights -> defeat retry -> victory -> epilogue -> persistence across reload
  await page.locator('.story-ep-card[data-ep-id="5"]').click();
  await page.waitForTimeout(160);
  if ((await page.evaluate(() => window.__TURN_TA__.getStoryState().activeEpisodeId)) !== 5) {
    throw new Error('Failed to open Curry Ep1 (id 5)!');
  }
  await page.locator('[data-action="story-adv-skip"]').click();
  await page.waitForTimeout(180);
  const curryEp1BattleState = await page.evaluate(() => window.__TURN_TA__.getState());
  if (
    curryEp1BattleState.phase !== 'draft' ||
    JSON.stringify(curryEp1BattleState.picks.B) !== JSON.stringify(['empty_retort', 'wrong_ratio', 'big_naan'])
  ) {
    throw new Error(`Curry Ep1 draft state mismatch: ${JSON.stringify(curryEp1BattleState.picks)}`);
  }
  await checkNoScroll(page, 'Mobile Curry Ep1 Story Draft (390x844)');

  // Defeat retry check on Curry Ep1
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
      { showResultOverlay: true, storyEpisodeId: 5 },
    );
  });
  await page.waitForTimeout(160);
  await page.locator('.match-result-overlay [data-action="story-retry-battle"]').click();
  await page.waitForTimeout(160);
  if ((await page.evaluate(() => window.__TURN_TA__.getScreen())) !== 'game') {
    throw new Error('Curry Ep1 defeat retry failed!');
  }

  // Victory -> Epilogue -> skip -> Curry Ep1 clear persists across reload!
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'end',
        round: 6,
        turnCount: 11,
        winner: 'A',
        winReason: 'annihilation',
        winDetail: 'annihilation',
        units: [],
        lastEvents: [{ type: 'win', winner: 'A', reason: 'annihilation', detail: 'annihilation' }],
      },
      { showResultOverlay: true, storyEpisodeId: 5 },
    );
  });
  await page.waitForTimeout(160);
  await page.locator('.match-result-overlay [data-action="story-to-epilogue"]').click();
  await page.waitForTimeout(160);
  if ((await page.evaluate(() => window.__TURN_TA__.getStoryState().advPhase)) !== 'epilogue') {
    throw new Error('Curry Ep1 did not transition to epilogue!');
  }
  await page.locator('[data-action="story-adv-skip"]').click();
  await page.waitForTimeout(160);
  await page.reload({ waitUntil: 'networkidle' });
  const curryPersisted = await page.evaluate(() => window.__TURN_TA__.getStoryState().clearedEpisodes);
  if (JSON.stringify(curryPersisted) !== JSON.stringify([1, 2, 3, 4, 5])) {
    throw new Error(`Curry Ep1 clear did not persist across reload: ${JSON.stringify(curryPersisted)}`);
  }
  console.log('[Curry Story] Unlock, draft, defeat retry, epilogue & reload persistence verified!');

  // 4) Curry Ep4 Boss Battle & Finale & All-Cleared Select screenshots
  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(8);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'battle',
        round: 4,
        turnCount: 7,
        turnSide: 'A',
        picks: { A: ['rakkyo', 'hard_rice', 'fukujinzuke'], B: ['turmeric_rice', 'turmeric', 'wrong_ratio'] },
        reserve: { A: 'fukujinzuke', B: 'wrong_ratio' },
        units: [
          { uid: 'b1', cardId: 'turmeric_rice', side: 'B', x: 1, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0, isCurry: true },
          { uid: 'b2', cardId: 'turmeric', side: 'B', x: 0, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a1', cardId: 'rakkyo', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'hard_rice', side: 'A', x: 0, y: 2, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        log: ['[R3 まかない係] ターメリックライスが『カレー』へ変身（HP6全回復）'],
        lastEvents: [],
      },
      { storyEpisodeId: 8 },
    );
  });
  await page.waitForTimeout(200);
  await checkAllImagesLoaded(page, 'Mobile Curry Story Ep4 Battle');
  await checkNoScroll(page, 'Mobile Curry Story Ep4 Battle (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '93-mobile-curry-story-ep4-battle.png') });

  await page.evaluate(() => window.__TURN_TA__.openStoryEpisode(8, 'epilogue', 12));
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Mobile Curry Story Ep4 Finale (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '94-mobile-curry-story-ep4-finale.png') });

  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([1, 2, 3, 4, 5, 6, 7, 8], true);
    window.__TURN_TA__.navigate('story-select');
    window.__TURN_TA__.setStoryArc('exp02');
  });
  await page.waitForTimeout(180);
  await checkNoScroll(page, 'Mobile Curry Story Select All Cleared (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '95-mobile-curry-story-select-cleared.png') });

  // Reset story arc back to exp01 for subsequent legacy checks
  await page.evaluate(() => window.__TURN_TA__.setStoryArc('exp01'));

  // ===== v1.3 VERIFICATION: BGM ENGINE + ON-PIECE ACTIVE SKILL UI =====
  await page.setViewportSize({ width: 390, height: 844 });

  // 1) BGM track switching, autoplay unlock on first user gesture, battle mp3 decode/playback, and mute ON/OFF sync
  await page.evaluate(() => window.__TURN_TA__.startNewGame({ lottery: 'competitive', killsToWin: 3, seed: 4096 }));
  await page.waitForTimeout(200);
  // Trigger first user gesture after previous page.reload() so BGM unlocks cleanly
  await page.locator('.draft-card').first().click();
  await page.waitForTimeout(600);
  const bgmBattle = await page.evaluate(() => window.__TURN_TA__.getBgmState());
  if (
    !bgmBattle.unlocked ||
    bgmBattle.desiredTrack !== 'battle' ||
    bgmBattle.playingTrack !== 'battle' ||
    !bgmBattle.loadedTracks.includes('battle')
  ) {
    throw new Error(`v1.3 Battle BGM check failed: ${JSON.stringify(bgmBattle)}`);
  }
  // Mute via header button -> stops BGM
  await page.locator('[data-action="toggle-mute"]').click();
  await page.waitForTimeout(220);
  const bgmMuted = await page.evaluate(() => window.__TURN_TA__.getBgmState());
  if (!bgmMuted.muted || bgmMuted.playingTrack !== null) {
    throw new Error(`v1.3 BGM mute sync failed: ${JSON.stringify(bgmMuted)}`);
  }
  // Unmute via header button -> resumes battle BGM
  await page.locator('[data-action="toggle-mute"]').click();
  await page.waitForTimeout(260);
  const bgmUnmuted = await page.evaluate(() => window.__TURN_TA__.getBgmState());
  if (bgmUnmuted.muted || bgmUnmuted.playingTrack !== 'battle') {
    throw new Error(`v1.3 BGM unmute resume failed: ${JSON.stringify(bgmUnmuted)}`);
  }
  // Navigate to story-select -> desiredTrack === 'story'
  await page.evaluate(() => window.__TURN_TA__.navigate('story-select'));
  await page.waitForTimeout(260);
  const bgmStory = await page.evaluate(() => window.__TURN_TA__.getBgmState());
  if (bgmStory.desiredTrack !== 'story') {
    throw new Error(`v1.3 Story BGM route check failed: ${JSON.stringify(bgmStory)}`);
  }
  if (HAS_STORY_BGM && (bgmStory.playingTrack !== 'story' || !bgmStory.loadedTracks.includes('story'))) {
    throw new Error(`v1.3 Story BGM playback check failed: ${JSON.stringify(bgmStory)}`);
  }
  // Navigate back to title -> silent (desiredTrack === null)
  await page.evaluate(() => window.__TURN_TA__.navigate('title'));
  await page.waitForTimeout(220);
  const bgmTitle = await page.evaluate(() => window.__TURN_TA__.getBgmState());
  if (bgmTitle.desiredTrack !== null || bgmTitle.playingTrack !== null) {
    throw new Error(`v1.3 Title BGM fade-out check failed: ${JSON.stringify(bgmTitle)}`);
  }
  console.log('[v1.3 BGM] Verified battle MP3 decode/play, mute ON/OFF sync, and screen transitions!');

  // 2) On-Piece Active Skill UI: target highlight + direct tap execution (Maap -> Karaage)
  await page.evaluate(() => {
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
      picks: { A: ['maap', 'ori', 'ham'], B: ['karaage', 'wani', 'doctor'] },
      units: [
        { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'ori', side: 'A', x: 0, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a3', cardId: 'ham', side: 'A', x: 2, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b3', cardId: 'doctor', side: 'B', x: 0, y: 0, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['第4巡 開始（侵食開始まであと2巡）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(160);

  // Select Maap -> verify on-piece dock appears with 移動 & 発動, range+active highlight on (1,1), AND dock does not overlap (1,1)!
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(150);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(160);
  const maapDockCheck = await page.evaluate(() => {
    const dock = document.querySelector('.piece-action-dock');
    const targetCell = document.querySelector('.cell[data-x="1"][data-y="1"]');
    const dockRect = dock?.getBoundingClientRect();
    const targetRect = targetCell?.getBoundingClientRect();
    const overlapsTarget = Boolean(
      dockRect &&
        targetRect &&
        dockRect.left < targetRect.right &&
        dockRect.right > targetRect.left &&
        dockRect.top < targetRect.bottom &&
        dockRect.bottom > targetRect.top,
    );
    return {
      dockVisible: Boolean(dock),
      hasActiveHighlight: Boolean(targetCell?.classList.contains('hl-active')),
      hasRangeHighlight: Boolean(targetCell?.classList.contains('hl-range')),
      overlapsTarget,
      moveBtnText: dock?.querySelector('[data-action="dock-mode-move"]')?.textContent?.trim(),
      activeBtnText: dock?.querySelector('[data-action="dock-mode-active"]')?.textContent?.trim(),
    };
  });
  if (
    !maapDockCheck.dockVisible ||
    !maapDockCheck.hasActiveHighlight ||
    !maapDockCheck.hasRangeHighlight ||
    maapDockCheck.overlapsTarget
  ) {
    throw new Error(`v1.3 Maap on-piece active UI check failed: ${JSON.stringify(maapDockCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.3 Active UI Target (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '46-mobile-v13-active-ui-target.png') });

  // Also capture Desktop (1280x800) Active UI view
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(140);
  await checkNoScroll(page, 'Desktop v1.3 Active UI (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '49-desktop-v13-active-ui.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);

  // Tap target cell (1,1) directly to execute Maap's active skill!
  await page.locator('.cell[data-x="1"][data-y="1"]').click();
  await page.waitForTimeout(250);
  const afterMaapStrike = await page.evaluate(() => {
    const st = window.__TURN_TA__.getState();
    const b1 = st.units.find((u) => u.uid === 'b1');
    return { b1Hp: b1?.hp, b1Y: b1?.y };
  });
  if (afterMaapStrike.b1Hp !== 3 || afterMaapStrike.b1Y !== 0) {
    throw new Error(`Direct target tap execution failed for Maap: ${JSON.stringify(afterMaapStrike)}`);
  }

  // 3) Dual-mode Move/Active toggle on-piece (Ori: 移動 <-> 罠設置) + direct cell tap places trap
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 4,
      turnCount: 8,
      turnSide: 'A',
      units: [
        { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'ori', side: 'A', x: 0, y: 3, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a3', cardId: 'ham', side: 'A', x: 2, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 0, hp: 3, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  await page.locator('.piece-wrap[data-uid="a2"]').click();
  await page.waitForTimeout(120);
  // Default mode is move -> (1,3) is hl-move
  const oriMoveCount = await page.locator('.cell.hl-move').count();
  if (oriMoveCount === 0) throw new Error('Ori should highlight move cells in move mode');
  // Toggle to 罠設置 right on the piece!
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(150);
  const oriTrapCount = await page.locator('.cell.hl-active').count();
  if (oriTrapCount < 5) throw new Error(`Expected trap placement cells in Ori active mode, got ${oriTrapCount}`);
  await checkNoScroll(page, 'Mobile v1.3 Ori Dual Toggle (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '47-mobile-v13-active-ui-dual-toggle.png') });
  // Tap empty cell (1,1) to place trap directly
  await page.locator('.cell[data-x="1"][data-y="1"]').click();
  await page.waitForTimeout(200);
  const trapPlaced = await page.evaluate(() =>
    window.__TURN_TA__.getState().traps.some((t) => t.x === 1 && t.y === 1 && t.side === 'A'),
  );
  if (!trapPlaced) throw new Error('Tapping empty cell in Ori active mode did not place trap!');

  // 4) Disabled/Blocked Active Reason + Ham Charge 1-tap + Sealed Reason + iPhone SE zero-scroll
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 5,
      turnCount: 9,
      turnSide: 'A',
      units: [
        { uid: 'a1', cardId: 'ham', side: 'A', x: 1, y: 4, hp: 4, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'karaage', side: 'A', x: 0, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 1, moveLock: 0, centerCount: 0 },
        { uid: 'a3', cardId: 'ham', side: 'A', x: 2, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'wani', side: 'B', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'doctor', side: 'B', x: 2, y: 3, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  // Select charged Ham whose enemies are at distance 2 (blind spot!) -> reason clearly displayed + range 3-4 highlighted
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(160);
  const hamBlockedCheck = await page.evaluate(() => ({
    disabled: Boolean(document.querySelector('.piece-action-dock [data-action="dock-mode-active"]')?.hasAttribute('disabled')),
    reason: document.querySelector('.piece-dock-reason')?.textContent?.trim() || '',
    rangeCount: document.querySelectorAll('.cell.hl-range').length,
  }));
  if (!hamBlockedCheck.disabled || !hamBlockedCheck.reason.includes('死角') || hamBlockedCheck.rangeCount === 0) {
    throw new Error(`v1.3 Ham blind-spot blocked reason check failed: ${JSON.stringify(hamBlockedCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.3 Active Blocked Reason (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '48-mobile-v13-active-ui-blocked-reason.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.3 Active Blocked Reason iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(80);

  // Select sealed Karaage -> verify sealed reason displayed
  await page.locator('.piece-wrap[data-uid="a2"]').click();
  await page.waitForTimeout(120);
  const sealedReason = await page.evaluate(() => document.querySelector('.piece-dock-reason')?.textContent?.trim() || '');
  if (!sealedReason.includes('封じ')) {
    throw new Error(`v1.3 Sealed blocked reason missing: ${sealedReason}`);
  }

  // Select uncharged Ham (a3) -> tap チャージ発動 on-piece -> immediately becomes charged!
  await page.locator('.piece-wrap[data-uid="a3"]').click();
  await page.waitForTimeout(120);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(220);
  const hamChargedNow = await page.evaluate(
    () => window.__TURN_TA__.getState().units.find((u) => u.uid === 'a3')?.charged === true,
  );
  if (!hamChargedNow) throw new Error('v1.3 Uncharged Ham 1-tap on-piece charge failed!');
  console.log('[v1.3 Active UI] Verified on-piece dock, range highlight, direct target tap, dual-mode toggle, blocked reasons, and 1-tap charge!');

  // ===== v1.4/v1.5 VERIFICATION & SCREENSHOTS (Erosion Gauge + Preview Telegraph + Large Damage/Heal Pop-ups) =====
  // 0) v1.5 Always-visible Erosion Gauge at Round 1 (Game Start) & Marker Geometry Verification
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 1,
      turnCount: 0,
      turnSide: 'A',
      battleFirst: 'A',
      winner: null,
      winReason: null,
      winDetail: null,
      picks: { A: ['maap', 'doctor', 'ham'], B: ['karaage', 'soutou', 'wani'] },
      units: [
        { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 4, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a3', cardId: 'ham', side: 'A', x: 2, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 0, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'soutou', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b3', cardId: 'wani', side: 'B', x: 0, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['バトル開始！先攻はあなた'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(180);
  const r1GaugeCheck = await page.evaluate(() => {
    const hud = document.querySelector('.erosion-hud');
    const track = document.querySelector('.erosion-gauge-track');
    const fill = document.querySelector('.erosion-gauge-fill');
    const markers = [...document.querySelectorAll('.erosion-gauge-marker')];
    const oldSteps = document.querySelectorAll('.erosion-steps').length;
    const hudRect = hud?.getBoundingClientRect();
    const markerRects = markers.map((m) => ({
      text: m.textContent?.trim() || '',
      rect: m.getBoundingClientRect(),
    }));
    let markerOverlaps = false;
    for (let i = 0; i < markerRects.length - 1; i++) {
      if (markerRects[i].rect.right > markerRects[i + 1].rect.left - 1) {
        markerOverlaps = true;
      }
    }
    const allInsideHud = Boolean(
      hudRect &&
        markerRects.every(
          (m) => m.rect.left >= hudRect.left - 1 && m.rect.right <= hudRect.right + 1,
        ),
    );
    return {
      visible: Boolean(hud && track && fill),
      oldSteps,
      cdPillText: document.querySelector('.erosion-cd-pill')?.textContent?.trim() || '',
      markerLabels: markerRects.map((m) => m.text),
      markerOverlaps,
      allInsideHud,
      pct: Number(hud?.getAttribute('data-erosion-pct') || '0'),
    };
  });
  if (
    !r1GaugeCheck.visible ||
    r1GaugeCheck.oldSteps !== 0 ||
    r1GaugeCheck.cdPillText !== 'あと11巡→12R' ||
    JSON.stringify(r1GaugeCheck.markerLabels) !== '["12R","14R","16R","18R"]' ||
    r1GaugeCheck.markerOverlaps ||
    !r1GaugeCheck.allInsideHud ||
    r1GaugeCheck.pct <= 0
  ) {
    throw new Error(`v1.5 R1 Erosion Gauge check failed: ${JSON.stringify(r1GaugeCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.5 Erosion Gauge R1 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '56-mobile-v15-erosion-gauge-r1.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.5 Erosion Gauge R1 iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);

  // 1) Erosion Preview & Gauge at Round 11 (Imminent 12R back rows y=0,4) + Emphasized Countdown HUD
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 11,
      turnCount: 21,
      turnSide: 'A',
      battleFirst: 'A',
      winner: null,
      winReason: null,
      winDetail: null,
      picks: { A: ['maap', 'doctor', 'ham'], B: ['karaage', 'soutou', 'wani'] },
      units: [
        { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a3', cardId: 'ham', side: 'A', x: 2, y: 4, hp: 4, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'soutou', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b3', cardId: 'wani', side: 'B', x: 0, y: 1, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['第11巡 開始（次巡から侵食開始！第12巡・最後列1ダメ）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(180);
  const r11PreviewCheck = await page.evaluate(() => {
    const hudImminent = Boolean(document.querySelector('.erosion-hud.is-imminent'));
    const cdPillText = document.querySelector('.erosion-cd-pill')?.textContent?.trim() || '';
    const pct = Number(document.querySelector('.erosion-hud')?.getAttribute('data-erosion-pct') || '0');
    const previewCells = [...document.querySelectorAll('.cell.erosion-preview.erosion-preview-imminent')].map((el) => ({
      x: Number(el.getAttribute('data-x')),
      y: Number(el.getAttribute('data-y')),
      badge: el.querySelector('.erosion-preview-badge')?.textContent?.trim() || '',
    }));
    return { hudImminent, cdPillText, pct, previewCells };
  });
  if (
    !r11PreviewCheck.hudImminent ||
    !r11PreviewCheck.cdPillText.includes('12R') ||
    r11PreviewCheck.pct <= r1GaugeCheck.pct ||
    r11PreviewCheck.previewCells.length !== 6 ||
    !r11PreviewCheck.previewCells.every((c) => c.y === 0 || c.y === 4)
  ) {
    throw new Error(`v1.5 R11 Erosion Preview check failed: ${JSON.stringify(r11PreviewCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.5 Erosion Preview R11 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '50-mobile-v14-erosion-preview-r5.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '57-mobile-v15-erosion-gauge-r11.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.5 Erosion Preview R11 iPhone SE (375x667)');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(140);
  await checkNoScroll(page, 'Desktop v1.5 Erosion Preview R11 (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '54-desktop-v14-erosion-preview-r5.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '60-desktop-v15-erosion-gauge-r11.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);

  // 2) Erosion Preview & Gauge at Round 13 (Active 12R back rows + Imminent 14R 2nd rows y=1,3)
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...cur,
      round: 13,
      turnCount: 25,
      log: ['第13巡 開始（次は第14巡で2列目まで焦げ目・あと1巡）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(180);
  const r13PreviewCheck = await page.evaluate(() => ({
    activeEroCount: document.querySelectorAll('.cell.erosion-1').length,
    previewCount: document.querySelectorAll('.cell.erosion-preview.erosion-preview-imminent').length,
    previewYs: [...new Set([...document.querySelectorAll('.cell.erosion-preview')].map((el) => Number(el.getAttribute('data-y'))))].sort(),
    cdPillText: document.querySelector('.erosion-cd-pill')?.textContent?.trim() || '',
    pct: Number(document.querySelector('.erosion-hud')?.getAttribute('data-erosion-pct') || '0'),
    reachedMarkers: [...document.querySelectorAll('.erosion-gauge-marker.reached')].map((el) => el.textContent?.trim()),
  }));
  if (
    r13PreviewCheck.activeEroCount !== 6 ||
    r13PreviewCheck.previewCount !== 6 ||
    JSON.stringify(r13PreviewCheck.previewYs) !== '[1,3]' ||
    !r13PreviewCheck.cdPillText.includes('14R') ||
    r13PreviewCheck.pct <= r11PreviewCheck.pct ||
    JSON.stringify(r13PreviewCheck.reachedMarkers) !== '["12R"]'
  ) {
    throw new Error(`v1.5 R13 Erosion Preview check failed: ${JSON.stringify(r13PreviewCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.5 Erosion Preview R13 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '51-mobile-v14-erosion-preview-r7.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '58-mobile-v15-erosion-gauge-r13.png') });

  // 3) Verify R15 (3 center cells for 16R), R17 (all 15 cells escalating to 18R 滅-2), and R18 (0 preview cells, 100% full)
  let prevPct = r13PreviewCheck.pct;
  for (const spec of [
    { round: 15, expectedPreview: 3, expectedLv2: 0, expectedReached: 2, log: '第15巡 開始（次は第16巡で全マス焦げ目・あと1巡）' },
    { round: 17, expectedPreview: 15, expectedLv2: 15, expectedReached: 3, log: '第17巡 開始（次は第18巡「滅」全マス2ダメ・あと1巡）' },
    { round: 18, expectedPreview: 0, expectedLv2: 0, expectedReached: 4, log: '第18巡 侵食加速：全15マスが「滅」（毎巡2ダメージ）' },
  ]) {
    await page.evaluate((s) => {
      const cur = window.__TURN_TA__.getState();
      window.__TURN_TA__.setStateForVisualCheck({ ...cur, round: s.round, turnCount: s.round * 2 - 1, log: [s.log], lastEvents: [] });
    }, spec);
    await page.waitForTimeout(90);
    const cnt = await page.evaluate(() => ({
      preview: document.querySelectorAll('.cell.erosion-preview').length,
      lv2: document.querySelectorAll('.cell.erosion-preview-lv2').length,
      reached: document.querySelectorAll('.erosion-gauge-marker.reached').length,
      pct: Number(document.querySelector('.erosion-hud')?.getAttribute('data-erosion-pct') || '0'),
    }));
    if (
      cnt.preview !== spec.expectedPreview ||
      cnt.lv2 !== spec.expectedLv2 ||
      cnt.reached !== spec.expectedReached ||
      cnt.pct <= prevPct
    ) {
      throw new Error(`v1.5 R${spec.round} Erosion Gauge/Preview mismatch: expected ${JSON.stringify(spec)}, got ${JSON.stringify(cnt)} (prevPct=${prevPct})`);
    }
    prevPct = cnt.pct;
    if (spec.round === 17) {
      await checkNoScroll(page, 'Mobile v1.5 Erosion Gauge R17 (390x844)');
      await page.screenshot({ path: path.join(OUT_DIR, '59-mobile-v15-erosion-gauge-r17.png') });
    }
  }
  console.log('[v1.5 Erosion Gauge & Preview] Verified monotonic gauge R1->R11->R13->R15->R17->R18(100%), 4 non-overlapping markers (12R/14R/16R/18R), and board telegraphs!');

  // 4) Large Damage Pop-up + Non-conflicting Cut-in (相当老 4-damage heavy hit on top enemy + bottom cut-in)
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    const prevUnits = [
      { uid: 'a1', cardId: 'soutou', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a3', cardId: 'maap', side: 'A', x: 2, y: 4, hp: 3, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'sasaki', side: 'B', x: 1, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...cur,
        round: 5,
        turnSide: 'A',
        units: prevUnits.map((u) => (u.uid === 'b1' ? { ...u, hp: 2 } : u)),
        log: ['[R5 あなた] 相当老: 前に4ダメージ（HP6以上特効）'],
        lastEvents: [
          {
            type: 'active_use',
            uid: 'a1',
            side: 'A',
            cardId: 'soutou',
            cardName: '相当老',
            effectName: 'HP6以上特効（4ダメ）',
            targetUid: 'b1',
            fromX: 1,
            fromY: 2,
            toX: 1,
            toY: 1,
            isThreat: false,
            kind: 'attack',
          },
          {
            type: 'damage',
            uid: 'b1',
            cardId: 'sasaki',
            amount: 4,
            source: '相当老',
            destroyed: false,
            x: 1,
            y: 1,
          },
        ],
      },
      { prevUnits },
    );
  });
  await page.waitForTimeout(300);
  const dmgPopCheck = await page.evaluate(() => {
    const pop = document.querySelector('.combat-pop.is-dmg.is-heavy');
    const numEl = pop?.querySelector('.combat-pop-num');
    const cutin = document.querySelector('.active-cutin');
    const popRect = pop?.getBoundingClientRect();
    const cutinRect = cutin?.getBoundingClientRect();
    const overlapsCutin = Boolean(
      popRect &&
        cutinRect &&
        popRect.left < cutinRect.right &&
        popRect.right > cutinRect.left &&
        popRect.top < cutinRect.bottom &&
        popRect.bottom > cutinRect.top,
    );
    return {
      visible: Boolean(pop),
      numText: numEl?.textContent?.trim() || '',
      tagText: pop?.querySelector('.combat-pop-tag')?.textContent?.trim() || '',
      fontSize: numEl ? parseFloat(getComputedStyle(numEl).fontSize) : 0,
      cutinVisible: Boolean(cutin),
      cutinTop: Boolean(document.getElementById('cutin-host')?.classList.contains('cutin-top')),
      overlapsCutin,
    };
  });
  if (
    !dmgPopCheck.visible ||
    dmgPopCheck.numText !== '-4' ||
    dmgPopCheck.fontSize < 28 ||
    !dmgPopCheck.cutinVisible ||
    dmgPopCheck.overlapsCutin
  ) {
    throw new Error(`v1.4 Heavy Damage Pop-up + Cut-in check failed: ${JSON.stringify(dmgPopCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.4 Heavy Damage Pop + Cut-in (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '52-mobile-v14-damage-pop-cutin.png') });

  // 5) Large Heal Pop-up + Smart Top Cut-in (ドクターム healing bottom ally y=4 -> cut-in auto-shifts to top!)
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    const prevUnits = [
      { uid: 'a1', cardId: 'soutou', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a3', cardId: 'maap', side: 'A', x: 2, y: 4, hp: 3, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'sasaki', side: 'B', x: 1, y: 1, hp: 2, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...cur,
        round: 5,
        turnSide: 'A',
        units: prevUnits.map((u) => (u.uid === 'a3' ? { ...u, hp: 5 } : u)),
        log: ['[R5 あなた] ドクターム: 「マープ」を2回復'],
        lastEvents: [
          {
            type: 'active_use',
            uid: 'a2',
            side: 'A',
            cardId: 'doctor',
            cardName: 'ドクターム',
            effectName: '応急処置（味方2回復）',
            targetUid: 'a3',
            fromX: 0,
            fromY: 4,
            toX: 2,
            toY: 4,
            isThreat: false,
            kind: 'heal',
          },
          {
            type: 'heal',
            uid: 'a3',
            cardId: 'maap',
            amount: 2,
            x: 2,
            y: 4,
          },
        ],
      },
      { prevUnits },
    );
  });
  await page.waitForTimeout(300);
  const healPopCheck = await page.evaluate(() => {
    const pop = document.querySelector('.combat-pop.is-heal');
    const numEl = pop?.querySelector('.combat-pop-num');
    const cutin = document.querySelector('.active-cutin');
    const popRect = pop?.getBoundingClientRect();
    const cutinRect = cutin?.getBoundingClientRect();
    const overlapsCutin = Boolean(
      popRect &&
        cutinRect &&
        popRect.left < cutinRect.right &&
        popRect.right > cutinRect.left &&
        popRect.top < cutinRect.bottom &&
        popRect.bottom > cutinRect.top,
    );
    return {
      visible: Boolean(pop),
      numText: numEl?.textContent?.trim() || '',
      tagText: pop?.querySelector('.combat-pop-tag')?.textContent?.trim() || '',
      fontSize: numEl ? parseFloat(getComputedStyle(numEl).fontSize) : 0,
      cutinVisible: Boolean(cutin),
      cutinTop: Boolean(document.getElementById('cutin-host')?.classList.contains('cutin-top')),
      overlapsCutin,
    };
  });
  if (
    !healPopCheck.visible ||
    healPopCheck.numText !== '+2' ||
    healPopCheck.tagText !== '回復' ||
    healPopCheck.fontSize < 28 ||
    !healPopCheck.cutinVisible ||
    !healPopCheck.cutinTop ||
    healPopCheck.overlapsCutin
  ) {
    throw new Error(`v1.4 Heal Pop-up + Smart Top Cut-in check failed: ${JSON.stringify(healPopCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.4 Heal Pop + Top Cut-in (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '53-mobile-v14-heal-pop-top-cutin.png') });

  // 6) Multi-unit Erosion Damage Pop-ups (Round 12 erosion tick hitting back rows simultaneously)
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    const prevUnits = [
      { uid: 'a1', cardId: 'soutou', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'a3', cardId: 'maap', side: 'A', x: 2, y: 4, hp: 5, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'sasaki', side: 'B', x: 1, y: 1, hp: 2, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...cur,
        round: 12,
        turnSide: 'A',
        units: prevUnits.map((u) => (u.y === 0 || u.y === 4 ? { ...u, hp: u.hp - 1 } : u)),
        log: ['侵食ペナルティ（R12終了時）：最後列の3体に1ダメージ'],
        lastEvents: [
          { type: 'damage', uid: 'a2', cardId: 'doctor', amount: 1, source: '侵食', destroyed: false, x: 0, y: 4 },
          { type: 'damage', uid: 'a3', cardId: 'maap', amount: 1, source: '侵食', destroyed: false, x: 2, y: 4 },
          { type: 'damage', uid: 'b2', cardId: 'wani', amount: 1, source: '侵食', destroyed: false, x: 2, y: 0 },
          { type: 'erosion_tick', round: 12, level: 1, damagedUids: ['a2', 'a3', 'b2'] },
        ],
      },
      { prevUnits },
    );
  });
  await page.waitForTimeout(260);
  const eroPopCount = await page.locator('.combat-pop.is-dmg.is-erosion').count();
  if (eroPopCount !== 3) {
    throw new Error(`v1.4 Multi-unit Erosion Damage Pop-up count mismatch: expected 3, got ${eroPopCount}`);
  }
  await checkNoScroll(page, 'Mobile v1.4 Erosion Damage Pops (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '55-mobile-v14-erosion-damage-pop.png') });
  console.log('[v1.4 Damage/Heal Pop-ups] Verified big -4 damage, +2 heal with smart top cut-in, and simultaneous erosion pops with zero overlap!');

  // ===== v1.6 VERIFICATION & SCREENSHOTS (2+1 Reserve System, Open Reserve Slots, Teal Deploy Highlight, Counter Buffs) =====
  // 1) Placement screen: 2 units placed + 1 reserve pending + enemy open reserve visible
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'place',
      draftFirst: 'B',
      battleFirst: 'A',
      placeTurn: 'A',
      turnSide: null,
      round: 1,
      turnCount: 0,
      winner: null,
      winReason: null,
      winDetail: null,
      picks: { A: ['karaage', 'soutou', 'wani'], B: ['maap', 'neko', 'doctor'] },
      reserve: { A: null, B: 'doctor' },
      units: [
        { uid: 'b1', cardId: 'maap', side: 'B', x: 1, y: 0, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'neko', side: 'B', x: 0, y: 0, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['CPUの初期配置が完了（控え：ドクターム）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(150);
  // Before placing 2 units, commit button must be disabled and guide must say "まず2体を配置（残り1体は控え）"
  const prePlaceBtn = await page.locator('[data-action="commit-placement"]').evaluate((el) => ({
    disabled: el.hasAttribute('disabled'),
    text: el.textContent?.trim() || '',
  }));
  if (!prePlaceBtn.disabled || !prePlaceBtn.text.includes('まず2体を配置')) {
    throw new Error(`v1.6 placement pre-check failed: ${JSON.stringify(prePlaceBtn)}`);
  }
  // Auto-fill places exactly 2 units and marks the 3rd as 控え
  await page.locator('[data-action="auto-fill-place"]').click();
  await page.waitForTimeout(160);
  const postPlaceCheck = await page.evaluate(() => ({
    placedOnBoard: document.querySelectorAll('[data-place-cell] .piece-wrap').length,
    reservePendingTray: document.querySelectorAll('.tray-card.is-reserve-pending').length,
    enemyReserveVisible: Boolean(document.querySelector('.reserve-slot.side-B[data-reserve-state="ready"]')),
    commitDisabled: document.querySelector('[data-action="commit-placement"]')?.hasAttribute('disabled') ?? true,
    commitText: document.querySelector('[data-action="commit-placement"]')?.textContent?.trim() || '',
  }));
  if (
    postPlaceCheck.placedOnBoard !== 2 ||
    postPlaceCheck.reservePendingTray !== 1 ||
    !postPlaceCheck.enemyReserveVisible ||
    postPlaceCheck.commitDisabled
  ) {
    throw new Error(`v1.6 placement 2+1 check failed: ${JSON.stringify(postPlaceCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.6 Placement 2+1 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '61-mobile-v16-placement-2plus1.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.6 Placement 2+1 iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);

  // 2) Battle screen with both open reserve slots -> tap enemy reserve to inspect its ability
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 3,
      turnCount: 4,
      turnSide: 'A',
      battleFirst: 'A',
      winner: null,
      winReason: null,
      winDetail: null,
      picks: { A: ['karaage', 'soutou', 'wani'], B: ['maap', 'neko', 'kisei'] },
      reserve: { A: 'wani', B: 'kisei' },
      units: [
        { uid: 'a1', cardId: 'karaage', side: 'A', x: 0, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'soutou', side: 'A', x: 2, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'maap', side: 'B', x: 1, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'neko', side: 'B', x: 0, y: 1, hp: 4, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['第3巡 開始（両軍控え1体ずつ・完全公開）'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(160);
  // Tap enemy reserve (書き込み規制) -> inspector must display buffed v0.9 text & 控え status
  await page.locator('.reserve-slot.side-B[data-action="inspect-reserve"]').click();
  await page.waitForTimeout(140);
  const enemyInspectCheck = await page.evaluate(() => ({
    name: document.querySelector('.inspector-name')?.textContent?.trim() || '',
    text: document.querySelector('.inspector-text')?.textContent?.trim() || '',
    stats: document.querySelector('.inspector-stats')?.textContent?.trim() || '',
    ownReserveVisible: Boolean(document.querySelector('.reserve-slot.side-A[data-reserve-state="ready"]')),
  }));
  if (
    enemyInspectCheck.name !== '書き込み規制' ||
    !enemyInspectCheck.text.includes('2ダメージ') ||
    !enemyInspectCheck.stats.includes('控え') ||
    !enemyInspectCheck.ownReserveVisible
  ) {
    throw new Error(`v1.6 enemy reserve inspect check failed: ${JSON.stringify(enemyInspectCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.6 Reserve Slots (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '62-mobile-v16-reserve-slots.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.6 Reserve Slots iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);

  // 3) Tap own reserve slot (ワニ（本物）) -> highlights empty back-row cells (0,4) & (1,4) in teal (#6cc8bd)!
  await page.locator('.reserve-slot.side-A[data-action="tap-own-reserve"]').click();
  await page.waitForTimeout(160);
  const deployHlCheck = await page.evaluate(() => {
    const cells = [...document.querySelectorAll('.cell.hl-deploy')].map((el) => ({
      x: Number(el.getAttribute('data-x')),
      y: Number(el.getAttribute('data-y')),
      tag: el.querySelector('.cell-target-tag.is-deploy')?.textContent?.trim() || '',
    }));
    const inspName = document.querySelector('.inspector-name')?.textContent?.trim() || '';
    const inspText = document.querySelector('.inspector-text')?.textContent?.trim() || '';
    return { cells, inspName, inspText };
  });
  if (
    deployHlCheck.cells.length !== 2 ||
    !deployHlCheck.cells.every((c) => c.y === 4 && c.tag === '出撃') ||
    deployHlCheck.inspName !== 'ワニ（本物）' ||
    !deployHlCheck.inspText.includes('隣接する敵なら2ダメージ')
  ) {
    throw new Error(`v1.6 deploy highlight check failed: ${JSON.stringify(deployHlCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.6 Deploy Highlight (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '63-mobile-v16-deploy-highlight.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(100);
  await checkNoScroll(page, 'Mobile v1.6 Deploy Highlight iPhone SE (375x667)');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(140);
  await checkNoScroll(page, 'Desktop v1.6 Deploy Highlight (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '65-desktop-v16-deploy-highlight.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(120);

  // Tap highlighted cell (1,4) -> executes DEPLOY, switches turn to B, and marks reserve slot as 出撃済!
  await page.locator('.cell.hl-deploy[data-cell-deploy="1,4"]').click();
  await page.waitForTimeout(240);
  const afterDeployCheck = await page.evaluate(() => {
    const stNow = window.__TURN_TA__.getState();
    const wani = stNow.units.find((u) => u.side === 'A' && u.cardId === 'wani');
    const emptySlotText = document.querySelector('.reserve-slot.side-A.is-empty .reserve-empty-text')?.textContent?.trim() || '';
    return {
      reserveA: stNow.reserve.A,
      turnSide: stNow.turnSide,
      waniPos: wani ? `${wani.x},${wani.y}` : null,
      emptySlotText,
    };
  });
  if (
    afterDeployCheck.reserveA !== null ||
    afterDeployCheck.turnSide !== 'B' ||
    afterDeployCheck.waniPos !== '1,4' ||
    afterDeployCheck.emptySlotText !== '出撃済'
  ) {
    throw new Error(`v1.6 after-deploy check failed: ${JSON.stringify(afterDeployCheck)}`);
  }
  await checkNoScroll(page, 'Mobile v1.6 After Deploy (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '64-mobile-v16-after-deploy.png') });

  // 4) Back row full -> reserve deploy blocked (0 hl-deploy cells, 最後列満員 badge)
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 4,
      turnSide: 'A',
      winner: null,
      winReason: null,
      winDetail: null,
      reserve: { A: 'wani', B: null },
      units: [
        { uid: 'a1', cardId: 'karaage', side: 'A', x: 0, y: 4, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'soutou', side: 'A', x: 1, y: 4, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'maap', side: 'B', x: 2, y: 4, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'neko', side: 'B', x: 0, y: 0, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['自陣最後列3マスがすべて埋まっている状態'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  await page.locator('.reserve-slot.side-A[data-action="tap-own-reserve"]').click();
  await page.waitForTimeout(120);
  const blockedDeployCheck = await page.evaluate(() => ({
    hlCount: document.querySelectorAll('.cell.hl-deploy').length,
    badge: document.querySelector('.reserve-slot.side-A .reserve-state-pill.is-blocked')?.textContent?.trim() || '',
    hint: document.querySelector('.deck-hint.is-warn')?.textContent?.trim() || '',
  }));
  if (
    blockedDeployCheck.hlCount !== 0 ||
    blockedDeployCheck.badge !== '最後列満員' ||
    !blockedDeployCheck.hint.includes('出撃不可')
  ) {
    throw new Error(`v1.6 blocked deploy check failed: ${JSON.stringify(blockedDeployCheck)}`);
  }
  console.log('[v1.6 Reserve System] Verified 2+1 placement, open reserve slots & inspection, teal deploy highlight & execution, 出撃済 state, and full back-row block!');

  // ===== v1.7 COMPLETE FIXED TUTORIAL (EP1 FULL 19-TURN BROWSER WALKTHROUGH + SKIP + SCREENSHOTS) =====
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([], true);
    window.__TURN_TA__.startStoryBattle(1);
  });
  // Switch to fast anim speed for brisk E2E walkthrough
  await page.locator('[data-action="toggle-speed"]').click();
  await page.waitForTimeout(550);

  const advanceTutDialogue = async () => {
    let guard = 0;
    while (guard++ < 10 && (await page.evaluate(() => window.__TURN_TA__.getTutorialState().reading))) {
      await page.locator('[data-action="tut-next-line"]').first().click();
      await page.waitForTimeout(55);
    }
  };

  // D1 -> D2 (wani)
  await advanceTutDialogue();
  await checkNoScroll(page, 'Mobile v1.7 Tutorial Draft D2 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '66-mobile-v17-tutorial-draft.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(80);
  await checkNoScroll(page, 'Mobile v1.7 Tutorial Draft D2 iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  // Verify clicking a masked card in draft does NOT pick it
  await page.evaluate(() => {
    const masked = document.querySelector('.draft-card.tut-masked');
    if (masked) masked.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await page.waitForTimeout(60);
  if ((await page.evaluate(() => window.__TURN_TA__.getState().picks.A.length)) !== 0) {
    throw new Error('v1.7 Tutorial: clicking masked draft card should be ignored!');
  }

  for (const cid of ['wani', 'celebu', 'dangan']) {
    await advanceTutDialogue();
    await page.locator(`.draft-card.tut-target-card[data-card-id="${cid}"]`).click();
    await page.waitForTimeout(420);
  }

  // Placement phase
  await advanceTutDialogue();
  await checkNoScroll(page, 'Mobile v1.7 Tutorial Place (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '67-mobile-v17-tutorial-place.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(80);
  await checkNoScroll(page, 'Mobile v1.7 Tutorial Place iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });

  await page.locator('[data-place-cell="0"]').click();
  await page.waitForTimeout(80);
  await page.locator('[data-place-cell="1"]').click();
  await page.waitForTimeout(80);
  await page.locator('[data-action="commit-placement"]').click();
  await page.waitForTimeout(240);

  // Play all 10 player turns (Turns 1, 3, 5, 7, 9, 11, 13, 15, 17, 19) through real browser clicks!
  const playerTurns = [
    { turn: 1, kind: 'MOVE', target: '0,3' },
    { turn: 3, kind: 'MOVE', target: '0,2' },
    { turn: 5, kind: 'ACTIVE', target: '0,0' },
    { turn: 7, kind: 'ACTIVE', target: '1,3' },
    { turn: 9, kind: 'ACTIVE', target: '1,2' },
    { turn: 11, kind: 'DEPLOY', target: '2,4' },
    { turn: 13, kind: 'MOVE', target: '2,2' },
    { turn: 15, kind: 'ACTIVE', target: '2,1' },
    { turn: 17, kind: 'ACTIVE', target: '0,1' },
    { turn: 19, kind: 'ACTIVE', target: '0,1' },
  ];

  for (const pt of playerTurns) {
    // Wait until it's player A's turn (skipping CPU playback delay if needed)
    let waitGuard = 0;
    while (waitGuard++ < 40) {
      const stNow = await page.evaluate(() => window.__TURN_TA__.getState());
      if (stNow.phase === 'battle' && stNow.turnSide === 'A' && stNow.turnCount + 1 === pt.turn) break;
      const skipBtn = page.locator('[data-action="skip-anim"]').first();
      if (await skipBtn.isVisible()) {
        await skipBtn.click();
      }
      await page.waitForTimeout(100);
    }
    const stCheck = await page.evaluate(() => window.__TURN_TA__.getState());
    if (stCheck.turnCount + 1 !== pt.turn || stCheck.turnSide !== 'A') {
      throw new Error(`v1.7 Tutorial expected Turn ${pt.turn} (A), got turnCount=${stCheck.turnCount} side=${stCheck.turnSide}`);
    }

    await advanceTutDialogue();

    if (pt.turn === 1) {
      await page.locator('.piece-wrap.tut-target-unit').click();
      await page.waitForTimeout(120);
      await checkNoScroll(page, 'Mobile v1.7 Tutorial Turn 1 Move (390x844)');
      await page.screenshot({ path: path.join(OUT_DIR, '68-mobile-v17-tutorial-turn1-move.png') });
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(80);
      await checkNoScroll(page, 'Mobile v1.7 Tutorial Turn 1 Move iPhone SE (375x667)');
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator(`[data-cell-move="${pt.target}"]`).click();
    } else if (pt.turn === 5) {
      await page.locator('.piece-wrap.tut-target-unit').click();
      await page.waitForTimeout(120);
      await checkNoScroll(page, 'Mobile v1.7 Tutorial Turn 5 Pull (390x844)');
      await page.screenshot({ path: path.join(OUT_DIR, '69-mobile-v17-tutorial-turn5-pull.png') });
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(80);
      await checkNoScroll(page, 'Mobile v1.7 Tutorial Turn 5 Pull iPhone SE (375x667)');
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator(`[data-cell-active="${pt.target}"]`).click();
    } else if (pt.turn === 11) {
      await checkNoScroll(page, 'Mobile v1.7 Tutorial Turn 11 Deploy (390x844)');
      await page.locator('.reserve-slot.tut-target-reserve').click();
      await page.waitForTimeout(120);
      await page.screenshot({ path: path.join(OUT_DIR, '70-mobile-v17-tutorial-turn11-deploy.png') });
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.waitForTimeout(120);
      await checkNoScroll(page, 'Desktop v1.7 Tutorial Turn 11 Deploy (1280x800)');
      await page.screenshot({ path: path.join(OUT_DIR, '71-desktop-v17-tutorial-battle.png') });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(80);
      await page.locator(`[data-cell-deploy="${pt.target}"]`).click();
    } else if (pt.kind === 'MOVE') {
      await page.locator('.piece-wrap.tut-target-unit').click();
      await page.waitForTimeout(80);
      await page.locator(`[data-cell-move="${pt.target}"]`).click();
    } else if (pt.kind === 'ACTIVE') {
      await page.locator('.piece-wrap.tut-target-unit').click();
      await page.waitForTimeout(80);
      await page.locator(`[data-cell-active="${pt.target}"]`).click();
    }

    await page.waitForTimeout(160);
  }

  // Wait for Turn 19 Victory overlay
  await page.waitForTimeout(750);
  const v17EndState = await page.evaluate(() => ({
    state: window.__TURN_TA__.getState(),
    story: window.__TURN_TA__.getStoryState(),
    overlayVisible: !!document.querySelector('.match-result-overlay.outcome-win'),
  }));
  if (
    v17EndState.state.phase !== 'end' ||
    v17EndState.state.winner !== 'A' ||
    v17EndState.state.turnCount !== 19 ||
    !v17EndState.story.clearedEpisodes.includes(1) ||
    !v17EndState.overlayVisible
  ) {
    throw new Error(`v1.7 Tutorial 19-turn victory check failed: ${JSON.stringify(v17EndState)}`);
  }
  await checkNoScroll(page, 'Mobile v1.7 Tutorial Victory (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '72-mobile-v17-tutorial-victory.png') });

  // Verify Skip Tutorial button (2nd playthrough flow) jumps cleanly to epilogue & saves clear
  await page.evaluate(() => {
    window.__TURN_TA__.setStoryProgressForTest([], true);
    window.__TURN_TA__.startStoryBattle(1);
  });
  await page.waitForTimeout(450);
  await page.locator('[data-action="skip-tutorial"]').click();
  await page.waitForTimeout(180);
  const skipTutCheck = await page.evaluate(() => ({
    screen: window.__TURN_TA__.getScreen(),
    story: window.__TURN_TA__.getStoryState(),
  }));
  if (
    skipTutCheck.screen !== 'story-adv' ||
    skipTutCheck.story.advPhase !== 'epilogue' ||
    !skipTutCheck.story.clearedEpisodes.includes(1)
  ) {
    throw new Error(`v1.7 Skip Tutorial button check failed: ${JSON.stringify(skipTutCheck)}`);
  }
  // Restore normal anim speed
  await page.evaluate(() => {
    window.__TURN_TA__.navigate('settings');
  });
  await page.locator('[data-action="set-speed"][data-value="normal"]').click();
  console.log('[v1.7 Ep1 Complete Fixed Tutorial] Verified full D1-D6 draft, 2+1 guided placement, all 19 scripted turns to victory in Chromium, zero-scroll (390x844 / 375x667 / 1280x800), and Skip Tutorial button!');

  // ===== v1.8 VERIFICATION: VERSION v1.8 + EP2 12R EROSION WARNING BUBBLE (NON-BLOCKING, ONCE ONLY, NO EARLY TRIGGER) =====
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.__TURN_TA__.navigate('title'));
  await page.waitForTimeout(120);
  const v18VerCheck = await page.evaluate(() => ({
    title: document.title,
    footerVer: document.querySelector('.title-version')?.textContent?.trim() || '',
  }));
  if (!v18VerCheck.title.includes('v1.8') || v18VerCheck.footerVer !== 'v1.8') {
    throw new Error(`v1.8 version label check failed: ${JSON.stringify(v18VerCheck)}`);
  }

  // Case A: Ep2 finishes before R11 (R8 win) -> erosion warning must NEVER appear
  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(2);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'battle',
        round: 8,
        turnCount: 14,
        turnSide: 'A',
        battleFirst: 'A',
        winner: null,
        winReason: null,
        winDetail: null,
        picks: { A: ['wani', 'sokudo', 'karaage'], B: ['ham', 'ishi', 'doctor'] },
        reserve: { A: null, B: null },
        units: [
          { uid: 'a1', cardId: 'karaage', side: 'A', x: 1, y: 2, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b1', cardId: 'ham', side: 'B', x: 1, y: 1, hp: 1, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        traps: [],
        log: ['第8巡 開始'],
        lastEvents: [],
      },
      { storyEpisodeId: 2 },
    );
  });
  await page.waitForTimeout(100);
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({
      type: 'ACTIVE',
      uid: 'a1',
      targetUid: 'b1',
      x: 1,
      y: 1,
      label: '唐揚げコンボ: 撃破',
    });
  });
  await page.waitForTimeout(150);
  const ep2EarlyEndCheck = await page.evaluate(() => ({
    phase: window.__TURN_TA__.getState().phase,
    story: window.__TURN_TA__.getStoryState(),
    hasWarnDom: Boolean(document.querySelector('[data-ep2-erosion-warning="1"]')),
  }));
  if (
    ep2EarlyEndCheck.phase !== 'end' ||
    ep2EarlyEndCheck.story.ep2ErosionWarningShown ||
    ep2EarlyEndCheck.story.ep2ErosionWarningVisible ||
    ep2EarlyEndCheck.hasWarnDom
  ) {
    throw new Error(`v1.8 Ep2 early-end check failed (warning must not appear): ${JSON.stringify(ep2EarlyEndCheck)}`);
  }

  // Case B: Ep2 transitions R10 -> R11 via real dispatch -> Okami warning appears once, non-blocking, gauge highlighted, R12 scorches back rows
  await page.evaluate(() => {
    window.__TURN_TA__.startStoryBattle(2);
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        phase: 'battle',
        round: 10,
        turnCount: 19,
        turnSide: 'B',
        battleFirst: 'A',
        winner: null,
        winReason: null,
        winDetail: null,
        picks: { A: ['wani', 'sokudo', 'karaage'], B: ['ham', 'ishi', 'doctor'] },
        reserve: { A: 'karaage', B: 'doctor' },
        units: [
          { uid: 'a1', cardId: 'wani', side: 'A', x: 0, y: 4, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'sokudo', side: 'A', x: 2, y: 2, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b1', cardId: 'ham', side: 'B', x: 1, y: 0, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b2', cardId: 'ishi', side: 'B', x: 0, y: 1, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        traps: [],
        log: ['第10巡 進行中'],
        lastEvents: [],
      },
      { storyEpisodeId: 2 },
    );
  });
  await page.waitForTimeout(100);
  // B finishes R10 -> advances to R11 (Player A's turn, 12R imminent preview!)
  await page.evaluate(() => {
    window.__TURN_TA__.dispatchForTest({ type: 'PASS', label: '任意パス' });
  });
  await page.waitForTimeout(180);

  const ep2R11Check = await page.evaluate(() => {
    const warnEl = document.querySelector('[data-ep2-erosion-warning="1"]');
    const bodyText = warnEl?.querySelector('.tut-guide-body')?.textContent?.trim() || '';
    const hudHl = Boolean(document.querySelector('.erosion-hud.is-tut-highlight.is-imminent'));
    const previewCount = document.querySelectorAll('.cell.erosion-preview.erosion-preview-imminent').length;
    return {
      round: window.__TURN_TA__.getState().round,
      story: window.__TURN_TA__.getStoryState(),
      warnVisible: Boolean(warnEl),
      bodyText,
      hudHl,
      previewCount,
    };
  });
  if (
    ep2R11Check.round !== 11 ||
    !ep2R11Check.story.ep2ErosionWarningShown ||
    !ep2R11Check.story.ep2ErosionWarningVisible ||
    !ep2R11Check.warnVisible ||
    !ep2R11Check.bodyText.includes('12ラウンド目') ||
    !ep2R11Check.hudHl ||
    ep2R11Check.previewCount !== 6
  ) {
    throw new Error(`v1.8 Ep2 R11 erosion warning check failed: ${JSON.stringify(ep2R11Check)}`);
  }

  await checkNoScroll(page, 'Mobile v1.8 Ep2 Erosion Warning R11 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '73-mobile-v18-ep2-erosion-warning-r11.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(90);
  await checkNoScroll(page, 'Mobile v1.8 Ep2 Erosion Warning R11 iPhone SE (375x667)');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Desktop v1.8 Ep2 Erosion Warning R11 (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '74-desktop-v18-ep2-erosion-warning-r11.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);

  // Verify non-blocking: Player A can directly select and move unit a1 WITHOUT clicking dismiss first!
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(120);
  const a1CanMoveDirectly = await page.locator('[data-cell-move="0,3"]').isVisible();
  if (!a1CanMoveDirectly) {
    throw new Error('v1.8 Ep2 erosion warning blocked unit selection/movement!');
  }

  // Verify dismiss button closes bubble cleanly and does NOT reappear on R12
  await page.locator('[data-action="dismiss-ep2-erosion-warning"]').click();
  await page.waitForTimeout(120);
  if (await page.locator('[data-ep2-erosion-warning="1"]').isVisible()) {
    throw new Error('v1.8 Ep2 erosion warning did not dismiss on click!');
  }

  // Move already-selected a1 to (0,3) on R11 (dismissing warning preserved selection!) and let B pass -> enters R12
  await page.locator('[data-cell-move="0,3"]').click();
  await page.waitForTimeout(200);
  await page.evaluate(() => {
    if (window.__TURN_TA__.getState().turnSide === 'B') {
      window.__TURN_TA__.dispatchForTest({ type: 'PASS', label: '任意パス' });
    }
  });
  await page.waitForTimeout(220);
  const ep2R12Check = await page.evaluate(() => ({
    round: window.__TURN_TA__.getState().round,
    scorchedCount: document.querySelectorAll('.cell.erosion-1').length,
    warnVisible: Boolean(document.querySelector('[data-ep2-erosion-warning="1"]')),
    warnShown: window.__TURN_TA__.getStoryState().ep2ErosionWarningShown,
  }));
  if (
    ep2R12Check.round !== 12 ||
    ep2R12Check.scorchedCount !== 6 ||
    ep2R12Check.warnVisible ||
    !ep2R12Check.warnShown
  ) {
    throw new Error(`v1.8 Ep2 R12 actual scorch / single-show check failed: ${JSON.stringify(ep2R12Check)}`);
  }
  await checkNoScroll(page, 'Mobile v1.8 Ep2 Erosion Scorch R12 (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '75-mobile-v18-ep2-erosion-scorch-r12.png') });
  console.log('[v1.8 Ep2 Erosion Warning] Verified non-blocking R11 warning, gauge highlight, dismiss, single-show, no early trigger, and R12 actual scorch!');

  // ===== EXP02 CURRY EXPANSION VERIFICATION & SCREENSHOTS =====
  await page.setViewportSize({ width: 390, height: 844 });
  // 1) Preload verify all 18 EXP02 card artworks + transformed Curry artwork
  await page.evaluate(async (paths) => {
    for (const src of paths) {
      await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => (img.naturalWidth > 0 ? resolve() : reject(new Error(`Zero width: ${src}`)));
        img.onerror = () => reject(new Error(`Failed to load: ${src}`));
        img.src = src;
      });
    }
  }, [...EXP02_CARDS.map((c) => c.artPath), CURRY_TRANSFORMED_ART]);

  // 2) Match Select: 9-slot wooden expansion toggle UI (min 1 ON, auto pool count, localStorage persistence) + zero-scroll
  await page.evaluate(() => window.__TURN_TA__.navigate('match-select'));
  await page.waitForTimeout(120);
  const expGridCheck = await page.evaluate(() => ({
    totalSlots: document.querySelectorAll('.exp-slot-tile').length,
    futureSlots: document.querySelectorAll('.exp-slot-tile.is-future').length,
    active: window.__TURN_TA__.getSettings().activeExpansions,
  }));
  if (expGridCheck.totalSlots !== 9 || expGridCheck.futureSlots !== 7) {
    throw new Error(`Expected 9 total slots (7 future 仕込み中), got ${JSON.stringify(expGridCheck)}`);
  }

  // Toggle exp02 ON -> both exp01 + exp02 active (36 cards!)
  await page.locator('[data-action="toggle-expansion"][data-exp-id="exp02"]').click();
  await page.waitForTimeout(100);
  const mixedCheck = await page.evaluate(() => ({
    active: window.__TURN_TA__.getSettings().activeExpansions,
    poolPill: document.querySelector('.exp-board-pool-pill')?.textContent?.trim(),
    rulesText: document.querySelector('.mode-card-rules')?.textContent?.trim(),
  }));
  if (
    JSON.stringify(mixedCheck.active) !== JSON.stringify(['exp01', 'exp02']) ||
    !mixedCheck.poolPill?.includes('36枚') ||
    !mixedCheck.rulesText?.includes('全36枚')
  ) {
    throw new Error(`Mixed 2-expansion toggle check failed: ${JSON.stringify(mixedCheck)}`);
  }
  await checkNoScroll(page, 'Mobile 9-Slot Match Select Mixed (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '76-mobile-curry-match-select.png') });
  await page.screenshot({ path: path.join(OUT_DIR, '81-mobile-online-exp-select.png') });

  // Toggle exp01 OFF -> only exp02 active (18 cards), then try turning exp02 OFF -> must stay ON!
  await page.locator('[data-action="toggle-expansion"][data-exp-id="exp01"]').click();
  await page.waitForTimeout(100);
  const exp02OnlyCheck = await page.evaluate(() => ({
    active: window.__TURN_TA__.getSettings().activeExpansions,
    poolPill: document.querySelector('.exp-board-pool-pill')?.textContent?.trim(),
  }));
  if (
    JSON.stringify(exp02OnlyCheck.active) !== JSON.stringify(['exp02']) ||
    !exp02OnlyCheck.poolPill?.includes('18枚')
  ) {
    throw new Error(`Expected exp02-only 18枚, got ${JSON.stringify(exp02OnlyCheck)}`);
  }

  // Attempt to turn off the last remaining expansion -> must be blocked + show min-1 warning
  await page.locator('[data-action="toggle-expansion"][data-exp-id="exp02"]').click();
  await page.waitForTimeout(100);
  const minOneGuard = await page.evaluate(() => ({
    active: window.__TURN_TA__.getSettings().activeExpansions,
    warnText: document.querySelector('.exp-min-warn')?.textContent?.trim() ?? null,
  }));
  if (JSON.stringify(minOneGuard.active) !== JSON.stringify(['exp02']) || !minOneGuard.warnText) {
    throw new Error(`Min-1 expansion guard failed: ${JSON.stringify(minOneGuard)}`);
  }

  // Zero-scroll check on iPhone SE (375x667) with warning visible
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(80);
  await checkNoScroll(page, 'Mobile 9-Slot Match Select iPhone SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(80);

  // Reload to verify activeExpansions localStorage persistence!
  await page.reload({ waitUntil: 'networkidle' });
  const persistedExp = await page.evaluate(() => window.__TURN_TA__.getSettings().activeExpansions);
  if (JSON.stringify(persistedExp) !== JSON.stringify(['exp02'])) {
    throw new Error(`activeExpansions did not persist across reload: ${JSON.stringify(persistedExp)}`);
  }

  // 3) Card Dex: Curry tab (18 cards) + all images loaded + All tab (36 cards) + Glossary 『調合』
  await page.evaluate(() => window.__TURN_TA__.navigate('dex'));
  await page.waitForTimeout(120);
  await page.locator('[data-action="set-dex-expansion"][data-value="exp02"]').click();
  await page.waitForTimeout(150);
  const curryDexCount = await page.locator('.dex-card').count();
  if (curryDexCount !== 18) {
    throw new Error(`Expected 18 Curry cards in Dex, got ${curryDexCount}`);
  }
  await checkAllImagesLoaded(page, 'Mobile Curry Dex Cards');
  await checkNoScroll(page, 'Mobile Curry Dex (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '77-mobile-curry-dex.png') });

  await page.locator('[data-action="set-dex-expansion"][data-value="all"]').click();
  await page.waitForTimeout(100);
  const allDexCount = await page.locator('.dex-card').count();
  if (allDexCount !== 36) {
    throw new Error(`Expected 36 total cards in Dex all tab, got ${allDexCount}`);
  }
  await page.locator('[data-action="set-dex-tab"][data-value="glossary"]').click();
  await page.waitForTimeout(100);
  const glossaryText = await page.locator('.glossary-list').textContent();
  if (!glossaryText?.includes('調合')) {
    throw new Error('Glossary is missing 『調合』 entry!');
  }

  // 4) Curry Battle board: kikko hexagonal pieces + Chougou ready badge + transformed カレー piece!
  await page.evaluate(() => {
    window.__TURN_TA__.startNewGame({ expansionPreset: 'exp02', lottery: 'competitive', killsToWin: 3, seed: 42 });
  });
  await page.waitForTimeout(150);
  const curryDraftPool = await page.evaluate(() => window.__TURN_TA__.getState().initialPool);
  if (curryDraftPool.length !== 9) {
    throw new Error(`Expected 9-card Curry draft pool, got ${curryDraftPool.length}`);
  }
  await checkAllImagesLoaded(page, 'Mobile Curry Draft');
  await checkNoScroll(page, 'Mobile Curry Draft (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '78-mobile-curry-draft.png') });

  // Inject live Curry battle scene showcasing kikko pieces, Chougou badge, and transformed カレー!
  await page.evaluate(() => {
    const cur = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...cur,
        phase: 'battle',
        expansionIds: ['exp01', 'exp02'],
        round: 4,
        turnCount: 6,
        battleFirst: 'A',
        turnSide: 'A',
        picks: {
          A: ['turmeric_rice', 'spicy_thali', 'turmeric'],
          B: ['second_day_pot', 'maap', 'hard_rice'],
        },
        reserve: { A: 'turmeric', B: 'hard_rice' },
        units: [
          { uid: 'a1', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, buffSealed: 0, moveLock: 0, centerCount: 0, isCurry: true },
          { uid: 'a2', cardId: 'spicy_thali', side: 'A', x: 0, y: 2, hp: 5, maxhp: 5, charged: false, sealed: 0, buffSealed: 0, moveLock: 0, centerCount: 0, isCurry: false },
          { uid: 'b1', cardId: 'second_day_pot', side: 'B', x: 1, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, buffSealed: 0, moveLock: 0, centerCount: 0, isCurry: false },
          { uid: 'b2', cardId: 'maap', side: 'B', x: 0, y: 1, hp: 6, maxhp: 6, charged: false, sealed: 0, buffSealed: 0, moveLock: 0, centerCount: 0, isCurry: false },
        ],
        traps: [],
        log: ['ターメリックライスが『カレー』に変身！'],
        lastEvents: [],
      },
      { storyEpisodeId: null },
    );
  });
  await page.waitForTimeout(180);
  const curryBoardCheck = await page.evaluate(() => ({
    kikkoCount: document.querySelectorAll('.piece[data-shape="kikko"]').length,
    shogiCount: document.querySelectorAll('.piece[data-shape="shogi"]').length,
    curryBadgeCount: document.querySelectorAll('.s-badge.curry-badge').length,
    chougouBadgeCount: document.querySelectorAll('.s-badge.chougou-ready').length,
  }));
  if (
    curryBoardCheck.kikkoCount !== 3 ||
    curryBoardCheck.shogiCount !== 1 ||
    curryBoardCheck.curryBadgeCount !== 1 ||
    curryBoardCheck.chougouBadgeCount !== 2
  ) {
    throw new Error(`Curry board piece/badge check failed: ${JSON.stringify(curryBoardCheck)}`);
  }
  await checkAllImagesLoaded(page, 'Mobile Curry Battle Mixed Shapes');
  await checkNoScroll(page, 'Mobile Curry Battle Mixed Shapes (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '79-mobile-curry-battle-kikko.png') });

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(120);
  await checkNoScroll(page, 'Desktop Curry Battle Mixed Shapes (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '80-desktop-curry-battle-kikko.png') });

  // Reset activeExpansions back to ['exp01'] for cleanliness
  await page.evaluate(() => {
    window.__TURN_TA__.navigate('match-select');
  });
  await page.waitForTimeout(80);
  await page.locator('[data-action="toggle-expansion"][data-exp-id="exp01"]').click();
  await page.waitForTimeout(60);
  await page.locator('[data-action="toggle-expansion"][data-exp-id="exp02"]').click();
  await page.setViewportSize({ width: 390, height: 844 });
  console.log('[EXP02 Curry + 9-Slot UI] Verified 9-slot toggle expansion selector (min-1 guard + persistence), 18 Curry artworks + Curry transformed art, Dex tabs (18/18/36), Glossary 『調合』, kikko vs shogi silhouettes, and zero-scroll!');

  // ===== ONLINE MULTIPLAYER (REAL PEERJS P2P 2-TAB FULL MATCH + DISCONNECT + OFFLINE FALLBACK) =====
  console.log('[Online PeerJS] Starting real 2-tab P2P match verification...');
  const hostCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const guestCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const hostPage = await hostCtx.newPage();
  const guestPage = await guestCtx.newPage();
  const attachErrorListeners = (p, label) => {
    p.on('pageerror', (err) => consoleErrors.push(`${label} pageerror: ${err.message}`));
    p.on('console', (msg) => {
      if (msg.type() === 'error') {
        const locUrl = msg.location()?.url || '';
        if (!HAS_STORY_BGM && locUrl.includes('bgm-story.mp3')) return;
        consoleErrors.push(`${label} console.error: ${msg.text()} (${locUrl})`);
      }
    });
  };
  attachErrorListeners(hostPage, 'OnlineHost');
  attachErrorListeners(guestPage, 'OnlineGuest');

  try {
    await hostPage.goto(url, { waitUntil: 'networkidle' });
    await guestPage.goto(url, { waitUntil: 'networkidle' });

    // Host navigates to match-select, toggles exp02 ON (mixed 36 cards), clicks ルームを作る
    await hostPage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
    await hostPage.waitForTimeout(100);
    await hostPage.locator('[data-action="toggle-expansion"][data-exp-id="exp02"]').click();
    await hostPage.waitForTimeout(80);
    await hostPage.locator('[data-action="open-online-host"]').click();

    // Wait for PeerJS cloud signaling to issue the 6-char room code
    await hostPage.waitForSelector('[data-room-code]', { timeout: 20000 });
    const roomCode = await hostPage.locator('[data-room-code]').getAttribute('data-room-code');
    if (!roomCode || roomCode.length !== 6) {
      throw new Error(`Invalid host room code: ${roomCode}`);
    }
    console.log(`[Online PeerJS] Host room ready: ${roomCode}`);

    // Select deterministic draft-first = host so we also verify setting live-sync to guest
    await hostPage.locator('[data-action="set-draft-first-pref"][data-value="host"]').click();
    await hostPage.waitForTimeout(80);
    await checkNoScroll(hostPage, 'Online Host Lobby Waiting (390x844)');
    await hostPage.screenshot({ path: path.join(OUT_DIR, '82-mobile-online-host-lobby.png') });
    await hostPage.setViewportSize({ width: 375, height: 667 });
    await hostPage.waitForTimeout(60);
    await checkNoScroll(hostPage, 'Online Host Lobby Waiting iPhone SE (375x667)');
    await hostPage.setViewportSize({ width: 390, height: 844 });

    // Guest navigates to match-select -> コードで参加 -> enters roomCode -> connects via PeerJS P2P!
    await guestPage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
    await guestPage.waitForTimeout(100);
    await guestPage.locator('[data-action="open-online-guest"]').click();
    await guestPage.waitForSelector('#online-code-input', { timeout: 5000 });
    await checkNoScroll(guestPage, 'Online Guest Join Input (390x844)');
    await guestPage.locator('#online-code-input').fill(roomCode);
    await guestPage.locator('[data-action="online-guest-connect"]').click();

    // Wait for both Host and Guest to show connected state + synced config
    await hostPage.waitForSelector('[data-online-status="connected"]', { timeout: 20000 });
    await guestPage.waitForSelector('[data-guest-synced-config="1"]', { timeout: 20000 });
    const guestSyncedText = await guestPage.locator('[data-guest-synced-config="1"]').textContent();
    if (
      !guestSyncedText?.includes('36枚') ||
      !guestSyncedText?.includes('ホスト先手') ||
      !guestSyncedText?.includes('競技抽選')
    ) {
      throw new Error(`Guest synced config mismatch: ${guestSyncedText}`);
    }
    await checkNoScroll(guestPage, 'Online Guest Synced Waiting (390x844)');
    await guestPage.screenshot({ path: path.join(OUT_DIR, '83-mobile-online-guest-lobby.png') });
    console.log('[Online PeerJS] Host & Guest connected over PeerJS P2P and synced config!');

    // Host clicks 対局を開始する -> both enter draft with identical pool
    await hostPage.locator('[data-action="online-host-start"]').click();
    await hostPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 10000 });
    await guestPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 10000 });

    const [hDraft0, gDraft0] = await Promise.all([
      hostPage.evaluate(() => window.__TURN_TA__.getState()),
      guestPage.evaluate(() => window.__TURN_TA__.getState()),
    ]);
    if (JSON.stringify(hDraft0.initialPool) !== JSON.stringify(gDraft0.initialPool)) {
      throw new Error('Initial draft pool mismatch between Host and Guest!');
    }
    if (hDraft0.draftFirst !== 'A' || gDraft0.draftFirst !== 'A') {
      throw new Error(`Expected draftFirst=A (host), got host=${hDraft0.draftFirst}, guest=${gDraft0.draftFirst}`);
    }

    // 1) Interactive Draft over PeerJS P2P (all 6 alternating picks via real clicks)
    for (let pickIdx = 0; pickIdx < 6; pickIdx++) {
      const hSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
      const activePage = hSt.pickTurn === 'A' ? hostPage : guestPage;
      const otherPage = hSt.pickTurn === 'A' ? guestPage : hostPage;
      const nextCid = hSt.pool[0];
      await activePage.locator(`.draft-card[data-card-id="${nextCid}"]`).click();
      await activePage.locator('[data-action="confirm-draft-pick"]').click();
      const targetPoolLen = hSt.pool.length - 1;
      await otherPage.waitForFunction(
        (len) => window.__TURN_TA__.getState().pool.length === len,
        targetPoolLen,
        { timeout: 10000 },
      );
    }
    console.log('[Online PeerJS] Draft phase synced cleanly (6/6 picks)!');

    // 2) Interactive Placement over PeerJS P2P (Host places first since draftFirst='A', then Guest places)
    await hostPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 10000 });
    await guestPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'place', { timeout: 10000 });
    for (let pStep = 0; pStep < 2; pStep++) {
      const curSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
      const activePage = curSt.placeTurn === 'A' ? hostPage : guestPage;
      const otherPage = curSt.placeTurn === 'A' ? guestPage : hostPage;
      await activePage.locator('[data-action="auto-fill-place"]').click();
      await activePage.waitForTimeout(80);
      await activePage.locator('[data-action="commit-placement"]').click();
      if (pStep === 0) {
        await otherPage.waitForFunction(
          (side) => window.__TURN_TA__.getState().placeTurn === side,
          curSt.placeTurn === 'A' ? 'B' : 'A',
          { timeout: 10000 },
        );
      } else {
        await otherPage.waitForFunction(
          () => window.__TURN_TA__.getState().phase === 'battle',
          { timeout: 10000 },
        );
      }
    }
    console.log('[Online PeerJS] Placement phase synced cleanly -> Battle started!');

    // Verify Guest board perspective is rotated 180deg (Guest's own units render at bottom as .side-A!)
    await hostPage.waitForTimeout(150);
    await guestPage.waitForTimeout(150);
    const perspectiveCheck = await guestPage.evaluate(() => {
      const cells = [...document.querySelectorAll('#board-frame .cell')];
      const firstCell = cells[0];
      const lastCell = cells[cells.length - 1];
      const guestOwnPieces = document.querySelectorAll('.piece.side-A').length;
      const guestEnemyPieces = document.querySelectorAll('.piece.side-B').length;
      return {
        firstX: firstCell?.getAttribute('data-x'),
        firstY: firstCell?.getAttribute('data-y'),
        lastX: lastCell?.getAttribute('data-x'),
        lastY: lastCell?.getAttribute('data-y'),
        guestOwnPieces,
        guestEnemyPieces,
      };
    });
    if (
      perspectiveCheck.firstY !== '4' ||
      perspectiveCheck.lastY !== '0' ||
      perspectiveCheck.guestOwnPieces !== 2 ||
      perspectiveCheck.guestEnemyPieces !== 2
    ) {
      throw new Error(`Guest 180-deg perspective check failed: ${JSON.stringify(perspectiveCheck)}`);
    }
    await checkNoScroll(hostPage, 'Online Host Battle (390x844)');
    await checkNoScroll(guestPage, 'Online Guest Battle (390x844)');
    await hostPage.screenshot({ path: path.join(OUT_DIR, '84-mobile-online-host-battle.png') });
    await guestPage.screenshot({ path: path.join(OUT_DIR, '85-mobile-online-guest-battle.png') });

    // 3) Full Battle playthrough over real PeerJS P2P until match end!
    let guardTurns = 0;
    while (guardTurns < 220) {
      const hSt = await hostPage.evaluate(() => window.__TURN_TA__.getState());
      if (hSt.phase === 'end') break;
      const actor = hSt.turnSide;
      const activePage = actor === 'A' ? hostPage : guestPage;
      const otherPage = actor === 'A' ? guestPage : hostPage;
      const act = chooseCpuAction(hSt, actor, 'normal');
      const nextTurnCount = hSt.turnCount + 1;
      await activePage.evaluate((a) => window.__TURN_TA__.dispatchForTest(a), act);
      await otherPage.waitForFunction(
        (tc) => window.__TURN_TA__.getState().turnCount >= tc || window.__TURN_TA__.getState().phase === 'end',
        nextTurnCount,
        { timeout: 10000 },
      );
      guardTurns++;
    }

    const [hEnd, gEnd] = await Promise.all([
      hostPage.evaluate(() => window.__TURN_TA__.getState()),
      guestPage.evaluate(() => window.__TURN_TA__.getState()),
    ]);
    if (
      hEnd.phase !== 'end' ||
      gEnd.phase !== 'end' ||
      hEnd.winner !== gEnd.winner ||
      hEnd.round !== gEnd.round ||
      hEnd.turnCount !== gEnd.turnCount
    ) {
      throw new Error(
        `Online end state mismatch: host=${JSON.stringify({ phase: hEnd.phase, winner: hEnd.winner, round: hEnd.round, turnCount: hEnd.turnCount })} vs guest=${JSON.stringify({ phase: gEnd.phase, winner: gEnd.winner, round: gEnd.round, turnCount: gEnd.turnCount })}`,
      );
    }
    await hostPage.waitForSelector('[data-result-overlay="1"]', { timeout: 5000 });
    await guestPage.waitForSelector('[data-result-overlay="1"]', { timeout: 5000 });
    await checkNoScroll(hostPage, 'Online Host Match End (390x844)');
    await checkNoScroll(guestPage, 'Online Guest Match End (390x844)');
    await hostPage.screenshot({ path: path.join(OUT_DIR, '86-mobile-online-result.png') });
    console.log(`[Online PeerJS] Full match completed over real P2P! Winner=${hEnd.winner}, R${hEnd.round}, ${hEnd.turnCount} turns, Host & Guest 100% synced!`);

    // 4) Rematch + Disconnect notification check!
    await hostPage.locator('.match-result-overlay [data-action="online-rematch"]').click();
    await guestPage.waitForFunction(() => window.__TURN_TA__.getState().phase === 'draft', { timeout: 10000 });
    // Guest leaves mid-match -> Host must show disconnect overlay!
    await guestPage.locator('[data-action="open-settings"]').click();
    await guestPage.locator('.modal-sheet [data-action="online-leave"]').click();
    await hostPage.waitForSelector('[data-online-disconnect="1"]', { timeout: 10000 });
    await hostPage.screenshot({ path: path.join(OUT_DIR, '87-mobile-online-disconnect.png') });
    console.log('[Online PeerJS] Rematch & disconnect notification verified!');
  } finally {
    await hostCtx.close();
    await guestCtx.close();
  }

  // 5) Offline / CDN failure fallback check -> error message + return to CPU match cleanly with 0 pageerrors!
  const offlineCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const offlinePage = await offlineCtx.newPage();
  const offlinePageErrors = [];
  offlinePage.on('pageerror', (err) => offlinePageErrors.push(err.message));
  try {
    await offlinePage.route(/unpkg\.com|cdn\.jsdelivr\.net/i, (route) => route.abort('failed'));
    await offlinePage.goto(url, { waitUntil: 'networkidle' });
    await offlinePage.evaluate(() => window.__TURN_TA__.navigate('match-select'));
    await offlinePage.waitForTimeout(80);
    await offlinePage.locator('[data-action="open-online-host"]').click();
    await offlinePage.waitForSelector('[data-online-error="1"]', { timeout: 12000 });
    await checkNoScroll(offlinePage, 'Online CDN Failure Fallback (390x844)');
    await offlinePage.locator('[data-action="online-back-cpu"]').click();
    await offlinePage.waitForTimeout(100);
    const backScreen = await offlinePage.evaluate(() => window.__TURN_TA__.getScreen());
    if (backScreen !== 'match-select' || offlinePageErrors.length > 0) {
      throw new Error(`CDN failure fallback check failed: screen=${backScreen}, errors=${offlinePageErrors.join('; ')}`);
    }
    console.log('[Online PeerJS] CDN/offline failure error screen & return to CPU match verified!');
  } finally {
    await offlineCtx.close();
  }

  // ===== ARCADE MODE E2E VERIFICATION (連戦開始 -> 勝ち抜き -> 敗北 -> 番付記録 -> PNG生成保存 -> リロード永続化) =====
  const arcCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    acceptDownloads: true,
  });
  const arcPage = await arcCtx.newPage();
  const arcErrors = [];
  arcPage.on('pageerror', (err) => arcErrors.push(`arcade pageerror: ${err.message}`));
  arcPage.on('console', (msg) => {
    if (msg.type() === 'error') {
      const locUrl = msg.location()?.url || '';
      if (!HAS_STORY_BGM && locUrl.includes('bgm-story.mp3')) return;
      arcErrors.push(`arcade console.error: ${msg.text()} (${locUrl})`);
    }
  });

  try {
    await arcPage.goto(url, { waitUntil: 'networkidle' });
    await arcPage.evaluate(() => {
      window.localStorage.clear();
      // Use fast animation speed for crisp E2E execution
      window.localStorage.setItem(
        'turn_ta_settings_v1',
        JSON.stringify({ animSpeed: 'fast', muted: true }),
      );
    });
    await arcPage.reload({ waitUntil: 'networkidle' });

    // 1) Open Arcade from Title screen
    await arcPage.locator('[data-action="open-arcade"]').click();
    await arcPage.waitForTimeout(120);
    const arcScreen1 = await arcPage.evaluate(() => window.__TURN_TA__.getScreen());
    if (arcScreen1 !== 'arcade-lobby') {
      throw new Error(`Expected arcade-lobby after clicking open-arcade, got ${arcScreen1}`);
    }

    // Use a deterministic run seed for reproducible E2E verification across stages 1..4
    await arcPage.evaluate(() => window.__TURN_TA__.openArcadeForTest(true, 20261228));
    await arcPage.waitForTimeout(120);
    await checkAllImagesLoaded(arcPage, 'Arcade Lobby Stage 1');
    await checkNoScroll(arcPage, 'Arcade Lobby Stage 1 (390x844)');
    await arcPage.screenshot({ path: path.join(OUT_DIR, '96-mobile-arcade-lobby-stage1.png') });

    // Check compact iPhone SE (375x667) & Desktop (1280x800) zero-scroll on Arcade Lobby
    await arcPage.setViewportSize({ width: 375, height: 667 });
    await arcPage.waitForTimeout(80);
    await checkNoScroll(arcPage, 'Arcade Lobby Stage 1 iPhone SE (375x667)');
    await arcPage.setViewportSize({ width: 1280, height: 800 });
    await arcPage.waitForTimeout(80);
    await checkNoScroll(arcPage, 'Arcade Lobby Stage 1 Desktop (1280x800)');
    await arcPage.setViewportSize({ width: 390, height: 844 });
    await arcPage.waitForTimeout(80);

    // Helper: drive a single arcade match via real UI + engine actions
    // `wantPlayerWin = true` plays normal CPU for A; `wantPlayerWin = false` passes/plays weakly so A loses cleanly on final stage
    const playArcadeStage = async (wantPlayerWin) => {
      await arcPage.locator('[data-action="arcade-start-match"]').click();
      await arcPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 5000 });
      await arcPage.waitForTimeout(60);

      let safety = 0;
      let idlePolls = 0;
      while (safety < 260 && idlePolls < 600) {
        const st = await arcPage.evaluate(() => window.__TURN_TA__.getState());
        if (st.phase === 'end' && st.winner) break;

        if (st.phase === 'draft' && st.pickTurn === 'A') {
          const cid = wantPlayerWin ? chooseCpuDraftPick(st) : st.pool[st.pool.length - 1];
          await arcPage.evaluate((cardId) => window.__TURN_TA__.dispatchForTest({ type: 'DRAFT_PICK', cardId }), cid);
          safety++;
          idlePolls = 0;
        } else if (st.phase === 'place' && st.placeTurn === 'A') {
          const slots = chooseCpuPlacement(st, 'A', wantPlayerWin ? 'normal' : 'story1');
          await arcPage.evaluate((sl) => window.__TURN_TA__.dispatchForTest({ type: 'COMMIT_PLACEMENT', side: 'A', slots: sl }), slots);
          safety++;
          idlePolls = 0;
        } else if (st.phase === 'battle' && st.turnSide === 'A') {
          const act = wantPlayerWin
            ? chooseCpuAction(st, 'A', 'normal')
            : chooseCpuAction(st, 'A', 'story1');
          await arcPage.evaluate((a) => window.__TURN_TA__.dispatchForTest(a), act);
          safety++;
          idlePolls = 0;
        } else {
          idlePolls++;
          await arcPage.waitForTimeout(60);
        }
      }

      await arcPage.waitForSelector('[data-result-overlay="1"]', { timeout: 10000 });
      const endState = await arcPage.evaluate(() => window.__TURN_TA__.getState());
      const arcInfo = await arcPage.evaluate(() => window.__TURN_TA__.getArcadeState());
      return { endState, arcInfo };
    };

    // Play Stages 1..3 aiming to win (if a rare seed loss happens early, verify gracefully or retry seed)
    const seenExpansionKeys = [];
    let wonStages = 0;
    let reachedDefeat = false;

    for (let attemptStage = 1; attemptStage <= 5; attemptStage++) {
      const preArc = await arcPage.evaluate(() => window.__TURN_TA__.getArcadeState());
      const cfg = preArc.run.stageConfig;
      seenExpansionKeys.push(cfg.expansionIds.join('+'));

      if (cfg.stage === 3) {
        await checkNoScroll(arcPage, 'Arcade Lobby Stage 3 Mixed (390x844)');
        await arcPage.screenshot({ path: path.join(OUT_DIR, '97-mobile-arcade-lobby-stage3-mixed.png') });
      }

      const wantWin = cfg.stage <= 3;
      if (cfg.stage === 4) {
        // Capture in-battle Stage 4 (variant 2-kill rule) screenshot right after match starts
        await arcPage.locator('[data-action="arcade-start-match"]').click();
        await arcPage.waitForFunction(() => window.__TURN_TA__.getScreen() === 'game', { timeout: 5000 });
        await arcPage.waitForTimeout(160);
        await checkNoScroll(arcPage, 'Arcade Battle Stage 4 Draft (390x844)');
        await arcPage.screenshot({ path: path.join(OUT_DIR, '98-mobile-arcade-battle-stage4.png') });
        // Drive Stage 4 to defeat (using weak story1 play + pass preference so run terminates cleanly)
        let safety = 0;
        let idlePolls = 0;
        while (safety < 260 && idlePolls < 600) {
          const st = await arcPage.evaluate(() => window.__TURN_TA__.getState());
          if (st.phase === 'end' && st.winner) break;
          if (st.phase === 'draft' && st.pickTurn === 'A') {
            await arcPage.evaluate((cardId) => window.__TURN_TA__.dispatchForTest({ type: 'DRAFT_PICK', cardId }), st.pool[st.pool.length - 1]);
            safety++;
            idlePolls = 0;
          } else if (st.phase === 'place' && st.placeTurn === 'A') {
            const slots = chooseCpuPlacement(st, 'A', 'story1');
            await arcPage.evaluate((sl) => window.__TURN_TA__.dispatchForTest({ type: 'COMMIT_PLACEMENT', side: 'A', slots: sl }), slots);
            safety++;
            idlePolls = 0;
          } else if (st.phase === 'battle' && st.turnSide === 'A') {
            const act = st.passes.A < 2
              ? { type: 'PASS', label: 'パス' }
              : chooseCpuAction(st, 'A', 'story1');
            await arcPage.evaluate((a) => window.__TURN_TA__.dispatchForTest(a), act);
            safety++;
            idlePolls = 0;
          } else {
            idlePolls++;
            await arcPage.waitForTimeout(60);
          }
        }
        await arcPage.waitForSelector('[data-result-overlay="1"]', { timeout: 10000 });
        const endArc = await arcPage.evaluate(() => window.__TURN_TA__.getArcadeState());
        if (endArc.run.status === 'ended') {
          reachedDefeat = true;
          await arcPage.locator('[data-action="arcade-open-result"]').click();
          await arcPage.waitForTimeout(160);
          break;
        } else {
          // If player still won Stage 4, proceed to Stage 5 and retire/lose cleanly
          wonStages = endArc.run.streak;
          await arcPage.locator('[data-action="arcade-next-stage"]').click();
          await arcPage.waitForTimeout(120);
          continue;
        }
      }

      const { endState, arcInfo } = await playArcadeStage(wantWin);
      if (endState.winner === 'A' && arcInfo.run.status !== 'ended') {
        wonStages = arcInfo.run.streak;
        await arcPage.locator('[data-action="arcade-next-stage"]').click();
        await arcPage.waitForTimeout(120);
      } else {
        reachedDefeat = true;
        await arcPage.locator('[data-action="arcade-open-result"]').click();
        await arcPage.waitForTimeout(160);
        break;
      }
    }

    if (!reachedDefeat) {
      await arcPage.locator('[data-action="arcade-retire"]').click();
      await arcPage.waitForTimeout(160);
    }

    const resScreen = await arcPage.evaluate(() => window.__TURN_TA__.getScreen());
    if (resScreen !== 'arcade-result') {
      throw new Error(`Expected arcade-result screen after run end, got ${resScreen}`);
    }
    const finalArc = await arcPage.evaluate(() => window.__TURN_TA__.getArcadeState());
    if (finalArc.run.history.length < 2) {
      throw new Error(`Expected multi-match arcade run history, got ${finalArc.run.history.length}`);
    }
    // Verify expansion combinations changed between consecutive stages!
    for (let i = 1; i < seenExpansionKeys.length; i++) {
      if (seenExpansionKeys[i] === seenExpansionKeys[i - 1]) {
        throw new Error(`Expected expansion combination to change each match, got ${seenExpansionKeys.join(' -> ')}`);
      }
    }

    // Check zero-scroll & all images on Arcade Result screen across all 3 viewports!
    await checkAllImagesLoaded(arcPage, 'Arcade Result Card (390x844)');
    await checkNoScroll(arcPage, 'Arcade Result Card (390x844)');
    await arcPage.screenshot({ path: path.join(OUT_DIR, '99-mobile-arcade-result-card.png') });

    await arcPage.setViewportSize({ width: 375, height: 667 });
    await arcPage.waitForTimeout(80);
    await checkNoScroll(arcPage, 'Arcade Result Card iPhone SE (375x667)');

    await arcPage.setViewportSize({ width: 1280, height: 800 });
    await arcPage.waitForTimeout(80);
    await checkNoScroll(arcPage, 'Arcade Result Card Desktop (1280x800)');
    await arcPage.screenshot({ path: path.join(OUT_DIR, '100-desktop-arcade-result-card.png') });

    await arcPage.setViewportSize({ width: 390, height: 844 });
    await arcPage.waitForTimeout(80);

    // Trigger real PNG generation:
    // 1) Verify Web Share API path (when navigator.canShare({ files }) is supported)
    await arcPage.evaluate(() => {
      window.__SHARE_CAPTURED__ = null;
      navigator.canShare = (data) => Boolean(data && Array.isArray(data.files) && data.files.length > 0);
      navigator.share = async (data) => {
        const f = data?.files?.[0];
        window.__SHARE_CAPTURED__ = f
          ? { name: f.name, type: f.type, size: f.size, title: data.title, text: data.text }
          : null;
      };
    });
    await arcPage.locator('[data-action="arcade-save-image"]').click();
    await arcPage.waitForFunction(() => window.__SHARE_CAPTURED__ !== null, { timeout: 10000 });
    const shareCap = await arcPage.evaluate(() => window.__SHARE_CAPTURED__);
    if (!shareCap || shareCap.type !== 'image/png' || shareCap.size < 10000 || !/^turn-ta-arcade-\d{8}-\d+wins\.png$/.test(shareCap.name)) {
      throw new Error(`Web Share API PNG capture failed: ${JSON.stringify(shareCap)}`);
    }

    // 2) Verify Download fallback path (when Web Share API is unsupported)
    await arcPage.evaluate(() => {
      navigator.canShare = () => false;
    });
    const [download] = await Promise.all([
      arcPage.waitForEvent('download', { timeout: 10000 }),
      arcPage.locator('[data-action="arcade-save-image"]').click(),
    ]);
    const suggestedName = download.suggestedFilename();
    if (!/^turn-ta-arcade-\d{8}-\d+wins\.png$/.test(suggestedName)) {
      throw new Error(`Unexpected arcade PNG filename: ${suggestedName}`);
    }
    const savedPngPath = path.join(OUT_DIR, '101-arcade-generated-record-png.png');
    await download.saveAs(savedPngPath);
    const pngStat = fs.statSync(savedPngPath);
    if (pngStat.size < 10000) {
      throw new Error(`Generated arcade PNG looks too small (${pngStat.size} bytes)`);
    }
    // Verify PNG header bytes (89 50 4E 47)
    const pngHeader = fs.readFileSync(savedPngPath).subarray(0, 4);
    if (pngHeader[0] !== 0x89 || pngHeader[1] !== 0x50 || pngHeader[2] !== 0x4e || pngHeader[3] !== 0x47) {
      throw new Error('Generated arcade record file is not a valid PNG!');
    }

    // Reload page and verify Title Screen displays persisted best record from localStorage!
    await arcPage.reload({ waitUntil: 'networkidle' });
    await arcPage.waitForTimeout(160);
    const persistedArc = await arcPage.evaluate(() => ({
      best: window.__TURN_TA__.getArcadeState().best,
      arcadeBtnText: document.querySelector('[data-action="open-arcade"]')?.textContent?.trim() ?? '',
    }));
    if (persistedArc.best.bestStreak !== finalArc.run.streak || !persistedArc.arcadeBtnText.includes(`最高${finalArc.run.streak}連勝`)) {
      throw new Error(`Arcade localStorage persistence check failed: ${JSON.stringify(persistedArc)} vs streak=${finalArc.run.streak}`);
    }
    await checkNoScroll(arcPage, 'Mobile Title with Arcade Best (390x844)');
    await arcPage.screenshot({ path: path.join(OUT_DIR, '102-mobile-title-with-arcade-best.png') });

    if (arcErrors.length > 0) {
      throw new Error(`Arcade E2E console/page errors:\n${arcErrors.join('\n')}`);
    }
    console.log(
      `[Arcade E2E] Full run verified! Streak=${finalArc.run.streak}, Matches=${finalArc.run.history.length}, Sets=${seenExpansionKeys.join(' -> ')}, PNG=${suggestedName} (${(pngStat.size / 1024).toFixed(1)}KB), localStorage persisted!`,
    );
  } finally {
    await arcCtx.close();
  }

  // ===== FIREFOX (PC 1280x800 + Mobile 390x844) FULL STORY TEXT & EVENT ART VERIFICATION =====
  const ffBrowser = await firefox.launch({ headless: true });
  try {
    const ffErrors = [];
    const ffCtx = await ffBrowser.newContext({ viewport: { width: 1280, height: 800 } });
    const ffPage = await ffCtx.newPage();
    ffPage.on('pageerror', (err) => ffErrors.push(`ff pageerror: ${err.message}`));
    ffPage.on('console', (msg) => {
      if (msg.type() === 'error') {
        const locUrl = msg.location()?.url || '';
        if (!HAS_STORY_BGM && locUrl.includes('bgm-story.mp3')) return;
        ffErrors.push(`ff console.error: ${msg.text()} (${locUrl})`);
      }
    });

    await ffPage.goto(url, { waitUntil: 'networkidle' });
    // Simulate EasyList / uBlock Origin / AdGuard cosmetic filter ##.adv-text active in Firefox PC
    await ffPage.addStyleTag({ content: '.adv-text { display: none !important; }' });

    // Verify ALL lines across ALL 4 episodes (intro & epilogue) in Firefox
    let ffLinesChecked = 0;
    for (const ep of STORY_EPISODES) {
      for (const phase of ['intro', 'epilogue']) {
        const lines = phase === 'intro' ? ep.intro : ep.epilogue;
        for (let i = 0; i < lines.length; i++) {
          const expected = lines[i];
          await ffPage.evaluate(
            ({ epId, ph, idx }) => window.__TURN_TA__.openStoryEpisode(epId, ph, idx),
            { epId: ep.id, ph: phase, idx: i },
          );
          const check = await ffPage.evaluate(() => {
            const body = document.querySelector('.story-dlg-body');
            const cs = body ? getComputedStyle(body) : null;
            const rect = body ? body.getBoundingClientRect() : null;
            return {
              text: body?.textContent?.trim() ?? '',
              display: cs?.display ?? null,
              visibility: cs?.visibility ?? null,
              width: rect?.width ?? 0,
              height: rect?.height ?? 0,
            };
          });
          if (
            check.text !== expected.text ||
            check.display === 'none' ||
            check.visibility !== 'visible' ||
            check.width <= 0 ||
            check.height <= 0
          ) {
            throw new Error(
              `[Firefox] Story text check failed at Ep${ep.id} ${phase} ${i + 1}/${lines.length}: ${JSON.stringify(check)}`,
            );
          }
          ffLinesChecked++;
        }
      }
    }
    console.log(`[Firefox PC] Verified ALL ${ffLinesChecked} story lines visible with ##.adv-text filter active!`);

    // Capture Firefox PC screenshot at the exact bug report scene: Ep1 Intro 2/19
    await ffPage.evaluate(() => window.__TURN_TA__.openStoryEpisode(1, 'intro', 1));
    await ffPage.waitForTimeout(220);
    await checkAllImagesLoaded(ffPage, 'Firefox PC Ep1 Intro 2/19');
    await checkNoScroll(ffPage, 'Firefox PC Ep1 Intro 2/19 (1280x800)');
    await ffPage.screenshot({ path: path.join(OUT_DIR, '36-firefox-pc-ep1-intro-2of19.png') });

    // Also verify all 4 event art scenes in Firefox PC (1280x800) zero-scroll & loaded
    for (const s of eventShots) {
      await ffPage.evaluate(({ ep, phase, idx }) => window.__TURN_TA__.openStoryEpisode(ep, phase, idx), s);
      await ffPage.waitForTimeout(150);
      await checkAllImagesLoaded(ffPage, `Firefox PC ${s.label}`);
      await checkNoScroll(ffPage, `Firefox PC ${s.label} (1280x800)`);
    }

    if (ffErrors.length > 0) {
      throw new Error(`Firefox console/page errors:\n${ffErrors.join('\n')}`);
    }
  } finally {
    await ffBrowser.close();
  }

  // Verify direct file:// opening works without errors
  const fileUrl = 'file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await checkAllImagesLoaded(page, 'Direct file:// load');

  if (consoleErrors.length > 0) {
    throw new Error(`Console/page errors detected:\n${consoleErrors.join('\n')}`);
  }
  if (!HAS_STORY_BGM && missingStoryBgm404s.length > 0) {
    console.warn(`[WARN] Ignored ${missingStoryBgm404s.length} expected 404(s) solely for missing assets/audio/bgm-story.mp3.`);
  }
  console.log('ALL BROWSER E2E CHECKS & SCREENSHOTS PASSED WITH ZERO ERRORS!');
} finally {
  await browser.close();
  server.close();
}
