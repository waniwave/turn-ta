import type { CpuDifficulty, Side } from '../types.ts';

export type StorySceneId = 'entrance' | 'bath' | 'hall' | 'annex';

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
];

/**
 * 第2話 対戦中（12R侵食予告タイミング＝第11巡開始時）に1回だけ出す女将の警告吹き出し文言（v1.8）
 */
export const EP2_EROSION_WARNING_TEXT =
  '「次の12ラウンド目から、両端の最後列で『侵食』が始まり毎巡1ダメージが入ります。上のゲージと斜線の予告をご覧ください」';

export function getStoryEpisode(id: number): StoryEpisode | undefined {
  return STORY_EPISODES.find((ep) => ep.id === id);
}

export function isEpisodeUnlocked(episodeId: number, clearedEpisodes: number[]): boolean {
  if (episodeId <= 1) return true;
  return clearedEpisodes.includes(episodeId - 1);
}
