import type { GameAction, GameState } from '../types.ts';
import { createInitialState } from '../engine/reducer.ts';
import { buildChallengeState } from '../challenges/engine.ts';

export interface TutorialLesson {
  id: string;
  order: number;
  title: string;
  badge: string;
  category: '基本ルール' | '実戦戦術' | 'エキスパンション';
  summary: string;
  keyPoints: string[];
  introSpeaker: string;
  introText: string;
  goalText: string;
  successText: string;
  /** Optional hint shown if player clicks "ヒント" */
  hintText: string;
  buildState: () => GameState;
  /** Returns true when the lesson objective has been achieved */
  isCompleted: (nextState: GameState, lastAction: GameAction) => boolean;
}

export const TUTORIAL_LESSONS: TutorialLesson[] = [
  {
    id: 'draft',
    order: 1,
    title: 'ドラフトの極意',
    badge: '第1課',
    category: '基本ルール',
    summary: '共有プール9枚から交互に3枚ずつ獲得。相手の要注意札を見て対策札を取ろう。',
    keyPoints: [
      '共有プール9枚は両軍共通・完全公開。相手のピックは太い朱枠と「相手」ハンコで表示される。',
      'ドラフト先手はバトル後攻、ドラフト後手はバトル先攻（配置後出し）になる。',
      '競技抽選では要注意札は最大2枚まで、対応する対策札が必ずプールに含まれる。',
    ],
    introSpeaker: '女将',
    introText:
      '「相手が朱色の要注意札『宝石をちりばめた生ハーム』を先取りいたしました。プールの中から、生ハームを引き寄せられる対策札『ワニ（本物）』を選んで獲得してみましょう」',
    goalText: 'プールから『ワニ（本物）』をクリックして獲得する（他の札でも学習可）',
    successText:
      '見事です！相手のピックを見て対策札を選ぶのがドラフトの要。ホバーで右パネルの効果・移動範囲・射程をいつでも確認できます。',
    hintText: 'プールにある『ワニ（本物）』をクリックし、右下の「この札を取る」を押しましょう。',
    buildState: () => {
      const base = createInitialState({
        mode: 'cpu',
        expansionIds: ['exp01'],
        fixedPool: ['ham', 'wani', 'sokudo', 'kisei', 'celebu', 'dangan', 'nafuda', 'karaage', 'neko'],
        battleFirst: 'A',
        seed: 101,
      });
      // Pre-apply opponent's first pick ('ham') so player immediately gets to counter-pick!
      return {
        ...base,
        pool: base.pool.filter((id) => id !== 'ham'),
        picks: { A: [], B: ['ham'] },
        pickTurn: 'A',
        log: ['【講座1：ドラフト】相手が「宝石をちりばめた生ハーム」を獲得。対策札を選ぼう！'],
      };
    },
    isCompleted: (nextState, lastAction) =>
      lastAction.type === 'DRAFT_PICK' && nextState.picks.A.length >= 1,
  },
  {
    id: 'place',
    order: 2,
    title: '初期配置と完全公開の控え',
    badge: '第2課',
    category: '基本ルール',
    summary: '選んだ3枚のうち2体を自陣最後列へ配置し、残り1体を「控え」に温存しよう。',
    keyPoints: [
      '初期配置は自陣最後列の3マスのみ。選んだ3体のうち2体だけを盤面に出す。',
      '盤面に出さなかった1体は完全公開の「控え」となり、試合中に1手番使って出撃できる。',
      'バトル先攻は相手の配置を見てから後出しで配置できるため、有利な縦列に合わせよう。',
    ],
    introSpeaker: '女将',
    introText:
      '「相手はすでに2体を配置し、1体を控えに回しました。お手元の3枚から2体を最後列（A5〜C5）へ配置し、配置完了を押してみましょう」',
    goalText: '自陣最後列に2体を配置して「配置完了」を押す',
    successText:
      '配置完了です！残った1体は左の自軍番付パネルに「控え」として待機し、好きなタイミングで出撃できます。',
    hintText: '下のトレイから札を2枚選んで最後列の空きマスに置き、「配置完了」を押します（「おまかせ」も可）。',
    buildState: () => {
      const base = createInitialState({
        mode: 'cpu',
        expansionIds: ['exp01'],
        fixedPool: ['ham', 'wani', 'sokudo', 'kisei', 'celebu', 'dangan', 'nafuda', 'karaage', 'neko'],
        battleFirst: 'A',
        seed: 102,
      });
      return {
        ...base,
        phase: 'place',
        pool: [],
        picks: { A: ['wani', 'celebu', 'dangan'], B: ['ham', 'sokudo', 'nafuda'] },
        placeTurn: 'A',
        reserve: { A: null, B: 'nafuda' },
        reserves: { A: [], B: ['nafuda'] },
        units: [
          {
            uid: 'b1',
            cardId: 'ham',
            side: 'B',
            x: 0,
            y: 0,
            hp: 4,
            maxhp: 4,
            charged: false,
            sealed: 0,
            moveLock: 0,
            centerCount: 0,
          },
          {
            uid: 'b2',
            cardId: 'sokudo',
            side: 'B',
            x: 1,
            y: 0,
            hp: 3,
            maxhp: 3,
            charged: false,
            sealed: 0,
            moveLock: 0,
            centerCount: 0,
          },
        ],
        log: ['【講座2：初期配置】3枚のうち2体を最後列に配置しよう（残り1体は控え）'],
      };
    },
    isCompleted: (nextState, lastAction) =>
      lastAction.type === 'COMMIT_PLACEMENT' && nextState.phase === 'battle',
  },
  {
    id: 'reserve',
    order: 3,
    title: '控え出撃のタイミング',
    badge: '第3課',
    category: '基本ルール',
    summary: '控えを残したまま盤面が全滅すると即敗北！早めの出撃で戦線を繋ごう。',
    keyPoints: [
      '自分の手番に1手番消費して、控えを自陣最後列の空きマスへ出撃できる（出撃ターンは行動不可）。',
      '控えを残したまま盤面の駒が全滅すると、その場で敗北となる重要ルールに注意！',
      '最後列3マスがすべて埋まっている場合は出撃不可。侵食発生中でも出撃自体は可能。',
    ],
    introSpeaker: '女将',
    introText:
      '「盤面のドクタームは残りHP1。次の敵手番で倒されると控えが残っていても全滅負けになります！いま控えの『書き込み規制』を最後列に出撃させ、次の手番で反撃して勝利しましょう」',
    goalText: '控えの『書き込み規制』を出撃させ、敵を撃破して勝利する',
    successText:
      'お見事！控えを適切なタイミングで盤面に出すことで、全滅敗北を防ぎつつ反撃の切り札にできます。',
    hintText: '左の自軍パネル（または盤面下）の控え『書き込み規制』をクリック→青緑の最後列マスへ出撃→次手番で敵に2ダメージ！',
    buildState: () =>
      buildChallengeState({
        id: 'tut-reserve',
        packId: 'exp01',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp01'],
        title: '講座3：控え出撃',
        difficulty: 'novice',
        theme: '控え出撃',
        maxPlayerMoves: 2,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp01'],
          reserve: { A: 'kisei', B: null },
          units: [
            { uid: 'a1', cardId: 'doctor', side: 'A', x: 1, y: 3, hp: 1 },
            { uid: 'b1', cardId: 'ishi', side: 'B', x: 1, y: 2, hp: 2 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A',
  },
  {
    id: 'erosion',
    order: 4,
    title: '侵食ペナルティと押し出し',
    badge: '第4課',
    category: '実戦戦術',
    summary: '第12巡から盤面が外側から段階的に侵食！押し出しで敵を侵食マスへ送り込もう。',
    keyPoints: [
      '第12巡：最後列に侵食-1 → 第14巡：2列目まで侵食-1 → 第16巡：全マス侵食-1 → 第18巡：全マス侵食-2。',
      '侵食ダメージは毎巡終了時（後攻の手番終了時）に両軍同時に入る。宿の結界では防げない。',
      '押し出し・引き寄せ・位置入れ替えで相手を侵食マスへ押し込むのは強力な勝ち筋！',
    ],
    introSpeaker: '女将',
    introText:
      '「ただいま第12巡・後攻の手番。この手番が終わると最後列に『侵食-1』が入ります。目の前のHP2の敵を『ターマー』で1ダメ＋押し出しし、最後列の侵食で仕留めましょう」',
    goalText: '『ターマー』の技で敵を最後列(y=0)へ押し出し、侵食で勝利する',
    successText:
      '完璧です！左パネルの侵食ゲージで次の侵食段階と残り巡数を常に把握し、位置干渉を活かしましょう。',
    hintText: '『アイロボットとセレブ婚したターマー』を選び、「技」で正面の敵を攻撃＋押し出ししましょう。',
    buildState: () =>
      buildChallengeState({
        id: 'tut-erosion',
        packId: 'exp01',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp01'],
        title: '講座4：侵食',
        difficulty: 'novice',
        theme: '侵食決着',
        maxPlayerMoves: 1,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp01'],
          round: 12,
          turnParity: 'second',
          units: [
            { uid: 'a1', cardId: 'celebu', side: 'A', x: 1, y: 2, hp: 5 },
            { uid: 'b1', cardId: 'kisei', side: 'B', x: 1, y: 1, hp: 2 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A',
  },
  {
    id: 'threats',
    order: 5,
    title: '要注意と対策札の切り札',
    badge: '第5課',
    category: '実戦戦術',
    summary: '高HPの要注意札「マープ」に対して、対策札「相当老」のHP6以上特効4ダメージを決めよう。',
    keyPoints: [
      '朱色地の「要注意カード」は強力だが、必ず弱点と対応する「対策カード」が存在する。',
      '「相当老」は現在HP6以上の敵に4ダメージ！先に削ってHP5以下にすると2ダメージに下がるので順番が重要。',
      '敵駒をクリックすると、相手の攻撃範囲・移動範囲（脅威範囲）を盤面上で確認できる。',
    ],
    introSpeaker: '女将',
    introText:
      '「目の前にHP6の要注意札『マープ』が立ちはだかっています。先に『書き込み規制』で削ると相当老のHP6特効が消えてしまいます。まずは『相当老』で4ダメージを叩き込み、次手で仕留めましょう」',
    goalText: '『相当老』の特効(4ダメ)→『書き込み規制』(2ダメ)の順でマープを撃破する',
    successText:
      '素晴らしい手順です！ダメージ予測バッジを見れば特効や軽減の有無が一目でわかります。',
    hintText: '1手目は正面の『相当老』で4ダメージ、2手目に『書き込み規制』で残りHP2を削り切りましょう。',
    buildState: () =>
      buildChallengeState({
        id: 'tut-threats',
        packId: 'exp01',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp01'],
        title: '講座5：要注意と対策',
        difficulty: 'beginner',
        theme: '要注意撃破',
        maxPlayerMoves: 2,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp01'],
          units: [
            { uid: 'a1', cardId: 'soutou', side: 'A', x: 1, y: 2, hp: 3 },
            { uid: 'a2', cardId: 'kisei', side: 'A', x: 1, y: 3, hp: 4 },
            { uid: 'b1', cardId: 'maap', side: 'B', x: 1, y: 1, hp: 6, moveLock: 2 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A',
  },
  {
    id: 'chougou',
    order: 6,
    title: '調合とカレー変身（第2弾）',
    badge: '第6課',
    category: 'エキスパンション',
    summary: '味方と上下左右に隣接して技を使うと『調合』が発動！ターメリックライスを『カレー』へ変身させよう。',
    keyPoints: [
      '『調合』：他の味方と上下左右に隣接した状態でアクティブ効果を使うと強力な追加効果が発動。',
      '「ターメリックライス」は味方隣接で『カレー』（最大HP6・射程2で2ダメ／隣接3ダメ）に変身！隣が「ターメリック」ならHP6全回復。',
      '対策札「スプーンが曲がるほど硬い米」と隣接している敵は調合できないので陣形崩しに注意。',
    ],
    introSpeaker: '女将',
    introText:
      '「第2弾カレー編の要『調合』です。瀕死の『ターメリックライス』の隣に『ターメリック』が寄り添っています。まず調合で『カレー』（HP6全回復）へ変身し、次の手番で3ダメージを叩き込みましょう」',
    goalText: '『ターメリックライス』を『カレー』に変身させ、敵を撃破する',
    successText:
      '見事なカレー変身です！変身後は高耐久・高火力になりますが、「らっきょう」の4ダメ特効にはご注意ください。',
    hintText: '1手目に『ターメリックライス』の技で『カレー』に変身（HP6全回復）。2手目に隣接3ダメージで撃破！',
    buildState: () =>
      buildChallengeState({
        id: 'tut-chougou',
        packId: 'exp02',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp02'],
        title: '講座6：調合',
        difficulty: 'beginner',
        theme: '調合・変身',
        maxPlayerMoves: 2,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp02'],
          units: [
            { uid: 'a1', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 1 },
            { uid: 'a2', cardId: 'turmeric', side: 'A', x: 0, y: 2, hp: 3 },
            { uid: 'b1', cardId: 'second_day_pot', side: 'B', x: 1, y: 1, hp: 3 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A',
  },
  {
    id: 'renkei',
    order: 7,
    title: '連繋マークと追撃（第3弾）',
    badge: '第7課',
    category: 'エキスパンション',
    summary: '味方の攻撃で敵に『連繋マーク』を付け、別の味方の『連繋』技でマークを消費して大ダメージ！',
    keyPoints: [
      '敵にダメージ（または押し出し）を与えると『連繋マーク』が付与される（自軍につき最大1体）。',
      'マークを付けたのとは「別の味方」が『連繋』持ちの技を使うと追加効果（最大4ダメ等）が発動しマーク消費。',
      'マークは移動や控え出撃を挟んでも消えない。ただし「カラスとハト」はマークを即消し、「しゃがみ中P」は連繋に2ダメ反撃してくる。',
    ],
    introSpeaker: '女将',
    introText:
      '「第3弾格ゲー編の要『連繋』です。敵の灰皿はHP5。まず『起き攻め誤解客』の突進（1ダメ）で連繋マークを付け、次の手番に別味方の『擬音しか言わない格ゲーマー』で連繋4ダメージを決めましょう」',
    goalText: '1手目で連繋マークを付与し、2手目に別味方の連繋(4ダメ)で撃破する',
    successText:
      '鮮やかな連繋コンボです！マークの付与主と対象は盤面と番付パネルに常時表示されます。',
    hintText: '1手目：『起き攻めの概念を誤解している客』の突進で灰皿に1ダメ＆マーク。2手目：『擬音格ゲーマー』で連繋4ダメ！',
    buildState: () =>
      buildChallengeState({
        id: 'tut-renkei',
        packId: 'exp03',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp03'],
        title: '講座7：連繋',
        difficulty: 'beginner',
        theme: '連繋コンボ',
        maxPlayerMoves: 2,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp03'],
          units: [
            { uid: 'a1', cardId: 'misunderstood_okizeme', side: 'A', x: 0, y: 2, hp: 5 },
            { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 3, hp: 5 },
            { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 1, hp: 5 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A',
  },
  {
    id: 'special',
    order: 8,
    title: '特殊勝利（佐々木強さ議論スレ）',
    badge: '第8課',
    category: '実戦戦術',
    summary: '全滅させなくても勝てるもう一つの道！「佐々木強さ議論スレ」を中央列で3回手番終了させよう。',
    keyPoints: [
      '「佐々木強さ議論スレ」が中央列（3行目）にいる状態で自分の手番を終えるとカウント+1。累計3回で即特殊勝利！',
      '手番終了時に中央列から外れているとカウントは0にリセットされる。',
      '敵の佐々木を止めるには、押し出し・引き寄せ・入れ替えで中央列からどかすか、直接撃破しよう。',
    ],
    introSpeaker: '女将',
    introText:
      '「最後は『特殊勝利』でございます。敵の戦力は万全ですが、自軍の『佐々木強さ議論スレ』はすでに中央カウント2。いま中央列（3行目）へ一歩踏み出して手番を終えれば、そのまま特殊勝利となります！」',
    goalText: '『佐々木強さ議論スレ』を中央列へ移動し、特殊勝利を達成する',
    successText:
      'おめでとうございます！これでターンタの全8課のルールを修得されました。いざ詰将棋（チャレンジ）や実戦へ！',
    hintText: '『佐々木強さ議論スレ』を選び、1マス前の中央列(A3)へ移動しましょう。',
    buildState: () =>
      buildChallengeState({
        id: 'tut-special',
        packId: 'exp01',
        numberInPack: 0,
        isMixed: false,
        expansionsUsed: ['exp01'],
        title: '講座8：特殊勝利',
        difficulty: 'novice',
        theme: '特殊勝利',
        maxPlayerMoves: 1,
        prompt: '',
        hint: '',
        explanation: '',
        setup: {
          expansionIds: ['exp01'],
          units: [
            { uid: 'a1', cardId: 'sasaki', side: 'A', x: 0, y: 3, hp: 4, centerCount: 2 },
            { uid: 'b1', cardId: 'maap', side: 'B', x: 2, y: 0, hp: 6 },
            { uid: 'b2', cardId: 'kekkai', side: 'B', x: 1, y: 0, hp: 5 },
          ],
        },
      }),
    isCompleted: (nextState) => nextState.winner === 'A' && nextState.winReason === 'sasaki',
  },
];

export function getTutorialLesson(id: string): TutorialLesson | undefined {
  return TUTORIAL_LESSONS.find((l) => l.id === id);
}
