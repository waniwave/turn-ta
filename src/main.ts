import type {
  ActiveEffectKind,
  ArcadeBestRecord,
  BattleAction,
  Coord,
  DraftFirstPref,
  ExpansionPreset,
  GameAction,
  GameEvent,
  GameState,
  LotteryMode,
  MoveType,
  OnlineMatchFormat,
  Side,
  UnitState,
  WinDetail,
} from './types.ts';
import {
  aliveUnits,
  backRow,
  BOARD_H,
  BOARD_W,
  CENTER_ROW,
  chooseArcadeCpuAction,
  chooseArcadeCpuDraftPick,
  chooseArcadeCpuPlacement,
  chooseCpuAction,
  chooseCpuDraftPick,
  chooseCpuPlacement,
  createArcadeRun,
  createInitialState,
  erosionDamageAt,
  frontCell,
  frontDir,
  getAllActions,
  getBanzukeRankForStreak,
  getDeployDestinations,
  getErosionCountdown,
  getErosionGaugePercent,
  getErosionPreviewAt,
  getUnitActions,
  inBoard,
  isChougouActive,
  isChougouBlockedAt,
  isChougouCard,
  isComboBlockedForSide,
  isComboCard,
  isComboMarkedTarget,
  isComboTriggered,
  isNewlyScorchedCell,
  makeSeed,
  manhattan,
  moveDestinations,
  otherSide,
  recordArcadeMatchResult,
  reduceGame,
  reduceGameForSide,
  unitAt,
  updateArcadeBestRecord,
  type ArcadeRunState,
  type ArcadeStageConfig,
} from './engine/index.ts';
import {
  EXPANSION_SLOTS,
  expansionIdsForPreset,
  formatActiveExpansionsSummary,
  getAllExpansions,
  getCard,
  getCardsForExpansions,
  getPieceShapeForCard,
  getTotalCardsForExpansions,
  MOVE_DETAIL,
  MOVE_LABEL,
  normalizeExpansionIds,
} from './expansions/registry.ts';
import {
  generateMatchId,
  generateRoomCode,
  normalizeRoomCode,
  ONLINE_PROTOCOL_VERSION,
  PeerRoomClient,
  type OnlineMatchConfig,
  type OnlineMessage,
  type OnlineSeriesState,
} from './net/peerClient.ts';
import {
  advanceSeriesToNextGame,
  cloneOnlineSeries,
  createOnlineSeries,
  formatSeriesScoreFromPerspective,
  getBattleFirstForGame,
  getDraftFirstForGame,
  normalizeOnlineMatchConfig,
  onlineMatchFormatLabel,
  recordSeriesGameResult,
  resolveGame1DraftFirst,
  validateOnlineCompatibility,
} from './net/onlineSeries.ts';
import { CURRY_TRANSFORMED_ART } from './expansions/exp02/cards.ts';
import {
  MOVE_BADGE_META,
  renderErosionScopeIconSVG,
  renderMoveDiagramLargeSVG,
  renderMoveDotsSVG,
} from './ui/moveDots.ts';
import {
  classifyActiveVfx,
  getBoardComboPressures,
  getEnemyThreatOverlay,
  getHpBarState,
  getUnitRangeGeometry,
  predictActionOnCell,
  predictUnitTargetOutcome,
  renderBoardRangeOverlaySVG,
  renderCardRangePreviewSVG,
  renderComboPressureOverlaySVG,
  type CombatPrediction,
  type ComboTargetPressure,
  type RangeShapeKind,
  type SkillVfxArchetype,
} from './ui/combatVisuals.ts';
import {
  generateArcadeRecordPng,
  shareOrDownloadArcadeRecord,
} from './ui/arcadeCardCanvas.ts';
import { sfx } from './audio/sfx.ts';
import { bgm, type BgmTrack } from './audio/bgm.ts';
import {
  APP_VERSION,
  CURRENT_EXPANSION_BADGE,
  CURRENT_EXPANSION_ID,
  CURRENT_EXPANSION_TITLE,
  GLOSSARY_ENTRIES,
} from './data/glossary.ts';
import {
  EP2_EROSION_WARNING_TEXT,
  getEpisodeUnlockHint,
  getStoryArcMeta,
  getStoryEpisode,
  getStoryEpisodesByArc,
  isEpisodeUnlocked,
  STORY_ARCS,
  STORY_EPISODES,
  type StoryArcId,
  type StoryEpisode,
  type StoryLine,
} from './data/story.ts';
import {
  EP1_TUTORIAL_BATTLE_STEPS,
  EP1_TUTORIAL_CPU_PLACEMENT,
  EP1_TUTORIAL_DRAFT_STEPS,
  EP1_TUTORIAL_PLACE_LINES,
  EP1_TUTORIAL_POOL,
  getTutorialBattleStep,
  getTutorialDraftStep,
  resolveTutorialBattleAction,
  type TutorialBattleStep,
  type TutorialLine,
} from './data/tutorialEp1.ts';
import { loadPersistedSettings, savePersistedSettings } from './storage/settings.ts';
import {
  renderPermanentInspectorPanel,
  renderPermanentSideBanzuke,
} from './ui/pcPanels.ts';
import {
  getTutorialLesson,
  TUTORIAL_LESSONS,
  type TutorialLesson,
} from './data/tutorialDojo.ts';
import {
  buildChallengeState,
  chooseChallengeDefenderAction,
  findWinningActions,
} from './challenges/engine.ts';
import {
  getAllChallengePacks,
  getAllChallengePuzzles,
  getChallengePack,
  getChallengePuzzle,
} from './challenges/registry.ts';
import {
  CHALLENGE_DIFFICULTY_META,
  type ChallengeDifficulty,
  type ChallengeRuntime,
} from './challenges/types.ts';

interface DefeatedGhost {
  unit: UnitState;
  x: number;
  y: number;
  damage: number;
}

interface CutinItem {
  side: Side;
  cardId: string;
  cardName: string;
  effectName: string;
  isThreat: boolean;
  isCombo?: boolean;
  stampLabel: string;
  kind: ActiveEffectKind | 'passive';
  vfxArchetype?: SkillVfxArchetype;
}

type Screen =
  | 'title'
  | 'match-select'
  | 'online-lobby'
  | 'arcade-lobby'
  | 'arcade-result'
  | 'dex'
  | 'settings'
  | 'story-select'
  | 'story-adv'
  | 'tutorial-dojo'
  | 'challenge-select'
  | 'game';
type DexTab = 'cards' | 'glossary';
type DexFilter = 'all' | 'threat' | 'counter' | 'standard';
type DexExpansionTab = string;
type DexSortKey = 'name' | 'expansion' | 'category' | 'hp' | 'move' | 'text';
type SettingsTab = 'general' | 'rules' | 'credits';

type OnlineLobbyView =
  | 'host-creating'
  | 'host-waiting'
  | 'guest-join'
  | 'guest-connecting'
  | 'guest-waiting'
  | 'error';

interface OnlineState {
  active: boolean;
  role: 'host' | 'guest' | null;
  localSide: Side;
  lobbyView: OnlineLobbyView;
  roomCode: string;
  joinInput: string;
  matchId: string | null;
  actionSeq: number;
  connected: boolean;
  peerDisconnected: boolean;
  opponentLeft: boolean;
  disconnectMessage: string | null;
  errorMessage: string | null;
  copiedToast: boolean;
  versionMismatchError: string | null;
  configRevision: number;
  guestAgreed: boolean;
  configChangedNotice: boolean;
  series: OnlineSeriesState | null;
  nextGameReadyByPeer: boolean;
  nextGameWaiting: boolean;
  rematchRequestedByPeer: boolean;
  rematchWaiting: boolean;
  syncedConfig: OnlineMatchConfig | null;
}

function createEmptyOnlineState(): OnlineState {
  return {
    active: false,
    role: null,
    localSide: 'A',
    lobbyView: 'guest-join',
    roomCode: '',
    joinInput: '',
    matchId: null,
    actionSeq: 0,
    connected: false,
    peerDisconnected: false,
    opponentLeft: false,
    disconnectMessage: null,
    errorMessage: null,
    copiedToast: false,
    versionMismatchError: null,
    configRevision: 1,
    guestAgreed: false,
    configChangedNotice: false,
    series: null,
    nextGameReadyByPeer: false,
    nextGameWaiting: false,
    rematchRequestedByPeer: false,
    rematchWaiting: false,
    syncedConfig: null,
  };
}

function isRushCard(cardId: string): boolean {
  return cardId === 'neko' || cardId === 'empty_retort' || cardId === 'misunderstood_okizeme';
}

function isLeverSwapCard(cardId: string): boolean {
  return cardId === 'lever_mash_time';
}

function isTrapCard(cardId: string): boolean {
  return cardId === 'ori' || cardId === 'school_corridor';
}

function unitDisplayTitle(cardId: string, isCurry?: boolean): string {
  return isCurry ? 'カレー' : getCard(cardId).name;
}

function unitArtPath(cardId: string, isCurry?: boolean): string {
  return isCurry ? CURRY_TRANSFORMED_ART : getCard(cardId).artPath;
}

/**
 * ストーリーモード有効化フラグ（v1.0にて有効化）。
 * 初回誘導バッジ「まずはここから」＋琥珀強調枠（第1話未クリア時のみ）、
 * 初回「対戦」押下時のソフトガードモーダル（2回目以降非表示）が有効。
 */
const STORY_ENABLED = true;

interface UiState {
  screen: Screen;
  /** Title showcase 3 pieces [left(normal/counter), center(threat), right(normal/counter)] */
  titleShowcase: [string, string, string];
  /** Recently flipped showcase slot index for flip animation */
  titleFlippedSlot: number | null;
  /** Card Dex tab, filters, table sort & permanent preview */
  dexTab: DexTab;
  dexFilter: DexFilter;
  dexExpansion: DexExpansionTab;
  dexMoveFilter: 'all' | MoveType;
  dexSearch: string;
  dexSortKey: DexSortKey;
  dexSortDir: 'asc' | 'desc';
  dexSelectedCardId: string | null;
  /** PC permanent hover preview (updates right panel without mutating board selection) */
  hoverCardId: string | null;
  hoverUnitUid: string | null;
  hoverOwnerSide: Side | null;
  /** Expanded Tutorial Dojo (8 interactive rule lessons) */
  tutorialDojoCleared: string[];
  activeTutorialLessonId: string | null;
  tutorialLessonCompleted: boolean;
  tutorialLessonHintShown: boolean;
  /** Challenge Mode (Tsume-Shogi) */
  challengeCleared: string[];
  challengePackTab: string;
  challengeDiffFilter: 'all' | ChallengeDifficulty;
  challengeMixFilter: 'all' | 'pure' | 'mixed';
  challengeStatusFilter: 'all' | 'uncleared' | 'cleared';
  challengeRuntime: ChallengeRuntime | null;
  /** Settings screen tab */
  settingsTab: SettingsTab;
  /** Story progression & onboarding flags (persisted in localStorage) */
  storyFirstClear: boolean;
  storyClearedEpisodes: number[];
  battleSoftGuardSeen: boolean;
  /** Currently active story episode (null when in free CPU match) */
  activeStoryEpisodeId: number | null;
  /** Selected story arc tab in Story Select screen */
  storyArcTab: StoryArcId;
  storyAdvPhase: 'intro' | 'epilogue';
  storyAdvIndex: number;
  /** Ep1 fixed tutorial dialogue queue & step guidance */
  tutorialLines: TutorialLine[];
  tutorialLineIndex: number;
  tutorialActionHint: string | null;
  /** Ep2 non-blocking erosion warning bubble (shown once at 12R preview / R11) */
  ep2ErosionWarningShown: boolean;
  ep2ErosionWarningVisible: boolean;
  game: GameState;
  /** Draft: currently focused card in pool or pick ribbon */
  draftFocusId: string | null;
  /** Placement: staging slots for player A's 3 back-row cells [col0, col1, col2] */
  placeSlots: [string | null, string | null, string | null];
  /** Placement: selected card ID for tap-to-place / tap-to-swap fallback */
  placeSelectedCardId: string | null;
  /** Battle: selected own unit UID for actions */
  selectedUnitUid: string | null;
  /** Battle: true when player tapped own reserve slot to choose back-row deploy cell */
  deployMode: boolean;
  /** Battle: unit or card being inspected (can be enemy or own!) */
  inspectedUnitUid: string | null;
  inspectedCardId: string | null;
  /** Battle/Place: if inspecting an open reserve card, tracks which side owns it */
  inspectedReserveSide: Side | null;
  /** Battle sub-mode for move / active toggling on the selected piece */
  actionSubMode: 'move' | 'active';
  /** Neko rush intermediate destination when 2+ adjacent enemies exist from that square */
  nekoRushDest: Coord | null;
  /** Active modal */
  modal: null | 'detail' | 'roster' | 'log' | 'settings' | 'story-soft-guard';
  modalCardId: string | null;
  modalUnitUid: string | null;
  /** Visual animation state from lastEvents */
  animEvents: GameEvent[];
  /** Defeated units kept briefly on board so fatal blow + shake + dissolve are visible */
  destroyedGhosts: DefeatedGhost[];
  /** Pending CPU timer */
  cpuTimer: number | null;
  /** Whether a CPU turn or turn transition animation is currently running */
  cpuAnimPending: boolean;
  /** Animation speed toggle */
  animSpeed: 'normal' | 'fast';
  /** Match end result overlay visibility */
  resultOverlayReady: boolean;
  resultOverlayDismissed: boolean;
  /** Settings */
  activeExpansions: string[];
  draftFirstPref: DraftFirstPref;
  onlineMatchFormat: OnlineMatchFormat;
  expansionMinWarn: boolean;
  lottery: LotteryMode;
  killsToWin: 3 | 2;
  /** Online P2P session state */
  online: OnlineState;
  /** Arcade mode persisted best record & live run state */
  arcadeBest: ArcadeBestRecord;
  arcadeRun: ArcadeRunState | null;
  arcadeActiveMatchStage: ArcadeStageConfig | null;
  arcadeMatchRecorded: boolean;
  arcadeBestCommittedRunId: string | null;
  arcadeShareStatus: string | null;
  arcadeShareBusy: boolean;
}

const rootEl = document.getElementById('app')!;
const initialSettings = loadPersistedSettings();
sfx.muted = initialSettings.muted;
bgm.setMuted(initialSettings.muted);

function getDesiredBgmTrack(screen: Screen): BgmTrack {
  if (screen === 'game') return 'battle';
  if (screen === 'story-select' || screen === 'story-adv') return 'story';
  return null;
}

function pickTitleShowcaseCards(): [string, string, string] {
  const allCards = getCardsForExpansions([CURRENT_EXPANSION_ID]);
  const threats = allCards.filter((c) => c.threat);
  const nonThreats = allCards.filter((c) => !c.threat);

  const center = threats[Math.floor(Math.random() * threats.length)]?.id ?? 'ham';
  const pool = [...nonThreats];
  const pickRandomNonThreat = (): string => {
    const idx = Math.floor(Math.random() * pool.length);
    const chosen = pool.splice(idx, 1)[0];
    return chosen?.id ?? 'karaage';
  };
  const left = pickRandomNonThreat();
  const right = pickRandomNonThreat();
  return [left, center, right];
}

function flipTitleShowcaseSlot(slot: number): void {
  const allCards = getCardsForExpansions([CURRENT_EXPANSION_ID]);
  const current = ui.titleShowcase[slot];
  if (slot === 1) {
    // Center slot is always a threat piece
    const candidates = allCards.filter((c) => c.threat && c.id !== current);
    if (candidates.length > 0) {
      ui.titleShowcase[1] = candidates[Math.floor(Math.random() * candidates.length)].id;
    }
  } else {
    const otherSideSlot = slot === 0 ? 2 : 0;
    const excluded = new Set([current, ui.titleShowcase[otherSideSlot]]);
    const candidates = allCards.filter((c) => !c.threat && !excluded.has(c.id));
    if (candidates.length > 0) {
      ui.titleShowcase[slot] = candidates[Math.floor(Math.random() * candidates.length)].id;
    }
  }
  ui.titleFlippedSlot = slot;
  sfx.playWoodClack(slot === 1 ? 380 : 560, 0.16);
  render();
  scheduleAnimTimer(() => {
    if (ui.titleFlippedSlot === slot) {
      ui.titleFlippedSlot = null;
    }
  }, 360);
}

function persistSettings(): void {
  savePersistedSettings({
    muted: sfx.muted,
    animSpeed: ui.animSpeed,
    activeExpansions: normalizeExpansionIds(ui.activeExpansions),
    draftFirstPref: ui.draftFirstPref,
    onlineMatchFormat: ui.onlineMatchFormat,
    lottery: ui.lottery,
    killsToWin: ui.killsToWin,
    storyFirstClear: ui.storyFirstClear,
    storyClearedEpisodes: [...ui.storyClearedEpisodes],
    battleSoftGuardSeen: ui.battleSoftGuardSeen,
    arcadeBest: { ...ui.arcadeBest },
    tutorialDojoCleared: [...ui.tutorialDojoCleared],
    challengeCleared: [...ui.challengeCleared],
  });
}

function shouldShowStoryOnboarding(): boolean {
  return STORY_ENABLED && !ui.storyFirstClear;
}

function getActiveStoryEpisode(): StoryEpisode | null {
  if (ui.activeStoryEpisodeId === null) return null;
  return getStoryEpisode(ui.activeStoryEpisodeId) ?? null;
}

function markEpisodeCleared(epId: number): void {
  if (!ui.storyClearedEpisodes.includes(epId)) {
    ui.storyClearedEpisodes = [...ui.storyClearedEpisodes, epId].sort((a, b) => a - b);
  }
  ui.storyFirstClear = ui.storyClearedEpisodes.includes(1);
  persistSettings();
}

const ui: UiState = {
  screen: 'title',
  titleShowcase: pickTitleShowcaseCards(),
  titleFlippedSlot: null,
  dexTab: 'cards',
  dexFilter: 'all',
  dexExpansion: 'all',
  dexMoveFilter: 'all',
  dexSearch: '',
  dexSortKey: 'expansion',
  dexSortDir: 'asc',
  dexSelectedCardId: 'maap',
  hoverCardId: null,
  hoverUnitUid: null,
  hoverOwnerSide: null,
  tutorialDojoCleared: [...initialSettings.tutorialDojoCleared],
  activeTutorialLessonId: null,
  tutorialLessonCompleted: false,
  tutorialLessonHintShown: false,
  challengeCleared: [...initialSettings.challengeCleared],
  challengePackTab: 'exp01',
  challengeDiffFilter: 'all',
  challengeMixFilter: 'all',
  challengeStatusFilter: 'all',
  challengeRuntime: null,
  settingsTab: 'general',
  storyFirstClear: initialSettings.storyFirstClear,
  storyClearedEpisodes: [...initialSettings.storyClearedEpisodes],
  battleSoftGuardSeen: initialSettings.battleSoftGuardSeen,
  activeStoryEpisodeId: null,
  storyArcTab: 'exp01',
  storyAdvPhase: 'intro',
  storyAdvIndex: 0,
  tutorialLines: [],
  tutorialLineIndex: 0,
  tutorialActionHint: null,
  ep2ErosionWarningShown: false,
  ep2ErosionWarningVisible: false,
  game: createInitialState({
    mode: 'cpu',
    expansionIds: initialSettings.activeExpansions,
    lottery: initialSettings.lottery,
    killsToWin: initialSettings.killsToWin,
  }),
  draftFocusId: null,
  placeSlots: [null, null, null],
  placeSelectedCardId: null,
  selectedUnitUid: null,
  deployMode: false,
  inspectedUnitUid: null,
  inspectedCardId: null,
  inspectedReserveSide: null,
  actionSubMode: 'move',
  nekoRushDest: null,
  modal: null,
  modalCardId: null,
  modalUnitUid: null,
  animEvents: [],
  destroyedGhosts: [],
  cpuTimer: null,
  cpuAnimPending: false,
  animSpeed: initialSettings.animSpeed,
  resultOverlayReady: false,
  resultOverlayDismissed: false,
  activeExpansions: [...initialSettings.activeExpansions],
  draftFirstPref: initialSettings.draftFirstPref,
  onlineMatchFormat: initialSettings.onlineMatchFormat,
  expansionMinWarn: false,
  lottery: initialSettings.lottery,
  killsToWin: initialSettings.killsToWin,
  online: createEmptyOnlineState(),
  arcadeBest: { ...initialSettings.arcadeBest },
  arcadeRun: null,
  arcadeActiveMatchStage: null,
  arcadeMatchRecorded: false,
  arcadeBestCommittedRunId: null,
  arcadeShareStatus: null,
  arcadeShareBusy: false,
};

let peerClient: PeerRoomClient | null = null;
let minWarnTimer: number | null = null;
let copyToastTimer: number | null = null;

function isOnlineMode(): boolean {
  return ui.online.active && ui.game.mode === 'online';
}

function isArcadeMode(): boolean {
  return (
    ui.arcadeRun !== null &&
    ui.arcadeActiveMatchStage !== null &&
    !isOnlineMode() &&
    ui.activeStoryEpisodeId === null &&
    ui.challengeRuntime === null &&
    ui.activeTutorialLessonId === null
  );
}

function isChallengeMode(): boolean {
  return ui.challengeRuntime !== null && !isOnlineMode();
}

function isTutorialDojoMode(): boolean {
  return ui.activeTutorialLessonId !== null && !isOnlineMode();
}

function getActiveTutorialLesson(): TutorialLesson | null {
  return ui.activeTutorialLessonId ? (getTutorialLesson(ui.activeTutorialLessonId) ?? null) : null;
}

function markTutorialLessonCleared(lessonId: string): void {
  if (!ui.tutorialDojoCleared.includes(lessonId)) {
    ui.tutorialDojoCleared = [...ui.tutorialDojoCleared, lessonId];
    persistSettings();
  }
}

function markChallengeCleared(puzzleId: string): void {
  if (!ui.challengeCleared.includes(puzzleId)) {
    ui.challengeCleared = [...ui.challengeCleared, puzzleId];
    persistSettings();
  }
}

function startChallengePuzzle(puzzleId: string): void {
  const puzzle = getChallengePuzzle(puzzleId);
  if (!puzzle) return;
  cleanupOnlineSession(true);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  const initSt = buildChallengeState(puzzle);
  ui.activeStoryEpisodeId = null;
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.activeTutorialLessonId = null;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;

  ui.challengePackTab = puzzle.packId;
  ui.challengeRuntime = {
    puzzle,
    initialState: initSt,
    history: [],
    playerMovesUsed: 0,
    hintsRevealed: 0,
    hintActionLabel: null,
    status: 'playing',
    failReason: null,
  };
  ui.screen = 'game';
  ui.game = initSt;
  ui.draftFocusId = null;
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  const firstOwn = aliveUnits(initSt, 'A')[0];
  ui.inspectedUnitUid = firstOwn?.uid ?? null;
  ui.inspectedCardId = firstOwn?.cardId ?? null;
  ui.inspectedReserveSide = null;
  ui.hoverCardId = null;
  ui.hoverUnitUid = null;
  ui.hoverOwnerSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  render();
}

function undoChallengeMove(): void {
  const rt = ui.challengeRuntime;
  if (!rt || rt.history.length === 0) return;
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  const prev = rt.history.pop()!;
  rt.playerMovesUsed = Math.max(0, rt.playerMovesUsed - 1);
  rt.status = 'playing';
  rt.failReason = null;
  rt.hintActionLabel = null;
  if (rt.hintsRevealed === 2) rt.hintsRevealed = 1;
  ui.game = prev;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  sfx.playWoodClack(480, 0.14);
  render();
}

function resetChallengePuzzle(): void {
  const rt = ui.challengeRuntime;
  if (!rt) return;
  sfx.playWoodClack(460, 0.16);
  startChallengePuzzle(rt.puzzle.id);
}

function revealChallengeHint(): void {
  const rt = ui.challengeRuntime;
  if (!rt || rt.status !== 'playing') return;
  if (rt.hintsRevealed === 0) {
    rt.hintsRevealed = 1;
    sfx.playWoodClack(600, 0.14);
    render();
    return;
  }
  const rem = Math.max(1, rt.puzzle.maxPlayerMoves - rt.playerMovesUsed);
  const res = findWinningActions(ui.game, rem, 25000);
  rt.hintsRevealed = 2;
  rt.hintActionLabel =
    res.winning.length > 0
      ? res.winning[0].label
      : 'この局面からは残り手数で詰みません。「1手戻す」または「やり直し」をお試しください。';
  sfx.playWoodClack(660, 0.15);
  render();
}

function startTutorialLesson(lessonId: string): void {
  const lesson = getTutorialLesson(lessonId);
  if (!lesson) return;
  cleanupOnlineSession(true);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  const initSt = lesson.buildState();
  ui.activeStoryEpisodeId = null;
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.challengeRuntime = null;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;

  ui.activeTutorialLessonId = lesson.id;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.screen = 'game';
  ui.game = initSt;
  ui.draftFocusId = initSt.phase === 'draft' ? (initSt.pool[0] ?? initSt.initialPool[0] ?? null) : null;
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = initSt.phase === 'place' ? (initSt.picks.A[0] ?? null) : null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  const firstOwn = aliveUnits(initSt, 'A')[0];
  ui.inspectedUnitUid = firstOwn?.uid ?? null;
  ui.inspectedCardId =
    firstOwn?.cardId ?? ui.draftFocusId ?? ui.placeSelectedCardId ?? initSt.picks.A[0] ?? null;
  ui.inspectedReserveSide = null;
  ui.hoverCardId = null;
  ui.hoverUnitUid = null;
  ui.hoverOwnerSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  render();
}

function skipTutorialLesson(): void {
  const lesson = getActiveTutorialLesson();
  if (!lesson) return;
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  markTutorialLessonCleared(lesson.id);
  const next = TUTORIAL_LESSONS.find((l) => l.order === lesson.order + 1);
  if (next) {
    startTutorialLesson(next.id);
  } else {
    ui.activeTutorialLessonId = null;
    ui.tutorialLessonCompleted = false;
    navigateTo('tutorial-dojo');
  }
}

function commitArcadeBestIfNeeded(run: ArcadeRunState): void {
  if (ui.arcadeBestCommittedRunId === run.runId) return;
  ui.arcadeBestCommittedRunId = run.runId;
  ui.arcadeBest = updateArcadeBestRecord(ui.arcadeBest, run);
  persistSettings();
}

function openArcadeLobby(forceNew = false, seedOverride?: number): void {
  cleanupOnlineSession(true);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  ui.activeStoryEpisodeId = null;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.arcadeShareStatus = null;
  ui.arcadeShareBusy = false;

  if (forceNew || !ui.arcadeRun || ui.arcadeRun.status === 'ended') {
    ui.arcadeRun = createArcadeRun(ui.arcadeBest.bestStreak, seedOverride);
    ui.arcadeBestCommittedRunId = null;
  } else {
    ui.arcadeRun = {
      ...ui.arcadeRun,
      status: 'prematch',
    };
  }
  ui.screen = 'arcade-lobby';
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  render();
}

function startArcadeStageMatch(): void {
  if (!ui.arcadeRun || ui.arcadeRun.status === 'ended') {
    openArcadeLobby(true);
    return;
  }
  cleanupOnlineSession(true);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  const cfg = ui.arcadeRun.stageConfig;
  ui.arcadeRun = {
    ...ui.arcadeRun,
    status: 'playing',
  };
  ui.arcadeActiveMatchStage = cfg;
  ui.arcadeMatchRecorded = false;
  ui.activeStoryEpisodeId = null;
  ui.challengeRuntime = null;
  ui.activeTutorialLessonId = null;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;

  ui.screen = 'game';
  ui.game = createInitialState({
    mode: 'cpu',
    expansionIds: cfg.expansionIds,
    lottery: cfg.lottery,
    killsToWin: cfg.killsToWin,
    seed: cfg.matchSeed,
  });
  ui.draftFocusId = ui.game.initialPool[0] ?? null;
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  ui.inspectedUnitUid = null;
  ui.inspectedCardId = null;
  ui.inspectedReserveSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  sfx.playWoodClack(460, 0.2);
  render();
  scheduleCpuIfNeeded(0);
}

function finishArcadeToResult(retire = false): void {
  if (!ui.arcadeRun) {
    navigateTo('title');
    return;
  }
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  if (retire && ui.arcadeRun.status !== 'ended') {
    ui.arcadeRun = {
      ...ui.arcadeRun,
      status: 'ended',
      endReason: 'retire',
      isNewBest: ui.arcadeRun.streak > ui.arcadeRun.prevBestStreak,
    };
  }
  commitArcadeBestIfNeeded(ui.arcadeRun);
  ui.arcadeActiveMatchStage = null;
  ui.arcadeShareStatus = null;
  ui.arcadeShareBusy = false;
  ui.screen = 'arcade-result';
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  render();
}

async function triggerArcadeImageSave(preferDownload = false): Promise<void> {
  if (!ui.arcadeRun || ui.arcadeShareBusy) return;
  ui.arcadeShareBusy = true;
  ui.arcadeShareStatus = '番付画像を生成中…';
  render();
  try {
    const res = await shareOrDownloadArcadeRecord(
      ui.arcadeRun,
      ui.arcadeBest,
      preferDownload,
    );
    if (res.cancelled) {
      ui.arcadeShareStatus = '共有をキャンセルしました（再度保存・共有できます）';
    } else if (res.method === 'share') {
      ui.arcadeShareStatus = `共有シートを開きました（${res.filename}）`;
    } else {
      ui.arcadeShareStatus = `PNG画像を保存しました（${res.filename}）`;
    }
    sfx.playWoodClack(620, 0.16);
  } catch {
    ui.arcadeShareStatus = '画像生成に失敗しました。もう一度お試しください。';
  } finally {
    ui.arcadeShareBusy = false;
    render();
  }
}

function localSide(): Side {
  if (ui.online.active) return ui.online.localSide;
  if (ui.game.mode === 'hotseat') {
    if (ui.game.phase === 'draft') return ui.game.pickTurn;
    if (ui.game.phase === 'place') return ui.game.placeTurn ?? 'A';
    if (ui.game.phase === 'battle') return ui.game.turnSide;
  }
  return 'A';
}

function remoteSide(): Side {
  return otherSide(localSide());
}

function visualSideClass(side: Side): 'side-A' | 'side-B' {
  return side === localSide() ? 'side-A' : 'side-B';
}

function opponentShortLabel(): string {
  if (ui.online.active) {
    return ui.online.role === 'host' ? 'ゲスト' : 'ホスト';
  }
  if (ui.game.mode === 'hotseat') {
    return localSide() === 'A' ? '2P' : '1P';
  }
  if (isChallengeMode()) return '詰将棋';
  if (isTutorialDojoMode()) return '稽古相手';
  if (isArcadeMode() && ui.arcadeActiveMatchStage) {
    return `${ui.arcadeActiveMatchStage.stage}人目・${ui.arcadeActiveMatchStage.persona.name}`;
  }
  const storyEp = getActiveStoryEpisode();
  return storyEp ? storyEp.opponentShort : 'CPU';
}

function opponentFullLabel(): string {
  if (ui.online.active) {
    return ui.online.role === 'host' ? 'フレンド（ゲスト）' : 'フレンド（ホスト）';
  }
  if (ui.game.mode === 'hotseat') {
    return localSide() === 'A' ? '2P（後手側）' : '1P（先手側）';
  }
  if (isChallengeMode()) return '詰将棋（防衛CPU）';
  if (isTutorialDojoMode()) return '道場稽古相手';
  if (isArcadeMode() && ui.arcadeActiveMatchStage) {
    return `${ui.arcadeActiveMatchStage.stage}人目：${ui.arcadeActiveMatchStage.persona.name}（${ui.arcadeActiveMatchStage.tier.rankName}）`;
  }
  const storyEp = getActiveStoryEpisode();
  return storyEp ? storyEp.opponentName : 'CPU';
}

function getOnlineVersionInfo(): { version: string; protocolVersion: number } {
  const ov = (
    window as unknown as {
      __TURN_TA_ONLINE_VERSION_OVERRIDE__?: { version?: string; protocolVersion?: number };
    }
  ).__TURN_TA_ONLINE_VERSION_OVERRIDE__;
  return {
    version: typeof ov?.version === 'string' && ov.version.length > 0 ? ov.version : APP_VERSION,
    protocolVersion:
      typeof ov?.protocolVersion === 'number' && Number.isFinite(ov.protocolVersion)
        ? ov.protocolVersion
        : ONLINE_PROTOCOL_VERSION,
  };
}

function getImplementedExpansionEntries(): Array<{
  id: string;
  badge: string;
  shortName: string;
  title: string;
  cardCount: number;
}> {
  const list: Array<{
    id: string;
    badge: string;
    shortName: string;
    title: string;
    cardCount: number;
  }> = [];
  const seen = new Set<string>();
  for (const slot of EXPANSION_SLOTS) {
    if (!slot.implemented) continue;
    seen.add(slot.id);
    list.push({
      id: slot.id,
      badge: slot.badge,
      shortName: slot.shortName,
      title: slot.title,
      cardCount: slot.cardCount,
    });
  }
  let extraIdx = list.length + 1;
  for (const exp of getAllExpansions()) {
    if (seen.has(exp.id)) continue;
    seen.add(exp.id);
    list.push({
      id: exp.id,
      badge: `第${extraIdx}弾`,
      shortName: exp.name,
      title: exp.name,
      cardCount: exp.cards.length,
    });
    extraIdx++;
  }
  return list;
}

function draftFirstPrefLabel(pref: DraftFirstPref): string {
  if (pref === 'host') return 'ホスト先手（バトル後攻）';
  if (pref === 'guest') return 'ゲスト先手（バトル後攻）';
  return 'ランダム（自動抽選）';
}

function getCurrentOnlineConfig(): OnlineMatchConfig {
  return normalizeOnlineMatchConfig({
    expansionIds: ui.activeExpansions,
    lottery: ui.lottery,
    killsToWin: ui.killsToWin,
    draftFirstPref: ui.draftFirstPref,
    matchFormat: ui.onlineMatchFormat,
  });
}

function onHostOnlineConfigChanged(): void {
  if (ui.online.active && ui.online.role === 'host' && ui.screen === 'online-lobby') {
    ui.online.configRevision += 1;
    ui.online.guestAgreed = false;
    ui.online.syncedConfig = getCurrentOnlineConfig();
    if (ui.online.connected && !ui.online.versionMismatchError) {
      sendOnlineRoomConfig();
    }
  }
}

function toggleExpansionId(expId: string): void {
  const entry = getImplementedExpansionEntries().find((s) => s.id === expId);
  if (!entry) return;
  const current = normalizeExpansionIds(ui.activeExpansions);
  if (current.includes(expId)) {
    if (current.length <= 1) {
      // At least 1 expansion must remain ON
      ui.expansionMinWarn = true;
      if (minWarnTimer !== null) window.clearTimeout(minWarnTimer);
      minWarnTimer = window.setTimeout(() => {
        minWarnTimer = null;
        ui.expansionMinWarn = false;
        render();
      }, 1800);
      sfx.playWoodClack(320, 0.14);
      render();
      return;
    }
    ui.activeExpansions = normalizeExpansionIds(current.filter((id) => id !== expId));
  } else {
    ui.activeExpansions = normalizeExpansionIds([...current, expId]);
  }
  ui.expansionMinWarn = false;
  persistSettings();
  sfx.playWoodClack(560, 0.14);
  onHostOnlineConfigChanged();
  render();
}

function cleanupOnlineSession(sendLeave = true): void {
  if (peerClient) {
    if (sendLeave) peerClient.leaveAndDestroy();
    else peerClient.destroy();
    peerClient = null;
  }
  if (copyToastTimer !== null) {
    window.clearTimeout(copyToastTimer);
    copyToastTimer = null;
  }
  ui.online = createEmptyOnlineState();
}

function sendOnlineRoomConfig(): void {
  if (!peerClient || ui.online.role !== 'host') return;
  const config = getCurrentOnlineConfig();
  const ver = getOnlineVersionInfo();
  ui.online.syncedConfig = config;
  peerClient.send({
    type: 'ROOM_CONFIG',
    version: ver.version,
    protocolVersion: ver.protocolVersion,
    configRevision: ui.online.configRevision,
    config,
  });
}

function sendOnlineStateSync(client: PeerRoomClient | null): void {
  if (!client || ui.online.role !== 'host' || !ui.online.matchId) return;
  if (ui.game.phase === 'end' && ui.game.winner && ui.online.series) {
    ui.online.series = recordSeriesGameResult(ui.online.series, ui.game.winner);
  }
  const ver = getOnlineVersionInfo();
  client.send({
    type: 'STATE_SYNC',
    version: ver.version,
    protocolVersion: ver.protocolVersion,
    matchId: ui.online.matchId,
    seq: ui.online.actionSeq,
    state: ui.game,
    config: ui.online.syncedConfig ?? getCurrentOnlineConfig(),
    series: cloneOnlineSeries(ui.online.series),
  });
}

function abortGuestDueToVersionMismatch(reason: string, notifyHost = false): void {
  const ver = getOnlineVersionInfo();
  if (notifyHost && peerClient && peerClient.isConnected()) {
    peerClient.send({
      type: 'VERSION_MISMATCH',
      hostVersion: 'unknown',
      hostProtocolVersion: 0,
      guestVersion: ver.version,
      guestProtocolVersion: ver.protocolVersion,
      message: reason,
    });
  }
  if (peerClient) {
    peerClient.destroy();
    peerClient = null;
  }
  ui.online.connected = false;
  ui.online.guestAgreed = false;
  ui.online.versionMismatchError = reason;
  ui.online.errorMessage = reason;
  if (ui.screen === 'game') {
    ui.online.peerDisconnected = true;
    ui.online.disconnectMessage = reason;
  } else {
    ui.online.lobbyView = 'error';
  }
  render();
}

function beginOnlineMatchFromInit(msg: Extract<OnlineMessage, { type: 'MATCH_INIT' }>): void {
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  ui.activeStoryEpisodeId = null;
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.challengeRuntime = null;
  ui.activeTutorialLessonId = null;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;

  const normConfig = normalizeOnlineMatchConfig(msg.config);
  ui.online.matchId = msg.matchId;
  ui.online.actionSeq = 0;
  ui.online.syncedConfig = normConfig;
  ui.online.series = cloneOnlineSeries(msg.series);
  ui.online.peerDisconnected = false;
  ui.online.opponentLeft = false;
  ui.online.disconnectMessage = null;
  ui.online.versionMismatchError = null;
  ui.online.nextGameReadyByPeer = false;
  ui.online.nextGameWaiting = false;
  ui.online.rematchRequestedByPeer = false;
  ui.online.rematchWaiting = false;

  ui.screen = 'game';
  const derived = createInitialState({
    mode: 'online',
    expansionIds: normConfig.expansionIds,
    lottery: normConfig.lottery,
    killsToWin: normConfig.killsToWin,
    seed: msg.seed,
    battleFirst: msg.battleFirst,
  });
  const poolMatches =
    derived.initialPool.length === msg.initialPool.length &&
    derived.initialPool.every((id, i) => id === msg.initialPool[i]);
  ui.game = poolMatches
    ? derived
    : createInitialState({
        mode: 'online',
        expansionIds: normConfig.expansionIds,
        lottery: normConfig.lottery,
        killsToWin: normConfig.killsToWin,
        seed: msg.seed,
        battleFirst: msg.battleFirst,
        fixedPool: msg.initialPool,
      });
  ui.draftFocusId = ui.game.initialPool[0] ?? null;
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  ui.inspectedUnitUid = null;
  ui.inspectedCardId = null;
  ui.inspectedReserveSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  sfx.playWoodClack(460, 0.2);
  render();
}

function hostStartOnlineMatch(opts?: { isRematch?: boolean }): void {
  if (
    !peerClient ||
    !ui.online.active ||
    ui.online.role !== 'host' ||
    !ui.online.connected ||
    ui.online.versionMismatchError
  ) {
    return;
  }
  if (!opts?.isRematch && !ui.online.guestAgreed) {
    return;
  }
  const config = opts?.isRematch
    ? normalizeOnlineMatchConfig(ui.online.syncedConfig ?? getCurrentOnlineConfig())
    : getCurrentOnlineConfig();
  const seed = makeSeed();
  const game1DraftFirst = resolveGame1DraftFirst(config.draftFirstPref, seed);
  const series = createOnlineSeries({
    seriesId: generateMatchId(),
    matchFormat: config.matchFormat,
    game1DraftFirst,
  });
  const battleFirst = getBattleFirstForGame(series.game1DraftFirst, series.gameNumber);
  const initial = createInitialState({
    mode: 'online',
    expansionIds: config.expansionIds,
    lottery: config.lottery,
    killsToWin: config.killsToWin,
    seed,
    battleFirst,
  });
  const ver = getOnlineVersionInfo();
  const initMsg: Extract<OnlineMessage, { type: 'MATCH_INIT' }> = {
    type: 'MATCH_INIT',
    version: ver.version,
    protocolVersion: ver.protocolVersion,
    matchId: generateMatchId(),
    config,
    series,
    seed,
    battleFirst: initial.battleFirst,
    initialPool: [...initial.initialPool],
  };
  peerClient.send(initMsg);
  beginOnlineMatchFromInit(initMsg);
}

function hostStartNextSeriesGame(): void {
  if (
    !peerClient ||
    !ui.online.active ||
    ui.online.role !== 'host' ||
    !ui.online.connected ||
    ui.online.versionMismatchError ||
    ui.game.phase !== 'end' ||
    !ui.online.series
  ) {
    return;
  }
  const recorded = ui.game.winner
    ? recordSeriesGameResult(ui.online.series, ui.game.winner)
    : ui.online.series;
  ui.online.series = recorded;
  if (recorded.seriesWinner !== null) {
    return;
  }
  const nextSeries = advanceSeriesToNextGame(recorded);
  const config = normalizeOnlineMatchConfig(ui.online.syncedConfig ?? getCurrentOnlineConfig());
  const seed = makeSeed();
  const battleFirst = getBattleFirstForGame(nextSeries.game1DraftFirst, nextSeries.gameNumber);
  const initial = createInitialState({
    mode: 'online',
    expansionIds: config.expansionIds,
    lottery: config.lottery,
    killsToWin: config.killsToWin,
    seed,
    battleFirst,
  });
  const ver = getOnlineVersionInfo();
  const initMsg: Extract<OnlineMessage, { type: 'MATCH_INIT' }> = {
    type: 'MATCH_INIT',
    version: ver.version,
    protocolVersion: ver.protocolVersion,
    matchId: generateMatchId(),
    config,
    series: nextSeries,
    seed,
    battleFirst: initial.battleFirst,
    initialPool: [...initial.initialPool],
  };
  peerClient.send(initMsg);
  beginOnlineMatchFromInit(initMsg);
}

function handleOnlineMessage(msg: OnlineMessage): void {
  if (!ui.online.active) return;

  if (msg.type === 'LEAVE') {
    ui.online.connected = false;
    ui.online.guestAgreed = false;
    ui.online.peerDisconnected = true;
    ui.online.opponentLeft = true;
    ui.online.disconnectMessage = '相手がルームから退出しました（対戦終了）。';
    if (ui.screen === 'online-lobby') {
      if (ui.online.role === 'host') {
        ui.online.lobbyView = 'host-waiting';
      } else {
        ui.online.lobbyView = 'error';
        ui.online.errorMessage = 'ホストがルームを閉じました。';
      }
    }
    render();
    return;
  }

  if (msg.type === 'VERSION_MISMATCH') {
    const errMsg =
      msg.message ||
      'バージョン不整合のため対戦を開始できません。双方ともページを再読み込みして最新版にしてください。';
    if (ui.online.role === 'guest') {
      abortGuestDueToVersionMismatch(errMsg, false);
    } else {
      ui.online.connected = false;
      ui.online.guestAgreed = false;
      ui.online.versionMismatchError = errMsg;
      render();
    }
    return;
  }

  if (msg.type === 'HELLO') {
    if (ui.online.role === 'host') {
      const ver = getOnlineVersionInfo();
      const compat = validateOnlineCompatibility({
        localVersion: ver.version,
        localProtocolVersion: ver.protocolVersion,
        remoteVersion: msg.version,
        remoteProtocolVersion: msg.protocolVersion,
        localRole: 'host',
      });
      if (!compat.ok) {
        const errMsg = compat.reason || 'バージョン不整合のため対戦を開始できません。';
        const activeClient = peerClient;
        activeClient?.send({
          type: 'VERSION_MISMATCH',
          hostVersion: ver.version,
          hostProtocolVersion: ver.protocolVersion,
          guestVersion: msg.version ?? '',
          guestProtocolVersion: msg.protocolVersion ?? null,
          message: errMsg,
        });
        window.setTimeout(() => {
          if (peerClient === activeClient) {
            activeClient?.closeActiveConnection();
          }
        }, 180);
        ui.online.connected = false;
        ui.online.guestAgreed = false;
        ui.online.versionMismatchError = errMsg;
        render();
        return;
      }

      ui.online.versionMismatchError = null;
      ui.online.connected = true;
      ui.online.peerDisconnected = false;
      ui.online.opponentLeft = false;
      ui.online.disconnectMessage = null;
      sfx.playWoodClack(620, 0.16);

      // If a match (or ongoing BO3 series) is in progress, sync full state including BO3 series
      if (
        ui.screen === 'game' &&
        ui.game.mode === 'online' &&
        ui.online.matchId &&
        (msg.reconnectMatchId === ui.online.matchId ||
          ui.game.phase !== 'end' ||
          (ui.online.series !== null && ui.online.series.seriesWinner === null))
      ) {
        sendOnlineStateSync(peerClient);
      } else {
        ui.online.guestAgreed = false;
        sendOnlineRoomConfig();
      }
      render();
    }
    return;
  }

  if (msg.type === 'ROOM_CONFIG') {
    if (ui.online.role === 'guest') {
      const ver = getOnlineVersionInfo();
      const compat = validateOnlineCompatibility({
        localVersion: ver.version,
        localProtocolVersion: ver.protocolVersion,
        remoteVersion: msg.version,
        remoteProtocolVersion: msg.protocolVersion,
        remoteExpansionIds: msg.config?.expansionIds,
        localRole: 'guest',
      });
      if (!compat.ok) {
        abortGuestDueToVersionMismatch(
          compat.reason || 'バージョン不整合のため対戦を開始できません。',
          true,
        );
        return;
      }

      const prevRevision = ui.online.configRevision;
      const hadPrevConfig = ui.online.syncedConfig !== null;
      if (hadPrevConfig && msg.configRevision !== prevRevision) {
        if (ui.online.guestAgreed) {
          ui.online.configChangedNotice = true;
        }
        ui.online.guestAgreed = false;
      }
      ui.online.configRevision = msg.configRevision;
      ui.online.syncedConfig = normalizeOnlineMatchConfig(msg.config);
      ui.online.versionMismatchError = null;
      ui.online.connected = true;
      ui.online.peerDisconnected = false;
      ui.online.opponentLeft = false;
      if (ui.screen === 'online-lobby') {
        ui.online.lobbyView = 'guest-waiting';
      }
      render();
    }
    return;
  }

  if (msg.type === 'GUEST_READY') {
    if (ui.online.role === 'host' && ui.screen === 'online-lobby' && ui.online.connected) {
      if (msg.configRevision === ui.online.configRevision) {
        ui.online.guestAgreed = Boolean(msg.ready);
        if (ui.online.guestAgreed) sfx.playWoodClack(640, 0.14);
        render();
      }
    }
    return;
  }

  if (msg.type === 'MATCH_INIT') {
    if (ui.online.role === 'guest') {
      const ver = getOnlineVersionInfo();
      const compat = validateOnlineCompatibility({
        localVersion: ver.version,
        localProtocolVersion: ver.protocolVersion,
        remoteVersion: msg.version,
        remoteProtocolVersion: msg.protocolVersion,
        remoteExpansionIds: msg.config?.expansionIds,
        localRole: 'guest',
      });
      if (!compat.ok) {
        abortGuestDueToVersionMismatch(
          compat.reason || 'バージョン不整合のため対戦を開始できません。',
          true,
        );
        return;
      }
      beginOnlineMatchFromInit(msg);
    }
    return;
  }

  if (msg.type === 'STATE_SYNC') {
    if (ui.online.role === 'guest') {
      const ver = getOnlineVersionInfo();
      const compat = validateOnlineCompatibility({
        localVersion: ver.version,
        localProtocolVersion: ver.protocolVersion,
        remoteVersion: msg.version,
        remoteProtocolVersion: msg.protocolVersion,
        remoteExpansionIds: msg.config?.expansionIds,
        localRole: 'guest',
      });
      if (!compat.ok) {
        abortGuestDueToVersionMismatch(
          compat.reason || 'バージョン不整合のため途中復帰できません。',
          true,
        );
        return;
      }
      clearCpuTimer();
      clearResultOverlayTimer();
      clearTransientAnimations();
      ui.online.matchId = msg.matchId;
      ui.online.actionSeq = msg.seq;
      ui.online.syncedConfig = normalizeOnlineMatchConfig(msg.config);
      ui.online.series = cloneOnlineSeries(msg.series);
      ui.online.connected = true;
      ui.online.peerDisconnected = false;
      ui.online.opponentLeft = false;
      ui.online.disconnectMessage = null;
      ui.online.versionMismatchError = null;
      ui.online.nextGameWaiting = false;
      ui.online.rematchWaiting = false;
      ui.screen = 'game';
      ui.game = {
        ...msg.state,
        lastEvents: [],
      };
      if (ui.game.phase === 'end' && ui.game.winner && ui.online.series) {
        ui.online.series = recordSeriesGameResult(ui.online.series, ui.game.winner);
      }
      const me = localSide();
      ui.draftFocusId = ui.game.pool[0] ?? ui.game.initialPool[0] ?? null;
      ui.placeSlots = [null, null, null];
      ui.placeSelectedCardId = ui.game.phase === 'place' ? (ui.game.picks[me][0] ?? null) : null;
      const firstOwn = aliveUnits(ui.game, me)[0];
      ui.inspectedUnitUid = firstOwn?.uid ?? null;
      ui.inspectedCardId =
        firstOwn?.cardId ??
        (ui.game.phase === 'place' ? ui.placeSelectedCardId : ui.draftFocusId);
      ui.inspectedReserveSide = null;
      ui.selectedUnitUid = null;
      ui.deployMode = false;
      ui.nekoRushDest = null;
      ui.destroyedGhosts = [];
      ui.resultOverlayReady = ui.game.phase === 'end' && !!ui.game.winner;
      ui.resultOverlayDismissed = false;
      render();
    }
    return;
  }

  if (msg.type === 'ACTION') {
    if (ui.screen !== 'game' || ui.game.mode !== 'online') return;
    if (ui.online.matchId && msg.matchId !== ui.online.matchId) return;
    if (msg.seq <= ui.online.actionSeq) return;
    ui.online.actionSeq = msg.seq;
    dispatch(msg.action, { fromRemote: true });
    return;
  }

  if (msg.type === 'NEXT_GAME_READY') {
    if (ui.online.role === 'host' && ui.game.phase === 'end') {
      ui.online.nextGameReadyByPeer = true;
      render();
    }
    return;
  }

  if (msg.type === 'REMATCH_REQUEST') {
    if (ui.online.role === 'host' && ui.game.phase === 'end') {
      ui.online.rematchRequestedByPeer = true;
      render();
    }
    return;
  }
}

async function openOnlineHostLobby(): Promise<void> {
  cleanupOnlineSession(false);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  const code = generateRoomCode(6);
  ui.screen = 'online-lobby';
  ui.modal = null;
  ui.online = {
    ...createEmptyOnlineState(),
    active: true,
    role: 'host',
    localSide: 'A',
    lobbyView: 'host-creating',
    roomCode: code,
    syncedConfig: getCurrentOnlineConfig(),
  };
  render();

  const client = new PeerRoomClient('host', code, {
    onRoomReady: (readyCode) => {
      if (peerClient !== client) return;
      ui.online.roomCode = readyCode;
      ui.online.lobbyView = 'host-waiting';
      render();
    },
    onPeerConnected: () => {
      if (peerClient !== client) return;
      // Wait for guest's HELLO so version compatibility is validated before syncing config or state.
      render();
    },
    onMessage: (msg) => {
      if (peerClient !== client) return;
      handleOnlineMessage(msg);
    },
    onPeerDisconnected: (reason) => {
      if (peerClient !== client) return;
      ui.online.connected = false;
      ui.online.guestAgreed = false;
      ui.online.peerDisconnected = true;
      if (!ui.online.opponentLeft) {
        ui.online.disconnectMessage = reason;
      }
      render();
    },
    onError: (message) => {
      if (peerClient !== client) return;
      if (ui.screen === 'online-lobby' && ui.online.lobbyView === 'host-creating') {
        ui.online.lobbyView = 'error';
        ui.online.errorMessage = message;
      } else if (ui.screen === 'game') {
        ui.online.peerDisconnected = true;
        ui.online.disconnectMessage = message;
      } else {
        ui.online.errorMessage = message;
      }
      render();
    },
  });

  peerClient = client;
  try {
    await client.startHost();
  } catch (err) {
    if (peerClient !== client) return;
    client.destroy();
    peerClient = null;
    ui.online.lobbyView = 'error';
    ui.online.errorMessage =
      err instanceof Error ? err.message : 'ルームの作成に失敗しました。';
    render();
  }
}

function openOnlineGuestLobby(): void {
  cleanupOnlineSession(false);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();

  ui.screen = 'online-lobby';
  ui.modal = null;
  ui.online = {
    ...createEmptyOnlineState(),
    active: true,
    role: 'guest',
    localSide: 'B',
    lobbyView: 'guest-join',
    joinInput: '',
  };
  render();
}

async function connectGuestToRoom(rawCode: string, reconnectMatchId?: string | null): Promise<void> {
  const code = normalizeRoomCode(rawCode);
  ui.online.joinInput = code;
  if (code.length < 4) {
    ui.online.errorMessage = '6文字のルームコードを入力してください。';
    render();
    return;
  }

  if (peerClient) {
    peerClient.destroy();
    peerClient = null;
  }

  const isReconnect = Boolean(reconnectMatchId && ui.screen === 'game');
  ui.online.active = true;
  ui.online.role = 'guest';
  ui.online.localSide = 'B';
  ui.online.roomCode = code;
  ui.online.errorMessage = null;
  ui.online.versionMismatchError = null;
  if (!isReconnect) {
    ui.online.lobbyView = 'guest-connecting';
    ui.online.syncedConfig = null;
    ui.online.guestAgreed = false;
    ui.online.configChangedNotice = false;
  } else {
    ui.online.disconnectMessage = 'ホストへ再接続しています…';
  }
  render();

  const client = new PeerRoomClient('guest', code, {
    onPeerConnected: () => {
      if (peerClient !== client) return;
      const ver = getOnlineVersionInfo();
      ui.online.connected = true;
      ui.online.peerDisconnected = false;
      ui.online.opponentLeft = false;
      ui.online.disconnectMessage = null;
      sfx.playWoodClack(620, 0.16);
      client.send({
        type: 'HELLO',
        version: ver.version,
        protocolVersion: ver.protocolVersion,
        reconnectMatchId: reconnectMatchId ?? ui.online.matchId,
      });
      render();
    },
    onMessage: (msg) => {
      if (peerClient !== client) return;
      handleOnlineMessage(msg);
    },
    onPeerDisconnected: (reason) => {
      if (peerClient !== client) return;
      if (ui.online.versionMismatchError) return;
      ui.online.connected = false;
      ui.online.guestAgreed = false;
      ui.online.peerDisconnected = true;
      if (!ui.online.opponentLeft) {
        ui.online.disconnectMessage = reason;
      }
      if (ui.screen === 'online-lobby') {
        ui.online.lobbyView = 'error';
        ui.online.errorMessage = ui.online.disconnectMessage || reason;
      }
      render();
    },
    onError: (message) => {
      if (peerClient !== client) return;
      if (ui.online.versionMismatchError) return;
      if (ui.screen === 'game') {
        ui.online.peerDisconnected = true;
        ui.online.disconnectMessage = message;
      } else {
        ui.online.lobbyView = 'error';
        ui.online.errorMessage = message;
      }
      render();
    },
  });

  peerClient = client;
  try {
    await client.startGuest();
  } catch (err) {
    if (peerClient !== client) return;
    client.destroy();
    peerClient = null;
    const msg = err instanceof Error ? err.message : 'ルームへの参加に失敗しました。';
    if (isReconnect && ui.screen === 'game') {
      ui.online.peerDisconnected = true;
      ui.online.disconnectMessage = msg;
    } else {
      ui.online.lobbyView = 'error';
      ui.online.errorMessage = msg;
    }
    render();
  }
}

window.addEventListener('beforeunload', () => {
  if (peerClient) {
    peerClient.leaveAndDestroy();
    peerClient = null;
  }
});

// Active transient animation handles & timers (cleanly cancellable on skip or next action)
let activeAnimations: Animation[] = [];
let activeTimers: number[] = [];
let resultOverlayTimer: number | null = null;
let cutinSequenceId = 0;

function speedMult(): number {
  return ui.animSpeed === 'fast' ? 0.45 : 1.0;
}

function ms(base: number): number {
  return Math.max(70, Math.round(base * speedMult()));
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function clearCpuTimer(): void {
  if (ui.cpuTimer !== null) {
    window.clearTimeout(ui.cpuTimer);
    ui.cpuTimer = null;
  }
  ui.cpuAnimPending = false;
}

function clearResultOverlayTimer(): void {
  if (resultOverlayTimer !== null) {
    window.clearTimeout(resultOverlayTimer);
    resultOverlayTimer = null;
  }
}

function clearTransientAnimations(): void {
  cutinSequenceId++;
  for (const a of activeAnimations) {
    try {
      a.finish();
    } catch {
      try {
        a.cancel();
      } catch {
        // ignore
      }
    }
  }
  activeAnimations = [];
  for (const t of activeTimers) {
    window.clearTimeout(t);
  }
  activeTimers = [];
  const popLayer = document.getElementById('board-pop-layer');
  if (popLayer) popLayer.innerHTML = '';
  const comboHost = document.getElementById('combo-counter-host');
  if (comboHost) comboHost.innerHTML = '';
  const cutinHost = document.getElementById('cutin-host');
  if (cutinHost) cutinHost.classList.remove('cutin-top');
}

function scheduleAnimTimer(fn: () => void, delayMs: number): number {
  const id = window.setTimeout(() => {
    activeTimers = activeTimers.filter((t) => t !== id);
    fn();
  }, delayMs);
  activeTimers.push(id);
  return id;
}

function skipCurrentPlayback(): void {
  clearTransientAnimations();
  ui.destroyedGhosts = [];

  if (ui.game.phase === 'end' && ui.game.winner && !ui.resultOverlayReady) {
    clearResultOverlayTimer();
    ui.resultOverlayReady = true;
    playMatchEndSound(ui.game.winner);
    render();
    return;
  }

  // If CPU turn timer is waiting, execute immediately
  if (ui.cpuTimer !== null) {
    window.clearTimeout(ui.cpuTimer);
    ui.cpuTimer = null;
    ui.cpuAnimPending = false;
    runPendingCpuStepNow();
    return;
  }

  // Clear cutin / fx / combat-pop overlays visually
  const cutinHost = document.getElementById('cutin-host');
  if (cutinHost) {
    cutinHost.innerHTML = '';
    cutinHost.classList.remove('cutin-top');
  }
  const fxLayer = document.getElementById('board-fx-layer');
  if (fxLayer) fxLayer.innerHTML = '';
  const popLayer = document.getElementById('board-pop-layer');
  if (popLayer) popLayer.innerHTML = '';
}

function navigateTo(screen: Screen, opts?: { reshuffleTitle?: boolean }): void {
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  if (screen !== 'online-lobby' && screen !== 'game') {
    cleanupOnlineSession(true);
  }
  ui.screen = screen;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  if (
    screen === 'title' ||
    screen === 'match-select' ||
    screen === 'story-select' ||
    screen === 'tutorial-dojo' ||
    screen === 'challenge-select'
  ) {
    ui.activeStoryEpisodeId = null;
    ui.challengeRuntime = null;
    ui.activeTutorialLessonId = null;
    ui.tutorialLessonCompleted = false;
    ui.tutorialLessonHintShown = false;
    ui.tutorialLines = [];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = null;
    ui.ep2ErosionWarningShown = false;
    ui.ep2ErosionWarningVisible = false;
  }
  ui.hoverCardId = null;
  ui.hoverUnitUid = null;
  ui.hoverOwnerSide = null;
  if (screen === 'title' && opts?.reshuffleTitle !== false) {
    ui.titleShowcase = pickTitleShowcaseCards();
    ui.titleFlippedSlot = null;
  }
  render();
}

function startStoryEpisode(epId: number, phase: 'intro' | 'epilogue' = 'intro', startIndex = 0): void {
  const ep = getStoryEpisode(epId);
  if (!ep) return;
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  const lines = phase === 'intro' ? ep.intro : ep.epilogue;
  ui.activeStoryEpisodeId = ep.id;
  ui.storyArcTab = ep.arc;
  ui.storyAdvPhase = phase;
  ui.storyAdvIndex = Math.max(0, Math.min(startIndex, lines.length - 1));
  ui.screen = 'story-adv';
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  render();
}

function isEp1TutorialActive(): boolean {
  return ui.screen === 'game' && getActiveStoryEpisode()?.isFixedTutorial === true;
}

function isTutorialReadingDialogue(): boolean {
  return (
    isEp1TutorialActive() &&
    ui.tutorialLines.length > 0 &&
    ui.tutorialLineIndex < ui.tutorialLines.length - 1
  );
}

function getCurrentTutorialLine(): TutorialLine | null {
  if (!isEp1TutorialActive() || ui.tutorialLines.length === 0) return null;
  return ui.tutorialLines[Math.min(ui.tutorialLineIndex, ui.tutorialLines.length - 1)] ?? null;
}

function setTutorialQueue(lines: TutorialLine[], actionHint: string | null): void {
  ui.tutorialLines = [...lines];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = actionHint;
  const firstLine = ui.tutorialLines[0];
  if (firstLine?.focusCardId && ui.game.phase === 'draft') {
    ui.draftFocusId = firstLine.focusCardId;
  }
}

function advanceTutorialDialogue(): boolean {
  if (!isTutorialReadingDialogue()) return false;
  ui.tutorialLineIndex++;
  const line = getCurrentTutorialLine();
  if (line?.focusCardId && ui.game.phase === 'draft') {
    ui.draftFocusId = line.focusCardId;
  }
  if (!isTutorialReadingDialogue() && ui.game.phase === 'place' && ui.game.placeTurn === 'A') {
    const sub = getTutorialPlacementSubstep();
    if (sub?.cardId) {
      ui.placeSelectedCardId = sub.cardId;
      ui.inspectedCardId = sub.cardId;
    }
  }
  ui.animEvents = [];
  sfx.playWoodClack(540, 0.1);
  render();
  return true;
}

function skipEp1Tutorial(): void {
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  markEpisodeCleared(1);
  sfx.playWoodClack(460, 0.16);
  startStoryEpisode(1, 'epilogue', 0);
}

interface TutorialPlacementSubstep {
  stage: 'place-wani' | 'place-celebu' | 'commit';
  cardId: string | null;
  slot: number | null;
  hint: string;
}

function getTutorialPlacementSubstep(): TutorialPlacementSubstep | null {
  if (
    !isEp1TutorialActive() ||
    ui.game.phase !== 'place' ||
    ui.game.placeTurn !== 'A' ||
    isTutorialReadingDialogue()
  ) {
    return null;
  }
  if (ui.placeSlots[0] !== 'wani') {
    return {
      stage: 'place-wani',
      cardId: 'wani',
      slot: 0,
      hint: '左端(A5)に『ワニ（本物）』を配置',
    };
  }
  if (ui.placeSlots[1] !== 'celebu') {
    return {
      stage: 'place-celebu',
      cardId: 'celebu',
      slot: 1,
      hint: '中央(B5)に『ターマー』を配置',
    };
  }
  return {
    stage: 'commit',
    cardId: null,
    slot: null,
    hint: '「配置完了」を押してバトル開始',
  };
}

interface TutorialBattleGuide {
  step: TutorialBattleStep;
  action: BattleAction;
  actorUid: string | null;
}

function getTutorialPlayerBattleGuide(st: GameState): TutorialBattleGuide | null {
  if (
    !isEp1TutorialActive() ||
    st.phase !== 'battle' ||
    st.turnSide !== 'A' ||
    isTutorialReadingDialogue()
  ) {
    return null;
  }
  const step = getTutorialBattleStep(st);
  if (!step || step.side !== 'A') return null;
  const action = resolveTutorialBattleAction(st, step);
  if (!action) return null;
  const actorUid = action.type === 'MOVE' || action.type === 'ACTIVE' ? action.uid : null;
  return { step, action, actorUid };
}

function startStoryBattle(epId: number): void {
  const ep = getStoryEpisode(epId);
  if (!ep) return;
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.activeStoryEpisodeId = ep.id;
  ui.challengeRuntime = null;
  ui.activeTutorialLessonId = null;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.storyArcTab = ep.arc;
  ui.screen = 'game';
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;

  if (ep.isFixedTutorial) {
    ui.game = createInitialState({
      mode: 'cpu',
      expansionIds: [ep.arc],
      lottery: 'competitive',
      killsToWin: 3,
      fixedPool: [...EP1_TUTORIAL_POOL],
      battleFirst: 'A',
    });
    ui.draftFocusId = EP1_TUTORIAL_POOL[0] ?? null;
  } else {
    ui.game = createInitialState({
      mode: 'cpu',
      expansionIds: [ep.arc],
      lottery: 'competitive',
      killsToWin: 3,
      fixedPool: [...ep.playerDraftPool],
      fixedCpuPicks: [...ep.cpuPicks],
      battleFirst: ep.battleFirst,
    });
    ui.draftFocusId = ep.recommendedCards[0] ?? ui.game.initialPool[0] ?? null;
  }
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  ui.inspectedUnitUid = null;
  ui.inspectedCardId = null;
  ui.inspectedReserveSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  render();
  scheduleCpuIfNeeded(0);
}

function advanceStoryAdv(): void {
  const ep = getActiveStoryEpisode();
  if (!ep || ui.screen !== 'story-adv') return;
  const lines = ui.storyAdvPhase === 'intro' ? ep.intro : ep.epilogue;
  if (ui.storyAdvIndex + 1 < lines.length) {
    ui.storyAdvIndex++;
    sfx.playWoodClack(540, 0.1);
    render();
    return;
  }
  sfx.playWoodClack(460, 0.16);
  if (ui.storyAdvPhase === 'intro') {
    startStoryBattle(ep.id);
  } else {
    markEpisodeCleared(ep.id);
    navigateTo('story-select');
  }
}

function stepBackStoryAdv(): void {
  if (ui.screen !== 'story-adv' || ui.storyAdvIndex <= 0) return;
  ui.storyAdvIndex--;
  sfx.playWoodClack(440, 0.08);
  render();
}

function skipStoryAdv(): void {
  const ep = getActiveStoryEpisode();
  if (!ep || ui.screen !== 'story-adv') return;
  sfx.playWoodClack(460, 0.16);
  if (ui.storyAdvPhase === 'intro') {
    startStoryBattle(ep.id);
  } else {
    markEpisodeCleared(ep.id);
    navigateTo('story-select');
  }
}

function startNewGame(opts?: {
  expansionIds?: string[];
  expansionPreset?: ExpansionPreset;
  lottery?: LotteryMode;
  killsToWin?: 3 | 2;
  seed?: number;
}): void {
  cleanupOnlineSession(true);
  clearCpuTimer();
  clearResultOverlayTimer();
  clearTransientAnimations();
  if (opts?.expansionIds) {
    ui.activeExpansions = normalizeExpansionIds(opts.expansionIds);
  } else if (opts?.expansionPreset) {
    ui.activeExpansions = expansionIdsForPreset(opts.expansionPreset);
  }
  if (opts?.lottery) ui.lottery = opts.lottery;
  if (opts?.killsToWin) ui.killsToWin = opts.killsToWin;
  persistSettings();
  ui.activeStoryEpisodeId = null;
  ui.arcadeActiveMatchStage = null;
  ui.arcadeMatchRecorded = false;
  ui.challengeRuntime = null;
  ui.activeTutorialLessonId = null;
  ui.tutorialLessonCompleted = false;
  ui.tutorialLessonHintShown = false;
  ui.tutorialLines = [];
  ui.tutorialLineIndex = 0;
  ui.tutorialActionHint = null;
  ui.ep2ErosionWarningShown = false;
  ui.ep2ErosionWarningVisible = false;
  ui.screen = 'game';
  ui.game = createInitialState({
    mode: 'cpu',
    expansionIds: ui.activeExpansions,
    lottery: ui.lottery,
    killsToWin: ui.killsToWin,
    seed: opts?.seed,
  });
  ui.draftFocusId = ui.game.initialPool[0] ?? null;
  ui.placeSlots = [null, null, null];
  ui.placeSelectedCardId = null;
  ui.selectedUnitUid = null;
  ui.deployMode = false;
  ui.inspectedUnitUid = null;
  ui.inspectedCardId = null;
  ui.inspectedReserveSide = null;
  ui.actionSubMode = 'move';
  ui.nekoRushDest = null;
  ui.modal = null;
  ui.animEvents = [];
  ui.destroyedGhosts = [];
  ui.resultOverlayReady = false;
  ui.resultOverlayDismissed = false;
  render();
  scheduleCpuIfNeeded(0);
}

function syncEp2ErosionWarning(st: GameState): void {
  if (ui.activeStoryEpisodeId !== 2 || st.phase !== 'battle' || st.winner) {
    ui.ep2ErosionWarningVisible = false;
    return;
  }
  if (st.round === 11 && !ui.ep2ErosionWarningShown) {
    ui.ep2ErosionWarningShown = true;
    ui.ep2ErosionWarningVisible = true;
  } else if (st.round >= 13) {
    ui.ep2ErosionWarningVisible = false;
  }
}

function estimateActionAnimDuration(events: GameEvent[]): number {
  let dur = 260;
  const hasActive = events.some((e) => e.type === 'active_use');
  const hasMove = events.some((e) => e.type === 'move');
  const hasDeploy = events.some((e) => e.type === 'deploy');
  const hasPush = events.some((e) => e.type === 'push');
  const hasSwap = events.some((e) => e.type === 'swap');
  const hasDamage = events.some((e) => e.type === 'damage');
  const hasHeal = events.some((e) => e.type === 'heal');
  const hasExpand = events.some((e) => e.type === 'erosion_expand');
  const hasPassive = events.some((e) => e.type === 'passive_trigger');
  const hasTrapTrig = events.some((e) => e.type === 'trap_trigger');

  if (hasMove) dur = Math.max(dur, 460);
  if (hasDeploy) dur = Math.max(dur, 520);
  if (hasActive) dur = Math.max(dur, 760);
  if (hasPush) dur = Math.max(dur, 800);
  if (hasSwap) dur = Math.max(dur, 780);
  if (hasDamage && !hasActive) dur = Math.max(dur, 660);
  if (hasHeal && !hasActive) dur = Math.max(dur, 660);
  if (hasPassive || hasTrapTrig) dur += 340;
  if (hasExpand) dur += 280;
  return ms(dur);
}

function dispatch(
  action: GameAction,
  opts?: { fromRemote?: boolean },
): void {
  const prevState = ui.game;
  const prevPhase = prevState.phase;
  const prevUnits = prevState.units.map((u) => ({ ...u }));

  let next: GameState;
  if (isOnlineMode()) {
    const expectedActor = opts?.fromRemote ? remoteSide() : localSide();
    next = reduceGameForSide(prevState, action, expectedActor);
    if (next === prevState) return;
    if (!opts?.fromRemote) {
      ui.online.actionSeq++;
      peerClient?.send({
        type: 'ACTION',
        matchId: ui.online.matchId ?? '',
        seq: ui.online.actionSeq,
        action,
      });
    }
  } else {
    next = reduceGame(prevState, action);
    if (next === prevState) return;
  }

  clearTransientAnimations();
  clearResultOverlayTimer();

  // Collect units destroyed during this action so they can shake and dissolve visibly
  const ghosts: DefeatedGhost[] = [];
  for (const ev of next.lastEvents) {
    if (ev.type === 'damage' && ev.destroyed) {
      const prevU = prevUnits.find((u) => u.uid === ev.uid);
      if (prevU) {
        const existing = ghosts.find((g) => g.unit.uid === ev.uid);
        if (existing) {
          existing.damage += ev.amount;
        } else {
          ghosts.push({
            unit: prevU,
            x: ev.x,
            y: ev.y,
            damage: ev.amount,
          });
        }
      }
    }
  }

  // Challenge Mode: track player move count & snapshot state before Side A moves
  const chRt = ui.challengeRuntime;
  if (chRt && chRt.status === 'playing' && prevState.phase === 'battle' && prevState.turnSide === 'A') {
    chRt.history.push(prevState);
    chRt.playerMovesUsed++;
    chRt.hintActionLabel = null;
  }

  ui.game = next;
  ui.animEvents = next.lastEvents;
  ui.destroyedGhosts = ghosts;
  ui.deployMode = false;

  // Tutorial Dojo: detect lesson completion immediately
  const tutLesson = getActiveTutorialLesson();
  if (tutLesson && !ui.tutorialLessonCompleted && tutLesson.isCompleted(next, action)) {
    ui.tutorialLessonCompleted = true;
    markTutorialLessonCleared(tutLesson.id);
    clearCpuTimer();
    sfx.playMatchEnd('win');
  }

  // Challenge Mode: detect win or failure (any legal winning line counts!)
  if (chRt && chRt.status === 'playing') {
    if (next.winner === 'A' && chRt.playerMovesUsed <= chRt.puzzle.maxPlayerMoves) {
      chRt.status = 'won';
      chRt.failReason = null;
      markChallengeCleared(chRt.puzzle.id);
      clearCpuTimer();
      sfx.playMatchEnd('win');
    } else if (next.phase === 'end') {
      chRt.status = 'failed';
      chRt.failReason =
        next.winner === 'draw'
          ? '引き分けになってしまいました。別の手順を試してみましょう。'
          : '敗北してしまいました。別の手順を試してみましょう。';
      clearCpuTimer();
      sfx.playMatchEnd('lose');
    } else if (
      next.turnSide === 'A' &&
      chRt.playerMovesUsed >= chRt.puzzle.maxPlayerMoves
    ) {
      chRt.status = 'failed';
      chRt.failReason = `規定の${chRt.puzzle.maxPlayerMoves}手以内に勝利条件を満たせませんでした。`;
      clearCpuTimer();
      sfx.playMatchEnd('lose');
    }
  }

  // Trigger audio cues from structured events
  playEventSounds(next.lastEvents);

  const me = localSide();

  // When transitioning into placement phase (or switching hotseat placer), prepare player's staging slots
  if (
    (prevPhase === 'draft' && next.phase === 'place') ||
    (prevPhase === 'place' &&
      next.phase === 'place' &&
      prevState.placeTurn !== next.placeTurn &&
      next.mode === 'hotseat')
  ) {
    ui.placeSlots = [null, null, null];
    ui.placeSelectedCardId = next.picks[me][0] ?? null;
    ui.inspectedCardId = next.picks[me][0] ?? null;
    ui.inspectedReserveSide = null;
  }

  // When entering battle, focus first alive player unit
  if (prevPhase === 'place' && next.phase === 'battle') {
    ui.placeSelectedCardId = null;
    const firstOwn = aliveUnits(next, me)[0];
    ui.inspectedUnitUid = firstOwn?.uid ?? null;
    ui.inspectedCardId = firstOwn?.cardId ?? null;
    ui.inspectedReserveSide = null;
  }

  // Ep1 fixed tutorial: queue dialogue lines cleanly at each transition
  if (isEp1TutorialActive()) {
    if (next.phase === 'draft') {
      if (next.pickTurn === 'A') {
        const prevPickIdx = prevState.picks.A.length + prevState.picks.B.length;
        const enemyStep = EP1_TUTORIAL_DRAFT_STEPS[prevPickIdx];
        const playerStep = getTutorialDraftStep(next);
        setTutorialQueue(
          [...(enemyStep?.lines ?? []), ...(playerStep?.lines ?? [])],
          playerStep?.actionHint ?? null,
        );
      } else {
        ui.tutorialLines = [];
        ui.tutorialLineIndex = 0;
        ui.tutorialActionHint = null;
      }
    } else if (next.phase === 'place') {
      if (next.placeTurn === 'A') {
        ui.placeSlots = [null, null, null];
        ui.placeSelectedCardId = 'wani';
        ui.inspectedCardId = 'wani';
        ui.inspectedReserveSide = null;
        setTutorialQueue(
          [...EP1_TUTORIAL_PLACE_LINES],
          '左端(A5)にワニ、中央(B5)にターマーを配置',
        );
      } else {
        ui.tutorialLines = [];
        ui.tutorialLineIndex = 0;
        ui.tutorialActionHint = null;
      }
    } else if (next.phase === 'battle') {
      if (prevPhase === 'place' && next.turnSide === 'A') {
        const step1 = getTutorialBattleStep(next);
        setTutorialQueue([...(step1?.lines ?? [])], step1?.actionHint ?? null);
      } else if (next.turnSide === 'A') {
        const enemyStep = EP1_TUTORIAL_BATTLE_STEPS[prevState.turnCount];
        const playerStep = getTutorialBattleStep(next);
        setTutorialQueue(
          [...(enemyStep?.lines ?? []), ...(playerStep?.lines ?? [])],
          playerStep?.actionHint ?? null,
        );
      } else {
        ui.tutorialLines = [];
        ui.tutorialLineIndex = 0;
        ui.tutorialActionHint = null;
      }
    } else if (next.phase === 'end') {
      const lastStep = EP1_TUTORIAL_BATTLE_STEPS[prevState.turnCount];
      if (lastStep?.postLine) {
        setTutorialQueue([lastStep.postLine], null);
      }
    }
  }

  // Ep2 free battle: show Okami's non-blocking erosion warning once at R11 (12R preview)
  syncEp2ErosionWarning(next);

  // Handle match end overlay timing so player sees the final blow first
  // (Challenge Mode and Tutorial Dojo render their own dedicated non-blocking result banner)
  const animDuration = estimateActionAnimDuration(next.lastEvents);
  if (next.phase === 'end' && next.winner && !isChallengeMode() && !isTutorialDojoMode()) {
    if (isOnlineMode() && ui.online.series) {
      ui.online.series = recordSeriesGameResult(ui.online.series, next.winner);
    }
    if (next.winner === 'A' && ui.activeStoryEpisodeId !== null) {
      markEpisodeCleared(ui.activeStoryEpisodeId);
    }
    if (isArcadeMode() && ui.arcadeRun && !ui.arcadeMatchRecorded) {
      ui.arcadeMatchRecorded = true;
      const updatedRun = recordArcadeMatchResult(ui.arcadeRun, next);
      ui.arcadeRun = updatedRun;
      if (updatedRun.status === 'ended') {
        commitArcadeBestIfNeeded(updatedRun);
      } else if (updatedRun.streak > ui.arcadeBest.bestStreak) {
        ui.arcadeBest = {
          ...ui.arcadeBest,
          bestStreak: updatedRun.streak,
          bestStage: Math.max(ui.arcadeBest.bestStage, updatedRun.currentStage - 1),
          bestDate: updatedRun.dateStr,
        };
        persistSettings();
      }
    }
    ui.resultOverlayDismissed = false;
    ui.resultOverlayReady = false;
    const revealDelay = Math.max(ms(620), Math.min(ms(960), animDuration));
    resultOverlayTimer = window.setTimeout(() => {
      resultOverlayTimer = null;
      ui.destroyedGhosts = [];
      ui.resultOverlayReady = true;
      if (ui.game.winner) playMatchEndSound(ui.game.winner);
      render();
    }, revealDelay);
  }

  render();
  runActionPresentation(next.lastEvents, prevUnits);

  // Clear ghosts after their dissolve finishes (if still in battle)
  if (ghosts.length > 0 && next.phase === 'battle') {
    scheduleAnimTimer(() => {
      ui.destroyedGhosts = [];
      rootEl.querySelectorAll('.piece-wrap.is-defeated-ghost').forEach((el) => el.remove());
    }, ms(820));
  }

  scheduleCpuIfNeeded(animDuration);
}

function playMatchEndSound(winner: Side | 'draw'): void {
  if (winner === 'draw') sfx.playMatchEnd('draw');
  else if (winner === localSide()) sfx.playMatchEnd('win');
  else sfx.playMatchEnd('lose');
}

function playEventSounds(events: GameEvent[]): void {
  let playedDmg = false;
  let playedMove = false;
  let playedSlide = false;
  for (const ev of events) {
    if (ev.type === 'draft_pick') {
      if (ev.isThreat) sfx.playThreatStamp();
      else sfx.playWoodClack(560, 0.16);
    } else if (ev.type === 'place_commit') {
      sfx.playWoodClack(460, 0.2);
    } else if (ev.type === 'deploy') {
      sfx.playWoodClack(470, 0.24);
    } else if (ev.type === 'damage' && !playedDmg) {
      playedDmg = true;
      const delay = events.some((e) => e.type === 'active_use' && e.kind === 'rush')
        ? ms(350)
        : events.some((e) => e.type === 'active_use')
          ? ms(190)
          : 0;
      if (delay > 0) scheduleAnimTimer(() => sfx.playDamage(), delay);
      else sfx.playDamage();
    } else if (ev.type === 'heal') {
      scheduleAnimTimer(() => sfx.playHeal(), ms(180));
    } else if (ev.type === 'move' && !playedMove) {
      playedMove = true;
      if (ev.moveType === 'warp') sfx.playWarp();
      else sfx.playWoodClack(520, 0.16);
    } else if ((ev.type === 'push' || ev.type === 'swap') && !playedSlide) {
      playedSlide = true;
      scheduleAnimTimer(() => sfx.playSlide(), ev.type === 'push' ? ms(260) : ms(100));
    } else if (ev.type === 'combo_trigger') {
      scheduleAnimTimer(() => sfx.playThreatStamp(), ms(110));
      scheduleAnimTimer(() => sfx.playWoodClack(740, 0.22), ms(230));
    } else if (ev.type === 'combo_reset' && ev.hadHistory) {
      scheduleAnimTimer(() => sfx.playSlide(), ms(140));
    } else if (ev.type === 'erosion_expand' || ev.type === 'erosion_tick') {
      scheduleAnimTimer(() => sfx.playErosion(), ms(120));
    }
  }
}

function getActiveCpuDifficulty() {
  return getActiveStoryEpisode()?.cpuDifficulty ?? 'normal';
}

function runPendingCpuStepNow(): void {
  const st = ui.game;
  if (st.winner || st.mode !== 'cpu') return;
  if (isEp1TutorialActive()) {
    if (st.phase === 'draft' && st.pickTurn === 'B') {
      const step = getTutorialDraftStep(st);
      if (step && step.side === 'B') {
        ui.draftFocusId = step.cardId;
        dispatch({ type: 'DRAFT_PICK', cardId: step.cardId });
      }
      return;
    }
    if (st.phase === 'place' && st.placeTurn === 'B') {
      dispatch({
        type: 'COMMIT_PLACEMENT',
        side: 'B',
        slots: [...EP1_TUTORIAL_CPU_PLACEMENT],
      });
      return;
    }
    if (st.phase === 'battle' && st.turnSide === 'B') {
      const step = getTutorialBattleStep(st);
      const act = step ? resolveTutorialBattleAction(st, step) : null;
      if (act) {
        dispatch(act);
      }
      return;
    }
    return;
  }
  if (isChallengeMode() && ui.challengeRuntime) {
    const rt = ui.challengeRuntime;
    if (rt.status !== 'playing') return;
    if (st.phase === 'battle' && st.turnSide === 'B') {
      const rem = Math.max(0, rt.puzzle.maxPlayerMoves - rt.playerMovesUsed);
      const act = chooseChallengeDefenderAction(ui.game, rem);
      dispatch(act);
    }
    return;
  }
  if (isTutorialDojoMode()) {
    if (ui.tutorialLessonCompleted) return;
    if (st.phase === 'battle' && st.turnSide === 'B') {
      const act = chooseChallengeDefenderAction(ui.game, 2);
      dispatch(act);
    }
    return;
  }
  if (isArcadeMode() && ui.arcadeActiveMatchStage) {
    const profile = {
      tier: ui.arcadeActiveMatchStage.tier.tier,
      persona: ui.arcadeActiveMatchStage.persona.id,
    };
    if (st.phase === 'draft' && st.pickTurn === 'B') {
      const pick = chooseArcadeCpuDraftPick(ui.game, profile);
      ui.draftFocusId = pick;
      dispatch({ type: 'DRAFT_PICK', cardId: pick });
    } else if (st.phase === 'place' && st.placeTurn === 'B') {
      const slots = chooseArcadeCpuPlacement(ui.game, 'B', profile);
      dispatch({ type: 'COMMIT_PLACEMENT', side: 'B', slots });
    } else if (st.phase === 'battle' && st.turnSide === 'B') {
      const act = chooseArcadeCpuAction(ui.game, 'B', profile);
      dispatch(act);
    }
    return;
  }
  const cpuDiff = getActiveCpuDifficulty();
  if (st.phase === 'draft' && st.pickTurn === 'B') {
    const pick = chooseCpuDraftPick(ui.game);
    ui.draftFocusId = pick;
    dispatch({ type: 'DRAFT_PICK', cardId: pick });
  } else if (st.phase === 'place' && st.placeTurn === 'B') {
    const slots = chooseCpuPlacement(ui.game, 'B', cpuDiff);
    dispatch({ type: 'COMMIT_PLACEMENT', side: 'B', slots });
  } else if (st.phase === 'battle' && st.turnSide === 'B') {
    const act = chooseCpuAction(ui.game, 'B', cpuDiff);
    dispatch(act);
  }
}

function scheduleCpuIfNeeded(afterPrevAnimMs = 0): void {
  clearCpuTimer();
  const st = ui.game;
  if (st.winner || st.mode !== 'cpu') return;
  if (isChallengeMode() && ui.challengeRuntime?.status !== 'playing') return;
  if (isTutorialDojoMode() && ui.tutorialLessonCompleted) return;

  if (st.phase === 'draft' && st.pickTurn === 'B') {
    ui.cpuAnimPending = true;
    ui.cpuTimer = window.setTimeout(() => {
      ui.cpuTimer = null;
      ui.cpuAnimPending = false;
      runPendingCpuStepNow();
    }, ms(420));
  } else if (st.phase === 'place' && st.placeTurn === 'B') {
    ui.cpuAnimPending = true;
    ui.cpuTimer = window.setTimeout(() => {
      ui.cpuTimer = null;
      ui.cpuAnimPending = false;
      runPendingCpuStepNow();
    }, ms(420));
  } else if (st.phase === 'battle' && st.turnSide === 'B') {
    ui.cpuAnimPending = true;
    // Wait for player's animation + a readable pause so player can track both turns clearly
    const delay = Math.max(ms(560), afterPrevAnimMs + ms(240));
    ui.cpuTimer = window.setTimeout(() => {
      ui.cpuTimer = null;
      ui.cpuAnimPending = false;
      runPendingCpuStepNow();
    }, delay);
  }
}

// ===== CHOREOGRAPHED BOARD ANIMATIONS, CUT-INS & ROUND NOTIFICATIONS =====

function getCellCenter(
  boardEl: HTMLElement,
  x: number,
  y: number,
): { cx: number; cy: number; w: number; h: number } | null {
  const cell = boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`) as HTMLElement | null;
  if (!cell) return null;
  const bRect = boardEl.getBoundingClientRect();
  const cRect = cell.getBoundingClientRect();
  return {
    cx: cRect.left - bRect.left + cRect.width / 2,
    cy: cRect.top - bRect.top + cRect.height / 2,
    w: cRect.width,
    h: cRect.height,
  };
}

function getCellCenterInWrap(
  wrapEl: HTMLElement,
  boardEl: HTMLElement,
  x: number,
  y: number,
): { cx: number; cy: number; w: number; h: number } | null {
  const cell = boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`) as HTMLElement | null;
  if (!cell) return null;
  const wRect = wrapEl.getBoundingClientRect();
  const cRect = cell.getBoundingClientRect();
  return {
    cx: cRect.left - wRect.left + cRect.width / 2,
    cy: cRect.top - wRect.top + cRect.height / 2,
    w: cRect.width,
    h: cRect.height,
  };
}

function spawnCombatPop(
  popLayer: HTMLElement,
  cx: number,
  cy: number,
  opts: {
    kind: 'dmg' | 'heal';
    amount: number;
    tag?: string;
    heavy?: boolean;
    isErosion?: boolean;
    isDestroyed?: boolean;
    delayMs: number;
    durMs: number;
  },
): void {
  const el = document.createElement('div');
  const cls = [
    'combat-pop',
    opts.kind === 'dmg' ? 'is-dmg' : 'is-heal',
    opts.heavy ? 'is-heavy' : '',
    opts.isErosion ? 'is-erosion' : '',
    opts.isDestroyed ? 'is-destroyed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  el.className = cls;
  el.style.left = `${cx}px`;
  el.style.top = `${cy}px`;
  el.style.setProperty('--pop-delay', `${opts.delayMs}ms`);
  el.style.setProperty('--pop-dur', `${opts.durMs}ms`);

  const numText = opts.kind === 'dmg' ? `-${opts.amount}` : `+${opts.amount}`;
  el.innerHTML = `
    <span class="combat-pop-num">${numText}</span>
    ${opts.tag ? `<span class="combat-pop-tag">${escapeHtml(opts.tag)}</span>` : ''}
  `;
  popLayer.appendChild(el);
  scheduleAnimTimer(() => el.remove(), opts.delayMs + opts.durMs + 80);
}

function spawnFxTag(fxLayer: HTMLElement, x: number, y: number, text: string, kind: string): void {
  const tag = document.createElement('div');
  tag.className = `fx-tag kind-${kind}`;
  tag.style.left = `${x}px`;
  tag.style.top = `${y}px`;
  tag.textContent = text;
  fxLayer.appendChild(tag);
  scheduleAnimTimer(() => tag.remove(), ms(700));
}

function ensureFxSvg(fxLayer: HTMLElement, boardEl: HTMLElement): SVGSVGElement {
  let svg = fxLayer.querySelector('svg.fx-svg') as SVGSVGElement | null;
  if (!svg) {
    const rect = boardEl.getBoundingClientRect();
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'fx-svg');
    svg.setAttribute('viewBox', `0 0 ${Math.max(1, rect.width)} ${Math.max(1, rect.height)}`);
    fxLayer.appendChild(svg);
  }
  return svg;
}

function addSvgEl(
  svg: SVGSVGElement,
  tag: string,
  attrs: Record<string, string | number>,
): SVGElement {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  svg.appendChild(el);
  return el;
}

function stampLabelForActive(
  kind: ActiveEffectKind | undefined,
  isThreat: boolean,
  chougou?: boolean,
  combo?: boolean,
  comboCount?: number,
): string {
  if (kind === 'transform') return '変身';
  if (combo) return comboCount && comboCount >= 3 ? `${comboCount}連繋` : '連繋';
  if (chougou) return '調合';
  switch (kind) {
    case 'rush':
      return '突進';
    case 'push':
      return '押出';
    case 'pull':
      return '引寄';
    case 'swap':
      return '入替';
    case 'seal':
      return '封じ';
    case 'trap':
      return '罠設置';
    case 'heal':
      return '回復';
    case 'charge':
      return '溜め';
    case 'aoe':
      return '範囲';
    default:
      return isThreat ? '要注意' : '発動';
  }
}

function playCutinQueue(items: CutinItem[]): void {
  if (!items.length) return;
  const seqId = ++cutinSequenceId;
  const stepMs = items.length > 1 ? ms(540) : ms(650);

  const showNext = (idx: number): void => {
    if (seqId !== cutinSequenceId || idx >= items.length) return;
    const host = document.getElementById('cutin-host');
    if (!host) return;
    const item = items[idx];
    const card = getCard(item.cardId);

    sfx.playActiveCutin(item.isThreat);

    const cutinSideLabel =
      item.side === localSide()
        ? '自軍'
        : isOnlineMode()
          ? `敵軍 ${opponentShortLabel()}`
          : '敵軍 CPU';
    const vfxCls = item.vfxArchetype ? `vfx-${item.vfxArchetype}` : '';
    const artSrc =
      item.vfxArchetype === 'transform' && item.cardId === 'turmeric_rice'
        ? CURRY_TRANSFORMED_ART
        : card.artPath;
    host.innerHTML = `
      <div class="active-cutin ${visualSideClass(item.side)} ${item.isThreat ? 'is-threat' : ''} ${item.isCombo ? 'is-combo' : ''} kind-${item.kind} ${vfxCls}">
        <div class="cutin-motif" aria-hidden="true"></div>
        <div class="cutin-art"><img src="${artSrc}" alt="${escapeHtml(item.cardName)}"></div>
        <div class="cutin-text">
          <div class="cutin-meta">
            <span class="cutin-side-pill">${escapeHtml(cutinSideLabel)}</span>
            <span>${item.kind === 'passive' ? 'パッシブ発動' : item.vfxArchetype === 'sasaki' ? '特殊勝利進行' : '効果発動'}</span>
          </div>
          <div class="cutin-card-name">${escapeHtml(item.cardName)}</div>
          <div class="cutin-effect-name">${escapeHtml(item.effectName)}</div>
        </div>
        <div class="cutin-stamp">${escapeHtml(item.stampLabel)}</div>
      </div>
    `;

    scheduleAnimTimer(() => {
      if (seqId !== cutinSequenceId) return;
      const el = host.querySelector('.active-cutin');
      el?.classList.add('is-leaving');
      scheduleAnimTimer(() => {
        if (seqId !== cutinSequenceId) return;
        if (idx + 1 < items.length) {
          showNext(idx + 1);
        } else {
          host.innerHTML = '';
        }
      }, ms(170));
    }, stepMs);
  };

  showNext(0);
}

function showComboCounterStamp(comboCount: number, bonusText: string): void {
  const host = document.getElementById('combo-counter-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'combo-counter-stamp';
  el.setAttribute('data-combo-hits', String(comboCount));
  el.innerHTML = `
    <div class="combo-counter-top">
      <span class="combo-counter-seal">連繋</span>
      <span class="combo-counter-num">${comboCount}</span>
      <span class="combo-counter-hit">HIT!</span>
    </div>
    <span class="combo-counter-bonus">${escapeHtml(bonusText)}</span>
  `;
  host.innerHTML = '';
  host.appendChild(el);

  scheduleAnimTimer(() => {
    el.classList.add('is-leaving');
    scheduleAnimTimer(() => el.remove(), ms(220));
  }, ms(1050));
}

function showRoundToast(badge: string, text: string, isExpand: boolean): void {
  const host = document.getElementById('round-toast-host');
  if (!host) return;

  const toast = document.createElement('div');
  toast.className = `round-toast ${isExpand ? 'is-expand' : ''}`;
  toast.innerHTML = `
    <span class="round-toast-badge">${escapeHtml(badge)}</span>
    <span>${escapeHtml(text)}</span>
  `;
  host.innerHTML = '';
  host.appendChild(toast);

  const hold = isExpand ? ms(1750) : ms(1300);
  scheduleAnimTimer(() => {
    toast.classList.add('is-leaving');
    scheduleAnimTimer(() => toast.remove(), ms(280));
  }, hold);
}

function runActionPresentation(events: GameEvent[], prevUnits: UnitState[]): void {
  if (!events.length) return;
  const boardEl = document.getElementById('board-frame');
  const fxLayer = document.getElementById('board-fx-layer');
  const popLayer = document.getElementById('board-pop-layer');
  const wrapEl = popLayer?.parentElement ?? boardEl?.parentElement ?? null;

  // 1. Cut-ins for active effects, passives, triggered traps, and Sasaki special victory countdown
  const cutins: CutinItem[] = [];
  for (const ev of events) {
    if (ev.type === 'active_use') {
      const vfxArchetype = classifyActiveVfx(
        ev.cardId,
        ev.kind,
        ev.fromX,
        ev.fromY,
        ev.toX,
        ev.toY,
      );
      cutins.push({
        side: ev.side,
        cardId: ev.cardId,
        cardName: ev.cardName,
        effectName: ev.effectName,
        isThreat: !!ev.isThreat,
        isCombo: !!ev.combo,
        stampLabel: stampLabelForActive(ev.kind, !!ev.isThreat, ev.chougou, ev.combo, ev.comboCount),
        kind: ev.kind || 'attack',
        vfxArchetype,
      });
    } else if (ev.type === 'combo_trigger') {
      showComboCounterStamp(ev.comboCount, ev.bonusText);
    } else if (ev.type === 'combo_reset' && ev.hadHistory) {
      if (boardEl && fxLayer) {
        const actorU = ui.game.units.find((x) => x.uid === ev.uid) ?? prevUnits.find((x) => x.uid === ev.uid);
        if (actorU) {
          const c = getCellCenter(boardEl, actorU.x, actorU.y);
          if (c) spawnFxTag(fxLayer, c.cx, c.cy - c.h * 0.28, '連繋カット!', 'seal');
        }
      }
    } else if (ev.type === 'passive_trigger') {
      cutins.push({
        side: ev.side,
        cardId: ev.cardId,
        cardName: ev.cardName,
        effectName: ev.effectName,
        isThreat: false,
        stampLabel: '常時',
        kind: 'passive',
        vfxArchetype: ev.cardId === 'taakaku' ? 'aoe' : 'passive',
      });
    } else if (ev.type === 'deploy') {
      cutins.push({
        side: ev.side,
        cardId: ev.cardId,
        cardName: ev.cardName,
        effectName: '控えから最後列へ出撃！',
        isThreat: !!ev.isThreat,
        stampLabel: '出撃',
        kind: 'rush',
        vfxArchetype: 'slash',
      });
    } else if (ev.type === 'trap_trigger') {
      const victim = prevUnits.find((u) => u.uid === ev.uid);
      const trapSide: Side = victim ? otherSide(victim.side) : 'A';
      const isCorridor = ev.kind === 'corridor';
      cutins.push({
        side: trapSide,
        cardId: isCorridor ? 'school_corridor' : 'ori',
        cardName: isCorridor ? '給食のカレーのにおいがする廊下' : 'ゆ虐の檻',
        effectName: isCorridor ? '罠発動！（2ダメ＋1マス押出）' : '罠発動！（3ダメ＋移動不可）',
        isThreat: false,
        stampLabel: '罠発動',
        kind: 'trap',
        vfxArchetype: 'trap',
      });
    } else if (ev.type === 'sasaki_count') {
      const sasakiU =
        ui.game.units.find((u) => u.uid === ev.uid) ??
        prevUnits.find((u) => u.uid === ev.uid);
      if (sasakiU) {
        const dots = '●'.repeat(ev.count) + '○'.repeat(Math.max(0, 3 - ev.count));
        cutins.push({
          side: sasakiU.side,
          cardId: 'sasaki',
          cardName: '佐々木強さ議論スレ',
          effectName:
            ev.count >= 3
              ? `中央列制圧 ${dots}（特殊勝利達成！）`
              : `中央列カウント進行 ${dots}（${ev.count}/3）`,
          isThreat: true,
          stampLabel: `${ev.count}/3`,
          kind: 'passive',
          vfxArchetype: 'sasaki',
        });
      }
    }
  }
  if (cutins.length > 0) {
    // Position cut-in on the opposite vertical half from damage/heal targets so it never overlaps the target piece or pop-up
    const cutinHost = document.getElementById('cutin-host');
    if (cutinHost) {
      const targetYs: number[] = [];
      for (const ev of events) {
        if (ev.type === 'damage' || ev.type === 'heal' || ev.type === 'deploy') {
          targetYs.push(ev.y);
        }
      }
      if (targetYs.length === 0) {
        const aEv = events.find((e) => e.type === 'active_use');
        if (aEv && aEv.type === 'active_use' && aEv.toY !== undefined) {
          targetYs.push(aEv.toY);
        }
      }
      const avgY =
        targetYs.length > 0 ? targetYs.reduce((sum, v) => sum + v, 0) / targetYs.length : 1;
      const visualAvgY = localSide() === 'B' ? 4 - avgY : avgY;
      cutinHost.classList.toggle('cutin-top', visualAvgY >= 2.5);
    }
    playCutinQueue(cutins);
  }

  // 2. Round start & erosion expand non-blocking toast notifications
  const expandEv = events.find((e) => e.type === 'erosion_expand');
  const roundStartEv = events.find((e) => e.type === 'round_start');
  if (expandEv && expandEv.type === 'erosion_expand') {
    const expandMsgMap: Record<number, { badge: string; text: string }> = {
      12: { badge: '第12巡 侵食開始', text: '最後列（上下端）が侵食-1に！（毎巡終了1ダメ）' },
      14: { badge: '第14巡 侵食拡大', text: '2列目まで侵食-1が拡大！（毎巡終了1ダメ）' },
      16: { badge: '第16巡 全盤侵食', text: '全15マスに侵食-1が拡大！（毎巡終了1ダメ）' },
      18: { badge: '第18巡 侵食加速', text: '全15マスが侵食-2に強化！（毎巡終了2ダメ）' },
    };
    const info = expandMsgMap[expandEv.round] ?? {
      badge: `第${expandEv.round}巡 侵食拡大`,
      text: '盤面の侵食が拡大した！',
    };
    showRoundToast(info.badge, info.text, true);
  } else if (roundStartEv && roundStartEv.type === 'round_start') {
    const cd = getErosionCountdown(roundStartEv.round);
    showRoundToast(`第${roundStartEv.round}巡`, cd.shortText, false);
  }

  if (!boardEl || !fxLayer) return;

  const activeEv = events.find((e) => e.type === 'active_use');
  const moveEv = events.find((e) => e.type === 'move');
  const deployEv = events.find((e) => e.type === 'deploy');
  const pushEvents = events.filter((e) => e.type === 'push');
  const swapEv = events.find((e) => e.type === 'swap');
  const dmgEvents = events.filter((e) => e.type === 'damage');
  const healEvents = events.filter((e) => e.type === 'heal');

  const isRush = activeEv?.type === 'active_use' && activeEv.kind === 'rush';
  const hasActiveAttack =
    activeEv?.type === 'active_use' &&
    activeEv.targetUid !== undefined &&
    activeEv.kind !== 'swap' &&
    activeEv.kind !== 'heal' &&
    activeEv.kind !== 'charge' &&
    activeEv.kind !== 'trap';

  const svg = ensureFxSvg(fxLayer, boardEl);

  const trackAnim = (el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions): void => {
    if (typeof (el as HTMLElement).animate !== 'function') return;
    const anim = (el as HTMLElement).animate(keyframes, options);
    activeAnimations.push(anim);
    anim.onfinish = () => {
      activeAnimations = activeAnimations.filter((a) => a !== anim);
    };
  };

  // 3. Movement animation (Normal slide, Jump parabolic arc, Warp materialize, Rush glide)
  if (moveEv && moveEv.type === 'move') {
    const from = getCellCenter(boardEl, moveEv.fromX, moveEv.fromY);
    const to = getCellCenter(boardEl, moveEv.toX, moveEv.toY);
    const el = boardEl.querySelector(`.piece-wrap[data-uid="${moveEv.uid}"]`) as HTMLElement | null;

    if (from && to && el) {
      const dx = from.cx - to.cx;
      const dy = from.cy - to.cy;
      el.classList.add('anim-moving');
      scheduleAnimTimer(() => el.classList.remove('anim-moving'), ms(520));

      if (moveEv.moveType === 'warp') {
        addSvgEl(svg, 'circle', {
          cx: from.cx,
          cy: from.cy,
          r: Math.min(from.w, from.h) * 0.34,
          stroke: '#f2b648',
          class: 'fx-ring',
        });
        addSvgEl(svg, 'circle', {
          cx: to.cx,
          cy: to.cy,
          r: Math.min(to.w, to.h) * 0.36,
          stroke: '#6cc8bd',
          class: 'fx-ring',
        });
        addSvgEl(svg, 'line', {
          x1: from.cx,
          y1: from.cy,
          x2: to.cx,
          y2: to.cy,
          stroke: '#f2b648',
          'stroke-width': 4,
          'stroke-dasharray': '8 6',
          class: 'fx-trail-line',
        });
        spawnFxTag(fxLayer, (from.cx + to.cx) / 2, (from.cy + to.cy) / 2, 'ワープ', 'warp');
        trackAnim(
          el,
          [
            { transform: 'scale(0.45)', opacity: 0.1 },
            { transform: 'scale(1.16)', opacity: 1, offset: 0.65 },
            { transform: 'scale(1)', opacity: 1 },
          ],
          { duration: ms(420), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      } else if (moveEv.moveType === 'jump') {
        const midX = (from.cx + to.cx) / 2;
        const midY = (from.cy + to.cy) / 2 - 28;
        addSvgEl(svg, 'circle', {
          cx: from.cx,
          cy: from.cy,
          r: Math.min(from.w, from.h) * 0.25,
          stroke: '#f2b648',
          class: 'fx-ring',
        });
        addSvgEl(svg, 'path', {
          d: `M ${from.cx} ${from.cy} Q ${midX} ${midY} ${to.cx} ${to.cy}`,
          stroke: '#f2b648',
          'stroke-width': 4,
          'stroke-dasharray': '7 5',
          class: 'fx-trail-line',
        });
        spawnFxTag(fxLayer, midX, midY + 6, '跳躍', 'warp');
        trackAnim(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px) scale(1)` },
            { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 26}px) scale(1.22)`, offset: 0.5 },
            { transform: 'translate(0px, 2px) scale(0.92)', offset: 0.86 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          { duration: ms(440), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      } else if (isRush) {
        addSvgEl(svg, 'line', {
          x1: from.cx,
          y1: from.cy,
          x2: to.cx,
          y2: to.cy,
          stroke: '#e2553f',
          'stroke-width': 6,
          class: 'fx-trail-line',
        });
        spawnFxTag(fxLayer, (from.cx + to.cx) / 2, (from.cy + to.cy) / 2, '突進', 'push');
        trackAnim(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px) scale(1.06)` },
            { transform: 'translate(0px, 0px) scale(1.08)', offset: 0.82 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          { duration: ms(300), easing: 'cubic-bezier(0.18, 0.9, 0.25, 1)' },
        );
      } else {
        const strokeColor =
          ui.game.units.find((u) => u.uid === moveEv.uid)?.side === localSide() ? '#6cc8bd' : '#e2553f';
        addSvgEl(svg, 'circle', {
          cx: from.cx,
          cy: from.cy,
          r: Math.min(from.w, from.h) * 0.26,
          stroke: strokeColor,
          class: 'fx-ring',
        });
        addSvgEl(svg, 'line', {
          x1: from.cx,
          y1: from.cy,
          x2: to.cx,
          y2: to.cy,
          stroke: strokeColor,
          'stroke-width': 5,
          opacity: 0.72,
          class: 'fx-trail-line',
        });
        trackAnim(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px) scale(1)` },
            { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 9}px) scale(1.1)`, offset: 0.48 },
            { transform: 'translate(0px, 2px) scale(0.94)', offset: 0.86 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          { duration: ms(390), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    }
  }

  // 3b. Reserve deployment slam animation & teal arrival ring
  if (deployEv && deployEv.type === 'deploy') {
    const dest = getCellCenter(boardEl, deployEv.x, deployEv.y);
    const el = boardEl.querySelector(`.piece-wrap[data-uid="${deployEv.uid}"]`) as HTMLElement | null;
    if (dest) {
      addSvgEl(svg, 'circle', {
        cx: dest.cx,
        cy: dest.cy,
        r: Math.min(dest.w, dest.h) * 0.42,
        stroke: deployEv.side === localSide() ? '#6cc8bd' : '#e2553f',
        class: 'fx-ring',
      });
      spawnFxTag(fxLayer, dest.cx, dest.cy - 12, '出撃', deployEv.side === localSide() ? 'heal' : 'push');
    }
    if (el) {
      el.classList.add('anim-moving');
      scheduleAnimTimer(() => el.classList.remove('anim-moving'), ms(480));
      trackAnim(
        el,
        [
          { transform: 'translateY(-18px) scale(1.22)', opacity: 0.2 },
          { transform: 'translateY(3px) scale(0.92)', opacity: 1, offset: 0.68 },
          { transform: 'translateY(0px) scale(1)', opacity: 1 },
        ],
        { duration: ms(360), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
  }

  // 4. Archetype-specific Attack Choreography (Slash / Shot / AoE / Pull / Push)
  const activeVfx: SkillVfxArchetype | null =
    activeEv && activeEv.type === 'active_use'
      ? classifyActiveVfx(
          activeEv.cardId,
          activeEv.kind,
          activeEv.fromX,
          activeEv.fromY,
          activeEv.toX,
          activeEv.toY,
        )
      : null;

  const spawnSlashFx = (cx: number, cy: number, size: number, heavy: boolean) => {
    const r = size * (heavy ? 0.56 : 0.44);
    // Bold woodblock diagonal crescent slash + ink shadow + amber core
    addSvgEl(svg, 'path', {
      d: `M ${cx - r} ${cy - r * 0.72} Q ${cx + r * 0.14} ${cy - r * 0.12} ${cx + r} ${cy + r * 0.78}`,
      stroke: '#171a2e',
      'stroke-width': heavy ? 11 : 8,
      class: 'fx-slash-arc',
    });
    addSvgEl(svg, 'path', {
      d: `M ${cx - r} ${cy - r * 0.72} Q ${cx + r * 0.14} ${cy - r * 0.12} ${cx + r} ${cy + r * 0.78}`,
      stroke: '#e2553f',
      'stroke-width': heavy ? 7 : 5,
      class: 'fx-slash-arc',
    });
    addSvgEl(svg, 'path', {
      d: `M ${cx - r * 0.78} ${cy - r * 0.55} Q ${cx + r * 0.1} ${cy - r * 0.1} ${cx + r * 0.8} ${cy + r * 0.6}`,
      stroke: '#f2b648',
      'stroke-width': heavy ? 2.6 : 2,
      class: 'fx-slash-arc',
    });
    if (heavy) {
      addSvgEl(svg, 'path', {
        d: `M ${cx + r * 0.85} ${cy - r * 0.65} Q ${cx - r * 0.08} ${cy + r * 0.05} ${cx - r * 0.85} ${cy + r * 0.68}`,
        stroke: '#e2553f',
        'stroke-width': 4.5,
        class: 'fx-slash-arc',
      });
    }
  };

  const spawnShotFx = (
    ax: number,
    ay: number,
    tx: number,
    ty: number,
    cellSize: number,
    isPull: boolean,
  ) => {
    // Muzzle ring
    addSvgEl(svg, 'circle', {
      cx: ax,
      cy: ay,
      r: cellSize * 0.24,
      stroke: isPull ? '#f2b648' : '#e2553f',
      class: 'fx-ring',
    });
    // Trajectory beam
    addSvgEl(svg, 'line', {
      x1: ax,
      y1: ay,
      x2: tx,
      y2: ty,
      stroke: '#171a2e',
      'stroke-width': 8,
      'stroke-dasharray': isPull ? '8 5' : 'none',
      class: 'fx-trail-line',
    });
    addSvgEl(svg, 'line', {
      x1: ax,
      y1: ay,
      x2: tx,
      y2: ty,
      stroke: isPull ? '#f2b648' : '#e2553f',
      'stroke-width': 4.5,
      'stroke-dasharray': isPull ? '8 5' : 'none',
      class: 'fx-trail-line',
    });
    // Flying woodblock bolt element
    const angle = (Math.atan2(ty - ay, tx - ax) * 180) / Math.PI;
    const bolt = document.createElement('div');
    bolt.className = `fx-shot-bolt ${isPull ? 'is-pull' : ''}`;
    bolt.style.left = `${ax}px`;
    bolt.style.top = `${ay}px`;
    fxLayer.appendChild(bolt);
    trackAnim(
      bolt,
      [
        { transform: `translate(-50%, -50%) rotate(${angle}deg) scale(0.7)`, opacity: 1 },
        {
          transform: `translate(${tx - ax}px, ${ty - ay}px) translate(-50%, -50%) rotate(${angle}deg) scale(1.15)`,
          opacity: 1,
          offset: 0.85,
        },
        {
          transform: `translate(${tx - ax}px, ${ty - ay}px) translate(-50%, -50%) rotate(${angle}deg) scale(0.4)`,
          opacity: 0,
        },
      ],
      { duration: ms(220), easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' },
    );
    scheduleAnimTimer(() => bolt.remove(), ms(260));
    // Impact starburst polygon
    const sr = cellSize * 0.34;
    const pts: string[] = [];
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? sr : sr * 0.44;
      pts.push(`${(tx + Math.cos(ang) * rad).toFixed(1)},${(ty + Math.sin(ang) * rad).toFixed(1)}`);
    }
    addSvgEl(svg, 'polygon', {
      points: pts.join(' '),
      fill: '#f2b648',
      stroke: '#e2553f',
      'stroke-width': 2.5,
      class: 'fx-burst-poly',
    });
  };

  const spawnAoeBurstAt = (cx: number, cy: number, size: number) => {
    const r = size * 0.46;
    const pts: string[] = [];
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI) / 6;
      const rad = i % 2 === 0 ? r : r * 0.56;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    addSvgEl(svg, 'polygon', {
      points: pts.join(' '),
      fill: 'rgba(226, 85, 63, 0.42)',
      stroke: '#f2b648',
      'stroke-width': 3,
      class: 'fx-burst-poly',
    });
    addSvgEl(svg, 'circle', {
      cx,
      cy,
      r: size * 0.44,
      stroke: '#e2553f',
      class: 'fx-ring',
    });
  };

  if (hasActiveAttack && activeEv && activeEv.type === 'active_use' && activeEv.toX !== undefined && activeEv.toY !== undefined) {
    const attackerX = isRush && moveEv && moveEv.type === 'move' ? moveEv.toX : activeEv.fromX;
    const attackerY = isRush && moveEv && moveEv.type === 'move' ? moveEv.toY : activeEv.fromY;
    const aPos = getCellCenter(boardEl, attackerX, attackerY);
    const tPos = getCellCenter(boardEl, activeEv.toX, activeEv.toY);
    const aEl = boardEl.querySelector(`.piece-wrap[data-uid="${activeEv.uid}"]`) as HTMLElement | null;

    if (aPos && tPos) {
      const vx = tPos.cx - aPos.cx;
      const vy = tPos.cy - aPos.cy;
      const dist = Math.hypot(vx, vy) || 1;
      const lungeDist = activeVfx === 'shot' ? Math.min(12, dist * 0.16) : Math.min(26, dist * 0.38);
      const lx = (vx / dist) * lungeDist;
      const ly = (vy / dist) * lungeDist;
      const lungeDelay = isRush ? ms(290) : ms(110);

      if (aEl) {
        aEl.classList.add('anim-acting');
        scheduleAnimTimer(() => aEl.classList.remove('anim-acting'), lungeDelay + ms(340));
        trackAnim(
          aEl,
          [
            { transform: 'translate(0px, 0px) scale(1)' },
            { transform: `translate(${lx}px, ${ly}px) scale(1.11)`, offset: 0.42 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          {
            duration: ms(280),
            delay: lungeDelay,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          },
        );
      }

      const cellSize = Math.min(tPos.w, tPos.h);
      const maxDmg = dmgEvents.reduce(
        (mx, d) => (d.type === 'damage' ? Math.max(mx, d.amount) : mx),
        0,
      );

      scheduleAnimTimer(() => {
        if (activeVfx === 'aoe') {
          // Wide explosion across the entire target horizontal row (x=0..2) for spicy_thali chougou
          const fy = activeEv.toY!;
          for (let cxCell = 0; cxCell < BOARD_W; cxCell++) {
            const cPos = getCellCenter(boardEl, cxCell, fy);
            if (cPos) spawnAoeBurstAt(cPos.cx, cPos.cy, Math.min(cPos.w, cPos.h));
          }
          spawnFxTag(fxLayer, tPos.cx, tPos.cy - 12, '横列焼き', 'push');
        } else if (activeVfx === 'shot' || activeVfx === 'pull') {
          spawnShotFx(aPos.cx, aPos.cy, tPos.cx, tPos.cy, cellSize, activeVfx === 'pull');
        } else {
          // Melee slash / rush / push strike / seal strike
          spawnSlashFx(tPos.cx, tPos.cy, cellSize, maxDmg >= 3);
          addSvgEl(svg, 'circle', {
            cx: tPos.cx,
            cy: tPos.cy,
            r: cellSize * 0.36,
            stroke: '#e2553f',
            class: 'fx-ring',
          });
        }
      }, lungeDelay + ms(70));
    }
  }

  // 4b. Passive AoE (ター角 center row wave)
  const taakakuPassive = events.find(
    (e) => e.type === 'passive_trigger' && e.cardId === 'taakaku',
  );
  if (taakakuPassive) {
    scheduleAnimTimer(() => {
      for (let x = 0; x < BOARD_W; x++) {
        const cPos = getCellCenter(boardEl, x, CENTER_ROW);
        if (cPos) spawnAoeBurstAt(cPos.cx, cPos.cy, Math.min(cPos.w, cPos.h) * 0.85);
      }
    }, ms(140));
  }

  // 4c. Special Non-Attack / Status Archetype FX (Curry Transform, Sasaki Count, Seal, Trap, Charge, Kekkai Block)
  for (const ev of events) {
    if (ev.type === 'curry_transform') {
      const uCur = ui.game.units.find((u) => u.uid === ev.uid);
      const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
      const el = boardEl.querySelector(`.piece-wrap[data-uid="${ev.uid}"]`) as HTMLElement | null;
      if (pos) {
        const size = Math.min(pos.w, pos.h);
        scheduleAnimTimer(() => {
          // Golden-amber woodblock sunburst + double halo + steam waves
          const pts: string[] = [];
          for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8;
            const rad = i % 2 === 0 ? size * 0.56 : size * 0.32;
            pts.push(`${(pos.cx + Math.cos(ang) * rad).toFixed(1)},${(pos.cy + Math.sin(ang) * rad).toFixed(1)}`);
          }
          addSvgEl(svg, 'polygon', {
            points: pts.join(' '),
            fill: 'rgba(242, 182, 72, 0.52)',
            stroke: '#e2553f',
            'stroke-width': 2.5,
            class: 'fx-burst-poly',
          });
          addSvgEl(svg, 'circle', {
            cx: pos.cx,
            cy: pos.cy,
            r: size * 0.48,
            stroke: '#f2b648',
            class: 'fx-ring',
          });
          spawnFxTag(
            fxLayer,
            pos.cx,
            pos.cy - 14,
            ev.fullHeal ? 'カレー変身・全回復！' : 'カレー変身！',
            'transform',
          );
        }, ms(120));
      }
      if (el) {
        trackAnim(
          el,
          [
            { transform: 'scale(0.82)', filter: 'brightness(1.4) drop-shadow(0 0 12px #f2b648)' },
            { transform: 'scale(1.22)', filter: 'brightness(1.6) drop-shadow(0 0 14px #e2553f)', offset: 0.48 },
            { transform: 'scale(1)', filter: 'none' },
          ],
          { duration: ms(520), delay: ms(80), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    } else if (ev.type === 'sasaki_count') {
      const uCur =
        ui.game.units.find((u) => u.uid === ev.uid) ??
        prevUnits.find((u) => u.uid === ev.uid);
      const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
      if (pos) {
        const size = Math.min(pos.w, pos.h);
        scheduleAnimTimer(() => {
          addSvgEl(svg, 'circle', {
            cx: pos.cx,
            cy: pos.cy,
            r: size * 0.44,
            stroke: '#f2b648',
            class: 'fx-ring',
          });
          addSvgEl(svg, 'circle', {
            cx: pos.cx,
            cy: pos.cy,
            r: size * 0.28,
            stroke: '#e2553f',
            class: 'fx-ring',
          });
          const dots = '●'.repeat(ev.count) + '○'.repeat(Math.max(0, 3 - ev.count));
          spawnFxTag(
            fxLayer,
            pos.cx,
            pos.cy - 16,
            ev.count >= 3 ? `特殊勝利 ${dots}` : `中央 ${dots}`,
            'sasaki',
          );
        }, ms(140));
      }
    } else if (ev.type === 'status') {
      const uCur = ui.game.units.find((u) => u.uid === ev.uid);
      const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
      if (pos) {
        const size = Math.min(pos.w, pos.h);
        scheduleAnimTimer(() => {
          if (ev.status === 'charged') {
            addSvgEl(svg, 'circle', {
              cx: pos.cx,
              cy: pos.cy,
              r: size * 0.42,
              stroke: '#f2b648',
              class: 'fx-ring',
            });
            spawnFxTag(fxLayer, pos.cx, pos.cy - 10, '溜め完了', 'warp');
          } else {
            // Seal / BuffSeal / MoveLock ink X-bars
            const r = size * 0.34;
            const col = ev.status === 'buffSealed' ? '#6cc8bd' : '#e2553f';
            addSvgEl(svg, 'line', {
              x1: pos.cx - r,
              y1: pos.cy - r,
              x2: pos.cx + r,
              y2: pos.cy + r,
              stroke: '#171a2e',
              'stroke-width': 7,
              class: 'fx-seal-bar',
            });
            addSvgEl(svg, 'line', {
              x1: pos.cx + r,
              y1: pos.cy - r,
              x2: pos.cx - r,
              y2: pos.cy + r,
              stroke: col,
              'stroke-width': 4,
              class: 'fx-seal-bar',
            });
            const label =
              ev.status === 'sealed' ? '効果封じ' : ev.status === 'buffSealed' ? '強化封じ' : '移動不可';
            spawnFxTag(fxLayer, pos.cx, pos.cy + 14, label, 'seal');
          }
        }, ms(180));
      }
    } else if (ev.type === 'trap_set' || ev.type === 'trap_trigger') {
      const pos = getCellCenter(boardEl, ev.x, ev.y);
      if (pos) {
        const r = Math.min(pos.w, pos.h) * 0.36;
        const isTrig = ev.type === 'trap_trigger';
        scheduleAnimTimer(() => {
          for (const ox of [-r * 0.6, 0, r * 0.6]) {
            addSvgEl(svg, 'line', {
              x1: pos.cx + ox,
              y1: pos.cy - r,
              x2: pos.cx + ox,
              y2: pos.cy + r,
              stroke: isTrig ? '#e2553f' : '#171a2e',
              'stroke-width': isTrig ? 4 : 3,
              class: 'fx-seal-bar',
            });
          }
          addSvgEl(svg, 'rect', {
            x: pos.cx - r,
            y: pos.cy - r,
            width: r * 2,
            height: r * 2,
            fill: 'none',
            stroke: isTrig ? '#f2b648' : '#e2553f',
            'stroke-width': 3,
            class: 'fx-seal-bar',
          });
          spawnFxTag(fxLayer, pos.cx, pos.cy - 12, isTrig ? '罠発動！' : '罠設置', 'trap');
        }, ms(isTrig ? 80 : 140));
      }
    } else if (ev.type === 'kekkai_block') {
      const uCur = ui.game.units.find((u) => u.uid === ev.uid);
      const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
      if (pos) {
        const r = Math.min(pos.w, pos.h) * 0.42;
        scheduleAnimTimer(() => {
          addSvgEl(svg, 'circle', {
            cx: pos.cx,
            cy: pos.cy,
            r,
            stroke: '#6cc8bd',
            class: 'fx-ring',
          });
          spawnFxTag(fxLayer, pos.cx, pos.cy - 10, '結界防護', 'swap');
        }, ms(140));
      }
    }
  }

  // 5. Push & Pull smooth slide (combined with impact shake so target visibly gets hit THEN slides!)
  const pushedUids = new Set<string>();
  for (const pev of pushEvents) {
    if (pev.type !== 'push') continue;
    pushedUids.add(pev.uid);
    const from = getCellCenter(boardEl, pev.fromX, pev.fromY);
    const to = getCellCenter(boardEl, pev.toX, pev.toY);
    const el = boardEl.querySelector(`.piece-wrap[data-uid="${pev.uid}"]`) as HTMLElement | null;
    if (from && to && el) {
      const dx = from.cx - to.cx;
      const dy = from.cy - to.cy;
      const isPull = pev.kind === 'pull';
      el.classList.add('anim-moving');
      scheduleAnimTimer(() => el.classList.remove('anim-moving'), ms(720));

      trackAnim(
        el,
        [
          { transform: `translate(${dx}px, ${dy}px) scale(1)` },
          { transform: `translate(${dx}px, ${dy}px) scale(1)`, offset: 0.24 },
          { transform: `translate(${dx - 7}px, ${dy}px) scale(1.03)`, offset: 0.34 },
          { transform: `translate(${dx + 7}px, ${dy}px) scale(1.03)`, offset: 0.44 },
          { transform: `translate(${dx}px, ${dy}px) scale(1.06)`, offset: 0.52 },
          { transform: 'translate(0px, 0px) scale(0.95)', offset: 0.9 },
          { transform: 'translate(0px, 0px) scale(1)' },
        ],
        {
          duration: ms(660),
          easing: isPull ? 'cubic-bezier(0.34, 1.32, 0.64, 1)' : 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'backwards',
        },
      );

      scheduleAnimTimer(() => {
        addSvgEl(svg, 'line', {
          x1: from.cx,
          y1: from.cy,
          x2: to.cx,
          y2: to.cy,
          stroke: isPull ? '#f2b648' : '#e2553f',
          'stroke-width': 5,
          class: 'fx-trail-line',
        });
        spawnFxTag(
          fxLayer,
          (from.cx + to.cx) / 2,
          (from.cy + to.cy) / 2,
          isPull ? '引寄' : '押出',
          isPull ? 'pull' : 'push',
        );
      }, ms(260));
    }
  }

  // 6. Swap curved crossing arcs (佐々木の名札)
  if (swapEv && swapEv.type === 'swap') {
    const posA = getCellCenter(boardEl, swapEv.ax, swapEv.ay);
    const posB = getCellCenter(boardEl, swapEv.bx, swapEv.by);
    const elA = boardEl.querySelector(`.piece-wrap[data-uid="${swapEv.uidA}"]`) as HTMLElement | null;
    const elB = boardEl.querySelector(`.piece-wrap[data-uid="${swapEv.uidB}"]`) as HTMLElement | null;
    if (posA && posB) {
      const vx = posB.cx - posA.cx;
      const vy = posB.cy - posA.cy;
      const len = Math.hypot(vx, vy) || 1;
      const px = -vy / len;
      const py = vx / len;
      const amp = Math.min(34, Math.max(18, len * 0.24));

      const ctrl1x = (posA.cx + posB.cx) / 2 + px * amp;
      const ctrl1y = (posA.cy + posB.cy) / 2 + py * amp;
      const ctrl2x = (posA.cx + posB.cx) / 2 - px * amp;
      const ctrl2y = (posA.cy + posB.cy) / 2 - py * amp;

      addSvgEl(svg, 'path', {
        d: `M ${posB.cx} ${posB.cy} Q ${ctrl1x} ${ctrl1y} ${posA.cx} ${posA.cy}`,
        stroke: '#6cc8bd',
        'stroke-width': 4,
        class: 'fx-trail-line',
      });
      addSvgEl(svg, 'path', {
        d: `M ${posA.cx} ${posA.cy} Q ${ctrl2x} ${ctrl2y} ${posB.cx} ${posB.cy}`,
        stroke: '#f2b648',
        'stroke-width': 4,
        class: 'fx-trail-line',
      });
      spawnFxTag(fxLayer, (posA.cx + posB.cx) / 2, (posA.cy + posB.cy) / 2, '位置入替', 'swap');

      if (elA) {
        elA.classList.add('anim-moving');
        scheduleAnimTimer(() => elA.classList.remove('anim-moving'), ms(620));
        trackAnim(
          elA,
          [
            { transform: `translate(${vx}px, ${vy}px) scale(1)` },
            { transform: `translate(${vx * 0.5 + px * amp}px, ${vy * 0.5 + py * amp}px) scale(1.13)`, offset: 0.5 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          { duration: ms(500), delay: ms(80), easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
      }
      if (elB) {
        elB.classList.add('anim-moving');
        scheduleAnimTimer(() => elB.classList.remove('anim-moving'), ms(620));
        trackAnim(
          elB,
          [
            { transform: `translate(${-vx}px, ${-vy}px) scale(1)` },
            { transform: `translate(${-vx * 0.5 - px * amp}px, ${-vy * 0.5 - py * amp}px) scale(1.13)`, offset: 0.5 },
            { transform: 'translate(0px, 0px) scale(1)' },
          ],
          { duration: ms(500), delay: ms(80), easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
      }
    }
  }

  // 7. Hit Juice: Subtle Board Shake + Piece Flash + Hit-Shake + Defeat Woodblock Splinters
  const hitDelay = isRush ? ms(360) : hasActiveAttack ? ms(190) : 0;
  if (dmgEvents.length > 0) {
    const hasHeavyOrKill = dmgEvents.some(
      (d) => d.type === 'damage' && (d.amount >= 3 || d.destroyed),
    );
    const amp = hasHeavyOrKill ? 4.2 : 2.6;
    trackAnim(
      boardEl,
      [
        { transform: 'translate(0px, 0px)' },
        { transform: `translate(${-amp}px, ${amp * 0.45}px)`, offset: 0.22 },
        { transform: `translate(${amp}px, ${-amp * 0.45}px)`, offset: 0.46 },
        { transform: `translate(${-amp * 0.55}px, ${amp * 0.25}px)`, offset: 0.72 },
        { transform: 'translate(0px, 0px)' },
      ],
      { duration: ms(hasHeavyOrKill ? 230 : 170), delay: hitDelay, easing: 'ease-out' },
    );
  }

  for (const dev of dmgEvents) {
    if (dev.type !== 'damage') continue;
    const pos = getCellCenter(boardEl, dev.x, dev.y);
    const el = boardEl.querySelector(`.piece-wrap[data-uid="${dev.uid}"]`) as HTMLElement | null;

    // Brief high-contrast piece flash on hit
    if (el && !dev.destroyed) {
      scheduleAnimTimer(() => {
        el.classList.add('piece-hit-flash');
        scheduleAnimTimer(() => el.classList.remove('piece-hit-flash'), ms(220));
      }, hitDelay);
    }

    // Hit shake for surviving non-pushed pieces
    if (!dev.destroyed && !pushedUids.has(dev.uid) && el) {
      trackAnim(
        el,
        [
          { transform: 'translateX(0px)' },
          { transform: 'translateX(-8px)', filter: 'drop-shadow(0 0 9px #e2553f)', offset: 0.22 },
          { transform: 'translateX(8px)', filter: 'drop-shadow(0 0 9px #e2553f)', offset: 0.48 },
          { transform: 'translateX(-5px)', offset: 0.74 },
          { transform: 'translateX(0px)' },
        ],
        { duration: ms(340), delay: hitDelay, easing: 'ease-out' },
      );
    }

    // Defeat shatter splinters (woodblock shards flying outward on destroy)
    if (dev.destroyed && pos) {
      scheduleAnimTimer(() => {
        const shardSpecs = [
          { dx: -32, dy: -26, rot: -68, tone: 'wood' },
          { dx: 30, dy: -28, rot: 74, tone: 'vermilion' },
          { dx: -38, dy: 6, rot: -115, tone: 'night' },
          { dx: 36, dy: 10, rot: 98, tone: 'wood' },
          { dx: -22, dy: 30, rot: -52, tone: 'amber' },
          { dx: 24, dy: 28, rot: 64, tone: 'vermilion' },
          { dx: 0, dy: -36, rot: 35, tone: 'wood' },
        ];
        for (const s of shardSpecs) {
          const shard = document.createElement('span');
          shard.className = `fx-splinter tone-${s.tone}`;
          shard.style.left = `${pos.cx}px`;
          shard.style.top = `${pos.cy}px`;
          fxLayer.appendChild(shard);
          trackAnim(
            shard,
            [
              { transform: 'translate(-50%, -50%) scale(1.1) rotate(0deg)', opacity: 1 },
              {
                transform: `translate(calc(-50% + ${s.dx}px), calc(-50% + ${s.dy}px)) scale(0.45) rotate(${s.rot}deg)`,
                opacity: 0,
              },
            ],
            { duration: ms(520), easing: 'cubic-bezier(0.16, 0.85, 0.35, 1)' },
          );
          scheduleAnimTimer(() => shard.remove(), ms(560));
        }
      }, hitDelay + ms(90));
    }
  }

  // 8. Heal luminous rings + rising woodblock "+" cross particles
  for (const hev of healEvents) {
    if (hev.type !== 'heal') continue;
    const pos = getCellCenter(boardEl, hev.x, hev.y);
    if (pos) {
      scheduleAnimTimer(() => {
        addSvgEl(svg, 'circle', {
          cx: pos.cx,
          cy: pos.cy,
          r: Math.min(pos.w, pos.h) * 0.38,
          stroke: '#6cc8bd',
          class: 'fx-ring',
        });
        addSvgEl(svg, 'circle', {
          cx: pos.cx,
          cy: pos.cy,
          r: Math.min(pos.w, pos.h) * 0.24,
          stroke: '#f2b648',
          class: 'fx-ring',
        });
        for (const [ox, oy, delay] of [
          [-16, 6, 0],
          [16, 2, 70],
          [0, -10, 120],
        ]) {
          const cross = document.createElement('span');
          cross.className = 'fx-heal-plus';
          cross.textContent = '+';
          cross.style.left = `${pos.cx + ox}px`;
          cross.style.top = `${pos.cy + oy}px`;
          fxLayer.appendChild(cross);
          trackAnim(
            cross,
            [
              { transform: 'translate(-50%, 0px) scale(0.7)', opacity: 0 },
              { transform: 'translate(-50%, -14px) scale(1.15)', opacity: 1, offset: 0.35 },
              { transform: 'translate(-50%, -32px) scale(0.85)', opacity: 0 },
            ],
            { duration: ms(520), delay: ms(delay), easing: 'ease-out' },
          );
          scheduleAnimTimer(() => cross.remove(), ms(560 + delay));
        }
      }, ms(140));
    }
  }

  // 9. Large Pop-up Damage & Heal Numbers on dedicated top layer (never clipped or obscured by cut-ins)
  if (popLayer && wrapEl && (dmgEvents.length > 0 || healEvents.length > 0)) {
    popLayer.innerHTML = '';

    interface AggDmg {
      uid: string;
      x: number;
      y: number;
      amount: number;
      destroyed: boolean;
      isErosion: boolean;
      isTrap: boolean;
    }
    const aggDmg = new Map<string, AggDmg>();
    for (const dev of dmgEvents) {
      if (dev.type !== 'damage') continue;
      const cur = aggDmg.get(dev.uid);
      const isTrapSource = dev.source === 'ゆ虐の檻' || dev.source === '給食のカレーのにおいがする廊下';
      if (cur) {
        cur.amount += dev.amount;
        cur.destroyed = cur.destroyed || dev.destroyed;
        cur.isErosion = cur.isErosion || dev.source === '侵食';
        cur.isTrap = cur.isTrap || isTrapSource;
      } else {
        aggDmg.set(dev.uid, {
          uid: dev.uid,
          x: dev.x,
          y: dev.y,
          amount: dev.amount,
          destroyed: dev.destroyed,
          isErosion: dev.source === '侵食',
          isTrap: isTrapSource,
        });
      }
    }

    interface AggHeal {
      uid: string;
      x: number;
      y: number;
      amount: number;
    }
    const aggHeal = new Map<string, AggHeal>();
    for (const hev of healEvents) {
      if (hev.type !== 'heal') continue;
      const cur = aggHeal.get(hev.uid);
      if (cur) {
        cur.amount += hev.amount;
      } else {
        aggHeal.set(hev.uid, {
          uid: hev.uid,
          x: hev.x,
          y: hev.y,
          amount: hev.amount,
        });
      }
    }

    const baseDmgDelay = isRush
      ? ms(240)
      : hasActiveAttack
        ? ms(110)
        : swapEv
          ? ms(160)
          : events.some((e) => e.type === 'trap_trigger')
            ? ms(110)
            : ms(50);

    const baseHealDelay = swapEv
      ? ms(160)
      : activeEv?.type === 'active_use' && activeEv.kind === 'heal'
        ? ms(110)
        : ms(60);

    const popDur = ms(1180);

    for (const d of aggDmg.values()) {
      const pos = getCellCenterInWrap(wrapEl, boardEl, d.x, d.y);
      if (!pos) continue;
      const alsoHealed = aggHeal.has(d.uid);
      const topRowNudge = d.y === 0 ? 10 : 0;
      const yOffset = (alsoHealed ? 16 : -4) + topRowNudge;
      const tag = d.destroyed
        ? '撃破'
        : d.isErosion
          ? '侵食'
          : d.isTrap
            ? '罠'
            : d.amount >= 3
              ? '強撃'
              : undefined;
      spawnCombatPop(popLayer, pos.cx, pos.cy + yOffset, {
        kind: 'dmg',
        amount: d.amount,
        tag,
        heavy: d.amount >= 3 || d.destroyed,
        isErosion: d.isErosion,
        isDestroyed: d.destroyed,
        delayMs: baseDmgDelay,
        durMs: popDur,
      });
    }

    for (const h of aggHeal.values()) {
      const pos = getCellCenterInWrap(wrapEl, boardEl, h.x, h.y);
      if (!pos) continue;
      const alsoDamaged = aggDmg.has(h.uid);
      const topRowNudge = h.y === 0 ? 10 : 0;
      const yOffset = (alsoDamaged ? -18 : -4) + topRowNudge;
      spawnCombatPop(popLayer, pos.cx, pos.cy + yOffset, {
        kind: 'heal',
        amount: h.amount,
        tag: '回復',
        heavy: h.amount >= 2,
        delayMs: baseHealDelay,
        durMs: popDur,
      });
    }
  }

  // Clean up SVG trails after choreography ends
  scheduleAnimTimer(() => {
    if (svg.parentNode) svg.innerHTML = '';
  }, ms(920));
}

function sidePickedOwner(state: GameState, cardId: string): Side | null {
  if (state.picks.A.includes(cardId)) return 'A';
  if (!state.pool.includes(cardId) && state.picks.B.includes(cardId)) return 'B';
  return null;
}

function getInspectedUnit(): UnitState | undefined {
  if (ui.selectedUnitUid) {
    const u = ui.game.units.find((x) => x.uid === ui.selectedUnitUid && x.hp > 0);
    if (u) return u;
  }
  if (ui.inspectedUnitUid) {
    return ui.game.units.find((x) => x.uid === ui.inspectedUnitUid);
  }
  return undefined;
}

function getWinReasonDescription(st: GameState): { short: string; detail: string } {
  const me = localSide();
  const detail: WinDetail = st.winDetail || st.winReason || 'annihilation';
  if (st.winner === 'draw') {
    if (detail === 'erosion') {
      return { short: '侵食による両軍全滅', detail: '決着理由：侵食ペナルティによる両軍同時全滅' };
    }
    if (detail === 'turn_limit') {
      return { short: '上限ターン到達', detail: '決着理由：上限ターン（200手）到達による引き分け' };
    }
    return { short: '両軍同時全滅（相打ち）', detail: '決着理由：両軍の残りユニットが同時に全滅' };
  }

  if (detail === 'sasaki') {
    return {
      short: '特殊勝利（佐々木カウント3）',
      detail: '決着理由：特殊勝利（佐々木強さ議論スレが中央列で3回手番終了）',
    };
  }
  if (detail === 'erosion') {
    return {
      short: '侵食ペナルティ決着',
      detail:
        st.winner === me
          ? '決着理由：侵食ペナルティにより敵軍ユニットが全滅'
          : '決着理由：侵食ペナルティにより自軍ユニットが全滅',
    };
  }
  if (detail === 'trap') {
    return {
      short: '罠撃破による決着',
      detail: '決着理由：罠のダメージで最終ユニット撃破',
    };
  }
  if (detail === 'kills') {
    return {
      short: '規定体数撃破',
      detail: `決着理由：規定撃破数（${st.killsToWin}体破壊戦）に到達`,
    };
  }
  const loser: Side | null = st.winner === 'A' ? 'B' : st.winner === 'B' ? 'A' : null;
  const lostWithReserve = loser !== null && st.reserve[loser] !== null;
  return {
    short:
      st.winner === me
        ? lostWithReserve
          ? '相手盤面全滅（控え残し）'
          : '相手ユニット全滅'
        : lostWithReserve
          ? '自軍盤面全滅（控え残し）'
          : '自軍ユニット全滅',
    detail:
      st.winner === me
        ? lostWithReserve
          ? '決着理由：相手が控え未出撃のまま盤面の2体を全滅させた'
          : '決着理由：敵軍ユニットを全滅させた'
        : lostWithReserve
          ? '決着理由：控え未出撃のまま自軍盤面の2体が全滅した'
          : '決着理由：自軍ユニットが全滅した',
  };
}

// ===== RENDER HELPERS =====

function renderHeader(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const storyEp = getActiveStoryEpisode();
  const oppLabel = opponentShortLabel();
  const myAlive = aliveUnits(st, me).length;
  const oppAlive = aliveUnits(st, opp).length;

  let phaseText = '';
  let erosionCls = '';
  if (st.phase === 'draft') {
    phaseText = st.pickTurn === me ? 'ドラフト：あなた' : `ドラフト：${oppLabel}思考中`;
  } else if (st.phase === 'place') {
    phaseText =
      st.placeTurn === me
        ? `初期配置（${st.battleFirst === me ? '後出し' : '先配置'}）`
        : `初期配置：${oppLabel}`;
  } else if (st.phase === 'battle') {
    const turnTag = st.turnSide === me ? 'あなたの手番' : `${oppLabel}の手番`;
    phaseText = `第${st.round}巡・${turnTag}`;
    if (st.round >= 12) erosionCls = 'erosion-active';
  } else {
    phaseText =
      st.winner === 'draw'
        ? `決着：引き分け（${st.turnCount}手）`
        : `決着：${st.winner === me ? 'あなた勝利' : `${oppLabel}勝利`}（${st.turnCount}手）`;
  }

  const renderSidePips = (side: Side) => {
    const clsSide = side === opp ? 'enemy' : 'player';
    if (st.phase === 'draft') {
      const picked = st.picks[side].length;
      return [0, 1, 2]
        .map((i) => `<span class="pip ${clsSide} ${i < picked ? 'alive' : 'dead'}"></span>`)
        .join('');
    }
    const alive = side === opp ? oppAlive : myAlive;
    const hasReserve = st.reserve[side] !== null ? 1 : 0;
    return [0, 1, 2]
      .map((i) => {
        const stateCls = i < alive ? 'alive' : i < alive + hasReserve ? 'reserve' : 'dead';
        return `<span class="pip ${clsSide} ${stateCls}"></span>`;
      })
      .join('');
  };

  const enemyPips = renderSidePips(opp);
  const playerPips = renderSidePips(me);
  const bo3Series =
    isOnlineMode() && ui.online.series && ui.online.series.matchFormat === 'bo3'
      ? ui.online.series
      : null;
  const bo3Score = bo3Series ? formatSeriesScoreFromPerspective(bo3Series, me) : null;
  const bo3PillHtml =
    bo3Series && bo3Score
      ? `<span class="bo3-score-pill" data-bo3-score="1" title="BO3（2本先取）現在スコア">BO3 第${bo3Series.gameNumber}戦 ${bo3Score.compact}${bo3Series.draws > 0 ? ` 引${bo3Series.draws}` : ''}</span>`
      : '';
  const brandSub = isOnlineMode()
    ? `オンライン・${ui.online.role === 'host' ? 'ホスト' : 'ゲスト'} [${ui.online.roomCode}]${bo3Series && bo3Score ? ` ・ BO3 第${bo3Series.gameNumber}戦(${bo3Score.withDraws})` : ''}`
    : isChallengeMode() && ui.challengeRuntime
      ? `詰将棋 ${ui.challengeRuntime.puzzle.id.toUpperCase()}・${CHALLENGE_DIFFICULTY_META[ui.challengeRuntime.puzzle.difficulty].label}（${ui.challengeRuntime.puzzle.maxPlayerMoves}手詰め）`
      : isTutorialDojoMode() && getActiveTutorialLesson()
        ? `チュートリアル道場・${getActiveTutorialLesson()!.badge} ${getActiveTutorialLesson()!.title}`
        : isArcadeMode() && ui.arcadeActiveMatchStage
          ? `連戦${ui.arcadeActiveMatchStage.stage}戦目・${ui.arcadeActiveMatchStage.persona.name}（${ui.arcadeActiveMatchStage.expansionShortLabel}${ui.arcadeActiveMatchStage.killsToWin === 2 ? '・2体戦' : ''}）`
          : storyEp
            ? `${getStoryArcMeta(storyEp.arc).epPrefix ? `${getStoryArcMeta(storyEp.arc).epPrefix} ` : ''}${storyEp.numeral}・${storyEp.opponentShort}戦`
            : `宿場番付合戦 ${APP_VERSION}`;

  const backShortcutBtn = isChallengeMode()
    ? `<button class="icon-btn" data-action="open-challenge-select" title="詰将棋一覧へ戻る">← 詰将棋一覧</button>`
    : isTutorialDojoMode()
      ? `<button class="icon-btn" data-action="open-tutorial-dojo" title="講座一覧へ戻る">← 講座一覧</button>`
      : '';

  return `
    <header class="top-header">
      <div class="brand-block">
        ${backShortcutBtn}
        <span class="brand-title">ターンタ</span>
        <span class="brand-sub">${escapeHtml(brandSub)}</span>
      </div>
      <div class="header-status">
        <span class="phase-pill ${erosionCls}">${escapeHtml(phaseText)}</span>
        ${bo3PillHtml}
        <span class="pips-group" title="敵軍 / 自軍 残り体数">
          <span class="pip-row">敵${enemyPips}</span>
          <span class="pip-row">己${playerPips}</span>
        </span>
      </div>
      <div class="header-actions">
        <button class="icon-btn ${ui.animSpeed === 'fast' ? 'active' : ''}" data-action="toggle-speed" title="演出速度切替">${ui.animSpeed === 'fast' ? '早送' : '標準'}</button>
        <button class="icon-btn" data-action="open-roster" title="両軍の取得カード一覧">札一覧</button>
        <button class="icon-btn" data-action="toggle-mute" title="BGM・効果音切替">${sfx.muted ? '音切' : '音入'}</button>
        <button class="icon-btn" data-action="open-settings" title="設定・新しい試合">設定</button>
      </div>
    </header>
  `;
}

function renderErosionHud(st: GameState): string {
  if (st.phase !== 'battle' && st.phase !== 'end') return '';
  const cd = getErosionCountdown(st.round);
  const pct = getErosionGaugePercent(st.round);
  const milestones = [
    { r: 12, label: '12R', pos: 52 },
    { r: 14, label: '14R', pos: 68 },
    { r: 16, label: '16R', pos: 84 },
    { r: 18, label: '18R', pos: 100 },
  ];

  const ticksHtml = milestones
    .map((m) => {
      const reached = st.round >= m.r;
      const isNext = !reached && cd.nextRound === m.r;
      const nextSoon = isNext && cd.roundsRemaining === 1;
      const cls = reached ? 'reached' : nextSoon ? 'next-soon' : isNext ? 'is-next' : '';
      const edgeCls = m.pos === 100 ? 'is-end' : '';
      return `<span class="erosion-gauge-tick ${cls} ${edgeCls}" style="left:${m.pos}%"></span>`;
    })
    .join('');

  const markersHtml = milestones
    .map((m) => {
      const reached = st.round >= m.r;
      const isNext = !reached && cd.nextRound === m.r;
      const nextSoon = isNext && cd.roundsRemaining === 1;
      const cls = reached ? 'reached' : nextSoon ? 'next-soon' : isNext ? 'is-next' : '';
      const posStyle = m.pos === 100 ? 'right:0' : `left:${m.pos}%`;
      const edgeCls = m.pos === 100 ? 'is-end' : '';
      return `<span class="erosion-step erosion-gauge-marker ${cls} ${edgeCls}" data-milestone="${m.r}" style="${posStyle}">${m.label}</span>`;
    })
    .join('');

  const isImminent = cd.urgent && cd.nextRound !== null;
  const tutHighlightEro =
    Boolean(getCurrentTutorialLine()?.highlightErosion) || ui.ep2ErosionWarningVisible;
  const hudCls = [
    'erosion-hud',
    cd.currentLevel === 1 ? 'lv-1' : cd.currentLevel === 2 ? 'lv-2' : '',
    isImminent ? 'is-imminent' : '',
    cd.urgent && cd.currentLevel === 0 ? 'urgent' : '',
    tutHighlightEro ? 'is-tut-highlight' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const fillCls =
    cd.currentLevel === 2
      ? 'is-lv2'
      : cd.currentLevel === 1
        ? 'is-lv1'
        : isImminent
          ? 'is-imminent'
          : 'is-calm';

  const nextScopeMap: Record<number, string> = {
    12: '最後列・侵食-1',
    14: '2列目へ侵食-1',
    16: '全15マス侵食-1',
    18: '全15マス侵食-2',
  };

  const cdPillHtml =
    cd.nextRound !== null && cd.roundsRemaining !== null
      ? `<span class="erosion-cd-pill ${isImminent ? 'is-imminent' : ''}">${
          isImminent ? `⚠ 次巡 ${cd.nextRound}R!` : `あと${cd.roundsRemaining}巡→${cd.nextRound}R`
        }</span>`
      : `<span class="erosion-cd-pill is-max">毎巡-2</span>`;

  const scopeIconHtml = renderErosionScopeIconSVG(cd.nextRound, cd.currentLevel);
  const descHtml =
    cd.nextRound !== null
      ? `${scopeIconHtml}<span>${escapeHtml(nextScopeMap[cd.nextRound] ?? cd.shortText)}</span>`
      : `${scopeIconHtml}<span>全15マス毎巡2ダメ</span>`;

  const roundReadout = st.round >= 18 ? `${st.round}R/MAX` : `${st.round}/18R`;

  return `
    <div class="${hudCls}" title="${escapeHtml(cd.nextSummary)}" data-erosion-round="${st.round}" data-erosion-pct="${pct.toFixed(1)}">
      <div class="erosion-hud-top">
        <div class="erosion-hud-left">
          <span class="erosion-stage-tag">${escapeHtml(cd.currentLabel)}</span>
          ${cdPillHtml}
          <span class="erosion-countdown-text">${descHtml}</span>
        </div>
        <span class="erosion-round-readout">${roundReadout}</span>
      </div>
      <div class="erosion-gauge-wrap" role="progressbar" aria-label="侵食進行ゲージ" aria-valuemin="0" aria-valuemax="18" aria-valuenow="${Math.min(st.round, 18)}">
        <div class="erosion-gauge-track">
          <div class="erosion-gauge-fill ${fillCls}" style="width:${pct.toFixed(2)}%"></div>
          ${ticksHtml}
          <span class="erosion-gauge-pip ${fillCls}" style="left:${pct.toFixed(2)}%"></span>
        </div>
        <div class="erosion-gauge-markers">
          <span class="erosion-gauge-origin">1R</span>
          ${markersHtml}
        </div>
      </div>
    </div>
  `;
}

function renderEp2ErosionWarningBar(): string {
  if (!ui.ep2ErosionWarningVisible || ui.activeStoryEpisodeId !== 2 || ui.game.phase !== 'battle') {
    return '';
  }
  return `
    <div class="tut-guide-bar kind-okami ep2-erosion-tip" data-ep2-erosion-warning="1" role="status" aria-live="polite">
      <div class="tut-guide-head">
        <div class="tut-guide-head-left">
          <span class="tut-speaker-pill kind-okami">女将</span>
          <span class="tut-step-pill ep2-erosion-tag">侵食予告・12R開始</span>
        </div>
        <div class="tut-guide-head-right">
          <button type="button" class="tut-skip-btn ep2-erosion-dismiss" data-action="dismiss-ep2-erosion-warning" title="吹き出しを閉じる">了解 ✕</button>
        </div>
      </div>
      <div class="tut-guide-body">${escapeHtml(EP2_EROSION_WARNING_TEXT)}</div>
    </div>
  `;
}

function renderTutorialGuideBar(st: GameState): string {
  if (!isEp1TutorialActive()) return '';

  const line = getCurrentTutorialLine();
  const isReading = isTutorialReadingDialogue();
  const totalLines = ui.tutorialLines.length;

  let stepLabel = '座学';
  if (st.phase === 'draft') {
    const pickNum = Math.min(6, st.picks.A.length + st.picks.B.length + 1);
    stepLabel = `ドラフト ${pickNum}/6`;
  } else if (st.phase === 'place') {
    stepLabel = '初期配置';
  } else if (st.phase === 'battle') {
    stepLabel = `手番 ${Math.min(19, st.turnCount + 1)}/19`;
  } else {
    stepLabel = '勝利！';
  }

  let goalHint: string | null = null;
  if (!isReading) {
    if (st.phase === 'place') {
      goalHint = getTutorialPlacementSubstep()?.hint ?? ui.tutorialActionHint;
    } else if (st.phase === 'battle' && st.turnSide === 'A') {
      const guide = getTutorialPlayerBattleGuide(st);
      if (guide) {
        if (guide.step.kind === 'DEPLOY') {
          goalHint = ui.deployMode
            ? '青緑に光る右端(C5)をタップで出撃'
            : guide.step.actionHint ?? '自控えをタップ';
        } else if (ui.selectedUnitUid === guide.actorUid) {
          goalHint =
            guide.step.kind === 'MOVE'
              ? '光る移動先マスをタップ'
              : '光る対象をタップ（または発動）';
        } else {
          goalHint = guide.step.actionHint ?? ui.tutorialActionHint;
        }
      }
    } else {
      goalHint = ui.tutorialActionHint;
    }
  }

  const speaker = line ? line.speaker : '案内';
  const kindCls = line ? `kind-${line.kind}` : 'kind-okami';
  const bodyText = line
    ? line.text
    : st.phase === 'draft'
      ? 'タナカが札を選んでいます…'
      : st.phase === 'place'
        ? 'タナカが初期配置を行っています…'
        : 'タナカの手番です…';

  const statusCueHtml = isReading
    ? `<span class="tut-next-pill" data-action="tut-next-line">次へ ${ui.tutorialLineIndex + 1}/${totalLines} ▾</span>`
    : goalHint
      ? `<span class="tut-goal-pill">▶ ${escapeHtml(goalHint)}</span>`
      : '';

  const replyHtml = line?.reply
    ? `<div class="tut-guide-reply">
         <span class="tut-reply-speaker">${escapeHtml(line.reply.speaker)}</span>
         <span class="tut-reply-text">${escapeHtml(line.reply.text)}</span>
       </div>`
    : '';

  return `
    <div class="tut-guide-bar ${kindCls} ${isReading ? 'is-reading' : 'is-acting'}"
         data-tut-guide="1"
         data-tut-reading="${isReading ? '1' : '0'}"
         ${isReading ? 'data-action="tut-next-line"' : ''}>
      <div class="tut-guide-head">
        <div class="tut-guide-head-left">
          <span class="tut-speaker-pill ${kindCls}">${escapeHtml(speaker)}</span>
          <span class="tut-step-pill">${escapeHtml(stepLabel)}</span>
        </div>
        <div class="tut-guide-head-right">
          ${statusCueHtml}
          <button type="button" class="tut-skip-btn" data-action="skip-tutorial" title="チュートリアルをスキップして結末会話へ">スキップ ▸▸</button>
        </div>
      </div>
      <div class="tut-guide-body">${escapeHtml(bodyText)}</div>
      ${replyHtml}
    </div>
  `;
}

function renderDraftRibbon(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const storyEp = getActiveStoryEpisode();
  const isFixedTut = Boolean(storyEp?.isFixedTutorial);
  const renderSlots = (side: Side) => {
    const picks = st.picks[side];
    return [0, 1, 2]
      .map((i) => {
        const cid = picks[i];
        if (!cid) {
          return `<div class="pick-slot">${i + 1}枠</div>`;
        }
        const c = getCard(cid);
        const focused = ui.draftFocusId === cid ? 'focused' : '';
        const enemyFixedCls = side === opp && storyEp && !isFixedTut ? 'is-enemy-fixed' : '';
        const sideCls = side === opp ? 'is-enemy-slot' : 'is-player-slot';
        return `
          <div class="pick-slot filled ${sideCls} ${enemyFixedCls} ${c.threat ? 'is-threat' : ''} ${focused}"
               data-action="inspect-pick" data-card-id="${cid}" title="${escapeHtml(c.name)}の効果を見る">
            <img class="pick-slot-thumb" src="${c.artPath}" alt="${escapeHtml(c.name)}">
            <span class="pick-slot-name">${escapeHtml(c.name)}</span>
          </div>
        `;
      })
      .join('');
  };

  const oppShort = opponentShortLabel();
  const enemyLabel = storyEp
    ? isFixedTut
      ? `<span class="strip-hanko enemy">相手</span><span>${escapeHtml(storyEp.opponentShort)} ${st.picks[opp].length}/3</span>`
      : `<span class="strip-hanko enemy">相手</span><span>${escapeHtml(storyEp.opponentShort)} 固定 ${st.picks[opp].length}/3</span>`
    : `<span class="strip-hanko enemy">相手</span><span>${escapeHtml(oppShort)} ${st.picks[opp].length}/3</span>`;
  const selfTag = 'あなた';
  const playerLabel = `<span class="strip-hanko player">自分</span><span>${escapeHtml(selfTag)} ${st.picks[me].length}/3</span>`;

  return `
    <div class="draft-ribbon">
      <div class="pick-strip enemy ${storyEp && !isFixedTut ? 'is-story-fixed' : ''} ${st.pickTurn === opp ? 'active-turn' : ''}">
        <div class="pick-strip-head">
          <span class="pick-strip-title">${enemyLabel}</span>
          <span>${st.battleFirst === opp ? '先攻' : '後攻'}</span>
        </div>
        <div class="pick-slots">${renderSlots(opp)}</div>
      </div>
      <div class="pick-strip player ${st.pickTurn === me ? 'active-turn' : ''}">
        <div class="pick-strip-head">
          <span class="pick-strip-title">${playerLabel}</span>
          <span>${st.battleFirst === me ? '先攻' : '後攻'}</span>
        </div>
        <div class="pick-slots">${renderSlots(me)}</div>
      </div>
    </div>
  `;
}

function renderDraftPool(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const justPicked = ui.animEvents.find((e) => e.type === 'draft_pick');
  const storyEp = getActiveStoryEpisode();
  const isFixedTut = isEp1TutorialActive();
  const tutReading = isTutorialReadingDialogue();
  const tutDraftStep =
    isFixedTut && st.pickTurn === 'A' && !tutReading ? getTutorialDraftStep(st) : null;
  const tutTargetCid = tutDraftStep?.side === 'A' ? tutDraftStep.cardId : null;

  const cardsHtml = st.initialPool
    .map((cid) => {
      const c = getCard(cid);
      const owner = sidePickedOwner(st, cid);
      const isStoryEnemyFixed = !owner && Boolean(storyEp) && !isFixedTut && st.picks.B.includes(cid);
      const isFocused = ui.draftFocusId === cid;
      const isTutTarget = Boolean(tutTargetCid && cid === tutTargetCid && !owner);
      const isTutMasked =
        isFixedTut && !owner && (!tutTargetCid || cid !== tutTargetCid);
      const isRecommended = !isFixedTut && !owner && !!storyEp?.recommendedCards.includes(cid);
      const isJustStamped =
        justPicked && justPicked.type === 'draft_pick' && justPicked.cardId === cid;
      const stampAnim = isJustStamped
        ? c.threat
          ? 'threat-stamped'
          : 'just-stamped'
        : '';

      const ownerCls =
        owner === me
          ? 'picked picked-player'
          : owner === opp
            ? 'picked picked-enemy'
            : isStoryEnemyFixed
              ? 'is-story-enemy-fixed'
              : '';

      const stampHtml = owner
        ? `<div class="picked-stamp ${visualSideClass(owner)} ${stampAnim}">
             <span class="picked-stamp-mark">${owner === me ? '自分' : '相手'}</span>
           </div>`
        : isStoryEnemyFixed
          ? `<div class="picked-stamp side-B is-story-fixed-stamp">
               <span class="picked-stamp-mark">相手</span>
             </div>`
          : '';

      const tutCls = isTutTarget ? 'tut-target-card' : isTutMasked ? 'tut-masked' : '';

      return `
        <div class="draft-card ${c.threat ? 'is-threat' : ''} ${ownerCls} ${isFocused ? 'focused' : ''} ${isRecommended ? 'is-story-rec' : ''} ${tutCls}"
             data-action="focus-draft-card" data-card-id="${cid}" data-hover-card="${cid}">
          <div class="draft-card-top">
            <div class="draft-art-window">
              <img src="${c.artPath}" alt="${escapeHtml(c.name)}">
            </div>
            <div class="draft-card-meta">
              <div class="draft-card-stats">
                <span class="hp-badge"><span class="hp-heart">♥</span>${c.hp}</span>
                <span class="draft-move-pill" title="${escapeHtml(MOVE_DETAIL[c.move])}">
                  ${renderMoveDotsSVG(c.move, 'move-dots draft-move-svg')}
                  <span class="draft-move-label">${escapeHtml(MOVE_LABEL[c.move])}</span>
                </span>
              </div>
              ${isTutTarget ? '<span class="tut-pick-badge">ここを選択</span>' : c.threat ? '<span class="threat-stamp-mini">要注意</span>' : c.counters && c.counters.length > 0 ? '<span class="counter-stamp-mini">対策</span>' : isRecommended ? '<span class="story-rec-tag">推奨</span>' : ''}
            </div>
          </div>
          <div class="draft-card-name">${escapeHtml(c.name)}</div>
          <div class="draft-card-text">${escapeHtml(c.text)}</div>
          ${stampHtml}
        </div>
      `;
    })
    .join('');

  return `<div class="draft-pool ${isFixedTut && tutReading ? 'tut-reading-lock' : ''}">${cardsHtml}</div>`;
}

function renderPieceHtml(
  cardId: string,
  side: Side,
  opts: {
    hp: number;
    maxhp: number;
    uid?: string;
    selected?: boolean;
    charged?: boolean;
    sealed?: number;
    buffSealed?: number;
    moveLock?: number;
    centerCount?: number;
    isCurry?: boolean;
    chougouReady?: boolean;
    nextAtkBonus?: number;
    comboRole?: 'chance' | 'danger' | 'blocked';
    draggableSlot?: number;
    animCls?: string;
    popHtml?: string;
    isDefeatedGhost?: boolean;
    predictedDamage?: number;
    predictedHeal?: number;
    isThreatInspected?: boolean;
  },
): string {
  const c = getCard(cardId);
  const shape = getPieceShapeForCard(cardId);
  const displayName = unitDisplayTitle(cardId, opts.isCurry);
  const displayArt = unitArtPath(cardId, opts.isCurry);
  const curHp = Math.max(0, opts.hp);
  const maxHp = Math.max(1, opts.maxhp);
  const hpState = getHpBarState(curHp, maxHp);
  const predDmg = opts.predictedDamage ?? 0;
  const predHeal = opts.predictedHeal ?? 0;
  const hpAfterDmg = Math.max(0, curHp - predDmg);
  const hpAfterHeal = Math.min(maxHp, curHp + predHeal);

  const hpSegmentsHtml = Array.from({ length: maxHp }, (_, i) => {
    const idx = i + 1;
    let segCls = 'hp-seg';
    if (predDmg > 0 && idx <= curHp && idx > hpAfterDmg) {
      segCls += ' is-will-lose';
    } else if (predHeal > 0 && idx > curHp && idx <= hpAfterHeal) {
      segCls += ' is-will-heal';
    } else if (idx <= curHp) {
      segCls += ` is-filled is-${hpState}`;
    } else {
      segCls += ' is-empty';
    }
    return `<span class="${segCls}"></span>`;
  }).join('');

  const badges: string[] = [];
  if (opts.isCurry) badges.push('<span class="s-badge curry-badge">カレー</span>');
  if (opts.chougouReady && !opts.isCurry) badges.push('<span class="s-badge chougou-ready">調</span>');
  if (opts.nextAtkBonus && opts.nextAtkBonus > 0) badges.push(`<span class="s-badge atk-buff">攻+${opts.nextAtkBonus}</span>`);
  if (opts.comboRole === 'chance') badges.push('<span class="s-badge combo-target-chance">連標的</span>');
  else if (opts.comboRole === 'danger') badges.push('<span class="s-badge combo-target-danger">連警戒</span>');
  else if (opts.comboRole === 'blocked') badges.push('<span class="s-badge combo-target-blocked">連封</span>');
  if (opts.charged) badges.push('<span class="s-badge charged">溜</span>');
  if (opts.sealed && opts.sealed > 0) badges.push('<span class="s-badge sealed">封</span>');
  if (opts.buffSealed && opts.buffSealed > 0) badges.push('<span class="s-badge buff-sealed">無</span>');
  if (opts.moveLock && opts.moveLock > 0) badges.push('<span class="s-badge locked">縛</span>');
  if (cardId === 'sasaki' && opts.centerCount && opts.centerCount > 0) {
    const dots = '●'.repeat(opts.centerCount) + '○'.repeat(Math.max(0, 3 - opts.centerCount));
    badges.push(`<span class="s-badge sasaki-cnt">${dots}</span>`);
  }

  const dataAttrs = [
    opts.uid ? `data-uid="${opts.uid}"` : '',
    opts.draggableSlot !== undefined ? `data-drag-slot="${opts.draggableSlot}" data-drag-card="${cardId}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const sideCls = visualSideClass(side);

  return `
    <div class="piece-wrap ${sideCls} ${opts.selected ? 'selected' : ''} ${opts.isThreatInspected ? 'is-enemy-threat-focus' : ''} ${opts.animCls || ''} ${opts.isDefeatedGhost ? 'is-defeated-ghost' : ''}" ${dataAttrs}>
      <div class="piece ${sideCls} ${c.threat ? 'is-threat' : ''} ${opts.isCurry ? 'is-curry' : ''} hp-state-${hpState}" data-shape="${shape}" data-card-id="${cardId}" aria-label="${escapeHtml(displayName)} HP ${curHp}/${maxHp}">
        <span class="piece-dir-tip" aria-hidden="true"></span>
        <div class="piece-art"><img src="${displayArt}" alt="${escapeHtml(displayName)}"></div>
        <div class="piece-hp-row">
          <span class="piece-hp is-${hpState}"><span class="piece-hp-heart">♥</span>${curHp}</span>
          <div class="piece-hp-bar is-${hpState} ${predDmg > 0 ? 'has-pred-dmg' : ''}" aria-hidden="true">${hpSegmentsHtml}</div>
        </div>
      </div>
      ${badges.length ? `<div class="status-badges">${badges.join('')}</div>` : ''}
      ${opts.isDefeatedGhost ? '<div class="defeated-stamp"><span class="defeated-stamp-mark">破</span></div>' : ''}
      ${opts.popHtml || ''}
    </div>
  `;
}

interface SelectedUnitHighlights {
  unit: UnitState | null;
  moveCells: Map<string, BattleAction>;
  rangeCells: Set<string>;
  blindSpotCells: Set<string>;
  passiveCells: Set<string>;
  rushStrikeCells: Set<string>;
  shapeKind: RangeShapeKind | null;
  shapeLabel: string | null;
  activeCells: Map<string, BattleAction>;
  healCells: Map<string, BattleAction>;
  /** Complete-information damage/heal/kill predictions keyed by "x,y" */
  predictions: Map<string, CombatPrediction>;
  /** For Neko rush: empty squares that have 2+ adjacent enemy targets */
  nekoMultiDestCells: Map<string, BattleAction[]>;
  /** For Neko rush: enemies directly tappable when uniquely reachable by 1 rush square */
  nekoDirectEnemyCells: Map<string, BattleAction>;
  /** Self-cast active (e.g. Ham uncharged -> Charge) */
  selfActive: BattleAction | null;
  directActives: BattleAction[];
  hasMoveAndEmptyActive: boolean;
  canMove: boolean;
  moveDisabledReason: string | null;
  canActivate: boolean;
  activeDisabledReason: string | null;
  activeButtonLabel: string;
  activeGuideText: string | null;
}

function getActiveButtonLabel(u: UnitState, st?: GameState): string {
  const chougou = st ? isChougouActive(st, u) : false;
  const comboReady =
    st && isComboCard(u.cardId)
      ? aliveUnits(st, otherSide(u.side)).some((f) => isComboTriggered(st, u, f))
      : false;
  switch (u.cardId) {
    case 'ham':
      return u.charged ? '発動(3)' : 'チャージ発動';
    case 'ori':
    case 'school_corridor':
      return '罠設置';
    case 'neko':
    case 'empty_retort':
    case 'misunderstood_okizeme':
      return '突進';
    case 'doctor':
    case 'coin_stack_spectator':
      return '回復';
    case 'sweet_lassi':
      return chougou ? '支援(調合)' : '支援';
    case 'nafuda':
    case 'lever_mash_time':
      return '入替';
    case 'turmeric_rice':
      return u.isCurry ? '発動' : chougou ? '変身(調合)' : '発動';
    case 'spicy_thali':
      return chougou ? '横列(調合)' : '発動';
    default:
      if (comboReady) return '発動(連繋)';
      return isChougouCard(u.cardId) && chougou ? '発動(調合)' : '発動';
  }
}

function getActiveRangeAndReason(
  st: GameState,
  u: UnitState,
  actives: BattleAction[],
): { rangeCells: Set<string>; disabledReason: string | null } {
  const rangeCells = new Set<string>();
  const addCell = (x: number, y: number) => {
    if (inBoard(x, y)) rangeCells.add(`${x},${y}`);
  };

  if (u.sealed > 0) {
    return { rangeCells, disabledReason: '効果封じ中（この手番は発動不可）' };
  }

  const foes = aliveUnits(st, otherSide(u.side));
  const allies = aliveUnits(st, u.side);
  const fc = frontCell(u);

  switch (u.cardId) {
    case 'maap':
    case 'soutou':
    case 'kekkai':
    case 'celebu':
    case 'taakaku':
    case 'dangan': {
      addCell(fc.x, fc.y);
      if (actives.length === 0) {
        if (!inBoard(fc.x, fc.y)) return { rangeCells, disabledReason: '盤端のため前マスなし' };
        const frontU = unitAt(st, fc.x, fc.y);
        if (frontU && frontU.side === u.side) return { rangeCells, disabledReason: '前に味方がいる（敵なし）' };
        return { rangeCells, disabledReason: '前1マスに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'turmeric_rice': {
      if (u.isCurry) {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            const d = manhattan(u, { x, y });
            if (d >= 1 && d <= 2) addCell(x, y);
          }
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: '2マス以内に敵なし' };
        }
        return { rangeCells, disabledReason: null };
      }
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        addCell(u.x + dx, u.y + dy);
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '隣接マスに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'sasaki':
    case 'sokudo':
    case 'karaage':
    case 'hard_rice':
    case 'turmeric':
    case 'jab_spam_man': {
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        addCell(u.x + dx, u.y + dy);
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '隣接マスに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'ham': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          const d = manhattan(u, { x, y });
          if (d >= 3 && d <= 4) addCell(x, y);
        }
      }
      if (!u.charged) {
        return { rangeCells, disabledReason: null };
      }
      if (actives.length === 0) {
        const hasCloseFoe = foes.some((f) => manhattan(u, f) <= 2);
        return {
          rangeCells,
          disabledReason: hasCloseFoe
            ? '射程外（距離3〜4に敵なし・至近は死角）'
            : '距離3〜4に敵なし',
        };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'wani':
    case 'free_naan': {
      for (let y = 0; y < BOARD_H; y++) {
        if (y !== u.y) addCell(u.x, y);
      }
      for (const dx of [-1, 1]) {
        addCell(u.x + dx, u.y);
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '同列または隣接マスに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'corner_freeze': {
      for (const dy of [-2, -1, 1, 2]) {
        addCell(u.x, u.y + dy);
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '同列2マス以内に敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'kisei':
    case 'spicy_thali':
    case 'fukujinzuke':
    case 'rakkyo':
    case 'water_drinker':
    case 'instant_coffee':
    case 'big_naan':
    case 'garam_masala':
    case 'spice_100':
    case 'onomatopoeia_gamer':
    case 'forgotten_combo_finger':
    case 'yukkuri_fast':
    case 'crow_pigeon_turf':
    case 'bgm_only_listener':
    case 'dead_button_stick':
    case 'crouching_mp':
    case 'one_frame_chance':
    case 'unblockable_claim':
    case 'failed_throw_tech':
    case 'chair_scrape_sound': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          const d = manhattan(u, { x, y });
          if (d >= 1 && d <= 2) addCell(x, y);
        }
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '2マス以内に敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'neko':
    case 'empty_retort':
    case 'misunderstood_okizeme': {
      for (const d of moveDestinations(st, u)) {
        addCell(d.x, d.y);
      }
      if (actives.length === 0) {
        if (u.moveLock > 0) return { rangeCells, disabledReason: '移動不可（縛）のため突進不可' };
        if (moveDestinations(st, u).length === 0) {
          return { rangeCells, disabledReason: '移動先がなく突進不可' };
        }
        return { rangeCells, disabledReason: '移動先に隣接する敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'uyu':
    case 'bad_footsies': {
      for (const dx of [-2, 2]) {
        addCell(u.x + dx, u.y + 2 * frontDir(u.side));
      }
      if (actives.length === 0) {
        if (rangeCells.size === 0) return { rangeCells, disabledReason: '斜め前2マスが盤外' };
        return { rangeCells, disabledReason: '斜め前2マスに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'nafuda': {
      for (const other of aliveUnits(st).filter((o) => o.uid !== u.uid)) {
        addCell(other.x, other.y);
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '入れ替える他の駒なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'lever_mash_time': {
      const otherAllies = allies.filter((a) => a.uid !== u.uid);
      for (const a of otherAllies) addCell(a.x, a.y);
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '入れ替える味方なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'ori':
    case 'school_corridor': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          if (!unitAt(st, x, y) && !st.traps.some((t) => t.x === x && t.y === y)) {
            addCell(x, y);
          }
        }
      }
      if (actives.length === 0) {
        return { rangeCells, disabledReason: '罠を置ける空きマスなし' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'doctor':
    case 'coin_stack_spectator': {
      const otherAllies = allies.filter((a) => a.uid !== u.uid);
      for (const a of otherAllies) addCell(a.x, a.y);
      if (actives.length === 0) {
        if (otherAllies.length === 0) return { rangeCells, disabledReason: '他に回復できる味方なし' };
        return { rangeCells, disabledReason: '味方は全員HP満タン' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'sweet_lassi': {
      const otherAllies = allies.filter((a) => a.uid !== u.uid);
      for (const a of otherAllies) addCell(a.x, a.y);
      if (actives.length === 0) {
        if (otherAllies.length === 0) return { rangeCells, disabledReason: '他に支援できる味方なし' };
        return { rangeCells, disabledReason: '味方は全員HP満タン・強化済' };
      }
      return { rangeCells, disabledReason: null };
    }

    case 'ishi':
    case 'second_day_pot':
    case 'wrong_ratio':
    case 'burnt_onion':
    case 'cabinet_ashtray': {
      for (const dist of [1, 2]) {
        addCell(u.x, u.y + dist * frontDir(u.side));
      }
      if (actives.length === 0) {
        if (rangeCells.size === 0) return { rangeCells, disabledReason: '前方にマスなし' };
        return { rangeCells, disabledReason: '同列2マス前までに敵なし' };
      }
      return { rangeCells, disabledReason: null };
    }

    default:
      return { rangeCells, disabledReason: actives.length === 0 ? '発動対象なし' : null };
  }
}

function getSelectedUnitHighlights(st: GameState): SelectedUnitHighlights {
  const moveCells = new Map<string, BattleAction>();
  const activeCells = new Map<string, BattleAction>();
  const healCells = new Map<string, BattleAction>();
  const predictions = new Map<string, CombatPrediction>();
  const nekoMultiDestCells = new Map<string, BattleAction[]>();
  const nekoDirectEnemyCells = new Map<string, BattleAction>();
  const directActives: BattleAction[] = [];

  const empty: SelectedUnitHighlights = {
    unit: null,
    moveCells,
    rangeCells: new Set<string>(),
    blindSpotCells: new Set<string>(),
    passiveCells: new Set<string>(),
    rushStrikeCells: new Set<string>(),
    shapeKind: null,
    shapeLabel: null,
    activeCells,
    healCells,
    predictions,
    nekoMultiDestCells,
    nekoDirectEnemyCells,
    selfActive: null,
    directActives,
    hasMoveAndEmptyActive: false,
    canMove: false,
    moveDisabledReason: null,
    canActivate: false,
    activeDisabledReason: null,
    activeButtonLabel: '発動',
    activeGuideText: null,
  };

  const me = localSide();
  if (st.phase !== 'battle' || st.turnSide !== me || !ui.selectedUnitUid) {
    return empty;
  }
  const u = st.units.find((x) => x.uid === ui.selectedUnitUid && x.hp > 0 && x.side === me);
  if (!u) {
    return empty;
  }

  // Ep1 fixed tutorial: strictly restrict highlights to the exact scripted action
  if (isEp1TutorialActive()) {
    const guide = getTutorialPlayerBattleGuide(st);
    if (!guide || !guide.actorUid || guide.actorUid !== u.uid) {
      return empty;
    }
    const gAct = guide.action;
    if (gAct.type === 'MOVE') {
      const key = `${gAct.x},${gAct.y}`;
      moveCells.set(key, gAct);
      return {
        unit: u,
        moveCells,
        rangeCells: new Set<string>(),
        blindSpotCells: new Set<string>(),
        passiveCells: new Set<string>(),
        rushStrikeCells: new Set<string>(),
        shapeKind: null,
        shapeLabel: null,
        activeCells,
        healCells,
        predictions,
        nekoMultiDestCells,
        nekoDirectEnemyCells,
        selfActive: null,
        directActives: [],
        hasMoveAndEmptyActive: false,
        canMove: true,
        moveDisabledReason: null,
        canActivate: false,
        activeDisabledReason: 'この手番は移動を行います',
        activeButtonLabel: getActiveButtonLabel(u),
        activeGuideText: guide.step.actionHint ?? '光るマスへ移動',
      };
    }
    if (gAct.type === 'ACTIVE') {
      const key = `${guide.step.targetX},${guide.step.targetY}`;
      activeCells.set(key, gAct);
      directActives.push(gAct);
      const pred = predictActionOnCell(st, u, gAct, guide.step.targetX, guide.step.targetY);
      if (pred) predictions.set(key, pred);
      return {
        unit: u,
        moveCells,
        rangeCells: new Set<string>([key]),
        blindSpotCells: new Set<string>(),
        passiveCells: new Set<string>(),
        rushStrikeCells: new Set<string>(),
        shapeKind: null,
        shapeLabel: null,
        activeCells,
        healCells,
        predictions,
        nekoMultiDestCells,
        nekoDirectEnemyCells,
        selfActive: null,
        directActives,
        hasMoveAndEmptyActive: false,
        canMove: false,
        moveDisabledReason: '移動',
        canActivate: true,
        activeDisabledReason: null,
        activeButtonLabel: getActiveButtonLabel(u),
        activeGuideText: guide.step.actionHint ?? '光る対象をタップで発動',
      };
    }
    return empty;
  }

  const card = getCard(u.cardId);
  const acts = getUnitActions(st, u);
  const moves = acts.filter((a) => a.type === 'MOVE');
  const actives = acts.filter((a) => a.type === 'ACTIVE');

  const canMove = moves.length > 0;
  const moveDisabledReason =
    card.move === 'none'
      ? '移動なし'
      : u.moveLock > 0
        ? '縛・移動不可'
        : moves.length === 0
          ? '移動先なし'
          : null;

  const canActivate = actives.length > 0;
  const { rangeCells, disabledReason: activeDisabledReason } = getActiveRangeAndReason(st, u, actives);
  const geom = u.sealed > 0
    ? {
        blindSpotCells: new Set<string>(),
        passiveCells: new Set<string>(),
        rushStrikeCells: new Set<string>(),
        shapeKind: null,
        shapeLabel: null,
      }
    : getUnitRangeGeometry(st, u);
  const isDualModeCard = isTrapCard(u.cardId) || isRushCard(u.cardId);
  const hasMoveAndEmptyActive = isDualModeCard && canActivate;

  // Move highlights only shown when in 'move' mode
  if (ui.actionSubMode === 'move') {
    for (const m of moves) {
      if (m.type === 'MOVE') moveCells.set(`${m.x},${m.y}`, m);
    }
  }

  let selfActive: BattleAction | null = null;

  if (isRushCard(u.cardId)) {
    if (ui.actionSubMode === 'active' && canActivate) {
      if (ui.nekoRushDest) {
        // Step 2: pick which adjacent enemy to strike from the chosen rush square
        const dest = ui.nekoRushDest;
        for (const a of actives) {
          if (a.type !== 'ACTIVE' || a.x !== dest.x || a.y !== dest.y || !a.targetUid) continue;
          const targetUnit = st.units.find((t) => t.uid === a.targetUid && t.hp > 0);
          if (targetUnit) {
            activeCells.set(`${targetUnit.x},${targetUnit.y}`, a);
            directActives.push(a);
          }
        }
      } else {
        // Group rush actions by destination empty square
        const byDest = new Map<string, BattleAction[]>();
        const byEnemy = new Map<string, BattleAction[]>();
        for (const a of actives) {
          if (a.type !== 'ACTIVE' || a.x === undefined || a.y === undefined) continue;
          directActives.push(a);
          const dk = `${a.x},${a.y}`;
          if (!byDest.has(dk)) byDest.set(dk, []);
          byDest.get(dk)!.push(a);
          if (a.targetUid) {
            const enemy = st.units.find((t) => t.uid === a.targetUid && t.hp > 0);
            if (enemy) {
              const ek = `${enemy.x},${enemy.y}`;
              if (!byEnemy.has(ek)) byEnemy.set(ek, []);
              byEnemy.get(ek)!.push(a);
            }
          }
        }
        for (const [dk, list] of byDest.entries()) {
          if (list.length === 1) {
            activeCells.set(dk, list[0]);
          } else {
            nekoMultiDestCells.set(dk, list);
          }
        }
        for (const [ek, list] of byEnemy.entries()) {
          if (list.length === 1) {
            nekoDirectEnemyCells.set(ek, list[0]);
          }
        }
      }
    }
  } else if (isLeverSwapCard(u.cardId)) {
    if (canActivate) {
      if (ui.nekoRushDest) {
        const dest = ui.nekoRushDest;
        for (const a of actives) {
          if (a.type !== 'ACTIVE' || a.x !== dest.x || a.y !== dest.y || !a.secondaryTargetUid) continue;
          const foe = st.units.find((t) => t.uid === a.secondaryTargetUid && t.hp > 0);
          if (foe) {
            activeCells.set(`${foe.x},${foe.y}`, a);
            directActives.push(a);
          }
        }
      } else {
        const byAllyCell = new Map<string, BattleAction[]>();
        for (const a of actives) {
          if (a.type !== 'ACTIVE' || a.x === undefined || a.y === undefined) continue;
          directActives.push(a);
          const ak = `${a.x},${a.y}`;
          if (!byAllyCell.has(ak)) byAllyCell.set(ak, []);
          byAllyCell.get(ak)!.push(a);
        }
        for (const [ak, list] of byAllyCell.entries()) {
          if (list.length === 1) {
            healCells.set(ak, list[0]);
          } else {
            nekoMultiDestCells.set(ak, list);
          }
        }
      }
    }
  } else {
    for (const a of actives) {
      if (a.type !== 'ACTIVE') continue;
      if ((u.cardId === 'ham' && !u.charged) || (u.cardId === 'turmeric_rice' && !u.isCurry && !a.targetUid)) {
        selfActive = a;
        directActives.push(a);
        continue;
      }
      if (isTrapCard(u.cardId)) {
        if (ui.actionSubMode === 'active' && a.x !== undefined && a.y !== undefined) {
          activeCells.set(`${a.x},${a.y}`, a);
        }
        continue;
      }
      if (a.x !== undefined && a.y !== undefined) {
        const targetUnit = a.targetUid ? st.units.find((t) => t.uid === a.targetUid) : undefined;
        if (targetUnit && targetUnit.side === u.side) {
          healCells.set(`${a.x},${a.y}`, a);
        } else {
          activeCells.set(`${a.x},${a.y}`, a);
        }
      }
      directActives.push(a);
    }
  }

  let activeGuideText: string | null = null;
  if (!canActivate) {
    activeGuideText = activeDisabledReason;
  } else if (u.cardId === 'ham' && !u.charged) {
    activeGuideText = '未チャージ：押して溜め（次手番3ダメ）';
  } else if (selfActive && u.cardId === 'turmeric_rice') {
    activeGuideText = '調合可能：押して即『カレー』変身（HP+2・2マス2/隣接3ダメ）';
  } else if (ui.actionSubMode === 'active') {
    if (isRushCard(u.cardId)) {
      activeGuideText = ui.nekoRushDest
        ? '攻撃する敵をタップで突進発動'
        : '光る突進先（または敵）をタップ';
    } else if (isTrapCard(u.cardId)) {
      activeGuideText = '罠を置く空きマスをタップ';
    } else if (u.cardId === 'sweet_lassi') {
      activeGuideText = '回復・攻撃強化する味方をタップ';
    } else if (u.cardId === 'doctor' || u.cardId === 'coin_stack_spectator') {
      activeGuideText = '回復する味方をタップ';
    } else if (u.cardId === 'nafuda') {
      activeGuideText = '入れ替える駒をタップ';
    } else if (u.cardId === 'lever_mash_time') {
      activeGuideText = ui.nekoRushDest
        ? '入替後に1ダメを与える敵をタップ'
        : '位置を入れ替える味方をタップ';
    } else if (u.cardId === 'ham') {
      activeGuideText = '距離3〜4の敵をタップで3ダメ';
    } else if (u.cardId === 'spicy_thali' && isChougouActive(st, u)) {
      activeGuideText = '2マス以内の敵をタップで横列焼き発動';
    } else if (u.cardId === 'turmeric_rice' && !u.isCurry && isChougouActive(st, u)) {
      activeGuideText = '隣接する敵をタップで『カレー』変身';
    } else {
      activeGuideText = '光る対象をタップで発動';
    }
  }

  // Populate complete-information predictions for all active / heal / rush targets
  for (const [k, act] of activeCells.entries()) {
    const [tx, ty] = k.split(',').map(Number);
    const pred = predictActionOnCell(st, u, act, tx, ty);
    if (pred) predictions.set(k, pred);
  }
  for (const [k, act] of healCells.entries()) {
    const [tx, ty] = k.split(',').map(Number);
    const pred = predictActionOnCell(st, u, act, tx, ty);
    if (pred) predictions.set(k, pred);
  }
  for (const [k, act] of nekoDirectEnemyCells.entries()) {
    const [tx, ty] = k.split(',').map(Number);
    const pred = predictActionOnCell(st, u, act, tx, ty);
    if (pred) predictions.set(k, pred);
  }

  return {
    unit: u,
    moveCells,
    rangeCells,
    blindSpotCells: geom.blindSpotCells,
    passiveCells: geom.passiveCells,
    rushStrikeCells: geom.rushStrikeCells,
    shapeKind: geom.shapeKind,
    shapeLabel: geom.shapeLabel,
    activeCells,
    healCells,
    predictions,
    nekoMultiDestCells,
    nekoDirectEnemyCells,
    selfActive,
    directActives,
    hasMoveAndEmptyActive,
    canMove,
    moveDisabledReason,
    canActivate,
    activeDisabledReason,
    activeButtonLabel: getActiveButtonLabel(u, st),
    activeGuideText,
  };
}

function renderPieceActionDock(hl: SelectedUnitHighlights): string {
  const u = hl.unit;
  if (!u) return '';

  // Visual coordinates (rotated 180deg when guest plays as side 'B')
  const flipped = localSide() === 'B';
  const vx = flipped ? BOARD_W - 1 - u.x : u.x;
  const vy = flipped ? BOARD_H - 1 - u.y : u.y;
  const aboveDy = flipped ? 1 : -1;
  const belowDy = flipped ? -1 : 1;

  // Choose smart anchor position (above / below / inset) so tappable target cells are never covered
  const aboveKey = `${u.x},${u.y + aboveDy}`;
  const belowKey = `${u.x},${u.y + belowDy}`;
  const isTargetKey = (k: string) =>
    hl.activeCells.has(k) ||
    hl.healCells.has(k) ||
    hl.nekoMultiDestCells.has(k) ||
    hl.nekoDirectEnemyCells.has(k);
  const aboveIsTarget = vy > 0 && isTargetKey(aboveKey);
  const belowIsTarget = vy < BOARD_H - 1 && isTargetKey(belowKey);
  const aboveIsMove = vy > 0 && hl.moveCells.has(aboveKey);
  const belowIsMove = vy < BOARD_H - 1 && hl.moveCells.has(belowKey);

  let posClass = 'pos-above';
  let posStyle = '';

  if (vy === 0) {
    if (!belowIsTarget && !belowIsMove) {
      posClass = 'pos-below';
      posStyle = `top: calc(20% + 4px);`;
    } else {
      posClass = 'pos-inset-top';
      posStyle = `top: 3px;`;
    }
  } else if (vy === BOARD_H - 1) {
    if (!aboveIsTarget && !aboveIsMove) {
      posClass = 'pos-above';
      posStyle = `bottom: calc(20% + 4px);`;
    } else {
      posClass = 'pos-inset-bottom';
      posStyle = `bottom: 3px;`;
    }
  } else if (aboveIsTarget && belowIsTarget) {
    posClass = 'pos-inset-bottom';
    posStyle = `bottom: calc(${(4 - vy) * 20}% + 2px);`;
  } else {
    const aboveScore = (aboveIsTarget ? -100 : 0) + (aboveIsMove ? -20 : 0) + 2;
    const belowScore = (belowIsTarget ? -100 : 0) + (belowIsMove ? -20 : 0);
    if (aboveScore >= belowScore) {
      posClass = 'pos-above';
      posStyle = `bottom: calc(${(5 - vy) * 20}% + 4px);`;
    } else {
      posClass = 'pos-below';
      posStyle = `top: calc(${(vy + 1) * 20}% + 4px);`;
    }
  }

  const colClass = `dock-col-${vx}`;
  const isMoveActive = ui.actionSubMode === 'move' && hl.canMove;
  const isActiveSelected = ui.actionSubMode === 'active' && hl.canActivate;
  const isSelfReady = Boolean(hl.selfActive);

  const moveLabel = hl.canMove ? '移動' : hl.moveDisabledReason || '移動不可';
  const activeBtnCls = [
    'piece-dock-btn',
    'btn-dock-active',
    isActiveSelected || isSelfReady ? 'is-on' : '',
    !hl.canActivate ? 'is-disabled' : 'is-ready',
  ]
    .filter(Boolean)
    .join(' ');

  const moveBtnCls = [
    'piece-dock-btn',
    'btn-dock-move',
    isMoveActive ? 'is-on' : '',
    !hl.canMove ? 'is-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const reasonHtml = hl.activeGuideText
    ? `<div class="piece-dock-reason ${!hl.canActivate ? 'is-blocked' : isSelfReady ? 'is-charge' : 'is-guide'}">${escapeHtml(hl.activeGuideText)}</div>`
    : '';

  return `
    <div class="piece-action-dock ${posClass} ${colClass}" style="${posStyle}" data-stop-prop="1" role="toolbar" aria-label="駒の行動切替">
      <div class="piece-dock-btns">
        <button type="button" class="${moveBtnCls}" data-action="dock-mode-move" ${hl.canMove ? '' : 'disabled'}>
          ${escapeHtml(moveLabel)}
        </button>
        <button type="button" class="${activeBtnCls}" data-action="dock-mode-active" ${hl.canActivate ? '' : 'disabled'}>
          ${escapeHtml(hl.activeButtonLabel)}
        </button>
      </div>
      ${reasonHtml}
    </div>
  `;
}

function renderReserveBar(st: GameState, side: Side): string {
  const me = localSide();
  const isOpponent = side !== me;
  const isPlacePhase = st.phase === 'place';
  const reserveId = st.reserve[side];
  const oppShort = opponentShortLabel();

  if (isOpponent) {
    // Top bar (enemy corner)
    if (isPlacePhase && !reserveId) {
      return `
        <div class="reserve-bar side-B is-place-wait">
          <span class="reserve-bar-note">敵陣（${escapeHtml(oppShort)}）：初期配置2体＋控え1体</span>
        </div>
      `;
    }
    const aliveCount = aliveUnits(st, side).length;
    if (!reserveId) {
      return `
        <div class="reserve-bar side-B">
          <span class="reserve-bar-note">敵盤面 ${aliveCount}体</span>
          <div class="reserve-slot side-B is-empty" data-reserve-side="${side}" data-reserve-state="deployed">
            <span class="reserve-slot-tag">敵控え</span>
            <span class="reserve-empty-text">出撃済</span>
          </div>
        </div>
      `;
    }
    const c = getCard(reserveId);
    const isInspected = ui.inspectedReserveSide === side && ui.inspectedCardId === reserveId;
    return `
      <div class="reserve-bar side-B">
        <span class="reserve-bar-note">${isPlacePhase ? `${escapeHtml(oppShort)} 配置済` : `敵盤面 ${aliveCount}体`}</span>
        <button type="button"
                class="reserve-slot side-B ${c.threat ? 'is-threat' : ''} ${isInspected ? 'is-inspected' : ''}"
                data-action="inspect-reserve"
                data-side="${side}"
                data-card-id="${c.id}"
                data-reserve-side="${side}"
                data-reserve-state="ready"
                title="タップで敵の控え能力を確認">
          <span class="reserve-slot-tag">敵控え</span>
          <img class="reserve-slot-art" src="${c.artPath}" alt="${escapeHtml(c.name)}">
          <span class="reserve-slot-name">${escapeHtml(c.name)}</span>
          <span class="reserve-slot-hp">♥${c.hp}</span>
        </button>
      </div>
    `;
  }

  // Bottom bar (local player corner) — hidden during placement since tray is below
  if (isPlacePhase) return '';

  const aliveCount = aliveUnits(st, me).length;
  if (!reserveId) {
    return `
      <div class="reserve-bar side-A">
        <div class="reserve-slot side-A is-empty" data-reserve-side="${me}" data-reserve-state="deployed">
          <span class="reserve-slot-tag">自控え</span>
          <span class="reserve-empty-text">出撃済</span>
        </div>
        <span class="reserve-bar-note">自盤面 ${aliveCount}体</span>
      </div>
    `;
  }

  const c = getCard(reserveId);
  const isMyTurn = st.phase === 'battle' && st.turnSide === me;
  const deployDests = isMyTurn ? getDeployDestinations(st, me) : [];
  const canDeployNow = isMyTurn && deployDests.length > 0;
  const isBlockedFull = isMyTurn && deployDests.length === 0;
  const isActiveDeploy = ui.deployMode && canDeployNow;
  const isInspected = ui.inspectedReserveSide === me && ui.inspectedCardId === reserveId;

  const isFixedTut = isEp1TutorialActive();
  const tutGuide = isFixedTut ? getTutorialPlayerBattleGuide(st) : null;
  const isTutReserveTarget = Boolean(
    isFixedTut &&
      st.phase === 'battle' &&
      st.turnSide === 'A' &&
      !isTutorialReadingDialogue() &&
      tutGuide?.step.kind === 'DEPLOY' &&
      !ui.deployMode,
  );
  const isTutReserveMasked = Boolean(
    isFixedTut &&
      st.phase === 'battle' &&
      st.turnSide === 'A' &&
      (isTutorialReadingDialogue() || (tutGuide && tutGuide.step.kind !== 'DEPLOY')),
  );

  const statusPill = isActiveDeploy
    ? '<span class="reserve-state-pill is-deploying">出撃先選択</span>'
    : canDeployNow
      ? '<span class="reserve-state-pill is-ready">出撃可</span>'
      : isBlockedFull
        ? '<span class="reserve-state-pill is-blocked">最後列満員</span>'
        : '<span class="reserve-state-pill is-idle">控え</span>';

  const noteText =
    aliveCount === 1 && st.phase === 'battle'
      ? '⚠盤面1体・全滅で敗北！'
      : isActiveDeploy
        ? '青緑マスをタップで出撃'
        : `自盤面 ${aliveCount}体`;

  return `
    <div class="reserve-bar side-A">
      <button type="button"
              class="reserve-slot side-A ${c.threat ? 'is-threat' : ''} ${canDeployNow ? 'can-deploy' : ''} ${isActiveDeploy ? 'is-deploy-mode' : ''} ${isBlockedFull ? 'is-blocked' : ''} ${isInspected ? 'is-inspected' : ''} ${isTutReserveTarget ? 'tut-target-reserve' : ''} ${isTutReserveMasked ? 'tut-masked' : ''}"
              data-action="tap-own-reserve"
              data-card-id="${c.id}"
              data-reserve-side="${me}"
              data-reserve-state="${canDeployNow ? 'ready' : isBlockedFull ? 'blocked' : 'waiting'}"
              title="タップで能力確認・自手番なら出撃先を表示">
        <span class="reserve-slot-tag">自控え</span>
        <img class="reserve-slot-art" src="${c.artPath}" alt="${escapeHtml(c.name)}">
        <span class="reserve-slot-name">${escapeHtml(c.name)}</span>
        <span class="reserve-slot-hp">♥${c.hp}</span>
        ${statusPill}
      </button>
      <span class="reserve-bar-note ${aliveCount === 1 && st.phase === 'battle' ? 'is-danger' : ''}">${escapeHtml(noteText)}</span>
    </div>
  `;
}

function renderBoard(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const flipped = me === 'B';
  const hl = getSelectedUnitHighlights(st);
  const erosionExpanded = ui.animEvents.some((e) => e.type === 'erosion_expand');
  const isFixedTut = isEp1TutorialActive();
  const tutReading = isTutorialReadingDialogue();
  const tutPlaceSub = isFixedTut ? getTutorialPlacementSubstep() : null;
  const tutBattleGuide = isFixedTut ? getTutorialPlayerBattleGuide(st) : null;

  // Enemy Threat Range overlay when an opponent unit is inspected (and no own unit is selected)
  const inspectedEnemyUnit =
    st.phase === 'battle' && !hl.unit && !isFixedTut && ui.inspectedUnitUid
      ? st.units.find((u) => u.uid === ui.inspectedUnitUid && u.hp > 0 && u.side === opp)
      : undefined;
  const enemyThreat = inspectedEnemyUnit ? getEnemyThreatOverlay(st, inspectedEnemyUnit) : null;

  // Complete-information 『連繋』 pressure analysis (marked targets, follow-up threat zones, escape cues)
  const comboPressures: ComboTargetPressure[] =
    st.phase === 'battle' && !isFixedTut ? getBoardComboPressures(st) : [];
  const comboTargetByUid = new Map<string, ComboTargetPressure>();
  const comboThreatZoneCells = new Set<string>();
  for (const p of comboPressures) {
    comboTargetByUid.set(p.target.uid, p);
    if (!p.blockedByCrow && p.target.side === me && p.immediateChasers.length > 0) {
      for (const ch of p.immediateChasers) {
        const g = getUnitRangeGeometry(st, ch.unit);
        for (const rk of g.rangeCells) comboThreatZoneCells.add(rk);
      }
    }
  }
  const selectedUnitComboDanger =
    hl.unit && comboTargetByUid.has(hl.unit.uid)
      ? (() => {
          const p = comboTargetByUid.get(hl.unit!.uid)!;
          return !p.blockedByCrow && p.target.side === me && p.immediateChasers.length > 0 ? p : null;
        })()
      : null;

  const deployCells = new Set<string>();
  const deployBlockedCells = new Set<string>();
  if (ui.deployMode && st.phase === 'battle' && st.turnSide === me && st.reserve[me]) {
    if (isFixedTut) {
      if (tutBattleGuide && tutBattleGuide.step.kind === 'DEPLOY') {
        deployCells.add(`${tutBattleGuide.step.targetX},${tutBattleGuide.step.targetY}`);
      }
    } else {
      const dests = getDeployDestinations(st, me);
      if (dests.length > 0) {
        for (const d of dests) {
          deployCells.add(`${d.x},${d.y}`);
        }
      } else {
        const by = backRow(me);
        for (let bx = 0; bx < BOARD_W; bx++) {
          deployBlockedCells.add(`${bx},${by}`);
        }
      }
    }
  }
  const placedCount = ui.placeSlots.filter((s) => s !== null).length;

  const rowOrder = flipped ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4];
  const colOrder = flipped ? [2, 1, 0] : [0, 1, 2];

  const renderPredBadgeHtml = (
    pred: CombatPrediction,
    fallbackTag: string,
    mode: 'normal' | 'combo-warn' = 'normal',
  ): string => {
    const reasonText =
      pred.reasons.length > 0
        ? pred.reasons.slice(0, 2).join('・')
        : pred.extraTag ?? '';
    if (pred.kind === 'heal') {
      return `
        <div class="cell-pred-badge is-heal" data-pred-kind="heal" data-pred-amount="${pred.amount}">
          <span class="pred-main">+${pred.amount}</span>
          ${reasonText ? `<span class="pred-reason">${escapeHtml(reasonText)}</span>` : ''}
        </div>
      `;
    }
    const lethalHtml = pred.isLethal ? '<span class="pred-kill">撃破</span>' : '';
    const comboPillHtml =
      mode === 'combo-warn'
        ? '<span class="pred-combo-pill">被連繋</span>'
        : pred.isCombo
          ? '<span class="pred-combo-pill">連繋</span>'
          : '';
    const mainVal = pred.amount === 0 ? '無効' : `-${pred.amount}`;
    const zeroCls = pred.amount === 0 ? 'is-zero' : '';
    const lethalCls = pred.isLethal ? 'is-lethal' : '';
    const comboCls =
      mode === 'combo-warn'
        ? 'is-combo-warn'
        : pred.isCombo
          ? 'is-combo-hit'
          : '';
    return `
      <div class="cell-pred-badge is-dmg ${lethalCls} ${zeroCls} ${comboCls}" data-pred-kind="${mode === 'combo-warn' ? 'combo-warn' : 'damage'}" data-pred-amount="${pred.amount}" data-pred-lethal="${pred.isLethal ? '1' : '0'}" data-pred-combo="${pred.isCombo ? '1' : '0'}">
        <span class="pred-top-row">${comboPillHtml}<span class="pred-main">${mainVal}</span>${lethalHtml}</span>
        ${reasonText ? `<span class="pred-reason">${escapeHtml(reasonText)}</span>` : fallbackTag && !pred.isLethal ? '' : ''}
      </div>
    `;
  };

  let cellsHtml = '';
  for (const y of rowOrder) {
    for (const x of colOrder) {
      const key = `${x},${y}`;
      const ero = st.phase === 'battle' || st.phase === 'end' ? erosionDamageAt(st.round, x, y) : 0;
      const preview = st.phase === 'battle' ? getErosionPreviewAt(st.round, x, y) : null;
      const newlyScorched = erosionExpanded && isNewlyScorchedCell(st.round, x, y);
      const isCenter = y === CENTER_ROW;
      const classes = ['cell', `col-${x}`, `row-${y}`];
      if (isCenter) classes.push('is-center');
      if (ero === 1) classes.push('erosion-1');
      if (ero === 2) classes.push('erosion-2');
      if (newlyScorched) classes.push('erosion-newly-scorched');
      if (preview) {
        classes.push('erosion-preview');
        if (preview.imminent) classes.push('erosion-preview-imminent');
        if (preview.isEscalation) classes.push('erosion-preview-lv2');
      }

      const u = unitAt(st, x, y);
      const ghost = !u ? ui.destroyedGhosts.find((g) => g.x === x && g.y === y) : undefined;
      const trap = st.traps.find((t) => t.x === x && t.y === y);

      let cellAction = '';
      let innerContent = '';
      let targetTagHtml = '';
      let blindSpotTagHtml = '';
      let movePipHtml = '';

      if (st.phase === 'place' && st.placeTurn === me && y === backRow(me)) {
        const isTutTargetPlaceSlot = Boolean(
          isFixedTut && tutPlaceSub && tutPlaceSub.slot === x,
        );
        const isTutMaskedPlaceSlot = Boolean(
          isFixedTut && (!tutPlaceSub || tutPlaceSub.slot !== x),
        );
        if (!isTutMaskedPlaceSlot) {
          classes.push('hl-place-slot');
        }
        if (isTutTargetPlaceSlot) {
          classes.push('tut-target-cell');
        } else if (isFixedTut && !ui.placeSlots[x]) {
          classes.push('tut-masked-cell');
        }
        cellAction = `data-place-cell="${x}"`;
        const stagedCardId = ui.placeSlots[x];
        if (stagedCardId) {
          const c = getCard(stagedCardId);
          innerContent = renderPieceHtml(stagedCardId, me, {
            hp: c.hp,
            maxhp: c.hp,
            selected: !isFixedTut && ui.placeSelectedCardId === stagedCardId,
            draggableSlot: isFixedTut ? undefined : x,
            animCls: 'anim-slam',
          });
        } else {
          const visualCol = flipped ? BOARD_W - 1 - x : x;
          const colLabel = visualCol === 0 ? '左' : visualCol === 1 ? '中' : '右';
          if (isTutTargetPlaceSlot && tutPlaceSub?.cardId) {
            const targetCardName = tutPlaceSub.cardId === 'wani' ? 'ワニ' : 'ターマー';
            innerContent = `<div class="place-slot-hint tut-place-hint">ここをタップ<br>${targetCardName}</div>`;
          } else {
            innerContent =
              placedCount >= 2
                ? `<div class="place-slot-hint is-spare">${colLabel}・空き<br>${isFixedTut ? '控え出撃用' : '移動先'}</div>`
                : `<div class="place-slot-hint">2体配置<br>${colLabel}に置く</div>`;
          }
        }
      } else {
        const isNekoOrigin =
          ui.nekoRushDest !== null && ui.nekoRushDest.x === x && ui.nekoRushDest.y === y;
        const isInOwnRange = hl.rangeCells.has(key) || hl.rushStrikeCells.has(key);
        const isInOwnBlindSpot = hl.blindSpotCells.has(key);
        const isInOwnPassive = hl.passiveCells.has(key);

        if (hl.rangeCells.has(key)) {
          classes.push('hl-range');
          if (ui.actionSubMode === 'active') classes.push('hl-range-focus');
        } else if (hl.rushStrikeCells.has(key)) {
          classes.push('hl-range', 'hl-rush-reach');
          if (ui.actionSubMode === 'active') classes.push('hl-range-focus');
        }
        if (isInOwnBlindSpot) {
          classes.push('hl-blindspot');
          if (hl.unit?.cardId === 'ham') {
            blindSpotTagHtml = '<span class="cell-blind-tag">死角</span>';
          }
        }
        if (isInOwnPassive) {
          classes.push('hl-passive-zone');
        }
        if (isNekoOrigin) {
          classes.push('hl-rush-origin');
        }

        // Enemy Threat Range highlights when inspecting an opponent piece
        if (enemyThreat) {
          if (enemyThreat.attackCells.has(key)) {
            classes.push('hl-enemy-range');
          }
          if (enemyThreat.moveCells.has(key)) {
            classes.push('hl-enemy-move');
          }
          if (enemyThreat.blindSpotCells.has(key)) {
            classes.push('hl-blindspot');
            if (enemyThreat.unit.cardId === 'ham') {
              blindSpotTagHtml = '<span class="cell-blind-tag">死角</span>';
            }
          }
          if (enemyThreat.passiveCells.has(key)) {
            classes.push('hl-passive-zone');
          }
        } else if (comboThreatZoneCells.has(key)) {
          classes.push('hl-combo-threat-zone');
        }

        const unitComboPressure = u ? comboTargetByUid.get(u.uid) : undefined;
        let comboRoleForPiece: 'chance' | 'danger' | 'blocked' | undefined;
        if (unitComboPressure) {
          if (unitComboPressure.blockedByCrow) {
            comboRoleForPiece = 'blocked';
            classes.push('is-combo-target-blocked');
          } else if (unitComboPressure.target.side === me) {
            comboRoleForPiece = 'danger';
            classes.push('is-combo-target-danger');
          } else {
            comboRoleForPiece = 'chance';
            classes.push('is-combo-target-chance');
          }
        }

        const isTutTargetBattleCell = Boolean(
          isFixedTut &&
            tutBattleGuide &&
            ((tutBattleGuide.step.kind === 'DEPLOY' && ui.deployMode) ||
              (tutBattleGuide.actorUid !== null && ui.selectedUnitUid === tutBattleGuide.actorUid)) &&
            tutBattleGuide.step.targetX === x &&
            tutBattleGuide.step.targetY === y,
        );

        const cellPred = hl.predictions.get(key);

        if (deployCells.has(key)) {
          classes.push('hl-deploy');
          if (isTutTargetBattleCell) classes.push('tut-target-cell');
          cellAction = `data-cell-deploy="${key}"`;
          targetTagHtml = `<span class="cell-target-tag is-deploy">出撃</span>`;
        } else if (deployBlockedCells.has(key)) {
          classes.push('hl-deploy-blocked');
        } else if (hl.moveCells.has(key)) {
          classes.push('hl-move');
          if (isInOwnRange) {
            classes.push('hl-both');
          }
          const isComboSafeEscape =
            Boolean(selectedUnitComboDanger) && !comboThreatZoneCells.has(key);
          if (isComboSafeEscape) {
            classes.push('hl-combo-escape');
          }
          if (isTutTargetBattleCell) classes.push('tut-target-cell');
          cellAction = `data-cell-move="${key}"`;
          if (isTutTargetBattleCell) {
            targetTagHtml = `<span class="cell-target-tag is-deploy">ここへ移動</span>`;
          } else {
            movePipHtml = `<span class="cell-move-pip ${isInOwnRange ? 'is-both' : ''}" aria-hidden="true"></span>`;
            if (isComboSafeEscape) {
              targetTagHtml = `<span class="cell-escape-tag">連繋回避</span>`;
            }
          }
        } else if (hl.activeCells.has(key)) {
          classes.push('hl-active');
          if (ui.actionSubMode === 'active') classes.push('hl-active-focus');
          if (isTutTargetBattleCell) classes.push('tut-target-cell');
          cellAction = `data-cell-active="${key}"`;
          const tagText =
            hl.unit && isTrapCard(hl.unit.cardId)
              ? '罠設置'
              : hl.unit && isRushCard(hl.unit.cardId)
                ? ui.nekoRushDest
                  ? '突進'
                  : '突進先'
                : hl.unit?.cardId === 'nafuda' || hl.unit?.cardId === 'lever_mash_time'
                  ? '入替'
                  : '発動';
          targetTagHtml = cellPred && u
            ? renderPredBadgeHtml(cellPred, tagText)
            : `<span class="cell-target-tag is-active">${tagText}</span>`;
        } else if (hl.nekoMultiDestCells.has(key)) {
          classes.push('hl-active');
          if (ui.actionSubMode === 'active') classes.push('hl-active-focus');
          cellAction = `data-cell-neko-dest="${key}"`;
          targetTagHtml = `<span class="cell-target-tag is-active">${hl.unit && isLeverSwapCard(hl.unit.cardId) ? '入替先' : '突進先'}</span>`;
        } else if (hl.nekoDirectEnemyCells.has(key)) {
          classes.push('hl-active');
          if (ui.actionSubMode === 'active') classes.push('hl-active-focus');
          cellAction = `data-cell-neko-enemy="${key}"`;
          targetTagHtml = cellPred && u
            ? renderPredBadgeHtml(cellPred, '突進')
            : `<span class="cell-target-tag is-active">突進</span>`;
        } else if (hl.healCells.has(key)) {
          classes.push('hl-heal');
          if (ui.actionSubMode === 'active') classes.push('hl-active-focus');
          cellAction = `data-cell-heal="${key}"`;
          const tagText =
            hl.unit?.cardId === 'nafuda' || hl.unit?.cardId === 'lever_mash_time'
              ? '入替'
              : '回復';
          targetTagHtml = cellPred && u && hl.unit?.cardId !== 'lever_mash_time'
            ? renderPredBadgeHtml(cellPred, tagText)
            : `<span class="cell-target-tag is-heal">${tagText}</span>`;
        } else if (
          isFixedTut &&
          tutBattleGuide &&
          ((tutBattleGuide.step.kind === 'DEPLOY' && ui.deployMode) ||
            (tutBattleGuide.actorUid !== null && ui.selectedUnitUid === tutBattleGuide.actorUid))
        ) {
          const isActorCell = Boolean(u && u.uid === tutBattleGuide.actorUid);
          if (!isActorCell) {
            classes.push('tut-masked-cell');
          }
        }

        // If no direct action prediction is shown on this cell, surface "what happens if you don't escape"
        // combo threat prediction on threatened own units (complete-information combo pressure!)
        let comboWarnPred: CombatPrediction | null = null;
        if (
          !targetTagHtml &&
          unitComboPressure &&
          !unitComboPressure.blockedByCrow &&
          unitComboPressure.target.side === me &&
          unitComboPressure.primaryChaser
        ) {
          comboWarnPred = unitComboPressure.primaryChaser.prediction;
          targetTagHtml = renderPredBadgeHtml(comboWarnPred, '被連繋', 'combo-warn');
        }

        if (u) {
          let tutPieceCls = '';
          if (isFixedTut && st.phase === 'battle' && st.turnSide === 'A' && !tutReading && tutBattleGuide) {
            if (tutBattleGuide.step.kind === 'DEPLOY') {
              tutPieceCls = 'tut-masked-piece';
            } else if (!ui.selectedUnitUid) {
              if (u.uid === tutBattleGuide.actorUid) {
                tutPieceCls = 'tut-target-unit';
              } else if (u.side === 'A') {
                tutPieceCls = 'tut-masked-piece';
              }
            } else if (u.uid !== tutBattleGuide.actorUid && !isTutTargetBattleCell) {
              tutPieceCls = 'tut-masked-piece';
            }
          }
          innerContent = renderPieceHtml(u.cardId, u.side, {
            hp: u.hp,
            maxhp: u.maxhp,
            uid: u.uid,
            selected: ui.selectedUnitUid === u.uid || ui.inspectedUnitUid === u.uid,
            charged: u.charged,
            sealed: u.sealed,
            buffSealed: u.buffSealed,
            moveLock: u.moveLock,
            centerCount: u.centerCount,
            isCurry: u.isCurry,
            chougouReady: isChougouCard(u.cardId) && !u.isCurry && isChougouActive(st, u),
            nextAtkBonus: u.nextAtkBonus,
            comboRole: comboRoleForPiece,
            animCls: tutPieceCls,
            predictedDamage:
              cellPred?.kind === 'damage'
                ? cellPred.amount
                : comboWarnPred?.kind === 'damage'
                  ? comboWarnPred.amount
                  : undefined,
            predictedHeal: cellPred?.kind === 'heal' ? cellPred.amount : undefined,
            isThreatInspected: Boolean(enemyThreat && enemyThreat.unit.uid === u.uid),
          });
        } else if (ghost) {
          innerContent = renderPieceHtml(ghost.unit.cardId, ghost.unit.side, {
            hp: 0,
            maxhp: ghost.unit.maxhp,
            uid: ghost.unit.uid,
            isCurry: ghost.unit.isCurry,
            isDefeatedGhost: true,
          });
        }
      }

      const erosionLayerCls = newlyScorched
        ? 'erosion-flash-new'
        : erosionExpanded
          ? 'erosion-flash'
          : '';

      const flameSvg =
        ero === 2
          ? `<svg class="erosion-flame-svg is-lv2" viewBox="0 0 64 40" preserveAspectRatio="none" aria-hidden="true">
               <path d="M0,40 L0,22 Q8,8 15,24 Q22,4 32,20 Q42,2 49,22 Q56,10 64,20 L64,40 Z" class="ef-back"/>
               <path d="M4,40 Q12,18 20,30 Q30,12 39,28 Q48,14 58,28 L64,40 Z" class="ef-front"/>
             </svg>`
          : ero === 1
            ? `<svg class="erosion-flame-svg is-lv1" viewBox="0 0 64 32" preserveAspectRatio="none" aria-hidden="true">
                 <path d="M0,32 L0,22 Q10,12 18,24 Q30,10 40,24 Q52,13 64,22 L64,32 Z" class="ef-back"/>
               </svg>`
            : '';

      const erosionCornerBadge =
        ero > 0
          ? `<span class="erosion-dmg-pill lv-${ero}">${ero === 2 ? '侵食-2' : '侵食-1'}</span>`
          : '';

      const watermark =
        ero > 0
          ? `<div class="erosion-layer lv-${ero} ${erosionLayerCls}">${flameSvg}</div>
             <div class="erosion-watermark lv-${ero}">
               <span class="erosion-watermark-kanji">侵</span>
               <span class="erosion-watermark-sub">${ero === 2 ? '毎巡 -2' : '毎巡 -1'}</span>
             </div>
             ${erosionCornerBadge}`
          : '';

      let previewHtml = '';
      if (preview) {
        const pLayerCls = [
          'erosion-preview-layer',
          preview.imminent ? 'is-imminent' : '',
          preview.isEscalation ? 'is-lv2' : '',
        ]
          .filter(Boolean)
          .join(' ');
        const badgeText = preview.isEscalation
          ? preview.imminent
            ? '次侵食-2'
            : `${preview.nextRound}R侵食-2`
          : preview.imminent
            ? `次${preview.nextRound}R侵食`
            : `${preview.nextRound}R侵食`;
        const centerHint =
          ero === 0 && !u && !ghost
            ? `<div class="erosion-preview-watermark ${preview.imminent ? 'is-imminent' : ''}">
                 <span class="erosion-preview-round">${preview.nextRound}R予告</span>
                 <span class="erosion-preview-dmg">侵食-${preview.nextDamage}</span>
               </div>`
            : '';
        previewHtml = `
          <div class="${pLayerCls}"></div>
          ${centerHint}
          <span class="erosion-preview-badge ${preview.imminent ? 'is-imminent' : ''} ${preview.isEscalation ? 'is-lv2' : ''}">${badgeText}</span>
        `;
      }

      const trapBadge = trap
        ? `<span class="trap-badge ${trap.side === me ? 'own-trap' : ''}">罠</span>`
        : '';

      cellsHtml += `
        <div class="${classes.join(' ')}" data-x="${x}" data-y="${y}" ${cellAction}>
          ${watermark}
          ${previewHtml}
          ${movePipHtml}
          ${innerContent}
          ${trapBadge}
          ${blindSpotTagHtml}
          ${targetTagHtml}
        </div>
      `;
    }
  }

  // Connected Range Contour SVG layer (for selected own unit OR inspected enemy threat range)
  let rangeOverlaySvg = '';
  if (hl.unit && (hl.rangeCells.size > 0 || hl.blindSpotCells.size > 0 || hl.rushStrikeCells.size > 0)) {
    const unionRange = new Set<string>([...hl.rangeCells, ...hl.rushStrikeCells]);
    rangeOverlaySvg = renderBoardRangeOverlaySVG({
      origin: { x: hl.unit.x, y: hl.unit.y },
      originSide: hl.unit.side,
      rangeCells: unionRange,
      blindSpotCells: hl.blindSpotCells,
      shapeKind: hl.shapeKind,
      isEnemy: false,
      flipped,
    });
  } else if (enemyThreat) {
    const eGeom = getUnitRangeGeometry(st, enemyThreat.unit);
    rangeOverlaySvg = renderBoardRangeOverlaySVG({
      origin: { x: enemyThreat.unit.x, y: enemyThreat.unit.y },
      originSide: enemyThreat.unit.side,
      rangeCells: enemyThreat.attackCells,
      blindSpotCells: enemyThreat.blindSpotCells,
      shapeKind: eGeom.shapeKind,
      isEnemy: true,
      flipped,
    });
  }

  const enemyThreatBannerHtml = enemyThreat
    ? `<div class="enemy-threat-banner" data-enemy-threat-uid="${enemyThreat.unit.uid}">
         <span class="enemy-threat-pill">敵脅威範囲</span>
         <span class="enemy-threat-text">${escapeHtml(unitDisplayTitle(enemyThreat.unit.cardId, enemyThreat.unit.isCurry))}：${escapeHtml(enemyThreat.statusNote ?? enemyThreat.shapeLabel)}</span>
       </div>`
    : '';

  const comboOverlaySvg =
    comboPressures.length > 0
      ? renderComboPressureOverlaySVG({
          pressures: comboPressures,
          viewerSide: me,
          flipped,
        })
      : '';

  let comboPressureBannerHtml = '';
  if (!enemyThreatBannerHtml && comboPressures.length > 0) {
    const dangerP = comboPressures.find(
      (p) => !p.blockedByCrow && p.target.side === me && p.primaryChaser !== null,
    );
    const chanceP = comboPressures.find(
      (p) => !p.blockedByCrow && p.attackerSide === me && p.primaryChaser !== null,
    );
    const blockedP = comboPressures.find((p) => p.blockedByCrow);
    if (dangerP && dangerP.primaryChaser) {
      const ch = dangerP.primaryChaser;
      const chName = unitDisplayTitle(ch.unit.cardId, ch.unit.isCurry);
      const pred = ch.prediction;
      const detail = `${pred.amount}ダメ${pred.isLethal ? '・撃破' : ''}${pred.comboBonusLabel ? `（${pred.comboBonusLabel}）` : ''}`;
      comboPressureBannerHtml = `<div class="combo-pressure-banner is-danger" data-combo-banner="danger">
        <span class="combo-pressure-pill">連繋警戒</span>
        <span class="combo-pressure-text">逃げないと「${escapeHtml(chName)}」が${escapeHtml(detail)}</span>
      </div>`;
    } else if (chanceP && chanceP.primaryChaser) {
      const ch = chanceP.primaryChaser;
      const chName = unitDisplayTitle(ch.unit.cardId, ch.unit.isCurry);
      const tgName = unitDisplayTitle(chanceP.target.cardId, chanceP.target.isCurry);
      const pred = ch.prediction;
      const detail = `${pred.amount}ダメ${pred.isLethal ? '・撃破' : ''}${pred.comboBonusLabel ? `・${pred.comboBonusLabel}` : ''}`;
      comboPressureBannerHtml = `<div class="combo-pressure-banner is-chance" data-combo-banner="chance">
        <span class="combo-pressure-pill">連繋好機</span>
        <span class="combo-pressure-text">「${escapeHtml(chName)}」→「${escapeHtml(tgName)}」（${escapeHtml(detail)}）</span>
      </div>`;
    } else if (blockedP) {
      comboPressureBannerHtml = `<div class="combo-pressure-banner is-blocked" data-combo-banner="blocked">
        <span class="combo-pressure-pill">連繋封じ</span>
        <span class="combo-pressure-text">カラスとハトの割り込みにより次手番の『連繋』は発動不可</span>
      </div>`;
    }
  }

  const showSkipChip =
    (!isOnlineMode() && st.phase === 'battle' && st.turnSide === 'B') ||
    (st.phase === 'end' && !ui.resultOverlayReady);

  const pieceDockHtml = renderPieceActionDock(hl);
  const topReserveHtml = renderReserveBar(st, opp);
  const bottomReserveHtml = renderReserveBar(st, me);

  return `
    <div class="board-wrap">
      ${topReserveHtml}
      <div class="board-stage">
        <div class="board-frame" id="board-frame">
          ${cellsHtml}
          ${rangeOverlaySvg}
          ${comboOverlaySvg}
          <div class="board-fx-layer" id="board-fx-layer"></div>
        </div>
        ${pieceDockHtml}
        ${enemyThreatBannerHtml || comboPressureBannerHtml}
        <div class="round-toast-host" id="round-toast-host"></div>
        <div class="cutin-host" id="cutin-host"></div>
        <div class="combo-counter-host" id="combo-counter-host" aria-live="polite"></div>
        <div class="board-pop-layer" id="board-pop-layer" aria-live="polite"></div>
        ${
          showSkipChip
            ? `<button class="cpu-skip-chip" data-action="skip-anim">演出スキップ ▸▸</button>`
            : ''
        }
      </div>
      ${bottomReserveHtml}
    </div>
  `;
}

function renderCardInspector(st: GameState, includeActionDeck = true): string {
  const me = localSide();
  const opp = remoteSide();
  let cardId: string | null = null;
  let unit: UnitState | undefined;
  let ownerSide: Side | null = null;
  const isHoverPreview = Boolean(ui.hoverCardId || ui.hoverUnitUid);

  if (isHoverPreview) {
    if (ui.hoverUnitUid) {
      unit = st.units.find((u) => u.uid === ui.hoverUnitUid && u.hp > 0);
    }
    cardId = unit?.cardId ?? ui.hoverCardId;
    ownerSide =
      unit?.side ??
      ui.hoverOwnerSide ??
      (st.phase === 'draft' && cardId ? sidePickedOwner(st, cardId) : null);
  } else if (st.phase === 'draft') {
    cardId = ui.draftFocusId || st.initialPool[0] || null;
    if (cardId) ownerSide = sidePickedOwner(st, cardId);
  } else if (st.phase === 'place') {
    unit = getInspectedUnit();
    cardId = unit?.cardId ?? ui.inspectedCardId ?? ui.placeSelectedCardId ?? st.picks[me][0] ?? null;
    ownerSide =
      unit?.side ??
      ui.inspectedReserveSide ??
      (cardId && st.picks[opp].includes(cardId) ? opp : me);
  } else {
    unit = getInspectedUnit();
    cardId = unit?.cardId ?? ui.inspectedCardId ?? aliveUnits(st, me)[0]?.cardId ?? st.picks[me][0] ?? null;
    ownerSide =
      unit?.side ??
      ui.inspectedReserveSide ??
      (cardId && st.picks[opp].includes(cardId) ? opp : me);
  }

  return renderPermanentInspectorPanel(st, cardId, unit, {
    localSide: me,
    isHoverPreview,
    ownerSide,
    actionDeckHtml: includeActionDeck ? renderActionDeck(st) : '',
  });
}

function refreshHoverInspectorDOM(): void {
  if (ui.screen === 'game') {
    const slot = rootEl.querySelector('[data-pc-inspector-slot="1"]');
    if (slot) {
      slot.innerHTML = renderCardInspector(ui.game, ui.game.phase === 'draft');
    }
  } else if (ui.screen === 'dex' && ui.dexTab === 'cards') {
    const slot = rootEl.querySelector('[data-dex-preview-slot="1"]');
    if (slot) {
      const cid = ui.hoverCardId ?? ui.dexSelectedCardId;
      slot.innerHTML = renderPermanentInspectorPanel(ui.game, cid, undefined, {
        localSide: 'A',
        isHoverPreview: Boolean(ui.hoverCardId),
        ownerSide: null,
      });
    }
  }
}

function renderActionDeck(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const oppShort = opponentShortLabel();
  const isFixedTut = isEp1TutorialActive();
  const tutReading = isTutorialReadingDialogue();

  if (st.phase === 'draft') {
    if (isFixedTut) {
      if (tutReading) {
        return `
          <div class="action-deck">
            <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
              次へ（${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}） ▾
            </button>
          </div>
        `;
      }
      const step = st.pickTurn === 'A' ? getTutorialDraftStep(st) : null;
      const targetCid = step?.side === 'A' ? step.cardId : null;
      const targetName = targetCid ? getCard(targetCid).name : '';
      const canConfirm = Boolean(targetCid && st.pool.includes(targetCid));
      return `
        <div class="action-deck">
          <button class="btn btn-primary ${canConfirm ? 'tut-target-btn' : ''}" data-action="confirm-draft-pick" ${canConfirm ? '' : 'disabled'}>
            ${canConfirm ? `この札を取る（${escapeHtml(targetName)}）` : 'タナカが札を選んでいます…'}
          </button>
          ${
            ui.draftFocusId
              ? `<button class="btn btn-compact" data-action="open-detail" data-card-id="${ui.draftFocusId}">詳細</button>`
              : ''
          }
        </div>
      `;
    }

    const focusId = ui.draftFocusId;
    const isPickable =
      st.pickTurn === me && focusId !== null && st.pool.includes(focusId);
    const focusName = focusId ? getCard(focusId).name : '';
    const focusOwner = focusId ? sidePickedOwner(st, focusId) : null;
    const statusMsg =
      st.pickTurn === opp
        ? `${oppShort}が札を選んでいます…`
        : isPickable
          ? `「${focusName}」を選択中`
          : focusOwner === opp
            ? `相手取得済み（${focusName}）`
            : focusOwner === me
              ? `自分取得済み（${focusName}）`
              : '未取得の札をタップして選択';

    return `
      <div class="action-deck">
        <button class="btn btn-primary" data-action="confirm-draft-pick" ${isPickable ? '' : 'disabled'}>
          ${isPickable ? `この札を取る（${escapeHtml(focusName)}）` : escapeHtml(statusMsg)}
        </button>
        ${
          focusId
            ? `<button class="btn btn-compact" data-action="open-detail" data-card-id="${focusId}">詳細</button>`
            : ''
        }
      </div>
    `;
  }

  if (st.phase === 'place') {
    if (st.placeTurn !== me) {
      return `<div class="action-deck"><button class="btn" disabled>${isFixedTut ? 'タナカが配置中…' : `${escapeHtml(oppShort)}が配置中…`}</button></div>`;
    }
    const tutSub = isFixedTut ? getTutorialPlacementSubstep() : null;
    const placedCount = ui.placeSlots.filter((s) => s !== null).length;
    const readyToCommit = isFixedTut ? tutSub?.stage === 'commit' : placedCount === 2;
    const trayHtml = st.picks[me].map((cid) => {
      const c = getCard(cid);
      const isPlaced = ui.placeSlots.includes(cid);
      const isPendingReserve = placedCount === 2 && !isPlaced;
      const isSel = ui.placeSelectedCardId === cid;
      const isTutTarget = Boolean(isFixedTut && tutSub?.cardId === cid);
      const isTutMasked = Boolean(
        isFixedTut && !isPlaced && !isPendingReserve && tutSub?.cardId !== cid,
      );
      const subText = isPlaced
        ? `♥${c.hp} 配置済`
        : isPendingReserve
          ? `♥${c.hp} 控え`
          : isFixedTut
            ? `♥${c.hp} ${isTutTarget ? '配置中' : '待機'}`
            : `♥${c.hp} ドラッグ可`;
      return `
        <div class="tray-card ${c.threat ? 'is-threat' : ''} ${isPlaced ? 'placed' : ''} ${isPendingReserve ? 'is-reserve-pending' : ''} ${isSel ? 'selected-place' : ''} ${isTutTarget ? 'tut-target-card' : ''} ${isTutMasked ? 'tut-masked' : ''}"
             data-tray-card="${cid}">
          <img class="tray-card-art" src="${c.artPath}" alt="${escapeHtml(c.name)}">
          <div class="tray-card-info">
            <span class="tray-card-name">${escapeHtml(c.name)}</span>
            <span class="tray-card-sub">${subText}</span>
          </div>
          ${isPendingReserve ? '<span class="tray-reserve-badge">控え</span>' : ''}
        </div>
      `;
    }).join('');

    if (isFixedTut && tutReading) {
      return `
        <div class="place-tray tut-reading-lock">${trayHtml}</div>
        <div class="action-deck">
          <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
            次へ（${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}） ▾
          </button>
        </div>
      `;
    }

    return `
      <div class="place-tray">${trayHtml}</div>
      <div class="action-deck">
        ${isFixedTut ? '' : '<button class="btn btn-compact" data-action="auto-fill-place">おまかせ</button>'}
        <button class="btn btn-primary ${isFixedTut && readyToCommit ? 'tut-target-btn' : ''}" data-action="commit-placement" ${readyToCommit ? '' : 'disabled'}>
          ${readyToCommit ? '配置完了（残り1体は控え）' : isFixedTut && tutSub ? tutSub.hint : 'まず2体を配置（残り1体は控え）'}
        </button>
      </div>
    `;
  }

  if (st.phase === 'battle') {
    if (st.turnSide !== me) {
      if (isOnlineMode()) {
        return `
          <div class="action-deck">
            <span class="deck-hint">${escapeHtml(oppShort)}の手番です（相手の操作を待っています…）</span>
          </div>
        `;
      }
      return `
        <div class="action-deck">
          <button class="btn" data-action="skip-anim">${isFixedTut ? 'タナカの手番中…（タップで早送り）' : 'CPUの手番中…（タップでスキップ）'}</button>
        </div>
      `;
    }

    if (isFixedTut && tutReading) {
      return `
        <div class="action-deck">
          <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
            次へ（${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}） ▾
          </button>
        </div>
      `;
    }

    if (ui.deployMode && st.reserve[me]) {
      const resCard = getCard(st.reserve[me]!);
      const deployDests = getDeployDestinations(st, me);
      const hintHtml =
        deployDests.length > 0
          ? `<span class="deck-hint is-deploy">青緑に光る自陣最後列マス（空き${deployDests.length}）をクリックで「${escapeHtml(resCard.name)}」を出撃（1手番消費・出撃ターン行動不可）</span>`
          : `<span class="deck-hint is-warn">出撃不可：自陣最後列3マスがすべて埋まっています（駒を動かして空きマスを作ってください）</span>`;
      return `
        <div class="action-deck">
          ${hintHtml}
          <button class="btn btn-compact" data-action="cancel-deploy">戻る</button>
        </div>
      `;
    }

    const hl = getSelectedUnitHighlights(st);
    const u = hl.unit;

    const buttons: string[] = [];

    if (isFixedTut) {
      const guide = getTutorialPlayerBattleGuide(st);
      const guideText = guide
        ? guide.step.kind === 'DEPLOY'
          ? '光る自控え『レオンの弾丸』をクリックして右端(C5)へ出撃'
          : !u
            ? `光る駒（${getCard(guide.step.cardId).name}）をタップしてください`
            : guide.step.kind === 'MOVE'
              ? '青緑に光るマスをタップして移動'
              : '朱色に光る対象（または駒上の発動ボタン）をタップ'
        : '女将の案内に従って操作してください';
      buttons.push(`<span class="deck-hint is-active">${escapeHtml(guideText)}</span>`);
      buttons.push(`<button class="btn btn-compact tut-masked" disabled>休止(残${2 - st.passes.A})</button>`);
      return `<div class="action-deck">${buttons.join('')}</div>`;
    }

    if (!u) {
      const hasRes = Boolean(st.reserve[me]);
      const deployCount = hasRes ? getDeployDestinations(st, me).length : 0;
      const idleHint = !hasRes
        ? '自軍の駒をクリックで移動・発動（敵の駒で効果確認）'
        : deployCount > 0
          ? `盤面の駒をクリックで移動・発動／左の自軍番付（控え）で出撃（最後列空き${deployCount}マス）`
          : '盤面の駒をクリックで移動・発動（控えは最後列満員のため出撃不可）';
      buttons.push(`<span class="deck-hint">${idleHint}</span>`);
    } else if (!hl.canActivate) {
      buttons.push(
        `<span class="deck-hint is-warn">${escapeHtml(hl.activeDisabledReason || '発動不可')}</span>`,
      );
    } else if (hl.selfActive) {
      const selfHint =
        u.cardId === 'turmeric_rice'
          ? `駒上の「${escapeHtml(hl.activeButtonLabel)}」で即『カレー』変身`
          : `駒上の「${escapeHtml(hl.activeButtonLabel)}」で溜め（次手番3ダメ）`;
      buttons.push(`<span class="deck-hint">${selfHint}</span>`);
    } else if (ui.actionSubMode === 'active') {
      buttons.push(
        `<span class="deck-hint is-active">${escapeHtml(hl.activeGuideText || '光る対象をタップで発動')}</span>`,
      );
    } else {
      buttons.push(
        `<span class="deck-hint">青緑マスで移動／駒上の「${escapeHtml(hl.activeButtonLabel)}」または朱枠タップで発動</span>`,
      );
    }

    const canPass = st.passes[me] < 2;
    const allActs = getAllActions(st, me);
    const isForcedPass = allActs.length === 1 && allActs[0].type === 'PASS' && allActs[0].forced;

    if (isForcedPass) {
      buttons.push(
        `<button class="btn btn-primary btn-compact" data-action="pass-turn" data-forced="1">強制パス</button>`,
      );
    } else {
      buttons.push(
        `<button class="btn btn-compact" data-action="pass-turn" ${canPass ? '' : 'disabled'}>休止(残${2 - st.passes[me]})</button>`,
      );
    }

    return `<div class="action-deck">${buttons.join('')}</div>`;
  }

  // End phase bottom banner (visible when result overlay is dismissed)
  const storyEp = getActiveStoryEpisode();
  const reason = getWinReasonDescription(st);
  const winText =
    st.winner === 'draw'
      ? '引き分け'
      : st.winner === me
        ? st.winReason === 'sasaki'
          ? '特殊勝利！'
          : 'あなたの勝利！'
        : `${oppShort}の勝利`;

  if (isOnlineMode()) {
    const canProceed = ui.online.connected && !ui.online.opponentLeft;
    const rawSeries = ui.online.series;
    const liveSeries =
      rawSeries && st.winner ? recordSeriesGameResult(rawSeries, st.winner) : rawSeries;
    const isBo3 = liveSeries?.matchFormat === 'bo3';
    const isBo3Ongoing = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner === null);
    const bo3Score = isBo3 && liveSeries ? formatSeriesScoreFromPerspective(liveSeries, me) : null;
    const bannerTitle =
      isBo3 && liveSeries && bo3Score
        ? isBo3Ongoing
          ? `${winText}（BO3 ${bo3Score.withDraws}）`
          : `${liveSeries.seriesWinner === me ? 'BO3勝利！' : 'BO3敗北'}（${bo3Score.withDraws}）`
        : winText;
    const primaryBtn = isBo3Ongoing && liveSeries
      ? ui.online.role === 'host'
        ? `<button class="btn btn-primary btn-compact" data-action="online-next-game" ${canProceed ? '' : 'disabled'}>第${liveSeries.gameNumber + 1}戦へ</button>`
        : `<button class="btn btn-primary btn-compact" data-action="online-next-game-ready" ${canProceed && !ui.online.nextGameWaiting ? '' : 'disabled'}>${ui.online.nextGameWaiting ? '準備済' : '次戦準備'}</button>`
      : ui.online.role === 'host'
        ? `<button class="btn btn-primary btn-compact" data-action="online-rematch" ${canProceed ? '' : 'disabled'}>${isBo3 ? 'BO3再戦' : 'もう一戦'}</button>`
        : `<button class="btn btn-primary btn-compact" data-action="online-rematch" ${canProceed && !ui.online.rematchWaiting ? '' : 'disabled'}>${ui.online.rematchWaiting ? '要請済' : '再戦要請'}</button>`;
    return `
      <div class="result-banner">
        <div style="min-width:0;">
          <div class="result-title">${escapeHtml(bannerTitle)}</div>
          <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}（第${st.round}巡・${st.turnCount}手）</div>
        </div>
        <div class="result-banner-actions">
          <button class="btn btn-compact" data-action="show-result-overlay">結果</button>
          <button class="btn btn-compact" data-action="online-leave">退出</button>
          ${primaryBtn}
        </div>
      </div>
    `;
  }

  if (storyEp) {
    const won = st.winner === 'A';
    return `
      <div class="result-banner">
        <div style="min-width:0;">
          <div class="result-title">${escapeHtml(winText)}</div>
          <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}（第${st.round}巡・${st.turnCount}手）</div>
        </div>
        <div class="result-banner-actions">
          <button class="btn btn-compact" data-action="show-result-overlay">結果</button>
          <button class="btn btn-compact" data-action="open-story">話選択</button>
          ${
            won
              ? '<button class="btn btn-primary btn-compact" data-action="story-to-epilogue">結末会話へ</button>'
              : '<button class="btn btn-primary btn-compact" data-action="story-retry-battle">再挑戦</button>'
          }
        </div>
      </div>
    `;
  }

  return `
    <div class="result-banner">
      <div style="min-width:0;">
        <div class="result-title">${escapeHtml(winText)}</div>
        <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}（第${st.round}巡・${st.turnCount}手）</div>
      </div>
      <div class="result-banner-actions">
        <button class="btn btn-compact" data-action="show-result-overlay">結果</button>
        <button class="btn btn-compact" data-action="go-title">タイトル</button>
        <button class="btn btn-primary btn-compact" data-action="new-game">もう一戦</button>
      </div>
    </div>
  `;
}

function renderAndonSvg(mode: 'lit' | 'out' | 'dim'): string {
  const paperFill = mode === 'lit' ? '#f2b648' : mode === 'dim' ? '#efe6d0' : '#4a4e69';
  const paperOpacity = mode === 'lit' ? '0.95' : mode === 'dim' ? '0.55' : '0.35';
  const glowCls = mode === 'lit' ? 'andon-glow' : '';
  const flame =
    mode === 'lit'
      ? `<path d="M16 14 C19 18, 19 22, 16 24 C13 22, 13 18, 16 14 Z" fill="#e2553f" />
         <circle cx="16" cy="21" r="2.2" fill="#efe6d0" />`
      : mode === 'out'
        ? `<path class="andon-flame-out" d="M16 15 C18.5 18.5, 18.5 22, 16 23.5 C13.5 22, 13.5 18.5, 16 15 Z" fill="#f2b648" />`
        : `<circle cx="16" cy="20" r="2.2" fill="#f2b648" opacity="0.7" />`;

  return `
    <svg class="andon-svg ${glowCls}" viewBox="0 0 32 42" aria-hidden="true">
      <rect x="6" y="3" width="20" height="3" rx="1" fill="#efe6d0" stroke="#171a2e" stroke-width="1.5"/>
      <rect x="8" y="6" width="16" height="25" fill="${paperFill}" fill-opacity="${paperOpacity}" stroke="#171a2e" stroke-width="2"/>
      <line x1="8" y1="14" x2="24" y2="14" stroke="#171a2e" stroke-width="1.2" opacity="0.6"/>
      <line x1="8" y1="23" x2="24" y2="23" stroke="#171a2e" stroke-width="1.2" opacity="0.6"/>
      ${flame}
      <rect x="5" y="31" width="22" height="4" rx="1" fill="#efe6d0" stroke="#171a2e" stroke-width="1.5"/>
      <rect x="8" y="35" width="4" height="4" fill="#4a4e69"/>
      <rect x="20" y="35" width="4" height="4" fill="#4a4e69"/>
    </svg>
  `;
}

function renderMatchResultOverlay(st: GameState): string {
  if (st.phase !== 'end' || !st.winner || !ui.resultOverlayReady || ui.resultOverlayDismissed) {
    return '';
  }

  const me = localSide();
  const opp = remoteSide();
  const storyEp = getActiveStoryEpisode();
  const arcadeStage = isArcadeMode() ? ui.arcadeActiveMatchStage : null;
  const arcadeRun = arcadeStage ? ui.arcadeRun : null;
  const gameOutcome = st.winner === me ? 'win' : st.winner === opp ? 'lose' : 'draw';
  const rawSeries = isOnlineMode() ? ui.online.series : null;
  const liveSeries =
    rawSeries && st.winner ? recordSeriesGameResult(rawSeries, st.winner) : rawSeries;
  const isBo3 = Boolean(liveSeries && liveSeries.matchFormat === 'bo3');
  const isBo3Decided = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner !== null);
  const isBo3Ongoing = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner === null);
  const bo3Score = isBo3 && liveSeries ? formatSeriesScoreFromPerspective(liveSeries, me) : null;
  const outcome =
    isBo3Decided && liveSeries
      ? liveSeries.seriesWinner === me
        ? 'win'
        : liveSeries.seriesWinner === opp
          ? 'lose'
          : 'draw'
      : gameOutcome;
  const reason = getWinReasonDescription(st);
  const myAlive = aliveUnits(st, me).length;
  const oppAlive = aliveUnits(st, opp).length;

  const roofLabel = isOnlineMode()
    ? isBo3 && liveSeries
      ? isBo3Decided
        ? `BO3 シリーズ決着 [${ui.online.roomCode}]`
        : `BO3 第${liveSeries.gameNumber}戦 [${ui.online.roomCode}]`
      : `番付 [${ui.online.roomCode}] ・ ${outcome === 'win' ? '勝 負 決 着' : outcome === 'lose' ? '対 局 終 了' : '引 き 分 け'}`
    : arcadeStage
      ? `アーケード 第${arcadeStage.stage}戦 ・ ${outcome === 'win' ? '勝 負 決 着' : outcome === 'lose' ? '連 勝 終 了' : '引 分 終 了'}`
      : storyEp
        ? `${getStoryArcMeta(storyEp.arc).epPrefix ? `${getStoryArcMeta(storyEp.arc).epPrefix} ` : ''}${storyEp.numeral} ・ ${outcome === 'win' ? '勝 負 決 着' : outcome === 'lose' ? '対 局 終 了' : '引 き 分 け'}`
        : outcome === 'win'
          ? '宿 場 番 付 ・ 勝 負 決 着'
          : outcome === 'lose'
            ? '宿 場 番 付 ・ 対 局 終 了'
            : '宿 場 番 付 ・ 引 き 分 け';

  const hankoMain = outcome === 'win' ? '勝' : outcome === 'lose' ? '敗' : '引';
  const hankoSub = isBo3Decided
    ? outcome === 'win'
      ? '制覇'
      : '惜敗'
    : outcome === 'win'
      ? '白星'
      : outcome === 'lose'
        ? '黒星'
        : '引分';

  const mainTitle =
    isBo3 && liveSeries
      ? isBo3Decided
        ? outcome === 'win'
          ? 'シリーズ勝利！'
          : 'シリーズ敗北'
        : gameOutcome === 'win'
          ? `第${liveSeries.gameNumber}戦 勝利！`
          : gameOutcome === 'lose'
            ? `第${liveSeries.gameNumber}戦 敗北`
            : `第${liveSeries.gameNumber}戦 引き分け`
      : outcome === 'win'
        ? st.winReason === 'sasaki'
          ? '特殊勝利！'
          : arcadeRun
            ? `${arcadeRun.streak}連勝達成！`
            : 'あなたの勝利'
        : outcome === 'lose'
          ? '敗北'
          : '引き分け';

  const subtitle = isOnlineMode()
    ? isBo3 && liveSeries && bo3Score
      ? isBo3Decided
        ? `全${liveSeries.gameNumber}戦・スコア ${bo3Score.withDraws} で決着！同一ルーム・同一設定で再戦できます。`
        : gameOutcome === 'draw'
          ? `引き分けは勝ち数に数えません（現在 ${bo3Score.withDraws}）。先後を入れ替えて第${liveSeries.gameNumber + 1}戦へ。`
          : `現在スコア ${bo3Score.withDraws}（2本先取）。先後を入れ替えて第${liveSeries.gameNumber + 1}戦へ進みます。`
      : outcome === 'win'
        ? `${opponentShortLabel()}に勝利！同じルームで再戦できます。`
        : outcome === 'lose'
          ? `${opponentShortLabel()}の勝利。同じルームで再戦できます。`
          : '互いに譲らぬ引き分けとなりました。'
    : arcadeStage && arcadeRun
      ? outcome === 'win'
        ? `${arcadeStage.stage}人目：${arcadeStage.persona.name}を撃破！次は第${arcadeRun.currentStage}戦へ。`
        : outcome === 'draw'
          ? `引き分けのため連勝終了（勝ち星加算なし）。連勝記録を確認できます。`
          : `${arcadeStage.stage}人目：${arcadeStage.persona.name}（${arcadeStage.tier.rankName}）に敗北。連勝記録を確認できます。`
      : storyEp
        ? outcome === 'win'
          ? `${storyEp.opponentName}に勝利！結末会話へ進めます。`
          : 'この話の対戦からそのまま再挑戦できます。'
        : outcome === 'win'
          ? '見事な采配。行灯に灯がともりました。'
          : outcome === 'lose'
            ? '行灯の火が落ちました。次の一戦へ。'
            : '互いに譲らぬ決着となりました。';

  const leftAndon = renderAndonSvg(outcome === 'win' ? 'lit' : outcome === 'lose' ? 'out' : 'dim');
  const rightAndon = renderAndonSvg(outcome === 'win' ? 'lit' : outcome === 'lose' ? 'out' : 'out');

  let bo3BoardHtml = '';
  if (isBo3 && liveSeries && bo3Score) {
    const renderWinDots = (wins: number, sideCls: 'mine' | 'opp') =>
      [0, 1]
        .map((i) => `<span class="bo3-win-dot ${sideCls} ${i < wins ? 'is-won' : ''}"></span>`)
        .join('');
    const nextDraftSide = getDraftFirstForGame(liveSeries.game1DraftFirst, liveSeries.gameNumber + 1);
    const nextOrderNote = isBo3Ongoing
      ? `<div class="bo3-next-order">次戦（第${liveSeries.gameNumber + 1}戦）のドラフト先手：${nextDraftSide === me ? 'あなた（バトル後攻）' : `${escapeHtml(opponentShortLabel())}（バトル後攻）`}</div>`
      : '';
    const drawNote =
      liveSeries.draws > 0
        ? `<div class="bo3-draw-note">引き分け：${liveSeries.draws}戦（勝数加算なし${liveSeries.draws >= 2 && isBo3Ongoing ? '・2本先取まで上限なしで継続' : ''}）</div>`
        : '';
    bo3BoardHtml = `
      <div class="bo3-result-board" data-bo3-result-board="1">
        <div class="bo3-result-head">BO3（2本先取）・第${liveSeries.gameNumber}戦${isBo3Decided ? 'で決着' : '終了'}</div>
        <div class="bo3-result-score-row">
          <span class="bo3-side-name">あなた</span>
          <span class="bo3-dots">${renderWinDots(bo3Score.myWins, 'mine')}</span>
          <span class="bo3-score-num" data-bo3-result-score="${bo3Score.compact}">${bo3Score.myWins} - ${bo3Score.oppWins}</span>
          <span class="bo3-dots">${renderWinDots(bo3Score.oppWins, 'opp')}</span>
          <span class="bo3-side-name">${escapeHtml(opponentShortLabel())}</span>
        </div>
        ${drawNote}
        ${nextOrderNote}
      </div>
    `;
  }

  let ctaHtml = '';
  if (isOnlineMode()) {
    const canProceed = ui.online.connected && !ui.online.opponentLeft;
    const isGuestDisconnected = ui.online.role === 'guest' && ui.online.peerDisconnected && !ui.online.opponentLeft;
    const isHostWaitingReconnect = ui.online.role === 'host' && ui.online.peerDisconnected && !ui.online.opponentLeft;
    const peerNote = ui.online.opponentLeft
      ? '<div class="online-rematch-note is-warn">相手がルームを退出しました</div>'
      : isHostWaitingReconnect
        ? '<div class="online-rematch-note is-warn">ゲストとの接続が切れました（再接続待機中…）</div>'
        : isGuestDisconnected
          ? '<div class="online-rematch-note is-warn">ホストとの接続が切れました。「再接続を試す」で復帰できます。</div>'
          : isBo3Ongoing
            ? ui.online.nextGameReadyByPeer
              ? '<div class="online-rematch-note is-ready">相手が次戦の準備を完了しました！</div>'
              : ui.online.nextGameWaiting
                ? '<div class="online-rematch-note">ホストの次戦開始を待っています…</div>'
                : ''
            : ui.online.rematchRequestedByPeer
              ? '<div class="online-rematch-note is-ready">相手が再戦を希望しています！</div>'
              : ui.online.rematchWaiting
                ? '<div class="online-rematch-note">ホストの再戦開始を待っています…</div>'
                : '';

    const mainBtn = isGuestDisconnected
      ? '<button class="btn btn-primary result-cta-main" data-action="online-guest-reconnect">再接続を試す</button>'
      : isBo3Ongoing && liveSeries
        ? ui.online.role === 'host'
          ? `<button class="btn btn-primary result-cta-main" data-action="online-next-game" ${canProceed ? '' : 'disabled'}>次のゲームへ（第${liveSeries.gameNumber + 1}戦を開始）</button>`
          : `<button class="btn btn-primary result-cta-main" data-action="online-next-game-ready" ${canProceed && !ui.online.nextGameWaiting ? '' : 'disabled'}>${ui.online.nextGameWaiting ? '次戦準備完了・開始待ち…' : `第${liveSeries.gameNumber + 1}戦の準備完了`}</button>`
        : ui.online.role === 'host'
          ? `<button class="btn btn-primary result-cta-main" data-action="online-rematch" ${canProceed ? '' : 'disabled'}>${isBo3 ? '同一設定でもう一度BO3（再戦）' : 'もう一戦（再戦を開始）'}</button>`
          : `<button class="btn btn-primary result-cta-main" data-action="online-rematch" ${canProceed && !ui.online.rematchWaiting ? '' : 'disabled'}>${ui.online.rematchWaiting ? '再戦リクエスト送信済み…' : '再戦をリクエスト'}</button>`;
    ctaHtml = `
      <div class="result-cta-stack">
        ${peerNote}
        ${mainBtn}
        <div class="result-cta-row">
          <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
          <button class="btn btn-secondary-result" data-action="online-leave">ルームを退出</button>
        </div>
      </div>
    `;
  } else if (arcadeStage && arcadeRun) {
    ctaHtml =
      outcome === 'win'
        ? `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="arcade-next-stage">次の相手へ（第${arcadeRun.currentStage}戦） ▸</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
              <button class="btn btn-secondary-result" data-action="arcade-retire">記録を出して終了</button>
            </div>
          </div>
        `
        : `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="arcade-open-result">連勝記録・画像出力へ ▸</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
              <button class="btn btn-secondary-result" data-action="arcade-restart">もう一度挑戦</button>
            </div>
          </div>
        `;
  } else if (storyEp) {
    ctaHtml =
      outcome === 'win'
        ? `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="story-to-epilogue">結末会話へ進む ▸</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
              <button class="btn btn-secondary-result" data-action="open-story">話選択へ</button>
            </div>
          </div>
        `
        : `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="story-retry-battle">この話の対戦から再挑戦</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="story-replay-intro">冒頭会話へ</button>
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
              <button class="btn btn-secondary-result" data-action="open-story">話選択へ</button>
            </div>
          </div>
        `;
  } else {
    ctaHtml = `
      <div class="result-cta-stack">
        <button class="btn btn-primary result-cta-main" data-action="new-game">もう一戦（再戦）</button>
        <div class="result-cta-row">
          <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">盤面を確認</button>
          <button class="btn btn-secondary-result" data-action="go-title">タイトルへ</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="match-result-overlay outcome-${outcome}" data-result-overlay="1">
      <div class="result-plaque">
        <div class="result-plaque-roof">
          ${leftAndon}
          <span class="result-roof-label">${escapeHtml(roofLabel)}</span>
          ${rightAndon}
        </div>
        <div class="result-plaque-body">
          <div class="result-stamp-row">
            <div class="result-hanko">
              <span class="result-hanko-main">${hankoMain}</span>
              <span class="result-hanko-sub">${hankoSub}</span>
            </div>
            <div class="result-headline-col">
              <div class="result-main-title">${escapeHtml(mainTitle)}</div>
              <div class="result-subtitle">${escapeHtml(subtitle)}</div>
            </div>
          </div>

          <div class="result-reason-box">${escapeHtml(reason.detail)}</div>

          ${bo3BoardHtml}

          <div class="result-stats-row">
            <div class="result-stat-chip">
              <span class="result-stat-label">経過巡</span>
              <span class="result-stat-val">第${st.round}巡</span>
            </div>
            <div class="result-stat-chip">
              <span class="result-stat-label">総手数</span>
              <span class="result-stat-val">${st.turnCount}手</span>
            </div>
            <div class="result-stat-chip">
              <span class="result-stat-label">残存（己 / 敵）</span>
              <span class="result-stat-val">${myAlive} / ${oppAlive}</span>
            </div>
          </div>

          ${ctaHtml}
        </div>
      </div>
    </div>
  `;
}

function renderOnlineDisconnectOverlay(st: GameState): string {
  if (!isOnlineMode() || !ui.online.peerDisconnected || st.phase === 'end') return '';
  const isLeft = ui.online.opponentLeft;
  const isHost = ui.online.role === 'host';
  const title = isLeft ? '相手が退出しました' : '相手との接続が切れました';
  const body = isLeft
    ? '相手がルームから退出したため、この対局は終了となります。'
    : isHost
      ? `ゲストが同じルームコード（${ui.online.roomCode}）で再接続すると、現在の盤面から途中復帰できます。そのまま終了することも可能です。`
      : 'ホストのルームが開いていれば「再接続を試す」で現在の盤面へ途中復帰できます。';

  return `
    <div class="modal-backdrop online-disconnect-backdrop" data-online-disconnect="1">
      <div class="modal-sheet online-disconnect-sheet" data-stop-prop="1">
        <div class="modal-head">
          <span class="modal-title">${escapeHtml(title)}</span>
        </div>
        <div class="modal-body">
          <div class="detail-effect-box">${escapeHtml(ui.online.disconnectMessage || body)}</div>
          ${!isLeft ? `<p class="online-disconnect-hint">${escapeHtml(body)}</p>` : ''}
          ${
            !isLeft && !isHost
              ? '<button class="btn btn-primary" data-action="online-guest-reconnect">再接続を試す</button>'
              : ''
          }
          <button class="btn ${isLeft || isHost ? 'btn-primary' : ''}" data-action="online-leave">対戦を終了して対戦選択へ</button>
        </div>
      </div>
    </div>
  `;
}

function renderDesktopRoster(st: GameState): string {
  const me = localSide();
  const opp = remoteSide();
  const renderMini = (side: Side) => {
    const picks = st.picks[side];
    if (!picks.length) return `<div style="font-size:11px;color:var(--ink-muted);">未ピック</div>`;
    return picks
      .map((cid) => {
        const c = getCard(cid);
        const unit = st.units.find((u) => u.side === side && u.cardId === cid);
        const isReserve = !unit && st.reserve[side] === cid;
        const dead = unit && unit.hp <= 0;
        const hpLabel = unit ? (dead ? '破壊' : `♥${unit.hp}`) : isReserve ? `控え ♥${c.hp}` : `♥${c.hp}`;
        return `
          <div class="pick-slot filled ${c.threat ? 'is-threat' : ''}" style="${dead ? 'opacity:0.45;' : ''}"
               data-action="open-detail" data-card-id="${cid}" ${unit ? `data-uid="${unit.uid}"` : ''}>
            <img class="pick-slot-thumb" src="${c.artPath}" alt="${escapeHtml(c.name)}">
            <span class="pick-slot-name">${escapeHtml(c.name)} (${hpLabel})</span>
          </div>
        `;
      })
      .join('');
  };

  const enemyHeading = `敵軍(${escapeHtml(opponentShortLabel())})`;
  return `
    <div class="desktop-roster">
      <div class="desktop-roster-grid">
        <div>
          <div style="font-size:10px;font-weight:700;color:var(--accent-vermilion);margin-bottom:3px;">${enemyHeading}</div>
          <div style="display:flex;flex-direction:column;gap:3px;">${renderMini(opp)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:700;color:var(--bg-night);margin-bottom:3px;">自軍(あなた)</div>
          <div style="display:flex;flex-direction:column;gap:3px;">${renderMini(me)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderDesktopLog(st: GameState): string {
  const lines = st.log
    .slice(-30)
    .reverse()
    .map((line) => `<div class="log-line">${escapeHtml(line)}</div>`)
    .join('');

  return `
    <div class="desktop-log">
      <div class="desktop-log-head">対局記録（最新順）</div>
      <div class="desktop-log-body">${lines}</div>
    </div>
  `;
}

function renderModal(st: GameState): string {
  if (!ui.modal) return '';

  if (ui.modal === 'detail' && ui.modalCardId) {
    const c = getCard(ui.modalCardId);
    const unit = ui.modalUnitUid
      ? st.units.find((u) => u.uid === ui.modalUnitUid)
      : undefined;
    const displayName = unitDisplayTitle(c.id, unit?.isCurry);
    const displayArt = unitArtPath(c.id, unit?.isCurry);
    const hpText = unit ? `${Math.max(unit.hp, 0)} / ${unit.maxhp}` : `${c.hp}`;
    const shape = getPieceShapeForCard(c.id);
    const moveMeta = MOVE_BADGE_META[c.move];
    const expLabel = c.expansionId === 'exp02' ? '第2弾 カレー編（六角駒）' : '第1弾 基本セット（将棋駒）';
    const previewUnit: UnitState = unit ?? {
      uid: 'preview',
      cardId: c.id,
      side: 'A',
      x: c.id === 'uyu' ? 0 : 1,
      y: 3,
      hp: c.hp,
      maxhp: c.hp,
      charged: c.id === 'ham',
      sealed: 0,
      moveLock: 0,
      centerCount: 0,
    };
    const rangeGeom = getUnitRangeGeometry(st, previewUnit);
    const hasBlindSpot = c.id === 'ham' || c.id === 'uyu';

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet ${c.threat ? 'is-threat' : ''}" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">${escapeHtml(displayName)}</span>
            <button class="icon-btn" data-action="close-modal">閉じる</button>
          </div>
          <div class="modal-body">
            <div class="detail-hero">
              <div class="detail-art-frame">
                <img src="${displayArt}" alt="${escapeHtml(displayName)}">
              </div>
              <div class="detail-meta">
                ${c.threat ? '<span class="inspector-tag tag-threat" style="width:max-content;">⚠ 要注意カード</span>' : ''}
                <div style="font-size:11px;font-weight:700;opacity:0.85;">${expLabel}</div>
                ${c.role ? `<div style="font-size:12px;font-weight:700;">役割：${escapeHtml(c.role)}</div>` : ''}
                <div style="font-size:16px;font-weight:700;">♥ HP ${hpText}</div>
                <span class="move-tone-pill tone-${moveMeta.tone}" style="width:max-content;">${escapeHtml(moveMeta.tag)}：${escapeHtml(MOVE_DETAIL[c.move])}</span>
              </div>
            </div>
            <div class="detail-diagrams-row">
              <div class="detail-diagram-card">
                <div class="detail-diagram-title">移動範囲（3×3・駒形）</div>
                <div class="detail-diagram-body">
                  ${renderMoveDiagramLargeSVG(c.move, shape, { threat: !!c.threat, className: 'detail-move-svg' })}
                  <div class="detail-diagram-legend">
                    <strong>${escapeHtml(MOVE_LABEL[c.move])}</strong>
                    <span>${escapeHtml(MOVE_DETAIL[c.move])}</span>
                  </div>
                </div>
              </div>
              <div class="detail-diagram-card">
                <div class="detail-diagram-title">アクティブ射程形状</div>
                <div class="detail-diagram-body">
                  ${renderCardRangePreviewSVG(c.id)}
                  <div class="detail-diagram-legend">
                    <strong>${escapeHtml(rangeGeom.shapeLabel)}</strong>
                    ${hasBlindSpot ? '<span class="detail-blind-note">×印＝届かない死角</span>' : '<span>盤面での届く形</span>'}
                  </div>
                </div>
              </div>
            </div>
            <div class="detail-effect-box">${escapeHtml(unit?.isCurry ? '『カレー』に変身済み（最大HP6／隣接する敵1体に3ダメージ）' : c.text)}</div>
            ${
              c.keywords && c.keywords.length > 0
                ? `<div class="detail-keywords-row">${c.keywords
                    .map((kw) => `<span class="detail-kw-chip"># ${escapeHtml(kw)}</span>`)
                    .join('')}</div>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  if (ui.modal === 'roster') {
    const renderList = (side: Side) => {
      const picks = st.picks[side];
      if (!picks.length) return `<div style="font-size:12px;color:var(--ink-muted);">まだピックされていません</div>`;
      return picks
        .map((cid) => {
          const c = getCard(cid);
          const u = st.units.find((x) => x.side === side && x.cardId === cid);
          const isReserve = !u && st.reserve[side] === cid;
          const dead = u && u.hp <= 0;
          const hp = u ? (dead ? '破壊済' : `HP ${u.hp}/${u.maxhp}`) : isReserve ? `控え (HP ${c.hp})` : `HP ${c.hp}`;
          return `
            <div class="roster-item ${c.threat ? 'is-threat' : ''} ${dead ? 'is-dead' : ''}"
                 data-action="open-detail" data-card-id="${cid}" ${u ? `data-uid="${u.uid}"` : ''}>
              <div class="draft-art-window"><img src="${c.artPath}" alt="${escapeHtml(c.name)}"></div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                  <strong class="font-display" style="font-size:12.5px;">${escapeHtml(c.name)}</strong>
                  <span style="font-size:11px;font-weight:700;">${hp}</span>
                </div>
                <div style="display:flex;align-items:center;gap:5px;margin-top:2px;">
                  ${renderMoveDotsSVG(c.move, 'move-dots')}
                  <span style="font-size:11px;line-height:1.25;">${escapeHtml(c.text)}</span>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    };

    const me = localSide();
    const opp = remoteSide();
    const enemyTitle = `敵軍（${escapeHtml(opponentFullLabel())}）`;
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">両軍の取得札（タップで詳細）</span>
            <button class="icon-btn" data-action="close-modal">閉じる</button>
          </div>
          <div class="modal-body">
            <div class="roster-section-title enemy">${enemyTitle} ${st.picks[opp].length}/3</div>
            <div class="roster-list">${renderList(opp)}</div>
            <div class="roster-section-title player">自軍（あなた） ${st.picks[me].length}/3</div>
            <div class="roster-list">${renderList(me)}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (ui.modal === 'log') {
    const lines = st.log
      .slice()
      .reverse()
      .map((l) => `<div class="log-line">${escapeHtml(l)}</div>`)
      .join('');
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">対局記録（全${st.log.length}件）</span>
            <button class="icon-btn" data-action="close-modal">閉じる</button>
          </div>
          <div class="modal-body"><div class="log-list">${lines}</div></div>
        </div>
      </div>
    `;
  }

  if (ui.modal === 'settings') {
    if (isOnlineMode()) {
      const cfg = ui.online.syncedConfig ?? getCurrentOnlineConfig();
      const s = ui.online.series;
      const bo3Line =
        s && s.matchFormat === 'bo3'
          ? `<br>BO3進行：第${s.gameNumber}戦（スコア ${formatSeriesScoreFromPerspective(s, localSide()).withDraws}）`
          : '';
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-sheet" data-stop-prop="1">
            <div class="modal-head">
              <span class="modal-title">オンライン対局メニュー</span>
              <button class="icon-btn" data-action="close-modal">閉じる</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>ルームコード：${escapeHtml(ui.online.roomCode)}</strong>（${ui.online.role === 'host' ? 'ホスト' : 'ゲスト'}）<br>
                使用弾：${escapeHtml(formatActiveExpansionsSummary(cfg.expansionIds))}<br>
                抽選方式：${cfg.lottery === 'competitive' ? '競技抽選' : '完全ランダム'} ／ 勝利条件：${cfg.killsToWin === 3 ? '3体全滅' : '2体破壊戦'}<br>
                対戦形式：${escapeHtml(onlineMatchFormatLabel(cfg.matchFormat))}${bo3Line}
              </div>
              <button class="btn btn-primary" data-action="online-leave">ルームを退出して対戦選択へ</button>
              <button class="btn" data-action="go-title">タイトル画面へ戻る</button>
            </div>
          </div>
        </div>
      `;
    }

    const arcadeStage = isArcadeMode() ? ui.arcadeActiveMatchStage : null;
    if (arcadeStage && ui.arcadeRun) {
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-sheet" data-stop-prop="1">
            <div class="modal-head">
              <span class="modal-title">アーケード対局メニュー</span>
              <button class="icon-btn" data-action="close-modal">閉じる</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>第${arcadeStage.stage}戦・${escapeHtml(arcadeStage.persona.name)}（${escapeHtml(arcadeStage.tier.rankName)}）</strong><br>
                現在連勝：${ui.arcadeRun.streak}連勝 ／ 使用弾：${escapeHtml(arcadeStage.expansionLabel)}<br>
                ルール：競技抽選・${arcadeStage.killsToWin === 2 ? '変則2体破壊戦' : '3体全滅'}（敗北・引分で終了）
              </div>
              <button class="btn btn-primary" data-action="arcade-retire">連戦を途中終了して記録画面へ</button>
              <button class="btn" data-action="go-title">タイトル画面へ戻る</button>
            </div>
          </div>
        </div>
      `;
    }

    const storyEp = getActiveStoryEpisode();
    if (storyEp) {
      return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-sheet" data-stop-prop="1">
            <div class="modal-head">
              <span class="modal-title">${escapeHtml(storyEp.numeral)}・対局メニュー</span>
              <button class="icon-btn" data-action="close-modal">閉じる</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>${escapeHtml(storyEp.numeral)}『${escapeHtml(storyEp.title)}』</strong><br>
                相手：${escapeHtml(storyEp.opponentName)}（固定3枚構成）<br>
                ${escapeHtml(storyEp.draftHint)}
              </div>
              <button class="btn btn-primary" data-action="story-retry-battle">この話の対戦を最初からやり直す</button>
              ${storyEp.isFixedTutorial ? '<button class="btn" data-action="skip-tutorial">チュートリアルをスキップして結末へ</button>' : ''}
              <button class="btn" data-action="story-replay-intro">冒頭会話からやり直す</button>
              <button class="btn" data-action="open-story">話選択へ戻る</button>
              <button class="btn" data-action="go-title">タイトル画面へ戻る</button>
            </div>
          </div>
        </div>
      `;
    }

    const modalExpChips = EXPANSION_SLOTS.filter((s) => s.implemented)
      .map((slot) => {
        const isOn = ui.activeExpansions.includes(slot.id);
        return `
          <button
            type="button"
            class="modal-exp-chip ${isOn ? 'is-on' : 'is-off'}"
            data-action="toggle-expansion"
            data-exp-id="${slot.id}"
            aria-pressed="${isOn}"
          >
            <span>${escapeHtml(slot.badge)} ${escapeHtml(slot.shortName)}</span>
            <span class="modal-exp-state">${isOn ? 'ON' : 'OFF'}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">対局設定・新しい試合</span>
            <button class="icon-btn" data-action="close-modal">閉じる</button>
          </div>
          <div class="modal-body">
            <div class="settings-group">
              <label>使用弾（${escapeHtml(formatActiveExpansionsSummary(ui.activeExpansions))}）</label>
              <div class="modal-exp-chip-row">${modalExpChips}</div>
              ${ui.expansionMinWarn ? '<div class="exp-min-warn">※最低1弾はON必須です</div>' : ''}
            </div>
            <div class="settings-group">
              <label for="opt-lottery">抽選方式</label>
              <select id="opt-lottery">
                <option value="competitive" ${ui.lottery === 'competitive' ? 'selected' : ''}>競技抽選（要注意最大2・対策保証）</option>
                <option value="random" ${ui.lottery === 'random' ? 'selected' : ''}>完全ランダム抽選（全${getTotalCardsForExpansions(ui.activeExpansions)}枚）</option>
              </select>
            </div>
            <div class="settings-group">
              <label for="opt-kills">勝利条件</label>
              <select id="opt-kills">
                <option value="3" ${ui.killsToWin === 3 ? 'selected' : ''}>標準（盤面全滅・3体撃破）</option>
                <option value="2" ${ui.killsToWin === 2 ? 'selected' : ''}>2体破壊戦（特殊ルール）</option>
              </select>
            </div>
            <div style="font-size:11.5px;line-height:1.45;color:var(--ink-muted);">
              侵食ペナルティ：12R最後列1ダメ → 14R2列目まで1ダメ → 16R全マス1ダメ → 18R全マス2ダメ（ラウンド終了時・両者同時）
            </div>
            <button class="btn btn-primary" data-action="apply-settings">この設定で新しい試合を始める</button>
            <button class="btn" data-action="go-title">タイトル画面へ戻る</button>
          </div>
        </div>
      </div>
    `;
  }

  if (ui.modal === 'story-soft-guard') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">宿の座学のご案内</span>
            <button class="icon-btn" data-action="close-modal">閉じる</button>
          </div>
          <div class="modal-body">
            <div class="detail-effect-box">まずは3分で分かるストーリー（座学）から始めますか？</div>
            <div class="result-cta-row">
              <button class="btn" data-action="soft-guard-battle">このまま対戦する</button>
              <button class="btn btn-primary" data-action="soft-guard-story">ストーリーへ</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

// ===== v0.9 SCREENS: TITLE / MATCH SELECT / CARD DEX / SETTINGS =====

function renderTitleShowcasePiece(cardId: string, slot: number): string {
  const c = getCard(cardId);
  const shape = getPieceShapeForCard(cardId);
  const isCenter = slot === 1;
  const isFlipped = ui.titleFlippedSlot === slot;

  return `
    <button
      type="button"
      class="title-piece-btn ${isCenter ? 'is-center-piece' : ''} ${isFlipped ? 'is-flipping' : ''}"
      data-action="flip-showcase"
      data-slot="${slot}"
      aria-label="${escapeHtml(c.name)}（タップで別の駒に裏返す）"
      title="タップで別の駒に裏返す"
    >
      <div class="piece side-A ${c.threat ? 'is-threat' : ''} title-piece" data-shape="${shape}">
        <div class="title-piece-top">
          <div class="title-piece-art"><img src="${c.artPath}" alt="${escapeHtml(c.name)}"></div>
          <div class="title-piece-stat">
            <span class="title-piece-hp"><span class="piece-hp-heart">♥</span>${c.hp}</span>
            ${renderMoveDotsSVG(c.move, 'move-dots title-piece-dots')}
          </div>
        </div>
        <div class="title-piece-name">${escapeHtml(c.name)}</div>
        ${c.threat ? '<span class="title-piece-threat-tag">要注意</span>' : ''}
      </div>
    </button>
  `;
}

function renderTitleScreen(): string {
  const showOnboarding = shouldShowStoryOnboarding();
  const storyDisabled = !STORY_ENABLED;
  const best = ui.arcadeBest;
  const arcadeSub =
    best.bestStreak > 0
      ? `CPU連戦・最高 ${best.bestStreak}連勝（第${best.bestStage}戦到達）`
      : 'CPU連戦・勝ち抜き番付';
  const totalChallenges = getAllChallengePuzzles().length;
  const clearedChallenges = ui.challengeCleared.length;
  const clearedDojo = ui.tutorialDojoCleared.length;
  const totalDojo = TUTORIAL_LESSONS.length;

  return `
    <div class="title-screen">
      <div class="title-inner pc-title-grid">
        <div class="pc-title-hero-col">
          <header class="title-hero">
            <h1 class="title-logo-lockup" aria-label="ターンタ（TURN-TA）">
              <img class="title-logo-img" src="assets/logo.png" alt="ターンタ TURN-TA">
            </h1>
            <p class="title-catchcopy">強さ議論スレの宿・番付合戦</p>
            <div class="title-exp-badge">${CURRENT_EXPANSION_BADGE}</div>
          </header>

          <div class="pc-title-showcase" aria-label="登場する札（クリックで裏返し）">
            ${ui.titleShowcase.map((cid, idx) => renderTitleShowcasePiece(cid, idx)).join('')}
          </div>
          <p class="pc-title-showcase-hint">駒をクリックすると別の札に裏返せます</p>

          <footer class="title-footer">
            <button type="button" class="title-sound-toggle ${sfx.muted ? 'is-muted' : ''}" data-action="toggle-mute">
              <span class="title-sound-dot"></span>
              <span>音 ${sfx.muted ? 'OFF' : 'ON'}</span>
            </button>
            <span class="title-version">${APP_VERSION} / PC大画面版</span>
          </footer>
        </div>

        <nav class="title-menu pc-title-menu-col" aria-label="メインメニュー">
          <button
            type="button"
            class="kifuda-btn ${storyDisabled ? 'is-disabled' : ''} ${showOnboarding ? 'is-onboarding' : ''}"
            data-action="open-story"
            ${storyDisabled ? 'disabled aria-disabled="true"' : ''}
          >
            <div class="kifuda-text">
              <span class="kifuda-main">ストーリー</span>
              <span class="kifuda-sub">宿の座学・全12話（${ui.storyClearedEpisodes.length}/12クリア）</span>
            </div>
            ${
              storyDisabled
                ? '<span class="shikomi-stamp">仕込み中</span>'
                : '<span class="kifuda-arrow">▸</span>'
            }
            ${
              showOnboarding
                ? '<span class="kifuda-onboarding-badge">まずはここから</span>'
                : ''
            }
          </button>

          <button type="button" class="kifuda-btn is-dojo-entry" data-action="open-tutorial-dojo">
            <div class="kifuda-text">
              <span class="kifuda-main">チュートリアル道場</span>
              <span class="kifuda-sub">ルール別 段階演習（ドラフト・控え・侵食・調合・連繋・特殊勝利）</span>
            </div>
            <div class="kifuda-right-pack">
              <span class="kifuda-progress-chip ${clearedDojo >= totalDojo ? 'is-done' : ''}">${clearedDojo}/${totalDojo}課</span>
              <span class="kifuda-arrow">▸</span>
            </div>
          </button>

          <button type="button" class="kifuda-btn is-challenge-entry" data-action="open-challenge-select">
            <div class="kifuda-text">
              <span class="kifuda-main">チャレンジ（詰将棋）</span>
              <span class="kifuda-sub">指定手数で詰ます実戦詰め問題・全${totalChallenges}問</span>
            </div>
            <div class="kifuda-right-pack">
              <span class="kifuda-progress-chip ${clearedChallenges >= totalChallenges ? 'is-done' : ''}">${clearedChallenges}/${totalChallenges}問</span>
              <span class="kifuda-arrow">▸</span>
            </div>
          </button>

          <button type="button" class="kifuda-btn is-arcade-entry" data-action="open-arcade">
            <div class="kifuda-text">
              <span class="kifuda-main">アーケード</span>
              <span class="kifuda-sub">${escapeHtml(arcadeSub)}</span>
            </div>
            <div class="kifuda-right-pack">
              ${
                best.bestStreak > 0
                  ? `<span class="kifuda-best-chip">最高${best.bestStreak}連勝</span>`
                  : '<span class="kifuda-new-chip">連戦</span>'
              }
              <span class="kifuda-arrow">▸</span>
            </div>
          </button>

          <button type="button" class="kifuda-btn" data-action="open-match-select">
            <div class="kifuda-text">
              <span class="kifuda-main">対戦</span>
              <span class="kifuda-sub">CPU戦・フレンド戦（オンラインBO3対応）</span>
            </div>
            <span class="kifuda-arrow">▸</span>
          </button>

          <div class="title-menu-pair">
            <button type="button" class="kifuda-btn kifuda-btn-compact" data-action="open-dex">
              <div class="kifuda-text">
                <span class="kifuda-main">札一覧</span>
                <span class="kifuda-sub">比較表・用語解説</span>
              </div>
              <span class="kifuda-arrow">▸</span>
            </button>

            <button type="button" class="kifuda-btn kifuda-btn-compact" data-action="open-settings-screen">
              <div class="kifuda-text">
                <span class="kifuda-main">設定</span>
                <span class="kifuda-sub">音・ルール・クレジット</span>
              </div>
              <span class="kifuda-arrow">▸</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  `;
}

function renderSubScreenHeader(title: string, sub?: string): string {
  return `
    <header class="sub-header">
      <button type="button" class="sub-back-btn" data-action="go-title">← タイトル</button>
      <div class="sub-header-title-wrap">
        <h1 class="sub-header-title">${escapeHtml(title)}</h1>
        ${sub ? `<span class="sub-header-sub">${escapeHtml(sub)}</span>` : ''}
      </div>
      <span class="sub-header-spacer" aria-hidden="true"></span>
    </header>
  `;
}

function renderExpansionTabBar(): string {
  return `
    <div class="exp-tab-bar" role="tablist" aria-label="収録弾">
      <span class="exp-tab active" role="tab" aria-selected="true">${CURRENT_EXPANSION_TITLE}</span>
    </div>
  `;
}

function renderMatchExpansionGrid(): string {
  const activeSet = new Set(ui.activeExpansions);
  const poolTotal = getTotalCardsForExpansions(ui.activeExpansions);
  const slotsHtml = EXPANSION_SLOTS.map((slot) => {
    if (!slot.implemented) {
      return `
        <div class="exp-slot-tile is-future" data-exp-slot="${slot.id}" aria-disabled="true">
          <div class="exp-slot-top">
            <span class="exp-slot-badge">${escapeHtml(slot.badge)}</span>
            <span class="exp-slot-status is-future">仕込み中</span>
          </div>
          <div class="exp-slot-name">未開放</div>
        </div>
      `;
    }
    const isOn = activeSet.has(slot.id);
    const isLockedLast = isOn && activeSet.size === 1;
    return `
      <button
        type="button"
        class="exp-slot-tile ${isOn ? 'is-on' : 'is-off'} ${isLockedLast ? 'is-last-on' : ''}"
        data-action="toggle-expansion"
        data-exp-id="${slot.id}"
        data-exp-slot="${slot.id}"
        aria-pressed="${isOn}"
        title="${escapeHtml(slot.title)}（${slot.cardCount}枚）"
      >
        <div class="exp-slot-top">
          <span class="exp-slot-badge">${escapeHtml(slot.badge)}</span>
          <span class="exp-slot-status ${isOn ? 'is-on' : 'is-off'}">${isOn ? 'ON' : 'OFF'}</span>
        </div>
        <div class="exp-slot-name">${escapeHtml(slot.shortName)}<span class="exp-slot-count">${slot.cardCount}</span></div>
      </button>
    `;
  }).join('');

  return `
    <section class="exp-board-card" aria-label="使用エキスパンション選択">
      <div class="exp-board-head">
        <span class="exp-board-title">収録弾（タップでON/OFF）</span>
        <span class="exp-board-pool-pill" data-pool-total="${poolTotal}">${ui.activeExpansions.length}弾・全${poolTotal}枚</span>
      </div>
      <div class="exp-grid-9">${slotsHtml}</div>
      ${
        ui.expansionMinWarn
          ? '<div class="exp-min-warn" role="status">最低1弾はON必須です（すべてOFFにはできません）</div>'
          : ''
      }
    </section>
  `;
}

function renderDexExpansionTabBar(): string {
  const registered = getAllExpansions();
  const totalAll = registered.reduce((sum, e) => sum + e.cards.length, 0);
  const expTabs = registered
    .map((exp) => {
      const slot = EXPANSION_SLOTS.find((s) => s.id === exp.id);
      const label = slot ? `${slot.badge}：${slot.shortName}` : exp.name;
      const active = ui.dexExpansion === exp.id;
      return `<button type="button" class="exp-tab ${active ? 'active' : ''}" role="tab" aria-selected="${active}" data-action="set-dex-expansion" data-value="${exp.id}">${escapeHtml(label)} (${exp.cards.length})</button>`;
    })
    .join('');

  return `
    <div class="exp-tab-bar" role="tablist" aria-label="収録弾フィルタ">
      ${expTabs}
      <button type="button" class="exp-tab ${ui.dexExpansion === 'all' ? 'active' : ''}" role="tab" aria-selected="${ui.dexExpansion === 'all'}" data-action="set-dex-expansion" data-value="all">全弾 (${totalAll}枚)</button>
    </div>
  `;
}

function renderMatchSelectScreen(): string {
  const poolTotal = getTotalCardsForExpansions(ui.activeExpansions);
  const summaryLabel = formatActiveExpansionsSummary(ui.activeExpansions);
  return `
    <div class="sub-screen match-select-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader('対戦', 'CPU戦・フレンド戦')}
        ${renderMatchExpansionGrid()}

        <section class="mode-card mode-card-rules" aria-label="共通対局ルール">
          <div class="mode-rules-grid">
            <div class="mode-option-group">
              <div class="mode-option-label">抽選方式</div>
              <div class="seg-group" role="radiogroup" aria-label="抽選方式">
                <button
                  type="button"
                  class="seg-btn ${ui.lottery === 'competitive' ? 'active' : ''}"
                  data-action="set-lottery"
                  data-value="competitive"
                >
                  <span class="seg-main">競技抽選</span>
                  <span class="seg-sub">要注意最大2・対策保証</span>
                </button>
                <button
                  type="button"
                  class="seg-btn ${ui.lottery === 'random' ? 'active' : ''}"
                  data-action="set-lottery"
                  data-value="random"
                >
                  <span class="seg-main">完全ランダム</span>
                  <span class="seg-sub">全${poolTotal}枚から無作為9枚</span>
                </button>
              </div>
            </div>

            <div class="mode-option-group">
              <div class="mode-option-label">勝利条件</div>
              <div class="seg-group" role="radiogroup" aria-label="勝利条件">
                <button
                  type="button"
                  class="seg-btn ${ui.killsToWin === 3 ? 'active' : ''}"
                  data-action="set-kills"
                  data-value="3"
                >
                  <span class="seg-main">3体全滅</span>
                  <span class="seg-sub">標準v0.9ルール</span>
                </button>
                <button
                  type="button"
                  class="seg-btn ${ui.killsToWin === 2 ? 'active' : ''}"
                  data-action="set-kills"
                  data-value="2"
                >
                  <span class="seg-main">2体破壊戦</span>
                  <span class="seg-sub">短期決戦ルール</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div class="match-mode-stack">
          <section class="mode-card mode-card-cpu">
            <div class="mode-card-head">
              <div>
                <h2 class="mode-card-title">CPU対戦</h2>
                <p class="mode-card-desc">${escapeHtml(summaryLabel)}／全${poolTotal}枚プール</p>
              </div>
              <span class="mode-ready-tag">対局可</span>
            </div>
            <button type="button" class="btn btn-primary mode-start-btn" data-action="start-cpu-match">
              CPU対戦を始める
            </button>
          </section>

          <section class="mode-card mode-card-online">
            <div class="mode-card-head">
              <div>
                <h2 class="mode-card-title">フレンド対戦</h2>
                <p class="mode-card-desc">ルームコードで1対1（PeerJS P2P・登録不要）</p>
              </div>
              <span class="mode-ready-tag is-online">オンライン</span>
            </div>
            <div class="online-entry-row">
              <button type="button" class="btn btn-primary online-entry-btn" data-action="open-online-host">
                ルームを作る
              </button>
              <button type="button" class="btn online-entry-btn" data-action="open-online-guest">
                コードで参加
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
}

function renderOnlineLobbyScreen(): string {
  const on = ui.online;
  const cfg = normalizeOnlineMatchConfig(on.syncedConfig ?? getCurrentOnlineConfig());
  const poolTotal = getTotalCardsForExpansions(cfg.expansionIds);
  const expSummary = formatActiveExpansionsSummary(cfg.expansionIds);
  const lotteryLabel = cfg.lottery === 'competitive' ? '競技抽選（対策保証）' : `完全ランダム（全${poolTotal}枚）`;
  const killsLabel = cfg.killsToWin === 3 ? '3体全滅（標準）' : '2体破壊戦';
  const formatLabel = onlineMatchFormatLabel(cfg.matchFormat);
  const orderLabel =
    cfg.matchFormat === 'bo3'
      ? `${draftFirstPrefLabel(cfg.draftFirstPref)}・毎戦交代`
      : draftFirstPrefLabel(cfg.draftFirstPref);

  let bodyHtml = '';
  if (on.lobbyView === 'host-creating') {
    bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="online-status-banner is-loading">PeerJSシグナリングへ接続し、ルームを作成しています…</div>
        <p class="online-lobby-note">初回はPeerJSライブラリの読み込みに数秒かかる場合があります。</p>
        <button type="button" class="btn" data-action="online-leave">キャンセルして戻る</button>
      </section>
    `;
  } else if (on.lobbyView === 'host-waiting') {
    const activeExpSet = new Set(ui.activeExpansions);
    const hostPoolTotal = getTotalCardsForExpansions(ui.activeExpansions);
    const expEntries = getImplementedExpansionEntries();
    const expChipsHtml = expEntries
      .map((entry) => {
        const isOn = activeExpSet.has(entry.id);
        const isLockedLast = isOn && activeExpSet.size === 1;
        return `
          <button
            type="button"
            class="online-exp-chip ${isOn ? 'is-on' : 'is-off'} ${isLockedLast ? 'is-last-on' : ''}"
            data-action="toggle-expansion"
            data-exp-id="${entry.id}"
            aria-pressed="${isOn}"
            title="${escapeHtml(entry.title)}（${entry.cardCount}枚）"
          >
            <span class="online-exp-chip-badge">${escapeHtml(entry.badge)}</span>
            <span class="online-exp-chip-name">${escapeHtml(entry.shortName)}</span>
            <span class="online-exp-chip-state">${isOn ? 'ON' : 'OFF'}</span>
          </button>
        `;
      })
      .join('');

    const canStart = on.connected && on.guestAgreed && !on.versionMismatchError;
    const statusCls = on.versionMismatchError
      ? 'is-error'
      : canStart
        ? 'is-connected'
        : on.connected
          ? 'is-consent-wait'
          : 'is-waiting';
    const statusAttr = on.versionMismatchError
      ? 'version-mismatch'
      : canStart
        ? 'ready'
        : on.connected
          ? 'connected'
          : 'waiting';
    const statusText = on.versionMismatchError
      ? 'バージョン不整合：開始できません'
      : canStart
        ? 'ゲストが設定に同意しました！対局を開始できます'
        : on.connected
          ? 'ゲスト参加済・設定への同意を待っています…'
          : 'ゲストの参加を待っています…';
    const startBtnText = on.versionMismatchError
      ? 'バージョン不整合のため開始不可'
      : canStart
        ? '対局を開始する'
        : on.connected
          ? 'ゲストの設定同意待ち…'
          : 'ゲスト参加待ち…';

    bodyHtml = `
      <section class="mode-card online-lobby-card is-host-config-card">
        <div class="online-room-code-box is-compact">
          <div class="online-room-code-top">
            <span class="online-room-code-label">ルームコード</span>
            <span class="online-room-code-val" data-room-code="${escapeHtml(on.roomCode)}">${escapeHtml(on.roomCode)}</span>
            <button type="button" class="btn btn-compact online-copy-btn" data-action="online-copy-code">
              ${on.copiedToast ? 'コピー済 ✓' : 'コピー'}
            </button>
          </div>
          <div class="online-status-pill ${statusCls}" data-online-status="${statusAttr}">
            ${escapeHtml(statusText)}
          </div>
        </div>

        ${
          on.versionMismatchError
            ? `<div class="online-error-box" role="alert" data-online-version-error="1">${escapeHtml(on.versionMismatchError)}</div>`
            : ''
        }

        <div class="online-host-settings-panel" data-host-config-panel="1">
          <div class="online-exp-section">
            <div class="online-opt-head">
              <span class="mode-option-label">カードセット（ON/OFF）</span>
              <span class="exp-board-pool-pill" data-online-pool-total="${hostPoolTotal}">${ui.activeExpansions.length}弾・全${hostPoolTotal}枚</span>
            </div>
            <div class="online-exp-grid">${expChipsHtml}</div>
            ${
              ui.expansionMinWarn
                ? '<div class="exp-min-warn" role="status">最低1弾はON必須です</div>'
                : ''
            }
          </div>

          <div class="online-rules-2col">
            <div class="mode-option-group">
              <div class="mode-option-label">抽選方式</div>
              <div class="seg-group seg-compact" role="radiogroup" aria-label="抽選方式">
                <button type="button" class="seg-btn ${ui.lottery === 'competitive' ? 'active' : ''}" data-action="set-lottery" data-value="competitive">
                  <span class="seg-main">競技抽選</span>
                </button>
                <button type="button" class="seg-btn ${ui.lottery === 'random' ? 'active' : ''}" data-action="set-lottery" data-value="random">
                  <span class="seg-main">完全ランダム</span>
                </button>
              </div>
            </div>

            <div class="mode-option-group">
              <div class="mode-option-label">勝利条件</div>
              <div class="seg-group seg-compact" role="radiogroup" aria-label="勝利条件">
                <button type="button" class="seg-btn ${ui.killsToWin === 3 ? 'active' : ''}" data-action="set-kills" data-value="3">
                  <span class="seg-main">3体全滅</span>
                </button>
                <button type="button" class="seg-btn ${ui.killsToWin === 2 ? 'active' : ''}" data-action="set-kills" data-value="2">
                  <span class="seg-main">2体破壊戦</span>
                </button>
              </div>
            </div>
          </div>

          <div class="mode-option-group">
            <div class="mode-option-label">対戦形式</div>
            <div class="seg-group seg-compact" role="radiogroup" aria-label="対戦形式">
              <button type="button" class="seg-btn ${ui.onlineMatchFormat === 'bo1' ? 'active' : ''}" data-action="set-online-match-format" data-value="bo1">
                <span class="seg-main">1本勝負</span>
                <span class="seg-sub">BO1・単発対局</span>
              </button>
              <button type="button" class="seg-btn ${ui.onlineMatchFormat === 'bo3' ? 'active' : ''}" data-action="set-online-match-format" data-value="bo3">
                <span class="seg-main">BO3（2本先取）</span>
                <span class="seg-sub">毎戦ドラフト＆先後交代</span>
              </button>
            </div>
          </div>

          <div class="mode-option-group">
            <div class="mode-option-label">ドラフト先手${ui.onlineMatchFormat === 'bo3' ? '（第1戦／2戦目以降は交代）' : '（バトル後攻）'}</div>
            <div class="seg-group seg-group-3" role="radiogroup" aria-label="ドラフト先手">
              <button type="button" class="seg-btn ${ui.draftFirstPref === 'random' ? 'active' : ''}" data-action="set-draft-first-pref" data-value="random">
                <span class="seg-main">ランダム</span>
              </button>
              <button type="button" class="seg-btn ${ui.draftFirstPref === 'host' ? 'active' : ''}" data-action="set-draft-first-pref" data-value="host">
                <span class="seg-main">ホスト先手</span>
              </button>
              <button type="button" class="seg-btn ${ui.draftFirstPref === 'guest' ? 'active' : ''}" data-action="set-draft-first-pref" data-value="guest">
                <span class="seg-main">ゲスト先手</span>
              </button>
            </div>
          </div>
        </div>

        <div class="online-host-footer-actions">
          <button type="button" class="btn btn-primary mode-start-btn" data-action="online-host-start" ${canStart ? '' : 'disabled'}>
            ${escapeHtml(startBtnText)}
          </button>
          <button type="button" class="btn online-leave-sub-btn" data-action="online-leave">ルームを閉じて戻る</button>
        </div>
      </section>
    `;
  } else if (on.lobbyView === 'guest-join' || on.lobbyView === 'guest-connecting') {
    const isConnecting = on.lobbyView === 'guest-connecting';
    bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="mode-card-head">
          <div>
            <h2 class="mode-card-title">ルームに参加</h2>
            <p class="mode-card-desc">ホストから受け取った6文字の英数字コードを入力</p>
          </div>
          <span class="mode-ready-tag is-online">ゲスト</span>
        </div>

        <div class="online-join-form">
          <input
            type="text"
            id="online-code-input"
            class="room-code-input"
            maxlength="6"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            placeholder="例: K7M4XP"
            value="${escapeHtml(on.joinInput)}"
            ${isConnecting ? 'disabled' : ''}
          >
          ${on.errorMessage ? `<div class="online-inline-error" role="alert">${escapeHtml(on.errorMessage)}</div>` : ''}
          <button
            type="button"
            class="btn btn-primary mode-start-btn"
            data-action="online-guest-connect"
            ${isConnecting ? 'disabled' : ''}
          >
            ${isConnecting ? '接続しています…' : 'このコードで参加する'}
          </button>
        </div>

        <p class="online-lobby-note">入室後にホストの対戦設定（カードセット・抽選・勝利条件・対戦形式）を確認し、同意してから開始できます。</p>
        <button type="button" class="btn" data-action="online-leave">対戦選択へ戻る</button>
      </section>
    `;
  } else if (on.lobbyView === 'guest-waiting') {
    const hasConfig = Boolean(on.syncedConfig);
    bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="online-status-pill is-connected" data-online-status="${on.guestAgreed ? 'ready' : 'connected'}">
          ルーム [${escapeHtml(on.roomCode)}] に接続しました！
        </div>

        <div class="online-config-summary" data-guest-synced-config="1">
          <div class="online-config-head">ホストの対戦設定（同期済）</div>
          <div class="online-config-row"><span class="online-cfg-key">カードセット</span><span class="online-cfg-val" data-guest-cfg="expansions">${escapeHtml(expSummary)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">抽選方式</span><span class="online-cfg-val" data-guest-cfg="lottery">${escapeHtml(lotteryLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">勝利条件</span><span class="online-cfg-val" data-guest-cfg="kills">${escapeHtml(killsLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">対戦形式</span><span class="online-cfg-val" data-guest-cfg="format">${escapeHtml(formatLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">ドラフト先手</span><span class="online-cfg-val" data-guest-cfg="order">${escapeHtml(orderLabel)}</span></div>
        </div>

        ${
          on.configChangedNotice
            ? '<div class="online-config-changed-notice" role="status">ホストが設定を変更しました。内容を確認して再度同意してください。</div>'
            : ''
        }

        ${
          on.guestAgreed
            ? '<div class="online-status-banner is-agreed" data-guest-agreed="1">設定に同意済み ✓ ホストが「対局を開始する」を押すのを待っています…</div>'
            : `<button type="button" class="btn btn-primary mode-start-btn" data-action="online-guest-agree" ${hasConfig ? '' : 'disabled'}>この設定に同意して準備完了</button>`
        }

        <button type="button" class="btn" data-action="online-leave">設定が合わないため退出</button>
      </section>
    `;
  } else {
    const isVersionErr = Boolean(on.versionMismatchError);
    bodyHtml = `
      <section class="mode-card online-lobby-card is-error-card" data-online-error="1" ${isVersionErr ? 'data-online-version-error="1"' : ''}>
        <div class="mode-card-head">
          <div>
            <h2 class="mode-card-title">${isVersionErr ? 'バージョン不整合' : '接続できませんでした'}</h2>
            <p class="mode-card-desc">${isVersionErr ? 'ホストとゲストのバージョンが異なるため開始できません' : 'オフライン環境または通信障害の可能性があります'}</p>
          </div>
          <span class="shikomi-stamp">${isVersionErr ? 'Ver不一致' : '通信エラー'}</span>
        </div>
        <div class="online-error-box" role="alert">${escapeHtml(on.errorMessage || 'オンライン接続に失敗しました。')}</div>
        <div class="online-entry-row">
          <button type="button" class="btn online-entry-btn" data-action="online-retry">もう一度試す</button>
          <button type="button" class="btn btn-primary online-entry-btn" data-action="online-back-cpu">CPU対戦へ戻る</button>
        </div>
      </section>
    `;
  }

  return `
    <div class="sub-screen online-lobby-screen">
      <div class="sub-screen-inner">
        <header class="sub-header">
          <button type="button" class="sub-back-btn" data-action="online-leave">← 対戦選択</button>
          <div class="sub-header-title-wrap">
            <h1 class="sub-header-title">フレンド対戦</h1>
            <span class="sub-header-sub">PeerJS P2P オンライン対局</span>
          </div>
          <span class="sub-header-spacer" aria-hidden="true"></span>
        </header>
        ${bodyHtml}
      </div>
    </div>
  `;
}

function renderArcadeLobbyScreen(): string {
  const run = ui.arcadeRun ?? createArcadeRun(ui.arcadeBest.bestStreak);
  const cfg = run.stageConfig;
  const best = ui.arcadeBest;
  const currentRank = getBanzukeRankForStreak(run.streak);
  const expKindTag =
    cfg.expansionKind === 'all'
      ? '全弾混合'
      : cfg.expansionKind === 'mixed'
        ? '混合弾'
        : '単弾';

  const trailHtml =
    run.history.length > 0
      ? `
        <div class="arcade-trail-card" aria-label="ここまでの勝ち抜き履歴">
          <div class="arcade-trail-head">
            <span>撃破履歴（${run.streak}連勝）</span>
            <span>現在称号：${escapeHtml(currentRank)}</span>
          </div>
          <div class="arcade-trail-chips">
            ${run.history
              .slice(-6)
              .map(
                (m) => `
                  <span class="arcade-trail-chip">
                    <strong>${m.stage}戦</strong> ${escapeHtml(m.personaName)}・${escapeHtml(m.expansionShortLabel)}
                  </span>
                `,
              )
              .join('')}
          </div>
        </div>
      `
      : `
        <div class="arcade-rule-note">
          1戦ごとに使用弾と相手の傾向が変化。全登録弾が自動で組み込まれます。敗北・引き分けで連勝終了。
        </div>
      `;

  return `
    <div class="sub-screen arcade-screen">
      <div class="sub-screen-inner arcade-inner">
        ${renderSubScreenHeader('アーケード', 'CPU連戦・勝ち抜き番付')}

        <section class="arcade-score-strip" aria-label="連勝ステータス">
          <div class="arcade-stat-tile is-current">
            <span class="arcade-stat-k">現在の連勝</span>
            <div class="arcade-stat-v-row">
              <strong class="arcade-stat-num">${run.streak}</strong>
              <span class="arcade-stat-unit">連勝</span>
              <span class="arcade-rank-tag">${escapeHtml(currentRank)}</span>
            </div>
          </div>
          <div class="arcade-stat-tile is-best">
            <span class="arcade-stat-k">自己最高記録</span>
            <div class="arcade-stat-v-row">
              <strong class="arcade-stat-num">${best.bestStreak}</strong>
              <span class="arcade-stat-unit">連勝</span>
              <span class="arcade-best-stage">${best.bestStage > 0 ? `第${best.bestStage}戦到達` : '未挑戦'}</span>
            </div>
          </div>
        </section>

        <section class="arcade-match-card" aria-label="次の対戦相手と使用弾">
          <div class="arcade-match-roof">
            <span class="arcade-stage-label">第${cfg.stage}戦（${cfg.stage}人目）</span>
            <span class="arcade-tier-pill tier-${cfg.tier.tier}">${escapeHtml(cfg.tier.rankName)}・${escapeHtml(cfg.tier.bandLabel)}</span>
          </div>

          <div class="arcade-match-body">
            <div class="arcade-persona-row">
              <div class="arcade-persona-stamp" aria-hidden="true">${escapeHtml(cfg.persona.badgeChar)}</div>
              <div class="arcade-persona-info">
                <div class="arcade-persona-title">${cfg.stage}人目：${escapeHtml(cfg.persona.name)}</div>
                <div class="arcade-persona-style">${escapeHtml(cfg.persona.styleTitle)}</div>
                <p class="arcade-persona-hint">${escapeHtml(cfg.persona.hint)}</p>
              </div>
            </div>

            <div class="arcade-exp-panel" data-arcade-expansions="${escapeHtml(cfg.expansionIds.join(','))}">
              <div class="arcade-exp-head">
                <span class="arcade-exp-k">この試合の使用弾</span>
                <span class="arcade-exp-kind-badge kind-${cfg.expansionKind}">${expKindTag}</span>
              </div>
              <div class="arcade-exp-name">${escapeHtml(cfg.expansionLabel)}</div>
            </div>

            <div class="arcade-rules-row">
              <span class="arcade-rule-chip">競技抽選</span>
              <span class="arcade-rule-chip ${cfg.isVariantRule ? 'is-variant' : ''}">
                ${cfg.killsToWin === 2 ? '変則：2体破壊戦' : '3体全滅'}
              </span>
              <span class="arcade-rule-chip">完全情報</span>
            </div>
          </div>
        </section>

        ${trailHtml}

        <div class="arcade-cta-stack">
          <button type="button" class="btn btn-primary arcade-start-btn" data-action="arcade-start-match">
            第${cfg.stage}戦に挑む（${escapeHtml(cfg.persona.name)}）
          </button>
          ${
            run.streak > 0
              ? `
                <button type="button" class="btn arcade-retire-btn" data-action="arcade-retire">
                  ここで連戦を終了して番付記録を作成
                </button>
              `
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function renderArcadeResultScreen(): string {
  const run = ui.arcadeRun;
  if (!run) {
    return renderArcadeLobbyScreen();
  }
  const best = ui.arcadeBest;
  const reachedStage =
    run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
  const rankName = getBanzukeRankForStreak(run.streak);
  const wins = run.history.filter((m) => m.result === 'win');
  const finalMatch = run.history[run.history.length - 1] ?? null;

  const endSummary =
    run.endReason === 'draw'
      ? `第${reachedStage}戦 引分終了（${finalMatch?.personaName ?? ''}）`
      : run.endReason === 'retire'
        ? `第${reachedStage}戦 途中終了`
        : finalMatch
          ? `第${reachedStage}戦 ${finalMatch.personaName}（${finalMatch.tierName}）に敗北`
          : '対局未実施';

  // Expansion combination history chips (compact, zero-scroll friendly)
  const expChipsHtml = run.history
    .slice(0, 8)
    .map(
      (m) => `
        <span class="arc-rec-exp-chip kind-${m.expansionKind} res-${m.result}">
          ${m.stage}戦:${escapeHtml(m.expansionShortLabel)}
        </span>
      `,
    )
    .join('');
  const extraExpCount = Math.max(0, run.history.length - 8);

  // Defeated & final CPU personas list (compact 2-col grid so up to 8 rows fit cleanly on iPhone SE)
  const shownMatches =
    run.history.length <= 8
      ? run.history
      : [...run.history.slice(0, 7), run.history[run.history.length - 1]];
  const omittedMatches = Math.max(0, run.history.length - shownMatches.length);

  const matchListHtml =
    shownMatches.length > 0
      ? shownMatches
          .map((m) => {
            const resMark = m.result === 'win' ? '勝' : m.result === 'lose' ? '敗' : '引';
            return `
              <div class="arc-rec-row res-${m.result}">
                <span class="arc-rec-stage">${m.stage}人目</span>
                <span class="arc-rec-res res-${m.result}">${resMark}</span>
                <span class="arc-rec-persona">${escapeHtml(m.personaName)}</span>
                <span class="arc-rec-meta">${escapeHtml(m.tierName)}${m.killsToWin === 2 ? '・2体' : ''}</span>
              </div>
            `;
          })
          .join('')
      : '<div class="arc-rec-empty">対局履歴なし</div>';

  return `
    <div class="sub-screen arcade-result-screen">
      <div class="sub-screen-inner arcade-result-inner">
        ${renderSubScreenHeader('アーケード記録', '宿場番付・連勝記録札')}

        <article class="arcade-record-plaque" data-arcade-record-card="1" aria-label="番付風アーケード記録カード">
          <div class="arc-plaque-roof">
            <img class="arc-plaque-logo" src="assets/logo.png" alt="ターンタ">
            <div class="arc-plaque-roof-right">
              <span class="arc-plaque-title">宿場番付・連戦記録</span>
              <span class="arc-plaque-date">${escapeHtml(run.dateStr)}</span>
            </div>
          </div>

          <div class="arc-plaque-hero">
            <div class="arc-rank-hanko">
              <span class="arc-rank-hanko-sub">番付</span>
              <span class="arc-rank-hanko-main">${escapeHtml(rankName)}</span>
              <span class="arc-rank-hanko-stage">第${reachedStage}戦</span>
            </div>
            <div class="arc-hero-stats">
              <div class="arc-hero-streak-row">
                <strong class="arc-hero-streak-num">${run.streak}</strong>
                <span class="arc-hero-streak-unit">連勝</span>
                ${
                  run.isNewBest && run.streak > 0
                    ? '<span class="arc-new-best-tag">自己ベスト更新！</span>'
                    : ''
                }
              </div>
              <div class="arc-hero-stop">${escapeHtml(endSummary)}</div>
              <div class="arc-hero-best">自己最高：${best.bestStreak}連勝（第${best.bestStage}戦到達）</div>
            </div>
          </div>

          <div class="arc-plaque-section">
            <div class="arc-sec-head">
              <span>使用弾の組み合わせ履歴</span>
              <span>全${run.history.length}戦</span>
            </div>
            <div class="arc-rec-exp-list">
              ${expChipsHtml}
              ${extraExpCount > 0 ? `<span class="arc-rec-more">+${extraExpCount}戦</span>` : ''}
            </div>
          </div>

          <div class="arc-plaque-section arc-plaque-section-list">
            <div class="arc-sec-head">
              <span>倒したCPUの方向性一覧</span>
              <span>撃破 ${wins.length}人</span>
            </div>
            <div class="arc-rec-grid">
              ${matchListHtml}
            </div>
            ${
              omittedMatches > 0
                ? `<div class="arc-rec-omitted">ほか途中${omittedMatches}戦（PNG画像に全詳細出力）</div>`
                : ''
            }
          </div>
        </article>

        <div class="arcade-result-actions">
          <button
            type="button"
            class="btn btn-primary arcade-share-btn"
            data-action="arcade-save-image"
            ${ui.arcadeShareBusy ? 'disabled' : ''}
          >
            ${ui.arcadeShareBusy ? 'PNG画像を生成中…' : '記録画像を保存・共有（PNG）'}
          </button>
          <div class="result-cta-row">
            <button type="button" class="btn" data-action="arcade-restart">もう一度挑戦</button>
            <button type="button" class="btn" data-action="go-title">タイトルへ</button>
          </div>
          ${
            ui.arcadeShareStatus
              ? `<div class="arcade-share-status" role="status">${escapeHtml(ui.arcadeShareStatus)}</div>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

function getCardCategory(c: ReturnType<typeof getCard>): 'threat' | 'counter' | 'standard' {
  if (c.threat) return 'threat';
  if (c.counters && c.counters.length > 0) return 'counter';
  return 'standard';
}

function renderDexCardItem(c: ReturnType<typeof getCard>): string {
  const cat = getCardCategory(c);
  const catLabel = cat === 'threat' ? '要注意' : cat === 'counter' ? '対策' : '標準';
  const expTag =
    c.expansionId === 'exp03'
      ? '格ゲー編・木札'
      : c.expansionId === 'exp02'
        ? 'カレー編・六角'
        : '第1弾・将棋';
  return `
    <button
      type="button"
      class="dex-card ${c.threat ? 'is-threat' : ''} cat-${cat}"
      data-action="open-detail"
      data-card-id="${c.id}"
    >
      <div class="dex-card-art">
        <img src="${c.artPath}" alt="${escapeHtml(c.name)}">
      </div>
      <div class="dex-card-body">
        <div class="dex-card-head">
          <span class="dex-card-name">${escapeHtml(c.name)}</span>
          <span class="dex-cat-badge cat-${cat}">${catLabel}</span>
        </div>
        <div class="dex-card-stats">
          <span class="hp-badge"><span class="hp-heart">♥</span>${c.hp}</span>
          <span class="dex-move-pill">
            ${renderMoveDotsSVG(c.move, 'move-dots dex-move-dots')}
            <span>${MOVE_LABEL[c.move]}</span>
          </span>
          <span class="dex-exp-tag">${expTag}</span>
          ${c.role && cat !== 'threat' ? `<span class="dex-role-tag">${escapeHtml(c.role)}</span>` : ''}
        </div>
        <div class="dex-card-text">${escapeHtml(c.text)}</div>
      </div>
    </button>
  `;
}

function renderDexScreen(): string {
  const registeredIds = getAllExpansions().map((e) => e.id);
  const dexIds =
    ui.dexExpansion === 'all'
      ? registeredIds
      : registeredIds.includes(ui.dexExpansion)
        ? [ui.dexExpansion]
        : ['exp01'];
  const poolCards = getCardsForExpansions(dexIds);
  const threatCount = poolCards.filter((c) => getCardCategory(c) === 'threat').length;
  const counterCount = poolCards.filter((c) => getCardCategory(c) === 'counter').length;
  const standardCount = poolCards.filter((c) => getCardCategory(c) === 'standard').length;

  const query = ui.dexSearch.trim().toLowerCase();
  const filteredCards = poolCards.filter((c) => {
    if (ui.dexFilter !== 'all' && getCardCategory(c) !== ui.dexFilter) return false;
    if (ui.dexMoveFilter !== 'all' && c.move !== ui.dexMoveFilter) return false;
    if (query) {
      const hay = `${c.name} ${c.text} ${c.role ?? ''} ${(c.keywords ?? []).join(' ')} ${MOVE_LABEL[c.move]}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const catOrder: Record<'threat' | 'counter' | 'standard', number> = {
    threat: 1,
    counter: 2,
    standard: 3,
  };
  const moveOrder: Record<MoveType, number> = {
    orth: 1,
    side: 2,
    diag: 3,
    jump: 4,
    warp: 5,
    none: 6,
  };
  const dirMult = ui.dexSortDir === 'asc' ? 1 : -1;
  const sortedCards = [...filteredCards].sort((a, b) => {
    let cmp = 0;
    switch (ui.dexSortKey) {
      case 'name':
        cmp = a.name.localeCompare(b.name, 'ja');
        break;
      case 'expansion':
        cmp = a.expansionId.localeCompare(b.expansionId) || catOrder[getCardCategory(a)] - catOrder[getCardCategory(b)];
        break;
      case 'category':
        cmp = catOrder[getCardCategory(a)] - catOrder[getCardCategory(b)];
        break;
      case 'hp':
        cmp = a.hp - b.hp;
        break;
      case 'move':
        cmp = moveOrder[a.move] - moveOrder[b.move];
        break;
      case 'text':
        cmp = a.text.localeCompare(b.text, 'ja');
        break;
    }
    if (cmp === 0) cmp = a.name.localeCompare(b.name, 'ja');
    return cmp * dirMult;
  });

  const previewCardId =
    ui.hoverCardId ??
    (ui.dexSelectedCardId && sortedCards.some((c) => c.id === ui.dexSelectedCardId)
      ? ui.dexSelectedCardId
      : sortedCards[0]?.id ?? poolCards[0]?.id ?? null);

  const sortHeader = (key: DexSortKey, label: string, cls = '') => {
    const active = ui.dexSortKey === key;
    const arrow = active ? (ui.dexSortDir === 'asc' ? ' ▲' : ' ▼') : ' ⇅';
    return `<th class="${cls}"><button type="button" class="dex-sort-btn ${active ? 'is-active' : ''}" data-action="set-dex-sort" data-value="${key}">${escapeHtml(label)}<span class="dex-sort-arrow">${arrow}</span></button></th>`;
  };

  let bodyHtml = '';
  if (ui.dexTab === 'cards') {
    const moveFilters: Array<{ key: 'all' | MoveType; label: string }> = [
      { key: 'all', label: '移動:すべて' },
      { key: 'orth', label: '前後左右1' },
      { key: 'side', label: '左右1' },
      { key: 'diag', label: '斜め1' },
      { key: 'jump', label: '2マス跳躍' },
      { key: 'warp', label: 'ワープ' },
      { key: 'none', label: '移動不可' },
    ];

    const rowsHtml = sortedCards
      .map((c) => {
        const cat = getCardCategory(c);
        const catLabel = cat === 'threat' ? '要注意' : cat === 'counter' ? '対策' : '標準';
        const expLabel =
          c.expansionId === 'exp03'
            ? '第3弾・格ゲー'
            : c.expansionId === 'exp02'
              ? '第2弾・カレー'
              : '第1弾・基本';
        const isSel = previewCardId === c.id;
        return `
          <tr class="dex-table-row ${c.threat ? 'is-threat' : ''} cat-${cat} ${isSel ? 'is-selected' : ''}"
              data-action="select-dex-card"
              data-card-id="${c.id}"
              data-hover-card="${c.id}">
            <td class="dex-col-name">
              <div class="dex-row-name-cell">
                <img class="dex-row-thumb" src="${c.artPath}" alt="${escapeHtml(c.name)}">
                <div>
                  <div class="dex-row-title">${escapeHtml(c.name)}</div>
                  ${c.role ? `<div class="dex-row-role">${escapeHtml(c.role)}</div>` : ''}
                </div>
              </div>
            </td>
            <td class="dex-col-exp"><span class="dex-exp-pill exp-${c.expansionId}">${expLabel}</span></td>
            <td class="dex-col-cat"><span class="dex-cat-badge cat-${cat}">${catLabel}</span></td>
            <td class="dex-col-hp"><span class="hp-badge"><span class="hp-heart">♥</span>${c.hp}</span></td>
            <td class="dex-col-move">
              <span class="dex-move-pill">
                ${renderMoveDotsSVG(c.move, 'move-dots dex-move-dots')}
                <span>${MOVE_LABEL[c.move]}</span>
              </span>
            </td>
            <td class="dex-col-text">${escapeHtml(c.text)}</td>
          </tr>
        `;
      })
      .join('');

    bodyHtml = `
      <div class="dex-controls-panel">
        <div class="dex-filter-row">
          <div class="dex-filter-bar" role="group" aria-label="区分フィルタ">
            <button type="button" class="filter-chip ${ui.dexFilter === 'all' ? 'active' : ''}" data-action="set-dex-filter" data-value="all">すべて(${poolCards.length})</button>
            <button type="button" class="filter-chip ${ui.dexFilter === 'threat' ? 'active' : ''}" data-action="set-dex-filter" data-value="threat">要注意(${threatCount})</button>
            <button type="button" class="filter-chip ${ui.dexFilter === 'counter' ? 'active' : ''}" data-action="set-dex-filter" data-value="counter">対策(${counterCount})</button>
            <button type="button" class="filter-chip ${ui.dexFilter === 'standard' ? 'active' : ''}" data-action="set-dex-filter" data-value="standard">標準(${standardCount})</button>
          </div>
          <div class="dex-search-wrap">
            <input
              type="search"
              id="dex-search-input"
              class="dex-search-input"
              placeholder="札名・効果・役割・キーワードで絞り込み…"
              value="${escapeHtml(ui.dexSearch)}"
              aria-label="札を検索"
            >
            <span class="dex-count-badge">${sortedCards.length} / ${poolCards.length}枚表示</span>
          </div>
        </div>
        <div class="dex-filter-bar dex-move-filter-bar" role="group" aria-label="移動タイプフィルタ">
          ${moveFilters
            .map(
              (m) =>
                `<button type="button" class="filter-chip is-sm ${ui.dexMoveFilter === m.key ? 'active' : ''}" data-action="set-dex-move-filter" data-value="${m.key}">${escapeHtml(m.label)}</button>`,
            )
            .join('')}
        </div>
      </div>

      <div class="dex-pc-layout">
        <div class="dex-table-wrap">
          <table class="dex-table" aria-label="カード比較表">
            <thead>
              <tr>
                ${sortHeader('name', '札名', 'dex-col-name')}
                ${sortHeader('expansion', '収録弾', 'dex-col-exp')}
                ${sortHeader('category', '区分', 'dex-col-cat')}
                ${sortHeader('hp', 'HP', 'dex-col-hp')}
                ${sortHeader('move', '移動', 'dex-col-move')}
                ${sortHeader('text', '効果', 'dex-col-text')}
              </tr>
            </thead>
            <tbody>
              ${
                rowsHtml ||
                `<tr><td colspan="6" class="dex-empty-row">条件に一致する札がありません</td></tr>`
              }
            </tbody>
          </table>
        </div>

        <aside class="dex-preview-col" aria-label="札の詳細プレビュー">
          <div class="dex-preview-sticky" data-dex-preview-slot="1">
            ${renderPermanentInspectorPanel(ui.game, previewCardId, undefined, {
              localSide: 'A',
              isHoverPreview: Boolean(ui.hoverCardId),
              ownerSide: null,
            })}
          </div>
        </aside>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="dex-scroll-body">
        <div class="glossary-list pc-glossary-grid">
          ${GLOSSARY_ENTRIES.map(
            (g) => `
              <article class="glossary-item">
                <div class="glossary-head">
                  <h2 class="glossary-term">${escapeHtml(g.term)}</h2>
                  <span class="glossary-tag">${escapeHtml(g.tag)}</span>
                </div>
                <p class="glossary-desc">${escapeHtml(g.desc)}</p>
                ${
                  g.cards && g.cards.length
                    ? `<div class="glossary-cards">主な札：${g.cards.map(escapeHtml).join('・')}</div>`
                    : ''
                }
              </article>
            `,
          ).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="sub-screen dex-screen">
      <div class="sub-screen-inner pc-wide-inner">
        ${renderSubScreenHeader('札一覧', '比較テーブル・詳細図・用語解説')}
        <div class="dex-top-controls">
          ${renderDexExpansionTabBar()}
          <div class="sub-tabs" role="tablist">
            <button type="button" class="sub-tab-btn ${ui.dexTab === 'cards' ? 'active' : ''}" data-action="set-dex-tab" data-value="cards">札比較表 (${poolCards.length}枚)</button>
            <button type="button" class="sub-tab-btn ${ui.dexTab === 'glossary' ? 'active' : ''}" data-action="set-dex-tab" data-value="glossary">用語解説</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    </div>
  `;
}

function renderSettingsScreen(): string {
  let contentHtml = '';
  if (ui.settingsTab === 'general') {
    contentHtml = `
      <div class="settings-panel">
        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">音（BGM・効果音）</div>
            <div class="setting-row-desc">対局・ストーリーBGMおよび木打音・発動効果音</div>
          </div>
          <div class="seg-group seg-compact">
            <button type="button" class="seg-btn ${!sfx.muted ? 'active' : ''}" data-action="set-mute" data-value="on">ON</button>
            <button type="button" class="seg-btn ${sfx.muted ? 'active' : ''}" data-action="set-mute" data-value="off">OFF</button>
          </div>
        </div>

        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">演出速度</div>
            <div class="setting-row-desc">移動・カットイン・CPU手番のテンポ</div>
          </div>
          <div class="seg-group seg-compact">
            <button type="button" class="seg-btn ${ui.animSpeed === 'normal' ? 'active' : ''}" data-action="set-speed" data-value="normal">標準</button>
            <button type="button" class="seg-btn ${ui.animSpeed === 'fast' ? 'active' : ''}" data-action="set-speed" data-value="fast">早送</button>
          </div>
        </div>

        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">既定の対局ルール</div>
            <div class="setting-row-desc">対戦選択画面と連動して保存されます</div>
          </div>
          <div class="setting-summary-pills">
            <span class="summary-pill">${escapeHtml(formatActiveExpansionsSummary(ui.activeExpansions))}</span>
            <span class="summary-pill">${ui.lottery === 'competitive' ? '競技抽選' : '完全ランダム'}</span>
            <span class="summary-pill">${ui.killsToWin === 3 ? '3体全滅' : '2体破壊戦'}</span>
          </div>
        </div>

        <p class="settings-footnote">変更した設定はこの端末に自動保存され、再起動後も維持されます。</p>
      </div>
    `;
  } else if (ui.settingsTab === 'rules') {
    contentHtml = `
      <div class="settings-panel rules-panel">
        <div class="rule-block">
          <h2 class="rule-block-title">基本の流れ（出撃リザーブ制）</h2>
          <p class="rule-block-text">① 3×3の共有プール（9枚）から交互に3枚ずつドラフト。<br>② 初期配置は<strong>3枚のうち2体のみ</strong>を最後列へ配置（バトル後攻が先配置→先攻が後出し）。残り1体は完全公開の<strong>「控え」</strong>となる。<br>③ 自手番に1体の「移動」「アクティブ効果」または「控えを自陣最後列の空きマスへ出撃」（1手番消費・出撃ターン行動不可・侵食中でも出撃可・最後列満員時は不可）を実行。</p>
        </div>

        <div class="rule-block">
          <h2 class="rule-block-title">勝利条件</h2>
          <p class="rule-block-text">・<strong>撃破勝利</strong>：相手盤面ユニットを全滅させる（<strong>控え未出撃のまま盤面2体が全滅しても敗北</strong>）。2体破壊戦ルール時は2体撃破。<br>・<strong>特殊勝利</strong>：「佐々木強さ議論スレ」が中央列（3行目）で自分の手番終了を累計3回迎える。</p>
        </div>

        <div class="rule-block rule-block-erosion">
          <h2 class="rule-block-title">侵食ペナルティ（毎巡終了時・両軍同時）</h2>
          <div class="erosion-schedule-grid">
            <div class="ero-sched-cell"><strong>第12巡〜</strong><span>最後列に1ダメ（侵食-1）</span></div>
            <div class="ero-sched-cell"><strong>第14巡〜</strong><span>2列目まで1ダメ（侵食-1）</span></div>
            <div class="ero-sched-cell"><strong>第16巡〜</strong><span>全15マス1ダメ（侵食-1）</span></div>
            <div class="ero-sched-cell is-lv2"><strong>第18巡〜</strong><span>全15マス2ダメ（侵食-2）</span></div>
          </div>
        </div>
      </div>
    `;
  } else {
    contentHtml = `
      <div class="settings-panel credits-panel">
        <div class="credit-block">
          <div class="credit-title">ターンタ（TURN-TA） ${APP_VERSION}</div>
          <div class="credit-sub">宿場番付合戦 ／ 第1弾＋第2弾カレー編（全36枚）</div>
        </div>

        <div class="credit-block">
          <div class="credit-label">企画・デザインコンセプト</div>
          <div class="credit-body">タームバース製作 ／ C案「宿屋の番付・将棋盤」</div>
        </div>

        <div class="credit-block credit-ai-block">
          <div class="credit-label">AI使用表記</div>
          <div class="credit-body">本作のカードイラスト生成、実装補助、バランス検証の一部に生成AI（Gemini / Antigravity）を使用しています。</div>
        </div>

        <div class="credit-block">
          <div class="credit-label">使用書体</div>
          <div class="credit-body">Dela Gothic One / Zen Kaku Gothic New（Google Fonts）</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="sub-screen settings-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader('設定', '音・演出・ルール・クレジット')}
        <div class="sub-tabs" role="tablist">
          <button type="button" class="sub-tab-btn ${ui.settingsTab === 'general' ? 'active' : ''}" data-action="set-settings-tab" data-value="general">基本設定</button>
          <button type="button" class="sub-tab-btn ${ui.settingsTab === 'rules' ? 'active' : ''}" data-action="set-settings-tab" data-value="rules">ルール</button>
          <button type="button" class="sub-tab-btn ${ui.settingsTab === 'credits' ? 'active' : ''}" data-action="set-settings-tab" data-value="credits">クレジット</button>
        </div>
        ${contentHtml}
      </div>
    </div>
  `;
}

function renderStorySelectScreen(): string {
  const arcMeta = getStoryArcMeta(ui.storyArcTab);
  const arcEpisodes = getStoryEpisodesByArc(ui.storyArcTab);
  const arcClearedCount = arcEpisodes.filter((ep) => ui.storyClearedEpisodes.includes(ep.id)).length;
  const arcAllCleared = arcClearedCount >= arcEpisodes.length;

  const arcTabsHtml = STORY_ARCS.map((arc) => {
    const eps = getStoryEpisodesByArc(arc.id);
    const clearedCnt = eps.filter((e) => ui.storyClearedEpisodes.includes(e.id)).length;
    const isAllCleared = clearedCnt >= eps.length;
    const firstEp = eps[0];
    const isArcUnlocked = firstEp ? isEpisodeUnlocked(firstEp.id, ui.storyClearedEpisodes) : true;
    const isNewlyUnlocked = arc.id !== 'exp01' && isArcUnlocked && clearedCnt === 0;
    const active = ui.storyArcTab === arc.id;
    const badgeHtml = isAllCleared
      ? '<span class="story-arc-pill is-cleared">済</span>'
      : isNewlyUnlocked
        ? '<span class="story-arc-pill is-new">解放</span>'
        : !isArcUnlocked
          ? '<span class="story-arc-pill is-locked">未</span>'
          : '';
    return `
      <button
        type="button"
        class="exp-tab story-arc-tab ${active ? 'active' : ''} ${!isArcUnlocked ? 'is-arc-locked' : ''}"
        role="tab"
        aria-selected="${active ? 'true' : 'false'}"
        data-action="set-story-arc"
        data-value="${arc.id}"
      >
        <span>${escapeHtml(arc.shortTitle)}</span>
        ${badgeHtml}
      </button>
    `;
  }).join('');

  const episodesHtml = arcEpisodes.map((ep) => {
    const cleared = ui.storyClearedEpisodes.includes(ep.id);
    const unlocked = isEpisodeUnlocked(ep.id, ui.storyClearedEpisodes);
    const isNext = unlocked && !cleared;
    const lockHint = getEpisodeUnlockHint(ep);

    const statusHtml = cleared
      ? `<div class="story-ep-status">
           <span class="story-stamp is-cleared">クリア済</span>
           <span class="story-action-hint">再プレイ ▸</span>
         </div>`
      : unlocked
        ? `<div class="story-ep-status">
             <span class="story-stamp is-next">${ep.arcEpisodeNum === 1 ? '挑戦' : '解放済'}</span>
             <span class="story-action-hint">開始 ▸</span>
           </div>`
        : `<div class="story-ep-status">
             <span class="story-stamp is-locked">未到達</span>
             <span class="story-lock-hint">${escapeHtml(lockHint)}</span>
           </div>`;

    return `
      <button
        type="button"
        class="story-ep-card ${cleared ? 'is-cleared' : ''} ${isNext ? 'is-next' : ''} ${!unlocked ? 'is-locked' : ''}"
        data-action="select-story-episode"
        data-ep-id="${ep.id}"
        ${unlocked ? '' : 'disabled aria-disabled="true"'}
      >
        <div class="story-ep-body">
          <div class="story-ep-meta">
            <span class="story-ep-num">${escapeHtml(ep.numeral)}</span>
            <span class="story-ep-opp">対：${escapeHtml(ep.opponentName)}</span>
          </div>
          <div class="story-ep-title">${escapeHtml(ep.title)}</div>
          <div class="story-ep-theme">${escapeHtml(unlocked ? ep.themeSummary : `${lockHint}されます`)}</div>
        </div>
        ${statusHtml}
      </button>
    `;
  }).join('');

  return `
    <div class="sub-screen story-select-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader('ストーリー', arcMeta.subtitle)}
        <div class="story-select-bar">
          <div class="exp-tab-bar story-arc-tabs" role="tablist" aria-label="ストーリー編選択">
            ${arcTabsHtml}
          </div>
          <div class="story-select-bar-right">
            <button type="button" class="btn btn-teal story-dojo-shortcut" data-action="open-tutorial-dojo">
              チュートリアル道場（${ui.tutorialDojoCleared.length}/${TUTORIAL_LESSONS.length}課）▸
            </button>
            <span class="story-progress-pill ${arcAllCleared ? 'is-complete' : ''}">
              ${arcAllCleared ? `全${arcEpisodes.length}話クリア済` : `進行 ${arcClearedCount} / ${arcEpisodes.length}話`}
            </span>
          </div>
        </div>
        <div class="story-ep-list pc-story-grid" role="list">
          ${episodesHtml}
        </div>
      </div>
    </div>
  `;
}

function renderTutorialDojoScreen(): string {
  const clearedSet = new Set(ui.tutorialDojoCleared);
  const total = TUTORIAL_LESSONS.length;
  const clearedCount = TUTORIAL_LESSONS.filter((l) => clearedSet.has(l.id)).length;

  const cardsHtml = TUTORIAL_LESSONS.map((lesson) => {
    const done = clearedSet.has(lesson.id);
    return `
      <article class="dojo-card ${done ? 'is-done' : ''}">
        <div class="dojo-card-head">
          <div class="dojo-card-badges">
            <span class="dojo-num-pill">${escapeHtml(lesson.badge)}</span>
            <span class="dojo-cat-pill">${escapeHtml(lesson.category)}</span>
          </div>
          ${done ? '<span class="dojo-clear-stamp">修得済</span>' : '<span class="dojo-new-tag">未修得</span>'}
        </div>
        <h2 class="dojo-card-title">${escapeHtml(lesson.title)}</h2>
        <p class="dojo-card-summary">${escapeHtml(lesson.summary)}</p>
        <ul class="dojo-points">
          ${lesson.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
        <div class="dojo-card-foot">
          <button type="button" class="btn ${done ? 'btn-teal' : 'btn-primary'}" data-action="start-tutorial-lesson" data-lesson-id="${lesson.id}">
            ${done ? 'もう一度演習する' : 'この課を始める ▸'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  return `
    <div class="sub-screen dojo-screen">
      <div class="sub-screen-inner pc-wide-inner">
        ${renderSubScreenHeader('チュートリアル道場', 'ルール要素別の段階的インタラクティブ講座（全8課・いつでもスキップ可）')}
        <div class="dojo-hero-bar">
          <div class="dojo-hero-text">
            <strong>修得進捗：${clearedCount} / ${total}課</strong>
            <span>各課は1〜2手で完結する短編演習です。ストーリー第1話の固定チュートリアルとあわせて全ルールを体得できます。</span>
          </div>
          <div class="dojo-hero-actions">
            <button type="button" class="btn btn-primary" data-action="start-tutorial-lesson" data-lesson-id="${TUTORIAL_LESSONS.find((l) => !clearedSet.has(l.id))?.id ?? TUTORIAL_LESSONS[0].id}">
              ${clearedCount >= total ? '第1課から復習する' : '未修得の課から開始 ▸'}
            </button>
            <button type="button" class="btn btn-ghost" data-action="open-challenge-select">詰将棋（チャレンジ）へ ▸</button>
          </div>
        </div>
        <div class="dojo-grid">
          ${cardsHtml}
        </div>
      </div>
    </div>
  `;
}

function renderChallengeSelectScreen(): string {
  const packs = getAllChallengePacks();
  const clearedSet = new Set(ui.challengeCleared);
  const allPuzzles = getAllChallengePuzzles();
  const totalCleared = allPuzzles.filter((p) => clearedSet.has(p.id)).length;
  const activePack = getChallengePack(ui.challengePackTab) ?? packs[0];

  const packTabsHtml = packs
    .map((pack) => {
      const pCleared = pack.puzzles.filter((p) => clearedSet.has(p.id)).length;
      const active = pack.id === activePack.id;
      return `
        <button type="button" class="exp-tab challenge-pack-tab ${active ? 'active' : ''}" role="tab" aria-selected="${active}" data-action="set-challenge-pack" data-value="${pack.id}">
          <span>${escapeHtml(pack.title.replace(' 詰将棋', ''))}</span>
          <span class="challenge-pack-count">${pCleared}/${pack.puzzles.length}</span>
        </button>
      `;
    })
    .join('');

  const filtered = activePack.puzzles.filter((p) => {
    if (ui.challengeDiffFilter !== 'all' && p.difficulty !== ui.challengeDiffFilter) return false;
    if (ui.challengeMixFilter === 'pure' && p.isMixed) return false;
    if (ui.challengeMixFilter === 'mixed' && !p.isMixed) return false;
    if (ui.challengeStatusFilter === 'cleared' && !clearedSet.has(p.id)) return false;
    if (ui.challengeStatusFilter === 'uncleared' && clearedSet.has(p.id)) return false;
    return true;
  });

  const diffKeys: Array<'all' | ChallengeDifficulty> = [
    'all',
    'novice',
    'beginner',
    'intermediate',
    'advanced',
    'master',
  ];

  const cardsHtml = filtered
    .map((p) => {
      const cleared = clearedSet.has(p.id);
      const diffMeta = CHALLENGE_DIFFICULTY_META[p.difficulty];
      return `
        <button type="button" class="challenge-card ${cleared ? 'is-cleared' : ''} ${diffMeta.badgeClass}" data-action="start-challenge" data-puzzle-id="${p.id}">
          <div class="challenge-card-top">
            <span class="challenge-num">#${String(p.numberInPack).padStart(2, '0')}</span>
            <span class="challenge-diff-pill ${diffMeta.badgeClass}">${diffMeta.label}</span>
            <span class="challenge-moves-pill">${p.maxPlayerMoves}手詰め</span>
            ${p.isMixed ? '<span class="challenge-mix-pill">混合</span>' : ''}
            ${cleared ? '<span class="challenge-clear-stamp">済</span>' : ''}
          </div>
          <div class="challenge-card-title">${escapeHtml(p.title)}</div>
          <div class="challenge-card-meta">
            <span class="challenge-theme-tag">${escapeHtml(p.theme)}</span>
          </div>
          <p class="challenge-card-prompt">${escapeHtml(p.prompt)}</p>
        </button>
      `;
    })
    .join('');

  const packClearedCount = activePack.puzzles.filter((p) => clearedSet.has(p.id)).length;
  const pctTotal = Math.round((totalCleared / Math.max(1, allPuzzles.length)) * 100);

  return `
    <div class="sub-screen challenge-select-screen">
      <div class="sub-screen-inner pc-wide-inner">
        ${renderSubScreenHeader('チャレンジモード（詰将棋）', `全${allPuzzles.length}問・全問ソルバー検証済み（別解も正解扱い）`)}

        <div class="challenge-overview-bar">
          <div class="challenge-progress-block">
            <div class="challenge-progress-head">
              <strong>総合進捗：${totalCleared} / ${allPuzzles.length}問クリア（${pctTotal}%）</strong>
              <span>選択中パック：${escapeHtml(activePack.title)}（${packClearedCount}/${activePack.puzzles.length}）</span>
            </div>
            <div class="challenge-progress-track">
              <div class="challenge-progress-fill" style="width:${pctTotal}%"></div>
            </div>
          </div>
          <div class="challenge-pack-tabs-row" role="tablist" aria-label="収録弾パック">
            ${packTabsHtml}
          </div>
        </div>

        <div class="challenge-filter-panel">
          <div class="dex-filter-bar" role="group" aria-label="難易度フィルタ">
            ${diffKeys
              .map((dk) => {
                const label = dk === 'all' ? '難易度:すべて' : CHALLENGE_DIFFICULTY_META[dk].label;
                return `<button type="button" class="filter-chip ${ui.challengeDiffFilter === dk ? 'active' : ''}" data-action="set-challenge-diff" data-value="${dk}">${label}</button>`;
              })
              .join('')}
          </div>
          <div class="dex-filter-bar" role="group" aria-label="問題種別と進捗フィルタ">
            ${
              activePack.mixedCount > 0
                ? `<button type="button" class="filter-chip is-sm ${ui.challengeMixFilter === 'all' ? 'active' : ''}" data-action="set-challenge-mix" data-value="all">種別:すべて</button>
                   <button type="button" class="filter-chip is-sm ${ui.challengeMixFilter === 'pure' ? 'active' : ''}" data-action="set-challenge-mix" data-value="pure">単独(${activePack.pureCount})</button>
                   <button type="button" class="filter-chip is-sm ${ui.challengeMixFilter === 'mixed' ? 'active' : ''}" data-action="set-challenge-mix" data-value="mixed">混合(${activePack.mixedCount})</button>`
                : ''
            }
            <button type="button" class="filter-chip is-sm ${ui.challengeStatusFilter === 'all' ? 'active' : ''}" data-action="set-challenge-status" data-value="all">進捗:すべて</button>
            <button type="button" class="filter-chip is-sm ${ui.challengeStatusFilter === 'uncleared' ? 'active' : ''}" data-action="set-challenge-status" data-value="uncleared">未クリア</button>
            <button type="button" class="filter-chip is-sm ${ui.challengeStatusFilter === 'cleared' ? 'active' : ''}" data-action="set-challenge-status" data-value="cleared">クリア済</button>
            <span class="dex-count-badge">${filtered.length}問表示</span>
          </div>
        </div>

        <div class="challenge-grid">
          ${cardsHtml || '<div class="challenge-empty">条件に一致する問題がありません。</div>'}
        </div>
      </div>
    </div>
  `;
}

function renderTutorialDojoBanner(): string {
  const lesson = getActiveTutorialLesson();
  if (!lesson) return '';
  const nextLesson = TUTORIAL_LESSONS.find((l) => l.order === lesson.order + 1);

  if (ui.tutorialLessonCompleted) {
    return `
      <div class="mode-top-banner is-dojo is-won" data-tutorial-dojo-banner="1">
        <div class="mode-banner-head">
          <div class="mode-banner-tags">
            <span class="dojo-num-pill">${escapeHtml(lesson.badge)} 修得！</span>
            <strong class="mode-banner-title">${escapeHtml(lesson.title)} クリア</strong>
          </div>
          <div class="mode-banner-actions">
            ${
              nextLesson
                ? `<button type="button" class="btn btn-primary" data-action="start-tutorial-lesson" data-lesson-id="${nextLesson.id}">次の課（${escapeHtml(nextLesson.badge)}）へ ▸</button>`
                : `<button type="button" class="btn btn-primary" data-action="open-challenge-select">詰将棋（チャレンジ）に挑戦 ▸</button>`
            }
            <button type="button" class="btn btn-ghost" data-action="open-tutorial-dojo">講座一覧へ</button>
          </div>
        </div>
        <p class="mode-banner-body">${escapeHtml(lesson.successText)}</p>
      </div>
    `;
  }

  return `
    <div class="mode-top-banner is-dojo" data-tutorial-dojo-banner="1">
      <div class="mode-banner-head">
        <div class="mode-banner-tags">
          <span class="dojo-num-pill">${escapeHtml(lesson.badge)}</span>
          <strong class="mode-banner-title">${escapeHtml(lesson.title)}</strong>
          <span class="mode-goal-pill">目標：${escapeHtml(lesson.goalText)}</span>
        </div>
        <div class="mode-banner-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-tutorial-hint">ヒント</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-tutorial-lesson">やり直し</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="skip-tutorial-lesson">スキップ ▸▸</button>
        </div>
      </div>
      <p class="mode-banner-body"><strong>${escapeHtml(lesson.introSpeaker)}：</strong>${escapeHtml(lesson.introText)}</p>
      ${
        ui.tutorialLessonHintShown
          ? `<div class="mode-hint-box"><strong>ヒント：</strong>${escapeHtml(lesson.hintText)}</div>`
          : ''
      }
    </div>
  `;
}

function renderChallengeBanner(): string {
  const rt = ui.challengeRuntime;
  if (!rt) return '';
  const p = rt.puzzle;
  const diffMeta = CHALLENGE_DIFFICULTY_META[p.difficulty];
  const remMoves = Math.max(0, p.maxPlayerMoves - rt.playerMovesUsed);
  const pack = getChallengePack(p.packId);
  const nextPuzzle = pack?.puzzles.find((x) => x.numberInPack === p.numberInPack + 1) ?? null;

  if (rt.status === 'won') {
    return `
      <div class="mode-top-banner is-challenge is-won" data-challenge-banner="won">
        <div class="mode-banner-head">
          <div class="mode-banner-tags">
            <span class="challenge-clear-stamp is-lg">詰み達成！</span>
            <strong class="mode-banner-title">#${String(p.numberInPack).padStart(2, '0')} ${escapeHtml(p.title)}（${rt.playerMovesUsed}手で勝利）</strong>
          </div>
          <div class="mode-banner-actions">
            ${
              nextPuzzle
                ? `<button type="button" class="btn btn-primary" data-action="start-challenge" data-puzzle-id="${nextPuzzle.id}">次の問題（#${String(nextPuzzle.numberInPack).padStart(2, '0')}）へ ▸</button>`
                : ''
            }
            <button type="button" class="btn btn-ghost" data-action="challenge-reset">もう一度</button>
            <button type="button" class="btn btn-ghost" data-action="open-challenge-select">問題一覧へ</button>
          </div>
        </div>
        <p class="mode-banner-body"><strong>解説：</strong>${escapeHtml(p.explanation)}</p>
      </div>
    `;
  }

  if (rt.status === 'failed') {
    return `
      <div class="mode-top-banner is-challenge is-failed" data-challenge-banner="failed">
        <div class="mode-banner-head">
          <div class="mode-banner-tags">
            <span class="challenge-fail-stamp">詰み失敗</span>
            <strong class="mode-banner-title">#${String(p.numberInPack).padStart(2, '0')} ${escapeHtml(p.title)}</strong>
          </div>
          <div class="mode-banner-actions">
            <button type="button" class="btn btn-primary" data-action="challenge-undo" ${rt.history.length === 0 ? 'disabled' : ''}>1手戻す</button>
            <button type="button" class="btn btn-teal" data-action="challenge-reset">最初からやり直す</button>
            <button type="button" class="btn btn-ghost" data-action="open-challenge-select">問題一覧へ</button>
          </div>
        </div>
        <p class="mode-banner-body">${escapeHtml(rt.failReason ?? '規定手数以内に詰みませんでした。')}</p>
      </div>
    `;
  }

  return `
    <div class="mode-top-banner is-challenge" data-challenge-banner="playing">
      <div class="mode-banner-head">
        <div class="mode-banner-tags">
          <span class="challenge-diff-pill ${diffMeta.badgeClass}">${diffMeta.label}</span>
          <strong class="mode-banner-title">#${String(p.numberInPack).padStart(2, '0')} ${escapeHtml(p.title)}</strong>
          <span class="challenge-rem-pill ${remMoves <= 1 ? 'is-last' : ''}">残り自手数：${remMoves} / ${p.maxPlayerMoves}</span>
          <span class="challenge-theme-tag">${escapeHtml(p.theme)}</span>
        </div>
        <div class="mode-banner-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="challenge-hint">
            ${rt.hintsRevealed === 0 ? 'ヒント（考え方）' : 'ヒント（1手目表示）'}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="challenge-undo" ${rt.history.length === 0 ? 'disabled' : ''}>1手戻す</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="challenge-reset">やり直し</button>
        </div>
      </div>
      <p class="mode-banner-body">${escapeHtml(p.prompt)}</p>
      ${
        rt.hintsRevealed >= 1
          ? `<div class="mode-hint-box">
               <div><strong>ヒント1（狙い）：</strong>${escapeHtml(p.hint)}</div>
               ${
                 rt.hintsRevealed >= 2 && rt.hintActionLabel
                   ? `<div class="mode-hint-step1"><strong>ヒント2（次の一手）：</strong>${escapeHtml(rt.hintActionLabel)}</div>`
                   : ''
               }
             </div>`
          : ''
      }
    </div>
  `;
}

function renderStoryStageVisual(ep: StoryEpisode, line: StoryLine): string {
  if (line.kind === 'finale') {
    const arcMeta = getStoryArcMeta(ep.arc);
    return `
      <div class="story-vn-finale-card">
        <div class="story-vn-finale-andon">${renderAndonSvg('lit')}</div>
        <div class="story-vn-finale-title">${escapeHtml(line.text)}</div>
        <div class="story-vn-finale-sub">${escapeHtml(arcMeta.finaleSub)}</div>
      </div>
    `;
  }

  if (line.eventArt) {
    return `
      <figure class="story-vn-event-frame">
        <img
          class="story-vn-event-img"
          src="${line.eventArt.src}"
          alt="${escapeHtml(line.eventArt.alt)}"
          width="384"
          height="280"
          decoding="async"
        >
      </figure>
    `;
  }

  if (line.mood === 'dark') {
    return `
      <div class="story-vn-dark-lantern">
        ${renderAndonSvg('dim')}
      </div>
    `;
  }

  if (line.showcaseCards && line.showcaseCards.length > 0) {
    const piecesHtml = line.showcaseCards
      .map((cid) => {
        const c = getCard(cid);
        const shape = getPieceShapeForCard(cid);
        return `
          <div class="story-vn-piece-card">
            <div class="piece side-A ${c.threat ? 'is-threat' : ''} story-vn-piece" data-shape="${shape}">
              <div class="story-vn-piece-top">
                <div class="story-vn-piece-art"><img src="${c.artPath}" alt="${escapeHtml(c.name)}"></div>
                <div class="story-vn-piece-stat">
                  <span class="story-vn-piece-hp"><span class="piece-hp-heart">♥</span>${c.hp}</span>
                  ${renderMoveDotsSVG(c.move, 'move-dots story-vn-piece-dots')}
                </div>
              </div>
              <div class="story-vn-piece-name">${escapeHtml(c.name)}</div>
              ${c.threat ? '<span class="title-piece-threat-tag">要注意</span>' : ''}
            </div>
          </div>
        `;
      })
      .join('');

    return `<div class="story-vn-showcase">${piecesHtml}</div>`;
  }

  if (line.kind === 'okami') {
    // Strictly never show maap.jpg for 女将 (identity kept hidden until Ep4 ending text)
    const arcMeta = getStoryArcMeta(ep.arc);
    return `
      <div class="story-vn-emblem kind-okami">
        <div class="story-vn-emblem-icon">${renderAndonSvg('lit')}</div>
        <div class="story-vn-emblem-name">女将</div>
        <div class="story-vn-emblem-sub">${escapeHtml(arcMeta.okamiSub)}</div>
      </div>
    `;
  }

  if (line.kind === 'opponent') {
    const isAncient = ep.id === 4 || ep.id === 8 || ep.id === 12;
    return `
      <div class="story-vn-emblem kind-opponent ${isAncient ? 'is-glowing-guest' : ''}">
        <div class="story-vn-emblem-crest">${escapeHtml(ep.numeral)}</div>
        <div class="story-vn-emblem-name">${escapeHtml(ep.opponentName)}</div>
        <div class="story-vn-emblem-sub">${escapeHtml(ep.sceneLabel)}</div>
      </div>
    `;
  }

  if (line.kind === 'voice') {
    return `
      <div class="story-vn-emblem kind-voice">
        <div class="story-vn-emblem-crest">奥座敷の声</div>
        <div class="story-vn-emblem-name">${escapeHtml(line.speaker || '')}</div>
        <div class="story-vn-emblem-sub">ターム強さ議論スレ</div>
      </div>
    `;
  }

  return '';
}

function renderStoryAdvScreen(): string {
  const ep = getActiveStoryEpisode() ?? STORY_EPISODES[0];
  const lines = ui.storyAdvPhase === 'intro' ? ep.intro : ep.epilogue;
  const idx = Math.max(0, Math.min(ui.storyAdvIndex, lines.length - 1));
  const line = lines[idx];
  const isLast = idx === lines.length - 1;
  const phaseLabel = ui.storyAdvPhase === 'intro' ? '導入' : '結末';
  const hasEventArt = Boolean(line.eventArt);

  const nextCue = isLast
    ? ui.storyAdvPhase === 'intro'
      ? 'タップで対戦へ ▸'
      : ep.arcEpisodeNum === 4
        ? 'タップで完了 ▸'
        : 'タップで話選択へ ▸'
    : 'タップで次へ ▾';

  const sceneDecor =
    ep.scene === 'entrance'
      ? `<div class="story-vn-noren"><span class="story-vn-noren-panel">タ</span><span class="story-vn-noren-panel">ー</span><span class="story-vn-noren-panel">宿</span></div>`
      : ep.scene === 'bath'
        ? `<div class="story-vn-noren is-bath"><span class="story-vn-noren-panel">ゆ</span><span class="story-vn-noren-panel">タ</span><span class="story-vn-noren-panel">ー</span></div><div class="story-vn-steam" aria-hidden="true"></div>`
        : ep.scene === 'hall'
          ? `<div class="story-vn-pillars" aria-hidden="true"></div>`
          : ep.scene === 'annex'
            ? `<div class="story-vn-annex-sky" aria-hidden="true"></div><div class="story-vn-annex-fusuma" aria-hidden="true"></div>`
            : ep.scene === 'curry_corridor'
              ? `<div class="story-vn-noren is-curry"><span class="story-vn-noren-panel">ま</span><span class="story-vn-noren-panel">か</span><span class="story-vn-noren-panel">な</span><span class="story-vn-noren-panel">い</span></div><div class="story-vn-steam is-curry" aria-hidden="true"></div>`
              : ep.scene === 'curry_dining'
                ? `<div class="story-vn-pillars" aria-hidden="true"></div><div class="story-vn-steam is-spicy" aria-hidden="true"></div>`
                : ep.scene === 'curry_counter'
                  ? `<div class="story-vn-counter-beam" aria-hidden="true"></div><div class="story-vn-steam is-curry" aria-hidden="true"></div>`
                  : ep.scene === 'curry_kitchen'
                    ? `<div class="story-vn-steam is-kitchen" aria-hidden="true"></div>`
                    : ep.scene === 'combo_entrance'
                      ? `<div class="story-vn-noren is-combo"><span class="story-vn-noren-panel">稽</span><span class="story-vn-noren-panel">古</span><span class="story-vn-noren-panel">場</span></div>`
                      : ep.scene === 'combo_ruler'
                        ? `<div class="story-vn-pillars" aria-hidden="true"></div>`
                        : ep.scene === 'combo_fivegods'
                          ? `<div class="story-vn-counter-beam" aria-hidden="true"></div>`
                          : `<div class="story-vn-annex-fusuma" aria-hidden="true"></div>`;

  const arcMeta = getStoryArcMeta(ep.arc);
  const epPrefixLabel = arcMeta.epPrefix ? `${arcMeta.epPrefix}・` : '';

  const stageClasses = [
    'story-vn-stage',
    `scene-${ep.scene}`,
    hasEventArt ? 'has-event-art' : '',
    line.mood === 'dark' ? 'mood-dark' : '',
    line.mood === 'finale' ? 'mood-finale' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <div class="story-vn-screen">
      <div class="story-vn-inner">
        <header class="story-vn-topbar">
          <button type="button" class="sub-back-btn story-vn-back-btn" data-action="open-story">← 話選択</button>
          <div class="story-vn-meta">
            <span class="story-vn-ep">${escapeHtml(epPrefixLabel)}${escapeHtml(ep.numeral)}・${phaseLabel}</span>
            <span class="story-vn-title">${escapeHtml(ep.title)}</span>
          </div>
          <button type="button" class="story-vn-skip-btn" data-action="story-adv-skip">スキップ ▸▸</button>
        </header>

        <section class="${stageClasses}" data-action="story-adv-next" role="button" tabindex="0" aria-label="会話を進める">
          ${line.mood || hasEventArt ? '' : sceneDecor}
          ${line.mood ? '' : `<div class="story-vn-scene-pill">${escapeHtml(ep.sceneLabel)}</div>`}
          <div class="story-vn-stage-center">
            ${renderStoryStageVisual(ep, line)}
          </div>
        </section>

        <section class="story-dlg-box kind-${line.kind}" data-action="story-adv-next">
          <div class="story-dlg-head">
            ${
              line.speaker
                ? `<span class="story-dlg-speaker kind-${line.kind}">${escapeHtml(line.speaker)}</span>`
                : `<span class="story-dlg-speaker kind-narration">${line.kind === 'finale' ? '完' : '情景'}</span>`
            }
            <span class="story-dlg-progress">${idx + 1} / ${lines.length}</span>
          </div>
          <div class="story-dlg-body ${line.kind === 'narration' || line.kind === 'finale' ? 'is-narration' : ''}">
            ${escapeHtml(line.text)}
          </div>
          <div class="story-dlg-foot">
            ${
              idx > 0
                ? `<button type="button" class="story-dlg-prev-btn" data-action="story-adv-prev">‹ 前の台詞</button>`
                : '<span></span>'
            }
            <span class="story-dlg-next-cue ${isLast ? 'is-final' : ''}">${nextCue}</span>
          </div>
        </section>
      </div>
    </div>
  `;
}

function render(): void {
  rootEl.dataset.screen = ui.screen;
  bgm.setTrack(getDesiredBgmTrack(ui.screen));

  if (ui.screen === 'title') {
    rootEl.innerHTML = `${renderTitleScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'story-select') {
    rootEl.innerHTML = `${renderStorySelectScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'story-adv') {
    rootEl.innerHTML = `${renderStoryAdvScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'match-select') {
    rootEl.innerHTML = `${renderMatchSelectScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'online-lobby') {
    rootEl.innerHTML = `${renderOnlineLobbyScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'arcade-lobby') {
    rootEl.innerHTML = `${renderArcadeLobbyScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'arcade-result') {
    rootEl.innerHTML = `${renderArcadeResultScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'dex') {
    rootEl.innerHTML = `${renderDexScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'tutorial-dojo') {
    rootEl.innerHTML = `${renderTutorialDojoScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'challenge-select') {
    rootEl.innerHTML = `${renderChallengeSelectScreen()}${renderModal(ui.game)}`;
    return;
  }

  if (ui.screen === 'settings') {
    rootEl.innerHTML = `${renderSettingsScreen()}${renderModal(ui.game)}`;
    return;
  }

  const st = ui.game;
  const me = localSide();
  const opp = remoteSide();
  const isFixedTut = isEp1TutorialActive();
  const tutBarHtml = isFixedTut ? renderTutorialGuideBar(st) : '';
  const ep2WarnHtml = !isFixedTut ? renderEp2ErosionWarningBar() : '';
  const challengeBannerHtml = isChallengeMode() ? renderChallengeBanner() : '';
  const dojoBannerHtml = isTutorialDojoMode() ? renderTutorialDojoBanner() : '';
  const topModeBanner = challengeBannerHtml || dojoBannerHtml || tutBarHtml || ep2WarnHtml;

  if (st.phase === 'draft') {
    rootEl.innerHTML = `
      ${renderHeader(st)}
      <main class="main-workspace pc-draft-workspace">
        <section class="stage-col pc-draft-stage">
          ${renderDraftRibbon(st)}
          ${topModeBanner}
          ${renderDraftPool(st)}
        </section>
        <aside class="side-panel pc-right-inspector">
          <div class="banzuke-roof">札 詳 細</div>
          <div class="side-panel-inner">
            <div class="pc-inspector-slot" data-pc-inspector-slot="1">
              ${renderCardInspector(st, true)}
            </div>
            ${renderDesktopLog(st)}
          </div>
        </aside>
      </main>
      ${renderOnlineDisconnectOverlay(st)}
      ${renderModal(st)}
    `;
    return;
  }

  const tutGuideForBanzuke = isFixedTut ? getTutorialPlayerBattleGuide(st) : null;
  const tutReadingForBanzuke = isFixedTut && isTutorialReadingDialogue();
  const canDeploySelf =
    st.phase === 'battle' &&
    st.turnSide === me &&
    st.reserve[me] !== null &&
    (!isChallengeMode() || ui.challengeRuntime?.status === 'playing') &&
    (!isTutorialDojoMode() || !ui.tutorialLessonCompleted) &&
    (!isFixedTut || (!tutReadingForBanzuke && tutGuideForBanzuke?.step.kind === 'DEPLOY'));

  const deployBlockedReason =
    isFixedTut && st.phase === 'battle' && st.turnSide === me && !canDeploySelf
      ? tutReadingForBanzuke
        ? '会話を確認中'
        : '案内手順を優先'
      : (isChallengeMode() && ui.challengeRuntime?.status !== 'playing') ||
          (isTutorialDojoMode() && ui.tutorialLessonCompleted)
        ? '対局終了'
        : null;

  const tutReserveTarget = Boolean(
    isFixedTut &&
      st.phase === 'battle' &&
      st.turnSide === 'A' &&
      !tutReadingForBanzuke &&
      tutGuideForBanzuke?.step.kind === 'DEPLOY' &&
      !ui.deployMode,
  );
  const tutReserveMasked = Boolean(
    isFixedTut &&
      st.phase === 'battle' &&
      st.turnSide === 'A' &&
      (tutReadingForBanzuke || (tutGuideForBanzuke && tutGuideForBanzuke.step.kind !== 'DEPLOY')),
  );

  const banzukeOpts = {
    localSide: me,
    selfLabel: st.mode === 'hotseat' ? (me === 'A' ? '1P' : '2P') : 'あなた',
    opponentLabel: opponentShortLabel(),
    selectedUnitUid: ui.selectedUnitUid,
    deployMode: ui.deployMode,
    canDeploySelf,
    deployBlockedReason,
    tutReserveTarget,
    tutReserveMasked,
  };

  const leftBanzukeHtml = `
    <aside class="pc-left-banzuke" aria-label="両軍の番付・控え・侵食">
      <div class="banzuke-roof">両 軍 番 付</div>
      <div class="pc-left-banzuke-inner">
        ${renderPermanentSideBanzuke(st, opp, banzukeOpts)}
        ${renderErosionHud(st)}
        ${renderPermanentSideBanzuke(st, me, banzukeOpts)}
      </div>
    </aside>
  `;

  rootEl.innerHTML = `
    ${renderHeader(st)}
    <main class="main-workspace pc-battle-workspace">
      ${leftBanzukeHtml}
      <section class="stage-col pc-board-center">
        ${topModeBanner}
        ${renderBoard(st)}
        <div class="pc-center-action-deck">
          ${renderActionDeck(st)}
        </div>
      </section>
      <aside class="side-panel pc-right-inspector">
        <div class="banzuke-roof">札 詳 細 ・ 記 録</div>
        <div class="side-panel-inner">
          <div class="pc-inspector-slot" data-pc-inspector-slot="1">
            ${renderCardInspector(st, false)}
          </div>
          ${renderDesktopLog(st)}
        </div>
      </aside>
    </main>
    ${renderMatchResultOverlay(st)}
    ${renderOnlineDisconnectOverlay(st)}
    ${renderModal(st)}
  `;
}

// ===== POINTER DRAG & DROP FOR INITIAL PLACEMENT =====

interface DragSession {
  cardId: string;
  fromSlot: number | null;
  startX: number;
  startY: number;
  active: boolean;
  ghostEl: HTMLDivElement | null;
  hoverSlot: number | null;
}

let drag: DragSession | null = null;

function placeCardInSlot(cardId: string, targetSlot: number): void {
  const existingIdx = ui.placeSlots.indexOf(cardId);
  const occupant = ui.placeSlots[targetSlot];

  if (existingIdx === targetSlot) return;

  if (existingIdx >= 0) {
    // Moving or swapping an already-placed piece keeps total placed count unchanged (<= 2)
    ui.placeSlots[existingIdx] = occupant;
    ui.placeSlots[targetSlot] = cardId;
  } else {
    const placedCount = ui.placeSlots.filter((s) => s !== null).length;
    if (occupant !== null) {
      // Replacing a placed piece swaps the old occupant back to reserve
      ui.placeSlots[targetSlot] = cardId;
    } else if (placedCount < 2) {
      // Room for 2nd starter
      ui.placeSlots[targetSlot] = cardId;
    } else {
      // Already 2 placed and tapped the 3rd empty slot: swap out the farthest placed piece to keep exactly 2
      const fallbackIdx = ui.placeSlots.findIndex((s) => s !== null);
      if (fallbackIdx >= 0) ui.placeSlots[fallbackIdx] = null;
      ui.placeSlots[targetSlot] = cardId;
    }
  }
  ui.inspectedCardId = cardId;
  ui.inspectedReserveSide = null;
  const placedNow = ui.placeSlots.filter((s) => s !== null).length;
  const me = localSide();
  ui.placeSelectedCardId =
    placedNow < 2
      ? (ui.game.picks[me].find((id) => !ui.placeSlots.includes(id)) ?? cardId)
      : cardId;
  sfx.playWoodClack(540, 0.16);
  render();
}

function getDropSlotAtPoint(clientX: number, clientY: number): number | null {
  const els = document.elementsFromPoint(clientX, clientY);
  for (const el of els) {
    const cell = (el as HTMLElement).closest?.('[data-place-cell]') as HTMLElement | null;
    if (cell) {
      const idx = Number(cell.dataset.placeCell);
      if (!Number.isNaN(idx) && idx >= 0 && idx <= 2) return idx;
    }
  }
  return null;
}

function clearDropHighlights(): void {
  rootEl.querySelectorAll('.hl-drop-hover').forEach((el) => el.classList.remove('hl-drop-hover'));
}

rootEl.addEventListener('pointerdown', (e) => {
  if (ui.screen !== 'game' || ui.game.phase !== 'place' || ui.game.placeTurn !== localSide()) return;
  const target = e.target as HTMLElement;

  if (isEp1TutorialActive()) {
    const sub = getTutorialPlacementSubstep();
    if (!sub || !sub.cardId) return;
    const trayItem = target.closest('[data-tray-card]') as HTMLElement | null;
    if (trayItem && trayItem.dataset.trayCard === sub.cardId) {
      drag = {
        cardId: sub.cardId,
        fromSlot: null,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        ghostEl: null,
        hoverSlot: null,
      };
    }
    return;
  }

  const boardPiece = target.closest('[data-drag-slot]') as HTMLElement | null;
  if (boardPiece) {
    drag = {
      cardId: boardPiece.dataset.dragCard!,
      fromSlot: Number(boardPiece.dataset.dragSlot),
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      ghostEl: null,
      hoverSlot: null,
    };
    return;
  }

  const trayItem = target.closest('[data-tray-card]') as HTMLElement | null;
  if (trayItem) {
    drag = {
      cardId: trayItem.dataset.trayCard!,
      fromSlot: null,
      startX: e.clientX,
      startY: e.clientY,
      active: false,
      ghostEl: null,
      hoverSlot: null,
    };
  }
});

window.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.startX;
  const dy = e.clientY - drag.startY;
  if (!drag.active && Math.hypot(dx, dy) > 7) {
    drag.active = true;
    const c = getCard(drag.cardId);
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.innerHTML = renderPieceHtml(drag.cardId, localSide(), { hp: c.hp, maxhp: c.hp });
    document.body.appendChild(ghost);
    drag.ghostEl = ghost;
  }
  if (drag.active && drag.ghostEl) {
    drag.ghostEl.style.left = `${e.clientX}px`;
    drag.ghostEl.style.top = `${e.clientY}px`;
    clearDropHighlights();
    const slot = getDropSlotAtPoint(e.clientX, e.clientY);
    drag.hoverSlot = slot;
    if (slot !== null) {
      const cell = rootEl.querySelector(`[data-place-cell="${slot}"]`);
      cell?.classList.add('hl-drop-hover');
    }
  }
});

window.addEventListener('pointerup', (e) => {
  if (!drag) return;
  const session = drag;
  drag = null;

  clearDropHighlights();
  if (session.ghostEl) {
    session.ghostEl.remove();
  }

  if (session.active) {
    const slot = getDropSlotAtPoint(e.clientX, e.clientY);
    if (isEp1TutorialActive()) {
      const sub = getTutorialPlacementSubstep();
      if (sub && sub.cardId === session.cardId && slot === sub.slot) {
        placeCardInSlot(session.cardId, slot);
        const nextSub = getTutorialPlacementSubstep();
        if (nextSub?.cardId) {
          ui.placeSelectedCardId = nextSub.cardId;
          ui.inspectedCardId = nextSub.cardId;
          render();
        }
      }
      return;
    }
    if (slot !== null) {
      placeCardInSlot(session.cardId, slot);
    } else if (session.fromSlot !== null) {
      ui.placeSlots[session.fromSlot] = null;
      ui.placeSelectedCardId = session.cardId;
      render();
    }
  }
});

// ===== CLICK INTERACTIONS =====

rootEl.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;

  if (target.closest('[data-action="close-modal"]')) {
    if (target.dataset.action === 'close-modal' || target.closest('button[data-action="close-modal"]')) {
      ui.modal = null;
      ui.animEvents = [];
      render();
      return;
    }
  }

  const actionEl = target.closest('[data-action]') as HTMLElement | null;
  if (actionEl) {
    const act = actionEl.dataset.action!;
    if (act === 'go-title') {
      sfx.playWoodClack(460, 0.14);
      navigateTo('title');
      return;
    }
    if (act === 'flip-showcase') {
      const slot = Number(actionEl.dataset.slot);
      if (!Number.isNaN(slot) && slot >= 0 && slot <= 2) {
        flipTitleShowcaseSlot(slot);
      }
      return;
    }
    if (act === 'open-story') {
      if (!STORY_ENABLED) return;
      sfx.playWoodClack(520, 0.16);
      navigateTo('story-select');
      return;
    }
    if (act === 'open-arcade') {
      sfx.playWoodClack(520, 0.16);
      openArcadeLobby(false);
      return;
    }
    if (act === 'arcade-start-match') {
      sfx.playWoodClack(460, 0.2);
      startArcadeStageMatch();
      return;
    }
    if (act === 'arcade-next-stage') {
      sfx.playWoodClack(520, 0.16);
      openArcadeLobby(false);
      return;
    }
    if (act === 'arcade-open-result') {
      sfx.playWoodClack(520, 0.16);
      finishArcadeToResult(false);
      return;
    }
    if (act === 'arcade-retire') {
      sfx.playWoodClack(480, 0.16);
      finishArcadeToResult(true);
      return;
    }
    if (act === 'arcade-restart') {
      sfx.playWoodClack(520, 0.18);
      openArcadeLobby(true);
      return;
    }
    if (act === 'arcade-save-image') {
      void triggerArcadeImageSave(false);
      return;
    }
    if (act === 'set-story-arc') {
      const val = actionEl.dataset.value;
      if (val === 'exp01' || val === 'exp02' || val === 'exp03') {
        ui.storyArcTab = val;
        sfx.playWoodClack(540, 0.12);
        render();
      }
      return;
    }
    if (act === 'select-story-episode') {
      const epId = Number(actionEl.dataset.epId);
      if (!Number.isNaN(epId) && isEpisodeUnlocked(epId, ui.storyClearedEpisodes)) {
        sfx.playWoodClack(520, 0.16);
        startStoryEpisode(epId, 'intro', 0);
      }
      return;
    }
    if (act === 'story-adv-prev') {
      stepBackStoryAdv();
      return;
    }
    if (act === 'story-adv-skip') {
      skipStoryAdv();
      return;
    }
    if (act === 'story-adv-next') {
      advanceStoryAdv();
      return;
    }
    if (act === 'story-to-epilogue') {
      const ep = getActiveStoryEpisode();
      if (ep) {
        sfx.playWoodClack(520, 0.16);
        markEpisodeCleared(ep.id);
        startStoryEpisode(ep.id, 'epilogue', 0);
      }
      return;
    }
    if (act === 'story-retry-battle') {
      const ep = getActiveStoryEpisode();
      if (ep) {
        sfx.playWoodClack(460, 0.18);
        startStoryBattle(ep.id);
      }
      return;
    }
    if (act === 'story-replay-intro') {
      const ep = getActiveStoryEpisode();
      if (ep) {
        sfx.playWoodClack(460, 0.16);
        startStoryEpisode(ep.id, 'intro', 0);
      }
      return;
    }
    if (act === 'open-match-select') {
      sfx.playWoodClack(520, 0.16);
      if (STORY_ENABLED && !ui.storyFirstClear && !ui.battleSoftGuardSeen) {
        ui.modal = 'story-soft-guard';
        render();
        return;
      }
      navigateTo('match-select');
      return;
    }
    if (act === 'soft-guard-battle') {
      ui.battleSoftGuardSeen = true;
      persistSettings();
      navigateTo('match-select');
      return;
    }
    if (act === 'soft-guard-story') {
      ui.battleSoftGuardSeen = true;
      persistSettings();
      navigateTo('story-select');
      return;
    }
    if (act === 'open-dex') {
      sfx.playWoodClack(520, 0.16);
      navigateTo('dex');
      return;
    }
    if (act === 'open-settings-screen') {
      sfx.playWoodClack(520, 0.16);
      ui.settingsTab = 'general';
      navigateTo('settings');
      return;
    }
    if (act === 'toggle-expansion') {
      const expId = actionEl.dataset.expId;
      if (expId) toggleExpansionId(expId);
      return;
    }
    if (act === 'set-draft-first-pref') {
      const v = actionEl.dataset.value;
      if (v === 'random' || v === 'host' || v === 'guest') {
        ui.draftFirstPref = v;
        persistSettings();
        sfx.playWoodClack(560, 0.14);
        onHostOnlineConfigChanged();
        render();
      }
      return;
    }
    if (act === 'set-online-match-format') {
      const v = actionEl.dataset.value === 'bo3' ? 'bo3' : 'bo1';
      ui.onlineMatchFormat = v;
      persistSettings();
      sfx.playWoodClack(560, 0.14);
      onHostOnlineConfigChanged();
      render();
      return;
    }
    if (act === 'online-guest-agree') {
      if (
        ui.online.active &&
        ui.online.role === 'guest' &&
        ui.online.connected &&
        !ui.online.versionMismatchError &&
        ui.online.syncedConfig
      ) {
        ui.online.guestAgreed = true;
        ui.online.configChangedNotice = false;
        peerClient?.send({
          type: 'GUEST_READY',
          ready: true,
          configRevision: ui.online.configRevision,
        });
        sfx.playWoodClack(620, 0.15);
        render();
      }
      return;
    }
    if (act === 'open-online-host') {
      sfx.playWoodClack(520, 0.18);
      void openOnlineHostLobby();
      return;
    }
    if (act === 'open-online-guest') {
      sfx.playWoodClack(520, 0.18);
      openOnlineGuestLobby();
      return;
    }
    if (act === 'online-copy-code') {
      const code = ui.online.roomCode;
      if (code) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {
            // Fallback silently if clipboard permission denied
          });
        }
        ui.online.copiedToast = true;
        sfx.playWoodClack(620, 0.12);
        if (copyToastTimer !== null) window.clearTimeout(copyToastTimer);
        copyToastTimer = window.setTimeout(() => {
          copyToastTimer = null;
          ui.online.copiedToast = false;
          render();
        }, 1600);
        render();
      }
      return;
    }
    if (act === 'online-host-start') {
      sfx.playWoodClack(460, 0.2);
      hostStartOnlineMatch();
      return;
    }
    if (act === 'online-guest-connect') {
      const inputEl = document.getElementById('online-code-input') as HTMLInputElement | null;
      const raw = inputEl ? inputEl.value : ui.online.joinInput;
      sfx.playWoodClack(520, 0.18);
      void connectGuestToRoom(raw);
      return;
    }
    if (act === 'online-guest-reconnect') {
      sfx.playWoodClack(520, 0.18);
      void connectGuestToRoom(ui.online.roomCode, ui.online.matchId);
      return;
    }
    if (act === 'online-leave') {
      sfx.playWoodClack(460, 0.16);
      cleanupOnlineSession(true);
      navigateTo('match-select');
      return;
    }
    if (act === 'online-retry') {
      sfx.playWoodClack(520, 0.16);
      if (ui.online.role === 'host') {
        void openOnlineHostLobby();
      } else {
        openOnlineGuestLobby();
      }
      return;
    }
    if (act === 'online-back-cpu') {
      sfx.playWoodClack(480, 0.16);
      cleanupOnlineSession(true);
      navigateTo('match-select');
      return;
    }
    if (act === 'online-next-game') {
      if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
      if (ui.online.role === 'host') {
        sfx.playWoodClack(460, 0.2);
        hostStartNextSeriesGame();
      }
      return;
    }
    if (act === 'online-next-game-ready') {
      if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
      if (ui.online.role === 'guest' && ui.online.series) {
        ui.online.nextGameWaiting = true;
        peerClient?.send({
          type: 'NEXT_GAME_READY',
          matchId: ui.online.matchId ?? '',
          gameNumber: ui.online.series.gameNumber,
        });
        sfx.playWoodClack(580, 0.14);
        render();
      }
      return;
    }
    if (act === 'online-rematch') {
      if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
      if (ui.online.role === 'host') {
        hostStartOnlineMatch({ isRematch: true });
      } else {
        ui.online.rematchWaiting = true;
        peerClient?.send({
          type: 'REMATCH_REQUEST',
          matchId: ui.online.matchId ?? '',
        });
        sfx.playWoodClack(560, 0.14);
        render();
      }
      return;
    }
    if (act === 'open-tutorial-dojo') {
      sfx.playWoodClack(520, 0.16);
      navigateTo('tutorial-dojo');
      return;
    }
    if (act === 'start-tutorial-lesson') {
      const lid = actionEl.dataset.lessonId;
      if (lid) {
        sfx.playWoodClack(540, 0.18);
        startTutorialLesson(lid);
      }
      return;
    }
    if (act === 'skip-tutorial-lesson') {
      sfx.playWoodClack(480, 0.14);
      skipTutorialLesson();
      return;
    }
    if (act === 'reset-tutorial-lesson') {
      if (ui.activeTutorialLessonId) {
        sfx.playWoodClack(460, 0.14);
        startTutorialLesson(ui.activeTutorialLessonId);
      }
      return;
    }
    if (act === 'toggle-tutorial-hint') {
      ui.tutorialLessonHintShown = !ui.tutorialLessonHintShown;
      sfx.playWoodClack(580, 0.12);
      render();
      return;
    }
    if (act === 'open-challenge-select') {
      sfx.playWoodClack(520, 0.16);
      navigateTo('challenge-select');
      return;
    }
    if (act === 'set-challenge-pack') {
      const v = actionEl.dataset.value;
      if (v && getChallengePack(v)) {
        ui.challengePackTab = v;
        ui.challengeMixFilter = 'all';
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-challenge-diff') {
      const v = actionEl.dataset.value;
      if (
        v === 'all' ||
        v === 'novice' ||
        v === 'beginner' ||
        v === 'intermediate' ||
        v === 'advanced' ||
        v === 'master'
      ) {
        ui.challengeDiffFilter = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-challenge-mix') {
      const v = actionEl.dataset.value;
      if (v === 'all' || v === 'pure' || v === 'mixed') {
        ui.challengeMixFilter = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-challenge-status') {
      const v = actionEl.dataset.value;
      if (v === 'all' || v === 'uncleared' || v === 'cleared') {
        ui.challengeStatusFilter = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'start-challenge') {
      const pid = actionEl.dataset.puzzleId;
      if (pid) {
        sfx.playWoodClack(520, 0.18);
        startChallengePuzzle(pid);
      }
      return;
    }
    if (act === 'challenge-undo') {
      undoChallengeMove();
      return;
    }
    if (act === 'challenge-reset') {
      resetChallengePuzzle();
      return;
    }
    if (act === 'challenge-hint') {
      revealChallengeHint();
      return;
    }
    if (act === 'set-dex-sort') {
      const v = actionEl.dataset.value as DexSortKey | undefined;
      if (
        v === 'name' ||
        v === 'expansion' ||
        v === 'category' ||
        v === 'hp' ||
        v === 'move' ||
        v === 'text'
      ) {
        if (ui.dexSortKey === v) {
          ui.dexSortDir = ui.dexSortDir === 'asc' ? 'desc' : 'asc';
        } else {
          ui.dexSortKey = v;
          ui.dexSortDir = v === 'hp' ? 'desc' : 'asc';
        }
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-dex-move-filter') {
      const v = actionEl.dataset.value;
      if (
        v === 'all' ||
        v === 'orth' ||
        v === 'side' ||
        v === 'diag' ||
        v === 'warp' ||
        v === 'jump' ||
        v === 'none'
      ) {
        ui.dexMoveFilter = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'select-dex-card') {
      const cid = actionEl.dataset.cardId;
      if (cid) {
        ui.dexSelectedCardId = cid;
        ui.hoverCardId = null;
        sfx.playWoodClack(540, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-dex-expansion') {
      const v = actionEl.dataset.value;
      const validIds = getAllExpansions().map((e) => e.id);
      if (v && (v === 'all' || validIds.includes(v))) {
        ui.dexExpansion = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-lottery') {
      const val = actionEl.dataset.value === 'random' ? 'random' : 'competitive';
      ui.lottery = val;
      persistSettings();
      sfx.playWoodClack(560, 0.14);
      onHostOnlineConfigChanged();
      render();
      return;
    }
    if (act === 'set-kills') {
      const val = actionEl.dataset.value === '2' ? 2 : 3;
      ui.killsToWin = val;
      persistSettings();
      sfx.playWoodClack(560, 0.14);
      onHostOnlineConfigChanged();
      render();
      return;
    }
    if (act === 'start-cpu-match') {
      sfx.playWoodClack(440, 0.2);
      startNewGame();
      return;
    }
    if (act === 'set-dex-tab') {
      ui.dexTab = actionEl.dataset.value === 'glossary' ? 'glossary' : 'cards';
      sfx.playWoodClack(560, 0.12);
      render();
      return;
    }
    if (act === 'set-dex-filter') {
      const v = actionEl.dataset.value;
      if (v === 'threat' || v === 'counter' || v === 'standard' || v === 'all') {
        ui.dexFilter = v;
        sfx.playWoodClack(580, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-settings-tab') {
      const v = actionEl.dataset.value;
      if (v === 'general' || v === 'rules' || v === 'credits') {
        ui.settingsTab = v;
        sfx.playWoodClack(560, 0.12);
        render();
      }
      return;
    }
    if (act === 'set-mute') {
      sfx.muted = actionEl.dataset.value === 'off';
      bgm.setMuted(sfx.muted);
      persistSettings();
      if (!sfx.muted) sfx.playWoodClack(560, 0.16);
      render();
      return;
    }
    if (act === 'set-speed') {
      ui.animSpeed = actionEl.dataset.value === 'fast' ? 'fast' : 'normal';
      persistSettings();
      sfx.playWoodClack(560, 0.14);
      render();
      return;
    }
    if (act === 'skip-anim') {
      skipCurrentPlayback();
      return;
    }
    if (act === 'tut-next-line') {
      advanceTutorialDialogue();
      return;
    }
    if (act === 'skip-tutorial') {
      skipEp1Tutorial();
      return;
    }
    if (act === 'dismiss-ep2-erosion-warning') {
      ui.ep2ErosionWarningVisible = false;
      ui.animEvents = [];
      sfx.playWoodClack(500, 0.1);
      render();
      return;
    }
    if (act === 'toggle-speed') {
      ui.animSpeed = ui.animSpeed === 'normal' ? 'fast' : 'normal';
      persistSettings();
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'dismiss-result-overlay') {
      ui.resultOverlayDismissed = true;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'show-result-overlay') {
      ui.resultOverlayDismissed = false;
      ui.resultOverlayReady = true;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'open-roster') {
      ui.modal = 'roster';
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'open-log') {
      ui.modal = 'log';
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'open-settings') {
      ui.modal = 'settings';
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'toggle-mute') {
      sfx.muted = !sfx.muted;
      bgm.setMuted(sfx.muted);
      persistSettings();
      if (!sfx.muted) sfx.playWoodClack(560, 0.16);
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'open-detail') {
      ui.modal = 'detail';
      ui.modalCardId = actionEl.dataset.cardId || null;
      ui.modalUnitUid = actionEl.dataset.uid || null;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'apply-settings') {
      const lot = (document.getElementById('opt-lottery') as HTMLSelectElement | null)?.value as LotteryMode;
      const kills = Number((document.getElementById('opt-kills') as HTMLSelectElement | null)?.value) as 3 | 2;
      startNewGame({
        expansionIds: ui.activeExpansions,
        lottery: lot || 'competitive',
        killsToWin: kills === 2 ? 2 : 3,
      });
      return;
    }
    if (act === 'new-game') {
      startNewGame();
      return;
    }
    if (act === 'focus-draft-card') {
      if (isEp1TutorialActive()) {
        if (isTutorialReadingDialogue()) {
          advanceTutorialDialogue();
          return;
        }
        const step = getTutorialDraftStep(ui.game);
        const cid = actionEl.dataset.cardId!;
        if (ui.game.pickTurn === 'A' && step && step.side === 'A' && step.cardId === cid) {
          if (ui.draftFocusId === cid) {
            dispatch({ type: 'DRAFT_PICK', cardId: cid });
          } else {
            ui.draftFocusId = cid;
            ui.animEvents = [];
            sfx.playWoodClack(560, 0.12);
            render();
          }
        }
        return;
      }
      const cid = actionEl.dataset.cardId!;
      ui.draftFocusId = cid;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'inspect-pick') {
      const cid = actionEl.dataset.cardId!;
      ui.draftFocusId = cid;
      ui.modal = 'detail';
      ui.modalCardId = cid;
      ui.modalUnitUid = null;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'confirm-draft-pick') {
      if (isEp1TutorialActive()) {
        if (isTutorialReadingDialogue()) {
          advanceTutorialDialogue();
          return;
        }
        const step = getTutorialDraftStep(ui.game);
        if (ui.game.phase === 'draft' && ui.game.pickTurn === 'A' && step && step.side === 'A') {
          dispatch({ type: 'DRAFT_PICK', cardId: step.cardId });
        }
        return;
      }
      if (ui.game.phase === 'draft' && ui.game.pickTurn === localSide() && ui.draftFocusId) {
        const cid = ui.draftFocusId;
        dispatch({ type: 'DRAFT_PICK', cardId: cid });
      }
      return;
    }
    if (act === 'auto-fill-place') {
      const me = localSide();
      if (ui.game.phase === 'place' && ui.game.placeTurn === me) {
        const placedCount = ui.placeSlots.filter((s) => s !== null).length;
        if (placedCount >= 2) {
          // Reset and auto-place 2 starters freshly
          ui.placeSlots = [null, null, null];
        }
        const remaining = ui.game.picks[me].filter((id) => !ui.placeSlots.includes(id));
        let curCount = ui.placeSlots.filter((s) => s !== null).length;
        for (let i = 0; i < 3 && curCount < 2; i++) {
          if (!ui.placeSlots[i] && remaining.length) {
            ui.placeSlots[i] = remaining.shift()!;
            curCount++;
          }
        }
        sfx.playWoodClack(500, 0.16);
        ui.animEvents = [];
        render();
      }
      return;
    }
    if (act === 'commit-placement') {
      if (isEp1TutorialActive()) {
        const sub = getTutorialPlacementSubstep();
        if (sub?.stage === 'commit') {
          dispatch({
            type: 'COMMIT_PLACEMENT',
            side: 'A',
            slots: [ui.placeSlots[0], ui.placeSlots[1], ui.placeSlots[2]],
          });
        }
        return;
      }
      const me = localSide();
      const placedCount = ui.placeSlots.filter((s) => s !== null).length;
      if (ui.game.phase === 'place' && ui.game.placeTurn === me && placedCount === 2) {
        dispatch({
          type: 'COMMIT_PLACEMENT',
          side: me,
          slots: [ui.placeSlots[0], ui.placeSlots[1], ui.placeSlots[2]],
        });
      }
      return;
    }
    if (act === 'inspect-reserve') {
      const cid = actionEl.dataset.cardId || actionEl.dataset.hoverCard || null;
      const rawSide = actionEl.dataset.side || actionEl.dataset.reserveSide;
      const rSide: Side = rawSide === 'B' ? 'B' : 'A';
      if (cid) {
        const alreadyInspected = ui.inspectedReserveSide === rSide && ui.inspectedCardId === cid;
        ui.selectedUnitUid = null;
        ui.deployMode = false;
        ui.nekoRushDest = null;
        ui.inspectedUnitUid = null;
        ui.inspectedCardId = cid;
        ui.inspectedReserveSide = rSide;
        ui.hoverCardId = null;
        ui.hoverUnitUid = null;
        ui.hoverOwnerSide = null;
        ui.animEvents = [];
        sfx.playWoodClack(560, 0.1);
        if (alreadyInspected) {
          ui.modal = 'detail';
          ui.modalCardId = cid;
          ui.modalUnitUid = null;
        }
        render();
      }
      return;
    }
    if (act === 'tap-own-reserve' || act === 'toggle-deploy') {
      if (
        (isChallengeMode() && ui.challengeRuntime?.status !== 'playing') ||
        (isTutorialDojoMode() && ui.tutorialLessonCompleted)
      ) {
        return;
      }
      if (isEp1TutorialActive()) {
        if (isTutorialReadingDialogue()) {
          advanceTutorialDialogue();
          return;
        }
        const guide = getTutorialPlayerBattleGuide(ui.game);
        if (!guide || guide.step.kind !== 'DEPLOY') return;
      }
      const me = localSide();
      const cid =
        actionEl.dataset.cardId || actionEl.dataset.hoverCard || ui.game.reserve[me] || null;
      if (cid) {
        clearTransientAnimations();
        ui.animEvents = [];
        ui.destroyedGhosts = [];
        ui.inspectedUnitUid = null;
        ui.inspectedCardId = cid;
        ui.inspectedReserveSide = me;
        ui.hoverCardId = null;
        ui.hoverUnitUid = null;
        ui.hoverOwnerSide = null;
        if (ui.game.phase === 'battle' && ui.game.turnSide === me && ui.game.reserve[me] === cid) {
          ui.selectedUnitUid = null;
          ui.nekoRushDest = null;
          ui.deployMode = !ui.deployMode;
          const hasDests = getDeployDestinations(ui.game, me).length > 0;
          sfx.playWoodClack(hasDests ? (ui.deployMode ? 600 : 480) : 340, 0.14);
        } else {
          ui.deployMode = false;
          sfx.playWoodClack(540, 0.1);
        }
        render();
      }
      return;
    }
    if (act === 'cancel-deploy') {
      ui.deployMode = false;
      ui.animEvents = [];
      sfx.playWoodClack(460, 0.1);
      render();
      return;
    }
    if (act === 'set-submode') {
      ui.actionSubMode = actionEl.dataset.mode === 'active' ? 'active' : 'move';
      ui.nekoRushDest = null;
      ui.animEvents = [];
      render();
      return;
    }
    if (act === 'dock-mode-move') {
      const hl = getSelectedUnitHighlights(ui.game);
      if (hl.canMove) {
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        ui.animEvents = [];
        sfx.playWoodClack(520, 0.1);
        render();
      }
      return;
    }
    if (act === 'dock-mode-active') {
      const hl = getSelectedUnitHighlights(ui.game);
      if (!hl.canActivate) return;
      // Self-cast active (e.g. Ham Charge): fire immediately on tap
      if (hl.selfActive) {
        const battleAct = hl.selfActive;
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(battleAct);
        return;
      }
      // If already in active mode and there is exactly 1 target (excluding ori/neko), tapping again confirms it
      if (
        ui.actionSubMode === 'active' &&
        hl.unit &&
        !isTrapCard(hl.unit.cardId) &&
        !isRushCard(hl.unit.cardId) &&
        hl.directActives.length === 1
      ) {
        const battleAct = hl.directActives[0];
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(battleAct);
        return;
      }
      ui.actionSubMode = 'active';
      ui.nekoRushDest = null;
      ui.animEvents = [];
      sfx.playWoodClack(620, 0.12);
      render();
      return;
    }
    if (act === 'run-direct-active') {
      const idx = Number(actionEl.dataset.idx);
      const hl = getSelectedUnitHighlights(ui.game);
      const battleAct = hl.directActives[idx];
      if (battleAct) {
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(battleAct);
      }
      return;
    }
    if (act === 'pass-turn') {
      if (isEp1TutorialActive()) return;
      const forced = actionEl.dataset.forced === '1';
      ui.selectedUnitUid = null;
      ui.actionSubMode = 'move';
      ui.nekoRushDest = null;
      dispatch({
        type: 'PASS',
        forced,
        label: forced ? '強制パス' : '任意パス',
      });
      return;
    }
  }

  if (ui.screen !== 'game') return;

  // Ep1 fixed tutorial: clicking board/pool/tray while reading dialogue advances to the next line
  if (isEp1TutorialActive() && isTutorialReadingDialogue()) {
    if (
      target.closest('.board-stage') ||
      target.closest('.draft-pool') ||
      target.closest('.place-tray')
    ) {
      advanceTutorialDialogue();
      return;
    }
  }

  // Placement tap-to-select & tap-to-place/swap
  const me = localSide();
  if (ui.game.phase === 'place' && ui.game.placeTurn === me) {
    if (isEp1TutorialActive()) {
      const sub = getTutorialPlacementSubstep();
      if (!sub || !sub.cardId || sub.slot === null) return;
      const trayItem = target.closest('[data-tray-card]') as HTMLElement | null;
      if (trayItem && trayItem.dataset.trayCard === sub.cardId) {
        ui.placeSelectedCardId = sub.cardId;
        ui.inspectedCardId = sub.cardId;
        ui.inspectedUnitUid = null;
        ui.animEvents = [];
        sfx.playWoodClack(540, 0.12);
        render();
        return;
      }
      const placeCell = target.closest('[data-place-cell]') as HTMLElement | null;
      if (placeCell && Number(placeCell.dataset.placeCell) === sub.slot) {
        placeCardInSlot(sub.cardId, sub.slot);
        const nextSub = getTutorialPlacementSubstep();
        if (nextSub?.cardId) {
          ui.placeSelectedCardId = nextSub.cardId;
          ui.inspectedCardId = nextSub.cardId;
          render();
        }
      }
      return;
    }
    const trayItem = target.closest('[data-tray-card]') as HTMLElement | null;
    if (trayItem) {
      const cid = trayItem.dataset.trayCard!;
      ui.placeSelectedCardId = cid;
      ui.inspectedCardId = cid;
      ui.inspectedUnitUid = null;
      ui.animEvents = [];
      render();
      return;
    }
    const placeCell = target.closest('[data-place-cell]') as HTMLElement | null;
    if (placeCell) {
      const slot = Number(placeCell.dataset.placeCell);
      const occupant = ui.placeSlots[slot];
      if (ui.placeSelectedCardId && ui.placeSelectedCardId !== occupant) {
        placeCardInSlot(ui.placeSelectedCardId, slot);
      } else if (occupant) {
        // Clicking an already-selected placed piece returns it to reserve tray
        if (ui.placeSelectedCardId === occupant) {
          ui.placeSlots[slot] = null;
          sfx.playWoodClack(460, 0.12);
        }
        ui.placeSelectedCardId = occupant;
        ui.inspectedCardId = occupant;
        ui.inspectedUnitUid = null;
        ui.inspectedReserveSide = null;
        ui.animEvents = [];
        render();
      }
      return;
    }
  }

  // Ignore non-action clicks inside the on-piece action dock so they don't fall through to cells behind
  if (target.closest('.piece-action-dock')) {
    return;
  }

  // Block board input when Challenge puzzle is finished or Tutorial Dojo lesson is complete
  if (
    (isChallengeMode() && ui.challengeRuntime?.status !== 'playing') ||
    (isTutorialDojoMode() && ui.tutorialLessonCompleted)
  ) {
    return;
  }

  // Battle cell deploy / move / active execution
  if (ui.game.phase === 'battle' && ui.game.turnSide === me) {
    const deployCell = target.closest('[data-cell-deploy]') as HTMLElement | null;
    if (deployCell && ui.game.reserve[me]) {
      const [dx, dy] = deployCell.dataset.cellDeploy!.split(',').map(Number);
      if (isEp1TutorialActive()) {
        const guide = getTutorialPlayerBattleGuide(ui.game);
        if (
          !guide ||
          guide.step.kind !== 'DEPLOY' ||
          guide.step.targetX !== dx ||
          guide.step.targetY !== dy
        ) {
          return;
        }
      }
      const cid = ui.game.reserve[me]!;
      const card = getCard(cid);
      ui.deployMode = false;
      ui.selectedUnitUid = null;
      ui.nekoRushDest = null;
      ui.inspectedReserveSide = null;
      dispatch({
        type: 'DEPLOY',
        cardId: cid,
        x: dx,
        y: dy,
        label: `控え出撃: 「${card.name}」→ (${dx + 1},${dy + 1})`,
      });
      return;
    }
    const moveCell = target.closest('[data-cell-move]') as HTMLElement | null;
    if (moveCell) {
      const hl = getSelectedUnitHighlights(ui.game);
      const act = hl.moveCells.get(moveCell.dataset.cellMove!);
      if (act) {
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(act);
        return;
      }
    }
    const activeCell = target.closest('[data-cell-active]') as HTMLElement | null;
    if (activeCell) {
      const hl = getSelectedUnitHighlights(ui.game);
      const act = hl.activeCells.get(activeCell.dataset.cellActive!);
      if (act) {
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(act);
        return;
      }
    }
    const nekoDestCell = target.closest('[data-cell-neko-dest]') as HTMLElement | null;
    if (nekoDestCell) {
      const [nx, ny] = nekoDestCell.dataset.cellNekoDest!.split(',').map(Number);
      ui.nekoRushDest = { x: nx, y: ny };
      ui.animEvents = [];
      sfx.playWoodClack(580, 0.12);
      render();
      return;
    }
    const nekoEnemyCell = target.closest('[data-cell-neko-enemy]') as HTMLElement | null;
    if (nekoEnemyCell) {
      const hl = getSelectedUnitHighlights(ui.game);
      const act = hl.nekoDirectEnemyCells.get(nekoEnemyCell.dataset.cellNekoEnemy!);
      if (act) {
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(act);
        return;
      }
    }
    const healCell = target.closest('[data-cell-heal]') as HTMLElement | null;
    if (healCell) {
      const hl = getSelectedUnitHighlights(ui.game);
      const act = hl.healCells.get(healCell.dataset.cellHeal!);
      if (act) {
        ui.selectedUnitUid = null;
        ui.actionSubMode = 'move';
        ui.nekoRushDest = null;
        dispatch(act);
        return;
      }
    }
  }

  // Tapping any unit on the board (own or enemy!)
  const pieceEl = target.closest('[data-uid]') as HTMLElement | null;
  if (pieceEl) {
    const uid = pieceEl.dataset.uid!;
    const unit = ui.game.units.find((u) => u.uid === uid && u.hp > 0);
    if (unit) {
      if (isEp1TutorialActive()) {
        const guide = getTutorialPlayerBattleGuide(ui.game);
        if (!guide || !guide.actorUid || unit.uid !== guide.actorUid) {
          return;
        }
        clearTransientAnimations();
        ui.animEvents = [];
        ui.destroyedGhosts = [];
        ui.inspectedUnitUid = unit.uid;
        ui.inspectedCardId = unit.cardId;
        ui.inspectedReserveSide = null;
        ui.deployMode = false;
        ui.selectedUnitUid = ui.selectedUnitUid === unit.uid ? null : unit.uid;
        ui.nekoRushDest = null;
        ui.actionSubMode = guide.step.kind === 'ACTIVE' ? 'active' : 'move';
        sfx.playWoodClack(560, 0.12);
        render();
        return;
      }
      clearTransientAnimations();
      ui.animEvents = [];
      ui.destroyedGhosts = [];
      ui.inspectedReserveSide = null;
      ui.deployMode = false;
      if (ui.game.phase === 'battle' && ui.game.turnSide === me && unit.side === me) {
        ui.inspectedUnitUid = unit.uid;
        ui.inspectedCardId = unit.cardId;
        if (ui.selectedUnitUid === unit.uid) {
          ui.selectedUnitUid = null;
          ui.nekoRushDest = null;
        } else {
          ui.selectedUnitUid = unit.uid;
          ui.nekoRushDest = null;
          const moves = moveDestinations(ui.game, unit);
          ui.actionSubMode = moves.length === 0 ? 'active' : 'move';
        }
      } else if (unit.side !== me) {
        // Clicking an enemy unit toggles Enemy Threat Range inspection cleanly
        ui.selectedUnitUid = null;
        ui.nekoRushDest = null;
        if (ui.inspectedUnitUid === unit.uid) {
          ui.inspectedUnitUid = null;
          ui.inspectedCardId = null;
        } else {
          ui.inspectedUnitUid = unit.uid;
          ui.inspectedCardId = unit.cardId;
          sfx.playWoodClack(490, 0.11);
        }
      } else {
        ui.inspectedUnitUid = unit.uid;
        ui.inspectedCardId = unit.cardId;
      }
      render();
      return;
    }
  }
});

// Room code input normalization & Dex search filter
rootEl.addEventListener('input', (e) => {
  const el = e.target as HTMLElement;
  if (el && el.id === 'dex-search-input') {
    const input = el as HTMLInputElement;
    const caret = input.selectionStart ?? input.value.length;
    ui.dexSearch = input.value;
    render();
    const nextInput = document.getElementById('dex-search-input') as HTMLInputElement | null;
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(caret, caret);
    }
    return;
  }
  if (el && el.id === 'online-code-input') {
    const input = el as HTMLInputElement;
    const normalized = normalizeRoomCode(input.value);
    if (input.value !== normalized) {
      input.value = normalized;
    }
    ui.online.joinInput = normalized;
    if (ui.online.errorMessage) {
      ui.online.errorMessage = null;
      const errEl = rootEl.querySelector('.online-inline-error');
      errEl?.remove();
    }
  }
});

rootEl.addEventListener('keydown', (e) => {
  const el = e.target as HTMLElement;
  if (el && el.id === 'online-code-input' && e.key === 'Enter') {
    e.preventDefault();
    const input = el as HTMLInputElement;
    void connectGuestToRoom(input.value);
    return;
  }
  if (
    (e.key === 'Enter' || e.key === ' ') &&
    el &&
    el.getAttribute('role') === 'button' &&
    el.dataset.action
  ) {
    e.preventDefault();
    el.click();
  }
});

// PC Hover-to-Inspect: instantaneously updates the permanent right-hand Card Detail Panel
// without re-rendering the board or disturbing active selections/animations!
rootEl.addEventListener('pointerover', (e) => {
  if (ui.modal !== null) return;
  const target = e.target as HTMLElement | null;
  if (!target) return;

  if (ui.screen === 'game') {
    const unitEl = target.closest('[data-hover-uid], .piece-wrap[data-uid]') as HTMLElement | null;
    if (unitEl) {
      const uid = unitEl.dataset.hoverUid || unitEl.dataset.uid || null;
      const unit = uid ? ui.game.units.find((u) => u.uid === uid && u.hp > 0) : undefined;
      if (unit && (ui.hoverUnitUid !== unit.uid || ui.hoverCardId !== unit.cardId)) {
        ui.hoverUnitUid = unit.uid;
        ui.hoverCardId = unit.cardId;
        ui.hoverOwnerSide = unit.side;
        refreshHoverInspectorDOM();
      }
      return;
    }
    const cardEl = target.closest('[data-hover-card], .draft-card[data-card-id], .pick-slot[data-card-id], .reserve-slot[data-card-id]') as HTMLElement | null;
    if (cardEl) {
      const cid = cardEl.dataset.hoverCard || cardEl.dataset.cardId || null;
      const rSide = cardEl.dataset.reserveSide as Side | undefined;
      if (cid && (ui.hoverCardId !== cid || ui.hoverUnitUid !== null)) {
        ui.hoverUnitUid = null;
        ui.hoverCardId = cid;
        ui.hoverOwnerSide = rSide ?? (ui.game.phase === 'draft' ? sidePickedOwner(ui.game, cid) : null);
        refreshHoverInspectorDOM();
      }
      return;
    }
    // Moving off hoverable elements onto empty workspace clears hover preview back to selected unit
    if ((ui.hoverCardId || ui.hoverUnitUid) && !target.closest('.pc-right-inspector')) {
      ui.hoverCardId = null;
      ui.hoverUnitUid = null;
      ui.hoverOwnerSide = null;
      refreshHoverInspectorDOM();
    }
  } else if (ui.screen === 'dex' && ui.dexTab === 'cards') {
    const rowEl = target.closest('.dex-table-row[data-card-id]') as HTMLElement | null;
    if (rowEl) {
      const cid = rowEl.dataset.cardId || null;
      if (cid && ui.hoverCardId !== cid) {
        ui.hoverCardId = cid;
        refreshHoverInspectorDOM();
      }
    } else if (ui.hoverCardId && !target.closest('.dex-preview-col')) {
      ui.hoverCardId = null;
      refreshHoverInspectorDOM();
    }
  }
});

rootEl.addEventListener('pointerleave', () => {
  if (ui.hoverCardId || ui.hoverUnitUid) {
    ui.hoverCardId = null;
    ui.hoverUnitUid = null;
    ui.hoverOwnerSide = null;
    refreshHoverInspectorDOM();
  }
});

// Keyboard advance for PC users in story dialogue screen & Ep1 tutorial dialogue, plus Escape to cancel deploy
window.addEventListener('keydown', (e) => {
  if (ui.modal !== null) return;
  if (e.key === 'Escape' && ui.screen === 'game' && ui.deployMode) {
    e.preventDefault();
    ui.deployMode = false;
    sfx.playWoodClack(460, 0.1);
    render();
    return;
  }
  if (e.key === 'Enter' || e.key === ' ') {
    if (ui.screen === 'story-adv') {
      e.preventDefault();
      advanceStoryAdv();
    } else if (isEp1TutorialActive() && isTutorialReadingDialogue()) {
      e.preventDefault();
      advanceTutorialDialogue();
    }
  }
});

// Expose a clean debug hook on window for automated E2E & screenshot harnesses (non-intrusive)
(window as unknown as { __TURN_TA__?: unknown }).__TURN_TA__ = {
  getScreen: () => ui.screen,
  getShowcase: () => [...ui.titleShowcase],
  getBgmState: () => bgm.getDebugState(),
  getSettings: () => ({
    muted: sfx.muted,
    animSpeed: ui.animSpeed,
    activeExpansions: [...ui.activeExpansions],
    draftFirstPref: ui.draftFirstPref,
    onlineMatchFormat: ui.onlineMatchFormat,
    lottery: ui.lottery,
    killsToWin: ui.killsToWin,
    storyFirstClear: ui.storyFirstClear,
    storyClearedEpisodes: [...ui.storyClearedEpisodes],
    battleSoftGuardSeen: ui.battleSoftGuardSeen,
    arcadeBest: { ...ui.arcadeBest },
    tutorialDojoCleared: [...ui.tutorialDojoCleared],
    challengeCleared: [...ui.challengeCleared],
  }),
  getChallengeState: () => ({
    cleared: [...ui.challengeCleared],
    packTab: ui.challengePackTab,
    runtime: ui.challengeRuntime
      ? {
          puzzleId: ui.challengeRuntime.puzzle.id,
          status: ui.challengeRuntime.status,
          playerMovesUsed: ui.challengeRuntime.playerMovesUsed,
          maxPlayerMoves: ui.challengeRuntime.puzzle.maxPlayerMoves,
          hintsRevealed: ui.challengeRuntime.hintsRevealed,
          hintActionLabel: ui.challengeRuntime.hintActionLabel,
        }
      : null,
  }),
  startChallengeForTest: (puzzleId: string) => {
    startChallengePuzzle(puzzleId);
  },
  getTutorialDojoState: () => ({
    cleared: [...ui.tutorialDojoCleared],
    activeLessonId: ui.activeTutorialLessonId,
    completed: ui.tutorialLessonCompleted,
  }),
  startTutorialLessonForTest: (lessonId: string) => {
    startTutorialLesson(lessonId);
  },
  getArcadeState: () => ({
    best: { ...ui.arcadeBest },
    run: ui.arcadeRun,
    activeMatchStage: ui.arcadeActiveMatchStage,
    shareStatus: ui.arcadeShareStatus,
  }),
  openArcadeForTest: (forceNew = true, seed?: number) => {
    openArcadeLobby(forceNew, seed);
  },
  startArcadeMatchForTest: () => {
    startArcadeStageMatch();
  },
  finishArcadeToResultForTest: (retire = false) => {
    finishArcadeToResult(retire);
  },
  generateArcadeImageForTest: async () => {
    if (!ui.arcadeRun) return null;
    return generateArcadeRecordPng(ui.arcadeRun, ui.arcadeBest);
  },
  getOnlineState: () => ({
    active: ui.online.active,
    role: ui.online.role,
    localSide: ui.online.localSide,
    lobbyView: ui.online.lobbyView,
    roomCode: ui.online.roomCode,
    connected: ui.online.connected,
    peerDisconnected: ui.online.peerDisconnected,
    opponentLeft: ui.online.opponentLeft,
    matchId: ui.online.matchId,
    actionSeq: ui.online.actionSeq,
    configRevision: ui.online.configRevision,
    guestAgreed: ui.online.guestAgreed,
    versionMismatchError: ui.online.versionMismatchError,
    series: cloneOnlineSeries(ui.online.series),
    syncedConfig: ui.online.syncedConfig,
    errorMessage: ui.online.errorMessage,
  }),
  forceDropPeerForTest: () => {
    if (peerClient) {
      peerClient.destroy();
      peerClient = null;
      ui.online.connected = false;
      ui.online.peerDisconnected = true;
      ui.online.disconnectMessage = 'テスト切断シミュレーション';
      render();
    }
  },
  getStoryState: () => ({
    activeEpisodeId: ui.activeStoryEpisodeId,
    storyArcTab: ui.storyArcTab,
    advPhase: ui.storyAdvPhase,
    advIndex: ui.storyAdvIndex,
    clearedEpisodes: [...ui.storyClearedEpisodes],
    storyFirstClear: ui.storyFirstClear,
    battleSoftGuardSeen: ui.battleSoftGuardSeen,
    ep2ErosionWarningShown: ui.ep2ErosionWarningShown,
    ep2ErosionWarningVisible: ui.ep2ErosionWarningVisible,
  }),
  setStoryArc: (arc: StoryArcId) => {
    if (arc === 'exp01' || arc === 'exp02' || arc === 'exp03') {
      ui.storyArcTab = arc;
      render();
    }
  },
  getTutorialState: () => ({
    active: isEp1TutorialActive(),
    reading: isTutorialReadingDialogue(),
    lineIndex: ui.tutorialLineIndex,
    lineCount: ui.tutorialLines.length,
    currentLine: getCurrentTutorialLine(),
    actionHint: ui.tutorialActionHint,
  }),
  openStoryEpisode: (epId: number, phase: 'intro' | 'epilogue' = 'intro', index = 0) => {
    startStoryEpisode(epId, phase, index);
  },
  startStoryBattle: (epId: number) => {
    startStoryBattle(epId);
  },
  setStoryProgressForTest: (cleared: number[], softGuardSeen?: boolean) => {
    ui.storyClearedEpisodes = [...new Set(cleared)]
      .filter((n) => n >= 1 && n <= STORY_EPISODES.length)
      .sort((a, b) => a - b);
    ui.storyFirstClear = ui.storyClearedEpisodes.includes(1);
    if (typeof softGuardSeen === 'boolean') ui.battleSoftGuardSeen = softGuardSeen;
    persistSettings();
    render();
  },
  navigate: (screen: Screen) => navigateTo(screen),
  getState: () => ui.game,
  setStateForVisualCheck: (
    next: GameState,
    opts?: { prevUnits?: UnitState[]; showResultOverlay?: boolean; storyEpisodeId?: number | null },
  ) => {
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    ui.screen = 'game';
    if (opts && 'storyEpisodeId' in opts) {
      ui.activeStoryEpisodeId = opts.storyEpisodeId ?? null;
      ui.ep2ErosionWarningShown = false;
      ui.ep2ErosionWarningVisible = false;
    }
    ui.game = {
      ...next,
      reserve: next.reserve ? { ...next.reserve } : { A: null, B: null },
    };
    syncEp2ErosionWarning(ui.game);
    ui.selectedUnitUid = null;
    ui.deployMode = false;
    ui.actionSubMode = 'move';
    ui.nekoRushDest = null;
    ui.destroyedGhosts = [];
    ui.inspectedUnitUid = aliveUnits(next, 'A')[0]?.uid ?? aliveUnits(next)[0]?.uid ?? null;
    ui.inspectedCardId = ui.inspectedUnitUid
      ? next.units.find((u) => u.uid === ui.inspectedUnitUid)?.cardId ?? null
      : next.initialPool[0] ?? null;
    ui.inspectedReserveSide = null;
    ui.animEvents = next.lastEvents;
    ui.resultOverlayDismissed = false;
    ui.resultOverlayReady = opts?.showResultOverlay ?? (next.phase === 'end' && !!next.winner);
    render();
    if (next.lastEvents.length > 0) {
      runActionPresentation(next.lastEvents, opts?.prevUnits ?? next.units);
    }
  },
  dispatchForTest: (action: Parameters<typeof reduceGame>[1]) => {
    dispatch(action);
  },
  startNewGame,
};

// v1.0: Launch on Title Screen
render();
