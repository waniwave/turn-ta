import type { ArcadeBestRecord } from '../types.ts';
import type { ArcadeRunState } from '../engine/arcade.ts';
import { getBanzukeRankForStreak } from '../engine/arcade.ts';
import { APP_VERSION } from '../data/glossary.ts';

/**
 * Banzuke-style Arcade Record PNG generator.
 * Strictly uses the 6-color design-spec-c.md palette and
 * Dela Gothic One + Zen Kaku Gothic New typography.
 */
const PALETTE = {
  night: '#171a2e',
  wood: '#efe6d0',
  vermilion: '#e2553f',
  teal: '#6cc8bd',
  amber: '#f2b648',
  muted: '#4a4e69',
} as const;

const CARD_W = 720;
const CARD_H = 1040;

let cachedLogoImg: HTMLImageElement | null = null;
let logoLoadAttempted = false;

function loadLogoImage(): Promise<HTMLImageElement | null> {
  if (logoLoadAttempted) return Promise.resolve(cachedLogoImg);
  logoLoadAttempted = true;
  if (typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      cachedLogoImg = img;
      resolve(img);
    };
    img.onerror = () => {
      resolve(null);
    };
    img.src = 'assets/logo.png';
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}

export async function drawArcadeRecordCanvas(
  canvas: HTMLCanvasElement,
  run: ArcadeRunState,
  best: ArcadeBestRecord,
): Promise<void> {
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback font if Google Fonts are offline
    }
  }
  const logoImg = await loadLogoImage();

  const reachedStage =
    run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
  const rankName = getBanzukeRankForStreak(run.streak);
  const wins = run.history.filter((m) => m.result === 'win');
  const finalMatch = run.history[run.history.length - 1] ?? null;

  // 1. Night outer backdrop
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle geometric corner accents in amber/vermilion
  ctx.strokeStyle = PALETTE.amber;
  ctx.lineWidth = 3;
  ctx.strokeRect(16, 16, CARD_W - 32, CARD_H - 32);

  // 2. Main woodblock banzuke sheet
  const sheetX = 28;
  const sheetY = 28;
  const sheetW = CARD_W - 56;
  const sheetH = CARD_H - 56;
  drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 8);
  ctx.fillStyle = PALETTE.wood;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = PALETTE.night;
  ctx.stroke();

  // Inner double hairline border
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = PALETTE.muted;
  ctx.strokeRect(sheetX + 8, sheetY + 8, sheetW - 16, sheetH - 16);

  // 3. Roof Header Band
  const roofX = sheetX + 12;
  const roofY = sheetY + 12;
  const roofW = sheetW - 24;
  const roofH = 92;
  drawRoundedRect(ctx, roofX, roofY, roofW, roofH, 4);
  ctx.fillStyle = PALETTE.night;
  ctx.fill();

  // Logo on left of roof band
  if (logoImg && logoImg.naturalWidth > 0) {
    const targetH = 74;
    const aspect = logoImg.naturalWidth / logoImg.naturalHeight;
    const targetW = Math.min(180, targetH * aspect);
    ctx.drawImage(logoImg, roofX + 14, roofY + (roofH - targetH) / 2, targetW, targetH);
  } else {
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '400 28px "Dela Gothic One", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('ターンタ', roofX + 20, roofY + 38);
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText('TURN-TA', roofX + 22, roofY + 68);
  }

  // Right side of roof band: title & date
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.amber;
  ctx.font = '400 22px "Dela Gothic One", sans-serif';
  ctx.fillText('宿場番付・アーケード連戦記録', roofX + roofW - 18, roofY + 42);
  ctx.fillStyle = PALETTE.wood;
  ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(`${run.dateStr}  |  ${APP_VERSION}`, roofX + roofW - 18, roofY + 72);
  ctx.textAlign = 'left';

  // 4. Hero Streak Plaque
  const heroX = sheetX + 20;
  const heroY = roofY + roofH + 16;
  const heroW = sheetW - 40;
  const heroH = 192;

  drawRoundedRect(ctx, heroX, heroY, heroW, heroH, 6);
  ctx.fillStyle = PALETTE.night;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.amber;
  ctx.stroke();

  // Left Vermilion Hanko Stamp (Rank)
  const hankoSize = 114;
  const hankoX = heroX + 22;
  const hankoY = heroY + (heroH - hankoSize) / 2;
  drawRoundedRect(ctx, hankoX, hankoY, hankoSize, hankoSize, 6);
  ctx.fillStyle = PALETTE.vermilion;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.wood;
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.strokeRect(hankoX + 7, hankoY + 7, hankoSize - 14, hankoSize - 14);

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.wood;
  ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('番付称号', hankoX + hankoSize / 2, hankoY + 28);
  ctx.font = `400 ${rankName.length >= 3 ? 28 : 34}px "Dela Gothic One", sans-serif`;
  ctx.fillText(rankName, hankoX + hankoSize / 2, hankoY + 72);
  ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
  ctx.fillStyle = PALETTE.amber;
  ctx.fillText(`第${reachedStage}戦到達`, hankoX + hankoSize / 2, hankoY + 98);

  // Center/Right Streak Number & Metadata
  const statX = hankoX + hankoSize + 28;
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.teal;
  ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('勝ち抜き記録', statX, heroY + 42);

  // Streak big numerals
  ctx.fillStyle = PALETTE.wood;
  ctx.font = '400 72px "Dela Gothic One", sans-serif';
  const streakNum = String(run.streak);
  ctx.fillText(streakNum, statX, heroY + 116);
  const numW = ctx.measureText(streakNum).width;
  ctx.fillStyle = PALETTE.amber;
  ctx.font = '400 32px "Dela Gothic One", sans-serif';
  ctx.fillText('連勝', statX + numW + 8, heroY + 112);

  // New Best / Personal Best Pill
  if (run.isNewBest && run.streak > 0) {
    const pillW = 152;
    const pillH = 30;
    const pillX = heroX + heroW - pillW - 18;
    const pillY = heroY + 20;
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 4);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = PALETTE.amber;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '400 15px "Dela Gothic One", sans-serif';
    ctx.fillText('自己ベスト更新！', pillX + pillW / 2, pillY + 21);
    ctx.textAlign = 'left';
  }

  // Stop reason & Best summary line
  const stopLabel =
    run.endReason === 'draw'
      ? `第${reachedStage}戦 引分終了（${finalMatch?.personaName ?? ''}）`
      : run.endReason === 'retire'
        ? `第${reachedStage}戦 途中終了`
        : finalMatch
          ? `第${reachedStage}戦 ${finalMatch.personaName}（${finalMatch.tierName}）に敗北`
          : '対局未実施';
  ctx.fillStyle = PALETTE.wood;
  ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(fitText(ctx, stopLabel, heroW - (statX - heroX) - 18), statX, heroY + 148);

  ctx.fillStyle = PALETTE.amber;
  ctx.font = '700 15px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(
    `自己最高：${Math.max(best.bestStreak, run.streak)}連勝（第${Math.max(best.bestStage, reachedStage)}戦到達）`,
    statX,
    heroY + 174,
  );

  // 5. Expansion Combination History Section
  const expSecX = sheetX + 20;
  const expSecY = heroY + heroH + 18;
  const expSecW = sheetW - 40;
  const expSecH = 122;

  drawRoundedRect(ctx, expSecX, expSecY, expSecW, expSecH, 5);
  ctx.fillStyle = PALETTE.wood;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.night;
  ctx.stroke();

  // Section header bar
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(expSecX, expSecY, expSecW, 32);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = '400 15px "Dela Gothic One", sans-serif';
  ctx.fillText('使用弾の組み合わせ履歴', expSecX + 12, expSecY + 22);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.wood;
  ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(`全${run.history.length}戦`, expSecX + expSecW - 12, expSecY + 21);
  ctx.textAlign = 'left';

  // Render chips in 2 rows (max 4 chips per row = 8 chips; overflow shows +N戦)
  const maxChips = 8;
  const shownExp = run.history.slice(0, maxChips);
  const chipCols = 4;
  const chipGap = 8;
  const chipAreaX = expSecX + 10;
  const chipAreaY = expSecY + 40;
  const chipW = (expSecW - 20 - chipGap * (chipCols - 1)) / chipCols;
  const chipH = 34;

  shownExp.forEach((rec, idx) => {
    const col = idx % chipCols;
    const row = Math.floor(idx / chipCols);
    const cx = chipAreaX + col * (chipW + chipGap);
    const cy = chipAreaY + row * (chipH + 6);

    drawRoundedRect(ctx, cx, cy, chipW, chipH, 4);
    ctx.fillStyle =
      rec.expansionKind === 'all'
        ? PALETTE.night
        : rec.expansionKind === 'mixed'
          ? PALETTE.muted
          : PALETTE.wood;
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = rec.result === 'win' ? PALETTE.teal : PALETTE.vermilion;
    ctx.stroke();

    const textColor = rec.expansionKind === 'single' ? PALETTE.night : PALETTE.wood;
    ctx.fillStyle = textColor;
    ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
    const label = `${rec.stage}戦:${rec.expansionShortLabel}`;
    ctx.fillText(fitText(ctx, label, chipW - 12), cx + 6, cy + 22);
  });

  if (run.history.length > maxChips) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '700 12px "Zen Kaku Gothic New", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`…ほか ${run.history.length - maxChips}戦`, expSecX + expSecW - 12, expSecY + expSecH - 8);
    ctx.textAlign = 'left';
  }

  // 6. Defeated CPU Personas & Full Match Table Section
  const listX = sheetX + 20;
  const listY = expSecY + expSecH + 16;
  const listW = sheetW - 40;
  const footerH = 44;
  const listH = sheetY + sheetH - footerH - 14 - listY;

  drawRoundedRect(ctx, listX, listY, listW, listH, 5);
  ctx.fillStyle = PALETTE.wood;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.night;
  ctx.stroke();

  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(listX, listY, listW, 34);
  ctx.fillStyle = PALETTE.amber;
  ctx.font = '400 16px "Dela Gothic One", sans-serif';
  ctx.fillText('倒したCPUの方向性・全対戦番付', listX + 12, listY + 23);
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.teal;
  ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(`撃破 ${wins.length}人`, listX + listW - 12, listY + 22);
  ctx.textAlign = 'left';

  // Table rows (up to 10 visible rows; if > 10, show first 9 + final match!)
  const maxRows = 10;
  const displayRows =
    run.history.length <= maxRows
      ? run.history
      : [...run.history.slice(0, maxRows - 1), run.history[run.history.length - 1]];
  const omittedCount = Math.max(0, run.history.length - displayRows.length);

  const rowStartY = listY + 42;
  const availH = listH - 52 - (omittedCount > 0 ? 22 : 0);
  const rowH = Math.min(39, Math.floor(availH / Math.max(1, displayRows.length)));

  if (displayRows.length === 0) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '700 18px "Zen Kaku Gothic New", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('対局履歴なし', listX + listW / 2, rowStartY + 60);
    ctx.textAlign = 'left';
  } else {
    displayRows.forEach((rec, i) => {
      const ry = rowStartY + i * rowH;
      if (i % 2 === 1) {
        ctx.fillStyle = 'rgba(23, 26, 46, 0.06)';
        ctx.fillRect(listX + 6, ry, listW - 12, rowH - 2);
      }

      // Row bottom divider
      ctx.strokeStyle = 'rgba(74, 78, 105, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(listX + 10, ry + rowH - 2);
      ctx.lineTo(listX + listW - 10, ry + rowH - 2);
      ctx.stroke();

      const midY = ry + Math.round(rowH * 0.65);

      // Stage number
      ctx.fillStyle = PALETTE.night;
      ctx.font = '400 15px "Dela Gothic One", sans-serif';
      ctx.fillText(`${rec.stage}人目`, listX + 14, midY);

      // Result stamp
      const resTag = rec.result === 'win' ? '勝' : rec.result === 'lose' ? '敗' : '引';
      const resBg =
        rec.result === 'win'
          ? PALETTE.teal
          : rec.result === 'lose'
            ? PALETTE.vermilion
            : PALETTE.muted;
      const badgeY = ry + Math.floor((rowH - 24) / 2);
      drawRoundedRect(ctx, listX + 82, badgeY, 28, 24, 3);
      ctx.fillStyle = resBg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = rec.result === 'win' ? PALETTE.night : PALETTE.wood;
      ctx.font = '400 14px "Dela Gothic One", sans-serif';
      ctx.fillText(resTag, listX + 96, badgeY + 18);
      ctx.textAlign = 'left';

      // Persona Kanji Stamp + Name + Tier
      drawRoundedRect(ctx, listX + 120, badgeY, 24, 24, 3);
      ctx.fillStyle = PALETTE.night;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = PALETTE.amber;
      ctx.font = '400 13px "Dela Gothic One", sans-serif';
      ctx.fillText(rec.personaBadgeChar, listX + 132, badgeY + 17);
      ctx.textAlign = 'left';

      ctx.fillStyle = PALETTE.night;
      ctx.font = '400 15px "Dela Gothic One", sans-serif';
      ctx.fillText(rec.personaName, listX + 150, midY);

      ctx.fillStyle = PALETTE.muted;
      ctx.font = '700 13.5px "Zen Kaku Gothic New", sans-serif';
      ctx.fillText(`(${rec.tierName})`, listX + 230, midY);

      // Expansion set label
      ctx.fillStyle = PALETTE.night;
      ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
      ctx.fillText(fitText(ctx, rec.expansionShortLabel, 158), listX + 314, midY);

      // Variant / Rule + Rounds on right
      ctx.textAlign = 'right';
      const ruleTag = rec.killsToWin === 2 ? '2体戦・' : '';
      ctx.fillStyle = rec.killsToWin === 2 ? PALETTE.vermilion : PALETTE.muted;
      ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
      ctx.fillText(`${ruleTag}R${rec.rounds}/${rec.turns}手`, listX + listW - 14, midY);
      ctx.textAlign = 'left';
    });

    if (omittedCount > 0) {
      ctx.fillStyle = PALETTE.muted;
      ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `（途中 ${omittedCount}戦省略・全${wins.length}勝の連勝番付）`,
        listX + listW / 2,
        listY + listH - 10,
      );
      ctx.textAlign = 'left';
    }
  }

  // 7. Footer Band
  const footY = sheetY + sheetH - footerH - 8;
  ctx.fillStyle = PALETTE.night;
  drawRoundedRect(ctx, sheetX + 20, footY, sheetW - 40, footerH - 4, 4);
  ctx.fill();

  ctx.fillStyle = PALETTE.wood;
  ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('宿場番付合戦 ターンタ（TURN-TA）', sheetX + 34, footY + 25);

  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.amber;
  ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('#ターンタ #アーケード連勝番付', sheetX + sheetW - 34, footY + 25);
  ctx.textAlign = 'left';
}

export function buildArcadeRecordFilename(run: ArcadeRunState): string {
  const compactDate = run.dateStr.replace(/\./g, '');
  return `turn-ta-arcade-${compactDate}-${run.streak}wins.png`;
}

export async function generateArcadeRecordPng(
  run: ArcadeRunState,
  best: ArcadeBestRecord,
): Promise<{ dataUrl: string; blob: Blob | null; filename: string }> {
  const canvas = document.createElement('canvas');
  await drawArcadeRecordCanvas(canvas, run, best);
  const filename = buildArcadeRecordFilename(run);
  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((b) => resolve(b), 'image/png');
    } else {
      resolve(null);
    }
  });
  return { dataUrl, blob, filename };
}

export async function shareOrDownloadArcadeRecord(
  run: ArcadeRunState,
  best: ArcadeBestRecord,
  preferDownload = false,
): Promise<{ method: 'share' | 'download'; filename: string; cancelled?: boolean }> {
  const { dataUrl, blob, filename } = await generateArcadeRecordPng(run, best);
  const rank = getBanzukeRankForStreak(run.streak);
  const shareText = `ターンタ（TURN-TA）アーケードモード：${run.streak}連勝（称号：${rank}）！ #ターンタ`;

  if (!preferDownload && blob && typeof File !== 'undefined' && typeof navigator !== 'undefined') {
    const file = new File([blob], filename, { type: 'image/png' });
    const nav = navigator as Navigator & {
      canShare?: (data?: ShareData) => boolean;
      share?: (data?: ShareData) => Promise<void>;
    };
    if (typeof nav.share === 'function' && typeof nav.canShare === 'function') {
      try {
        if (nav.canShare({ files: [file] })) {
          await nav.share({
            title: 'ターンタ アーケード連戦記録',
            text: shareText,
            files: [file],
          });
          return { method: 'share', filename };
        }
      } catch (err) {
        if (err && typeof err === 'object' && (err as { name?: string }).name === 'AbortError') {
          return { method: 'share', filename, cancelled: true };
        }
        // Fall through to PNG download if share fails
      }
    }
  }

  // Fallback: direct PNG download
  const link = document.createElement('a');
  link.href = blob ? URL.createObjectURL(blob) : dataUrl;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (blob) {
    window.setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  }
  return { method: 'download', filename };
}
