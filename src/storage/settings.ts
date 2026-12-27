import type { ExpansionPreset, LotteryMode } from '../types.ts';

export interface PersistedSettings {
  muted: boolean;
  animSpeed: 'normal' | 'fast';
  expansionPreset: ExpansionPreset;
  lottery: LotteryMode;
  killsToWin: 3 | 2;
  /** ストーリー第1戦クリア済みフラグ（初回誘導バッジ解除へ連動） */
  storyFirstClear: boolean;
  /** クリア済みストーリー話番号の一覧（1〜4） */
  storyClearedEpisodes: number[];
  /** 初回「対戦」押下時のストーリー誘導ソフトガード表示済みフラグ */
  battleSoftGuardSeen: boolean;
}

const STORAGE_KEY = 'turn_ta_settings_v1';

export const DEFAULT_SETTINGS: PersistedSettings = {
  muted: false,
  animSpeed: 'normal',
  expansionPreset: 'exp01',
  lottery: 'competitive',
  killsToWin: 3,
  storyFirstClear: false,
  storyClearedEpisodes: [],
  battleSoftGuardSeen: false,
};

export function loadPersistedSettings(): PersistedSettings {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...DEFAULT_SETTINGS, storyClearedEpisodes: [] };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, storyClearedEpisodes: [] };
    const parsed = JSON.parse(raw) as Partial<PersistedSettings>;
    const rawCleared = Array.isArray(parsed.storyClearedEpisodes)
      ? parsed.storyClearedEpisodes.filter(
          (n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 4,
        )
      : [];
    const clearedSet = new Set<number>(rawCleared);
    if (parsed.storyFirstClear) clearedSet.add(1);
    const storyClearedEpisodes = [...clearedSet].sort((a, b) => a - b);
    const expansionPreset: ExpansionPreset =
      parsed.expansionPreset === 'exp02' || parsed.expansionPreset === 'mixed'
        ? parsed.expansionPreset
        : 'exp01';
    return {
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_SETTINGS.muted,
      animSpeed: parsed.animSpeed === 'fast' ? 'fast' : 'normal',
      expansionPreset,
      lottery: parsed.lottery === 'random' ? 'random' : 'competitive',
      killsToWin: parsed.killsToWin === 2 ? 2 : 3,
      storyFirstClear: storyClearedEpisodes.includes(1),
      storyClearedEpisodes,
      battleSoftGuardSeen: Boolean(parsed.battleSoftGuardSeen),
    };
  } catch {
    return { ...DEFAULT_SETTINGS, storyClearedEpisodes: [] };
  }
}

export function savePersistedSettings(settings: PersistedSettings): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
