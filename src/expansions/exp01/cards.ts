import type { CardDef } from '../../types.ts';

/**
 * 第1弾サンプルカード正本 v0.9（18枚）
 * Source of truth: exp01-sample-cards-v0.8.md + spec-v0.9-reserve-buff.md（対策カード3枚底上げ）
 * 数値・テキスト・カテゴリは正本と完全一致。勝手な変更禁止。
 */
export const EXP01_CARDS: CardDef[] = [
  // 要注意カード（3枚）
  {
    id: "maap",
    expansionId: "exp01",
    name: "マープ",
    hp: 6,
    move: "orth",
    threat: true,
    role: "要注意",
    text: "前1マスに2ダメージ＋1マス押し出す",
    artPath: "assets/cards/maap.jpg",
    keywords: ["押し出し"]
  },
  {
    id: "sasaki",
    expansionId: "exp01",
    name: "佐々木強さ議論スレ",
    hp: 4,
    move: "orth",
    threat: true,
    role: "要注意",
    text: "隣接1ダメージ。パッシブ: 中央列で自分の手番終了を3回迎えると特殊勝利",
    artPath: "assets/cards/sasaki.jpg",
    keywords: ["特殊勝利"]
  },
  {
    id: "ham",
    expansionId: "exp01",
    name: "宝石をちりばめた生ハーム",
    hp: 4,
    move: "side",
    threat: true,
    role: "要注意",
    text: "チャージ（1手番待機）の後、3〜4マス先の敵1体に3ダメージ（至近は死角）",
    artPath: "assets/cards/ham.jpg",
    keywords: ["チャージ"]
  },
  // 対策カード（5枚）
  {
    id: "soutou",
    expansionId: "exp01",
    name: "相当老",
    hp: 3,
    move: "diag",
    counters: ["maap"],
    role: "対策（マープ、石）",
    text: "前1マスに、HP6以上なら4、それ以外2ダメージ",
    artPath: "assets/cards/soutou.jpg",
    keywords: ["特効"]
  },
  {
    id: "wani",
    expansionId: "exp01",
    name: "ワニ（本物）",
    hp: 4,
    move: "orth",
    counters: ["ham", "maap", "sasaki"],
    role: "対策（生ハーム、マープ、佐々木）",
    text: "同列の敵1体を1マス引き寄せ＋1ダメージ。隣接する敵なら2ダメージ",
    artPath: "assets/cards/wani.jpg",
    keywords: ["引き寄せ"]
  },
  {
    id: "kekkai",
    expansionId: "exp01",
    name: "宿の結界",
    hp: 5,
    move: "side",
    counters: ["taakaku"],
    role: "対策（ター角）",
    text: "前1マスに1ダメージ。パッシブ: 同じ列の味方は範囲・パッシブダメージを受けない",
    artPath: "assets/cards/kekkai.jpg",
    keywords: ["パッシブ防護"]
  },
  {
    id: "sokudo",
    expansionId: "exp01",
    name: "秒速5タームメートルで通り過ぎた何か",
    hp: 3,
    move: "warp",
    counters: ["ham"],
    role: "対策（生ハーム）",
    text: "ワープ移動。隣接する敵に1ダメージ",
    artPath: "assets/cards/sokudo.jpg",
    keywords: ["ワープ"]
  },
  {
    id: "kisei",
    expansionId: "exp01",
    name: "書き込み規制",
    hp: 4,
    move: "orth",
    counters: ["sasaki", "ham", "taakaku"],
    role: "対策（佐々木、生ハーム、ター角）",
    text: "2マス以内の敵1体に2ダメージ＋効果を1ターン封じる",
    artPath: "assets/cards/kisei.jpg",
    keywords: ["封じ"]
  },
  // 標準・役割カード（10枚）
  {
    id: "karaage",
    expansionId: "exp01",
    name: "唐揚げコンボ",
    hp: 5,
    move: "orth",
    role: "通常近接",
    text: "隣接する敵1体に2ダメージ",
    artPath: "assets/cards/karaage.jpg"
  },
  {
    id: "neko",
    expansionId: "exp01",
    name: "猫パンチ",
    hp: 5,
    move: "orth",
    role: "突進近接",
    text: "突進: 1マス移動して隣接1ダメージ",
    artPath: "assets/cards/neko.jpg",
    keywords: ["突進"]
  },
  {
    id: "uyu",
    expansionId: "exp01",
    name: "う゛ゅ゛",
    hp: 4,
    move: "side",
    role: "軸ずらし射撃",
    text: "斜め前2マス先に2ダメージ",
    artPath: "assets/cards/uyu.jpg"
  },
  {
    id: "celebu",
    expansionId: "exp01",
    name: "アイロボットとセレブ婚したターマー",
    hp: 5,
    move: "orth",
    role: "侵食押し込み",
    text: "前1マスに1ダメージ＋押し出し",
    artPath: "assets/cards/celebu.jpg",
    keywords: ["押し出し"]
  },
  {
    id: "nafuda",
    expansionId: "exp01",
    name: "佐々木の名札",
    hp: 3,
    move: "orth",
    role: "位置干渉",
    text: "味方か敵1体と位置を入れ替える。敵なら1ダメージ、味方ならHP1回復",
    artPath: "assets/cards/nafuda.jpg",
    keywords: ["位置入替"]
  },
  {
    id: "ori",
    expansionId: "exp01",
    name: "ゆ虐の檻",
    hp: 4,
    move: "side",
    role: "盤面設置",
    text: "空きマスに罠。踏んだ敵は3ダメージ＋次の手番移動不可",
    artPath: "assets/cards/ori.jpg",
    keywords: ["罠", "移動不可"]
  },
  {
    id: "doctor",
    expansionId: "exp01",
    name: "ドクターム",
    hp: 3,
    move: "orth",
    role: "回復",
    text: "味方1体のHPを2回復する",
    artPath: "assets/cards/doctor.jpg",
    keywords: ["回復"]
  },
  {
    id: "taakaku",
    expansionId: "exp01",
    name: "ター角",
    hp: 4,
    move: "none",
    role: "中央列制圧",
    text: "前1マスに1ダメージ。パッシブ: ラウンド終了時、中央列の敵全体に1ダメージ",
    artPath: "assets/cards/taakaku.jpg",
    keywords: ["中央列制圧"]
  },
  {
    id: "ishi",
    expansionId: "exp01",
    name: "自己紹介を聞かされた石",
    hp: 5,
    move: "none",
    role: "壁",
    text: "同列2マス前までに1ダメージ",
    artPath: "assets/cards/ishi.jpg"
  },
  {
    id: "dangan",
    expansionId: "exp01",
    name: "レオンの弾丸",
    hp: 3,
    move: "jump",
    role: "脆い高火力",
    text: "前1マスに3ダメージ",
    artPath: "assets/cards/dangan.jpg",
    keywords: ["2マス跳躍"]
  }
];
