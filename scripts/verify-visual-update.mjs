import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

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

const chromePath = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => fs.existsSync(p));

if (!chromePath) throw new Error('Chrome or Edge executable not found');

const { server, url } = await startStaticServer();
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

try {
  const consoleErrors = [];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);

  // ===== 1. Draft Large 3x3 Move Diagram + Piece Silhouette & Detail Modal =====
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'draft',
      mode: 'cpu',
      expansionIds: ['exp01', 'exp02'],
      initialPool: ['maap', 'sokudo', 'dangan', 'ham', 'taakaku', 'garam_masala', 'turmeric_rice', 'spicy_thali', 'burnt_onion'],
      pool: ['maap', 'sokudo', 'dangan', 'ham', 'taakaku', 'garam_masala', 'turmeric_rice', 'spicy_thali', 'burnt_onion'],
      picks: { A: [], B: [] },
      draftFirst: 'A',
      pickTurn: 'A',
      battleFirst: 'B',
      units: [],
      traps: [],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  // Focus Warp card (秒速5タームメートル) in draft pool
  await page.locator('.draft-card[data-card-id="sokudo"]').click();
  await page.waitForTimeout(140);
  const draftMoveCheck = await page.evaluate(() => ({
    hasLargeMoveSvg: Boolean(document.querySelector('.inspector-move-box .move-diagram-lg.move-type-warp')),
    hasSilhouette: Boolean(document.querySelector('.inspector-move-box .md-large-silhouette')),
    moveCap: document.querySelector('.inspector-move-cap')?.textContent?.trim(),
  }));
  if (!draftMoveCheck.hasLargeMoveSvg || !draftMoveCheck.hasSilhouette || draftMoveCheck.moveCap !== 'ワープ') {
    throw new Error(`Draft large move diagram check failed: ${JSON.stringify(draftMoveCheck)}`);
  }
  await checkNoScroll(page, 'Visual Draft Warp Inspector (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '101-visual-draft-move-diagram.png') });
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(80);
  await checkNoScroll(page, 'Visual Draft Warp Inspector SE (375x667)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(80);

  // Open Detail Modal for Ham (sniper blindspot + shogi silhouette) & Garam Masala (jump + kikko hexagon silhouette)
  await page.locator('.draft-card[data-card-id="ham"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-action="open-detail"]').first().click();
  await page.waitForTimeout(160);
  const detailHamCheck = await page.evaluate(() => ({
    hasMoveLg: Boolean(document.querySelector('.modal-sheet .detail-move-svg .md-large-silhouette')),
    hasRangePreview: Boolean(document.querySelector('.modal-sheet .range-preview-svg')),
    hasBlindCells: document.querySelectorAll('.modal-sheet .range-preview-svg .rp-cell.is-blind').length,
  }));
  if (!detailHamCheck.hasMoveLg || !detailHamCheck.hasRangePreview || detailHamCheck.hasBlindCells === 0) {
    throw new Error(`Detail modal Ham check failed: ${JSON.stringify(detailHamCheck)}`);
  }
  await page.screenshot({ path: path.join(OUT_DIR, '102-visual-detail-modal-ham.png') });
  await page.locator('.modal-sheet [data-action="close-modal"]').click();
  await page.waitForTimeout(100);

  await page.locator('.draft-card[data-card-id="garam_masala"]').click();
  await page.waitForTimeout(100);
  await page.locator('[data-action="open-detail"]').first().click();
  await page.waitForTimeout(160);
  await page.screenshot({ path: path.join(OUT_DIR, '103-visual-detail-modal-kikko-jump.png') });
  await page.locator('.modal-sheet [data-action="close-modal"]').click();
  await page.waitForTimeout(100);

  // ===== 2. Board Selection: Move (Teal) vs Attack (Vermilion) vs Overlap (hl-both) =====
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 5,
      turnCount: 8,
      turnSide: 'A',
      battleFirst: 'A',
      picks: { A: ['kisei', 'maap', 'ham'], B: ['karaage', 'wani', 'doctor'] },
      reserve: { A: 'ham', B: 'doctor' },
      units: [
        { uid: 'a1', cardId: 'kisei', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'maap', side: 'A', x: 0, y: 4, hp: 3, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 0, hp: 2, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'wani', side: 'B', x: 2, y: 2, hp: 1, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      log: ['第5巡 あなたの手番'],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(160);
  const overlapCheck = await page.evaluate(() => ({
    moveCount: document.querySelectorAll('.cell.hl-move').length,
    bothCount: document.querySelectorAll('.cell.hl-move.hl-both').length,
    activeCount: document.querySelectorAll('.cell.hl-active').length,
    predCount: document.querySelectorAll('.cell-pred-badge').length,
    lethalCount: document.querySelectorAll('.cell-pred-badge.is-lethal').length,
    hasContourSvg: Boolean(document.querySelector('.board-range-svg')),
    hpBarCount: document.querySelectorAll('.piece-hp-bar').length,
  }));
  if (
    overlapCheck.moveCount === 0 ||
    overlapCheck.bothCount === 0 ||
    overlapCheck.activeCount !== 2 ||
    overlapCheck.lethalCount !== 2 ||
    !overlapCheck.hasContourSvg ||
    overlapCheck.hpBarCount !== 4
  ) {
    throw new Error(`Board select overlap & HP/prediction check failed: ${JSON.stringify(overlapCheck)}`);
  }
  await checkNoScroll(page, 'Visual Board Select Overlap (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '104-visual-board-select-overlap.png') });

  // ===== 3. Range Shapes + Blind Spot (Ham) + Enemy Threat Range =====
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 6,
      turnCount: 10,
      turnSide: 'A',
      units: [
        { uid: 'a1', cardId: 'ham', side: 'A', x: 1, y: 4, hp: 4, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'karaage', side: 'A', x: 0, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'wani', side: 'B', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'doctor', side: 'B', x: 2, y: 1, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(160);
  const hamBlindCheck = await page.evaluate(() => ({
    blindCells: document.querySelectorAll('.cell.hl-blindspot').length,
    blindTags: document.querySelectorAll('.cell-blind-tag').length,
    rangeCells: document.querySelectorAll('.cell.hl-range').length,
    lethalDoctor: Boolean(document.querySelector('.cell[data-x="2"][data-y="1"] .cell-pred-badge.is-lethal')),
  }));
  if (hamBlindCheck.blindCells < 4 || hamBlindCheck.blindTags < 4 || hamBlindCheck.rangeCells === 0 || !hamBlindCheck.lethalDoctor) {
    throw new Error(`Ham blindspot check failed: ${JSON.stringify(hamBlindCheck)}`);
  }
  await checkNoScroll(page, 'Visual Ham Range & Blindspot (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '105-visual-range-ham-blindspot.png') });

  // Tap enemy unit b1 (ワニ) to inspect Enemy Threat Range!
  await page.locator('.piece-wrap[data-uid="b1"]').click();
  await page.waitForTimeout(160);
  const enemyThreatCheck = await page.evaluate(() => ({
    bannerVisible: Boolean(document.querySelector('.enemy-threat-banner')),
    bannerText: document.querySelector('.enemy-threat-banner')?.textContent?.trim(),
    enemyRangeCells: document.querySelectorAll('.cell.hl-enemy-range').length,
    enemyMoveCells: document.querySelectorAll('.cell.hl-enemy-move').length,
  }));
  if (!enemyThreatCheck.bannerVisible || enemyThreatCheck.enemyRangeCells < 5) {
    throw new Error(`Enemy threat range check failed: ${JSON.stringify(enemyThreatCheck)}`);
  }
  await checkNoScroll(page, 'Visual Enemy Threat Range (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '106-visual-enemy-threat-range.png') });

  // ===== 4. Complete-Information Damage Prediction with Modifiers (特効 / 玉ねぎ-1 / 結界無効 / 調合範囲) =====
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      phase: 'battle',
      round: 7,
      turnCount: 12,
      turnSide: 'A',
      expansionIds: ['exp01', 'exp02'],
      units: [
        { uid: 'a1', cardId: 'spicy_thali', side: 'A', x: 1, y: 2, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'a2', cardId: 'turmeric', side: 'A', x: 1, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b1', cardId: 'maap', side: 'B', x: 0, y: 1, hp: 3, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b2', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 4, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b3', cardId: 'burnt_onion', side: 'B', x: 2, y: 1, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
        { uid: 'b4', cardId: 'kekkai', side: 'B', x: 0, y: 0, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      ],
      traps: [],
      lastEvents: [],
    });
  });
  await page.waitForTimeout(140);
  await page.locator('.piece-wrap[data-uid="a1"]').click();
  await page.waitForTimeout(140);
  await page.locator('.piece-action-dock [data-action="dock-mode-active"]').click();
  await page.waitForTimeout(160);
  const modifierPredCheck = await page.evaluate(() => {
    const readCell = (x, y) => {
      const b = document.querySelector(`.cell[data-x="${x}"][data-y="${y}"] .cell-pred-badge`);
      return b
        ? {
            amount: b.getAttribute('data-pred-amount'),
            lethal: b.getAttribute('data-pred-lethal'),
            text: b.textContent?.trim(),
          }
        : null;
    };
    return {
      leftKekkaiBlocked: readCell(0, 1), // Kekkai in col 0 blocks AoE -> 0 (結界無効)
      midOnionReduced: readCell(1, 1),   // 3 + 1(turmeric) - 1(onion) = 3 dmg (HP4 -> 1)
      rightLethal: readCell(2, 1),       // 3 + 1(turmeric) = 4 dmg vs burnt_onion HP4 -> LETHAL!
    };
  });
  if (
    modifierPredCheck.leftKekkaiBlocked?.amount !== '0' ||
    !modifierPredCheck.leftKekkaiBlocked?.text?.includes('結界無効') ||
    modifierPredCheck.midOnionReduced?.amount !== '3' ||
    !modifierPredCheck.midOnionReduced?.text?.includes('玉ねぎ') ||
    modifierPredCheck.rightLethal?.amount !== '4' ||
    modifierPredCheck.rightLethal?.lethal !== '1'
  ) {
    throw new Error(`Modifier damage prediction check failed: ${JSON.stringify(modifierPredCheck)}`);
  }
  await checkNoScroll(page, 'Visual Damage Prediction Modifiers (390x844)');
  await page.screenshot({ path: path.join(OUT_DIR, '107-visual-damage-prediction-modifiers.png') });

  // Also capture Desktop showcase of this rich tactical state!
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForTimeout(140);
  await checkNoScroll(page, 'Visual Desktop Showcase (1280x800)');
  await page.screenshot({ path: path.join(OUT_DIR, '114-visual-desktop-showcase.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);

  // ===== 5. Skill Activation VFX (Slash + Defeat Splinters, Shot Beam, Curry Transform, Sasaki Count) =====
  // 5a) Heavy Slash + Defeat Shatter
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    const prevUnits = [
      { uid: 'a1', cardId: 'rakkyo', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'turmeric_rice', side: 'B', x: 1, y: 1, hp: 4, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0, isCurry: true },
      { uid: 'b2', cardId: 'doctor', side: 'B', x: 0, y: 0, hp: 3, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck(
      {
        ...base,
        round: 6,
        turnSide: 'A',
        units: prevUnits.filter((u) => u.uid !== 'b1'),
        lastEvents: [
          {
            type: 'active_use',
            uid: 'a1',
            side: 'A',
            cardId: 'rakkyo',
            cardName: 'らっきょうを最後まで残す人',
            effectName: 'カレー特効（4ダメ）',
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
            cardId: 'turmeric_rice',
            amount: 4,
            source: 'らっきょうを最後まで残す人',
            destroyed: true,
            x: 1,
            y: 1,
          },
        ],
      },
      { prevUnits },
    );
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT_DIR, '108-visual-vfx-slash-shatter.png') });

  // 5b) Curry Transform VFX
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    const units = [
      { uid: 'a1', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0, isCurry: true },
      { uid: 'a2', cardId: 'turmeric', side: 'A', x: 1, y: 3, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'karaage', side: 'B', x: 1, y: 0, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      round: 4,
      turnSide: 'A',
      units,
      lastEvents: [
        {
          type: 'active_use',
          uid: 'a1',
          side: 'A',
          cardId: 'turmeric_rice',
          cardName: 'ターメリックライス',
          effectName: 'カレー変身！（HP6全回復）',
          fromX: 1,
          fromY: 2,
          toX: 1,
          toY: 2,
          isThreat: true,
          kind: 'transform',
          chougou: true,
        },
        {
          type: 'curry_transform',
          uid: 'a1',
          side: 'A',
          hp: 6,
          fullHeal: true,
        },
      ],
    });
  });
  await page.waitForTimeout(240);
  await page.screenshot({ path: path.join(OUT_DIR, '109-visual-vfx-curry-transform.png') });

  // 5c) Sasaki Special Victory Countdown Progress VFX
  await page.evaluate(() => {
    const base = window.__TURN_TA__.getState();
    const units = [
      { uid: 'a1', cardId: 'sasaki', side: 'A', x: 1, y: 2, hp: 4, maxhp: 4, charged: false, sealed: 0, moveLock: 0, centerCount: 2 },
      { uid: 'a2', cardId: 'kekkai', side: 'A', x: 1, y: 4, hp: 5, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
      { uid: 'b1', cardId: 'maap', side: 'B', x: 2, y: 0, hp: 6, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
    ];
    window.__TURN_TA__.setStateForVisualCheck({
      ...base,
      round: 5,
      turnSide: 'B',
      units,
      lastEvents: [{ type: 'sasaki_count', uid: 'a1', count: 2 }],
    });
  });
  await page.waitForTimeout(240);
  await page.screenshot({ path: path.join(OUT_DIR, '110-visual-vfx-sasaki-count.png') });

  // ===== 6. Erosion Visuals (Imminent R11, LV1 R14, LV2 R18) =====
  for (const spec of [
    { round: 11, file: '111-visual-erosion-imminent-r11.png', label: 'Erosion Imminent R11' },
    { round: 14, file: '112-visual-erosion-lv1-r14.png', label: 'Erosion LV1 R14' },
    { round: 18, file: '113-visual-erosion-lv2-r18.png', label: 'Erosion LV2 R18' },
  ]) {
    await page.evaluate((r) => {
      const base = window.__TURN_TA__.getState();
      window.__TURN_TA__.setStateForVisualCheck({
        ...base,
        phase: 'battle',
        round: r,
        turnSide: 'A',
        units: [
          { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 2, hp: 5, maxhp: 6, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'a2', cardId: 'doctor', side: 'A', x: 0, y: 4, hp: 1, maxhp: 3, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b1', cardId: 'karaage', side: 'B', x: 2, y: 1, hp: 3, maxhp: 5, charged: false, sealed: 0, moveLock: 0, centerCount: 0 },
          { uid: 'b2', cardId: 'ham', side: 'B', x: 1, y: 0, hp: 2, maxhp: 4, charged: true, sealed: 0, moveLock: 0, centerCount: 0 },
        ],
        lastEvents: [],
      });
    }, spec.round);
    await page.waitForTimeout(160);
    await checkNoScroll(page, `${spec.label} (390x844)`);
    await page.screenshot({ path: path.join(OUT_DIR, spec.file) });
  }

  if (consoleErrors.length > 0) {
    throw new Error(`Console errors detected:\n${consoleErrors.join('\n')}`);
  }
  console.log('ALL VISUAL UPDATE VERIFICATION CHECKS & SCREENSHOTS PASSED WITH ZERO ERRORS!');
} finally {
  await browser.close();
  server.close();
}
