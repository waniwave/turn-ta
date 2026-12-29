import type { CardDef } from '../types.ts';
import { EXPANSION_SLOTS, getAllExpansions, getExpansion } from '../expansions/registry.ts';

/**
 * Versioned Card Set Data Catalog (for Simulator GUI & historical comparisons).
 *
 * Design:
 * - Current versions (`isCurrent: true`) always reference live registered `ExpansionDef.cards`
 *   so production card data stays the single source of truth with zero duplication.
 * - Historical versions store explicit declarative `cardPatches` (HP / move / text / keywords)
 *   relative to the current cards plus a `rulesetVersion` tag consumed by opt-in engine hooks
 *   (`MatchFormatConfig.expansionVersions`), leaving standard production gameplay untouched.
 * - Any future expansion registered in `src/expansions/registry.ts` is automatically discovered
 *   via `getExpansionVersionCatalog()` and gets a default `current` entry without editing GUI code.
 */
export interface ExpansionVersionEntry {
  expansionId: string;
  versionId: string;
  label: string;
  shortLabel: string;
  isCurrent: boolean;
  summary: string;
  /** Per-card stat/text overrides applied on top of current live CardDef */
  cardPatches: Readonly<Record<string, Partial<CardDef>>>;
}

export interface ExpansionCatalogItem {
  expansionId: string;
  badge: string;
  shortName: string;
  title: string;
  cardCount: number;
  defaultVersionId: string;
  versions: readonly ExpansionVersionEntry[];
}

const KNOWN_EXPANSION_VERSIONS: Readonly<Record<string, readonly ExpansionVersionEntry[]>> = {
  exp01: [
    {
      expansionId: 'exp01',
      versionId: 'v0.9',
      label: 'v0.9（現行・正本）',
      shortLabel: 'v0.9',
      isCurrent: true,
      summary: '第1弾正本（18枚・対策3枚底上げ反映済）',
      cardPatches: {},
    },
  ],
  exp02: [
    {
      expansionId: 'exp02',
      versionId: 'v0.3.2',
      label: 'v0.3.2（現行・安全弁適用）',
      shortLabel: 'v0.3.2',
      isCurrent: true,
      summary: '現行本番：激辛ターリーHP4・横列一律2ダメ／射程2リワーク適用済',
      cardPatches: {},
    },
    {
      expansionId: 'exp02',
      versionId: 'v0.3.1',
      label: 'v0.3.1（最終調整・安全弁前）',
      shortLabel: 'v0.3.1',
      isCurrent: false,
      summary: '激辛ターリー HP5（横列一律2ダメ）',
      cardPatches: {
        spicy_thali: { hp: 5 },
      },
    },
    {
      expansionId: 'exp02',
      versionId: 'v0.3',
      label: 'v0.3（隣接依存解消リワーク）',
      shortLabel: 'v0.3',
      isCurrent: false,
      summary: '激辛ターリー HP5・調合横列焼き 主対象3ダメ／他2ダメ',
      cardPatches: {
        spicy_thali: {
          hp: 5,
          text: '2マス以内の敵1体に2ダメージ。調合：対象のいる横1列（最大3マス）の敵全員に2ダメージ（主対象は3ダメージ）',
        },
      },
    },
    {
      expansionId: 'exp02',
      versionId: 'v0.2',
      label: 'v0.2（v0.2調整確定案）',
      shortLabel: 'v0.2',
      isCurrent: false,
      summary:
        '敵隣接・前1マス主体（ターリーHP5前横3マス3ダメ／ラッシー2〜3回復／焦げ玉ねぎ被ダメ-1／カレー隣接3ダメ／らっきょう・皿・辛さ100隣接／ナン・ガラムマサラ前1マス）',
      cardPatches: {
        turmeric_rice: {
          text: '隣接1ダメージ。調合：味方隣接だけで『カレー』（現在HP+2・最大6／隣接3ダメ）に変身可（敵隣接時は1ダメも与える）。隣接相手が『ターメリック』ならHP6全回復',
        },
        spicy_thali: {
          hp: 5,
          text: '前1マスに2ダメージ。調合：前1マスとその左右の敵にも3ダメージ（前横3マス）',
        },
        fukujinzuke: {
          text: '2マス以内の敵1体に1ダメージ＋1マス押し出し（隣接または調合持ちなら+1ダメージ・計2）',
        },
        rakkyo: {
          text: '隣接する敵1体に2ダメージ。対象が『カレー』またはHP6以上なら4ダメージ',
        },
        empty_retort: {
          text: '突進（1マス移動＋隣接1ダメージ）。調合：移動先で味方隣接していれば+2ダメージ（計3）',
        },
        wrong_ratio: {
          text: '隣接する敵1体に2ダメージ。調合：1マス押し出しを追加',
        },
        big_naan: {
          text: '前1マスに2ダメージ。調合：自分のHPを1回復',
        },
        garam_masala: {
          text: '前1マスに3ダメージ。調合：4ダメージ',
        },
        sweet_lassi: {
          text: '味方1体のHPを2回復。調合：回復量+1（計3）',
          keywords: ['回復', '調合'],
        },
        burnt_onion: {
          text: '同列2マス前までに2ダメージ。パッシブ：隣接する味方の被ダメージ-1（侵食除く）',
          keywords: ['被ダメ軽減'],
        },
        spice_100: {
          text: '隣接する敵1体に2ダメージ。自分の残りHPが2以下なら3ダメージ',
        },
      },
    },
  ],
  exp03: [
    {
      expansionId: 'exp03',
      versionId: 'v0.3.2',
      label: 'v0.3.2（現行・安全弁適用）',
      shortLabel: 'v0.3.2',
      isCurrent: true,
      summary: '現行本番：投げ抜け右手HP4・アケコンHP3(特効3)・カラスHP4・マーク消費型連繋',
      cardPatches: {},
    },
    {
      expansionId: 'exp03',
      versionId: 'v0.3.1',
      label: 'v0.3.1（最終調整・安全弁前）',
      shortLabel: 'v0.3.1',
      isCurrent: false,
      summary: '投げ抜け右手 HP5／アケコン HP4（特効3ダメ）／カラスとハト HP4',
      cardPatches: {
        failed_throw_tech: { hp: 5 },
        dead_button_stick: { hp: 4 },
      },
    },
    {
      expansionId: 'exp03',
      versionId: 'v0.3',
      label: 'v0.3（隣接依存解消・マーク型連繋）',
      shortLabel: 'v0.3',
      isCurrent: false,
      summary:
        'カラスとハト HP5／投げ抜け右手 HP5（移動不可orマーク付き3ダメ）／アケコン HP4（連繋持ち4ダメ）',
      cardPatches: {
        crow_pigeon_turf: { hp: 5 },
        dead_button_stick: {
          hp: 4,
          text: '2マス以内の敵1体に2ダメージ。対象が『連繋』持ちなら4ダメージ',
        },
        failed_throw_tech: {
          hp: 5,
          text: '2マス以内の敵1体に2ダメージ。対象が移動不可またはマーク付きなら3ダメージ',
        },
      },
    },
    {
      expansionId: 'exp03',
      versionId: 'v0.1',
      label: 'v0.1（初版・直前手番揮発型連繋）',
      shortLabel: 'v0.1',
      isCurrent: false,
      summary:
        '直前の自手番揮発型『連繋』／カラスHP5被弾時次ターン連繋封じ／BGM1ダメ履歴リセット／擬音・アケコン(HP4・特効4)・1フレ(連繋3)・ガード不能(1ダメ)・右手(HP5)前1マス／指(連繋2)・しゃがみ中P隣接／早口連繋1回復',
      cardPatches: {
        onomatopoeia_gamer: {
          text: '前1マスに2ダメージ。連繋：追加で2ダメージ（計4）',
        },
        forgotten_combo_finger: {
          text: '隣接1ダメージ＋1マス押し出し。連繋：追加1ダメージ（計2）＋次の手番移動不可',
        },
        yukkuri_fast: {
          text: '2マス以内の敵1体に2ダメージ。連繋：追加1ダメージ（計3）＋自分のHP1回復',
        },
        crow_pigeon_turf: {
          hp: 5,
          text: '前1マスに2ダメージ。パッシブ：自分がダメージを受けた直後の相手手番、敵の『連繋』は発動しない',
          keywords: ['連繋封じ'],
        },
        bgm_only_listener: {
          text: '2マス以内の敵1体に1ダメージ。直前の相手手番の攻撃履歴をリセットする（連繋不発）',
          keywords: ['履歴リセット'],
        },
        dead_button_stick: {
          hp: 4,
          text: '前1マスに2ダメージ。対象が『連繋』持ちなら4ダメージ',
        },
        crouching_mp: {
          text: '隣接2ダメージ。パッシブ：自分が『連繋』の対象になったとき、攻撃者に2ダメージ返す',
        },
        one_frame_chance: {
          text: '前1マスに2ダメージ。連繋：追加で1ダメージ（計3）',
        },
        unblockable_claim: {
          text: '前1マスに1ダメージ＋押し出し。連繋：さらに1マス押し出し（計2マス）',
        },
        failed_throw_tech: {
          hp: 5,
          text: '前1マスに2ダメージ。対象が移動不可状態なら3ダメージ',
        },
      },
    },
  ],
};

/**
 * Dynamically enumerates all registered expansions (including future exp04+)
 * along with their available version entries.
 */
export function getExpansionVersionCatalog(): ExpansionCatalogItem[] {
  const registered = getAllExpansions();
  return registered.map((exp) => {
    const slot = EXPANSION_SLOTS.find((s) => s.id === exp.id);
    const known = KNOWN_EXPANSION_VERSIONS[exp.id];
    const versions: readonly ExpansionVersionEntry[] =
      known && known.length > 0
        ? known
        : [
            {
              expansionId: exp.id,
              versionId: 'current',
              label: '現行',
              shortLabel: '現行',
              isCurrent: true,
              summary: `${exp.name}（${exp.cards.length}枚・登録済現行データ）`,
              cardPatches: {},
            },
          ];
    const defEntry = versions.find((v) => v.isCurrent) ?? versions[0];
    return {
      expansionId: exp.id,
      badge: slot?.badge ?? exp.id.toUpperCase(),
      shortName: slot?.shortName ?? exp.name,
      title: slot?.title ?? exp.name,
      cardCount: exp.cards.length,
      defaultVersionId: defEntry.versionId,
      versions,
    };
  });
}

export function getDefaultExpansionVersions(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const item of getExpansionVersionCatalog()) {
    out[item.expansionId] = item.defaultVersionId;
  }
  return out;
}

export function getVersionEntry(
  expansionId: string,
  versionId?: string,
): ExpansionVersionEntry {
  const item = getExpansionVersionCatalog().find((e) => e.expansionId === expansionId);
  if (!item) {
    throw new Error(`Unknown expansion in version catalog: ${expansionId}`);
  }
  if (versionId) {
    const found = item.versions.find((v) => v.versionId === versionId);
    if (found) return found;
  }
  return item.versions.find((v) => v.isCurrent) ?? item.versions[0];
}

/**
 * Builds a Map<cardId, CardDef> of patched CardDefs for the selected expansion versions.
 * Returns null if every selected expansion is on its current version with no patches.
 */
export function buildSimCardOverrideMap(
  expansionIds: readonly string[],
  expansionVersions?: Readonly<Record<string, string>>,
): Map<string, CardDef> | null {
  if (!expansionVersions) return null;
  const overrides = new Map<string, CardDef>();
  for (const expId of expansionIds) {
    const verId = expansionVersions[expId];
    const entry = getVersionEntry(expId, verId);
    const patchEntries = Object.entries(entry.cardPatches);
    if (patchEntries.length === 0) continue;
    const baseCards = getExpansion(expId).cards;
    for (const baseCard of baseCards) {
      const patch = entry.cardPatches[baseCard.id];
      if (patch) {
        overrides.set(baseCard.id, { ...baseCard, ...patch });
      }
    }
  }
  return overrides.size > 0 ? overrides : null;
}
