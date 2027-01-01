export type Side = 'A' | 'B';

export type MoveType = 'orth' | 'side' | 'diag' | 'warp' | 'jump' | 'none';

/**
 * Piece silhouette is defined per expansion (design-spec-c.md Section 9).
 * Shape identifies the card's expansion origin, never gameplay stats.
 * All shapes share the same HP & name anchor layout.
 */
export type PieceShape = 'shogi' | 'kifuda' | 'koban' | 'kikko' | 'fan';

export type ExpansionPreset = 'exp01' | 'exp02' | 'mixed';

export type DraftFirstPref = 'random' | 'host' | 'guest';

export type OnlineMatchFormat = 'bo1' | 'bo3';

export interface ExpansionSlotMeta {
  id: string;
  order: number;
  badge: string;
  shortName: string;
  title: string;
  subtitle: string;
  implemented: boolean;
  cardCount: number;
  pieceShape?: PieceShape;
}

export type LotteryMode = 'competitive' | 'random';

export type GameMode = 'cpu' | 'hotseat' | 'online';

export type CpuDifficulty = 'story1' | 'story2' | 'story3' | 'story4' | 'normal';

export type ArcadePersonaId =
  | 'melee'
  | 'special'
  | 'formation'
  | 'control'
  | 'counter'
  | 'threat';

export type ArcadeStrengthTier = 1 | 2 | 3 | 4 | 5;

export interface ArcadeCpuProfile {
  tier: ArcadeStrengthTier;
  persona: ArcadePersonaId;
}

export interface ArcadeBestRecord {
  bestStreak: number;
  bestStage: number;
  bestDate: string | null;
  totalRuns: number;
}

export type Phase = 'draft' | 'place' | 'battle' | 'end';

export interface ErosionStage {
  /** 1-indexed round number when this stage starts (fires at end of this round = 2 * startRound turns) */
  startRound: number;
  /** Depth from both back edges (`y < depth || y >= boardH - depth`), or `'all'` for every cell */
  scope: number | 'all';
  /** Erosion damage dealt at end of each round */
  damage: 1 | 2;
}

export interface MatchFormatConfig {
  id: string;
  boardW: number;
  boardH: number;
  poolSize: number;
  picksPerSide: number;
  initialPlaced: number;
  reserveCount: number;
  killsToWin: number;
  /** Competitive lottery: max threat cards allowed in pool */
  maxThreatsInPool: number;
  /** Competitive lottery: counter guarantee swap budget indexed by threat count in pool */
  counterBudgetByThreats: readonly number[];
  /** Competitive lottery: target counters per threat (up to budget) */
  countersPerThreat: number;
  /** Erosion stages in ascending order of startRound */
  erosionSchedule: readonly ErosionStage[];
  /** Turn limit safeguard before draw */
  maxTurnCount: number;
  /**
   * Optional per-expansion version tags for simulator historical-version runs
   * (e.g. { exp02: 'v0.2', exp03: 'v0.1' }). Omitted in standard production play (uses current rules).
   */
  expansionVersions?: Readonly<Record<string, string>>;
}

export interface Coord {
  x: number;
  y: number;
}

export interface CardDef {
  id: string;
  expansionId: string;
  name: string;
  hp: number;
  move: MoveType;
  threat?: boolean;
  counters?: string[];
  role?: string;
  text: string;
  artPath: string;
  keywords?: string[];
}

export interface ExpansionDef {
  id: string;
  name: string;
  pieceShape: PieceShape;
  cards: CardDef[];
}

export interface UnitState {
  uid: string;
  cardId: string;
  side: Side;
  x: number;
  y: number;
  hp: number;
  maxhp: number;
  charged: boolean;
  sealed: number;
  buffSealed?: number;
  moveLock: number;
  centerCount: number;
  isCurry?: boolean;
  /** Next active attack damage bonus granted by Sweet Lassi (+1 or +2) */
  nextAtkBonus?: number;
}

export interface TrapState {
  id: string;
  x: number;
  y: number;
  side: Side;
  kind?: 'ori' | 'corridor';
}

export type WinDetail =
  | 'annihilation'
  | 'kills'
  | 'sasaki'
  | 'erosion'
  | 'trap'
  | 'turn_limit'
  | 'draw';

export interface ComboLinkState {
  /** Unit UID that placed the 『連繋マーク』 */
  initiatorUid: string;
  /** Card ID of the initiator unit */
  initiatorCardId: string;
  /** Marked enemy unit UID (v0.3: max 1 per side; persists until consumed, overwritten, or cleared) */
  targetUids: string[];
  /** Turn count when the mark was placed */
  turnCount: number;
}

export type ActiveEffectKind =
  | 'attack'
  | 'charge'
  | 'heal'
  | 'trap'
  | 'swap'
  | 'rush'
  | 'seal'
  | 'pull'
  | 'push'
  | 'aoe'
  | 'transform';

export type GameEvent =
  | { type: 'draft_pick'; side: Side; cardId: string; isThreat: boolean }
  | {
      type: 'place_commit';
      side: Side;
      placements: Array<{ cardId: string; x: number; y: number }>;
      reserveCardId: string | null;
      reserveCardIds?: string[];
    }
  | {
      type: 'deploy';
      uid: string;
      side: Side;
      cardId: string;
      cardName: string;
      x: number;
      y: number;
      isThreat?: boolean;
    }
  | {
      type: 'active_use';
      uid: string;
      side: Side;
      cardId: string;
      cardName: string;
      effectName: string;
      targetUid?: string;
      fromX: number;
      fromY: number;
      toX?: number;
      toY?: number;
      isThreat?: boolean;
      kind?: ActiveEffectKind;
      chougou?: boolean;
      combo?: boolean;
      comboCount?: number;
    }
  | {
      type: 'combo_trigger';
      uid: string;
      side: Side;
      cardId: string;
      cardName: string;
      targetUid: string;
      targetX: number;
      targetY: number;
      comboCount: number;
      bonusText: string;
    }
  | {
      type: 'combo_reset';
      uid: string;
      side: Side;
      clearedSide: Side;
      hadHistory: boolean;
    }
  | {
      type: 'curry_transform';
      uid: string;
      side: Side;
      hp: number;
      fullHeal: boolean;
    }
  | {
      type: 'passive_trigger';
      uid: string;
      side: Side;
      cardId: string;
      cardName: string;
      effectName: string;
    }
  | { type: 'move'; uid: string; cardId: string; fromX: number; fromY: number; toX: number; toY: number; moveType?: MoveType }
  | { type: 'damage'; uid: string; cardId: string; amount: number; source: string; destroyed: boolean; x: number; y: number }
  | { type: 'heal'; uid: string; cardId: string; amount: number; x: number; y: number }
  | { type: 'push'; uid: string; cardId: string; fromX: number; fromY: number; toX: number; toY: number; kind?: 'push' | 'pull' }
  | { type: 'swap'; uidA: string; uidB: string; ax: number; ay: number; bx: number; by: number }
  | { type: 'trap_set'; x: number; y: number; side: Side; kind?: 'ori' | 'corridor' }
  | { type: 'trap_trigger'; uid: string; cardId: string; x: number; y: number; kind?: 'ori' | 'corridor' }
  | { type: 'status'; uid: string; status: 'charged' | 'sealed' | 'buffSealed' | 'moveLock' | 'atkBuff' }
  | { type: 'kekkai_block'; uid: string; cardId: string }
  | { type: 'sasaki_count'; uid: string; count: number }
  | { type: 'round_start'; round: number }
  | { type: 'erosion_tick'; round: number; level: 1 | 2; damagedUids: string[] }
  | { type: 'erosion_expand'; round: number; level: 1 | 2 }
  | { type: 'pass'; side: Side; forced: boolean }
  | { type: 'win'; winner: Side | 'draw'; reason: 'annihilation' | 'kills' | 'sasaki' | 'draw'; detail?: WinDetail };

export interface GameState {
  phase: Phase;
  mode: GameMode;
  lottery: LotteryMode;
  killsToWin: number;
  /** Parameterized match format (defaults to standard 3x5 / 9-pool / 3-pick / 1-reserve) */
  format?: MatchFormatConfig;
  expansionIds: string[];
  /** All pool cards in their fixed draft grid positions */
  initialPool: string[];
  /** Remaining unpicked card IDs */
  pool: string[];
  picks: Record<Side, string[]>;
  draftFirst: Side;
  pickTurn: Side;
  battleFirst: Side;
  /** Whose turn it is to commit placement during 'place' phase */
  placeTurn: Side | null;
  /** Open reserve card ID (first reserve slot mirror; null once all reserves deployed) */
  reserve: Record<Side, string | null>;
  /** All currently undeployed open reserve card IDs (supports 1+ reserve formats) */
  reserves?: Record<Side, string[]>;
  units: UnitState[];
  traps: TrapState[];
  turnSide: Side | null;
  round: number;
  turnCount: number;
  passes: Record<Side, number>;
  kills: Record<Side, number>;
  winner: Side | 'draw' | null;
  winReason: 'annihilation' | 'kills' | 'sasaki' | 'draw' | null;
  winDetail?: WinDetail | null;
  log: string[];
  lastEvents: GameEvent[];
  rngState: number;
  nextUid: number;
  /** Complete-information combo state: enemy targets hit/pushed on each side's previous own turn */
  comboState: Record<Side, ComboLinkState | null>;
  /** True while this side's 『連繋』 is blocked for the current turn (e.g. Crow & Pigeon passive) */
  comboBlockedActive: Record<Side, boolean>;
  /** True when this side's 『連繋』 will be blocked on its immediately next turn */
  comboBlockedNext: Record<Side, boolean>;
  /** Current combo hit counter per side (1 after opener, 2+ on combo triggers, 0 when broken) */
  comboChain: Record<Side, number>;
  stats: {
    karaageHits: number;
    nekoHits: number;
    chougouCount: number;
    curryTransformCount: number;
    comboCount: number;
    comboResetCount: number;
    comboCrowBlocks: number;
    comboCounterHits: number;
  };
}

export type BattleAction =
  | {
      type: 'MOVE';
      uid: string;
      x: number;
      y: number;
      label: string;
    }
  | {
      type: 'ACTIVE';
      uid: string;
      targetUid?: string;
      secondaryTargetUid?: string;
      x?: number;
      y?: number;
      label: string;
    }
  | {
      type: 'DEPLOY';
      cardId: string;
      x: number;
      y: number;
      label: string;
    }
  | {
      type: 'PASS';
      forced?: boolean;
      label: string;
    };

export type GameAction =
  | { type: 'DRAFT_PICK'; cardId: string }
  | { type: 'COMMIT_PLACEMENT'; side: Side; slots: Array<string | null> }
  | BattleAction;

export interface NewGameOptions {
  mode?: GameMode;
  lottery?: LotteryMode;
  killsToWin?: number;
  format?: MatchFormatConfig;
  expansionIds?: string[];
  seed?: number;
  /** Story mode: fixed 9-card guided draft pool (does not alter standard lottery rules) */
  fixedPool?: string[];
  /** Story mode: fixed 3-card CPU composition pre-picked before player drafts */
  fixedCpuPicks?: [string, string, string];
  /** Story mode: deterministic battle-first side (other side places first per official rules) */
  battleFirst?: Side;
}
