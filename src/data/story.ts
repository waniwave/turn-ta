import type { CpuDifficulty, Side } from '../types.ts';

export type StoryArcId = 'exp01' | 'exp02' | 'exp03';

export type StorySceneId =
  | 'entrance'
  | 'bath'
  | 'hall'
  | 'annex'
  | 'curry_corridor'
  | 'curry_dining'
  | 'curry_counter'
  | 'curry_kitchen'
  | 'combo_entrance'
  | 'combo_ruler'
  | 'combo_fivegods'
  | 'combo_innermost';

export interface StoryArcMeta {
  id: StoryArcId;
  badge: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  finaleSub: string;
  epPrefix: string;
  okamiSub: string;
}

export const STORY_ARCS: readonly StoryArcMeta[] = [
  {
    id: 'exp01',
    badge: '第1弾',
    shortTitle: '第1弾：入門編',
    title: 'ター宿・入門編',
    subtitle: '宿の座学・入門編（全4話）',
    finaleSub: '第1弾：基本セット 全4話 読了',
    epPrefix: '',
    okamiSub: 'ター宿・案内役',
  },
  {
    id: 'exp02',
    badge: '第2弾',
    shortTitle: '第2弾：カレー編',
    title: 'カレーになれば話は別',
    subtitle: 'まかない場・『調合』編（全4話）',
    finaleSub: '第2弾：カレー編 全4話 読了',
    epPrefix: 'カレー編',
    okamiSub: 'まかない場・案内役',
  },
  {
    id: 'exp03',
    badge: '第3弾',
    shortTitle: '第3弾：格ゲー編',
    title: '連繋の稽古場',
    subtitle: '稽古場・『連繋』編（全4話）',
    finaleSub: '第3弾：格ゲー編 全4話 読了',
    epPrefix: '格ゲー編',
    okamiSub: '稽古場・案内役',
  },
];

export type StorySpeakerKind =
  | 'protagonist'
  | 'okami'
  | 'opponent'
  | 'voice'
  | 'narration'
  | 'finale';

export interface StoryEventArt {
  src: string;
  alt: string;
}

export interface StoryLine {
  /** Speaker nameplate text; null for narration/stage direction or finale card */
  speaker: string | null;
  kind: StorySpeakerKind;
  text: string;
  /** Optional card IDs to display as wooden pieces on the stage */
  showcaseCards?: string[];
  /** Optional full-stage event illustration shown only on linked lines */
  eventArt?: StoryEventArt;
  /** Optional visual mood override */
  mood?: 'dark' | 'finale';
}

export interface StoryEpisode {
  id: number;
  arc: StoryArcId;
  arcEpisodeNum: number;
  numeral: string;
  title: string;
  opponentName: string;
  opponentShort: string;
  themeSummary: string;
  scene: StorySceneId;
  sceneLabel: string;
  /** True for Episode 1 complete fixed tutorial (scripted draft, placement & 19-turn battle) */
  isFixedTutorial?: boolean;
  /** Fixed 3-card CPU composition per script specification */
  cpuPicks: [string, string, string];
  /** Tiered tutorial CPU difficulty (normal match CPU stays unchanged) */
  cpuDifficulty: CpuDifficulty;
  /** Guided 9-card 3x3 draft pool guaranteeing the script-specified player cards */
  playerDraftPool: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  /** Cards highlighted as recommended picks during this chapter's draft */
  recommendedCards: string[];
  /** Short hint shown on the story draft banner */
  draftHint: string;
  /** Which side goes first in battle (other side places first per official rules) */
  battleFirst: Side;
  intro: StoryLine[];
  epilogue: StoryLine[];
}

/**
 * 第1弾ストーリーモード脚本正本（全4話）
 * Source of truth: story-exp01-script-v1.md
 * すべてのセリフ・ト書きは脚本正本と完全一致。勝手な改変・追加禁止。
 * 女将＝マープの正体は第4話結末まで伏せる。
 */
export const STORY_EPISODES: StoryEpisode[] = [
  {
    id: 1,
    arc: 'exp01',
    arcEpisodeNum: 1,
    numeral: '第一話',
    title: '隣の穴と、唐揚げと、猫パンチ',
    opponentName: '常連客・タナカ',
    opponentShort: 'タナカ',
    themeSummary: '完全チュートリアル・基本操作・位置干渉・控え出撃',
    scene: 'entrance',
    sceneLabel: 'ター宿・玄関廊下',
    isFixedTutorial: true,
    cpuPicks: ['ham', 'sokudo', 'nafuda'],
    cpuDifficulty: 'story1',
    playerDraftPool: [
      'ham',
      'wani',
      'sokudo',
      'kisei',
      'celebu',
      'dangan',
      'nafuda',
      'karaage',
      'neko',
    ],
    recommendedCards: ['wani', 'celebu', 'dangan'],
    draftHint: '女将の案内に従って3枚を選択（完全固定チュートリアル）',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（暗い画面。遠くで誰かが喋っている声）',
        mood: 'dark',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「家の隣に穴ができていた。昨日までは駐車場だった気がする」',
        eventArt: {
          src: 'assets/story/ep1-hole-inn.jpg',
          alt: '家の隣にできた穴と明かりの先のター宿の暖簾',
        },
        mood: 'dark',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「降りてみたら、廊下だった。やけに明るい」',
        eventArt: {
          src: 'assets/story/ep1-hole-inn.jpg',
          alt: '家の隣にできた穴と明かりの先のター宿の暖簾',
        },
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（暖簾に『ター宿』の文字。奥から声が聞こえる）',
        eventArt: {
          src: 'assets/story/ep1-hole-inn.jpg',
          alt: '家の隣にできた穴と明かりの先のター宿の暖簾',
        },
      },
      {
        speaker: '奥の声A',
        kind: 'voice',
        text: '「だからエアプは黙ってろ。唐揚げコンボの隣接2ダメを舐めるな」',
        showcaseCards: ['karaage'],
      },
      {
        speaker: '奥の声B',
        kind: 'voice',
        text: '「猫パンチで突進したら先手取れるだろ。机上論乙」',
        showcaseCards: ['karaage', 'neko'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……うるさいな」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（暖簾の奥から女将が現れる）',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「いらっしゃいませ。『ター宿』へようこそ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「ここは宿屋ですか」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「はい。特異点の宿屋でございます。皆さま、奥で『ターム強さ議論スレ』の続きをなさっています」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「そうですか」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お部屋と、議論用の木札をご用意いたしました。どうぞ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（浴衣姿の男・タナカが近づいてくる）',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「おい、新入り。お前、唐揚げコンボと猫パンチ、どっちが強いと思う」',
        showcaseCards: ['karaage', 'neko'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「唐揚げは食べ物ですよね」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「はあ？　エアプか。いいから座れ。盤面で分からせてやる」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「タナカ様、お客様はまだお着きになったばかりでございます。まずは当館の『基本の型』を一局、なぞっていただきます」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「あ？　またアレかよ。俺は唐揚げと猫パンチで殴り合いたいんだが」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お手が空いておりましたので、いつもの稽古役をお願いできますでしょうか」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「……チッ、分かったよ。台本どおり『生ハーム』側をやればいいんだろ」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「実際の対局では、札選びも配置もすべてお客様の自由でございますが、初回のみ練習用の型として手順をご案内いたします。お茶はあとでお持ちします」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました」',
      },
    ],
    epilogue: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「……マジかよ。稽古役なのに普通に負けると腹立つな」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「勝ちました」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「チッ、生ハームは俺の本職じゃねえんだ。次は唐揚げと猫パンチで相手してやるからな」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（タナカ、去る）',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お疲れさまでございました。基本の型は以上でございます」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「この先の対局は、ドラフトも配置もすべてお客様の自由でございます。お好きなようにお打ちください」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……『アイロボットとセレブ婚したターマー』って、誰なんですか」',
        showcaseCards: ['celebu'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「さあ。館内の廊下は広うございますので、よろしければ奥もご覧ください」',
      },
    ],
  },

  {
    id: 2,
    arc: 'exp01',
    arcEpisodeNum: 2,
    numeral: '第二話',
    title: '湯けむりと、宝石をちりばめた生ハーム',
    opponentName: '長風呂客・ミズノ',
    opponentShort: 'ミズノ',
    themeSummary: '要注意カード・引き寄せ・ワープ対策',
    scene: 'bath',
    sceneLabel: '大浴場前の廊下',
    cpuPicks: ['ham', 'ishi', 'doctor'],
    cpuDifficulty: 'story2',
    playerDraftPool: [
      'wani',
      'sokudo',
      'karaage',
      'neko',
      'celebu',
      'dangan',
      'uyu',
      'doctor',
      'ishi',
    ],
    recommendedCards: ['wani', 'sokudo'],
    draftHint: '対策札の『ワニ（本物）』『秒速5タームメートル』で生ハームの死角へ',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（大浴場の前の廊下。湯気が漂っている）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「廊下を30分歩いたが、また風呂の前に出た」',
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「おい兄ちゃん。さっきタナカの稽古台をボコった新入りだろ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「はい」',
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「あいつの生ハームはただの型だ。本物の『宝石をちりばめた生ハーム』構築ってやつを見せてやるよ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ミズノ、朱色の木札を出す）',
        showcaseCards: ['ham'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「さっきも見ました」',
        showcaseCards: ['ham'],
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「壁の『石』と回復の『ドクターム』で固めたガチ編成だ。ここからは自由ドラフトだからな、都合よくワニが取れると思うなよ」',
        showcaseCards: ['ham', 'ishi', 'doctor'],
        eventArt: {
          src: 'assets/story/ep2-bath-ham.jpg',
          alt: '湯けむりの風呂場と湯船の縁の宝石をちりばめた生ハーム',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「それは困りますね」',
        showcaseCards: ['ham'],
        eventArt: {
          src: 'assets/story/ep2-bath-ham.jpg',
          alt: '湯けむりの風呂場と湯船の縁の宝石をちりばめた生ハーム',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ここからは型ではなく実戦でございます。お好きな札を選び、ご自由に配置なさってください」',
        eventArt: {
          src: 'assets/story/ep2-bath-ham.jpg',
          alt: '湯けむりの風呂場と湯船の縁の宝石をちりばめた生ハーム',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「もし『ワニ（本物）』がお手元になくとも、『秒速5タームメートルで通り過ぎた何か』で懐へ入る手もございます」',
        showcaseCards: ['wani', 'sokudo'],
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「おい女将、別の攻略法を喋るな。……まあいい、かかってこい」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。考えて選びます」',
      },
    ],
    epilogue: [
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「うわ、生ハームがワニに引きずり出された。クソゲー。修正しろ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「至近距離だと撃てないんですね」',
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「メタ札ピン刺しとか性格悪いな、お前。……まあ、次は通すからな」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ミズノ、風呂へ戻る）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「メタ札、か」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お上手でしたよ。奥の座敷も、そろそろ賑やかになってまいりました」',
      },
    ],
  },

  {
    id: 3,
    arc: 'exp01',
    arcEpisodeNum: 3,
    numeral: '第三話',
    title: '中央列の論破王',
    opponentName: '座敷のコテハン',
    opponentShort: 'コテハン',
    themeSummary: '特殊勝利・ター角・書き込み規制・罠',
    scene: 'hall',
    sceneLabel: '天井の見えない大広間',
    cpuPicks: ['sasaki', 'kekkai', 'nafuda'],
    cpuDifficulty: 'story3',
    playerDraftPool: [
      'kisei',
      'taakaku',
      'ori',
      'wani',
      'karaage',
      'neko',
      'celebu',
      'uyu',
      'dangan',
    ],
    recommendedCards: ['kisei', 'taakaku', 'ori'],
    draftHint: '『書き込み規制』『ター角』『ゆ虐の檻』で中央列の特殊勝利を阻止',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（天井が見えないほど高い大広間。隅で男が木の板を叩いている）',
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「カタカタ……はい論破。中央列3ターン、お疲れ様でした」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「何を叩いているんですか」',
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「ん？　生ハームをワニで狩った新入りか」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「はい」',
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「殴り合いとか原始人だよ。今の時代は『佐々木強さ議論スレ』で特殊勝利だ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（コテハン、朱色の札を置く）',
        showcaseCards: ['sasaki'],
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「中央列で自分の手番を3回終えたら、俺の勝ち。お前が何点削ろうが関係ない。はいGG」',
        showcaseCards: ['sasaki'],
        eventArt: {
          src: 'assets/story/ep3-hall-debate.jpg',
          alt: '座敷の大広間で中央列を囲んで議論する宿泊客たちのシルエット',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「スレッドが盤面に乗っているんですか」',
        showcaseCards: ['sasaki'],
        eventArt: {
          src: 'assets/story/ep3-hall-debate.jpg',
          alt: '座敷の大広間で中央列を囲んで議論する宿泊客たちのシルエット',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「中央列に居座るなら、『ター角』で毎ラウンド削るか、『書き込み規制』で1ターン黙らせるとよろしいですよ」',
        showcaseCards: ['taakaku', 'kisei'],
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「規制とか運営の犬か。言論の自由を侵害するな」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「じゃあ、規制で」',
        showcaseCards: ['kisei'],
      },
    ],
    epilogue: [
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「規制入れられてカウント止まった。管理人呼べ。不当規制だ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「書き込み規制、強いですね」',
      },
      {
        speaker: '座敷のコテハン',
        kind: 'opponent',
        text: '「次スレ立てて出直してくるわ。覚えとけ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（コテハン、広間の霧の奥へ消える）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……さっきすれ違った客、少し光っていませんでしたか」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「長くお泊まりの方は、皆さま少しずつお光りになりますの」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「離れにいらっしゃる『最古参のお客様』が、お客様と一局打ちたいと申しておりましたよ」',
      },
    ],
  },

  {
    id: 4,
    arc: 'exp01',
    arcEpisodeNum: 4,
    numeral: '第四話',
    title: '離れの客とマープ',
    opponentName: '最古参の客',
    opponentShort: '最古参の客',
    themeSummary: '総まとめ・相当老特効・初期配置の読み合い',
    scene: 'annex',
    sceneLabel: '宿の最奥の離れ',
    cpuPicks: ['maap', 'neko', 'uyu'],
    cpuDifficulty: 'story4',
    playerDraftPool: [
      'soutou',
      'wani',
      'kisei',
      'karaage',
      'neko',
      'sokudo',
      'celebu',
      'ori',
      'dangan',
    ],
    recommendedCards: ['soutou', 'wani', 'kisei'],
    draftHint: '『相当老』（HP6以上に4ダメ）・『ワニ（本物）』『書き込み規制』でボス戦に挑む',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（宿の最奥の離れ。畳の向こうが暗い夜空に続いている。男が一人座っている）',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「……来たか」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（男の輪郭が、行灯の光の中でわずかに淡く滲んでいる）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「最古参の方ですか」',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「昔は名前もあった気がするがな。今はもう、盤面のことしか覚えていない」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「そうですか」',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「お前、座敷で『書き込み規制』を刺したらしいな。悪くない」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（男が朱色の木札を置く。『マープ』）',
        showcaseCards: ['maap'],
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「俺の『マープ』だ。HP6、前1マスに2ダメージ＋押し出し。……まあ、エアプには止められんよ」',
        showcaseCards: ['maap'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「HP6は高いですね」',
        showcaseCards: ['maap'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『マープ』には『相当老』がよく効きますよ。HP6以上の敵に4ダメージでございますから」',
        showcaseCards: ['soutou'],
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「女将、余計なことを。……さあ、ドラフトを始めよう。お前の『最強』を見せてみろ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。相当老を探します」',
        showcaseCards: ['soutou'],
      },
    ],
    epilogue: [
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「……相当老の斜め移動から正面を取ったか。やるな」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「HP6を4点で削れるのは大きいですね」',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「いや、今の試合は俺の初期配置が甘かっただけだ。参考記録だな」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「そうですか。じゃあ、もう一回やりますか」',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「次は『完全ランダム抽選』にしよう。相当老が来ない盤面で、お前がどう動くか見たい」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「来なかったら、ワニと押し出しで侵食に落とします」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（主人公が札を握る。その指先が、ほんの一瞬だけ行灯の光のように淡く滲む）',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お二方、お茶をお持ちいたしました。お好きなお時間まで、ごゆっくりどうぞ」',
      },
      {
        speaker: '最古参の客',
        kind: 'opponent',
        text: '「ああ、すまないな、マープ」',
        eventArt: {
          src: 'assets/story/ep4-annex-maap.jpg',
          alt: '離れの客間と女将マープ',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「いいえ、お気になさらず。……では、また後ほど」',
        eventArt: {
          src: 'assets/story/ep4-annex-maap.jpg',
          alt: '離れの客間と女将マープ',
        },
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（女将、一礼して襖を閉める）',
        eventArt: {
          src: 'assets/story/ep4-annex-maap.jpg',
          alt: '離れの客間と女将マープ',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「…………」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……とりあえず、あと一局だけ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（暗転。行灯の火が揺れる）',
        mood: 'dark',
      },
      {
        speaker: null,
        kind: 'finale',
        text: '―― 第1弾ストーリー『ター宿・入門編』 完 ――',
        mood: 'finale',
      },
    ],
  },

  // =========================================================================
  // 第2弾 カレー編ストーリー『カレーになれば話は別 — CURRY OR NOTHING』（全4話）
  // Source of truth: story-curry-script-v1.md
  // すべてのセリフ・ト書きは脚本正本と完全一致。勝手な改変・追加禁止。
  // =========================================================================
  {
    id: 5,
    arc: 'exp02',
    arcEpisodeNum: 1,
    numeral: '第一話',
    title: '給食のカレーのにおいがする廊下',
    opponentName: '常連客・タナカ',
    opponentShort: 'タナカ',
    themeSummary: '新キーワード『調合』の基本・押し出し・調合封じ',
    scene: 'curry_corridor',
    sceneLabel: 'まかない場へ続く廊下・食堂',
    cpuPicks: ['empty_retort', 'wrong_ratio', 'big_naan'],
    cpuDifficulty: 'story1',
    playerDraftPool: [
      'fukujinzuke',
      'hard_rice',
      'instant_coffee',
      'garam_masala',
      'school_corridor',
      'empty_retort',
      'wrong_ratio',
      'big_naan',
      'sweet_lassi',
    ],
    recommendedCards: ['fukujinzuke', 'hard_rice'],
    draftHint: '『福神漬けの赤すぎる汁』で引き離すか『スプーンが曲がるほど硬い米』で調合封じ',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（長い廊下。どこからかカレーの匂いが漂っている）',
        eventArt: {
          src: 'assets/story/curry-ep1-corridor.jpg',
          alt: '薄暗い廊下とまかない場の暖簾から漂うカレーの湯気、女将と奥のタナカ',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「廊下の匂いが変わりましたね。給食のカレーみたいな匂いがします」',
        eventArt: {
          src: 'assets/story/curry-ep1-corridor.jpg',
          alt: '薄暗い廊下とまかない場の暖簾から漂うカレーの湯気、女将と奥のタナカ',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「まかない場の仕込みが始まりましたので。ちょうどお腹が空く頃合いでございましょう」',
        eventArt: {
          src: 'assets/story/curry-ep1-corridor.jpg',
          alt: '薄暗い廊下とまかない場の暖簾から漂うカレーの湯気、女将と奥のタナカ',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……そういえば、女将はマープなんですよね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「はい。ただ、まかない場では今のところ『カレーになれば話は別』でございます」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「はあ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（『まかない場』の暖簾をくぐる。やけに広い食堂に、テーブルが整然と並んでいる。タナカが浴衣のまま座っている）',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「おい新入り。ちょうどいい、こっち来い」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「タナカさん、ご飯ですか」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「いや、まかない場の札が新しくなったんだよ。ここでは『調合』がすべてだ」',
        showcaseCards: ['empty_retort', 'wrong_ratio'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『調合』は、他の味方と隣り合った状態で技を使うと効果が強まる仕組みでございます」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「並べて殴るだけで強くなるんだから、単体で戦う奴はもう古い。ほら、席に着け」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お相手が並んで『調合』を狙ってまいりますなら、『福神漬けの赤すぎる汁』で押し出して引き離すか、『スプーンが曲がるほど硬い米』で密着して調合を封じるとよろしいかと」',
        showcaseCards: ['fukujinzuke', 'hard_rice'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。福神漬けか、硬い米にします」',
        showcaseCards: ['fukujinzuke', 'hard_rice'],
      },
    ],
    epilogue: [
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「……チッ、並べたのに福神漬けの汁で崩された。隣にいなけりゃただのレトルトじゃねえか」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「具がないですからね」',
      },
      {
        speaker: 'タナカ',
        kind: 'opponent',
        text: '「うるせえ。お前、ちょっと奥の席も見てこいよ。ずっと黙って札を叩いてるヤバい奴がいるから」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（タナカ、食堂の別の席へ移る）',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お疲れさまでございました。『調合』は味方同士の距離が命でございます。奥の席からは、少し辛い香りがしてまいりましたね」',
      },
    ],
  },

  {
    id: 6,
    arc: 'exp02',
    arcEpisodeNum: 2,
    numeral: '第二話',
    title: '辛さレベル100と、横3マス',
    opponentName: '無言の客',
    opponentShort: '無言の客',
    themeSummary: '要注意『激辛ターリー』横3マス範囲・封じ・崩し・散開',
    scene: 'curry_dining',
    sceneLabel: 'まかない場・食堂の奥の席',
    cpuPicks: ['spicy_thali', 'spice_100', 'sweet_lassi'],
    cpuDifficulty: 'story2',
    playerDraftPool: [
      'water_drinker',
      'fukujinzuke',
      'hard_rice',
      'garam_masala',
      'instant_coffee',
      'empty_retort',
      'wrong_ratio',
      'school_corridor',
      'big_naan',
    ],
    recommendedCards: ['water_drinker', 'fukujinzuke', 'hard_rice'],
    draftHint: '『水を飲みすぎて味覚が死んだ客』で強化封じ、または『福神漬け』で隣接崩し',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（食堂の奥。一人の男が真っ赤な皿の前で微動だにせず座っている）',
        eventArt: {
          src: 'assets/story/curry-ep2-silent-guest.jpg',
          alt: '食堂の奥の席で真っ赤なターリー皿とラッシーを前に朱色の木札を置く無言の客',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「こんにちは」',
        eventArt: {
          src: 'assets/story/curry-ep2-silent-guest.jpg',
          alt: '食堂の奥の席で真っ赤なターリー皿とラッシーを前に朱色の木札を置く無言の客',
        },
      },
      {
        speaker: '無言の客',
        kind: 'opponent',
        text: '「…………」',
        eventArt: {
          src: 'assets/story/curry-ep2-silent-guest.jpg',
          alt: '食堂の奥の席で真っ赤なターリー皿とラッシーを前に朱色の木札を置く無言の客',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……食べていないんですか」',
      },
      {
        speaker: '無言の客',
        kind: 'opponent',
        text: '「…………」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（無言の客、黙って朱色の木札を卓に置く。『激辛ターリー』）',
        showcaseCards: ['spicy_thali'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「こちらのお客様は、辛さレベル100をご注文されてから、ずっとお話しになりませんの」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「置かれた朱色の札は要注意の『激辛ターリー』でございます。味方と並べて『調合』いたしますと、前の横3マスをまとめて焼き払ってまいります」',
        showcaseCards: ['spicy_thali'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「横に並ぶと危ないですね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「はい。こちらも横一列に固まらないよう配置を散らすか、『水を飲みすぎて味覚が死んだ客』で強化を封じるのがよろしいでしょう。お隣の相棒を押し出して『調合』を不発にする手もございます」',
        showcaseCards: ['water_drinker', 'fukujinzuke'],
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（無言の客、コップのラッシーを一口だけ飲み、盤面を指さす）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。打ちましょう」',
      },
    ],
    epilogue: [
      {
        speaker: '無言の客',
        kind: 'opponent',
        text: '「…………」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（無言の客、静かに頷くと、卓上の木札を丁寧に仕舞い、また真っ赤な皿を見つめ始める）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「勝ちました。……あの、お水、お持ちしましょうか」',
      },
      {
        speaker: '無言の客',
        kind: 'opponent',
        text: '「…………」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お気遣いなく。お水を飲みすぎますと、味覚が死んでしまいますので」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「そういう問題なんですか」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ところで、厨房の近くからミズノ様のお声が聞こえておりますよ。ずいぶん長いこと召し上がっていらっしゃるようです」',
      },
    ],
  },

  {
    id: 7,
    arc: 'exp02',
    arcEpisodeNum: 3,
    numeral: '第三話',
    title: '二日目の鍋と、おかわり無料',
    opponentName: '長風呂客・ミズノ',
    opponentShort: 'ミズノ',
    themeSummary: '要注意『二日目の鍋』同列2マス制圧・引き寄せ・列ずらし',
    scene: 'curry_counter',
    sceneLabel: '厨房前のカウンター席',
    cpuPicks: ['second_day_pot', 'burnt_onion', 'big_naan'],
    cpuDifficulty: 'story3',
    playerDraftPool: [
      'free_naan',
      'fukujinzuke',
      'rakkyo',
      'garam_masala',
      'school_corridor',
      'wrong_ratio',
      'instant_coffee',
      'empty_retort',
      'big_naan',
    ],
    recommendedCards: ['free_naan', 'fukujinzuke', 'garam_masala'],
    draftHint: '『ナンおかわり無料に釣られた客』で引き寄せるか『福神漬け』『ガラムマサラ』で攻略',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（厨房の前のカウンター席。テーブルの上に巨大なナンが何枚も積まれている）',
        eventArt: {
          src: 'assets/story/curry-ep3-naan-mountain.jpg',
          alt: '厨房前カウンターで山積みのナンを前に座るミズノと奥の寸胴鍋と二日目の鍋の木札',
        },
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「……おい兄ちゃん。さっきからナンが止まらねえんだよ」',
        eventArt: {
          src: 'assets/story/curry-ep3-naan-mountain.jpg',
          alt: '厨房前カウンターで山積みのナンを前に座るミズノと奥の寸胴鍋と二日目の鍋の木札',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「ミズノさん、お風呂はどうしたんですか」',
        eventArt: {
          src: 'assets/story/curry-ep3-naan-mountain.jpg',
          alt: '厨房前カウンターで山積みのナンを前に座るミズノと奥の寸胴鍋と二日目の鍋の木札',
        },
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「湯上がりにちょっと寄ったら『ナンおかわり無料』って書いてあってな。気づいたら6枚目だ。……まあいい、生ハームの借りをここで返してやる」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ミズノ、朱色の木札を卓に置く。『二日目の鍋』）',
        showcaseCards: ['second_day_pot'],
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「これを見ろ。『二日目の鍋』だ。一歩も動かねえ代わりに、正面2マス先まで撃ち抜いてくる。しかも隣に『鍋の底で焦げた玉ねぎ』を置けば、カチカチの要塞だ」',
        showcaseCards: ['second_day_pot', 'burnt_onion'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「鍋が動かないのは普通ですね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『二日目の鍋』は正面の列に居座りますと非常に厄介でございます」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ただ、動けないということは、一度列をずらしてしまえば手出しができません。『ナンおかわり無料に釣られた客』で前へ引きずり出すか、別列から回り込んでみてください」',
        showcaseCards: ['free_naan', 'garam_masala'],
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「おい女将、また人の構築の弱点を喋りやがって。……いいからかかってこい、兄ちゃん。7枚目のナンが焼き上がる前に終わらせてやる」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました」',
      },
    ],
    epilogue: [
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「うわ、鍋が引きずり出された。……いや待て、焦げた玉ねぎまで落とされたじゃねえか」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「動けないと、位置を動かされたときが大変ですね」',
      },
      {
        speaker: 'ミズノ',
        kind: 'opponent',
        text: '「チッ……まあいい。ちょうど7枚目のナンが来たからな。俺はもうちょっとここにいるわ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ミズノ、巨大なナンをちぎり始める）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……厨房の奥、まだ誰かいますね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「当館の『まかない係』でございます。ずっと昔から、大鍋を混ぜ続けていらっしゃいますの」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「よろしければ、最後にもう一局いかがでしょう。まかない場の看板札をご覧にいれます」',
      },
    ],
  },

  {
    id: 8,
    arc: 'exp02',
    arcEpisodeNum: 4,
    numeral: '第四話',
    title: 'カレーになれば話は別',
    opponentName: 'まかない係',
    opponentShort: 'まかない係',
    themeSummary: '総まとめ・カレー変身阻止とらっきょう特効の駆け引き',
    scene: 'curry_kitchen',
    sceneLabel: '湯気立ち込める厨房の最奥',
    cpuPicks: ['turmeric_rice', 'turmeric', 'wrong_ratio'],
    cpuDifficulty: 'story4',
    playerDraftPool: [
      'rakkyo',
      'hard_rice',
      'fukujinzuke',
      'water_drinker',
      'garam_masala',
      'empty_retort',
      'instant_coffee',
      'free_naan',
      'school_corridor',
    ],
    recommendedCards: ['rakkyo', 'hard_rice', 'fukujinzuke'],
    draftHint: '『硬い米』『福神漬け』で変身阻止、または『らっきょう』の特効4ダメで撃破',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（厨房の最奥。壁の向こうは霧のように白く霞み、広さが分からない。巨大な寸胴鍋の前で、輪郭が淡く光る人物が静かにお玉を回している）',
        eventArt: {
          src: 'assets/story/curry-ep4-makanai-chef.jpg',
          alt: '湯気の立ち込める厨房の最奥で巨大な寸胴鍋を混ぜるまかない係と隣り合う2枚の木札、一礼する女将',
        },
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「……よく来たね。腹は減っているか」',
        eventArt: {
          src: 'assets/story/curry-ep4-makanai-chef.jpg',
          alt: '湯気の立ち込める厨房の最奥で巨大な寸胴鍋を混ぜるまかない係と隣り合う2枚の木札、一礼する女将',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「少しだけ」',
        eventArt: {
          src: 'assets/story/curry-ep4-makanai-chef.jpg',
          alt: '湯気の立ち込める厨房の最奥で巨大な寸胴鍋を混ぜるまかない係と隣り合う2枚の木札、一礼する女将',
        },
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「そうか。なら、うちの看板を出そう」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（まかない係、2枚の木札を並べて置く。『ターメリックライス』と『ターメリック』）',
        showcaseCards: ['turmeric_rice', 'turmeric'],
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「『ターメリックライス』単体は、まあ、ただの黄色いご飯だ。だがな――」',
        showcaseCards: ['turmeric_rice'],
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「『カレーになれば話は別』だ」',
        showcaseCards: ['turmeric_rice', 'turmeric'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『ターメリックライス』は味方と隣り合って『調合』いたしますと、HPが最大6まで上がり、隣接3ダメージを放つ『カレー』へ変身いたします」',
        showcaseCards: ['turmeric_rice'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「特に『ターメリック』が隣にございますと、変身と同時にHP6まで全回復いたしますの。お気を付けくださいませ」',
        showcaseCards: ['turmeric_rice', 'turmeric'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「ご飯と粉が並ぶと、急に強くなるんですね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「変身する前に『スプーンが曲がるほど硬い米』や『福神漬けの赤すぎる汁』で『調合』を止めることもできますし、もし変身されても『らっきょうを最後まで残す人』なら4ダメージがよく通ります」',
        showcaseCards: ['hard_rice', 'rakkyo'],
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「さて、止めるか、変身させてから食べるか。好きに選んでくれ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。まずはドラフトからですね」',
      },
    ],
    epilogue: [
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「……見事だな。カレーになっても、あるいはなる前でも、きっちり捌かれた」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「らっきょうと福神漬けが頼もしかったです」',
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「付け合わせを侮る客は、だいたい二日目の鍋に沈むからな。……さて、一局済んだところだ。一杯食べていくか」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（まかない係、大鍋から白い皿へカレーをよそい、カウンターへ差し出す）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「いただきます」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（主人公、一口食べる）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「…………」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……普通のカレーですね。おいしいです」',
      },
      {
        speaker: 'まかない係',
        kind: 'opponent',
        text: '「だろう。明日になれば二日目の鍋になる。もっと味が染みるぞ」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お水とお代わりもご用意しております。ごゆっくりお召し上がりくださいませ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……じゃあ、明日も食堂に来ます」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（厨房の湯気がゆっくりと画面を覆う。お玉が鍋を混ぜる音だけが一定のリズムで響く）',
        mood: 'dark',
      },
      {
        speaker: null,
        kind: 'finale',
        text: '―― 第2弾ストーリー『カレーになれば話は別』 完 ――',
        mood: 'finale',
      },
    ],
  },

  // =========================================================================
  // 第3弾 格ゲー編ストーリー『連繋の稽古場 — COMBO DOJO』（全4話）
  // Source of truth: story-combo-script-v1.md
  // すべてのセリフ・ト書きは脚本正本と完全一致。勝手な改変・追加禁止。
  // =========================================================================
  {
    id: 9,
    arc: 'exp03',
    arcEpisodeNum: 1,
    numeral: '第一話',
    title: 'でもどっかで撃たなきゃじゃん',
    opponentName: '常連客・オヌキ',
    opponentShort: 'オヌキ',
    themeSummary: '新キーワード『連繋』の基本（始動マーク→別味方で追撃）',
    scene: 'combo_entrance',
    sceneLabel: '大広間の奥・稽古場',
    cpuPicks: ['misunderstood_okizeme', 'one_frame_chance', 'coin_stack_spectator'],
    cpuDifficulty: 'story1',
    playerDraftPool: [
      'unblockable_claim',
      'chair_scrape_sound',
      'jab_spam_man',
      'one_frame_chance',
      'forgotten_combo_finger',
      'misunderstood_okizeme',
      'lever_mash_time',
      'cabinet_ashtray',
      'coin_stack_spectator',
    ],
    recommendedCards: ['unblockable_claim', 'chair_scrape_sound', 'one_frame_chance'],
    draftHint: '始動役（『ガード不能連携』『椅子を引く音』）＋追撃役（『1フレ勝機』『昔のコンボ』）で連繋を体験',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（大広間の奥。畳の上にアーケード筐体が並び、電子音が小さく鳴っている）',
        eventArt: {
          src: 'assets/story/combo-ep1-onuki.jpg',
          alt: '畳の大広間に並んだアーケード筐体と100円玉の山、笑顔で木札を並べるオヌキと奥に控える女将',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「……宿の中にゲームセンターがあるんですね」',
        eventArt: {
          src: 'assets/story/combo-ep1-onuki.jpg',
          alt: '畳の大広間に並んだアーケード筐体と100円玉の山、笑顔で木札を並べるオヌキと奥に控える女将',
        },
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「当館の『稽古場』でございます。格闘ゲームがお好きなお客様が、いつの間にか筐体を持ち込まれまして」',
        eventArt: {
          src: 'assets/story/combo-ep1-onuki.jpg',
          alt: '畳の大広間に並んだアーケード筐体と100円玉の山、笑顔で木札を並べるオヌキと奥に控える女将',
        },
      },
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「おっ、新入りじゃん！ ちょうどいい、そこに100円玉積んで座りなよ。いや、無料なんだけどさ」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「無料なのに積むんですか」',
      },
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「気持ちの問題だよ。いいか、ここは『連繋』の稽古場だ。1発当てて終わりじゃつまんないだろ？ 誰かで触って、別の味方で繋ぐんだよ！」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『連繋』は、敵にダメージや押し出しを与えると『連繋マーク』が付き、別の味方が『連繋』持ちの技で追撃すると追加効果が発動する仕組みでございます」',
      },
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「ちなみに俺の理論だと、ハイリスクな無敵技なんてあったら撃っちゃうから、最初から無いほうが強いんだよな」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「撃たなければいいんじゃないですか」',
      },
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「でもどっかで撃たなきゃじゃん！ ほら、理屈はいいから『起き攻めの概念を誤解している客』で突っ込むぜ。この連繋は見えまい！」',
        showcaseCards: ['misunderstood_okizeme', 'one_frame_chance'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お客様も、まずは誰か1体で攻撃してマークを付け、次の手番で別の味方から追撃する流れをお試しくださいませ」',
        showcaseCards: ['chair_scrape_sound', 'one_frame_chance'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。繋いでみます」',
      },
    ],
    epilogue: [
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「うわー、綺麗に繋がったな！ なんか負けた！ 今のはちょっと『負けたあとに椅子を引く音』が出ちゃったよ」',
        showcaseCards: ['chair_scrape_sound'],
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（オヌキ、本当に丸椅子をギィと後ろに引く）',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「いい音ですね」',
      },
      {
        speaker: 'オヌキ',
        kind: 'opponent',
        text: '「だろ？ ……おっ、あっちの席でトキドウが定規出して待ってるぜ。あいつ、顔が怖くて早口だけど根は真面目だから、相手してやってよ」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お見事でございました。次のお席は、距離感に厳しいお客様でございます」',
      },
    ],
  },

  {
    id: 10,
    arc: 'exp03',
    arcEpisodeNum: 2,
    numeral: '第二話',
    title: '距離42センチと、意図は何なの',
    opponentName: '理詰めの客・トキドウ',
    opponentShort: 'トキドウ',
    themeSummary: '要注意2枚の圧と『連繋マークは逃げても消えない』ルールの体験',
    scene: 'combo_ruler',
    sceneLabel: '稽古場・隣の筐体',
    cpuPicks: ['yukkuri_fast', 'forgotten_combo_finger', 'bad_footsies'],
    cpuDifficulty: 'story2',
    playerDraftPool: [
      'corner_freeze',
      'failed_throw_tech',
      'lever_mash_time',
      'one_frame_chance',
      'jab_spam_man',
      'chair_scrape_sound',
      'unblockable_claim',
      'misunderstood_okizeme',
      'bad_footsies',
    ],
    recommendedCards: ['corner_freeze', 'failed_throw_tech', 'one_frame_chance'],
    draftHint: '『画面端で固まるだけの時間』で早口を引き寄せて『右手』『1フレ勝機』で撃破。位置入替も有効',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（隣の筐体。眼鏡をかけた男が、定規で自分の目と盤面の距離を測りながら、妙に怖い顔でこちらを睨んでいる）',
        eventArt: {
          src: 'assets/story/combo-ep2-tokidou.jpg',
          alt: '筐体の前で鋭い真顔のまま木の定規で距離を測り、朱色の木札を構えるトキドウ',
        },
      },
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「……距離、42センチ。湿度、適正。俺は強い、俺は強い。よし、始めようか」',
        eventArt: {
          src: 'assets/story/combo-ep2-tokidou.jpg',
          alt: '筐体の前で鋭い真顔のまま木の定規で距離を測り、朱色の木札を構えるトキドウ',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「こんにちは。……ずいぶん怖い顔ですね」',
        eventArt: {
          src: 'assets/story/combo-ep2-tokidou.jpg',
          alt: '筐体の前で鋭い真顔のまま木の定規で距離を測り、朱色の木札を構えるトキドウ',
        },
      },
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「気合の表れだ。さっそく盤面の話をするが、君は『後ろへ下がれば連繋は切れる』と思っていないか？」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「下がったら切れるんじゃないんですか」',
      },
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「甘い。一度付いた『連繋マーク』は、いくら移動して逃げても消えない。俺が『昔のコンボを覚えていない指』で押し出してマークを付け、次に『ゆっくりしていってね（早口）』で射程2から撃ち抜く。完全な理論値だ」',
        showcaseCards: ['forgotten_combo_finger', 'yukkuri_fast'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「仰るとおり、『連繋マーク』は消費されるか解除されるまで盤面に残りますの。朱色の要注意札が2枚ございますので、射程とマークの位置にはお気を付けください」',
        showcaseCards: ['forgotten_combo_finger', 'yukkuri_fast'],
      },
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「さあ、ゆっくりしていってねゆっくりしていってね。早口だがフレーム消費の一環だ」',
        showcaseCards: ['yukkuri_fast'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。逃げるだけじゃだめなんですね」',
      },
    ],
    epilogue: [
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「……待て。今の手、意図は何なの？ マークを残したまま、追撃役の方を先に落とすなんて……」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「マークが付いていても、追撃する人がいなければ大丈夫かと思いまして」',
      },
      {
        speaker: 'トキドウ',
        kind: 'opponent',
        text: '「ぐっ……定規の目盛りが1ミリずれていたか。もう一度、最初から計算し直してくる」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（トキドウ、定規を懐にしまって早足で去る）',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「追撃役を先に処理するのも立派な対策でございます。ただ、次のお客様は『マークそのものを消す・逆用する』達人でいらっしゃいますよ」',
      },
    ],
  },

  {
    id: 11,
    arc: 'exp03',
    arcEpisodeNum: 3,
    numeral: '第三話',
    title: '稽古場五神と、真顔の「是非」',
    opponentName: '稽古場五神・ハイタ',
    opponentShort: 'ハイタ',
    themeSummary: '格ゲー編の対策札4種（即消去・解除・特効・反撃）の役割体験',
    scene: 'combo_fivegods',
    sceneLabel: '稽古場の奥・赤い座布団',
    cpuPicks: ['crow_pigeon_turf', 'bgm_only_listener', 'crouching_mp'],
    cpuDifficulty: 'story3',
    playerDraftPool: [
      'dead_button_stick',
      'corner_freeze',
      'failed_throw_tech',
      'jab_spam_man',
      'cabinet_ashtray',
      'chair_scrape_sound',
      'misunderstood_okizeme',
      'unblockable_claim',
      'bad_footsies',
    ],
    recommendedCards: ['jab_spam_man', 'failed_throw_tech', 'cabinet_ashtray'],
    draftHint: '対策陣形には『弱パンチ連打』『投げ抜け失敗の右手』『対戦台の灰皿』の素打点で押す手も有効',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（稽古場の奥。ボタンが1個取れたアケコンを膝に乗せた男が、ヘッドホンを首にかけて待っている）',
        eventArt: {
          src: 'assets/story/combo-ep3-haita.jpg',
          alt: '赤い座布団に胡坐をかき、壊れたアケコンを膝に乗せてヘッドホンを首にかけたハイタと藍色の対策札・灰皿',
        },
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「おう、トキドウ倒したんか？ ワイは稽古場五神の一人、ハイタや。まあ、あとの四人が誰なんかは諸説あるけどな」',
        eventArt: {
          src: 'assets/story/combo-ep3-haita.jpg',
          alt: '赤い座布団に胡坐をかき、壊れたアケコンを膝に乗せてヘッドホンを首にかけたハイタと藍色の対策札・灰皿',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「五神なのに諸説あるんですか」',
        eventArt: {
          src: 'assets/story/combo-ep3-haita.jpg',
          alt: '赤い座布団に胡坐をかき、壊れたアケコンを膝に乗せてヘッドホンを首にかけたハイタと藍色の対策札・灰皿',
        },
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「昔の全国大会の話したら長なるから割愛するけど、お前さっきから気持ちよう『連繋』決めてるらしいな。ワイの前ではそうはいかへんで」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ハイタ様は対策札の使い手でございます。『カラスとハトの縄張り争い』はマークが付いた瞬間に消し去り、『格ゲーのBGMだけ聴く人』は味方のマークを解除してまいります」',
        showcaseCards: ['crow_pigeon_turf', 'bgm_only_listener'],
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「それだけやないで。『昇竜拳を出そうとしてしゃがみ中P』に連繋撃ってみい。2ダメージの反撃飛んでくるで。まあ、本当は対空出そうとしてミスっただけなんやけどな」',
        showcaseCards: ['crouching_mp'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「ミスなのに強いんですね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「お相手の対策札は強力ですが、こちらも『アケコンのボタンが1個死んでる』で連繋持ちを狩ったり、連繋に頼らない素の打点が高い札で戦えば崩せますよ」',
        showcaseCards: ['dead_button_stick', 'jab_spam_man'],
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「へっ、ワイの対策陣形破れるかな？ 音楽聴きながら相手したるわ！」',
      },
    ],
    epilogue: [
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「ぐわっ、連繋捨てて弱パンチ連打だけで押し切られた！ 対策札の意味あらへんやん！」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「普通に殴るのも大事ですね。……また、この編成で対戦しませんか」',
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「…………是非」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ハイタ、まったく思っていなさそうな真顔で答える）',
      },
      {
        speaker: 'ハイタ',
        kind: 'opponent',
        text: '「まあええ、その調子やったら一番奥の『ウメバラ』さんと打っても面白いんちゃうか。あの人、昔話より哲学長いから覚悟しいや」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「はい。最奥の筐体に、当館で一番長くレバーを握っていらっしゃるお客様がお待ちでございます」',
      },
    ],
  },

  {
    id: 12,
    arc: 'exp03',
    arcEpisodeNum: 4,
    numeral: '第四話',
    title: '背水の連繋、ただ勝つだけじゃだめなんだ',
    opponentName: '伝説の常連・ウメバラ',
    opponentShort: 'ウメバラ',
    themeSummary: '総まとめボス戦・要注意『擬音』4ダメ連繋と総合対策の実践',
    scene: 'combo_innermost',
    sceneLabel: '稽古場の最奥',
    cpuPicks: ['onomatopoeia_gamer', 'unblockable_claim', 'failed_throw_tech'],
    cpuDifficulty: 'story4',
    playerDraftPool: [
      'crow_pigeon_turf',
      'bgm_only_listener',
      'dead_button_stick',
      'crouching_mp',
      'one_frame_chance',
      'yukkuri_fast',
      'lever_mash_time',
      'jab_spam_man',
      'unblockable_claim',
    ],
    recommendedCards: ['bgm_only_listener', 'crouching_mp', 'dead_button_stick'],
    draftHint: '『BGMだけ聴く人』でマーク解除、『しゃがみ中P』で反撃、または『アケコン』で擬音を先撃破',
    battleFirst: 'A',
    intro: [
      {
        speaker: null,
        kind: 'narration',
        text: '（稽古場の最奥。他の筐体より少しだけ静かな一角に、一人の男が姿勢よく座っている）',
        eventArt: {
          src: 'assets/story/combo-ep4-umebara.jpg',
          alt: '薄暗い稽古場の最奥で淡く光る筐体と1列に並んだ100円玉、浴衣姿のウメバラと朱色の木札、背後で深く一礼する女将',
        },
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「……よく来たね。音は聞いていたよ。いい『連繋』の音だった」',
        eventArt: {
          src: 'assets/story/combo-ep4-umebara.jpg',
          alt: '薄暗い稽古場の最奥で淡く光る筐体と1列に並んだ100円玉、浴衣姿のウメバラと朱色の木札、背後で深く一礼する女将',
        },
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「あなたがウメバラさんですか」',
        eventArt: {
          src: 'assets/story/combo-ep4-umebara.jpg',
          alt: '薄暗い稽古場の最奥で淡く光る筐体と1列に並んだ100円玉、浴衣姿のウメバラと朱色の木札、背後で深く一礼する女将',
        },
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「ああ。俺も14歳の頃は、ただ勝ちたいだけで盤面を叩いていた時期があってね。でも、あるとき気づいたんだ。『ただ勝つだけじゃだめなんだ』って」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「そうなんですか」',
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「勝ったときほど、俺はチャレンジャーだと思い込むようにしている。画面端で体力が残り1になってから――背水の逆転を狙うのが、一番面白い」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（ウメバラ、朱色の木札を静かに卓へ置く。『擬音しか言わない格ゲーマー』）',
        showcaseCards: ['onomatopoeia_gamer'],
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「……『ドォン』で触って、『バチィッ』で締める。言葉は要らない」',
        showcaseCards: ['onomatopoeia_gamer'],
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「さっきまでたくさん喋っていたのに、急に擬音なんですね」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「『擬音しか言わない格ゲーマー』は要注意札でございます。マークが付いたお相手に追撃いたしますと、射程2から4ダメージを一気に叩き込んでまいります」',
        showcaseCards: ['onomatopoeia_gamer'],
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「ここまでお学びになった『格ゲーのBGMだけ聴く人』でマークを消すもよし、『昇竜拳を出そうとしてしゃがみ中P』で反撃を待つもよし、『アケコンのボタンが1個死んでる』で先に狩るもよしでございます」',
        showcaseCards: ['bgm_only_listener', 'crouching_mp', 'dead_button_stick'],
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「対策はすべて見えている。そのうえで、俺の連繋を通す。……さあ、一局願おうか」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「わかりました。お願いします」',
      },
    ],
    epilogue: [
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「……お見事。マークを綺麗に捌かれたな」',
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「いや、俺がこれだけボコられるのは本当にやばい。この札、戦後出た札で一番弱いんじゃないか……」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「いいえ、お客様のお腕前でございます」',
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「はは、手厳しいな女将は。……ところで君、そろそろ宿の他の部屋も回ってみたらどうだ。忘れ物室の方に、ずいぶん変な名前の札が溜まっているらしい」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「忘れ物室ですか」',
      },
      {
        speaker: '女将',
        kind: 'okami',
        text: '「はい。お客様が置いていかれた札や、いつの間にか紛れ込んだ札を保管しておりますの。お疲れでしょうから、まずは冷たい麦茶でもどうぞ」',
      },
      {
        speaker: null,
        kind: 'narration',
        text: '（女将が麦茶を差し出す。ウメバラが静かに筐体のレバーを1回だけ回し、カチッと小気味よい音が響く）',
      },
      {
        speaker: 'ウメバラ',
        kind: 'opponent',
        text: '「……またいつでも、100円玉を積みに来てくれ。無料だがね」',
      },
      {
        speaker: '主人公',
        kind: 'protagonist',
        text: '「はい。また来ます」',
      },
      {
        speaker: null,
        kind: 'finale',
        text: '―― 第3弾ストーリー『連繋の稽古場 — COMBO DOJO』 完 ――',
        mood: 'finale',
      },
    ],
  },
];

/**
 * 第2話 対戦中（12R侵食予告タイミング＝第11巡開始時）に1回だけ出す女将の警告吹き出し文言（v1.8）
 */
export const EP2_EROSION_WARNING_TEXT =
  '「次の12ラウンド目から、両端の最後列で『侵食』が始まり毎巡1ダメージが入ります。上のゲージと斜線の予告をご覧ください」';

export function getStoryEpisode(id: number): StoryEpisode | undefined {
  return STORY_EPISODES.find((ep) => ep.id === id);
}

export function getStoryEpisodesByArc(arc: StoryArcId): StoryEpisode[] {
  return STORY_EPISODES.filter((ep) => ep.arc === arc);
}

export function getStoryArcMeta(arc: StoryArcId): StoryArcMeta {
  return STORY_ARCS.find((a) => a.id === arc) ?? STORY_ARCS[0];
}

export function getEpisodeUnlockHint(ep: StoryEpisode): string {
  if (ep.id <= 1) return '';
  const prev = getStoryEpisode(ep.id - 1);
  if (!prev) return `第${ep.id - 1}話クリアで解放`;
  if (prev.arc !== ep.arc) {
    const prevArc = getStoryArcMeta(prev.arc);
    return `${prevArc.badge}${prev.numeral}クリアで解放`;
  }
  return `${prev.numeral}クリアで解放`;
}

export function isEpisodeUnlocked(episodeId: number, clearedEpisodes: number[]): boolean {
  if (episodeId <= 1) return true;
  return clearedEpisodes.includes(episodeId - 1);
}
