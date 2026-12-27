import type { BattleAction, GameState, Side } from '../types.ts';
import { getAllActions, unitAt } from '../engine/rules.ts';

export interface TutorialLine {
  speaker: '女将' | 'タナカ' | '主人公';
  kind: 'okami' | 'opponent' | 'protagonist';
  text: string;
  /** Optional short companion reply displayed cleanly beneath the main line */
  reply?: {
    speaker: '主人公';
    text: string;
  };
  /** Optional card ID to focus in the inspector when this line is active */
  focusCardId?: string;
  /** Highlights the erosion HUD bar while this line is displayed */
  highlightErosion?: boolean;
}

export interface TutorialDraftStep {
  step: number; // 1..6 (D1..D6)
  side: Side;
  cardId: string;
  actionHint?: string;
  lines: TutorialLine[];
}

export interface TutorialBattleStep {
  /** 1-indexed turn number (equals st.turnCount + 1) */
  turn: number;
  side: Side;
  kind: 'MOVE' | 'ACTIVE' | 'DEPLOY';
  cardId: string;
  targetX: number;
  targetY: number;
  actionHint?: string;
  lines: TutorialLine[];
  postLine?: TutorialLine;
}

/**
 * ストーリー第1話 完全固定チュートリアル台本データ
 * 正本: story-ep1-tutorial-neon-draft.md
 * 座標: A=0, B=1, C=2 / 1=0(敵最後列) .. 3=2(中央列) .. 5=4(自最後列)
 */
export const EP1_TUTORIAL_POOL: [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
] = [
  'ham',
  'wani',
  'sokudo',
  'kisei',
  'celebu',
  'dangan',
  'nafuda',
  'karaage',
  'neko',
];

export const EP1_TUTORIAL_DRAFT_STEPS: TutorialDraftStep[] = [
  {
    step: 1,
    side: 'B',
    cardId: 'ham',
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「えーと、最初は『宝石をちりばめた生ハーム』だな。遠くから3ダメで終わりだ、と」',
        focusCardId: 'ham',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「実際の対局でも、お相手のピックはすべて見えております。朱色の『要注意』札が選ばれましたね」',
        focusCardId: 'ham',
      },
    ],
  },
  {
    step: 2,
    side: 'A',
    cardId: 'wani',
    actionHint: '『ワニ（本物）』を選択',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「生ハーム様は遠くから3ダメージを放ちますが、近くが死角です。今回は型どおり、引き寄せられる対策札『ワニ（本物）』をお取りください」',
        reply: { speaker: '主人公', text: '「ワニですね」' },
        focusCardId: 'wani',
      },
    ],
  },
  {
    step: 3,
    side: 'B',
    cardId: 'sokudo',
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「次はワープの『秒速5タームメートル』。……これ普段使わねえんだよな」',
        focusCardId: 'sokudo',
      },
    ],
  },
  {
    step: 4,
    side: 'A',
    cardId: 'celebu',
    actionHint: '『アイロボットとセレブ婚したターマー』を選択',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「近寄ってくる相手を押し返せるよう、次は『アイロボットとセレブ婚したターマー』を選びましょう」',
        reply: { speaker: '主人公', text: '「……長い名前ですね」' },
        focusCardId: 'celebu',
      },
    ],
  },
  {
    step: 5,
    side: 'B',
    cardId: 'nafuda',
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「最後は『佐々木の名札』。よし、台本どおりだ」',
        focusCardId: 'nafuda',
      },
    ],
  },
  {
    step: 6,
    side: 'A',
    cardId: 'dangan',
    actionHint: '『レオンの弾丸』を選択',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「仕上げに、2マス跳躍から3ダメージを出せる『レオンの弾丸』を控え用に確保いたしましょう」',
        focusCardId: 'dangan',
      },
    ],
  },
];

/** タナカ先出し配置: A1=生ハーム, B1=秒速5タームメートル, 控え=佐々木の名札 */
export const EP1_TUTORIAL_CPU_PLACEMENT: [string | null, string | null, string | null] = [
  'ham',
  'sokudo',
  null,
];

/** プレイヤー後出し配置: A5(0)=ワニ, B5(1)=ターマー, 控え=レオンの弾丸 */
export const EP1_TUTORIAL_PLAYER_PLACEMENT: [string | null, string | null, string | null] = [
  'wani',
  'celebu',
  null,
];

export const EP1_TUTORIAL_PLACE_LINES: TutorialLine[] = [
  {
    speaker: '女将',
    kind: 'okami',
    text: '「配置できるのは、手前の自陣最後列3マスのみでございます。3枚のうち2体を盤面に出し、1体は控えに置きます」',
  },
  {
    speaker: '女将',
    kind: 'okami',
    text: '「バトル先攻のお客様は、お相手の配置を見てから後出しできます。本番ではお好きなマスに置けますが、今回は生ハーム様と同じ左列に『ワニ（本物）』、中央に『ターマー』をお置きください」',
    reply: { speaker: '主人公', text: '「わかりました」' },
  },
];

export const EP1_TUTORIAL_BATTLE_STEPS: TutorialBattleStep[] = [
  // 手番1 (1表・自): ワニ 移動 A5(0,4) -> A4(0,3)
  {
    turn: 1,
    side: 'A',
    kind: 'MOVE',
    cardId: 'wani',
    targetX: 0,
    targetY: 3,
    actionHint: 'ワニをタップ → 1マス前へ移動',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「手番では1体を選び、移動か技のどちらか1つだけ行います。まずワニをタップして緑の移動範囲を確認し、1マス前へお進みください」',
      },
    ],
  },
  // 手番2 (1裏・敵): 生ハーム チャージ A1(0,0)
  {
    turn: 2,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'ham',
    targetX: 0,
    targetY: 0,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「よし、射程3。型どおりチャージ完了だ」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「生ハーム様がチャージなさいました。次の手番、3〜4マス先の敵に3ダメージが飛んでまいります」',
      },
    ],
  },
  // 手番3 (2表・自): ワニ 移動 A4(0,3) -> A3(0,2)
  {
    turn: 3,
    side: 'A',
    kind: 'MOVE',
    cardId: 'wani',
    targetX: 0,
    targetY: 2,
    actionHint: 'ワニを中央列（前1マス）へ移動',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「いま距離3なので射程内ですが、1マス前へ出て距離2に入れば『死角』でございます。恐れず前へお詰めください」',
      },
    ],
  },
  // 手番4 (2裏・敵): 秒速5タームメートル ワープ B1(1,0) -> B4(1,3)
  {
    turn: 4,
    side: 'B',
    kind: 'MOVE',
    cardId: 'sokudo',
    targetX: 1,
    targetY: 3,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「チッ、距離2に入られて撃てねえ！ なら秒速でそっちの目の前にワープしてやる！」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「死角に入ったため生ハーム様は撃てませんでした。お相手は移動に手番を使いましたので、この手番は攻撃してきません」',
      },
    ],
  },
  // 手番5 (3表・自): ワニ 引き寄せ＋1ダメ -> 生ハーム A1(0,0)
  {
    turn: 5,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'wani',
    targetX: 0,
    targetY: 0,
    actionHint: 'ワニの技で生ハームを引き寄せ',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ワニの技で、同じ縦列の生ハーム様を引きずり出しましょう。位置が動けばチャージも解け、さらに目の前の死角に閉じ込められます」',
        reply: { speaker: '主人公', text: '「ワニがハムを引っ張るんですね」' },
      },
    ],
  },
  // 手番6 (3裏・敵): 秒速5タームメートル 隣接1ダメ -> ターマー B5(1,4)
  {
    turn: 6,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'sokudo',
    targetX: 1,
    targetY: 4,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「生ハームを引っ張るな！ お返しにターマーを削ってやるぜ」',
      },
    ],
  },
  // 手番7 (4表・自): ターマー 前1マス1ダメ＋押し出し -> 秒速 B4(1,3)
  {
    turn: 7,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'celebu',
    targetX: 1,
    targetY: 3,
    actionHint: 'ターマーの技で秒速を押し出し',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「次は位置干渉の『押し出し』でございます。ターマーの技で、目の前の秒速様を1マス奥へ押し出しましょう」',
      },
    ],
  },
  // 手番8 (4裏・敵): 秒速5タームメートル 隣接1ダメ -> ワニ A3(0,2)
  {
    turn: 8,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'sokudo',
    targetX: 0,
    targetY: 2,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「うわ、ワニの横に飛ばされた！ ……まあいい、とりあえずワニを殴っとくぜ」',
      },
    ],
  },
  // 手番9 (5表・自): ワニ 隣接2ダメ -> 秒速 B3(1,2)
  {
    turn: 9,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'wani',
    targetX: 1,
    targetY: 2,
    actionHint: 'ワニの隣接2ダメで秒速を撃破',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「押し出したことで、ワニの隣に届きました。ワニは隣接する敵に2ダメージを出せますので、そのまま仕留めましょう」',
      },
    ],
  },
  // 手番10 (5裏・敵): 佐々木の名札 出撃 -> C1(2,0)
  {
    turn: 10,
    side: 'B',
    kind: 'DEPLOY',
    cardId: 'nafuda',
    targetX: 2,
    targetY: 0,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「やべ、残り1体だ！ 控えの『佐々木の名札』を出すぜ！」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「控えを残したまま盤面が全滅しますと、その場で敗北でございます。お相手も慌てて控えをお出しになりました」',
      },
    ],
  },
  // 手番11 (6表・自): レオンの弾丸 出撃 -> C5(2,4)
  {
    turn: 11,
    side: 'A',
    kind: 'DEPLOY',
    cardId: 'dangan',
    targetX: 2,
    targetY: 4,
    actionHint: '自控え『レオンの弾丸』→ 右端へ出撃',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「こちらも控えの『レオンの弾丸』を右端へ出撃させましょう。出撃は1手番を使い、そのターンは行動できません」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「なお、12ラウンド目からは最後列に『侵食』ダメージが始まります。画面上のゲージと予告も、ときおりお確かめください」',
        highlightErosion: true,
      },
    ],
  },
  // 手番12 (6裏・敵): 佐々木の名札 移動 C1(2,0) -> C2(2,1)
  {
    turn: 12,
    side: 'B',
    kind: 'MOVE',
    cardId: 'nafuda',
    targetX: 2,
    targetY: 1,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「名札を前へ出すぞ。……おい、お前まだ1回もパスしてねえな」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「余談ですが、どうしても動けないときは『任意パス』もございます。ただし1試合に2回までですのでご注意ください」',
      },
    ],
  },
  // 手番13 (7表・自): レオンの弾丸 2マス跳躍 C5(2,4) -> C3(2,2)
  {
    turn: 13,
    side: 'A',
    kind: 'MOVE',
    cardId: 'dangan',
    targetX: 2,
    targetY: 2,
    actionHint: 'レオンを2マス前へ跳躍移動',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「レオン様は前後左右へ2マス跳躍できます。名札の目の前まで一気に跳びましょう」',
      },
    ],
  },
  // 手番14 (7裏・敵): 生ハーム チャージ A2(0,1)
  {
    turn: 14,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'ham',
    targetX: 0,
    targetY: 1,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「へっ、ターマーは距離4で射程内だぜ！ 生ハーム、もう一回チャージ！」',
      },
    ],
  },
  // 手番15 (8表・自): レオンの弾丸 前1マス3ダメ -> 名札 C2(2,1)
  {
    turn: 15,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'dangan',
    targetX: 2,
    targetY: 1,
    actionHint: 'レオンの技で名札を一撃で撃破',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「レオン様は前1マス限定ですが、3ダメージの大技を持ちます。目の前の名札を一撃で落としましょう」',
        reply: { speaker: '主人公', text: '「名札を弾丸で撃つんですね」' },
      },
    ],
  },
  // 手番16 (8裏・敵): 生ハーム 3〜4マス先3ダメ -> ターマー B5(1,4)
  {
    turn: 16,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'ham',
    targetX: 1,
    targetY: 4,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「食らえ！ 宝石をちりばめた生ハームの3ダメージだ！」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「射程が合いますと、このように手痛い一撃を受けます。ターマー様はHP5ですので、ぎりぎり耐えましたね」',
      },
    ],
  },
  // 手番17 (9表・自): ワニ 隣接2ダメ -> 生ハーム A2(0,1)
  {
    turn: 17,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'wani',
    targetX: 0,
    targetY: 1,
    actionHint: 'ワニの隣接2ダメで生ハームを攻撃',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「残るは生ハーム様のみでございます。ワニの隣接2ダメージで追い詰めましょう」',
      },
    ],
  },
  // 手番18 (9裏・敵): 生ハーム チャージ A2(0,1)
  {
    turn: 18,
    side: 'B',
    kind: 'ACTIVE',
    cardId: 'ham',
    targetX: 0,
    targetY: 1,
    lines: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「くそっ、もう一発チャージすれば……！」',
      },
    ],
  },
  // 手番19 (10表・自): ワニ 隣接2ダメ -> 生ハーム A2(0,1) → 勝利
  {
    turn: 19,
    side: 'A',
    kind: 'ACTIVE',
    cardId: 'wani',
    targetX: 0,
    targetY: 1,
    actionHint: 'ワニの最後の一撃で生ハームを撃破',
    lines: [
      {
        speaker: '女将',
        kind: 'okami',
        text: '「間に合いませんでしたね。最後の一撃をお入れください」',
      },
    ],
    postLine: {
      speaker: '主人公',
      kind: 'protagonist',
      text: '「勝ちました」',
    },
  },
];

export function getTutorialDraftStep(state: GameState): TutorialDraftStep | null {
  if (state.phase !== 'draft') return null;
  const pickIndex = state.picks.A.length + state.picks.B.length; // 0..5 -> step 1..6
  return EP1_TUTORIAL_DRAFT_STEPS[pickIndex] ?? null;
}

export function getTutorialBattleStep(state: GameState): TutorialBattleStep | null {
  if (state.phase !== 'battle') return null;
  return EP1_TUTORIAL_BATTLE_STEPS[state.turnCount] ?? null;
}

export function resolveTutorialBattleAction(
  state: GameState,
  step: TutorialBattleStep,
): BattleAction | null {
  const all = getAllActions(state, step.side);
  if (step.kind === 'DEPLOY') {
    return (
      all.find(
        (a) =>
          a.type === 'DEPLOY' &&
          a.cardId === step.cardId &&
          a.x === step.targetX &&
          a.y === step.targetY,
      ) ?? null
    );
  }

  const actor = state.units.find(
    (u) => u.hp > 0 && u.side === step.side && u.cardId === step.cardId,
  );
  if (!actor) return null;

  if (step.kind === 'MOVE') {
    return (
      all.find(
        (a) =>
          a.type === 'MOVE' &&
          a.uid === actor.uid &&
          a.x === step.targetX &&
          a.y === step.targetY,
      ) ?? null
    );
  }

  const targetUnit = unitAt(state, step.targetX, step.targetY);
  return (
    all.find((a) => {
      if (a.type !== 'ACTIVE' || a.uid !== actor.uid) return false;
      if (a.x !== step.targetX || a.y !== step.targetY) return false;
      if (step.cardId === 'ham' && !actor.charged) {
        return !a.targetUid;
      }
      return targetUnit ? a.targetUid === targetUnit.uid : true;
    }) ?? null
  );
}
