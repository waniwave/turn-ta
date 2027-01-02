import type { GameState, Side, UnitState } from '../types.ts';
import {
  aliveUnits,
  getDeployDestinations,
  isChougouActive,
  isChougouBlockedAt,
  isChougouCard,
  isComboBlockedForSide,
  isComboCard,
  isComboMarkedTarget,
  otherSide,
} from '../engine/rules.ts';
import {
  EXPANSION_SLOTS,
  getCard,
  getPieceShapeForCard,
  MOVE_DETAIL,
  MOVE_LABEL,
} from '../expansions/registry.ts';
import { CURRY_TRANSFORMED_ART } from '../expansions/exp02/cards.ts';
import {
  MOVE_BADGE_META,
  renderMoveDiagramLargeSVG,
  renderMoveDotsSVG,
} from './moveDots.ts';
import {
  getHpBarState,
  getUnitRangeGeometry,
  renderCardRangePreviewSVG,
} from './combatVisuals.ts';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function displayTitle(cardId: string, isCurry?: boolean): string {
  return isCurry ? 'カレー' : getCard(cardId).name;
}

function displayArt(cardId: string, isCurry?: boolean): string {
  return isCurry ? CURRY_TRANSFORMED_ART : getCard(cardId).artPath;
}

function expansionBadgeText(expId: string): string {
  const slot = EXPANSION_SLOTS.find((s) => s.id === expId);
  if (!slot) return expId;
  return `${slot.badge}・${slot.shortName}`;
}

export interface PermanentSideBanzukeOptions {
  localSide: Side;
  selfLabel?: string;
  opponentLabel: string;
  selectedUnitUid: string | null;
  deployMode: boolean;
  canDeploySelf: boolean;
  /** Explicit reason why own reserve cannot deploy right now (when applicable) */
  deployBlockedReason?: string | null;
  /** Ep1 fixed tutorial: highlight own reserve card as current required target */
  tutReserveTarget?: boolean;
  /** Ep1 fixed tutorial: dim own reserve card during non-deploy steps */
  tutReserveMasked?: boolean;
}

/**
 * Permanent PC left-panel Banzuke for one side (Enemy or Self):
 * Shows picked cards, live HP bars, status badges, open reserve slot (with direct deploy button),
 * deploy eligibility/block reason, and 『連繋マーク』 state at a glance.
 */
export function renderPermanentSideBanzuke(
  st: GameState,
  side: Side,
  opts: PermanentSideBanzukeOptions,
): string {
  const isSelf = side === opts.localSide;
  const oppOfSide = otherSide(side);
  const picks = st.picks[side];
  const aliveCount = aliveUnits(st, side).length;
  const reserveId = st.reserve[side];
  const rosterIds = reserveId && !picks.includes(reserveId) ? [...picks, reserveId] : picks;
  const comboMarkBySide = st.comboState?.[side] ?? null;
  const comboMarkedEnemy =
    comboMarkBySide && comboMarkBySide.targetUids.length > 0
      ? st.units.find((u) => u.hp > 0 && comboMarkBySide.targetUids.includes(u.uid))
      : undefined;
  const comboBlocked = isComboBlockedForSide(st, side);

  const selfName = opts.selfLabel ?? 'あなた';
  const sideTitle = isSelf ? `自軍番付（${selfName}）` : `敵軍番付（${opts.opponentLabel}）`;
  const turnBadge =
    st.phase === 'battle' && st.turnSide === side
      ? '<span class="pc-bz-turn-pill">手番中</span>'
      : '';

  const comboBannerHtml =
    comboMarkedEnemy || comboBlocked
      ? `<div class="pc-bz-combo-row ${comboBlocked ? 'is-blocked' : 'is-active'}">
           <span class="pc-bz-combo-label">連繋</span>
           <span class="pc-bz-combo-val">${
             comboBlocked
               ? '封じ中'
               : comboMarkedEnemy
                 ? `標的：${esc(displayTitle(comboMarkedEnemy.cardId, comboMarkedEnemy.isCurry))}`
                 : 'なし'
           }</span>
         </div>`
      : '';

  // Render picked roster rows (board units + reserve + defeated)
  const usedUids = new Set<string>();
  const rowsHtml = rosterIds
    .map((cid) => {
      const c = getCard(cid);
      const unit = st.units.find((u) => u.side === side && u.cardId === cid && !usedUids.has(u.uid));
      if (unit) usedUids.add(unit.uid);
      const isReserve = !unit && reserveId === cid;
      const isDead = Boolean(unit && unit.hp <= 0);
      const isSelected = Boolean(unit && opts.selectedUnitUid === unit.uid);
      const name = displayTitle(cid, unit?.isCurry);
      const art = displayArt(cid, unit?.isCurry);
      const curHp = unit ? Math.max(0, unit.hp) : c.hp;
      const maxHp = unit ? unit.maxhp : c.hp;
      const hpState = isDead ? 'low' : getHpBarState(curHp, maxHp);

      const tags: string[] = [];
      if (isReserve) tags.push('<span class="pc-bz-tag is-reserve">控え</span>');
      if (isSelf && isReserve && st.phase === 'battle' && aliveCount === 1) {
        tags.push('<span class="pc-bz-tag is-danger-warn">⚠残1体・全滅敗北</span>');
      }
      if (isDead) tags.push('<span class="pc-bz-tag is-dead">破壊</span>');
      if (unit && !isDead) {
        if (unit.isCurry) tags.push('<span class="pc-bz-tag is-curry">変身</span>');
        if (unit.charged) tags.push('<span class="pc-bz-tag is-charge">溜め</span>');
        if (unit.sealed > 0) tags.push('<span class="pc-bz-tag is-debuff">封じ</span>');
        if ((unit.buffSealed ?? 0) > 0) tags.push('<span class="pc-bz-tag is-debuff">無力</span>');
        if (unit.moveLock > 0) tags.push('<span class="pc-bz-tag is-debuff">縛</span>');
        if ((unit.nextAtkBonus ?? 0) > 0)
          tags.push(`<span class="pc-bz-tag is-buff">攻+${unit.nextAtkBonus}</span>`);
        if (unit.cardId === 'sasaki' && unit.centerCount > 0)
          tags.push(`<span class="pc-bz-tag is-sasaki">中央${unit.centerCount}/3</span>`);
        if (isComboMarkedTarget(st, oppOfSide, unit.uid))
          tags.push('<span class="pc-bz-tag is-marked">連繋標的</span>');
        if (isChougouCard(unit.cardId) && !unit.isCurry && isChougouActive(st, unit))
          tags.push('<span class="pc-bz-tag is-chougou">調合可</span>');
      }

      const hpSegs = Array.from({ length: Math.max(1, maxHp) }, (_, i) => {
        const filled = !isDead && i < curHp;
        return `<span class="pc-bz-hp-seg ${filled ? `is-filled is-${hpState}` : 'is-empty'}"></span>`;
      }).join('');

      const isSelfReserve = isSelf && isReserve;
      const isMyBattleTurn = st.phase === 'battle' && st.turnSide === side;
      const deployDests = isSelfReserve && isMyBattleTurn ? getDeployDestinations(st, side) : [];
      const canDeployNow = isSelfReserve && opts.canDeploySelf && deployDests.length > 0;
      const isBackRowFull = isSelfReserve && opts.canDeploySelf && deployDests.length === 0;
      const hasExplicitBlock = isSelfReserve && !opts.canDeploySelf && Boolean(opts.deployBlockedReason);
      const isWaitingTurn = isSelfReserve && st.phase === 'battle' && !isMyBattleTurn;
      const isDeployActive = isSelfReserve && opts.canDeploySelf && opts.deployMode;
      const isTutTarget = Boolean(isSelfReserve && opts.tutReserveTarget);
      const isTutMasked = Boolean(isSelfReserve && opts.tutReserveMasked);

      let deployStatusHtml = '';
      if (isSelfReserve) {
        if (isDeployActive && canDeployNow) {
          deployStatusHtml = `<span class="pc-bz-deploy-cta is-deploying">出撃先を選択中（空き${deployDests.length}）</span>`;
        } else if (isDeployActive && isBackRowFull) {
          deployStatusHtml = '<span class="pc-bz-deploy-cta is-blocked">出撃不可：最後列満員</span>';
        } else if (canDeployNow) {
          deployStatusHtml = `<span class="pc-bz-deploy-cta is-ready">${
            isTutTarget ? 'ここをクリックで出撃 ▸' : `出撃可（空き${deployDests.length}）▸`
          }</span>`;
        } else if (isBackRowFull) {
          deployStatusHtml = '<span class="pc-bz-deploy-cta is-blocked">出撃不可：最後列満員</span>';
        } else if (hasExplicitBlock) {
          deployStatusHtml = `<span class="pc-bz-deploy-cta is-blocked">出撃不可：${esc(opts.deployBlockedReason!)}</span>`;
        } else if (isWaitingTurn) {
          deployStatusHtml = '<span class="pc-bz-deploy-cta is-waiting">出撃待機（相手手番）</span>';
        }
      }

      const reserveStateAttr = isSelfReserve
        ? `data-reserve-state="${canDeployNow ? 'ready' : isBackRowFull || hasExplicitBlock ? 'blocked' : 'waiting'}"`
        : isReserve
          ? 'data-reserve-state="ready"'
          : '';

      const actionAttrs = isSelfReserve
        ? `data-action="tap-own-reserve" data-card-id="${cid}" data-side="${side}" data-reserve-side="${side}"`
        : isReserve
          ? `data-action="inspect-reserve" data-card-id="${cid}" data-side="${side}" data-reserve-side="${side}"`
          : unit && !isDead
            ? `data-uid="${unit.uid}" data-hover-uid="${unit.uid}"`
            : `data-action="open-detail" data-card-id="${cid}"`;

      const titleAttr = isSelfReserve
        ? canDeployNow
          ? 'クリックで自陣最後列の出撃先を表示（1手番消費・出撃ターン行動不可）'
          : isBackRowFull
            ? '自陣最後列がすべて埋まっているため出撃不可（クリックで詳細・理由を表示）'
            : isWaitingTurn
              ? '相手の手番中は出撃できません（クリックで能力確認）'
              : '控えカードの詳細を確認'
        : isReserve
          ? 'クリックで敵の控え能力を確認'
          : '';

      return `
        <div class="pc-bz-card ${c.threat ? 'is-threat' : ''} ${isDead ? 'is-dead' : ''} ${isReserve ? 'is-reserve' : ''} ${isSelected ? 'is-selected' : ''} ${canDeployNow ? 'is-can-deploy' : ''} ${isDeployActive ? 'is-deploy-active' : ''} ${isBackRowFull || hasExplicitBlock ? 'is-deploy-blocked' : ''} ${isTutTarget ? 'tut-target-reserve' : ''} ${isTutMasked ? 'tut-masked' : ''}"
             data-hover-card="${cid}"
             ${actionAttrs}
             ${reserveStateAttr}
             ${titleAttr ? `title="${esc(titleAttr)}"` : ''}
             role="button"
             tabindex="0">
          <div class="pc-bz-thumb">
            <img src="${art}" alt="${esc(name)}">
          </div>
          <div class="pc-bz-body">
            <div class="pc-bz-name-row">
              <span class="pc-bz-name">${esc(name)}</span>
              ${renderMoveDotsSVG(c.move, 'move-dots pc-bz-dots')}
            </div>
            <div class="pc-bz-hp-row">
              <span class="pc-bz-hp-num is-${hpState}">♥${isDead ? 0 : curHp}/${maxHp}</span>
              <span class="pc-bz-hp-bar">${hpSegs}</span>
            </div>
            ${
              tags.length > 0 || deployStatusHtml
                ? `<div class="pc-bz-tags">
                     ${tags.join('')}
                     ${deployStatusHtml}
                   </div>`
                : ''
            }
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <section class="pc-bz-panel ${isSelf ? 'is-self' : 'is-enemy'} ${st.phase === 'battle' && st.turnSide === side ? 'is-active-turn' : ''}">
      <header class="pc-bz-head">
        <div class="pc-bz-title-wrap">
          <span class="pc-bz-hanko ${isSelf ? 'is-self' : 'is-enemy'}">${isSelf ? '自分' : '相手'}</span>
          <span class="pc-bz-title">${esc(sideTitle)}</span>
        </div>
        <div class="pc-bz-meta">
          ${turnBadge}
          <span class="pc-bz-count">盤面${aliveCount}${reserveId ? '＋控1' : ''}</span>
        </div>
      </header>
      ${comboBannerHtml}
      <div class="pc-bz-list">
        ${rowsHtml || '<div class="pc-bz-empty">まだ札がありません</div>'}
      </div>
    </section>
  `;
}

export interface PermanentInspectorOptions {
  localSide: Side;
  isHoverPreview: boolean;
  ownerSide: Side | null;
  actionDeckHtml?: string;
}

/**
 * Permanent PC right-panel Card Detail Inspector:
 * Always displays Card Art, Name, Tags, Live HP bar, Full Effect Text,
 * Large 3x3 Move Diagram, AND 3x5 Range Preview SVG side-by-side!
 * Updates live on hover without interrupting active selections.
 */
export function renderPermanentInspectorPanel(
  st: GameState,
  cardId: string | null,
  unit: UnitState | undefined,
  opts: PermanentInspectorOptions,
): string {
  if (!cardId) {
    return `
      <div class="pc-inspector-card is-empty">
        <div class="pc-inspector-placeholder">
          盤面の駒や札にマウスを合わせると、効果・移動範囲図・射程図がここに常時表示されます。
        </div>
        ${opts.actionDeckHtml ?? ''}
      </div>
    `;
  }

  const c = getCard(cardId);
  const name = displayTitle(cardId, unit?.isCurry);
  const art = displayArt(cardId, unit?.isCurry);
  const text = unit?.isCurry
    ? '『カレー』に変身済み（最大HP6／2マス以内の敵1体に2ダメージ、隣接なら3ダメージ）'
    : c.text;
  const shape = getPieceShapeForCard(cardId);
  const moveMeta = MOVE_BADGE_META[c.move];
  const curHp = unit ? Math.max(0, unit.hp) : c.hp;
  const maxHp = unit ? unit.maxhp : c.hp;
  const hpState = unit ? getHpBarState(curHp, maxHp) : 'high';
  const hpBarHtml = Array.from({ length: Math.max(1, maxHp) }, (_, i) => {
    const filled = i < curHp;
    return `<span class="ihp-seg ${filled ? `is-filled is-${hpState}` : 'is-empty'}"></span>`;
  }).join('');

  const previewUnit: UnitState = unit ?? {
    uid: 'preview',
    cardId: c.id,
    side: 'A',
    x: c.id === 'uyu' || c.id === 'bad_footsies' ? 0 : 1,
    y: 3,
    hp: c.hp,
    maxhp: c.hp,
    charged: false,
    sealed: 0,
    moveLock: 0,
    centerCount: 0,
  };
  const rangeGeom = getUnitRangeGeometry(st, previewUnit);

  const statusNotes: string[] = [];
  if (!unit && opts.ownerSide && st.reserve[opts.ownerSide] === cardId) {
    statusNotes.push('控え（未出撃）');
    if (opts.ownerSide === opts.localSide && st.phase === 'battle') {
      if (st.turnSide === opts.localSide) {
        const dests = getDeployDestinations(st, opts.localSide);
        if (dests.length > 0) {
          statusNotes.push(`出撃可能（最後列空き${dests.length}マス・出撃ターン行動不可）`);
        } else {
          statusNotes.push('出撃不可（自陣最後列が満員）');
        }
      } else {
        statusNotes.push('出撃待機（相手の手番）');
      }
    }
  }
  if (unit?.isCurry) statusNotes.push('変身済');
  if (unit && (unit.nextAtkBonus ?? 0) > 0) statusNotes.push(`次の攻撃 +${unit.nextAtkBonus}`);
  if (unit && isChougouCard(unit.cardId) && !unit.isCurry) {
    if (isChougouActive(st, unit)) statusNotes.push('調合発動可');
    else if (isChougouBlockedAt(st, unit.side, unit.x, unit.y)) statusNotes.push('調合封じ中');
  }
  if (unit && st.phase === 'battle') {
    const oppOfUnit = otherSide(unit.side);
    if (isComboMarkedTarget(st, oppOfUnit, unit.uid)) {
      statusNotes.push(isComboBlockedForSide(st, oppOfUnit) ? '連繋標的（封じ中）' : '連繋標的');
    }
    if (isComboCard(unit.cardId) && isComboBlockedForSide(st, unit.side)) {
      statusNotes.push('連繋封じ中');
    }
  }
  if (unit?.charged) statusNotes.push('チャージ中');
  if (unit && unit.sealed > 0) statusNotes.push('効果封じ中');
  if (unit && (unit.buffSealed ?? 0) > 0) statusNotes.push('強化・パッシブ封じ中');
  if (unit && unit.moveLock > 0) statusNotes.push('移動不可');
  if (unit && unit.cardId === 'sasaki' && unit.centerCount > 0) {
    statusNotes.push(`中央カウント ${unit.centerCount}/3`);
  }

  const sideTag =
    opts.ownerSide === opts.localSide
      ? '<span class="inspector-tag tag-A">自分</span>'
      : opts.ownerSide
        ? '<span class="inspector-tag tag-B">相手</span>'
        : '';

  const catTag = c.threat
    ? '<span class="inspector-tag tag-threat">要注意</span>'
    : c.counters && c.counters.length > 0
      ? '<span class="inspector-tag tag-counter">対策</span>'
      : '<span class="inspector-tag tag-std">標準</span>';

  return `
    <div class="banzuke-card pc-inspector-card phase-${st.phase} ${c.threat ? 'is-threat' : ''} ${opts.isHoverPreview ? 'is-hover-preview' : ''}" data-inspector-card-id="${c.id}">
      <div class="pc-insp-top">
        <div class="pc-insp-art" data-action="open-detail" data-card-id="${c.id}" ${unit ? `data-uid="${unit.uid}"` : ''} title="クリックでさらに拡大">
          <img src="${art}" alt="${esc(name)}">
        </div>
        <div class="pc-insp-head-col">
          <div class="pc-insp-badges">
            ${sideTag}
            ${catTag}
            <span class="pc-insp-exp">${esc(expansionBadgeText(c.expansionId))}</span>
            ${opts.isHoverPreview ? '<span class="pc-insp-hover-pill">ホバー中</span>' : ''}
          </div>
          <h3 class="pc-insp-name">${esc(name)}</h3>
          <div class="pc-insp-hp-line">
            <span class="inspector-hp-wrap is-${hpState}">♥ HP ${unit ? `${curHp}/${maxHp}` : `${c.hp}`}</span>
            <span class="inspector-hp-bar is-${hpState}" aria-hidden="true">${hpBarHtml}</span>
          </div>
          ${c.role ? `<div class="pc-insp-role">役割：${esc(c.role)}</div>` : ''}
        </div>
      </div>

      ${
        statusNotes.length > 0
          ? `<div class="pc-insp-statuses">${statusNotes
              .map((s) => `<span class="pc-insp-status-chip">${esc(s)}</span>`)
              .join('')}</div>`
          : ''
      }

      <div class="pc-insp-effect-box">
        <div class="pc-insp-section-label">効果テキスト</div>
        <p class="pc-insp-effect-text">${esc(text)}</p>
      </div>

      <div class="pc-insp-diagrams">
        <div class="pc-insp-diagram-card">
          <div class="pc-insp-diagram-head">
            <span class="pc-insp-diagram-title">移動範囲</span>
            <span class="move-tone-pill tone-${moveMeta.tone}">${esc(MOVE_LABEL[c.move])}</span>
          </div>
          <div class="pc-insp-diagram-visual inspector-move-box tone-${moveMeta.tone}">
            ${renderMoveDiagramLargeSVG(c.move, shape, { threat: !!c.threat, className: 'inspector-move-svg' })}
          </div>
          <div class="pc-insp-diagram-cap inspector-move-cap">${esc(moveMeta.tag)}</div>
          <div class="pc-insp-diagram-sub">${esc(MOVE_DETAIL[c.move])}</div>
        </div>

        <div class="pc-insp-diagram-card">
          <div class="pc-insp-diagram-head">
            <span class="pc-insp-diagram-title">技の射程</span>
            <span class="pc-insp-range-tag">${esc(rangeGeom.shapeLabel)}</span>
          </div>
          <div class="pc-insp-diagram-visual">
            ${renderCardRangePreviewSVG(c.id)}
          </div>
          <div class="pc-insp-diagram-sub">${c.id === 'ham' ? '×印（距離1〜2）は死角' : '上向き攻撃時の基準図'}</div>
        </div>
      </div>

      ${opts.actionDeckHtml ?? ''}
    </div>
  `;
}
