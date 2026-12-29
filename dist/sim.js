(() => {
  // src/expansions/exp01/cards.ts
  var EXP01_CARDS = [
    // 要注意カード（3枚）
    {
      id: "maap",
      expansionId: "exp01",
      name: "\u30DE\u30FC\u30D7",
      hp: 6,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3059",
      artPath: "assets/cards/maap.jpg",
      keywords: ["\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "sasaki",
      expansionId: "exp01",
      name: "\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC",
      hp: 4,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6: \u4E2D\u592E\u5217\u3067\u81EA\u5206\u306E\u624B\u756A\u7D42\u4E86\u30923\u56DE\u8FCE\u3048\u308B\u3068\u7279\u6B8A\u52DD\u5229",
      artPath: "assets/cards/sasaki.jpg",
      keywords: ["\u7279\u6B8A\u52DD\u5229"]
    },
    {
      id: "ham",
      expansionId: "exp01",
      name: "\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0",
      hp: 4,
      move: "side",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "\u30C1\u30E3\u30FC\u30B8\uFF081\u624B\u756A\u5F85\u6A5F\uFF09\u306E\u5F8C\u30013\u301C4\u30DE\u30B9\u5148\u306E\u65751\u4F53\u306B3\u30C0\u30E1\u30FC\u30B8\uFF08\u81F3\u8FD1\u306F\u6B7B\u89D2\uFF09",
      artPath: "assets/cards/ham.jpg",
      keywords: ["\u30C1\u30E3\u30FC\u30B8"]
    },
    // 対策カード（5枚）
    {
      id: "soutou",
      expansionId: "exp01",
      name: "\u76F8\u5F53\u8001",
      hp: 3,
      move: "diag",
      counters: ["maap"],
      role: "\u5BFE\u7B56\uFF08\u30DE\u30FC\u30D7\u3001\u77F3\uFF09",
      text: "\u524D1\u30DE\u30B9\u306B\u3001HP6\u4EE5\u4E0A\u306A\u30894\u3001\u305D\u308C\u4EE5\u59162\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/soutou.jpg",
      keywords: ["\u7279\u52B9"]
    },
    {
      id: "wani",
      expansionId: "exp01",
      name: "\u30EF\u30CB\uFF08\u672C\u7269\uFF09",
      hp: 4,
      move: "orth",
      counters: ["ham", "maap", "sasaki"],
      role: "\u5BFE\u7B56\uFF08\u751F\u30CF\u30FC\u30E0\u3001\u30DE\u30FC\u30D7\u3001\u4F50\u3005\u6728\uFF09",
      text: "\u540C\u5217\u306E\u65751\u4F53\u30921\u30DE\u30B9\u5F15\u304D\u5BC4\u305B\uFF0B1\u30C0\u30E1\u30FC\u30B8\u3002\u96A3\u63A5\u3059\u308B\u6575\u306A\u30892\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/wani.jpg",
      keywords: ["\u5F15\u304D\u5BC4\u305B"]
    },
    {
      id: "kekkai",
      expansionId: "exp01",
      name: "\u5BBF\u306E\u7D50\u754C",
      hp: 5,
      move: "side",
      counters: ["taakaku"],
      role: "\u5BFE\u7B56\uFF08\u30BF\u30FC\u89D2\uFF09",
      text: "\u524D1\u30DE\u30B9\u306B1\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6: \u540C\u3058\u5217\u306E\u5473\u65B9\u306F\u7BC4\u56F2\u30FB\u30D1\u30C3\u30B7\u30D6\u30C0\u30E1\u30FC\u30B8\u3092\u53D7\u3051\u306A\u3044",
      artPath: "assets/cards/kekkai.jpg",
      keywords: ["\u30D1\u30C3\u30B7\u30D6\u9632\u8B77"]
    },
    {
      id: "sokudo",
      expansionId: "exp01",
      name: "\u79D2\u901F5\u30BF\u30FC\u30E0\u30E1\u30FC\u30C8\u30EB\u3067\u901A\u308A\u904E\u304E\u305F\u4F55\u304B",
      hp: 3,
      move: "warp",
      counters: ["ham"],
      role: "\u5BFE\u7B56\uFF08\u751F\u30CF\u30FC\u30E0\uFF09",
      text: "\u30EF\u30FC\u30D7\u79FB\u52D5\u3002\u96A3\u63A5\u3059\u308B\u6575\u306B1\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/sokudo.jpg",
      keywords: ["\u30EF\u30FC\u30D7"]
    },
    {
      id: "kisei",
      expansionId: "exp01",
      name: "\u66F8\u304D\u8FBC\u307F\u898F\u5236",
      hp: 4,
      move: "orth",
      counters: ["sasaki", "ham", "taakaku"],
      role: "\u5BFE\u7B56\uFF08\u4F50\u3005\u6728\u3001\u751F\u30CF\u30FC\u30E0\u3001\u30BF\u30FC\u89D2\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u52B9\u679C\u30921\u30BF\u30FC\u30F3\u5C01\u3058\u308B",
      artPath: "assets/cards/kisei.jpg",
      keywords: ["\u5C01\u3058"]
    },
    // 標準・役割カード（10枚）
    {
      id: "karaage",
      expansionId: "exp01",
      name: "\u5510\u63DA\u3052\u30B3\u30F3\u30DC",
      hp: 5,
      move: "orth",
      role: "\u901A\u5E38\u8FD1\u63A5",
      text: "\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/karaage.jpg"
    },
    {
      id: "neko",
      expansionId: "exp01",
      name: "\u732B\u30D1\u30F3\u30C1",
      hp: 5,
      move: "orth",
      role: "\u7A81\u9032\u8FD1\u63A5",
      text: "\u7A81\u9032: 1\u30DE\u30B9\u79FB\u52D5\u3057\u3066\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/neko.jpg",
      keywords: ["\u7A81\u9032"]
    },
    {
      id: "uyu",
      expansionId: "exp01",
      name: "\u3046\u309B\u3085\u309B",
      hp: 4,
      move: "side",
      role: "\u8EF8\u305A\u3089\u3057\u5C04\u6483",
      text: "\u659C\u3081\u524D2\u30DE\u30B9\u5148\u306B2\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/uyu.jpg"
    },
    {
      id: "celebu",
      expansionId: "exp01",
      name: "\u30A2\u30A4\u30ED\u30DC\u30C3\u30C8\u3068\u30BB\u30EC\u30D6\u5A5A\u3057\u305F\u30BF\u30FC\u30DE\u30FC",
      hp: 5,
      move: "orth",
      role: "\u4FB5\u98DF\u62BC\u3057\u8FBC\u307F",
      text: "\u524D1\u30DE\u30B9\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057",
      artPath: "assets/cards/celebu.jpg",
      keywords: ["\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "nafuda",
      expansionId: "exp01",
      name: "\u4F50\u3005\u6728\u306E\u540D\u672D",
      hp: 3,
      move: "orth",
      role: "\u4F4D\u7F6E\u5E72\u6E09",
      text: "\u5473\u65B9\u304B\u65751\u4F53\u3068\u4F4D\u7F6E\u3092\u5165\u308C\u66FF\u3048\u308B\u3002\u6575\u306A\u30891\u30C0\u30E1\u30FC\u30B8\u3001\u5473\u65B9\u306A\u3089HP1\u56DE\u5FA9",
      artPath: "assets/cards/nafuda.jpg",
      keywords: ["\u4F4D\u7F6E\u5165\u66FF"]
    },
    {
      id: "ori",
      expansionId: "exp01",
      name: "\u3086\u8650\u306E\u6ABB",
      hp: 4,
      move: "side",
      role: "\u76E4\u9762\u8A2D\u7F6E",
      text: "\u7A7A\u304D\u30DE\u30B9\u306B\u7F60\u3002\u8E0F\u3093\u3060\u6575\u306F3\u30C0\u30E1\u30FC\u30B8\uFF0B\u6B21\u306E\u624B\u756A\u79FB\u52D5\u4E0D\u53EF",
      artPath: "assets/cards/ori.jpg",
      keywords: ["\u7F60", "\u79FB\u52D5\u4E0D\u53EF"]
    },
    {
      id: "doctor",
      expansionId: "exp01",
      name: "\u30C9\u30AF\u30BF\u30FC\u30E0",
      hp: 3,
      move: "orth",
      role: "\u56DE\u5FA9",
      text: "\u5473\u65B91\u4F53\u306EHP\u30922\u56DE\u5FA9\u3059\u308B",
      artPath: "assets/cards/doctor.jpg",
      keywords: ["\u56DE\u5FA9"]
    },
    {
      id: "taakaku",
      expansionId: "exp01",
      name: "\u30BF\u30FC\u89D2",
      hp: 4,
      move: "none",
      role: "\u4E2D\u592E\u5217\u5236\u5727",
      text: "\u524D1\u30DE\u30B9\u306B1\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6: \u30E9\u30A6\u30F3\u30C9\u7D42\u4E86\u6642\u3001\u4E2D\u592E\u5217\u306E\u6575\u5168\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/taakaku.jpg",
      keywords: ["\u4E2D\u592E\u5217\u5236\u5727"]
    },
    {
      id: "ishi",
      expansionId: "exp01",
      name: "\u81EA\u5DF1\u7D39\u4ECB\u3092\u805E\u304B\u3055\u308C\u305F\u77F3",
      hp: 5,
      move: "none",
      role: "\u58C1",
      text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B1\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/ishi.jpg"
    },
    {
      id: "dangan",
      expansionId: "exp01",
      name: "\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38",
      hp: 3,
      move: "jump",
      role: "\u8106\u3044\u9AD8\u706B\u529B",
      text: "\u524D1\u30DE\u30B9\u306B3\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/dangan.jpg",
      keywords: ["2\u30DE\u30B9\u8DF3\u8E8D"]
    }
  ];

  // src/expansions/exp01/index.ts
  var EXP01 = {
    id: "exp01",
    name: "\u7B2C1\u5F3E \u57FA\u672C\u30BB\u30C3\u30C8",
    pieceShape: "shogi",
    cards: EXP01_CARDS
  };

  // src/expansions/exp02/cards.ts
  var EXP02_CARDS = [
    // 要注意カード（3枚）
    {
      id: "turmeric_rice",
      expansionId: "exp02",
      name: "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9",
      hp: 4,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u5473\u65B9\u96A3\u63A5\u3060\u3051\u3067\u300E\u30AB\u30EC\u30FC\u300F\uFF08\u73FE\u5728HP+2\u30FB\u6700\u59276\uFF0F2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u3001\u96A3\u63A5\u306A\u30893\u30C0\u30E1\uFF09\u306B\u5909\u8EAB\u53EF\uFF08\u6575\u96A3\u63A5\u6642\u306F1\u30C0\u30E1\u3082\u4E0E\u3048\u308B\uFF09\u3002\u96A3\u63A5\u76F8\u624B\u304C\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300F\u306A\u3089HP6\u5168\u56DE\u5FA9",
      artPath: "assets/cards/exp02/turmeric_rice.jpg",
      keywords: ["\u8ABF\u5408", "\u5909\u8EAB"]
    },
    {
      id: "spicy_thali",
      expansionId: "exp02",
      name: "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC",
      hp: 4,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u5BFE\u8C61\u306E\u3044\u308B\u6A2A1\u5217\uFF08\u6700\u59273\u30DE\u30B9\uFF09\u306E\u6575\u5168\u54E1\u306B\u4E00\u5F8B2\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp02/spicy_thali.jpg",
      keywords: ["\u8ABF\u5408", "\u7BC4\u56F2\u653B\u6483"]
    },
    {
      id: "second_day_pot",
      expansionId: "exp02",
      name: "\u4E8C\u65E5\u76EE\u306E\u934B",
      hp: 5,
      move: "none",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3092\u8FFD\u52A0",
      artPath: "assets/cards/exp02/second_day_pot.jpg",
      keywords: ["\u8ABF\u5408", "\u62BC\u3057\u51FA\u3057"]
    },
    // 対策カード（5枚）
    {
      id: "fukujinzuke",
      expansionId: "exp02",
      name: "\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41",
      hp: 4,
      move: "orth",
      counters: ["turmeric_rice", "spicy_thali", "second_day_pot"],
      role: "\u5BFE\u7B56\uFF08\u8ABF\u5408\u5168\u822C\u30FB\u96A3\u63A5\u5D29\u3057\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\uFF08\u5BFE\u8C61\u304C\u5473\u65B9\u3068\u96A3\u63A5\u3057\u3066\u3044\u308B\u3001\u307E\u305F\u306F\u8ABF\u5408\u6301\u3061\u306A\u3089+1\u30C0\u30E1\u30FC\u30B8\u30FB\u8A082\uFF09",
      artPath: "assets/cards/exp02/fukujinzuke.jpg",
      keywords: ["\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "rakkyo",
      expansionId: "exp02",
      name: "\u3089\u3063\u304D\u3087\u3046\u3092\u6700\u5F8C\u307E\u3067\u6B8B\u3059\u4EBA",
      hp: 4,
      move: "diag",
      counters: ["turmeric_rice", "second_day_pot", "maap"],
      role: "\u5BFE\u7B56\uFF08\u30AB\u30EC\u30FC\u30FB\u4E8C\u65E5\u76EE\u306E\u934B\u30FB\u30DE\u30FC\u30D7\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u300E\u30AB\u30EC\u30FC\u300F\u307E\u305F\u306FHP6\u4EE5\u4E0A\u306A\u30894\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp02/rakkyo.jpg",
      keywords: ["\u7279\u52B9"]
    },
    {
      id: "hard_rice",
      expansionId: "exp02",
      name: "\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73",
      hp: 5,
      move: "orth",
      counters: ["turmeric_rice", "spicy_thali", "second_day_pot"],
      role: "\u5BFE\u7B56\uFF08\u8ABF\u5408\u5168\u822C\u30FB\u5BC6\u7740\u5C01\u3058\uFF09",
      text: "\u96A3\u63A52\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u81EA\u5206\u306B\u96A3\u63A5\u3059\u308B\u6575\u306F\u300E\u8ABF\u5408\u300F\u3092\u767A\u52D5\u3067\u304D\u306A\u3044",
      artPath: "assets/cards/exp02/hard_rice.jpg",
      keywords: ["\u8ABF\u5408\u5C01\u3058"]
    },
    {
      id: "free_naan",
      expansionId: "exp02",
      name: "\u30CA\u30F3\u304A\u304B\u308F\u308A\u7121\u6599\u306B\u91E3\u3089\u308C\u305F\u5BA2",
      hp: 4,
      move: "orth",
      counters: ["second_day_pot", "turmeric_rice", "spicy_thali"],
      role: "\u5BFE\u7B56\uFF08\u4E8C\u65E5\u76EE\u306E\u934B\u30FB\u9663\u5F62\u5D29\u3057\uFF09",
      text: "\u540C\u5217\u306E\u65751\u4F53\u3092\u5F15\u304D\u5BC4\u305B\uFF0B1\u30C0\u30E1\u30FC\u30B8\uFF08\u96A3\u63A5\u306A\u30892\u30C0\u30E1\u30FC\u30B8\uFF09",
      artPath: "assets/cards/exp02/free_naan.jpg",
      keywords: ["\u5F15\u304D\u5BC4\u305B"]
    },
    {
      id: "water_drinker",
      expansionId: "exp02",
      name: "\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2",
      hp: 4,
      move: "side",
      counters: ["spicy_thali", "turmeric_rice"],
      role: "\u5BFE\u7B56\uFF08\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u30FB\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u5BFE\u8C61\u306E\u5F37\u5316\u30FB\u30D1\u30C3\u30B7\u30D6\u30921\u30BF\u30FC\u30F3\u5C01\u3058\u308B",
      artPath: "assets/cards/exp02/water_drinker.jpg",
      keywords: ["\u5C01\u3058"]
    },
    // 標準カード（10枚）
    {
      id: "turmeric",
      expansionId: "exp02",
      name: "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF",
      hp: 5,
      move: "orth",
      role: "\u8ABF\u5408\u652F\u63F4",
      text: "\u96A3\u63A52\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u96A3\u63A5\u3059\u308B\u5473\u65B9\u306E\u300E\u8ABF\u5408\u300F\u30C0\u30E1\u30FC\u30B8+1",
      artPath: "assets/cards/exp02/turmeric.jpg",
      keywords: ["\u8ABF\u5408"]
    },
    {
      id: "empty_retort",
      expansionId: "exp02",
      name: "\u5177\u306E\u306A\u3044\u30EC\u30C8\u30EB\u30C8",
      hp: 4,
      move: "orth",
      role: "\u7A81\u9032\u8ABF\u5408",
      text: "\u7A81\u9032\uFF081\u30DE\u30B9\u79FB\u52D5\uFF0B\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\uFF09\u3002\u8ABF\u5408\uFF1A\u79FB\u52D5\u958B\u59CB\u6642\u306B\u5473\u65B9\u96A3\u63A5\u3057\u3066\u3044\u308C\u3070\u7A81\u9032\u30C0\u30E1\u30FC\u30B83",
      artPath: "assets/cards/exp02/empty_retort.jpg",
      keywords: ["\u7A81\u9032", "\u8ABF\u5408"]
    },
    {
      id: "instant_coffee",
      expansionId: "exp02",
      name: "\u96A0\u3057\u5473\u306E\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC",
      hp: 4,
      move: "side",
      role: "\u62D8\u675F\u8ABF\u5408",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A2\u30C0\u30E1\u30FC\u30B8\uFF0B\u6B21\u306E\u624B\u756A\u79FB\u52D5\u4E0D\u53EF",
      artPath: "assets/cards/exp02/instant_coffee.jpg",
      keywords: ["\u8ABF\u5408", "\u79FB\u52D5\u4E0D\u53EF"]
    },
    {
      id: "wrong_ratio",
      expansionId: "exp02",
      name: "\u30EB\u30FC\u3068\u3054\u98EF\u306E\u914D\u5206\u3092\u9593\u9055\u3048\u305F\u76BF",
      hp: 5,
      move: "orth",
      role: "\u62BC\u51FA\u8ABF\u5408",
      text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3092\u8FFD\u52A0",
      artPath: "assets/cards/exp02/wrong_ratio.jpg",
      keywords: ["\u8ABF\u5408", "\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "big_naan",
      expansionId: "exp02",
      name: "\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3\uFF08\u3067\u304B\u3044\uFF09",
      hp: 5,
      move: "orth",
      role: "\u8010\u4E45\u8ABF\u5408",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A2\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EA\u5206\u306EHP\u30921\u56DE\u5FA9",
      artPath: "assets/cards/exp02/big_naan.jpg",
      keywords: ["\u8ABF\u5408", "\u56DE\u5FA9"]
    },
    {
      id: "garam_masala",
      expansionId: "exp02",
      name: "\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u306E\u84CB\u304C\u5916\u308C\u305F\u77AC\u9593",
      hp: 3,
      move: "jump",
      role: "\u8DF3\u8E8D\u9AD8\u706B\u529B",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A3\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp02/garam_masala.jpg",
      keywords: ["2\u30DE\u30B9\u8DF3\u8E8D", "\u8ABF\u5408"]
    },
    {
      id: "school_corridor",
      expansionId: "exp02",
      name: "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B",
      hp: 4,
      move: "side",
      role: "\u76E4\u9762\u8A2D\u7F6E",
      text: "\u7A7A\u304D\u30DE\u30B9\u306B\u7F60\u3002\u8E0F\u3093\u3060\u6575\u306F2\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057",
      artPath: "assets/cards/exp02/school_corridor.jpg",
      keywords: ["\u7F60", "\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "sweet_lassi",
      expansionId: "exp02",
      name: "\u30E9\u30C3\u30B7\u30FC\uFF08\u7518\u3059\u304E\u308B\uFF09",
      hp: 3,
      move: "orth",
      role: "\u56DE\u5FA9\u30FB\u5F37\u5316\u8ABF\u5408",
      text: "\u5473\u65B91\u4F53\u306EHP\u30921\u56DE\u5FA9\uFF0B\u6B21\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+1\u3002\u8ABF\u5408\uFF1AHP1\u56DE\u5FA9\uFF0B\u6B21\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+2",
      artPath: "assets/cards/exp02/sweet_lassi.jpg",
      keywords: ["\u56DE\u5FA9", "\u653B\u6483\u5F37\u5316", "\u8ABF\u5408"]
    },
    {
      id: "burnt_onion",
      expansionId: "exp02",
      name: "\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E",
      hp: 4,
      move: "none",
      role: "\u53CD\u5C04\u58C1",
      text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u96A3\u63A5\u3059\u308B\u5473\u65B9\u304C\u4FB5\u98DF\u4EE5\u5916\u3067\u88AB\u5F3E\u6642\u3001\u653B\u6483\u8005\u306B1\u30C0\u30E1\u30FC\u30B8\u53CD\u5C04",
      artPath: "assets/cards/exp02/burnt_onion.jpg",
      keywords: ["\u53CD\u5C04"]
    },
    {
      id: "spice_100",
      expansionId: "exp02",
      name: "\u8F9B\u3055\u30EC\u30D9\u30EB100\u3092\u983C\u3093\u3067\u7121\u8A00\u306B\u306A\u308B\u7537",
      hp: 4,
      move: "orth",
      role: "\u80CC\u6C34\u4E2D\u8DDD\u96E2",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u81EA\u5206\u306E\u6B8B\u308AHP\u304C2\u4EE5\u4E0B\u306A\u30893\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp02/spice_100.jpg"
    }
  ];

  // src/expansions/exp02/index.ts
  var EXP02 = {
    id: "exp02",
    name: "\u7B2C2\u5F3E \u30AB\u30EC\u30FC\u7DE8",
    pieceShape: "kikko",
    cards: EXP02_CARDS
  };

  // src/expansions/exp03/cards.ts
  var EXP03_CARDS = [
    // 要注意カード（3枚）
    {
      id: "onomatopoeia_gamer",
      expansionId: "exp03",
      name: "\u64EC\u97F3\u3057\u304B\u8A00\u308F\u306A\u3044\u683C\u30B2\u30FC\u30DE\u30FC",
      hp: 5,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A0\u30672\u30C0\u30E1\u30FC\u30B8\uFF08\u8A084\uFF09",
      artPath: "assets/cards/exp03/onomatopoeia_gamer.jpg",
      keywords: ["\u9023\u7E4B"]
    },
    {
      id: "forgotten_combo_finger",
      expansionId: "exp03",
      name: "\u6614\u306E\u30B3\u30F3\u30DC\u3092\u899A\u3048\u3066\u3044\u306A\u3044\u6307",
      hp: 5,
      move: "orth",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A02\u30C0\u30E1\u30FC\u30B8\uFF08\u8A083\uFF09\uFF0B\u6B21\u306E\u624B\u756A\u79FB\u52D5\u4E0D\u53EF",
      artPath: "assets/cards/exp03/forgotten_combo_finger.jpg",
      keywords: ["\u9023\u7E4B", "\u62BC\u3057\u51FA\u3057", "\u79FB\u52D5\u4E0D\u53EF"]
    },
    {
      id: "yukkuri_fast",
      expansionId: "exp03",
      name: "\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\uFF08\u65E9\u53E3\uFF09",
      hp: 4,
      move: "side",
      threat: true,
      role: "\u8981\u6CE8\u610F",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A01\u30C0\u30E1\u30FC\u30B8\uFF08\u8A083\uFF09",
      artPath: "assets/cards/exp03/yukkuri_fast.jpg",
      keywords: ["\u9023\u7E4B"]
    },
    // 対策カード（5枚）
    {
      id: "crow_pigeon_turf",
      expansionId: "exp03",
      name: "\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044",
      hp: 4,
      move: "orth",
      counters: ["onomatopoeia_gamer", "forgotten_combo_finger", "yukkuri_fast"],
      role: "\u5BFE\u7B56\uFF08\u9023\u7E4B\u5168\u822C\u30FB\u5272\u308A\u8FBC\u307F\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u81EA\u5206\u304C\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u4ED8\u3051\u3089\u308C\u305F\u3068\u304D\u3001\u76F4\u3061\u306B\u30DE\u30FC\u30AF\u3092\u6D88\u3059",
      artPath: "assets/cards/exp03/crow_pigeon_turf.jpg",
      keywords: ["\u30DE\u30FC\u30AF\u89E3\u9664"]
    },
    {
      id: "bgm_only_listener",
      expansionId: "exp03",
      name: "\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA",
      hp: 4,
      move: "orth",
      counters: ["onomatopoeia_gamer", "forgotten_combo_finger", "yukkuri_fast"],
      role: "\u5BFE\u7B56\uFF08\u9023\u7E4B\u5168\u822C\u30FB\u30B3\u30F3\u30DC\u30AB\u30C3\u30C8\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EA\u8ECD\u306E\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u89E3\u9664\uFF08\u89E3\u9664\u6210\u529F\u6642+1\u30C0\u30E1\u30FC\u30B8\u30FB\u8A082\uFF09",
      artPath: "assets/cards/exp03/bgm_only_listener.jpg",
      keywords: ["\u30DE\u30FC\u30AF\u89E3\u9664"]
    },
    {
      id: "dead_button_stick",
      expansionId: "exp03",
      name: "\u30A2\u30B1\u30B3\u30F3\u306E\u30DC\u30BF\u30F3\u304C1\u500B\u6B7B\u3093\u3067\u308B",
      hp: 3,
      move: "diag",
      counters: ["onomatopoeia_gamer", "forgotten_combo_finger", "yukkuri_fast"],
      role: "\u5BFE\u7B56\uFF08\u64EC\u97F3\u30FB\u6307\u30FB\u65E9\u53E3\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u300E\u9023\u7E4B\u300F\u6301\u3061\u306A\u30893\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/dead_button_stick.jpg",
      keywords: ["\u7279\u52B9"]
    },
    {
      id: "crouching_mp",
      expansionId: "exp03",
      name: "\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP",
      hp: 5,
      move: "orth",
      counters: ["onomatopoeia_gamer", "forgotten_combo_finger"],
      role: "\u5BFE\u7B56\uFF08\u64EC\u97F3\u30FB\u6307\u30FB\u66B4\u308C\uFF09",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u81EA\u5206\u304C\u300E\u9023\u7E4B\u300F\u306E\u5BFE\u8C61\u306B\u306A\u3063\u305F\u3068\u304D\u3001\u653B\u6483\u8005\u306B2\u30C0\u30E1\u30FC\u30B8\u8FD4\u3059",
      artPath: "assets/cards/exp03/crouching_mp.jpg",
      keywords: ["\u53CD\u6483"]
    },
    {
      id: "corner_freeze",
      expansionId: "exp03",
      name: "\u753B\u9762\u7AEF\u3067\u56FA\u307E\u308B\u3060\u3051\u306E\u6642\u9593",
      hp: 4,
      move: "side",
      counters: ["yukkuri_fast"],
      role: "\u5BFE\u7B56\uFF08\u65E9\u53E3\u30FB\u9060\u8DDD\u96E2\u59CB\u52D5\uFF09",
      text: "\u540C\u52172\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u3092\u5F15\u304D\u5BC4\u305B\uFF0B1\u30C0\u30E1\u30FC\u30B8\uFF08\u96A3\u63A5\u306A\u30892\u30C0\u30E1\u30FC\u30B8\uFF09",
      artPath: "assets/cards/exp03/corner_freeze.jpg",
      keywords: ["\u5F15\u304D\u5BC4\u305B"]
    },
    // 標準カード（10枚）
    {
      id: "misunderstood_okizeme",
      expansionId: "exp03",
      name: "\u8D77\u304D\u653B\u3081\u306E\u6982\u5FF5\u3092\u8AA4\u89E3\u3057\u3066\u3044\u308B\u5BA2",
      hp: 5,
      move: "orth",
      role: "\u7A81\u9032\u59CB\u52D5",
      text: "\u7A81\u9032\uFF081\u30DE\u30B9\u79FB\u52D5\uFF0B\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\uFF09",
      artPath: "assets/cards/exp03/misunderstood_okizeme.jpg",
      keywords: ["\u7A81\u9032"]
    },
    {
      id: "one_frame_chance",
      expansionId: "exp03",
      name: "1\u30D5\u30EC\u30FC\u30E0\u3060\u3051\u898B\u3048\u305F\u52DD\u6A5F",
      hp: 3,
      move: "jump",
      role: "\u8DF3\u8E8D\u9023\u7E4B",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A0\u30672\u30C0\u30E1\u30FC\u30B8\uFF08\u8A084\uFF09",
      artPath: "assets/cards/exp03/one_frame_chance.jpg",
      keywords: ["2\u30DE\u30B9\u8DF3\u8E8D", "\u9023\u7E4B"]
    },
    {
      id: "jab_spam_man",
      expansionId: "exp03",
      name: "\u5F31\u30D1\u30F3\u30C1\u9023\u6253\u3067\u52DD\u3064\u7537",
      hp: 5,
      move: "orth",
      role: "\u8FD1\u63A5\u6A19\u6E96",
      text: "\u96A3\u63A52\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/jab_spam_man.jpg"
    },
    {
      id: "unblockable_claim",
      expansionId: "exp03",
      name: "\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A\uFF08\u81EA\u79F0\uFF09",
      hp: 4,
      move: "orth",
      role: "\u62BC\u51FA\u9023\u7E4B",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3002\u9023\u7E4B\uFF1A\u3055\u3089\u306B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\uFF08\u8A082\u30DE\u30B9\uFF09",
      artPath: "assets/cards/exp03/unblockable_claim.jpg",
      keywords: ["\u9023\u7E4B", "\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "bad_footsies",
      expansionId: "exp03",
      name: "\u5DEE\u3057\u5408\u3044\u306E\u8DDD\u96E2\u611F\u304C\u30D0\u30B0\u3063\u3066\u308B\u4EBA",
      hp: 4,
      move: "side",
      role: "\u659C\u3081\u9060\u8DDD\u96E2",
      text: "\u659C\u3081\u524D2\u30DE\u30B9\u5148\u306B2\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/bad_footsies.jpg"
    },
    {
      id: "failed_throw_tech",
      expansionId: "exp03",
      name: "\u6295\u3052\u629C\u3051\u306B\u5931\u6557\u3057\u305F\u53F3\u624B",
      hp: 4,
      move: "orth",
      role: "\u62D8\u675F\u7279\u52B9",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u79FB\u52D5\u4E0D\u53EF\u72B6\u614B\u306A\u30893\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/failed_throw_tech.jpg",
      keywords: ["\u7279\u52B9"]
    },
    {
      id: "cabinet_ashtray",
      expansionId: "exp03",
      name: "\u5BFE\u6226\u53F0\u306E\u7070\u76BF",
      hp: 6,
      move: "none",
      role: "\u9AD8\u8010\u4E45\u56FA\u5B9A\u7832\u53F0",
      text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B1\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/cabinet_ashtray.jpg"
    },
    {
      id: "lever_mash_time",
      expansionId: "exp03",
      name: "\u30EC\u30D0\u30FC\u3092\u30AC\u30C1\u30E3\u30AC\u30C1\u30E3\u3059\u308B\u3060\u3051\u306E\u6642\u9593",
      hp: 4,
      move: "orth",
      role: "\u4F4D\u7F6E\u5165\u66FF\u59CB\u52D5",
      text: "\u5473\u65B91\u4F53\u3068\u4F4D\u7F6E\u3092\u5165\u308C\u66FF\u3048\u3001\u79FB\u52D5\u5148\u3067\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8",
      artPath: "assets/cards/exp03/lever_mash_time.jpg",
      keywords: ["\u4F4D\u7F6E\u5165\u308C\u66FF\u3048"]
    },
    {
      id: "chair_scrape_sound",
      expansionId: "exp03",
      name: "\u8CA0\u3051\u305F\u3042\u3068\u306B\u6905\u5B50\u3092\u5F15\u304F\u97F3",
      hp: 4,
      move: "orth",
      role: "\u9060\u8DDD\u96E2\u62BC\u51FA",
      text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057",
      artPath: "assets/cards/exp03/chair_scrape_sound.jpg",
      keywords: ["\u62BC\u3057\u51FA\u3057"]
    },
    {
      id: "coin_stack_spectator",
      expansionId: "exp03",
      name: "100\u5186\u7389\u3092\u7A4D\u3080\u3060\u3051\u306E\u898B\u5B66\u52E2",
      hp: 3,
      move: "orth",
      role: "\u56DE\u5FA9\u652F\u63F4",
      text: "\u5473\u65B91\u4F53\u306EHP\u30922\u56DE\u5FA9",
      artPath: "assets/cards/exp03/coin_stack_spectator.jpg",
      keywords: ["\u56DE\u5FA9"]
    }
  ];

  // src/expansions/exp03/index.ts
  var EXP03 = {
    id: "exp03",
    name: "\u7B2C3\u5F3E \u683C\u30B2\u30FC\u7DE8",
    pieceShape: "kifuda",
    cards: EXP03_CARDS
  };

  // src/expansions/registry.ts
  var expansions = /* @__PURE__ */ new Map();
  var cardIndex = /* @__PURE__ */ new Map();
  var simCardOverrides = null;
  function setSimCardOverrides(overrides) {
    simCardOverrides = overrides;
  }
  function registerExpansion(exp) {
    expansions.set(exp.id, exp);
    for (const card of exp.cards) {
      cardIndex.set(card.id, card);
    }
  }
  registerExpansion(EXP01);
  registerExpansion(EXP02);
  registerExpansion(EXP03);
  var EXPANSION_SLOTS = [
    {
      id: "exp01",
      order: 1,
      badge: "\u7B2C1\u5F3E",
      shortName: "\u57FA\u672C",
      title: "\u7B2C1\u5F3E\uFF1A\u57FA\u672C",
      subtitle: "\u5BBF\u5834\u756A\u4ED8\u30FB\u57FA\u672C\u30BB\u30C3\u30C8",
      implemented: true,
      cardCount: EXP01.cards.length,
      pieceShape: EXP01.pieceShape
    },
    {
      id: "exp02",
      order: 2,
      badge: "\u7B2C2\u5F3E",
      shortName: "\u30AB\u30EC\u30FC\u7DE8",
      title: "\u30AB\u30EC\u30FC\u7DE8\u300E\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225\u300F",
      subtitle: "\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225",
      implemented: true,
      cardCount: EXP02.cards.length,
      pieceShape: EXP02.pieceShape
    },
    {
      id: "exp03",
      order: 3,
      badge: "\u7B2C3\u5F3E",
      shortName: "\u683C\u30B2\u30FC\u7DE8",
      title: "\u683C\u30B2\u30FC\u7DE8\u300E\u9023\u7E4B\u306E\u7A3D\u53E4\u5834 \u2014 COMBO DOJO\u300F",
      subtitle: "\u9023\u7E4B\u306E\u7A3D\u53E4\u5834",
      implemented: true,
      cardCount: EXP03.cards.length,
      pieceShape: EXP03.pieceShape
    },
    ...[4, 5, 6, 7, 8, 9].map((n) => ({
      id: `exp0${n}`,
      order: n,
      badge: `\u7B2C${n}\u5F3E`,
      shortName: "\u4ED5\u8FBC\u307F\u4E2D",
      title: `\u7B2C${n}\u5F3E\uFF08\u4ED5\u8FBC\u307F\u4E2D\uFF09`,
      subtitle: "\u4ED5\u8FBC\u307F\u4E2D",
      implemented: false,
      cardCount: 0
    }))
  ];
  function getAllExpansions() {
    return [...expansions.values()];
  }
  function normalizeExpansionIds(ids) {
    if (!Array.isArray(ids) || ids.length === 0) return ["exp01"];
    const validSet = new Set(ids.filter((id) => expansions.has(id)));
    if (validSet.size === 0) return ["exp01"];
    const ordered = [];
    for (const slot of EXPANSION_SLOTS) {
      if (validSet.has(slot.id)) ordered.push(slot.id);
    }
    for (const id of validSet) {
      if (!ordered.includes(id)) ordered.push(id);
    }
    return ordered.length > 0 ? ordered : ["exp01"];
  }
  function getExpansion(id) {
    const exp = expansions.get(id);
    if (!exp) throw new Error(`Unknown expansion: ${id}`);
    return exp;
  }
  function getCardsForExpansions(ids = ["exp01"]) {
    const list = [];
    for (const id of ids) {
      for (const card of getExpansion(id).cards) {
        list.push(simCardOverrides?.get(card.id) ?? card);
      }
    }
    return list;
  }
  function getCard(cardId) {
    const override = simCardOverrides?.get(cardId);
    if (override) return override;
    const card = cardIndex.get(cardId);
    if (!card) throw new Error(`Unknown card: ${cardId}`);
    return card;
  }

  // src/engine/rng.ts
  function nextRandom(seed) {
    const next = seed + 1831565813 | 0;
    let t = Math.imul(next ^ next >>> 15, 1 | next);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    const val = ((t ^ t >>> 14) >>> 0) / 4294967296;
    return [val, next];
  }
  function makeSeed() {
    return (Math.floor(Math.random() * 4294967295) ^ Date.now()) >>> 0;
  }

  // src/engine/rules.ts
  var CENTER_ROW = 2;
  var STANDARD_FORMAT = {
    id: "standard",
    boardW: 3,
    boardH: 5,
    poolSize: 9,
    picksPerSide: 3,
    initialPlaced: 2,
    reserveCount: 1,
    killsToWin: 3,
    maxThreatsInPool: 2,
    counterBudgetByThreats: [0, 2, 3],
    countersPerThreat: 2,
    erosionSchedule: [
      { startRound: 12, scope: 1, damage: 1 },
      { startRound: 14, scope: 2, damage: 1 },
      { startRound: 16, scope: "all", damage: 1 },
      { startRound: 18, scope: "all", damage: 2 }
    ],
    maxTurnCount: 200
  };
  function makeBigMatchFormat(erosionStartTurn = 50) {
    const startRound = Math.max(1, Math.round(erosionStartTurn / 2));
    return {
      id: `big_match_${erosionStartTurn}t`,
      boardW: 7,
      boardH: 7,
      poolSize: 15,
      picksPerSide: 5,
      initialPlaced: 3,
      reserveCount: 2,
      killsToWin: 5,
      maxThreatsInPool: 3,
      counterBudgetByThreats: [0, 2, 4, 5],
      countersPerThreat: 2,
      erosionSchedule: [
        { startRound, scope: 1, damage: 1 },
        { startRound: startRound + 2, scope: 2, damage: 1 },
        { startRound: startRound + 4, scope: 3, damage: 1 },
        { startRound: startRound + 6, scope: "all", damage: 1 },
        { startRound: startRound + 8, scope: "all", damage: 2 }
      ],
      maxTurnCount: 300
    };
  }
  var BIG_MATCH_FORMAT = makeBigMatchFormat(50);
  function getMatchFormat(state2) {
    return state2?.format ?? STANDARD_FORMAT;
  }
  function getExp02RulesVersion(state2) {
    const v = state2?.format?.expansionVersions?.exp02;
    if (v === "v0.2" || v === "v0.3" || v === "v0.3.1" || v === "v0.3.2") return v;
    return "v0.3.2";
  }
  function getExp03RulesVersion(state2) {
    const v = state2?.format?.expansionVersions?.exp03;
    if (v === "v0.1" || v === "v0.3" || v === "v0.3.1" || v === "v0.3.2") return v;
    return "v0.3.2";
  }
  function getCenterRow(state2) {
    return Math.floor(getMatchFormat(state2).boardH / 2);
  }
  function getReserveCards(state2, side) {
    const fmt = getMatchFormat(state2);
    if (fmt.reserveCount > 1) {
      if (state2.reserves) return state2.reserves[side];
      return state2.reserve[side] ? [state2.reserve[side]] : [];
    }
    return state2.reserve[side] ? [state2.reserve[side]] : [];
  }
  function inBoard(x, y, format = STANDARD_FORMAT) {
    return x >= 0 && x < format.boardW && y >= 0 && y < format.boardH;
  }
  function manhattan(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }
  function frontDir(side) {
    return side === "A" ? -1 : 1;
  }
  function backRow(side, format = STANDARD_FORMAT) {
    return side === "A" ? format.boardH - 1 : 0;
  }
  function otherSide(side) {
    return side === "A" ? "B" : "A";
  }
  function unitAt(state2, x, y) {
    return state2.units.find((u) => u.hp > 0 && u.x === x && u.y === y);
  }
  function aliveUnits(state2, side) {
    return state2.units.filter((u) => u.hp > 0 && (!side || u.side === side));
  }
  function firstErosionRound(format = STANDARD_FORMAT) {
    return format.erosionSchedule[0]?.startRound ?? 12;
  }
  function lastErosionRound(format = STANDARD_FORMAT) {
    return format.erosionSchedule[format.erosionSchedule.length - 1]?.startRound ?? 18;
  }
  function isErosionMilestoneRound(round, format = STANDARD_FORMAT) {
    for (let i = 0; i < format.erosionSchedule.length; i++) {
      if (format.erosionSchedule[i].startRound === round) return true;
    }
    return false;
  }
  function erosionLevelAt(round, format = STANDARD_FORMAT) {
    let maxLvl = 0;
    for (let i = 0; i < format.erosionSchedule.length; i++) {
      const stg = format.erosionSchedule[i];
      if (round >= stg.startRound && stg.damage > maxLvl) {
        maxLvl = stg.damage;
      }
    }
    return maxLvl;
  }
  function erosionDamageAt(round, _x, y, format = STANDARD_FORMAT) {
    let dmg = 0;
    const h = format.boardH;
    for (let i = 0; i < format.erosionSchedule.length; i++) {
      const stg = format.erosionSchedule[i];
      if (round < stg.startRound) continue;
      const hit = stg.scope === "all" || y < stg.scope || y >= h - stg.scope;
      if (hit && stg.damage > dmg) {
        dmg = stg.damage;
      }
    }
    return dmg;
  }
  function moveDestinations(state2, u) {
    if (u.moveLock > 0 || u.hp <= 0) return [];
    const fmt = getMatchFormat(state2);
    const moveType = getCard(u.cardId).move;
    const out = [];
    const dirMap = {
      orth: [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ],
      side: [
        [1, 0],
        [-1, 0]
      ],
      diag: [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1]
      ],
      none: []
    };
    const dirs = dirMap[moveType];
    if (dirs) {
      for (const [dx, dy] of dirs) {
        const x = u.x + dx;
        const y = u.y + dy;
        if (inBoard(x, y, fmt) && !unitAt(state2, x, y)) {
          out.push({ x, y });
        }
      }
    } else if (moveType === "warp") {
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
          if (!unitAt(state2, x, y) && !(x === u.x && y === u.y)) {
            out.push({ x, y });
          }
        }
      }
    } else if (moveType === "jump") {
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
          if (manhattan(u, { x, y }) === 2 && !unitAt(state2, x, y)) {
            out.push({ x, y });
          }
        }
      }
    }
    return out;
  }
  function frontCell(u) {
    return { x: u.x, y: u.y + frontDir(u.side) };
  }
  var CHOUGOU_CARD_IDS = /* @__PURE__ */ new Set([
    "turmeric_rice",
    "spicy_thali",
    "second_day_pot",
    "empty_retort",
    "instant_coffee",
    "wrong_ratio",
    "big_naan",
    "garam_masala",
    "sweet_lassi"
  ]);
  function isChougouCard(cardId) {
    return CHOUGOU_CARD_IDS.has(cardId);
  }
  function isPassiveDisabled(u) {
    return u.sealed > 0 || (u.buffSealed ?? 0) > 0;
  }
  function isChougouBlockedAt(state2, side, x, y) {
    return aliveUnits(state2, otherSide(side)).some(
      (f) => f.cardId === "hard_rice" && !isPassiveDisabled(f) && manhattan({ x, y }, f) === 1
    );
  }
  function isChougouActiveAt(state2, u, x, y) {
    if (u.hp <= 0) return false;
    if (u.sealed > 0 || (u.buffSealed ?? 0) > 0) return false;
    if (isChougouBlockedAt(state2, u.side, x, y)) return false;
    return aliveUnits(state2, u.side).some(
      (a) => a.uid !== u.uid && manhattan({ x, y }, a) === 1
    );
  }
  function isChougouActive(state2, u) {
    return isChougouActiveAt(state2, u, u.x, u.y);
  }
  function hasAdjacentTurmericAt(state2, u, x, y) {
    return aliveUnits(state2, u.side).some(
      (a) => a.uid !== u.uid && a.cardId === "turmeric" && manhattan({ x, y }, a) === 1
    );
  }
  function getChougouDamageBonusAt(state2, u, x, y) {
    return aliveUnits(state2, u.side).some(
      (a) => a.uid !== u.uid && a.cardId === "turmeric" && !isPassiveDisabled(a) && manhattan({ x, y }, a) === 1
    ) ? 1 : 0;
  }
  function hasAdjacentBurntOnion(state2, u) {
    return aliveUnits(state2, u.side).some(
      (a) => a.uid !== u.uid && a.cardId === "burnt_onion" && !isPassiveDisabled(a) && manhattan(u, a) === 1
    );
  }
  var COMBO_CARD_IDS = /* @__PURE__ */ new Set([
    "onomatopoeia_gamer",
    "forgotten_combo_finger",
    "yukkuri_fast",
    "one_frame_chance",
    "unblockable_claim"
  ]);
  function isComboCard(cardId) {
    return COMBO_CARD_IDS.has(cardId);
  }
  function isComboBlockedForSide(state2, side) {
    if (state2.turnSide === side) {
      return Boolean(state2.comboBlockedActive?.[side]);
    }
    return Boolean(state2.comboBlockedNext?.[side]);
  }
  function isComboTriggered(state2, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0) return false;
    if (attacker.side === target.side) return false;
    if (!isComboCard(attacker.cardId)) return false;
    if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
    if (isComboBlockedForSide(state2, attacker.side)) return false;
    const link = state2.comboState?.[attacker.side];
    if (!link) return false;
    if (link.initiatorUid === attacker.uid) return false;
    return link.targetUids.includes(target.uid);
  }
  function isComboBlockedByCrow(state2, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0) return false;
    if (attacker.side === target.side) return false;
    if (!isComboCard(attacker.cardId)) return false;
    if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
    if (!isComboBlockedForSide(state2, attacker.side)) return false;
    const link = state2.comboState?.[attacker.side];
    if (!link) return false;
    if (link.initiatorUid === attacker.uid) return false;
    return link.targetUids.includes(target.uid);
  }
  function isComboMarkedTarget(state2, bySide, targetUid) {
    const link = state2.comboState?.[bySide];
    if (!link) return false;
    if (!link.targetUids.includes(targetUid)) return false;
    return aliveUnits(state2, otherSide(bySide)).some((u) => u.uid === targetUid);
  }
  function getComboFollowUpUnits(state2, side) {
    const link = state2.comboState?.[side];
    if (!link || isComboBlockedForSide(state2, side)) return [];
    return aliveUnits(state2, side).filter(
      (u) => u.uid !== link.initiatorUid && isComboCard(u.cardId) && u.sealed === 0 && (u.buffSealed ?? 0) === 0
    );
  }
  function canUnitActiveHitTarget(state2, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0 || attacker.side === target.side || attacker.sealed > 0) {
      return false;
    }
    const exp03Ver = getExp03RulesVersion(state2);
    if (exp03Ver === "v0.1") {
      const fc = frontCell(attacker);
      const isFront = target.x === fc.x && target.y === fc.y;
      switch (attacker.cardId) {
        case "onomatopoeia_gamer":
        case "crow_pigeon_turf":
        case "dead_button_stick":
        case "one_frame_chance":
        case "unblockable_claim":
        case "failed_throw_tech":
          return isFront;
        case "forgotten_combo_finger":
        case "crouching_mp":
        case "jab_spam_man":
          return manhattan(attacker, target) === 1;
        case "yukkuri_fast":
        case "bgm_only_listener":
        case "chair_scrape_sound":
          return manhattan(attacker, target) <= 2;
        case "corner_freeze":
          return target.x === attacker.x && Math.abs(target.y - attacker.y) >= 1 && Math.abs(target.y - attacker.y) <= 2;
        case "bad_footsies":
          return Math.abs(target.x - attacker.x) === 2 && target.y === attacker.y + 2 * frontDir(attacker.side);
        case "cabinet_ashtray": {
          const dy = (target.y - attacker.y) * frontDir(attacker.side);
          return target.x === attacker.x && dy >= 1 && dy <= 2;
        }
        default:
          return getUnitActions(state2, attacker).some(
            (a) => a.type === "ACTIVE" && (a.targetUid === target.uid || a.secondaryTargetUid === target.uid)
          );
      }
    }
    switch (attacker.cardId) {
      case "onomatopoeia_gamer":
      case "forgotten_combo_finger":
      case "yukkuri_fast":
      case "crow_pigeon_turf":
      case "bgm_only_listener":
      case "dead_button_stick":
      case "crouching_mp":
      case "one_frame_chance":
      case "unblockable_claim":
      case "failed_throw_tech":
      case "chair_scrape_sound":
        return manhattan(attacker, target) <= 2;
      case "jab_spam_man":
        return manhattan(attacker, target) === 1;
      case "corner_freeze":
        return target.x === attacker.x && Math.abs(target.y - attacker.y) >= 1 && Math.abs(target.y - attacker.y) <= 2;
      case "bad_footsies":
        return Math.abs(target.x - attacker.x) === 2 && target.y === attacker.y + 2 * frontDir(attacker.side);
      case "cabinet_ashtray": {
        const dy = (target.y - attacker.y) * frontDir(attacker.side);
        return target.x === attacker.x && dy >= 1 && dy <= 2;
      }
      default:
        return getUnitActions(state2, attacker).some(
          (a) => a.type === "ACTIVE" && (a.targetUid === target.uid || a.secondaryTargetUid === target.uid)
        );
    }
  }
  function getUnitActions(state2, u) {
    if (u.hp <= 0) return [];
    const acts = [];
    const card = getCard(u.cardId);
    const foes = aliveUnits(state2, otherSide(u.side));
    const allies = aliveUnits(state2, u.side);
    for (const d of moveDestinations(state2, u)) {
      acts.push({
        type: "MOVE",
        uid: u.uid,
        x: d.x,
        y: d.y,
        label: `\u300C${card.name}\u300D\u79FB\u52D5 \u2192 (${d.x + 1},${d.y + 1})`
      });
    }
    if (u.sealed > 0) return acts;
    const fmt = getMatchFormat(state2);
    const fc = frontCell(u);
    const frontEnemy = inBoard(fc.x, fc.y, fmt) ? unitAt(state2, fc.x, fc.y) : void 0;
    const isFrontFoe = frontEnemy && frontEnemy.side !== u.side ? frontEnemy : void 0;
    const adjFoes = foes.filter((f) => manhattan(u, f) === 1);
    switch (u.cardId) {
      case "maap":
        if (isFrontFoe) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u30DE\u30FC\u30D7: \u524D\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      case "sasaki":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "ham":
        if (!u.charged) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            x: u.x,
            y: u.y,
            label: `\u751F\u30CF\u30FC\u30E0: \u30C1\u30E3\u30FC\u30B8`
          });
        } else {
          for (const f of foes.filter((foe) => {
            const d = manhattan(u, foe);
            return d >= 3 && d <= 4;
          })) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: `\u751F\u30CF\u30FC\u30E0: \u300C${getCard(f.cardId).name}\u300D\u306B3\u30C0\u30E1\u30FC\u30B8`
            });
          }
        }
        break;
      case "soutou":
        if (isFrontFoe) {
          const dmg = isFrontFoe.hp >= 6 ? 4 : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u76F8\u5F53\u8001: \u524D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "wani":
        for (const f of foes.filter((foe) => foe.x === u.x || manhattan(u, foe) === 1)) {
          const isAdj = manhattan(u, f) === 1;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: isAdj ? `\u30EF\u30CB\uFF08\u672C\u7269\uFF09: \u96A3\u63A5\u3059\u308B\u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8` : `\u30EF\u30CB\uFF08\u672C\u7269\uFF09: \u300C${getCard(f.cardId).name}\u300D\u3092\u5F15\u304D\u5BC4\u305B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "kekkai":
        if (isFrontFoe) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u5BBF\u306E\u7D50\u754C: \u524D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "sokudo":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u79D2\u901F\u306E\u4F55\u304B: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "kisei":
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u66F8\u304D\u8FBC\u307F\u898F\u5236: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u5C01\u3058`
          });
        }
        break;
      case "karaage":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u5510\u63DA\u3052\u30B3\u30F3\u30DC: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "neko":
        for (const d of moveDestinations(state2, u)) {
          for (const f of foes) {
            if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: d.x,
                y: d.y,
                label: `\u732B\u30D1\u30F3\u30C1\u7A81\u9032: (${d.x + 1},${d.y + 1})\u304B\u3089\u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      case "uyu":
        for (const dx of [-2, 2]) {
          const x = u.x + dx;
          const y = u.y + 2 * frontDir(u.side);
          if (inBoard(x, y, fmt)) {
            const f = unitAt(state2, x, y);
            if (f && f.side !== u.side) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: f.x,
                y: f.y,
                label: `\u3046\u309B\u3085\u309B: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      case "celebu":
        if (isFrontFoe) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u30BB\u30EC\u30D6\u5A5A\u30BF\u30FC\u30DE\u30FC: \u524D\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      case "nafuda":
        for (const a of aliveUnits(state2).filter((other) => other.uid !== u.uid)) {
          const suffix = a.side !== u.side ? "\uFF081\u30C0\u30E1\uFF09" : "\uFF081\u56DE\u5FA9\uFF09";
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: a.uid,
            x: a.x,
            y: a.y,
            label: `\u4F50\u3005\u6728\u306E\u540D\u672D: \u300C${getCard(a.cardId).name}\u300D\u3068\u5165\u66FF${suffix}`
          });
        }
        break;
      case "ori":
        for (let y = 0; y < fmt.boardH; y++) {
          for (let x = 0; x < fmt.boardW; x++) {
            if (!unitAt(state2, x, y) && !state2.traps.some((t) => t.x === x && t.y === y)) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                x,
                y,
                label: `\u3086\u8650\u306E\u6ABB: (${x + 1},${y + 1})\u306B\u7F60\u3092\u7F6E\u304F`
              });
            }
          }
        }
        break;
      case "doctor":
        for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: a.uid,
            x: a.x,
            y: a.y,
            label: `\u30C9\u30AF\u30BF\u30FC\u30E0: \u300C${getCard(a.cardId).name}\u300D\u30922\u56DE\u5FA9`
          });
        }
        break;
      case "taakaku":
        if (isFrontFoe) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u30BF\u30FC\u89D2: \u524D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "ishi":
        for (const f of foes.filter((foe) => {
          const dy = (foe.y - u.y) * frontDir(u.side);
          return foe.x === u.x && dy >= 1 && dy <= 2;
        })) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u77F3: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "dangan":
        if (isFrontFoe) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38: \u524D\u306B3\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      // ===== EXP02 カレー編（18枚・v0.2 / v0.3 / v0.3.1 / v0.3.2） =====
      case "turmeric_rice": {
        const exp02Ver = getExp02RulesVersion(state2);
        if (u.isCurry) {
          const curryTargets = exp02Ver === "v0.2" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
          for (const f of curryTargets) {
            const dmg = manhattan(u, f) === 1 ? 3 : 2;
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: `\u30AB\u30EC\u30FC: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
            });
          }
        } else {
          const chougou = isChougouActive(state2, u);
          const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
          if (adjFoes.length > 0) {
            for (const f of adjFoes) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: f.x,
                y: f.y,
                label: chougou ? `\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${1 + bonus}\u30C0\u30E1\u30FC\u30B8\uFF0B\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB` : `\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
              });
            }
          } else if (chougou) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              x: u.x,
              y: u.y,
              label: `\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u3010\u8ABF\u5408\u3011: \u300E\u30AB\u30EC\u30FC\u300F\u306B\u5909\u8EAB`
            });
          }
        }
        break;
      }
      case "spicy_thali": {
        const exp02Ver = getExp02RulesVersion(state2);
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        if (exp02Ver === "v0.2") {
          if (chougou) {
            const frontRowHits = foes.filter(
              (foe) => foe.y === fc.y && Math.abs(foe.x - fc.x) <= 1
            );
            if (frontRowHits.length > 0) {
              const primary = isFrontFoe ?? frontRowHits[0];
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: primary.uid,
                x: fc.x,
                y: fc.y,
                label: `\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u3010\u8ABF\u5408\u3011: \u524D\u6A2A3\u30DE\u30B9\u306B${3 + bonus}\u30C0\u30E1\u30FC\u30B8\uFF08${frontRowHits.length}\u4F53\uFF09`
              });
            }
          } else if (isFrontFoe) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: isFrontFoe.uid,
              x: isFrontFoe.x,
              y: isFrontFoe.y,
              label: `\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC: \u300C${getCard(isFrontFoe.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
            });
          }
        } else {
          for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
            if (chougou) {
              const rowCount = foes.filter((other) => other.y === f.y).length;
              const mainDmg = (exp02Ver === "v0.3" ? 3 : 2) + bonus;
              const subDmg = 2 + bonus;
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: f.x,
                y: f.y,
                label: exp02Ver === "v0.3" ? `\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${mainDmg}\u30C0\u30E1\uFF0B\u540C\u5217\u4ED6${subDmg}\u30C0\u30E1\uFF08${rowCount}\u4F53\uFF09` : `\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306E\u6A2A\u5217\u5168\u54E1\u306B\u4E00\u5F8B${subDmg}\u30C0\u30E1\uFF08${rowCount}\u4F53\uFF09`
              });
            } else {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: f.x,
                y: f.y,
                label: `\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      }
      case "second_day_pot": {
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        const dmg = 2 + bonus;
        for (const f of foes.filter((foe) => {
          const dy = (foe.y - u.y) * frontDir(u.side);
          return foe.x === u.x && dy >= 1 && dy <= 2;
        })) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: chougou ? `\u4E8C\u65E5\u76EE\u306E\u934B\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057` : `\u4E8C\u65E5\u76EE\u306E\u934B: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "fukujinzuke": {
        const exp02Ver = getExp02RulesVersion(state2);
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          const bonusCond = exp02Ver === "v0.2" ? manhattan(u, f) === 1 || isChougouCard(f.cardId) : aliveUnits(state2, f.side).some((a) => a.uid !== f.uid && manhattan(f, a) === 1) || isChougouCard(f.cardId);
          const dmg = bonusCond ? 2 : 1;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      }
      case "rakkyo": {
        const exp02Ver = getExp02RulesVersion(state2);
        const targets = exp02Ver === "v0.2" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          const dmg = f.isCurry || f.hp >= 6 ? 4 : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u3089\u3063\u304D\u3087\u3046: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "hard_rice":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u786C\u3044\u7C73: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "free_naan":
        for (const f of foes.filter((foe) => foe.x === u.x || manhattan(u, foe) === 1)) {
          const isAdj = manhattan(u, f) === 1;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: isAdj ? `\u30CA\u30F3\u304A\u304B\u308F\u308A\u5BA2: \u96A3\u63A5\u3059\u308B\u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8` : `\u30CA\u30F3\u304A\u304B\u308F\u308A\u5BA2: \u300C${getCard(f.cardId).name}\u300D\u3092\u5F15\u304D\u5BC4\u305B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "water_drinker":
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u6C34\u3092\u98F2\u307F\u3059\u304E\u305F\u5BA2: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u5F37\u5316\u30FB\u30D1\u30C3\u30B7\u30D6\u5C01\u3058`
          });
        }
        break;
      case "turmeric":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "empty_retort": {
        const exp02Ver = getExp02RulesVersion(state2);
        const startChougou = isChougouActive(state2, u);
        const startBonus = startChougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        for (const d of moveDestinations(state2, u)) {
          const chougou = exp02Ver === "v0.2" ? isChougouActiveAt(state2, u, d.x, d.y) : startChougou;
          const bonus = chougou ? exp02Ver === "v0.2" ? getChougouDamageBonusAt(state2, u, d.x, d.y) : startBonus : 0;
          const dmg = (chougou ? 3 : 1) + bonus;
          for (const f of foes) {
            if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: d.x,
                y: d.y,
                label: chougou ? `\u5177\u306E\u306A\u3044\u30EC\u30C8\u30EB\u30C8\u3010\u8ABF\u5408\u3011\u7A81\u9032: (${d.x + 1},${d.y + 1})\u304B\u3089\u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8` : `\u5177\u306E\u306A\u3044\u30EC\u30C8\u30EB\u30C8\u7A81\u9032: (${d.x + 1},${d.y + 1})\u304B\u3089\u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      }
      case "instant_coffee": {
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        const dmg = (chougou ? 2 : 1) + bonus;
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: chougou ? `\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u79FB\u52D5\u4E0D\u53EF` : `\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "wrong_ratio": {
        const exp02Ver = getExp02RulesVersion(state2);
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        const dmg = 2 + bonus;
        const targets = exp02Ver === "v0.2" ? adjFoes : foes.filter((foe) => {
          const dy = (foe.y - u.y) * frontDir(u.side);
          return foe.x === u.x && dy >= 1 && dy <= 2;
        });
        for (const f of targets) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: chougou ? `\u914D\u5206\u3092\u9593\u9055\u3048\u305F\u76BF\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057` : `\u914D\u5206\u3092\u9593\u9055\u3048\u305F\u76BF: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "big_naan": {
        const exp02Ver = getExp02RulesVersion(state2);
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        if (exp02Ver === "v0.2") {
          if (isFrontFoe) {
            const dmg = 2 + bonus;
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: isFrontFoe.uid,
              x: isFrontFoe.x,
              y: isFrontFoe.y,
              label: chougou ? `\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3\u3010\u8ABF\u5408\u3011: \u300C${getCard(isFrontFoe.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EAHP1\u56DE\u5FA9` : `\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3: \u300C${getCard(isFrontFoe.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
            });
          }
        } else {
          const dmg = (chougou ? 2 : 1) + bonus;
          for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: chougou ? `\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EAHP1\u56DE\u5FA9` : `\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
            });
          }
        }
        break;
      }
      case "garam_masala": {
        const exp02Ver = getExp02RulesVersion(state2);
        const chougou = isChougouActive(state2, u);
        const bonus = chougou ? getChougouDamageBonusAt(state2, u, u.x, u.y) : 0;
        if (exp02Ver === "v0.2") {
          if (isFrontFoe) {
            const dmg = (chougou ? 4 : 3) + bonus;
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: isFrontFoe.uid,
              x: isFrontFoe.x,
              y: isFrontFoe.y,
              label: chougou ? `\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u3010\u8ABF\u5408\u3011: \u300C${getCard(isFrontFoe.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8` : `\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9: \u300C${getCard(isFrontFoe.cardId).name}\u300D\u306B3\u30C0\u30E1\u30FC\u30B8`
            });
          }
        } else {
          const dmg = (chougou ? 3 : 2) + bonus;
          for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: chougou ? `\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u3010\u8ABF\u5408\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8` : `\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
            });
          }
        }
        break;
      }
      case "school_corridor":
        for (let y = 0; y < fmt.boardH; y++) {
          for (let x = 0; x < fmt.boardW; x++) {
            if (!unitAt(state2, x, y) && !state2.traps.some((t) => t.x === x && t.y === y)) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                x,
                y,
                label: `\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u5ECA\u4E0B: (${x + 1},${y + 1})\u306B\u7F60\u3092\u7F6E\u304F`
              });
            }
          }
        }
        break;
      case "sweet_lassi": {
        const exp02Ver = getExp02RulesVersion(state2);
        const chougou = isChougouActive(state2, u);
        if (exp02Ver === "v0.2") {
          const healAmt = chougou ? 3 : 2;
          for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: a.uid,
              x: a.x,
              y: a.y,
              label: chougou ? `\u30E9\u30C3\u30B7\u30FC\u3010\u8ABF\u5408\u3011: \u300C${getCard(a.cardId).name}\u300D\u3092${healAmt}\u56DE\u5FA9` : `\u30E9\u30C3\u30B7\u30FC: \u300C${getCard(a.cardId).name}\u300D\u3092${healAmt}\u56DE\u5FA9`
            });
          }
        } else {
          const atkBuff = chougou ? 2 : 1;
          for (const a of allies.filter(
            (ally) => ally.uid !== u.uid && (ally.hp < ally.maxhp || (ally.nextAtkBonus ?? 0) < atkBuff)
          )) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: a.uid,
              x: a.x,
              y: a.y,
              label: chougou ? `\u30E9\u30C3\u30B7\u30FC\u3010\u8ABF\u5408\u3011: \u300C${getCard(a.cardId).name}\u300D\u30921\u56DE\u5FA9\uFF0B\u6B21\u653B\u6483+2` : `\u30E9\u30C3\u30B7\u30FC: \u300C${getCard(a.cardId).name}\u300D\u30921\u56DE\u5FA9\uFF0B\u6B21\u653B\u6483+1`
            });
          }
        }
        break;
      }
      case "burnt_onion":
        for (const f of foes.filter((foe) => {
          const dy = (foe.y - u.y) * frontDir(u.side);
          return foe.x === u.x && dy >= 1 && dy <= 2;
        })) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u7126\u3052\u305F\u7389\u306D\u304E: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "spice_100": {
        const exp02Ver = getExp02RulesVersion(state2);
        const dmg = u.hp <= 2 ? 3 : 2;
        const targets = exp02Ver === "v0.2" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u8F9B\u3055\u30EC\u30D9\u30EB100: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      // ===== EXP03 格ゲー編『連繋の稽古場 — COMBO DOJO』（18枚・v0.1 / v0.3 / v0.3.1 / v0.3.2） =====
      case "onomatopoeia_gamer": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          const combo = isComboTriggered(state2, u, f);
          const dmg = combo ? 4 : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: combo ? `\u64EC\u97F3\u683C\u30B2\u30FC\u30DE\u30FC\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8` : `\u64EC\u97F3\u683C\u30B2\u30FC\u30DE\u30FC: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "forgotten_combo_finger": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
        const comboDmg = exp03Ver === "v0.1" ? 2 : 3;
        for (const f of targets) {
          const combo = isComboTriggered(state2, u, f);
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: combo ? `\u6614\u306E\u30B3\u30F3\u30DC\u6307\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${comboDmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057\uFF0B\u79FB\u52D5\u4E0D\u53EF` : `\u6614\u306E\u30B3\u30F3\u30DC\u6307: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      }
      case "yukkuri_fast": {
        const exp03Ver = getExp03RulesVersion(state2);
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          const combo = isComboTriggered(state2, u, f);
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: combo ? exp03Ver === "v0.1" ? `\u3086\u3063\u304F\u308A\uFF08\u65E9\u53E3\uFF09\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B3\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EA1\u56DE\u5FA9` : `\u3086\u3063\u304F\u308A\uFF08\u65E9\u53E3\uFF09\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B3\u30C0\u30E1\u30FC\u30B8` : `\u3086\u3063\u304F\u308A\uFF08\u65E9\u53E3\uFF09: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "crow_pigeon_turf": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u30AB\u30E9\u30B9\u3068\u30CF\u30C8: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "bgm_only_listener": {
        const exp03Ver = getExp03RulesVersion(state2);
        const oppLink = state2.comboState?.[otherSide(u.side)];
        const hasOwnMark = Boolean(
          oppLink && oppLink.targetUids.some((uid) => allies.some((a) => a.uid === uid))
        );
        const dmg = exp03Ver === "v0.1" ? 1 : hasOwnMark ? 2 : 1;
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: exp03Ver === "v0.1" ? `BGM\u3060\u3051\u8074\u304F\u4EBA: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u5C65\u6B74\u30EA\u30BB\u30C3\u30C8` : hasOwnMark ? `BGM\u3060\u3051\u8074\u304F\u4EBA: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u81EA\u8ECD\u30DE\u30FC\u30AF\u89E3\u9664` : `BGM\u3060\u3051\u8074\u304F\u4EBA: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "dead_button_stick": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        const specialDmg = exp03Ver === "v0.1" || exp03Ver === "v0.3" ? 4 : 3;
        for (const f of targets) {
          const dmg = isComboCard(f.cardId) ? specialDmg : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u30DC\u30BF\u30F3\u6B7B\u30A2\u30B1\u30B3\u30F3: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "crouching_mp": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u3057\u3083\u304C\u307F\u4E2DP: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "corner_freeze":
        for (const f of foes.filter(
          (foe) => foe.x === u.x && Math.abs(foe.y - u.y) >= 1 && Math.abs(foe.y - u.y) <= 2
        )) {
          const isAdj = manhattan(u, f) === 1;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: isAdj ? `\u753B\u9762\u7AEF\u56FA\u307E\u308A: \u96A3\u63A5\u3059\u308B\u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8` : `\u753B\u9762\u7AEF\u56FA\u307E\u308A: \u300C${getCard(f.cardId).name}\u300D\u3092\u5F15\u304D\u5BC4\u305B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "misunderstood_okizeme":
        for (const d of moveDestinations(state2, u)) {
          for (const f of foes) {
            if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: d.x,
                y: d.y,
                label: `\u8D77\u304D\u653B\u3081\u8AA4\u89E3\u5BA2\u7A81\u9032: (${d.x + 1},${d.y + 1})\u304B\u3089\u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      case "one_frame_chance": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        const comboDmg = exp03Ver === "v0.1" ? 3 : 4;
        for (const f of targets) {
          const combo = isComboTriggered(state2, u, f);
          const dmg = combo ? comboDmg : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: combo ? `1\u30D5\u30EC\u306E\u52DD\u6A5F\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8` : `1\u30D5\u30EC\u306E\u52DD\u6A5F: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "jab_spam_man":
        for (const f of adjFoes) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u5F31\u30D1\u30F3\u30C1\u9023\u6253: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "unblockable_claim": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        const baseDmg = exp03Ver === "v0.1" ? 1 : 2;
        for (const f of targets) {
          const combo = isComboTriggered(state2, u, f);
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: combo ? `\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A\u3010\u9023\u7E4B\u3011: \u300C${getCard(f.cardId).name}\u300D\u306B${baseDmg}\u30C0\u30E1\u30FC\u30B8\uFF0B2\u30DE\u30B9\u62BC\u3057\u51FA\u3057` : `\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A: \u300C${getCard(f.cardId).name}\u300D\u306B${baseDmg}\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      }
      case "bad_footsies":
        for (const dx of [-2, 2]) {
          const x = u.x + dx;
          const y = u.y + 2 * frontDir(u.side);
          if (inBoard(x, y, fmt)) {
            const f = unitAt(state2, x, y);
            if (f && f.side !== u.side) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: f.uid,
                x: f.x,
                y: f.y,
                label: `\u8DDD\u96E2\u611F\u30D0\u30B0: \u300C${getCard(f.cardId).name}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      case "failed_throw_tech": {
        const exp03Ver = getExp03RulesVersion(state2);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          const isSpec = f.moveLock > 0 || exp03Ver === "v0.3" && isComboMarkedTarget(state2, u.side, f.uid);
          const dmg = isSpec ? 3 : 2;
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u6295\u3052\u629C\u3051\u5931\u6557\u53F3\u624B: \u300C${getCard(f.cardId).name}\u300D\u306B${dmg}\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      }
      case "cabinet_ashtray":
        for (const f of foes.filter((foe) => {
          const dy = (foe.y - u.y) * frontDir(u.side);
          return foe.x === u.x && dy >= 1 && dy <= 2;
        })) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u5BFE\u6226\u53F0\u306E\u7070\u76BF: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
          });
        }
        break;
      case "lever_mash_time":
        for (const ally of allies.filter((a) => a.uid !== u.uid)) {
          const adjAfterSwap = foes.filter((f) => manhattan(ally, f) === 1);
          if (adjAfterSwap.length === 0) {
            acts.push({
              type: "ACTIVE",
              uid: u.uid,
              targetUid: ally.uid,
              x: ally.x,
              y: ally.y,
              label: `\u30EC\u30D0\u30FC\u30AC\u30C1\u30E3: \u300C${getCard(ally.cardId).name}\u300D\u3068\u4F4D\u7F6E\u5165\u66FF`
            });
          } else {
            for (const foe of adjAfterSwap) {
              acts.push({
                type: "ACTIVE",
                uid: u.uid,
                targetUid: ally.uid,
                secondaryTargetUid: foe.uid,
                x: ally.x,
                y: ally.y,
                label: `\u30EC\u30D0\u30FC\u30AC\u30C1\u30E3: \u300C${getCard(ally.cardId).name}\u300D\u3068\u5165\u66FF\u2192\u300C${getCard(foe.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
              });
            }
          }
        }
        break;
      case "chair_scrape_sound":
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `\u6905\u5B50\u3092\u5F15\u304F\u97F3: \u300C${getCard(f.cardId).name}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057`
          });
        }
        break;
      case "coin_stack_spectator":
        for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
          acts.push({
            type: "ACTIVE",
            uid: u.uid,
            targetUid: a.uid,
            x: a.x,
            y: a.y,
            label: `100\u5186\u7389\u898B\u5B66\u52E2: \u300C${getCard(a.cardId).name}\u300D\u30922\u56DE\u5FA9`
          });
        }
        break;
    }
    return acts;
  }
  function getDeployDestinations(state2, side) {
    if (state2.phase !== "battle" || getReserveCards(state2, side).length === 0) return [];
    const fmt = getMatchFormat(state2);
    const y = backRow(side, fmt);
    const out = [];
    for (let x = 0; x < fmt.boardW; x++) {
      if (!unitAt(state2, x, y)) {
        out.push({ x, y });
      }
    }
    return out;
  }
  function getDeployActions(state2, side) {
    const reserves = getReserveCards(state2, side);
    if (reserves.length === 0) return [];
    const dests = getDeployDestinations(state2, side);
    if (dests.length === 0) return [];
    const acts = [];
    for (const cardId of reserves) {
      const card = getCard(cardId);
      for (const d of dests) {
        acts.push({
          type: "DEPLOY",
          cardId,
          x: d.x,
          y: d.y,
          label: `\u63A7\u3048\u51FA\u6483: \u300C${card.name}\u300D\u2192 (${d.x + 1},${d.y + 1})`
        });
      }
    }
    return acts;
  }
  function getAllActions(state2, side) {
    const acts = [];
    for (const u of aliveUnits(state2, side)) {
      acts.push(...getUnitActions(state2, u));
    }
    acts.push(...getDeployActions(state2, side));
    if (state2.passes[side] < 2) {
      acts.push({ type: "PASS", forced: false, label: "\u4EFB\u610F\u30D1\u30B9" });
    }
    if (acts.length === 0) {
      acts.push({ type: "PASS", forced: true, label: "\u5F37\u5236\u30D1\u30B9" });
    }
    return acts;
  }

  // src/engine/reducer.ts
  function cloneState(state2) {
    return {
      ...state2,
      expansionIds: [...state2.expansionIds],
      initialPool: [...state2.initialPool],
      pool: [...state2.pool],
      picks: { A: [...state2.picks.A], B: [...state2.picks.B] },
      reserve: { ...state2.reserve },
      reserves: state2.reserves ? { A: [...state2.reserves.A], B: [...state2.reserves.B] } : void 0,
      units: state2.units.map((u) => ({ ...u })),
      traps: state2.traps.map((t) => ({ ...t })),
      passes: { ...state2.passes },
      kills: { ...state2.kills },
      log: [...state2.log],
      lastEvents: [],
      comboState: {
        A: state2.comboState?.A ? { ...state2.comboState.A, targetUids: [...state2.comboState.A.targetUids] } : null,
        B: state2.comboState?.B ? { ...state2.comboState.B, targetUids: [...state2.comboState.B.targetUids] } : null
      },
      comboBlockedActive: {
        A: Boolean(state2.comboBlockedActive?.A),
        B: Boolean(state2.comboBlockedActive?.B)
      },
      comboBlockedNext: {
        A: Boolean(state2.comboBlockedNext?.A),
        B: Boolean(state2.comboBlockedNext?.B)
      },
      comboChain: {
        A: state2.comboChain?.A ?? 0,
        B: state2.comboChain?.B ?? 0
      },
      stats: {
        karaageHits: state2.stats?.karaageHits ?? 0,
        nekoHits: state2.stats?.nekoHits ?? 0,
        chougouCount: state2.stats?.chougouCount ?? 0,
        curryTransformCount: state2.stats?.curryTransformCount ?? 0,
        comboCount: state2.stats?.comboCount ?? 0,
        comboResetCount: state2.stats?.comboResetCount ?? 0,
        comboCrowBlocks: state2.stats?.comboCrowBlocks ?? 0,
        comboCounterHits: state2.stats?.comboCounterHits ?? 0
      }
    };
  }
  function makePool(expansionIds, lottery, seed, format = STANDARD_FORMAT) {
    const cards = getCardsForExpansions(expansionIds);
    let rngState = seed;
    const rand = () => {
      const [val, next] = nextRandom(rngState);
      rngState = next;
      return val;
    };
    let pool = [];
    let attempts = 0;
    do {
      const copy = cards.map((c) => c.id);
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      pool = copy.slice(0, Math.min(format.poolSize, copy.length));
      attempts++;
    } while (attempts < 200 && lottery === "competitive" && pool.filter((id) => getCard(id).threat).length > format.maxThreatsInPool);
    if (lottery === "competitive") {
      const threats = cards.filter((c) => c.threat && pool.includes(c.id));
      const budgets = format.counterBudgetByThreats;
      let budget = budgets[threats.length] ?? budgets[budgets.length - 1] ?? 0;
      const isExp01Only = expansionIds.length === 1 && expansionIds[0] === "exp01";
      for (const t of threats) {
        if (budget <= 0) break;
        const counters = cards.filter((c) => (c.counters || []).includes(t.id)).map((c) => c.id);
        if (!isExp01Only && counters.length > 1) {
          for (let i = counters.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            const tmp = counters[i];
            counters[i] = counters[j];
            counters[j] = tmp;
          }
        }
        let have = counters.filter((id) => pool.includes(id)).length;
        for (const cid of counters) {
          if (have >= format.countersPerThreat || budget <= 0) break;
          if (pool.includes(cid)) continue;
          const removable = pool.filter(
            (id) => !getCard(id).threat && !(getCard(id).counters || []).length
          );
          if (!removable.length) break;
          const pickIdx = Math.floor(rand() * removable.length);
          pool[pool.indexOf(removable[pickIdx])] = cid;
          have++;
          budget--;
        }
      }
    }
    return { pool, rngState };
  }
  function createInitialState(opts = {}) {
    const mode = opts.mode ?? "cpu";
    const lottery = opts.lottery ?? "competitive";
    const format = opts.format ?? STANDARD_FORMAT;
    const killsToWin = opts.killsToWin ?? format.killsToWin;
    const expansionIds = normalizeExpansionIds(opts.expansionIds);
    let rngState = opts.seed ?? makeSeed();
    const [coin, nextSeed] = nextRandom(rngState);
    rngState = nextSeed;
    const battleFirst = opts.battleFirst ?? otherSide(coin < 0.5 ? "A" : "B");
    const draftFirst = otherSide(battleFirst);
    let pool;
    if (opts.fixedPool && opts.fixedPool.length === format.poolSize) {
      pool = [...opts.fixedPool];
    } else {
      const poolRes = makePool(expansionIds, lottery, rngState, format);
      pool = poolRes.pool;
      rngState = poolRes.rngState;
    }
    const hasFixedCpu = Boolean(
      opts.fixedCpuPicks && opts.fixedCpuPicks.length === format.picksPerSide
    );
    const picksB = hasFixedCpu ? [...opts.fixedCpuPicks] : [];
    const pickTurn = hasFixedCpu ? "A" : draftFirst;
    const labelOf = (s) => {
      if (mode === "online") return s === "A" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8";
      if (mode === "cpu") return s === "A" ? "\u3042\u306A\u305F" : "CPU";
      return s;
    };
    const firstLabel = labelOf(draftFirst);
    const battleFirstLabel = labelOf(battleFirst);
    return {
      phase: "draft",
      mode,
      lottery,
      killsToWin,
      format,
      expansionIds,
      initialPool: [...pool],
      pool: [...pool],
      picks: { A: [], B: picksB },
      draftFirst,
      pickTurn,
      battleFirst,
      placeTurn: null,
      reserve: { A: null, B: null },
      reserves: { A: [], B: [] },
      units: [],
      traps: [],
      turnSide: null,
      round: 1,
      turnCount: 0,
      passes: { A: 0, B: 0 },
      kills: { A: 0, B: 0 },
      winner: null,
      winReason: null,
      winDetail: null,
      log: [
        `\u30C9\u30E9\u30D5\u30C8\u5148\u624B: ${firstLabel}\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09\uFF0F\u30D0\u30C8\u30EB\u5148\u653B: ${battleFirstLabel}`
      ],
      lastEvents: [],
      rngState,
      nextUid: 1,
      comboState: { A: null, B: null },
      comboBlockedActive: { A: false, B: false },
      comboBlockedNext: { A: false, B: false },
      comboChain: { A: 0, B: 0 },
      stats: {
        karaageHits: 0,
        nekoHits: 0,
        chougouCount: 0,
        curryTransformCount: 0,
        comboCount: 0,
        comboResetCount: 0,
        comboCrowBlocks: 0,
        comboCounterHits: 0
      }
    };
  }
  function sideName(state2, side) {
    if (state2.mode === "online") return side === "A" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8";
    if (state2.mode === "cpu") return side === "A" ? "\u3042\u306A\u305F" : "CPU";
    return side;
  }
  function findUnit(st, uid) {
    if (!uid) return void 0;
    return st.units.find((u) => u.uid === uid && u.hp > 0);
  }
  function unitDisplayName(u) {
    return u.isCurry ? "\u30AB\u30EC\u30FC" : getCard(u.cardId).name;
  }
  function applyDamage(st, u, amount, source, opts = {}) {
    if (u.hp <= 0 || amount <= 0) return 0;
    if (opts.passive || opts.aoe) {
      const kekkai = aliveUnits(st, u.side).find(
        (a) => a.cardId === "kekkai" && a.uid !== u.uid && a.x === u.x && !isPassiveDisabled(a)
      );
      if (kekkai) {
        st.log.push(`\u300C\u5BBF\u306E\u7D50\u754C\u300D\u304C\u300C${unitDisplayName(u)}\u300D\u3092\u5B88\u3063\u305F`);
        st.lastEvents.push({ type: "kekkai_block", uid: u.uid, cardId: u.cardId });
        return 0;
      }
    }
    const exp02Ver = getExp02RulesVersion(st);
    const exp03Ver = getExp03RulesVersion(st);
    let finalAmount = amount;
    if (exp02Ver === "v0.2" && !opts.isErosion && hasAdjacentBurntOnion(st, u)) {
      finalAmount = Math.max(0, finalAmount - 1);
      if (finalAmount === 0) {
        st.log.push(`\u300C\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E\u300D\u304C\u300C${unitDisplayName(u)}\u300D\u306E\u30C0\u30E1\u30FC\u30B8\u3092\u8EFD\u6E1B\u3057\u305F`);
        return 0;
      }
    }
    const reflectOnion = exp02Ver !== "v0.2" && !opts.isErosion && !opts.isReflect && opts.attackerUid ? aliveUnits(st, u.side).find(
      (a) => a.uid !== u.uid && a.cardId === "burnt_onion" && !isPassiveDisabled(a) && manhattan(u, a) === 1
    ) : void 0;
    u.hp -= finalAmount;
    const destroyed = u.hp <= 0;
    st.log.push(
      `\u300C${unitDisplayName(u)}\u300D\u306B${finalAmount}\u30C0\u30E1\u30FC\u30B8\uFF08${source}\uFF09\u6B8BHP${Math.max(u.hp, 0)}`
    );
    st.lastEvents.push({
      type: "damage",
      uid: u.uid,
      cardId: u.cardId,
      amount: finalAmount,
      source,
      destroyed,
      x: u.x,
      y: u.y
    });
    if (exp03Ver === "v0.1" && u.cardId === "crow_pigeon_turf" && !isPassiveDisabled(u) && !opts.isErosion && opts.bySide && opts.bySide !== u.side) {
      st.comboBlockedNext[opts.bySide] = true;
      st.stats.comboCrowBlocks++;
    }
    if (opts.comboTracker && opts.bySide && u.side !== opts.bySide) {
      opts.comboTracker.targetUids.add(u.uid);
    }
    if (destroyed) {
      st.log.push(`\u300C${unitDisplayName(u)}\u300D\u7834\u58CA`);
      if (opts.bySide) {
        st.kills[opts.bySide]++;
      }
    }
    if (reflectOnion && opts.attackerUid) {
      const attacker = st.units.find(
        (a) => a.uid === opts.attackerUid && a.hp > 0 && a.side !== u.side
      );
      if (attacker) {
        st.log.push(
          `\u300C\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E\u300D\u306E\u53CD\u5C04\uFF01\u300C${unitDisplayName(attacker)}\u300D\u306B1\u30C0\u30E1\u30FC\u30B8`
        );
        st.lastEvents.push({
          type: "passive_trigger",
          uid: reflectOnion.uid,
          side: reflectOnion.side,
          cardId: reflectOnion.cardId,
          cardName: getCard(reflectOnion.cardId).name,
          effectName: "\u30C0\u30E1\u30FC\u30B8\u53CD\u5C04\uFF081\u30C0\u30E1\uFF09"
        });
        applyDamage(st, attacker, 1, "\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E\uFF08\u53CD\u5C04\uFF09", {
          passive: true,
          bySide: reflectOnion.side,
          isReflect: true
        });
      }
    }
    return finalAmount;
  }
  function checkTrap(st, u) {
    if (u.hp <= 0) return;
    const idx = st.traps.findIndex(
      (t) => t.x === u.x && t.y === u.y && t.side !== u.side
    );
    if (idx >= 0) {
      const trap = st.traps[idx];
      const kind = trap.kind ?? "ori";
      st.traps.splice(idx, 1);
      st.log.push(`\u300C${unitDisplayName(u)}\u300D\u304C\u7F60\u3092\u8E0F\u3093\u3060`);
      st.lastEvents.push({
        type: "trap_trigger",
        uid: u.uid,
        cardId: u.cardId,
        x: u.x,
        y: u.y,
        kind
      });
      if (kind === "corridor") {
        applyDamage(st, u, 2, "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B", { bySide: trap.side });
        if (u.hp > 0) {
          pushUnit(st, u, 0, frontDir(trap.side), "push");
        }
      } else {
        applyDamage(st, u, 3, "\u3086\u8650\u306E\u6ABB");
        u.moveLock = 2;
        if (u.hp > 0) {
          st.lastEvents.push({ type: "status", uid: u.uid, status: "moveLock" });
        }
      }
    }
  }
  function moveUnitTo(st, u, x, y, emitMove = true) {
    const fromX = u.x;
    const fromY = u.y;
    u.x = x;
    u.y = y;
    if (u.cardId === "ham") u.charged = false;
    if (emitMove) {
      st.lastEvents.push({
        type: "move",
        uid: u.uid,
        cardId: u.cardId,
        fromX,
        fromY,
        toX: x,
        toY: y,
        moveType: getCard(u.cardId).move
      });
    }
    checkTrap(st, u);
  }
  function pushUnit(st, u, dx, dy, kind = "push", comboTracker, bySide) {
    const nx = u.x + dx;
    const ny = u.y + dy;
    if (inBoard(nx, ny, getMatchFormat(st)) && !unitAt(st, nx, ny)) {
      const fromX = u.x;
      const fromY = u.y;
      moveUnitTo(st, u, nx, ny, false);
      st.log.push(
        kind === "pull" ? `\u300C${getCard(u.cardId).name}\u300D\u304C\u5F15\u304D\u5BC4\u305B\u3089\u308C\u305F` : `\u300C${getCard(u.cardId).name}\u300D\u304C\u62BC\u3057\u51FA\u3055\u308C\u305F`
      );
      st.lastEvents.push({
        type: "push",
        uid: u.uid,
        cardId: u.cardId,
        fromX,
        fromY,
        toX: nx,
        toY: ny,
        kind
      });
      if (kind === "push" && comboTracker && bySide && u.side !== bySide) {
        comboTracker.targetUids.add(u.uid);
      }
      return true;
    }
    return false;
  }
  function checkWin(st, causeHint) {
    if (st.winner) return true;
    const aAlive = aliveUnits(st, "A").length;
    const bAlive = aliveUnits(st, "B").length;
    const aReached = st.kills.A >= st.killsToWin || bAlive === 0;
    const bReached = st.kills.B >= st.killsToWin || aAlive === 0;
    if (st.kills.A >= st.killsToWin && st.kills.B >= st.killsToWin || aAlive === 0 && bAlive === 0) {
      st.winner = "draw";
      st.winReason = "draw";
    } else if (aReached) {
      st.winner = "A";
      st.winReason = bAlive === 0 ? "annihilation" : "kills";
    } else if (bReached) {
      st.winner = "B";
      st.winReason = aAlive === 0 ? "annihilation" : "kills";
    }
    if (st.winner) {
      st.phase = "end";
      let detail = st.winReason || "annihilation";
      if (causeHint === "erosion" && st.lastEvents.some((e) => e.type === "erosion_tick")) {
        detail = "erosion";
      } else if (st.lastEvents.some((e) => e.type === "trap_trigger") && st.lastEvents.some(
        (e) => e.type === "damage" && e.destroyed && (e.source === "\u3086\u8650\u306E\u6ABB" || e.source === "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B")
      )) {
        detail = "trap";
      }
      st.winDetail = detail;
      st.log.push(
        st.winner === "draw" ? "\u5F15\u304D\u5206\u3051" : `${sideName(st, st.winner)} \u306E\u52DD\u5229`
      );
      st.lastEvents.push({
        type: "win",
        winner: st.winner,
        reason: st.winReason || "annihilation",
        detail
      });
      return true;
    }
    return false;
  }
  function executeEndRound(st) {
    const fmt = getMatchFormat(st);
    const centerRow = getCenterRow(st);
    for (const u of aliveUnits(st).filter(
      (a) => a.cardId === "taakaku" && !isPassiveDisabled(a)
    )) {
      const centerFoes = aliveUnits(st, otherSide(u.side)).filter(
        (foe) => foe.y === centerRow
      );
      if (centerFoes.length > 0) {
        st.lastEvents.push({
          type: "passive_trigger",
          uid: u.uid,
          side: u.side,
          cardId: u.cardId,
          cardName: getCard(u.cardId).name,
          effectName: "\u4E2D\u592E\u5217\u5236\u5727\uFF081\u30C0\u30E1\uFF09"
        });
      }
      for (const f of centerFoes) {
        applyDamage(st, f, 1, "\u30BF\u30FC\u89D2\uFF08\u4E2D\u592E\u5217\uFF09", { passive: true, bySide: u.side, attackerUid: u.uid });
      }
    }
    const targets = aliveUnits(st).map((u) => ({ u, d: erosionDamageAt(st.round, u.x, u.y, fmt) })).filter((t) => t.d > 0);
    if (targets.length > 0) {
      st.log.push(`\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\uFF08R${st.round}\u7D42\u4E86\u6642\uFF09`);
      const damagedUids = [];
      for (const { u, d } of targets) {
        applyDamage(st, u, d, "\u4FB5\u98DF", { bySide: otherSide(u.side), isErosion: true });
        damagedUids.push(u.uid);
      }
      st.lastEvents.push({
        type: "erosion_tick",
        round: st.round,
        level: erosionLevelAt(st.round, fmt) === 2 ? 2 : 1,
        damagedUids
      });
    }
  }
  function emitActiveUse(st, u, effectName, kind, opts = {}) {
    const card = getCard(u.cardId);
    st.lastEvents.push({
      type: "active_use",
      uid: u.uid,
      side: u.side,
      cardId: u.cardId,
      cardName: unitDisplayName(u),
      effectName,
      targetUid: opts.targetUid,
      fromX: u.x,
      fromY: u.y,
      toX: opts.toX,
      toY: opts.toY,
      isThreat: !!card.threat,
      kind,
      chougou: opts.chougou,
      combo: opts.combo,
      comboCount: opts.comboCount
    });
  }
  function resolveComboActivation(st, u, target, bonusText, tracker) {
    if (isComboBlockedByCrow(st, u, target)) {
      st.stats.comboCrowBlocks++;
      st.log.push(`\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u5272\u308A\u8FBC\u307F\u306B\u3088\u308A\u300C${unitDisplayName(u)}\u300D\u306E\u300E\u9023\u7E4B\u300F\u304C\u4E0D\u767A\uFF01`);
      return { triggered: false, comboCount: 0, counterUnit: null };
    }
    if (!isComboTriggered(st, u, target)) {
      return { triggered: false, comboCount: 0, counterUnit: null };
    }
    st.stats.comboCount++;
    const nextCount = Math.max(2, (st.comboChain[u.side] || 1) + 1);
    st.comboChain[u.side] = nextCount;
    tracker.triggeredCombo = true;
    st.log.push(`\u3010\u9023\u7E4B ${nextCount}HIT!\u3011\u300C${unitDisplayName(u)}\u300D\u306E\u8FFD\u6483\uFF08${bonusText}\uFF09`);
    st.lastEvents.push({
      type: "combo_trigger",
      uid: u.uid,
      side: u.side,
      cardId: u.cardId,
      cardName: unitDisplayName(u),
      targetUid: target.uid,
      targetX: target.x,
      targetY: target.y,
      comboCount: nextCount,
      bonusText
    });
    const counterUnit = target.cardId === "crouching_mp" && !isPassiveDisabled(target) ? target : null;
    return { triggered: true, comboCount: nextCount, counterUnit };
  }
  function applyCrouchingMpCounter(st, attacker, counterUnit) {
    if (!counterUnit || attacker.hp <= 0) return;
    st.stats.comboCounterHits++;
    st.log.push(
      `\u300C\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP\u300D\u304C\u300E\u9023\u7E4B\u300F\u306B\u66B4\u308C\u53CD\u6483\uFF01\u300C${unitDisplayName(attacker)}\u300D\u306B2\u30C0\u30E1\u30FC\u30B8\u8FD4\u3057`
    );
    st.lastEvents.push({
      type: "passive_trigger",
      uid: counterUnit.uid,
      side: counterUnit.side,
      cardId: counterUnit.cardId,
      cardName: getCard(counterUnit.cardId).name,
      effectName: "\u9023\u7E4B\u53CD\u6483\uFF082\u30C0\u30E1\u8FD4\u3057\uFF09"
    });
    applyDamage(st, attacker, 2, "\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP\uFF08\u53CD\u6483\uFF09", {
      passive: true,
      bySide: counterUnit.side,
      isReflect: true
    });
  }
  function getActiveAtkBonus(u) {
    if (isPassiveDisabled(u)) return 0;
    return u.nextAtkBonus && u.nextAtkBonus > 0 ? u.nextAtkBonus : 0;
  }
  function pruneDeadComboMarks(st) {
    for (const s of ["A", "B"]) {
      const link = st.comboState[s];
      if (!link) continue;
      const opp = otherSide(s);
      const aliveTargets = link.targetUids.filter(
        (uid) => st.units.some((u) => u.uid === uid && u.side === opp && u.hp > 0)
      );
      if (aliveTargets.length === 0) {
        st.comboState[s] = null;
        st.comboChain[s] = 0;
      } else if (aliveTargets.length !== link.targetUids.length) {
        link.targetUids = [aliveTargets[0]];
      }
    }
  }
  function executeActive(st, action) {
    const u = findUnit(st, action.uid);
    if (!u || u.sealed > 0) return null;
    const target = findUnit(st, action.targetUid);
    const secondaryTarget = findUnit(st, action.secondaryTargetUid);
    const eventStartIdx = st.lastEvents.length;
    const atkBonus = getActiveAtkBonus(u);
    let atkBonusConsumed = false;
    const dealActiveDamage = (victim, baseAmount, source, extra = {}) => {
      atkBonusConsumed = true;
      return applyDamage(st, victim, baseAmount + atkBonus, source, {
        aoe: extra.aoe,
        bySide: u.side,
        attackerUid: u.uid
      });
    };
    const tracker = {
      initiatorUid: u.uid,
      initiatorCardId: u.cardId,
      primaryTargetUid: u.cardId === "lever_mash_time" ? secondaryTarget?.uid : target && target.side !== u.side ? target.uid : void 0,
      targetUids: /* @__PURE__ */ new Set(),
      triggeredCombo: false
    };
    switch (u.cardId) {
      case "maap":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u62BC\u3057\u51FA\u3057\u5F37\u6483\uFF082\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09", "push", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u30DE\u30FC\u30D7");
          if (target.hp > 0) pushUnit(st, target, 0, frontDir(u.side), "push");
        }
        break;
      case "sasaki":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u8B70\u8AD6\u653B\u6483\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC");
        }
        break;
      case "ham":
        if (!u.charged) {
          emitActiveUse(st, u, "\u30C1\u30E3\u30FC\u30B8\u5F85\u6A5F", "charge", { toX: u.x, toY: u.y });
          u.charged = true;
          st.log.push("\u751F\u30CF\u30FC\u30E0\u304C\u30C1\u30E3\u30FC\u30B8\u3057\u305F");
          st.lastEvents.push({ type: "status", uid: u.uid, status: "charged" });
        } else if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u751F\u30CF\u30FC\u30E0\u7832\uFF08\u9060\u8DDD\u96E23\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          u.charged = false;
          dealActiveDamage(target, 3, "\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0");
        }
        break;
      case "soutou":
        if (target && target.side !== u.side) {
          const dmg = target.hp >= 6 ? 4 : 2;
          emitActiveUse(st, u, dmg === 4 ? "HP6\u4EE5\u4E0A\u7279\u52B9\uFF084\u30C0\u30E1\uFF09" : "\u8001\u306E\u4E00\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, dmg, "\u76F8\u5F53\u8001");
        }
        break;
      case "wani":
        if (target && target.side !== u.side) {
          const isAdj = manhattan(u, target) === 1;
          const dmg = isAdj ? 2 : 1;
          emitActiveUse(
            st,
            u,
            isAdj ? "\u81F3\u8FD1\u54AC\u6483\uFF08\u96A3\u63A52\u30C0\u30E1\uFF09" : "\u5F15\u304D\u5BC4\u305B\u54AC\u6483\uFF08\u5F15\u5BC4\uFF0B1\u30C0\u30E1\uFF09",
            isAdj ? "attack" : "pull",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u30EF\u30CB\uFF08\u672C\u7269\uFF09");
          if (target.hp > 0 && !isAdj) {
            pushUnit(st, target, 0, target.y < u.y ? 1 : -1, "pull");
          }
        }
        break;
      case "kekkai":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u7D50\u754C\u6253\u3061\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u5BBF\u306E\u7D50\u754C");
        }
        break;
      case "sokudo":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u901A\u904E\u4E00\u9583\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u79D2\u901F\u306E\u4F55\u304B");
        }
        break;
      case "kisei":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u66F8\u304D\u8FBC\u307F\u898F\u5236\uFF082\u30C0\u30E1\uFF0B\u5C01\u3058\uFF09", "seal", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u66F8\u304D\u8FBC\u307F\u898F\u5236");
          target.sealed = 2;
          if (target.hp > 0) {
            st.lastEvents.push({ type: "status", uid: target.uid, status: "sealed" });
          }
        }
        break;
      case "karaage":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u5510\u63DA\u3052\u30B3\u30F3\u30DC\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          st.stats.karaageHits++;
          dealActiveDamage(target, 2, "\u5510\u63DA\u3052\u30B3\u30F3\u30DC");
        }
        break;
      case "neko":
        if (action.x !== void 0 && action.y !== void 0 && target && target.side !== u.side) {
          emitActiveUse(st, u, "\u732B\u30D1\u30F3\u30C1\u7A81\u9032\uFF08\u79FB\u52D5\uFF0B1\u30C0\u30E1\uFF09", "rush", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          moveUnitTo(st, u, action.x, action.y);
          if (u.hp > 0) {
            st.stats.nekoHits++;
            dealActiveDamage(target, 1, "\u732B\u30D1\u30F3\u30C1");
          }
        }
        break;
      case "uyu":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u659C\u3081\u5C04\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u3046\u309B\u3085\u309B");
        }
        break;
      case "celebu":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u62BC\u3057\u51FA\u3057\u6383\u9664\uFF081\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09", "push", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u30BB\u30EC\u30D6\u5A5A\u30BF\u30FC\u30DE\u30FC");
          if (target.hp > 0) pushUnit(st, target, 0, frontDir(u.side), "push");
        }
        break;
      case "nafuda":
        if (target && target.uid !== u.uid) {
          emitActiveUse(
            st,
            u,
            target.side === u.side ? "\u4F4D\u7F6E\u5165\u66FF\uFF08\u5473\u65B91\u56DE\u5FA9\uFF09" : "\u4F4D\u7F6E\u5165\u66FF\uFF08\u65751\u30C0\u30E1\uFF09",
            "swap",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          const ux = u.x;
          const uy = u.y;
          const tx = target.x;
          const ty = target.y;
          u.x = tx;
          u.y = ty;
          target.x = ux;
          target.y = uy;
          st.lastEvents.push({
            type: "swap",
            uidA: u.uid,
            uidB: target.uid,
            ax: u.x,
            ay: u.y,
            bx: target.x,
            by: target.y
          });
          checkTrap(st, u);
          checkTrap(st, target);
          if (target.hp > 0) {
            if (target.side !== u.side) {
              dealActiveDamage(target, 1, "\u4F50\u3005\u6728\u306E\u540D\u672D");
            } else {
              const before = target.hp;
              target.hp = Math.min(target.maxhp, target.hp + 1);
              if (target.hp > before) {
                st.log.push(`\u300C${getCard(target.cardId).name}\u300D\u56DE\u5FA9 \u6B8BHP${target.hp}`);
                st.lastEvents.push({
                  type: "heal",
                  uid: target.uid,
                  cardId: target.cardId,
                  amount: target.hp - before,
                  x: target.x,
                  y: target.y
                });
              }
            }
          }
        }
        break;
      case "ori":
        if (action.x !== void 0 && action.y !== void 0) {
          if (inBoard(action.x, action.y, getMatchFormat(st)) && !unitAt(st, action.x, action.y) && !st.traps.some((t) => t.x === action.x && t.y === action.y)) {
            emitActiveUse(st, u, "\u7F60\u8A2D\u7F6E\uFF08\u3086\u8650\u306E\u6ABB\uFF09", "trap", {
              toX: action.x,
              toY: action.y
            });
            st.traps.push({
              id: `trap_${st.nextUid++}`,
              x: action.x,
              y: action.y,
              side: u.side
            });
            st.log.push(`\u7F60\u3092(${action.x + 1},${action.y + 1})\u306B\u8A2D\u7F6E`);
            st.lastEvents.push({
              type: "trap_set",
              x: action.x,
              y: action.y,
              side: u.side
            });
          }
        }
        break;
      case "doctor":
        if (target && target.side === u.side && target.uid !== u.uid) {
          emitActiveUse(st, u, "\u5FDC\u6025\u51E6\u7F6E\uFF08\u5473\u65B92\u56DE\u5FA9\uFF09", "heal", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          const before = target.hp;
          target.hp = Math.min(target.maxhp, target.hp + 2);
          const healed = target.hp - before;
          st.log.push(`\u300C${getCard(target.cardId).name}\u300D\u56DE\u5FA9 \u6B8BHP${target.hp}`);
          if (healed > 0) {
            st.lastEvents.push({
              type: "heal",
              uid: target.uid,
              cardId: target.cardId,
              amount: healed,
              x: target.x,
              y: target.y
            });
          }
        }
        break;
      case "taakaku":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u89D2\u6253\u3061\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u30BF\u30FC\u89D2");
        }
        break;
      case "ishi":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u540C\u5217\u5C04\u6483\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u81EA\u5DF1\u7D39\u4ECB\u3092\u805E\u304B\u3055\u308C\u305F\u77F3");
        }
        break;
      case "dangan":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u5F3E\u4E38\u6483\u3061\u629C\u304D\uFF083\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 3, "\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38");
        }
        break;
      // ===== EXP02 カレー編（18枚・v0.3） =====
      case "turmeric_rice":
        if (u.isCurry) {
          if (target && target.side !== u.side) {
            const isAdj = manhattan(u, target) === 1;
            const dmg = isAdj ? 3 : 2;
            emitActiveUse(
              st,
              u,
              isAdj ? "\u30AB\u30EC\u30FC\uFF08\u96A3\u63A53\u30C0\u30E1\uFF09" : "\u30AB\u30EC\u30FC\uFF082\u30DE\u30B9\u4EE5\u51852\u30C0\u30E1\uFF09",
              "attack",
              {
                targetUid: target.uid,
                toX: target.x,
                toY: target.y
              }
            );
            dealActiveDamage(target, dmg, "\u30AB\u30EC\u30FC");
          }
        } else {
          const chougou = isChougouActive(st, u);
          if (chougou) {
            st.stats.chougouCount++;
            st.stats.curryTransformCount++;
            const withTurmeric = hasAdjacentTurmericAt(st, u, u.x, u.y);
            if (target && target.side !== u.side) {
              const bonus = getChougouDamageBonusAt(st, u, u.x, u.y);
              const dmg = 1 + bonus;
              emitActiveUse(
                st,
                u,
                withTurmeric ? `\u8ABF\u5408\u30FB\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB\uFF08HP6\u5168\u56DE\u5FA9\uFF0B${dmg}\u30C0\u30E1\uFF09` : `\u8ABF\u5408\u30FB\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB\uFF08HP+2\uFF0B${dmg}\u30C0\u30E1\uFF09`,
                "transform",
                {
                  targetUid: target.uid,
                  toX: target.x,
                  toY: target.y,
                  chougou: true
                }
              );
              dealActiveDamage(target, dmg, "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\uFF08\u8ABF\u5408\uFF09");
            } else {
              emitActiveUse(
                st,
                u,
                withTurmeric ? `\u8ABF\u5408\u30FB\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB\uFF08HP6\u5168\u56DE\u5FA9\uFF09` : `\u8ABF\u5408\u30FB\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB\uFF08HP+2\uFF09`,
                "transform",
                {
                  toX: u.x,
                  toY: u.y,
                  chougou: true
                }
              );
            }
            u.isCurry = true;
            u.maxhp = 6;
            const beforeHp = u.hp;
            u.hp = withTurmeric ? 6 : Math.min(6, u.hp + 2);
            st.log.push(
              withTurmeric ? `\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300F\u304C\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300F\u3068\u8ABF\u5408\u3057\u300E\u30AB\u30EC\u30FC\u300F\u306B\u5909\u8EAB\uFF01\uFF08HP6\u5168\u56DE\u5FA9\uFF09` : `\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300F\u304C\u8ABF\u5408\u3067\u300E\u30AB\u30EC\u30FC\u300F\u306B\u5909\u8EAB\uFF01\uFF08HP${beforeHp}\u2192${u.hp}/6\uFF09`
            );
            st.lastEvents.push({
              type: "curry_transform",
              uid: u.uid,
              side: u.side,
              hp: u.hp,
              fullHeal: withTurmeric
            });
            if (u.hp > beforeHp) {
              st.lastEvents.push({
                type: "heal",
                uid: u.uid,
                cardId: u.cardId,
                amount: u.hp - beforeHp,
                x: u.x,
                y: u.y
              });
            }
          } else if (target && target.side !== u.side) {
            emitActiveUse(st, u, "\u30E9\u30A4\u30B9\u6253\u3061\uFF081\u30C0\u30E1\uFF09", "attack", {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            });
            dealActiveDamage(target, 1, "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9");
          }
        }
        break;
      case "spicy_thali": {
        const exp02Ver = getExp02RulesVersion(st);
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        if (exp02Ver === "v0.2") {
          if (chougou) {
            const fcY = u.y + frontDir(u.side);
            const hits = aliveUnits(st, otherSide(u.side)).filter(
              (f) => f.y === fcY && Math.abs(f.x - u.x) <= 1
            );
            if (hits.length > 0) {
              st.stats.chougouCount++;
              const dmg = 3 + bonus;
              emitActiveUse(st, u, `\u8ABF\u5408\u30FB\u524D\u6A2A3\u30DE\u30B9\u713C\u304D\uFF08${dmg}\u30C0\u30E1\uFF09`, "aoe", {
                targetUid: target?.uid ?? hits[0].uid,
                toX: u.x,
                toY: fcY,
                chougou: true
              });
              for (const f of hits) {
                dealActiveDamage(f, dmg, "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\uFF08\u8ABF\u5408\u524D\u6A2A3\u30DE\u30B9\uFF09", { aoe: true });
              }
            }
          } else if (target && target.side !== u.side) {
            emitActiveUse(st, u, "\u6FC0\u8F9B\u30B9\u30D1\u30A4\u30B9\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            });
            dealActiveDamage(target, 2, "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC");
          }
        } else if (target && target.side !== u.side) {
          if (chougou) {
            const targetRow = target.y;
            const hits = aliveUnits(st, otherSide(u.side)).filter((f) => f.y === targetRow);
            st.stats.chougouCount++;
            const mainDmg = (exp02Ver === "v0.3" ? 3 : 2) + bonus;
            const subDmg = 2 + bonus;
            emitActiveUse(
              st,
              u,
              exp02Ver === "v0.3" ? `\u8ABF\u5408\u30FB\u6A2A\u5217\u713C\u304D\uFF08\u4E3B${mainDmg}/\u4ED6${subDmg}\u30C0\u30E1\uFF09` : `\u8ABF\u5408\u30FB\u6A2A\u5217\u713C\u304D\uFF08\u4E00\u5F8B${subDmg}\u30C0\u30E1\uFF09`,
              "aoe",
              {
                targetUid: target.uid,
                toX: target.x,
                toY: targetRow,
                chougou: true
              }
            );
            for (const f of hits) {
              const d = f.uid === target.uid ? mainDmg : subDmg;
              dealActiveDamage(f, d, "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\uFF08\u8ABF\u5408\u6A2A\u5217\u713C\u304D\uFF09", { aoe: true });
            }
          } else {
            emitActiveUse(st, u, "\u6FC0\u8F9B\u30B9\u30D1\u30A4\u30B9\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            });
            dealActiveDamage(target, 2, "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC");
          }
        }
        break;
      }
      case "second_day_pot":
        if (target && target.side !== u.side) {
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const dmg = 2 + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `\u8ABF\u5408\u30FB\u4E8C\u65E5\u76EE\u306E\u716E\u8FBC\u307F\uFF08${dmg}\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09` : "\u716E\u8FBC\u307F\u5C04\u6483\uFF082\u30C0\u30E1\uFF09",
            chougou ? "push" : "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou
            }
          );
          dealActiveDamage(target, dmg, "\u4E8C\u65E5\u76EE\u306E\u934B");
          if (chougou && target.hp > 0) {
            pushUnit(st, target, 0, frontDir(u.side), "push");
          }
        }
        break;
      case "fukujinzuke":
        if (target && target.side !== u.side) {
          const exp02Ver = getExp02RulesVersion(st);
          const bonusCond = exp02Ver === "v0.2" ? manhattan(u, target) === 1 || isChougouCard(target.cardId) : aliveUnits(st, target.side).some(
            (a) => a.uid !== target.uid && manhattan(target, a) === 1
          ) || isChougouCard(target.cardId);
          const dmg = bonusCond ? 2 : 1;
          emitActiveUse(
            st,
            u,
            dmg === 2 ? "\u8D64\u6C41\u8ABF\u5408\u5D29\u3057\uFF082\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09" : "\u8D64\u6C41\u62BC\u3057\u51FA\u3057\uFF081\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09",
            "push",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41");
          if (target.hp > 0) {
            const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
            const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
            pushUnit(st, target, dx, dy, "push");
          }
        }
        break;
      case "rakkyo":
        if (target && target.side !== u.side) {
          const isSpecial = Boolean(target.isCurry) || target.hp >= 6;
          const dmg = isSpecial ? 4 : 2;
          emitActiveUse(
            st,
            u,
            isSpecial ? "\u30AB\u30EC\u30FC/HP6\u7279\u52B9\uFF084\u30C0\u30E1\uFF09" : "\u3089\u3063\u304D\u3087\u3046\u6253\u3061\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u3089\u3063\u304D\u3087\u3046\u3092\u6700\u5F8C\u307E\u3067\u6B8B\u3059\u4EBA");
        }
        break;
      case "hard_rice":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u786C\u7C73\u6253\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73");
        }
        break;
      case "free_naan":
        if (target && target.side !== u.side) {
          const isAdj = manhattan(u, target) === 1;
          const dmg = isAdj ? 2 : 1;
          emitActiveUse(
            st,
            u,
            isAdj ? "\u81F3\u8FD1\u304A\u304B\u308F\u308A\uFF08\u96A3\u63A52\u30C0\u30E1\uFF09" : "\u304A\u304B\u308F\u308A\u5F15\u304D\u5BC4\u305B\uFF08\u5F15\u5BC4\uFF0B1\u30C0\u30E1\uFF09",
            isAdj ? "attack" : "pull",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u30CA\u30F3\u304A\u304B\u308F\u308A\u7121\u6599\u306B\u91E3\u3089\u308C\u305F\u5BA2");
          if (target.hp > 0 && !isAdj) {
            pushUnit(st, target, 0, target.y < u.y ? 1 : -1, "pull");
          }
        }
        break;
      case "water_drinker":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u5473\u899A\u9EBB\u75FA\uFF082\u30C0\u30E1\uFF0B\u5F37\u5316\u30FB\u30D1\u30C3\u30B7\u30D6\u5C01\u3058\uFF09", "seal", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2");
          target.buffSealed = 2;
          if (target.charged) target.charged = false;
          if (target.nextAtkBonus) target.nextAtkBonus = 0;
          if (target.hp > 0) {
            st.lastEvents.push({ type: "status", uid: target.uid, status: "buffSealed" });
          }
        }
        break;
      case "turmeric":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u6253\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF");
        }
        break;
      case "empty_retort":
        if (action.x !== void 0 && action.y !== void 0 && target && target.side !== u.side) {
          const exp02Ver = getExp02RulesVersion(st);
          const startChougou = isChougouActive(st, u);
          const startBonus = startChougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          moveUnitTo(st, u, action.x, action.y);
          if (u.hp > 0) {
            const chougou = exp02Ver === "v0.2" ? isChougouActiveAt(st, u, u.x, u.y) : startChougou;
            const bonus = chougou ? exp02Ver === "v0.2" ? getChougouDamageBonusAt(st, u, u.x, u.y) : startBonus : 0;
            const dmg = (chougou ? 3 : 1) + bonus;
            if (chougou) st.stats.chougouCount++;
            emitActiveUse(
              st,
              u,
              chougou ? `\u8ABF\u5408\u30FB\u30EC\u30C8\u30EB\u30C8\u7A81\u9032\uFF08${dmg}\u30C0\u30E1\uFF09` : "\u30EC\u30C8\u30EB\u30C8\u7A81\u9032\uFF08\u79FB\u52D5\uFF0B1\u30C0\u30E1\uFF09",
              "rush",
              {
                targetUid: target.uid,
                toX: target.x,
                toY: target.y,
                chougou
              }
            );
            dealActiveDamage(target, dmg, "\u5177\u306E\u306A\u3044\u30EC\u30C8\u30EB\u30C8");
          }
        }
        break;
      case "instant_coffee":
        if (target && target.side !== u.side) {
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const dmg = (chougou ? 2 : 1) + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `\u8ABF\u5408\u30FB\u96A0\u3057\u5473\u62D8\u675F\uFF08${dmg}\u30C0\u30E1\uFF0B\u79FB\u52D5\u4E0D\u53EF\uFF09` : "\u96A0\u3057\u5473\u5C04\u6483\uFF081\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou
            }
          );
          dealActiveDamage(target, dmg, "\u96A0\u3057\u5473\u306E\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC");
          if (chougou && target.hp > 0) {
            target.moveLock = 2;
            st.lastEvents.push({ type: "status", uid: target.uid, status: "moveLock" });
          }
        }
        break;
      case "wrong_ratio":
        if (target && target.side !== u.side) {
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const dmg = 2 + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `\u8ABF\u5408\u30FB\u504F\u914D\u62BC\u3057\u51FA\u3057\uFF08${dmg}\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09` : "\u504F\u914D\u5C04\u6483\uFF082\u30C0\u30E1\uFF09",
            chougou ? "push" : "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou
            }
          );
          dealActiveDamage(target, dmg, "\u30EB\u30FC\u3068\u3054\u98EF\u306E\u914D\u5206\u3092\u9593\u9055\u3048\u305F\u76BF");
          if (chougou && target.hp > 0) {
            if (getExp02RulesVersion(st) === "v0.2") {
              const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
              const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
              pushUnit(st, target, dx, dy, "push");
            } else {
              pushUnit(st, target, 0, frontDir(u.side), "push");
            }
          }
        }
        break;
      case "big_naan":
        if (target && target.side !== u.side) {
          const exp02Ver = getExp02RulesVersion(st);
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const dmg = (exp02Ver === "v0.2" ? 2 : chougou ? 2 : 1) + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `\u8ABF\u5408\u30FB\u713C\u304D\u305F\u3066\u5927\u30CA\u30F3\uFF08${dmg}\u30C0\u30E1\uFF0B\u81EA1\u56DE\u5FA9\uFF09` : `\u30CA\u30F3\u6253\u3061\uFF08${dmg}\u30C0\u30E1\uFF09`,
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou
            }
          );
          dealActiveDamage(target, dmg, "\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3\uFF08\u3067\u304B\u3044\uFF09");
          if (chougou && u.hp > 0) {
            const before = u.hp;
            u.hp = Math.min(u.maxhp, u.hp + 1);
            const healed = u.hp - before;
            if (healed > 0) {
              st.log.push(`\u300C${unitDisplayName(u)}\u300D\u56DE\u5FA9 \u6B8BHP${u.hp}`);
              st.lastEvents.push({
                type: "heal",
                uid: u.uid,
                cardId: u.cardId,
                amount: healed,
                x: u.x,
                y: u.y
              });
            }
          }
        }
        break;
      case "garam_masala":
        if (target && target.side !== u.side) {
          const exp02Ver = getExp02RulesVersion(st);
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const base = exp02Ver === "v0.2" ? chougou ? 4 : 3 : chougou ? 3 : 2;
          const dmg = base + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `\u8ABF\u5408\u30FB\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u7206\u6563\uFF08${dmg}\u30C0\u30E1\uFF09` : `\u30B9\u30D1\u30A4\u30B9\u6253\u3061\uFF08${dmg}\u30C0\u30E1\uFF09`,
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou
            }
          );
          dealActiveDamage(target, dmg, "\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u306E\u84CB\u304C\u5916\u308C\u305F\u77AC\u9593");
        }
        break;
      case "school_corridor":
        if (action.x !== void 0 && action.y !== void 0) {
          if (inBoard(action.x, action.y, getMatchFormat(st)) && !unitAt(st, action.x, action.y) && !st.traps.some((t) => t.x === action.x && t.y === action.y)) {
            emitActiveUse(st, u, "\u7F60\u8A2D\u7F6E\uFF08\u7D66\u98DF\u30AB\u30EC\u30FC\u5ECA\u4E0B\uFF09", "trap", {
              toX: action.x,
              toY: action.y
            });
            st.traps.push({
              id: `trap_${st.nextUid++}`,
              x: action.x,
              y: action.y,
              side: u.side,
              kind: "corridor"
            });
            st.log.push(`\u7F60\uFF08\u30AB\u30EC\u30FC\u5ECA\u4E0B\uFF09\u3092(${action.x + 1},${action.y + 1})\u306B\u8A2D\u7F6E`);
            st.lastEvents.push({
              type: "trap_set",
              x: action.x,
              y: action.y,
              side: u.side,
              kind: "corridor"
            });
          }
        }
        break;
      case "sweet_lassi":
        if (target && target.side === u.side && target.uid !== u.uid) {
          const exp02Ver = getExp02RulesVersion(st);
          const chougou = isChougouActive(st, u);
          if (chougou) st.stats.chougouCount++;
          if (exp02Ver === "v0.2") {
            const healAmt = chougou ? 3 : 2;
            emitActiveUse(
              st,
              u,
              chougou ? `\u8ABF\u5408\u30FB\u6975\u7518\u30E9\u30C3\u30B7\u30FC\uFF08${healAmt}\u56DE\u5FA9\uFF09` : `\u30E9\u30C3\u30B7\u30FC\uFF08${healAmt}\u56DE\u5FA9\uFF09`,
              "heal",
              {
                targetUid: target.uid,
                toX: target.x,
                toY: target.y,
                chougou
              }
            );
            const before = target.hp;
            target.hp = Math.min(target.maxhp, target.hp + healAmt);
            const healed = target.hp - before;
            st.log.push(`\u300C${unitDisplayName(target)}\u300DHP${target.hp}/${target.maxhp}`);
            if (healed > 0) {
              st.lastEvents.push({
                type: "heal",
                uid: target.uid,
                cardId: target.cardId,
                amount: healed,
                x: target.x,
                y: target.y
              });
            }
          } else {
            const atkBuff = chougou ? 2 : 1;
            emitActiveUse(
              st,
              u,
              chougou ? "\u8ABF\u5408\u30FB\u6975\u7518\u30E9\u30C3\u30B7\u30FC\uFF081\u56DE\u5FA9\uFF0B\u6B21\u653B\u6483+2\uFF09" : "\u30E9\u30C3\u30B7\u30FC\uFF081\u56DE\u5FA9\uFF0B\u6B21\u653B\u6483+1\uFF09",
              "heal",
              {
                targetUid: target.uid,
                toX: target.x,
                toY: target.y,
                chougou
              }
            );
            const before = target.hp;
            target.hp = Math.min(target.maxhp, target.hp + 1);
            const healed = target.hp - before;
            target.nextAtkBonus = Math.max(target.nextAtkBonus ?? 0, atkBuff);
            st.log.push(
              `\u300C${unitDisplayName(target)}\u300DHP${target.hp}/${target.maxhp}\u30FB\u6B21\u306E\u653B\u6483\u30C0\u30E1\u30FC\u30B8+${target.nextAtkBonus}`
            );
            if (healed > 0) {
              st.lastEvents.push({
                type: "heal",
                uid: target.uid,
                cardId: target.cardId,
                amount: healed,
                x: target.x,
                y: target.y
              });
            }
            st.lastEvents.push({ type: "status", uid: target.uid, status: "atkBuff" });
          }
        }
        break;
      case "burnt_onion":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u7126\u3052\u7389\u306D\u304E\u5C04\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E");
        }
        break;
      case "spice_100":
        if (target && target.side !== u.side) {
          const dmg = u.hp <= 2 ? 3 : 2;
          emitActiveUse(
            st,
            u,
            dmg === 3 ? "\u7121\u8A00\u306E\u80CC\u6C34\u6483\uFF083\u30C0\u30E1\uFF09" : "\u6FC0\u8F9B\u6253\u6483\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u8F9B\u3055\u30EC\u30D9\u30EB100\u3092\u983C\u3093\u3067\u7121\u8A00\u306B\u306A\u308B\u7537");
        }
        break;
      // ===== EXP03 格ゲー編『連繋の稽古場 — COMBO DOJO』v0.3（18枚） =====
      case "onomatopoeia_gamer":
        if (target && target.side !== u.side) {
          const comboRes = resolveComboActivation(st, u, target, "+2\u30C0\u30E1\uFF08\u8A084\uFF09", tracker);
          const dmg = comboRes.triggered ? 4 : 2;
          emitActiveUse(
            st,
            u,
            comboRes.triggered ? `\u9023\u7E4B\u30FB\u64EC\u97F3\u30D5\u30A3\u30CB\u30C3\u30B7\u30E5\uFF08${dmg}\u30C0\u30E1\uFF09` : "\u64EC\u97F3\u5F37\u6253\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              combo: comboRes.triggered,
              comboCount: comboRes.comboCount || void 0
            }
          );
          dealActiveDamage(target, dmg, "\u64EC\u97F3\u3057\u304B\u8A00\u308F\u306A\u3044\u683C\u30B2\u30FC\u30DE\u30FC");
          if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
        }
        break;
      case "forgotten_combo_finger":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const comboBonusText = exp03Ver === "v0.1" ? "+1\u30C0\u30E1\uFF08\u8A082\uFF09\uFF0B\u79FB\u52D5\u4E0D\u53EF" : "+2\u30C0\u30E1\uFF08\u8A083\uFF09\uFF0B\u79FB\u52D5\u4E0D\u53EF";
          const comboRes = resolveComboActivation(st, u, target, comboBonusText, tracker);
          const dmg = comboRes.triggered ? exp03Ver === "v0.1" ? 2 : 3 : 1;
          emitActiveUse(
            st,
            u,
            comboRes.triggered ? `\u9023\u7E4B\u30FB\u8A18\u61B6\u9055\u3044\u30B3\u30F3\u30DC\uFF08${dmg}\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF0B\u7E1B\uFF09` : "\u624B\u7656\u7A81\u304D\uFF081\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09",
            "push",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              combo: comboRes.triggered,
              comboCount: comboRes.comboCount || void 0
            }
          );
          dealActiveDamage(target, dmg, "\u6614\u306E\u30B3\u30F3\u30DC\u3092\u899A\u3048\u3066\u3044\u306A\u3044\u6307");
          if (target.hp > 0) {
            const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
            const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
            pushUnit(st, target, dx, dy, "push");
            if (comboRes.triggered && target.hp > 0) {
              target.moveLock = 2;
              st.lastEvents.push({ type: "status", uid: target.uid, status: "moveLock" });
            }
          }
          if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
        }
        break;
      case "yukkuri_fast":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const comboRes = resolveComboActivation(
            st,
            u,
            target,
            exp03Ver === "v0.1" ? "+1\u30C0\u30E1\uFF08\u8A083\uFF09\uFF0B\u81EA1\u56DE\u5FA9" : "+1\u30C0\u30E1\uFF08\u8A083\uFF09",
            tracker
          );
          const dmg = comboRes.triggered ? 3 : 2;
          emitActiveUse(
            st,
            u,
            comboRes.triggered ? "\u9023\u7E4B\u30FB\u65E9\u53E3\u89E3\u8AAC\uFF083\u30C0\u30E1\uFF09" : "\u65E9\u53E3\u5F3E\u5E55\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              combo: comboRes.triggered,
              comboCount: comboRes.comboCount || void 0
            }
          );
          dealActiveDamage(target, dmg, "\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\uFF08\u65E9\u53E3\uFF09");
          if (comboRes.triggered && exp03Ver === "v0.1" && u.hp > 0) {
            const before = u.hp;
            u.hp = Math.min(u.maxhp, u.hp + 1);
            if (u.hp > before) {
              st.lastEvents.push({
                type: "heal",
                uid: u.uid,
                cardId: u.cardId,
                amount: u.hp - before,
                x: u.x,
                y: u.y
              });
            }
          }
          if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
        }
        break;
      case "crow_pigeon_turf":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u7E04\u5F35\u308A\u4E00\u6483\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044");
        }
        break;
      case "bgm_only_listener":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const opp = otherSide(u.side);
          const oppLink = st.comboState[opp];
          const hadMark = Boolean(
            oppLink && oppLink.targetUids.some((uid) => aliveUnits(st, u.side).some((a) => a.uid === uid))
          );
          const dmg = exp03Ver === "v0.1" ? 1 : hadMark ? 2 : 1;
          emitActiveUse(
            st,
            u,
            hadMark ? `BGM\u30AB\u30C3\u30C8\uFF08${dmg}\u30C0\u30E1\uFF0B\u81EA\u8ECD\u30DE\u30FC\u30AF\u89E3\u9664\uFF09` : "BGM\u9451\u8CDE\uFF081\u30C0\u30E1\uFF09",
            "seal",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA");
          if (hadMark) {
            st.comboState[opp] = null;
            st.comboChain[opp] = 0;
            st.stats.comboResetCount++;
            st.log.push(`\u300C\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA\u300D\u304C\u81EA\u8ECD\u306E\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u89E3\u9664\uFF01`);
          }
          st.lastEvents.push({
            type: "combo_reset",
            uid: u.uid,
            side: u.side,
            clearedSide: opp,
            hadHistory: hadMark
          });
        }
        break;
      case "dead_button_stick":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const isSpecial = isComboCard(target.cardId);
          const specialDmg = exp03Ver === "v0.1" || exp03Ver === "v0.3" ? 4 : 3;
          const dmg = isSpecial ? specialDmg : 2;
          emitActiveUse(
            st,
            u,
            isSpecial ? `\u9023\u7E4B\u6301\u3061\u7279\u52B9\uFF08${dmg}\u30C0\u30E1\uFF09` : "\u4E0D\u767A\u30DC\u30BF\u30F3\u6253\u3061\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u30A2\u30B1\u30B3\u30F3\u306E\u30DC\u30BF\u30F3\u304C1\u500B\u6B7B\u3093\u3067\u308B");
        }
        break;
      case "crouching_mp":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u3057\u3083\u304C\u307F\u4E2DP\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP");
        }
        break;
      case "corner_freeze":
        if (target && target.side !== u.side) {
          const isAdj = manhattan(u, target) === 1;
          const dmg = isAdj ? 2 : 1;
          emitActiveUse(
            st,
            u,
            isAdj ? "\u753B\u9762\u7AEF\u56FA\u3081\uFF08\u96A3\u63A52\u30C0\u30E1\uFF09" : "\u753B\u9762\u7AEF\u5F15\u304D\u5BC4\u305B\uFF08\u5F15\u5BC4\uFF0B1\u30C0\u30E1\uFF09",
            isAdj ? "attack" : "pull",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u753B\u9762\u7AEF\u3067\u56FA\u307E\u308B\u3060\u3051\u306E\u6642\u9593");
          if (target.hp > 0 && !isAdj) {
            pushUnit(st, target, 0, target.y < u.y ? 1 : -1, "pull");
          }
        }
        break;
      case "misunderstood_okizeme":
        if (action.x !== void 0 && action.y !== void 0 && target && target.side !== u.side) {
          emitActiveUse(st, u, "\u8AA4\u89E3\u8D77\u304D\u653B\u3081\u7A81\u9032\uFF08\u79FB\u52D5\uFF0B1\u30C0\u30E1\uFF09", "rush", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          moveUnitTo(st, u, action.x, action.y);
          if (u.hp > 0) {
            dealActiveDamage(target, 1, "\u8D77\u304D\u653B\u3081\u306E\u6982\u5FF5\u3092\u8AA4\u89E3\u3057\u3066\u3044\u308B\u5BA2");
          }
        }
        break;
      case "one_frame_chance":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const comboBonusText = exp03Ver === "v0.1" ? "+1\u30C0\u30E1\uFF08\u8A083\uFF09" : "+2\u30C0\u30E1\uFF08\u8A084\uFF09";
          const comboRes = resolveComboActivation(st, u, target, comboBonusText, tracker);
          const dmg = comboRes.triggered ? exp03Ver === "v0.1" ? 3 : 4 : 2;
          emitActiveUse(
            st,
            u,
            comboRes.triggered ? `\u9023\u7E4B\u30FB1\u30D5\u30EC\u78BA\u5B9A\u53CD\u6483\uFF08${dmg}\u30C0\u30E1\uFF09` : "1\u30D5\u30EC\u306E\u4E00\u6483\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              combo: comboRes.triggered,
              comboCount: comboRes.comboCount || void 0
            }
          );
          dealActiveDamage(target, dmg, "1\u30D5\u30EC\u30FC\u30E0\u3060\u3051\u898B\u3048\u305F\u52DD\u6A5F");
          if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
        }
        break;
      case "jab_spam_man":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u5F31\u30D1\u30F3\u30C1\u9023\u6253\uFF082\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u5F31\u30D1\u30F3\u30C1\u9023\u6253\u3067\u52DD\u3064\u7537");
        }
        break;
      case "unblockable_claim":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const baseDmg = exp03Ver === "v0.1" ? 1 : 2;
          const comboRes = resolveComboActivation(st, u, target, "\u8FFD\u52A01\u30DE\u30B9\u62BC\u51FA\uFF08\u8A082\u30DE\u30B9\uFF09", tracker);
          emitActiveUse(
            st,
            u,
            comboRes.triggered ? `\u9023\u7E4B\u30FB\u30AC\u30FC\u30C9\u4E0D\u80FD\uFF08\u81EA\u79F0\uFF09\uFF08${baseDmg}\u30C0\u30E1\uFF0B2\u30DE\u30B9\u62BC\u51FA\uFF09` : `\u30AC\u30FC\u30C9\u4E0D\u80FD\uFF08\u81EA\u79F0\uFF09\uFF08${baseDmg}\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09`,
            "push",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              combo: comboRes.triggered,
              comboCount: comboRes.comboCount || void 0
            }
          );
          dealActiveDamage(target, baseDmg, "\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A\uFF08\u81EA\u79F0\uFF09");
          if (target.hp > 0) {
            const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
            const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
            const moved1 = pushUnit(st, target, dx, dy, "push");
            if (comboRes.triggered && moved1 && target.hp > 0) {
              pushUnit(st, target, dx, dy, "push");
            }
          }
          if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
        }
        break;
      case "bad_footsies":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u30D0\u30B0\u5DEE\u3057\u5408\u3044\uFF08\u659C\u3081\u524D2\u30DE\u30B92\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 2, "\u5DEE\u3057\u5408\u3044\u306E\u8DDD\u96E2\u611F\u304C\u30D0\u30B0\u3063\u3066\u308B\u4EBA");
        }
        break;
      case "failed_throw_tech":
        if (target && target.side !== u.side) {
          const exp03Ver = getExp03RulesVersion(st);
          const isSpecial = target.moveLock > 0 || exp03Ver === "v0.3" && isComboMarkedTarget(st, u.side, target.uid);
          const dmg = isSpecial ? 3 : 2;
          emitActiveUse(
            st,
            u,
            isSpecial ? "\u62D8\u675F\u7279\u52B9\uFF083\u30C0\u30E1\uFF09" : "\u6295\u3052\u629C\u3051\u53F3\u624B\uFF082\u30C0\u30E1\uFF09",
            "attack",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          dealActiveDamage(target, dmg, "\u6295\u3052\u629C\u3051\u306B\u5931\u6557\u3057\u305F\u53F3\u624B");
        }
        break;
      case "cabinet_ashtray":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u7070\u76BF\u8D8A\u3057\u727D\u5236\uFF081\u30C0\u30E1\uFF09", "attack", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u5BFE\u6226\u53F0\u306E\u7070\u76BF");
        }
        break;
      case "lever_mash_time":
        if (target && target.side === u.side && target.uid !== u.uid) {
          emitActiveUse(
            st,
            u,
            secondaryTarget ? "\u30EC\u30D0\u30FC\u30AC\u30C1\u30E3\u5165\u66FF\uFF08\u4F4D\u7F6E\u5165\u66FF\uFF0B\u96A3\u63A51\u30C0\u30E1\uFF09" : "\u30EC\u30D0\u30FC\u30AC\u30C1\u30E3\u5165\u66FF\uFF08\u5473\u65B9\u4F4D\u7F6E\u5165\u66FF\uFF09",
            "swap",
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y
            }
          );
          const ux = u.x;
          const uy = u.y;
          const tx = target.x;
          const ty = target.y;
          u.x = tx;
          u.y = ty;
          target.x = ux;
          target.y = uy;
          st.lastEvents.push({
            type: "swap",
            uidA: u.uid,
            uidB: target.uid,
            ax: u.x,
            ay: u.y,
            bx: target.x,
            by: target.y
          });
          checkTrap(st, u);
          checkTrap(st, target);
          if (u.hp > 0 && secondaryTarget && secondaryTarget.hp > 0 && secondaryTarget.side !== u.side) {
            if (manhattan(u, secondaryTarget) === 1) {
              dealActiveDamage(secondaryTarget, 1, "\u30EC\u30D0\u30FC\u3092\u30AC\u30C1\u30E3\u30AC\u30C1\u30E3\u3059\u308B\u3060\u3051\u306E\u6642\u9593");
            }
          }
        }
        break;
      case "chair_scrape_sound":
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, "\u6905\u5B50\u5F15\u304D\u885D\u6483\uFF081\u30C0\u30E1\uFF0B\u62BC\u51FA\uFF09", "push", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          dealActiveDamage(target, 1, "\u8CA0\u3051\u305F\u3042\u3068\u306B\u6905\u5B50\u3092\u5F15\u304F\u97F3");
          if (target.hp > 0) {
            const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
            const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
            pushUnit(st, target, dx, dy, "push");
          }
        }
        break;
      case "coin_stack_spectator":
        if (target && target.side === u.side && target.uid !== u.uid) {
          emitActiveUse(st, u, "100\u5186\u7389\u5FDC\u63F4\uFF08\u5473\u65B92\u56DE\u5FA9\uFF09", "heal", {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y
          });
          const before = target.hp;
          target.hp = Math.min(target.maxhp, target.hp + 2);
          const healed = target.hp - before;
          st.log.push(`\u300C${unitDisplayName(target)}\u300D\u56DE\u5FA9 \u6B8BHP${target.hp}`);
          if (healed > 0) {
            st.lastEvents.push({
              type: "heal",
              uid: target.uid,
              cardId: target.cardId,
              amount: healed,
              x: target.x,
              y: target.y
            });
          }
        }
        break;
    }
    if (atkBonusConsumed && u.nextAtkBonus) {
      u.nextAtkBonus = 0;
    }
    const enemySide = otherSide(u.side);
    for (let i = eventStartIdx; i < st.lastEvents.length; i++) {
      const ev = st.lastEvents[i];
      if (ev.type === "damage" && ev.amount > 0) {
        if (ev.source === "\u3086\u8650\u306E\u6ABB" || ev.source === "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B" || ev.source.includes("\u53CD\u5C04") || ev.source.includes("\u53CD\u6483")) {
          continue;
        }
        const victim = st.units.find((x) => x.uid === ev.uid);
        if (victim && victim.side === enemySide) {
          tracker.targetUids.add(victim.uid);
        }
      } else if (ev.type === "push" && ev.kind === "push") {
        const victim = st.units.find((x) => x.uid === ev.uid);
        if (victim && victim.side === enemySide) {
          tracker.targetUids.add(victim.uid);
        }
      }
    }
    return tracker;
  }
  function reduceGame(state2, action) {
    if (action.type === "DRAFT_PICK") {
      if (state2.phase !== "draft") return state2;
      const idx = state2.pool.indexOf(action.cardId);
      if (idx < 0) return state2;
      const st2 = cloneState(state2);
      st2.pool.splice(idx, 1);
      const picker = st2.pickTurn;
      st2.picks[picker].push(action.cardId);
      const card = getCard(action.cardId);
      st2.log.push(`${sideName(st2, picker)}\u304C\u300C${card.name}\u300D\u3092\u30D4\u30C3\u30AF`);
      st2.lastEvents.push({
        type: "draft_pick",
        side: picker,
        cardId: action.cardId,
        isThreat: !!card.threat
      });
      const fmt2 = getMatchFormat(st2);
      if (st2.picks.A.length === fmt2.picksPerSide && st2.picks.B.length === fmt2.picksPerSide) {
        st2.phase = "place";
        st2.placeTurn = otherSide(st2.battleFirst);
        st2.log.push(
          `\u30C9\u30E9\u30D5\u30C8\u7D42\u4E86\u3002\u521D\u671F\u914D\u7F6E\u3078\uFF08${sideName(st2, st2.placeTurn)}\u304C\u5148\u914D\u7F6E\uFF09`
        );
      } else {
        const nextSide = otherSide(picker);
        st2.pickTurn = st2.picks[nextSide].length < fmt2.picksPerSide ? nextSide : picker;
      }
      return st2;
    }
    if (action.type === "COMMIT_PLACEMENT") {
      if (state2.phase !== "place" || state2.placeTurn !== action.side) return state2;
      const fmt2 = getMatchFormat(state2);
      const expected = state2.picks[action.side];
      if (expected.length !== fmt2.picksPerSide || action.slots.length !== fmt2.boardW) return state2;
      const placedEntries = action.slots.map((cardId, x) => ({ cardId, x })).filter((entry) => entry.cardId !== null);
      if (placedEntries.length !== fmt2.initialPlaced) return state2;
      const placedSet = /* @__PURE__ */ new Set();
      for (const e of placedEntries) {
        if (placedSet.has(e.cardId) || !expected.includes(e.cardId)) return state2;
        placedSet.add(e.cardId);
      }
      const reserveCardIds = expected.filter((id) => !placedSet.has(id));
      if (reserveCardIds.length !== fmt2.reserveCount) return state2;
      const reserveCardId = reserveCardIds[0] ?? null;
      const st2 = cloneState(state2);
      const y = backRow(action.side, fmt2);
      const placements = [];
      for (const { cardId, x } of placedEntries) {
        const card = getCard(cardId);
        st2.units.push({
          uid: `u_${st2.nextUid++}`,
          cardId,
          side: action.side,
          x,
          y,
          hp: card.hp,
          maxhp: card.hp,
          charged: false,
          sealed: 0,
          buffSealed: 0,
          moveLock: 0,
          centerCount: 0,
          isCurry: false,
          nextAtkBonus: 0
        });
        placements.push({ cardId, x, y });
      }
      if (!st2.reserves) {
        st2.reserves = { A: [], B: [] };
      }
      st2.reserves[action.side] = reserveCardIds;
      st2.reserve[action.side] = reserveCardId;
      st2.lastEvents.push({
        type: "place_commit",
        side: action.side,
        placements,
        reserveCardId,
        reserveCardIds
      });
      const reserveNames = reserveCardIds.map((id) => getCard(id).name).join("\u30FB");
      st2.log.push(
        `${sideName(st2, action.side)}\u306E\u521D\u671F\u914D\u7F6E\u304C\u5B8C\u4E86\uFF08\u63A7\u3048\uFF1A${reserveNames || "\u306A\u3057"}\uFF09`
      );
      if (aliveUnits(st2, "A").length === fmt2.initialPlaced && aliveUnits(st2, "B").length === fmt2.initialPlaced) {
        st2.phase = "battle";
        st2.placeTurn = null;
        st2.turnSide = st2.battleFirst;
        st2.log.push(`\u30D0\u30C8\u30EB\u958B\u59CB\uFF01\u5148\u653B\u306F${sideName(st2, st2.battleFirst)}`);
      } else {
        st2.placeTurn = otherSide(action.side);
      }
      return st2;
    }
    if (state2.phase !== "battle" || state2.winner || !state2.turnSide) return state2;
    const currentSide = state2.turnSide;
    if (action.type === "MOVE") {
      const origUnit = findUnit(state2, action.uid);
      if (!origUnit || origUnit.side !== currentSide) return state2;
      const legalMoves = moveDestinations(state2, origUnit);
      if (!legalMoves.some((d) => d.x === action.x && d.y === action.y)) {
        return state2;
      }
    } else if (action.type === "ACTIVE") {
      const origUnit = findUnit(state2, action.uid);
      if (!origUnit || origUnit.side !== currentSide) return state2;
      const legalActives = getUnitActions(state2, origUnit).filter(
        (a) => a.type === "ACTIVE"
      );
      const matchesLegal = legalActives.some((a) => {
        if (a.uid !== action.uid) return false;
        if ((a.targetUid ?? void 0) !== (action.targetUid ?? void 0)) return false;
        if ((a.secondaryTargetUid ?? void 0) !== (action.secondaryTargetUid ?? void 0)) return false;
        if (a.targetUid === void 0) {
          if (action.x !== void 0 && a.x !== action.x) return false;
          if (action.y !== void 0 && a.y !== action.y) return false;
          if (a.x !== void 0 && action.x === void 0 && origUnit.cardId !== "ham" && origUnit.cardId !== "turmeric_rice") {
            return false;
          }
        } else {
          if (origUnit.cardId === "neko" || origUnit.cardId === "empty_retort" || origUnit.cardId === "misunderstood_okizeme") {
            if (a.x !== action.x || a.y !== action.y) return false;
          } else {
            if (action.x !== void 0 && a.x !== void 0 && a.x !== action.x) return false;
            if (action.y !== void 0 && a.y !== void 0 && a.y !== action.y) return false;
          }
        }
        return true;
      });
      if (!matchesLegal) return state2;
    } else if (action.type === "PASS") {
      if (action.forced) {
        const allActs = getAllActions(state2, currentSide);
        const isTrulyForced = allActs.length === 1 && allActs[0].type === "PASS" && Boolean(allActs[0].forced);
        if (!isTrulyForced) return state2;
      } else if (state2.passes[currentSide] >= 2) {
        return state2;
      }
    }
    const st = cloneState(state2);
    st.log.push(`[R${st.round} ${sideName(st, currentSide)}] ${action.label}`);
    let turnComboTracker = null;
    if (action.type === "MOVE") {
      const u = findUnit(st, action.uid);
      if (!u || u.side !== currentSide) return state2;
      moveUnitTo(st, u, action.x, action.y);
    } else if (action.type === "ACTIVE") {
      const u = findUnit(st, action.uid);
      if (!u || u.side !== currentSide) return state2;
      turnComboTracker = executeActive(st, action);
    } else if (action.type === "DEPLOY") {
      const fmt2 = getMatchFormat(st);
      const currentReserves = getReserveCards(st, currentSide);
      const resIdx = currentReserves.indexOf(action.cardId);
      const expectedY = backRow(currentSide, fmt2);
      if (resIdx < 0 || action.y !== expectedY || !inBoard(action.x, action.y, fmt2) || unitAt(st, action.x, action.y)) {
        return state2;
      }
      const reserveId = action.cardId;
      const card = getCard(reserveId);
      const deployedUnit = {
        uid: `u_${st.nextUid++}`,
        cardId: reserveId,
        side: currentSide,
        x: action.x,
        y: action.y,
        hp: card.hp,
        maxhp: card.hp,
        charged: false,
        sealed: 0,
        buffSealed: 0,
        moveLock: 0,
        centerCount: 0,
        isCurry: false,
        nextAtkBonus: 0
      };
      st.units.push(deployedUnit);
      const nextReserves = currentReserves.filter((_, idx) => idx !== resIdx);
      if (!st.reserves) {
        st.reserves = {
          A: getReserveCards(st, "A"),
          B: getReserveCards(st, "B")
        };
      }
      st.reserves[currentSide] = nextReserves;
      st.reserve[currentSide] = nextReserves[0] ?? null;
      st.lastEvents.push({
        type: "deploy",
        uid: deployedUnit.uid,
        side: currentSide,
        cardId: reserveId,
        cardName: card.name,
        x: action.x,
        y: action.y,
        isThreat: !!card.threat
      });
      checkTrap(st, deployedUnit);
    } else if (action.type === "PASS") {
      if (!action.forced) {
        if (st.passes[currentSide] >= 2) return state2;
        st.passes[currentSide]++;
      }
      st.lastEvents.push({
        type: "pass",
        side: currentSide,
        forced: !!action.forced
      });
    }
    st.turnCount++;
    const exp03Ver = getExp03RulesVersion(st);
    if (exp03Ver === "v0.1") {
      if (turnComboTracker && turnComboTracker.targetUids.size > 0) {
        const aliveHitUids = [...turnComboTracker.targetUids].filter(
          (uid) => st.units.some((u) => u.uid === uid && u.hp > 0)
        );
        if (aliveHitUids.length > 0) {
          st.comboState[currentSide] = {
            initiatorUid: turnComboTracker.initiatorUid,
            initiatorCardId: turnComboTracker.initiatorCardId,
            targetUids: aliveHitUids,
            turnCount: st.turnCount
          };
          if (!turnComboTracker.triggeredCombo) {
            st.comboChain[currentSide] = 1;
          }
        } else {
          st.comboState[currentSide] = null;
          st.comboChain[currentSide] = 0;
        }
      } else {
        st.comboState[currentSide] = null;
        st.comboChain[currentSide] = 0;
      }
    } else if (turnComboTracker) {
      if (turnComboTracker.triggeredCombo) {
        st.comboState[currentSide] = null;
        st.comboChain[currentSide] = 0;
      } else if (turnComboTracker.targetUids.size > 0) {
        const orderedHits = [...turnComboTracker.targetUids];
        const chosenUid = turnComboTracker.primaryTargetUid && turnComboTracker.targetUids.has(turnComboTracker.primaryTargetUid) ? turnComboTracker.primaryTargetUid : orderedHits.find((uid) => st.units.some((u) => u.uid === uid && u.hp > 0)) ?? orderedHits[0];
        const markedUnit = st.units.find((u) => u.uid === chosenUid && u.hp > 0);
        if (!markedUnit) {
          st.comboState[currentSide] = null;
          st.comboChain[currentSide] = 0;
        } else if (markedUnit.cardId === "crow_pigeon_turf" && !isPassiveDisabled(markedUnit)) {
          st.comboState[currentSide] = null;
          st.comboChain[currentSide] = 0;
          st.stats.comboCrowBlocks++;
          st.log.push(`\u300C\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044\u300D\u304C\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u76F4\u3061\u306B\u6D88\u3057\u305F\uFF01`);
          st.lastEvents.push({
            type: "passive_trigger",
            uid: markedUnit.uid,
            side: markedUnit.side,
            cardId: markedUnit.cardId,
            cardName: getCard(markedUnit.cardId).name,
            effectName: "\u9023\u7E4B\u30DE\u30FC\u30AF\u5373\u89E3\u9664"
          });
        } else {
          st.comboState[currentSide] = {
            initiatorUid: turnComboTracker.initiatorUid,
            initiatorCardId: turnComboTracker.initiatorCardId,
            targetUids: [markedUnit.uid],
            turnCount: st.turnCount
          };
          st.comboChain[currentSide] = 1;
        }
      }
    }
    pruneDeadComboMarks(st);
    st.comboBlockedActive[currentSide] = false;
    if (checkWin(st)) return st;
    const fmt = getMatchFormat(st);
    const centerRow = getCenterRow(st);
    for (const u of aliveUnits(st, currentSide).filter((a) => a.cardId === "sasaki")) {
      if (u.y === centerRow) {
        u.centerCount++;
        st.log.push(`\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC \u4E2D\u592E\u5217\u30AB\u30A6\u30F3\u30C8${u.centerCount}/3`);
        st.lastEvents.push({
          type: "sasaki_count",
          uid: u.uid,
          count: u.centerCount
        });
        if (u.centerCount >= 3) {
          st.winner = u.side;
          st.winReason = "sasaki";
          st.winDetail = "sasaki";
          st.phase = "end";
          st.log.push(`${sideName(st, u.side)} \u306E\u7279\u6B8A\u52DD\u5229\uFF08\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\uFF09`);
          st.lastEvents.push({
            type: "win",
            winner: u.side,
            reason: "sasaki",
            detail: "sasaki"
          });
          return st;
        }
      } else {
        u.centerCount = 0;
      }
    }
    if (currentSide !== st.battleFirst) {
      executeEndRound(st);
      pruneDeadComboMarks(st);
      if (checkWin(st, "erosion")) return st;
      const prevRound = st.round;
      st.round++;
      st.lastEvents.push({ type: "round_start", round: st.round });
      if (isErosionMilestoneRound(st.round, fmt)) {
        if (prevRound < st.round) {
          st.lastEvents.push({
            type: "erosion_expand",
            round: st.round,
            level: erosionLevelAt(st.round, fmt) === 2 ? 2 : 1
          });
        }
      }
    }
    st.turnSide = otherSide(currentSide);
    st.comboBlockedActive[st.turnSide] = st.comboBlockedNext[st.turnSide];
    st.comboBlockedNext[st.turnSide] = false;
    for (const u of aliveUnits(st, st.turnSide)) {
      if (u.sealed > 0) u.sealed--;
      if (u.buffSealed && u.buffSealed > 0) u.buffSealed--;
      if (u.moveLock > 0) u.moveLock--;
    }
    if (st.turnCount >= fmt.maxTurnCount && !st.winner) {
      st.winner = "draw";
      st.winReason = "draw";
      st.winDetail = "turn_limit";
      st.phase = "end";
      st.log.push("\u4E0A\u9650\u30BF\u30FC\u30F3\u5230\u9054\u306B\u3088\u308A\u5F15\u304D\u5206\u3051");
      st.lastEvents.push({ type: "win", winner: "draw", reason: "draw", detail: "turn_limit" });
    }
    return st;
  }

  // src/engine/cpu.ts
  var STORY_DIFFICULTY_PROFILES = {
    // Ep1: かなり弱く（悪手・ランダム手を多く混ぜ、推奨外含む複数編成で勝率6〜7割目安）
    story1: {
      randomActionChance: 0.44,
      blunderChance: 0.46,
      hesitateActiveChance: 0.5,
      tacticalWeight: 0.2,
      signatureWeight: 0.25,
      noise: 18
    },
    // Ep2: 弱め（生ハームのチャージ圧は体験させつつ、勝率5〜6割目安）
    story2: {
      randomActionChance: 0.25,
      blunderChance: 0.24,
      hesitateActiveChance: 0.22,
      tacticalWeight: 0.54,
      signatureWeight: 0.74,
      noise: 11.5
    },
    // Ep3: 中（佐々木の中央列圧力は残しつつ、勝率5割前後目安）
    story3: {
      randomActionChance: 0.19,
      blunderChance: 0.17,
      hesitateActiveChance: 0.15,
      tacticalWeight: 0.66,
      signatureWeight: 0.82,
      noise: 9.5
    },
    // Ep4: やや強め（通常CPU以下、マープ軸に対して勝率4〜5割目安）
    story4: {
      randomActionChance: 0.17,
      blunderChance: 0.15,
      hesitateActiveChance: 0.12,
      tacticalWeight: 0.72,
      signatureWeight: 0.86,
      noise: 8.5
    }
  };
  function makeCpuRng(state2, salt) {
    let seed = state2.rngState ^ state2.turnCount * 2654435761 ^ salt | 0;
    return () => {
      const [val, next] = nextRandom(seed);
      seed = next;
      return val;
    };
  }
  function isFormationPartner(cardId) {
    return isChougouCard(cardId) || cardId === "turmeric" || cardId === "burnt_onion";
  }
  var COMBO_INITIATOR_IDS = /* @__PURE__ */ new Set([
    "misunderstood_okizeme",
    "chair_scrape_sound",
    "corner_freeze",
    "lever_mash_time",
    "bgm_only_listener",
    "bad_footsies",
    "cabinet_ashtray",
    "yukkuri_fast",
    "forgotten_combo_finger",
    "unblockable_claim",
    "neko",
    "wani",
    "celebu",
    "kisei",
    "uyu",
    "fukujinzuke",
    "free_naan",
    "empty_retort",
    "water_drinker",
    "instant_coffee"
  ]);
  function isComboInitiatorCard(cardId) {
    return COMBO_INITIATOR_IDS.has(cardId);
  }
  function canActiveHitPos(state2, attacker, destX, destY) {
    if (attacker.hp <= 0 || attacker.sealed > 0) return false;
    const fakeTarget = {
      uid: "__probe__",
      cardId: "jab_spam_man",
      side: otherSide(attacker.side),
      x: destX,
      y: destY,
      hp: 4,
      maxhp: 4,
      charged: false,
      sealed: 0,
      moveLock: 0,
      centerCount: 0
    };
    return canUnitActiveHitTarget(state2, attacker, fakeTarget);
  }
  function chooseCpuDraftPick(state2) {
    const rand = makeCpuRng(state2, 4369 + state2.pool.length * 37);
    const myPicks = state2.picks[state2.pickTurn];
    const oppPicks = state2.picks[otherSide(state2.pickTurn)];
    const enemyThreats = oppPicks.filter((p) => getCard(p).threat);
    const enemyHasCombo = oppPicks.some((p) => isComboCard(p));
    const myHasCombo = myPicks.some((p) => isComboCard(p));
    const hasChougouPick = myPicks.some((p) => isChougouCard(p));
    const hasTurmericRice = myPicks.includes("turmeric_rice");
    const hasTurmeric = myPicks.includes("turmeric");
    const scored = state2.pool.map((id) => {
      const c = getCard(id);
      let s = c.hp;
      if (c.threat) s += 20;
      if ((c.counters || []).some((t) => enemyThreats.includes(t))) s += 6;
      if (id === "turmeric" && hasChougouPick) s += 4;
      if (id === "turmeric" && hasTurmericRice) s += 4;
      if (id === "turmeric_rice" && hasTurmeric) s += 4;
      if (myHasCombo && isComboInitiatorCard(id)) s += 3.5;
      if (myHasCombo && isComboCard(id)) s += 2.5;
      if (enemyHasCombo && (id === "bgm_only_listener" || id === "crow_pigeon_turf" || id === "dead_button_stick" || id === "crouching_mp")) {
        s += 4.5;
      }
      if (id === "failed_throw_tech" && myPicks.includes("forgotten_combo_finger")) s += 3;
      s += rand() * 4;
      return { id, s };
    });
    scored.sort((a, b) => b.s - a.s);
    return scored[0].id;
  }
  function chooseCpuPlacement(state2, side, difficulty = "normal") {
    const rand = makeCpuRng(state2, 8738 + (side === "A" ? 1 : 2));
    const picks = [...state2.picks[side]];
    const enemy = aliveUnits(state2, otherSide(side));
    const slots = [null, null, null];
    if (difficulty === "story1" || difficulty === "story2") {
      const shuffledPicks = [...picks];
      for (let i = shuffledPicks.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [shuffledPicks[i], shuffledPicks[j]] = [shuffledPicks[j], shuffledPicks[i]];
      }
      const cols2 = [0, 1, 2];
      for (let i = cols2.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [cols2[i], cols2[j]] = [cols2[j], cols2[i]];
      }
      slots[cols2[0]] = shuffledPicks[0];
      slots[cols2[1]] = shuffledPicks[1];
      return slots;
    }
    const starterScored = picks.map((cid) => {
      const c = getCard(cid);
      let sc = c.hp * 1.1 + rand() * 3.5;
      if (c.threat) sc += 3.5;
      if (cid === "doctor" || cid === "coin_stack_spectator") sc -= 5;
      if (cid === "sweet_lassi") sc -= 2;
      if (cid === "turmeric" && picks.some((p) => p !== cid && isChougouCard(p))) sc += 3;
      if (isComboCard(cid) && picks.some((p) => p !== cid && isComboInitiatorCard(p))) sc += 2.5;
      if (isComboInitiatorCard(cid) && picks.some((p) => p !== cid && isComboCard(p))) sc += 2.5;
      if (enemy.length > 0) {
        if ((c.counters || []).some((t) => enemy.some((u) => u.cardId === t))) sc += 7;
        if ((cid === "soutou" || cid === "rakkyo") && !enemy.some((u) => u.hp >= 6 || u.cardId === "turmeric_rice")) sc -= 3;
        if (cid === "dead_button_stick" && !enemy.some((u) => isComboCard(u.cardId))) sc -= 2.5;
        if (c.threat && enemy.some((u) => (getCard(u.cardId).counters || []).includes(cid))) {
          sc -= 2.5;
        }
      } else if (cid === "soutou") {
        sc -= 2;
      }
      return { cid, sc };
    });
    starterScored.sort((a, b) => b.sc - a.sc);
    const starters = [starterScored[0].cid, starterScored[1].cid];
    const wantsAdjacentStart = starters.some((cid) => isFormationPartner(cid)) || starters.some((cid) => isComboCard(cid)) && starters.some((cid) => isComboInitiatorCard(cid));
    if (enemy.length > 0) {
      const cols2 = [0, 1, 2];
      const used = /* @__PURE__ */ new Set();
      let firstCol = -1;
      for (const cid of starters) {
        const c = getCard(cid);
        let bestCol = -1;
        let bestScore = -1e9;
        for (const x of cols2) {
          if (used.has(x)) continue;
          const foe = enemy.find((u) => u.x === x);
          let sc = rand() * 2;
          if (x === 1 && cid === "sasaki") sc += 3;
          if (x === 1 && (cid === "second_day_pot" || cid === "burnt_onion")) sc += 2.5;
          if (foe && (c.counters || []).includes(foe.cardId)) sc += 10;
          if (foe && c.threat && (getCard(foe.cardId).counters || []).includes(cid)) {
            sc -= 10;
          }
          if (wantsAdjacentStart && firstCol >= 0 && Math.abs(x - firstCol) === 1) {
            sc += 9;
          }
          if (sc > bestScore) {
            bestScore = sc;
            bestCol = x;
          }
        }
        if (firstCol < 0) firstCol = bestCol;
        used.add(bestCol);
        slots[bestCol] = cid;
      }
      return slots;
    }
    if (wantsAdjacentStart) {
      const pair = rand() < 0.5 ? [0, 1] : [1, 2];
      if (rand() < 0.5) {
        slots[pair[0]] = starters[0];
        slots[pair[1]] = starters[1];
      } else {
        slots[pair[1]] = starters[0];
        slots[pair[0]] = starters[1];
      }
      return slots;
    }
    const cols = [0, 1, 2];
    for (let i = cols.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [cols[i], cols[j]] = [cols[j], cols[i]];
    }
    slots[cols[0]] = starters[0];
    slots[cols[1]] = starters[1];
    return slots;
  }
  function scoreDeployAction(state2, side, act) {
    const myAlive = aliveUnits(state2, side);
    const foes = aliveUnits(state2, otherSide(side));
    const c = getCard(act.cardId);
    let s = 0;
    if (myAlive.length <= 1) {
      const survivor = myAlive[0];
      s += 42;
      if (survivor && survivor.hp <= 2) s += 26;
      else if (survivor && survivor.hp <= 3) s += 14;
    } else {
      const anyLow = myAlive.some((u) => u.hp <= 2);
      const anyDamaged = myAlive.some((u) => u.hp < u.maxhp);
      const sasakiCenterThreat = foes.some((f) => f.cardId === "sasaki" && f.y === CENTER_ROW) && (c.counters || []).includes("sasaki");
      if (state2.round <= 1) {
        s -= 2.5;
      } else if (state2.round === 2) {
        s += 3.5;
      } else if (state2.round <= 4) {
        s += 9.5;
      } else {
        s += 13.5;
      }
      if (anyLow) s += 14;
      else if (anyDamaged) s += 6;
      if ((c.counters || []).some((t) => foes.some((f) => f.cardId === t))) s += 5;
      if (sasakiCenterThreat) s += 16;
      if ((act.cardId === "doctor" || act.cardId === "sweet_lassi" || act.cardId === "coin_stack_spectator") && myAlive.some((u) => u.maxhp - u.hp >= 2)) s += 9;
      if (act.cardId === "sasaki" && state2.round >= 2) s += 8;
      const opp = otherSide(side);
      if (state2.comboState?.[opp] && (act.cardId === "bgm_only_listener" || act.cardId === "crow_pigeon_turf")) {
        s += 7;
      }
      if (isComboCard(act.cardId) && state2.comboState?.[side]) {
        s += 12;
      } else if (isComboCard(act.cardId) && myAlive.some((u) => isComboInitiatorCard(u.cardId))) {
        s += 4;
      }
    }
    if (erosionDamageAt(state2.round, act.x, act.y) > 0) {
      s -= myAlive.length <= 1 ? 6 : 14;
    }
    if (state2.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
      s -= 40;
    }
    const adjAllies = myAlive.filter((a) => manhattan({ x: act.x, y: act.y }, a) === 1);
    if (adjAllies.length > 0 && !isChougouBlockedAt(state2, side, act.x, act.y)) {
      const deployIsChougou = isFormationPartner(act.cardId);
      const allyIsChougou = adjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
      if (deployIsChougou || allyIsChougou) {
        s += 11;
      }
      if (act.cardId === "turmeric" && adjAllies.some((a) => a.cardId === "turmeric_rice" && !a.isCurry) || act.cardId === "turmeric_rice" && adjAllies.some((a) => a.cardId === "turmeric")) {
        s += 8;
      }
    }
    const colFoe = foes.find((f) => f.x === act.x);
    if (colFoe) {
      if ((c.counters || []).includes(colFoe.cardId)) s += 4;
      if (act.cardId === "wani" || act.cardId === "free_naan") s += 3;
      if (act.cardId === "rakkyo" && (colFoe.isCurry || colFoe.hp >= 6)) s += 6;
      if (c.threat && (getCard(colFoe.cardId).counters || []).includes(act.cardId)) s -= 5;
    }
    if (act.x === 1) s += 1.5;
    return s;
  }
  function chooseCpuAction(state2, side, difficulty = "normal") {
    const rand = makeCpuRng(state2, 13107 + state2.round * 97);
    const acts = getAllActions(state2, side);
    const foes = aliveUnits(state2, otherSide(side));
    if (difficulty === "normal") {
      const myAlive2 = aliveUnits(state2, side);
      const opp = otherSide(side);
      const oppComboLink = state2.comboState?.[opp] ?? null;
      const oppFollowUps = getComboFollowUpUnits(state2, opp);
      const myComboUnits = myAlive2.filter((a) => isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0);
      const enemyCrowBlocksNext = foes.some(
        (f) => f.cardId === "crow_pigeon_turf" && !isPassiveDisabled(f)
      );
      let best = acts[0];
      let bestScore = -1e9;
      for (const act of acts) {
        let s = rand() * 3;
        if (act.type === "MOVE") {
          const u = state2.units.find((unit) => unit.uid === act.uid);
          s -= Math.abs(act.y - CENTER_ROW) * 2;
          if (erosionDamageAt(state2.round, act.x, act.y) > 0) s -= 12;
          if (state2.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) s -= 28;
          if (u.cardId === "sasaki" && act.y === CENTER_ROW) s += 25;
          if (u.cardId === "ham" && foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)) {
            s += 6;
          }
          if (oppComboLink && oppComboLink.targetUids.includes(u.uid) && oppFollowUps.length > 0) {
            const currentlyInDanger = oppFollowUps.some((f) => canUnitActiveHitTarget(state2, f, u));
            const destInDanger = oppFollowUps.some((f) => canActiveHitPos(state2, f, act.x, act.y));
            if (currentlyInDanger && !destInDanger) {
              s += 28;
              if (u.hp <= 4 || getCard(u.cardId).threat) s += 10;
              if (u.cardId === "crouching_mp" && !isPassiveDisabled(u)) s -= 12;
            } else if (!currentlyInDanger && destInDanger) {
              s -= 18;
            }
          }
          if (isComboCard(u.cardId) && state2.comboState?.[side] && state2.comboState[side].initiatorUid !== u.uid && !isComboBlockedForSide(state2, side)) {
            const markedFoes = foes.filter((f) => state2.comboState[side].targetUids.includes(f.uid));
            for (const mf of markedFoes) {
              const curD = manhattan(u, mf);
              const newD = manhattan({ x: act.x, y: act.y }, mf);
              if (newD < curD) {
                s += newD <= 2 ? 12 : 7;
              }
            }
          }
          const destAdjAllies = myAlive2.filter(
            (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1
          );
          const destBlocked = isChougouBlockedAt(state2, side, act.x, act.y);
          const selfNeedsChougou = isFormationPartner(u.cardId) && !u.isCurry;
          const allyNeedsChougou = destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
          if (destAdjAllies.length > 0 && !destBlocked && (selfNeedsChougou || allyNeedsChougou)) {
            s += 8;
            if (u.cardId === "turmeric_rice" && !u.isCurry || destAdjAllies.some((a) => a.cardId === "second_day_pot" || a.cardId === "turmeric_rice" && !a.isCurry)) {
              s += 7;
            }
            if (u.cardId === "turmeric_rice" && !u.isCurry && destAdjAllies.some((a) => a.cardId === "turmeric") || u.cardId === "turmeric" && destAdjAllies.some((a) => a.cardId === "turmeric_rice" && !a.isCurry)) {
              s += 5;
            }
          }
          if (selfNeedsChougou && isChougouBlockedAt(state2, side, u.x, u.y) && !destBlocked) {
            s += 6;
          }
          if (u.cardId === "hard_rice") {
            if (foes.some((f) => isChougouCard(f.cardId) && !f.isCurry && manhattan({ x: act.x, y: act.y }, f) === 1)) {
              s += 9;
            }
          }
        } else if (act.type === "ACTIVE") {
          const u = state2.units.find((unit) => unit.uid === act.uid);
          const t = act.targetUid ? state2.units.find((unit) => unit.uid === act.targetUid) : void 0;
          if (t && t.side !== side) {
            s += 14;
            if (t.hp <= 2) s += 30;
            if (getCard(t.cardId).threat || t.isCurry) s += 18;
            if (t.cardId === "sasaki" && t.y === CENTER_ROW) s += 45;
          } else {
            s += 8;
          }
          if (u.cardId === "ham" && !u.charged) s += 10;
          if (u.cardId === "doctor") s += 6;
          if (u.cardId === "turmeric_rice" && !u.isCurry) {
            if (isChougouActive(state2, u)) {
              s += 28;
              if (hasAdjacentTurmericAt(state2, u, u.x, u.y)) s += 10;
            } else if (t && t.hp > 1) {
              s -= 7;
            }
          } else if (u.cardId === "spicy_thali" && isChougouActive(state2, u) && t) {
            const hitCount = foes.filter((f) => f.y === t.y).length;
            const turmericBonus = hasAdjacentTurmericAt(state2, u, u.x, u.y) ? 10 : 0;
            s += turmericBonus + Math.max(0, hitCount - 1) * 20;
          } else if (u.cardId === "empty_retort" && act.x !== void 0 && act.y !== void 0) {
            if (isChougouActive(state2, u)) s += 16;
            if (state2.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
          } else if (isChougouCard(u.cardId) && isChougouActive(state2, u)) {
            s += 12;
            if (u.cardId === "sweet_lassi") {
              s += t && t.hp < t.maxhp ? 6 : 2;
            }
          } else if (u.cardId === "sweet_lassi") {
            s += t && t.hp < t.maxhp ? 6 : 2;
          } else if (u.cardId === "rakkyo" && t && (t.isCurry || t.hp >= 6)) {
            s += 16;
          } else if (u.cardId === "fukujinzuke" && t) {
            const hasAdjAlly = foes.some((other) => other.uid !== t.uid && manhattan(t, other) === 1);
            if (hasAdjAlly || isChougouCard(t.cardId)) {
              s += 10;
            }
          } else if (u.cardId === "water_drinker" && t) {
            if (isFormationPartner(t.cardId) || t.cardId === "hard_rice" || t.charged) {
              s += 8;
            }
          }
          const effectiveTarget = u.cardId === "lever_mash_time" && act.secondaryTargetUid ? state2.units.find((unit) => unit.uid === act.secondaryTargetUid) : t;
          if (u.cardId === "coin_stack_spectator") {
            s += 6;
          }
          if (u.cardId === "lever_mash_time") {
            if (effectiveTarget && effectiveTarget.side !== side) {
              s += 10;
              if (effectiveTarget.hp <= 1) s += 24;
            } else {
              if (t && oppComboLink && oppComboLink.targetUids.includes(t.uid) && oppFollowUps.some((f) => canUnitActiveHitTarget(state2, f, t))) {
                s += 18;
              } else {
                s -= 6;
              }
            }
          }
          if (t && t.side !== side && isComboTriggered(state2, u, t)) {
            s += 26;
            if (u.cardId === "onomatopoeia_gamer" || u.cardId === "one_frame_chance") s += 10;
            else if (u.cardId === "forgotten_combo_finger") s += 10;
            else if (u.cardId === "yukkuri_fast") s += 8;
            if (t.cardId === "crouching_mp" && !isPassiveDisabled(t)) {
              if (u.hp <= 2 && t.hp > 4) s -= 24;
              else s -= 11;
            }
          }
          if (effectiveTarget && effectiveTarget.side !== side && !isComboTriggered(state2, u, effectiveTarget) && !isComboBlockedForSide(state2, side)) {
            const otherComboAllies = myComboUnits.filter((a) => a.uid !== u.uid);
            const hasReserveCombo = Boolean(state2.reserve[side] && isComboCard(state2.reserve[side]));
            if (otherComboAllies.length > 0 || hasReserveCombo) {
              const isTargetCrow = effectiveTarget.cardId === "crow_pigeon_turf" && !isPassiveDisabled(effectiveTarget);
              const inAllyFollowUpRange = otherComboAllies.some((a) => canUnitActiveHitTarget(state2, a, effectiveTarget));
              if (inAllyFollowUpRange && !isTargetCrow && effectiveTarget.hp > 1) {
                s += 13;
              } else if (!isTargetCrow && effectiveTarget.hp > 1) {
                s += 7;
              } else if (isTargetCrow && enemyCrowBlocksNext && effectiveTarget.hp > 2) {
                s -= 6;
              }
            }
          }
          if (u.cardId === "bgm_only_listener" && oppComboLink) {
            const hasOwnMark = oppComboLink.targetUids.some((uid) => myAlive2.some((a) => a.uid === uid));
            if (hasOwnMark) {
              const anyAllyInDanger = oppFollowUps.length > 0 && oppComboLink.targetUids.some((uid) => {
                const ally = myAlive2.find((a) => a.uid === uid);
                return ally ? oppFollowUps.some((f) => canUnitActiveHitTarget(state2, f, ally)) : false;
              });
              s += anyAllyInDanger ? 40 : 24;
            }
          }
          if (t && t.side !== side && oppComboLink && oppFollowUps.some((f) => f.uid === t.uid)) {
            const threatensMarked = oppComboLink.targetUids.some((uid) => {
              const ally = myAlive2.find((a) => a.uid === uid);
              return ally ? canUnitActiveHitTarget(state2, t, ally) : false;
            });
            if (threatensMarked) {
              s += 14;
              if (u.cardId === "kisei" || u.cardId === "water_drinker") s += 14;
              if (u.cardId === "maap" || u.cardId === "celebu" || u.cardId === "fukujinzuke" || u.cardId === "chair_scrape_sound" || u.cardId === "forgotten_combo_finger" || u.cardId === "unblockable_claim" || u.cardId === "wani" || u.cardId === "free_naan" || u.cardId === "corner_freeze") {
                s += 10;
              }
            }
          }
          if (u.cardId === "dead_button_stick" && t && isComboCard(t.cardId)) {
            s += 12;
          } else if (u.cardId === "failed_throw_tech" && t && t.moveLock > 0) {
            s += 12;
          } else if (u.cardId === "misunderstood_okizeme" && act.x !== void 0 && act.y !== void 0) {
            if (state2.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
          }
        } else if (act.type === "DEPLOY") {
          s += scoreDeployAction(state2, side, act);
        } else {
          s -= 5;
        }
        if (s > bestScore) {
          bestScore = s;
          best = act;
        }
      }
      return best;
    }
    const profile = STORY_DIFFICULTY_PROFILES[difficulty];
    const nonPass = acts.filter((a) => a.type !== "PASS");
    if (nonPass.length === 0) return acts[0];
    const myAlive = aliveUnits(state2, side);
    const myAliveCount = myAlive.length;
    const scored = nonPass.map((act) => {
      let tactical = 0;
      if (act.type === "MOVE") {
        const u = state2.units.find((unit) => unit.uid === act.uid);
        tactical -= Math.abs(act.y - CENTER_ROW) * 2 * profile.tacticalWeight;
        if (erosionDamageAt(state2.round, act.x, act.y) > 0) {
          tactical -= 12 * profile.tacticalWeight;
        }
        if (u.cardId === "sasaki" && act.y === CENTER_ROW) {
          tactical += 25 * profile.signatureWeight;
        }
        if (u.cardId === "ham" && foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)) {
          tactical += 6 * profile.signatureWeight;
        }
        const destAdjAllies = myAlive.filter(
          (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1
        );
        if (destAdjAllies.length > 0 && !isChougouBlockedAt(state2, side, act.x, act.y) && (isFormationPartner(u.cardId) && !u.isCurry || destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry))) {
          tactical += 7 * profile.signatureWeight;
          if (u.cardId === "turmeric_rice" && !u.isCurry || destAdjAllies.some(
            (a) => a.cardId === "second_day_pot" || a.cardId === "turmeric_rice" && !a.isCurry
          )) {
            tactical += 6 * profile.signatureWeight;
          }
        }
      } else if (act.type === "ACTIVE") {
        const u = state2.units.find((unit) => unit.uid === act.uid);
        const t = act.targetUid ? state2.units.find((unit) => unit.uid === act.targetUid) : void 0;
        if (t && t.side !== side) {
          tactical += 14 * profile.tacticalWeight;
          if (t.hp <= 2) tactical += 30 * profile.tacticalWeight;
          if (getCard(t.cardId).threat || t.isCurry) tactical += 18 * profile.tacticalWeight;
          if (t.cardId === "sasaki" && t.y === CENTER_ROW) {
            tactical += 45 * profile.tacticalWeight;
          }
        } else {
          tactical += 8 * profile.tacticalWeight;
        }
        if (u.cardId === "ham" && !u.charged) {
          tactical += 10 * profile.signatureWeight;
        }
        if (u.cardId === "doctor") {
          tactical += 6 * profile.tacticalWeight;
        }
        if (u.cardId === "turmeric_rice" && !u.isCurry && isChougouActive(state2, u)) {
          tactical += 24 * profile.signatureWeight;
        } else if (u.cardId === "spicy_thali" && isChougouActive(state2, u) && t) {
          const hitCount = foes.filter((f) => f.y === t.y).length;
          const turmericBonus = hasAdjacentTurmericAt(state2, u, u.x, u.y) ? 8 : 0;
          tactical += (turmericBonus + Math.max(0, hitCount - 1) * 14) * profile.signatureWeight;
        } else if (isChougouCard(u.cardId) && isChougouActive(state2, u)) {
          tactical += 9 * profile.signatureWeight;
        } else if (u.cardId === "sweet_lassi") {
          tactical += 6 * profile.tacticalWeight;
        }
      } else if (act.type === "DEPLOY") {
        const baseDeploy = scoreDeployAction(state2, side, act);
        const weight = myAliveCount <= 1 ? Math.max(profile.tacticalWeight, difficulty === "story1" ? 0.45 : 0.85) : profile.tacticalWeight;
        tactical += baseDeploy * weight;
      }
      return {
        act,
        tactical,
        noisy: tactical + rand() * profile.noise
      };
    });
    if (myAliveCount <= 1 && difficulty !== "story1") {
      const deploys = scored.filter((item) => item.act.type === "DEPLOY");
      if (deploys.length > 0 && rand() < 0.78) {
        deploys.sort((a, b) => b.noisy - a.noisy);
        return deploys[0].act;
      }
    }
    const roll = rand();
    if (roll < profile.blunderChance && scored.length > 1) {
      const byTacticalAsc = [...scored].sort((a, b) => a.tactical - b.tactical);
      const weakPoolSize = Math.max(1, Math.ceil(byTacticalAsc.length * 0.5));
      return byTacticalAsc[Math.floor(rand() * weakPoolSize)].act;
    }
    if (roll < profile.blunderChance + profile.randomActionChance) {
      return nonPass[Math.floor(rand() * nonPass.length)];
    }
    const moves = scored.filter((item) => item.act.type === "MOVE");
    if (moves.length > 0 && rand() < profile.hesitateActiveChance) {
      moves.sort((a, b) => b.noisy - a.noisy);
      return moves[0].act;
    }
    scored.sort((a, b) => b.noisy - a.noisy);
    return scored[0].act;
  }

  // src/engine/cpuEval.ts
  var DEFAULT_EFFICIENT_WEIGHTS = {
    unitCountDiff: 3.6,
    hpDiff: 2.5,
    killDiff: 2.8,
    reserveValue: 2.4,
    soloRisk: 3.8,
    erosionExposure: 1.5,
    rangeThreat: 1.35,
    centerControl: 0.45,
    chougouReady: 0.95,
    comboMarkValue: 1.25,
    sasakiProgress: 2.6,
    curryChargeBuff: 1.25,
    statusControl: 0.9,
    threatAlive: 0.85,
    lowHpVulnerability: 0.95,
    counterMatchup: 0.65
  };
  var TERMINAL_WIN_SCORE = 1e4;
  var TERMINAL_LOSS_SCORE = -1e4;
  var TERMINAL_DRAW_SCORE = -18;
  var COMBO_INITIATOR_IDS2 = /* @__PURE__ */ new Set([
    "misunderstood_okizeme",
    "chair_scrape_sound",
    "corner_freeze",
    "lever_mash_time",
    "bgm_only_listener",
    "bad_footsies",
    "cabinet_ashtray",
    "yukkuri_fast",
    "forgotten_combo_finger",
    "unblockable_claim",
    "neko",
    "wani",
    "celebu",
    "kisei",
    "uyu",
    "fukujinzuke",
    "free_naan",
    "empty_retort",
    "water_drinker",
    "instant_coffee"
  ]);
  function isFormationCardId(cardId) {
    return isChougouCard(cardId) || cardId === "turmeric" || cardId === "burnt_onion";
  }
  function isComboInitiatorId(cardId) {
    return COMBO_INITIATOR_IDS2.has(cardId);
  }
  function estimateFastActiveDamage(attacker, target, chougouActive, comboTriggered) {
    if (attacker.hp <= 0 || target.hp <= 0 || attacker.sealed > 0 || attacker.side === target.side) {
      return 0;
    }
    const dx = Math.abs(target.x - attacker.x);
    const dySigned = (target.y - attacker.y) * frontDir(attacker.side);
    const dyAbs = Math.abs(target.y - attacker.y);
    const dist = dx + dyAbs;
    const bonus = attacker.nextAtkBonus ?? 0;
    if (attacker.isCurry) {
      if (dist <= 2) return (dist === 1 ? 3 : 2) + bonus;
      return 0;
    }
    switch (attacker.cardId) {
      // Front-1 attacks
      case "maap":
        return dx === 0 && dySigned === 1 ? 2 + bonus : 0;
      case "soutou":
        return dx === 0 && dySigned === 1 ? (target.hp >= 6 ? 4 : 2) + bonus : 0;
      case "kekkai":
      case "celebu":
      case "taakaku":
        return dx === 0 && dySigned === 1 ? 1 + bonus : 0;
      case "dangan":
        return dx === 0 && dySigned === 1 ? 3 + bonus : 0;
      // Adjacent-1 attacks
      case "sasaki":
      case "sokudo":
      case "turmeric_rice":
        return dist === 1 ? 1 + bonus : 0;
      case "karaage":
      case "turmeric":
      case "hard_rice":
      case "jab_spam_man":
        return dist === 1 ? 2 + bonus : 0;
      // Rush (1-step move + adj attack => approx dist <= 2 if not moveLocked)
      case "neko":
      case "misunderstood_okizeme":
        return attacker.moveLock === 0 && dist <= 2 ? 1 + bonus : 0;
      case "empty_retort":
        return attacker.moveLock === 0 && dist <= 2 ? (chougouActive ? 3 : 1) + bonus : 0;
      // Same column front 1..2
      case "ishi":
      case "cabinet_ashtray":
        return dx === 0 && dySigned >= 1 && dySigned <= 2 ? 1 + bonus : 0;
      case "second_day_pot":
      case "wrong_ratio":
      case "burnt_onion":
        return dx === 0 && dySigned >= 1 && dySigned <= 2 ? 2 + bonus : 0;
      // Same column any or adjacent pull/hit
      case "wani":
      case "free_naan":
        return dist === 1 ? 2 + bonus : dx === 0 ? 1 + bonus : 0;
      case "corner_freeze":
        return dist === 1 ? 2 + bonus : dx === 0 && dyAbs <= 2 ? 1 + bonus : 0;
      // Diagonal front 2
      case "uyu":
      case "bad_footsies":
        return dx === 2 && dySigned === 2 ? 2 + bonus : 0;
      // Charged Ham (range 3..4)
      case "ham":
        return attacker.charged && dist >= 3 && dist <= 4 ? 3 + bonus : 0;
      // Global swap 1 dmg
      case "nafuda":
        return 1 + bonus;
      // Range <= 2 attacks (EXP01 / EXP02 / EXP03)
      case "kisei":
      case "spicy_thali":
      case "water_drinker":
      case "crow_pigeon_turf":
      case "crouching_mp":
        return dist <= 2 ? 2 + bonus : 0;
      case "fukujinzuke":
        return dist <= 2 ? (isChougouCard(target.cardId) ? 2 : 1) + bonus : 0;
      case "rakkyo":
        return dist <= 2 ? (target.isCurry || target.hp >= 6 ? 4 : 2) + bonus : 0;
      case "instant_coffee":
      case "big_naan":
        return dist <= 2 ? (chougouActive ? 2 : 1) + bonus : 0;
      case "garam_masala":
        return dist <= 2 ? (chougouActive ? 3 : 2) + bonus : 0;
      case "spice_100":
        return dist <= 2 ? (attacker.hp <= 2 ? 3 : 2) + bonus : 0;
      case "onomatopoeia_gamer":
      case "one_frame_chance":
        return dist <= 2 ? (comboTriggered ? 4 : 2) + bonus : 0;
      case "forgotten_combo_finger":
        return dist <= 2 ? (comboTriggered ? 3 : 1) + bonus : 0;
      case "yukkuri_fast":
        return dist <= 2 ? (comboTriggered ? 3 : 2) + bonus : 0;
      case "unblockable_claim":
        return dist <= 2 ? 2 + bonus : 0;
      case "bgm_only_listener":
      case "chair_scrape_sound":
        return dist <= 2 ? 1 + bonus : 0;
      case "dead_button_stick":
        return dist <= 2 ? (isComboCard(target.cardId) ? 3 : 2) + bonus : 0;
      case "failed_throw_tech":
        return dist <= 2 ? (target.moveLock > 0 ? 3 : 2) + bonus : 0;
      // Support / traps / ally-swap (no direct standalone ranged attack)
      default:
        return 0;
    }
  }
  function reserveCardValue(cardId, round, format) {
    if (!cardId) return 0;
    const c = getCard(cardId);
    let v = 0.65 + c.hp * 0.1;
    if (c.threat) v += 0.35;
    if (isComboCard(cardId) || isChougouCard(cardId)) v += 0.12;
    const lateErosionRound = format.erosionSchedule[1]?.startRound ?? firstErosionRound(format) + 2;
    if (round >= lateErosionRound) v *= 0.85;
    return v;
  }
  function reserveListValue(cardIds, round, format) {
    let sum = 0;
    for (let i = 0; i < cardIds.length; i++) {
      sum += reserveCardValue(cardIds[i], round, format);
    }
    return sum;
  }
  function extractEvalFeatures(state2, side) {
    const opp = otherSide(side);
    const fmt = getMatchFormat(state2);
    const centerRow = getCenterRow(state2);
    const centerCol = (fmt.boardW - 1) / 2;
    const maxRowDist = Math.max(1, centerRow);
    const maxColDist = Math.max(1, centerCol);
    const units = state2.units;
    const nUnits = units.length;
    let myAliveCount = 0;
    let foeAliveCount = 0;
    let myHpSum = 0;
    let foeHpSum = 0;
    let mySoloHp = 99;
    let foeSoloHp = 99;
    let myErosion = 0;
    let foeErosion = 0;
    let myCenter = 0;
    let foeCenter = 0;
    let myChougou = 0;
    let foeChougou = 0;
    let mySasaki = 0;
    let foeSasaki = 0;
    let myPower = 0;
    let foePower = 0;
    let myDebuff = 0;
    let foeDebuff = 0;
    let myThreatCount = 0;
    let foeThreatCount = 0;
    let myLowHp = 0;
    let foeLowHp = 0;
    let myCounter = 0;
    let foeCounter = 0;
    let myOffense = 0;
    let foeOffense = 0;
    const round = state2.round;
    const checkSoonErosion = round >= firstErosionRound(fmt) - 2 && round < lastErosionRound(fmt);
    const myLink = state2.comboState?.[side] ?? null;
    const foeLink = state2.comboState?.[opp] ?? null;
    const myComboBlocked = isComboBlockedForSide(state2, side);
    const foeComboBlocked = isComboBlockedForSide(state2, opp);
    for (let i = 0; i < nUnits; i++) {
      const u = units[i];
      if (u.hp <= 0) continue;
      const isMy = u.side === side;
      const card = getCard(u.cardId);
      if (isMy) {
        myAliveCount++;
        myHpSum += u.hp;
        if (u.hp < mySoloHp) mySoloHp = u.hp;
      } else {
        foeAliveCount++;
        foeHpSum += u.hp;
        if (u.hp < foeSoloHp) foeSoloHp = u.hp;
      }
      const eNow = erosionDamageAt(round, u.x, u.y, fmt);
      let eRisk = 0;
      if (eNow > 0) {
        eRisk += u.hp <= eNow ? 1.8 : eNow * 0.65;
      }
      if (checkSoonErosion) {
        const eSoon = erosionDamageAt(round + 2, u.x, u.y, fmt);
        if (eSoon > eNow) {
          eRisk += (eSoon - eNow) * (u.hp <= eSoon ? 0.55 : 0.25);
        }
      }
      if (isMy) myErosion += eRisk;
      else foeErosion += eRisk;
      const centerVal = (1 - Math.abs(u.y - centerRow) / maxRowDist) * 0.5 + (1 - Math.abs(u.x - centerCol) / maxColDist) * 0.12;
      if (isMy) myCenter += centerVal;
      else foeCenter += centerVal;
      if (card.threat) {
        if (isMy) myThreatCount++;
        else foeThreatCount++;
      }
      if (u.hp <= 2) {
        const lv = u.hp === 1 ? 1 : 0.45;
        if (isMy) myLowHp += lv;
        else foeLowHp += lv;
      }
      let debuff = 0;
      if (u.sealed > 0) debuff += 0.7;
      if ((u.buffSealed ?? 0) > 0) debuff += 0.45;
      if (u.moveLock > 0) debuff += 0.5;
      if (isMy) myDebuff += debuff;
      else foeDebuff += debuff;
      let pwr = 0;
      if (u.isCurry) pwr += 1.3;
      if (u.cardId === "ham" && u.charged) pwr += 0.85;
      if (u.nextAtkBonus) pwr += 0.45 * u.nextAtkBonus;
      if (isMy) myPower += pwr;
      else foePower += pwr;
      if (u.cardId === "sasaki" && !isPassiveDisabled(u)) {
        let sVal = 0;
        if (u.centerCount >= 2) sVal += 3.2;
        else if (u.centerCount === 1) sVal += 1.05;
        if (u.y === centerRow) sVal += 0.75;
        if (isMy) mySasaki += sVal;
        else foeSasaki += sVal;
      }
      let hasAdjAlly = false;
      let hasAdjTurmeric = false;
      let blockedByHardRice = false;
      for (let j = 0; j < nUnits; j++) {
        if (i === j) continue;
        const other = units[j];
        if (other.hp <= 0) continue;
        const d = manhattan(u, other);
        if (d !== 1) continue;
        if (other.side === u.side) {
          hasAdjAlly = true;
          if (other.cardId === "turmeric" && !isPassiveDisabled(other)) {
            hasAdjTurmeric = true;
          }
        } else if (other.cardId === "hard_rice" && !isPassiveDisabled(other)) {
          blockedByHardRice = true;
        }
      }
      const chougouActive = hasAdjAlly && !blockedByHardRice && u.sealed === 0 && (u.buffSealed ?? 0) === 0;
      if (chougouActive && isChougouCard(u.cardId) && !u.isCurry) {
        let cg = 0.65;
        if (u.cardId === "turmeric_rice") cg += 0.65;
        else if (u.cardId === "spicy_thali" || u.cardId === "second_day_pot") cg += 0.3;
        if (hasAdjTurmeric) cg += 0.4;
        if (isMy) myChougou += cg;
        else foeChougou += cg;
      } else if (hasAdjAlly && !isPassiveDisabled(u) && (u.cardId === "turmeric" || u.cardId === "burnt_onion")) {
        if (isMy) myChougou += 0.25;
        else foeChougou += 0.25;
      }
      const linkForU = isMy ? myLink : foeLink;
      const blockedForU = isMy ? myComboBlocked : foeComboBlocked;
      const uCanCombo = !blockedForU && linkForU !== null && linkForU.initiatorUid !== u.uid && isComboCard(u.cardId) && u.sealed === 0 && (u.buffSealed ?? 0) === 0;
      let bestAttackThreat = 0;
      for (let j = 0; j < nUnits; j++) {
        const f = units[j];
        if (f.hp <= 0 || f.side === u.side) continue;
        const comboTrig = uCanCombo && linkForU.targetUids.includes(f.uid);
        const estDmg = estimateFastActiveDamage(u, f, chougouActive, comboTrig);
        if (estDmg > 0) {
          let th = estDmg >= f.hp ? 1.15 : 0.3 * estDmg;
          if (f.cardId === "sasaki" && f.y === centerRow) th += 0.35;
          if (comboTrig && f.cardId === "crouching_mp" && !isPassiveDisabled(f)) {
            th -= u.hp <= 2 ? 0.9 : 0.35;
          }
          if (th > bestAttackThreat) bestAttackThreat = th;
        }
        if (u.sealed === 0) {
          let cnt = 0;
          if (card.counters && card.counters.includes(f.cardId)) cnt += 0.35;
          if ((u.cardId === "rakkyo" || u.cardId === "soutou") && (f.isCurry || f.hp >= 6)) {
            cnt += 0.4;
          }
          if (u.cardId === "dead_button_stick" && isComboCard(f.cardId)) cnt += 0.35;
          if (u.cardId === "failed_throw_tech" && f.moveLock > 0) cnt += 0.45;
          if (u.cardId === "hard_rice" && !isPassiveDisabled(u) && isChougouCard(f.cardId) && !f.isCurry && manhattan(u, f) === 1) {
            cnt += 0.65;
          }
          if (isMy) myCounter += cnt;
          else foeCounter += cnt;
        }
      }
      if (isMy) myOffense += bestAttackThreat;
      else foeOffense += bestAttackThreat;
    }
    for (let i = 0; i < state2.traps.length; i++) {
      const tr = state2.traps[i];
      if (tr.side === side) myPower += 0.35;
      else foePower += 0.35;
    }
    const evalComboMark = (attackerSide, defenderSide) => {
      const link = state2.comboState?.[attackerSide];
      if (!link || isComboBlockedForSide(state2, attackerSide)) return 0;
      let markedTarget = null;
      for (let i = 0; i < nUnits; i++) {
        const u = units[i];
        if (u.hp > 0 && u.side === defenderSide && link.targetUids.includes(u.uid)) {
          markedTarget = u;
          break;
        }
      }
      if (!markedTarget) return 0;
      let bestVal = 0;
      for (let i = 0; i < nUnits; i++) {
        const a = units[i];
        if (a.hp > 0 && a.side === attackerSide && a.uid !== link.initiatorUid && isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0) {
          const d = manhattan(a, markedTarget);
          let v = d <= 2 ? 1.35 : 0.65;
          if (markedTarget.cardId === "crouching_mp" && !isPassiveDisabled(markedTarget)) {
            v -= a.hp <= 2 ? 0.8 : 0.3;
          }
          if (v > bestVal) bestVal = v;
        }
      }
      if (bestVal === 0 && getReserveCards(state2, attackerSide).some((cid) => isComboCard(cid))) {
        bestVal = 0.35;
      }
      return bestVal;
    };
    const myComboVal = evalComboMark(side, opp);
    const foeComboVal = evalComboMark(opp, side);
    const myReserves = getReserveCards(state2, side);
    const foeReserves = getReserveCards(state2, opp);
    const myHasReserve = myReserves.length > 0;
    const foeHasReserve = foeReserves.length > 0;
    let mySoloRisk = 0;
    let foeSoloRisk = 0;
    if (myAliveCount === 1 && myHasReserve) {
      mySoloRisk = mySoloHp <= 2 ? 2.2 : mySoloHp <= 3 ? 1.1 : 0.35;
    }
    if (foeAliveCount === 1 && foeHasReserve) {
      foeSoloRisk = foeSoloHp <= 2 ? 2.2 : foeSoloHp <= 3 ? 1.1 : 0.35;
    }
    return {
      unitCountDiff: myAliveCount - foeAliveCount,
      hpDiff: (myHpSum - foeHpSum) * 0.25,
      killDiff: (state2.kills[side] - state2.kills[opp]) / state2.killsToWin * 3,
      reserveValue: reserveListValue(myReserves, round, fmt) - reserveListValue(foeReserves, round, fmt),
      soloRisk: foeSoloRisk - mySoloRisk,
      erosionExposure: foeErosion - myErosion,
      rangeThreat: myOffense - foeOffense,
      centerControl: myCenter - foeCenter,
      chougouReady: myChougou - foeChougou,
      comboMarkValue: myComboVal - foeComboVal,
      sasakiProgress: mySasaki - foeSasaki,
      curryChargeBuff: myPower - foePower,
      statusControl: foeDebuff - myDebuff,
      threatAlive: myThreatCount - foeThreatCount,
      lowHpVulnerability: foeLowHp - myLowHp,
      counterMatchup: myCounter - foeCounter
    };
  }
  function evaluateBoard(state2, side, weights = DEFAULT_EFFICIENT_WEIGHTS) {
    if (state2.winner !== null) {
      if (state2.winner === side) return TERMINAL_WIN_SCORE - state2.turnCount;
      if (state2.winner === "draw") return TERMINAL_DRAW_SCORE;
      return TERMINAL_LOSS_SCORE + state2.turnCount;
    }
    const f = extractEvalFeatures(state2, side);
    return dotEvalFeatures(f, weights);
  }
  function dotEvalFeatures(f, w) {
    return f.unitCountDiff * w.unitCountDiff + f.hpDiff * w.hpDiff + f.killDiff * w.killDiff + f.reserveValue * w.reserveValue + f.soloRisk * w.soloRisk + f.erosionExposure * w.erosionExposure + f.rangeThreat * w.rangeThreat + f.centerControl * w.centerControl + f.chougouReady * w.chougouReady + f.comboMarkValue * w.comboMarkValue + f.sasakiProgress * w.sasakiProgress + f.curryChargeBuff * w.curryChargeBuff + f.statusControl * w.statusControl + f.threatAlive * w.threatAlive + f.lowHpVulnerability * w.lowHpVulnerability + f.counterMatchup * w.counterMatchup;
  }

  // src/engine/efficientCpu.ts
  var EMPTY_LOG = [];
  function makeEfficientRng(state2, salt) {
    let seed = state2.rngState ^ state2.turnCount * 2654435761 ^ salt | 0;
    return () => {
      const [val, next] = nextRandom(seed);
      seed = next;
      return val;
    };
  }
  function canonicalActionKey(act) {
    switch (act.type) {
      case "ACTIVE":
        return `0:${act.uid}:${act.targetUid ?? ""}:${act.secondaryTargetUid ?? ""}:${act.x ?? -1}:${act.y ?? -1}`;
      case "DEPLOY":
        return `1:${act.cardId}:${act.x}:${act.y}`;
      case "MOVE":
        return `2:${act.uid}:${act.x}:${act.y}`;
      case "PASS":
        return "3:PASS";
    }
  }
  function sampleSoftmax(items, temperature, rand, topK = 5) {
    const sorted = [...items].sort((a, b) => b.score - a.score);
    const k = Math.min(topK, sorted.length);
    if (k <= 1 || temperature <= 0) return sorted[0].item;
    const maxS = sorted[0].score;
    const probs = new Array(k);
    let sum = 0;
    for (let i = 0; i < k; i++) {
      const e = Math.exp(Math.max(-20, (sorted[i].score - maxS) / temperature));
      probs[i] = e;
      sum += e;
    }
    let r = rand() * sum;
    for (let i = 0; i < k; i++) {
      r -= probs[i];
      if (r <= 0) return sorted[i].item;
    }
    return sorted[k - 1].item;
  }
  function cardIntrinsicDraftValue(cardId) {
    const c = getCard(cardId);
    let v = c.hp * 2.1;
    if (c.threat) v += 7.5;
    if (c.move === "orth") v += 1.6;
    else if (c.move === "jump" || c.move === "warp") v += 1.4;
    else if (c.move === "diag") v += 1.1;
    else if (c.move === "side") v += 0.9;
    else if (c.move === "none") v -= 0.8;
    if (cardId === "sasaki" || cardId === "turmeric_rice" || cardId === "spicy_thali") v += 2;
    if (cardId === "onomatopoeia_gamer" || cardId === "forgotten_combo_finger") v += 1.6;
    if (cardId === "unblockable_claim" || cardId === "crouching_mp" || cardId === "spice_100") v += 1.8;
    if (cardId === "big_naan" || cardId === "wrong_ratio" || cardId === "karaage" || cardId === "maap") v += 1.4;
    if (cardId === "failed_throw_tech" || cardId === "dead_button_stick") v += 1.2;
    if (cardId === "kisei" || cardId === "wani" || cardId === "fukujinzuke" || cardId === "rakkyo") v += 1.1;
    if (cardId === "doctor" || cardId === "coin_stack_spectator") v -= 1.2;
    return v;
  }
  function chooseEfficientCpuDraftPick(state2, opts = { strength: "strong" }) {
    const mySide = state2.pickTurn;
    const myPicks = state2.picks[mySide];
    const oppPicks = state2.picks[otherSide(mySide)];
    const isWeak = opts.strength === "weak";
    const noiseScale = opts.explorationNoise ?? (isWeak ? 2.6 : 0);
    const temperature = opts.temperature ?? (isWeak ? 1.7 : 0);
    const rand = makeEfficientRng(
      state2,
      37121 + state2.pool.length * 53 + (opts.rngSalt ?? 0)
    );
    const oppHasThreat = oppPicks.filter((id) => getCard(id).threat);
    const oppHasCombo = oppPicks.some((id) => isComboCard(id));
    const oppHasChougou = oppPicks.some((id) => isChougouCard(id));
    const oppHasHighHp = oppPicks.some((id) => getCard(id).hp >= 6 || id === "turmeric_rice");
    const myHasChougou = myPicks.some((id) => isChougouCard(id));
    const myHasTurmeric = myPicks.includes("turmeric");
    const myHasTurmericRice = myPicks.includes("turmeric_rice");
    const myHasCombo = myPicks.some((id) => isComboCard(id));
    const myHasInitiator = myPicks.some((id) => isComboInitiatorId(id));
    const myHasMoveLock = myPicks.some(
      (id) => id === "forgotten_combo_finger" || id === "instant_coffee" || id === "ori"
    );
    const myHasHealer = myPicks.some(
      (id) => id === "doctor" || id === "sweet_lassi" || id === "coin_stack_spectator"
    );
    const myHasImmobile = myPicks.some((id) => getCard(id).move === "none");
    const scored = state2.pool.map((id) => {
      const c = getCard(id);
      let s = cardIntrinsicDraftValue(id);
      if (id === "turmeric" && myHasChougou) s += 4.5;
      if (id === "turmeric" && myHasTurmericRice) s += 4.2;
      if (id === "turmeric_rice" && myHasTurmeric) s += 4.5;
      if (isChougouCard(id) && (myHasChougou || myHasTurmeric)) s += 2.2;
      if (id === "burnt_onion" && myHasChougou) s += 2;
      if (myHasCombo && isComboInitiatorId(id)) s += 3.2;
      if (myHasCombo && isComboCard(id)) s += 2.4;
      if (isComboCard(id) && myHasInitiator) s += 2.6;
      if (id === "failed_throw_tech" && myHasMoveLock) s += 3;
      if ((id === "forgotten_combo_finger" || id === "instant_coffee" || id === "ori") && myPicks.includes("failed_throw_tech")) {
        s += 2.4;
      }
      if ((id === "doctor" || id === "coin_stack_spectator") && myHasHealer) s -= 4.5;
      if (c.move === "none" && myHasImmobile) s -= 3.2;
      const counters = c.counters ?? [];
      for (const op of oppPicks) {
        if (counters.includes(op)) {
          s += getCard(op).threat ? 5.2 : 2.8;
        }
      }
      if (oppHasCombo) {
        if (id === "bgm_only_listener" || id === "crow_pigeon_turf" || id === "dead_button_stick" || id === "crouching_mp") {
          s += 4.2;
        }
        if (id === "kisei") s += 2;
      }
      if (oppHasChougou) {
        if (id === "hard_rice" || id === "fukujinzuke" || id === "water_drinker") s += 3.8;
        if (id === "rakkyo" && oppPicks.includes("turmeric_rice")) s += 3.6;
      }
      if (oppHasHighHp && (id === "soutou" || id === "rakkyo")) {
        s += 3.4;
      }
      if (oppHasThreat.includes("sasaki") && (id === "kisei" || id === "wani" || id === "taakaku")) {
        s += 3.2;
      }
      if (oppPicks.includes("turmeric_rice") && id === "turmeric") s += 3;
      if (oppPicks.includes("turmeric") && id === "turmeric_rice") s += 3.2;
      if (oppHasCombo && isComboCard(id) && c.threat) s += 2;
      for (const op of oppPicks) {
        if ((getCard(op).counters ?? []).includes(id)) {
          s -= c.threat ? 2.5 : 1.5;
        }
      }
      if (noiseScale > 0) {
        s += (rand() - 0.5) * 2 * noiseScale;
      }
      return { item: id, score: s };
    });
    if (temperature > 0) {
      return sampleSoftmax(scored, temperature, rand, 4);
    }
    scored.sort((a, b) => b.score - a.score || (a.item < b.item ? -1 : a.item > b.item ? 1 : 0));
    return scored[0].item;
  }
  function combinations(items, k) {
    const out = [];
    const cur = [];
    const dfs = (start) => {
      if (cur.length === k) {
        out.push([...cur]);
        return;
      }
      for (let i = start; i <= items.length - (k - cur.length); i++) {
        cur.push(items[i]);
        dfs(i + 1);
        cur.pop();
      }
    };
    dfs(0);
    return out;
  }
  function chooseEfficientCpuPlacementGeneral(state2, side, opts) {
    const fmt = getMatchFormat(state2);
    const picks = state2.picks[side];
    const enemy = aliveUnits(state2, otherSide(side));
    const isWeak = opts.strength === "weak";
    const noiseScale = opts.explorationNoise ?? (isWeak ? 2.4 : 0);
    const temperature = opts.temperature ?? (isWeak ? 1.5 : 0);
    const rand = makeEfficientRng(
      state2,
      37378 + (side === "A" ? 11 : 23) + (opts.rngSalt ?? 0)
    );
    const boardW = fmt.boardW;
    const centerCol = (boardW - 1) / 2;
    const maxColDist = Math.max(1, centerCol);
    const subsets = combinations(picks, fmt.initialPlaced);
    const enemyHasThali = enemy.some((f) => f.cardId === "spicy_thali");
    const evalSingleCol = (cid, col) => {
      const c = getCard(cid);
      let v = (1 - Math.abs(col - centerCol) / maxColDist) * 1.6;
      const distCenter = Math.abs(col - centerCol);
      if (cid === "sasaki" && distCenter <= 1) v += 3.5 - distCenter * 0.8;
      if ((cid === "second_day_pot" || cid === "burnt_onion" || cid === "taakaku") && distCenter <= 1) {
        v += 2.6 - distCenter * 0.5;
      }
      if (cid === "ham" && col > 0 && col < boardW - 1) v += 1.4;
      if (cid === "uyu" || cid === "bad_footsies") {
        const diagTargets = (col >= 2 ? 1 : 0) + (col <= boardW - 3 ? 1 : 0);
        v += diagTargets === 2 ? 2.8 : diagTargets === 1 ? 0.8 : -2.5;
      }
      if (c.move === "none" && distCenter <= 1) v += 1.2;
      for (const foe of enemy) {
        const dx = Math.abs(foe.x - col);
        if (dx === 0) {
          if ((c.counters ?? []).includes(foe.cardId)) v += 5.5;
          if (cid === "wani" || cid === "free_naan" || cid === "corner_freeze") v += 2.4;
          if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) v -= 6.5;
          if (cid === "ham" && (foe.cardId === "wani" || foe.cardId === "sokudo")) v -= 3.5;
        } else if (dx === 2) {
          if (cid === "uyu" || cid === "bad_footsies") v += 2.5;
          if (cid === "ham") v += 1.6;
        } else if (dx === 1 && (c.counters ?? []).includes(foe.cardId)) {
          v += 1.8;
        }
      }
      return v;
    };
    const candidates = [];
    for (const starters of subsets) {
      const starterSet = new Set(starters);
      const reserves = picks.filter((id) => !starterSet.has(id));
      let baseScore = 0;
      let hasFormationStarter = false;
      let hasTurmericStarter = false;
      let hasChougouStarter = false;
      let hasComboStarter = false;
      let hasInitiatorStarter = false;
      for (const sid of starters) {
        const c = getCard(sid);
        baseScore += c.hp * 1.1;
        if (c.threat) baseScore += 3.2;
        if (isFormationCardId(sid)) hasFormationStarter = true;
        if (sid === "turmeric") hasTurmericStarter = true;
        if (isChougouCard(sid)) hasChougouStarter = true;
        if (isComboCard(sid)) hasComboStarter = true;
        if (isComboInitiatorId(sid)) hasInitiatorStarter = true;
        if (enemy.length > 0 && (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
          baseScore += 4.2;
        }
      }
      if (hasTurmericStarter && hasChougouStarter) baseScore += 4;
      if (hasComboStarter && hasInitiatorStarter) baseScore += 3.2;
      for (const rid of reserves) {
        const cRes = getCard(rid);
        if (rid === "doctor" || rid === "coin_stack_spectator") baseScore += 4.2;
        if (rid === "sweet_lassi") baseScore += 1.6;
        if ((rid === "soutou" || rid === "rakkyo") && enemy.length > 0 && !enemy.some((u) => u.hp >= 6 || u.cardId === "turmeric_rice")) {
          baseScore += 2.6;
        }
        if (rid === "dead_button_stick" && enemy.length > 0 && !enemy.some((u) => isComboCard(u.cardId))) {
          baseScore += 2.2;
        }
        if (enemy.length > 0 && (cRes.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
          baseScore -= 2.4;
        }
      }
      const ordered = [...starters].sort((a, b) => {
        const prio = (cid) => {
          const c = getCard(cid);
          let p = c.hp;
          if (enemy.length > 0 && (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
            p += 12;
          }
          if (cid === "sasaki") p += 10;
          if (cid === "turmeric" || cid === "turmeric_rice") p += 8;
          if (isFormationCardId(cid)) p += 5;
          if (c.threat) p += 4;
          return p;
        };
        return prio(b) - prio(a) || (a < b ? -1 : a > b ? 1 : 0);
      });
      const slots = new Array(boardW).fill(null);
      const placed = [];
      let layoutScore = baseScore;
      for (const cid of ordered) {
        let bestCol = -1;
        let bestColScore = -1e9;
        for (let col = 0; col < boardW; col++) {
          if (slots[col] !== null) continue;
          let sc = evalSingleCol(cid, col);
          for (const prev of placed) {
            const isAdj = Math.abs(col - prev.col) === 1;
            if (isAdj) {
              if (isFormationCardId(cid) || isFormationCardId(prev.cid)) {
                sc += 4.8;
              } else if (isComboCard(cid) && isComboInitiatorId(prev.cid) || isComboCard(prev.cid) && isComboInitiatorId(cid)) {
                sc += 2;
              } else if (enemyHasThali && !hasFormationStarter) {
                sc -= 2;
              }
            } else if (Math.abs(col - prev.col) <= 2) {
              sc += 0.4;
            }
          }
          if (sc > bestColScore) {
            bestColScore = sc;
            bestCol = col;
          }
        }
        slots[bestCol] = cid;
        placed.push({ cid, col: bestCol });
        layoutScore += bestColScore;
      }
      if (noiseScale > 0) {
        layoutScore += (rand() - 0.5) * 2 * noiseScale;
      }
      const key = slots.map((s) => s ?? "_").join("|");
      candidates.push({ item: slots, score: layoutScore, key });
    }
    if (temperature > 0) {
      return sampleSoftmax(candidates, temperature, rand, 4);
    }
    candidates.sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    return candidates[0].item;
  }
  function chooseEfficientCpuPlacement(state2, side, opts = { strength: "strong" }) {
    const fmt = getMatchFormat(state2);
    const picks = state2.picks[side];
    if (fmt.boardW !== 3 || fmt.initialPlaced !== 2 || picks.length !== 3) {
      return chooseEfficientCpuPlacementGeneral(state2, side, opts);
    }
    const enemy = aliveUnits(state2, otherSide(side));
    const isWeak = opts.strength === "weak";
    const noiseScale = opts.explorationNoise ?? (isWeak ? 2.4 : 0);
    const temperature = opts.temperature ?? (isWeak ? 1.5 : 0);
    const rand = makeEfficientRng(
      state2,
      37378 + (side === "A" ? 11 : 23) + (opts.rngSalt ?? 0)
    );
    const candidates = [];
    const colPairs = [
      [0, 1],
      [1, 0],
      [1, 2],
      [2, 1],
      [0, 2],
      [2, 0]
    ];
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const reserveId = picks[rIdx];
      const starters = picks.filter((_, idx) => idx !== rIdx);
      const s0 = starters[0];
      const s1 = starters[1];
      const c0 = getCard(s0);
      const c1 = getCard(s1);
      const cRes = getCard(reserveId);
      let pairBase = (c0.hp + c1.hp) * 1.1;
      if (c0.threat) pairBase += 3.2;
      if (c1.threat) pairBase += 3.2;
      if (reserveId === "doctor" || reserveId === "coin_stack_spectator") pairBase += 4.2;
      if (reserveId === "sweet_lassi") pairBase += 1.6;
      if ((reserveId === "soutou" || reserveId === "rakkyo") && enemy.length > 0 && !enemy.some((u) => u.hp >= 6 || u.cardId === "turmeric_rice")) {
        pairBase += 2.6;
      }
      if (reserveId === "dead_button_stick" && enemy.length > 0 && !enemy.some((u) => isComboCard(u.cardId))) {
        pairBase += 2.2;
      }
      const hasChougouPair = isFormationCardId(s0) || isFormationCardId(s1);
      if (s0 === "turmeric" && isChougouCard(s1) || s1 === "turmeric" && isChougouCard(s0)) {
        pairBase += 4;
      }
      if (isComboCard(s0) && isComboInitiatorId(s1) || isComboCard(s1) && isComboInitiatorId(s0)) {
        pairBase += 3.4;
      }
      if (enemy.length > 0 && ((c0.counters ?? []).some((t) => enemy.some((e) => e.cardId === t)) || (c1.counters ?? []).some((t) => enemy.some((e) => e.cardId === t)))) {
        pairBase += 4.5;
      }
      if (enemy.length > 0 && (cRes.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
        pairBase -= 2.5;
      }
      for (const [col0, col1] of colPairs) {
        const slots = [null, null, null];
        slots[col0] = s0;
        slots[col1] = s1;
        let sc = pairBase;
        const isAdj = Math.abs(col0 - col1) === 1;
        if (isAdj && hasChougouPair) sc += 5.5;
        if (isAdj && (isComboCard(s0) && isComboInitiatorId(s1) || isComboCard(s1) && isComboInitiatorId(s0))) {
          sc += 2.4;
        }
        const evalCol = (cid, col) => {
          const c = getCard(cid);
          let v = 0;
          if (col === 1) {
            if (cid === "sasaki") v += 3.5;
            if (cid === "second_day_pot" || cid === "burnt_onion" || cid === "taakaku") v += 2.8;
            if (cid === "ham") v += 1.4;
            if (cid === "uyu" || cid === "bad_footsies") v -= 2.5;
          } else {
            if (cid === "uyu" || cid === "bad_footsies") v += 2.8;
          }
          if (c.move === "none" && col === 1) v += 1.2;
          for (const foe of enemy) {
            const sameCol = foe.x === col;
            if (sameCol) {
              if ((c.counters ?? []).includes(foe.cardId)) v += 5.5;
              if (cid === "wani" || cid === "free_naan" || cid === "corner_freeze") v += 2.4;
              if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) v -= 6.5;
              if (cid === "ham" && (foe.cardId === "wani" || foe.cardId === "sokudo")) v -= 3.5;
              if (foe.cardId === "spicy_thali" && isAdj) v -= 1.2;
            } else if (Math.abs(foe.x - col) === 2) {
              if (cid === "uyu" || cid === "bad_footsies") v += 2.5;
              if (cid === "ham") v += 1.8;
            }
          }
          return v;
        };
        sc += evalCol(s0, col0) + evalCol(s1, col1);
        if (isAdj && !hasChougouPair && enemy.some((f) => f.cardId === "spicy_thali")) {
          sc -= 2.2;
        }
        if (noiseScale > 0) {
          sc += (rand() - 0.5) * 2 * noiseScale;
        }
        const key = `${slots[0] ?? "_"}|${slots[1] ?? "_"}|${slots[2] ?? "_"}`;
        candidates.push({ item: slots, score: sc, key });
      }
    }
    if (temperature > 0) {
      return sampleSoftmax(candidates, temperature, rand, 4);
    }
    candidates.sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    return candidates[0].item;
  }
  function findUnitFast(units, uid) {
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (u.uid === uid && u.hp > 0) return u;
    }
    return void 0;
  }
  function filterLargeBoardActions(state2, side, acts) {
    const fmt = getMatchFormat(state2);
    if (fmt.boardW * fmt.boardH <= 20) return acts;
    const centerRow = getCenterRow(state2);
    const centerCol = (fmt.boardW - 1) / 2;
    const units = state2.units;
    const kept = [];
    const warpBuckets = /* @__PURE__ */ new Map();
    const trapBuckets = /* @__PURE__ */ new Map();
    const scoreCell = (x, y, forTrap, actorUid) => {
      let sc = (fmt.boardH - Math.abs(y - centerRow)) * 1.1 + (fmt.boardW - Math.abs(x - centerCol)) * 0.4;
      if (!forTrap && erosionDamageAt(state2.round, x, y, fmt) > 0) sc -= 8;
      let minFoeDist = 99;
      let hasAdjAlly = false;
      for (let i = 0; i < units.length; i++) {
        const u = units[i];
        if (u.hp <= 0 || u.uid === actorUid) continue;
        const d = Math.abs(u.x - x) + Math.abs(u.y - y);
        if (u.side !== side) {
          if (d < minFoeDist) minFoeDist = d;
          if (forTrap && d === 1) sc += 14;
          if (forTrap && d === 2) sc += 6;
          if (!forTrap && d === 1) sc += 10;
          if (!forTrap && d === 2) sc += 5;
        } else if (d === 1) {
          hasAdjAlly = true;
        }
      }
      if (!forTrap && hasAdjAlly) sc += 2.5;
      if (minFoeDist < 99) sc += Math.max(0, 6 - minFoeDist) * 1.8;
      return sc;
    };
    for (let i = 0; i < acts.length; i++) {
      const act = acts[i];
      if (act.type === "MOVE") {
        const u = findUnitFast(units, act.uid);
        if (u && getCard(u.cardId).move === "warp") {
          let bucket = warpBuckets.get(act.uid);
          if (!bucket) {
            bucket = [];
            warpBuckets.set(act.uid, bucket);
          }
          bucket.push({ act, prio: scoreCell(act.x, act.y, false, act.uid) });
          continue;
        }
      } else if (act.type === "ACTIVE" && act.targetUid === void 0 && act.x !== void 0 && act.y !== void 0) {
        const u = findUnitFast(units, act.uid);
        if (u && (u.cardId === "ori" || u.cardId === "school_corridor")) {
          let bucket = trapBuckets.get(act.uid);
          if (!bucket) {
            bucket = [];
            trapBuckets.set(act.uid, bucket);
          }
          bucket.push({ act, prio: scoreCell(act.x, act.y, true, act.uid) });
          continue;
        }
      }
      kept.push(act);
    }
    for (const bucket of warpBuckets.values()) {
      bucket.sort((a, b) => b.prio - a.prio);
      const limit = Math.min(10, bucket.length);
      for (let i = 0; i < limit; i++) kept.push(bucket[i].act);
    }
    for (const bucket of trapBuckets.values()) {
      bucket.sort((a, b) => b.prio - a.prio);
      const limit = Math.min(8, bucket.length);
      for (let i = 0; i < limit; i++) kept.push(bucket[i].act);
    }
    return kept;
  }
  function quickOppReplyPriority(state2, act, oppAliveCount) {
    const fmt = getMatchFormat(state2);
    const centerRow = getCenterRow(state2);
    const units = state2.units;
    if (act.type === "ACTIVE") {
      let p = 50;
      const t = act.targetUid ? findUnitFast(units, act.targetUid) : void 0;
      if (t && t.side !== state2.turnSide) {
        p += 25;
        if (t.hp <= 2) p += 60;
        else if (t.hp <= 3) p += 25;
        if (t.cardId === "sasaki" && t.y === centerRow) p += 45;
        if (getCard(t.cardId).threat || t.isCurry) p += 20;
        const u = findUnitFast(units, act.uid);
        if (u && isComboTriggered(state2, u, t)) p += 40;
      } else if (act.secondaryTargetUid) {
        const st = findUnitFast(units, act.secondaryTargetUid);
        if (st) p += st.hp <= 1 ? 65 : 22;
      }
      return p;
    }
    if (act.type === "DEPLOY") {
      return oppAliveCount <= 1 ? 110 : 35;
    }
    if (act.type === "MOVE") {
      let p = 15 - Math.abs(act.y - centerRow) * 3;
      const u = findUnitFast(units, act.uid);
      if (u && u.cardId === "sasaki" && act.y === centerRow) p += 80;
      if (erosionDamageAt(state2.round, act.x, act.y, fmt) > 0) p -= 12;
      return p;
    }
    return -100;
  }
  function chooseEfficientCpuAction(state2, side, opts = { strength: "strong" }) {
    const weights = opts.weights ?? DEFAULT_EFFICIENT_WEIGHTS;
    const rawActs = getAllActions(state2, side);
    if (rawActs.length <= 1) return rawActs[0];
    const acts = filterLargeBoardActions(state2, side, rawActs);
    const isWeak = opts.strength === "weak";
    const noiseScale = opts.explorationNoise ?? (isWeak ? 1.45 : 0);
    const temperature = opts.temperature ?? (isWeak ? 1.35 : 0);
    const rand = makeEfficientRng(
      state2,
      37635 + state2.round * 131 + (side === "A" ? 5 : 17) + (opts.rngSalt ?? 0)
    );
    const lightState = state2.log.length > 0 ? { ...state2, log: EMPTY_LOG } : state2;
    const ply1 = [];
    let immediateWinAct = null;
    let immediateWinKey = "";
    for (let i = 0; i < acts.length; i++) {
      const act = acts[i];
      if (act.type === "PASS" && acts.length > 1) continue;
      const next = reduceGame(lightState, act);
      const key = canonicalActionKey(act);
      if (next.winner === side && !isWeak && noiseScale === 0) {
        if (immediateWinAct === null || key < immediateWinKey) {
          immediateWinAct = act;
          immediateWinKey = key;
        }
      }
      const v1 = evaluateBoard(next, side, weights);
      ply1.push({ act, next, v1, key });
    }
    if (immediateWinAct !== null) {
      return immediateWinAct;
    }
    if (isWeak) {
      const noisy = ply1.map((entry) => ({
        item: entry.act,
        score: entry.v1 + (noiseScale > 0 ? (rand() - 0.5) * 2 * noiseScale : 0)
      }));
      return sampleSoftmax(noisy, temperature, rand, 4);
    }
    ply1.sort((a, b) => b.v1 - a.v1 || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    const maxMyCandidates = Math.min(opts.maxMyCandidates ?? 4, ply1.length);
    const maxOppResponses = opts.maxOppResponses ?? 5;
    const opp = otherSide(side);
    const topV1 = ply1[0].v1;
    let alpha = -Infinity;
    let bestAct = ply1[0].act;
    let bestScore = -Infinity;
    let bestV1 = -Infinity;
    let bestKey = ply1[0].key;
    const scoredStrong = [];
    for (let i = 0; i < maxMyCandidates; i++) {
      const cand = ply1[i];
      if (i >= 2 && topV1 - cand.v1 > 10.5 && cand.v1 > -TERMINAL_WIN_SCORE + 500) {
        break;
      }
      const s1 = cand.next;
      let minimaxVal;
      if (s1.winner !== null || s1.turnSide !== opp) {
        minimaxVal = cand.v1;
      } else {
        const oppActs = getAllActions(s1, opp);
        let oppAliveCount = 0;
        for (let uIdx = 0; uIdx < s1.units.length; uIdx++) {
          const u = s1.units[uIdx];
          if (u.hp > 0 && u.side === opp) oppAliveCount++;
        }
        const orderedOpp = [];
        for (let j = 0; j < oppActs.length; j++) {
          const oa = oppActs[j];
          if (oa.type === "PASS" && oppActs.length > 1) continue;
          orderedOpp.push({
            act: oa,
            prio: quickOppReplyPriority(s1, oa, oppAliveCount)
          });
        }
        if (orderedOpp.length === 0) {
          orderedOpp.push({ act: oppActs[0], prio: -100 });
        }
        orderedOpp.sort((a, b) => b.prio - a.prio);
        const s1Light = s1.log.length > 0 ? { ...s1, log: EMPTY_LOG } : s1;
        const checkCount = Math.min(maxOppResponses, orderedOpp.length);
        let worst = Infinity;
        for (let j = 0; j < checkCount; j++) {
          const s2 = reduceGame(s1Light, orderedOpp[j].act);
          const v2 = evaluateBoard(s2, side, weights);
          if (v2 < worst) {
            worst = v2;
            if (noiseScale === 0 && temperature === 0 && worst < alpha) {
              break;
            }
            if (worst <= -TERMINAL_WIN_SCORE + 500) {
              break;
            }
          }
        }
        minimaxVal = worst;
      }
      if (noiseScale > 0 || temperature > 0) {
        const sNoise = noiseScale > 0 ? (rand() - 0.5) * 2 * noiseScale : 0;
        scoredStrong.push({ item: cand.act, score: minimaxVal + sNoise });
      } else {
        const isBetter = minimaxVal > bestScore + 1e-9 || Math.abs(minimaxVal - bestScore) <= 1e-9 && (cand.v1 > bestV1 + 1e-9 || Math.abs(cand.v1 - bestV1) <= 1e-9 && cand.key < bestKey);
        if (isBetter) {
          bestScore = minimaxVal;
          bestV1 = cand.v1;
          bestKey = cand.key;
          bestAct = cand.act;
          if (bestScore > alpha) alpha = bestScore;
        }
      }
    }
    if (noiseScale > 0 || temperature > 0) {
      return sampleSoftmax(scoredStrong, Math.max(0.01, temperature), rand, 4);
    }
    return bestAct;
  }

  // src/engine/humanCpu.ts
  var HUMAN_STRENGTH_PARAMS = {
    weak: {
      missRangeRate: 0.36,
      missBlindspotRate: 0.44,
      missConditionRate: 0.72,
      ignoreErosionRate: 0.5,
      missLethalRate: 0.32,
      threatScope: "adjacent",
      planHoldTurns: 6,
      planSwitchChance: 0.14,
      draftFixationRate: 0.62,
      draftMissCounterRate: 0.75,
      actionNoise: 15,
      reserveDelayRate: 0.48
    },
    strong: {
      missRangeRate: 0.1,
      missBlindspotRate: 0.14,
      missConditionRate: 0.46,
      ignoreErosionRate: 0.16,
      missLethalRate: 0.08,
      threatScope: "range",
      planHoldTurns: 3,
      planSwitchChance: 0.68,
      draftFixationRate: 0.28,
      draftMissCounterRate: 0.3,
      actionNoise: 6.2,
      reserveDelayRate: 0.12
    }
  };
  function getParams(opts) {
    const base = HUMAN_STRENGTH_PARAMS[opts.strength];
    return opts.paramsOverride ? { ...base, ...opts.paramsOverride } : base;
  }
  function makeHumanRng(state2, salt) {
    let seed = state2.rngState ^ state2.turnCount * 2654435761 ^ salt | 0;
    return () => {
      const [val, next] = nextRandom(seed);
      seed = next;
      return val;
    };
  }
  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function resolveBaseStyle(state2, side, opts) {
    if (opts.preferredStyle) return opts.preferredStyle;
    const poolKey = state2.initialPool.join(",");
    const h = hashString(`${poolKey}|${side}|${opts.strength}|${opts.rngSalt ?? 0}`);
    const hasExp02 = state2.initialPool.some((id) => isChougouCard(id));
    const hasExp03 = state2.initialPool.some((id) => isComboCard(id));
    const available = ["melee", "special", "endurance"];
    if (hasExp02) available.push("chougou");
    if (hasExp03) available.push("combo");
    return available[h % available.length];
  }
  function resolveActivePlan(state2, side, opts, params) {
    const baseStyle = resolveBaseStyle(state2, side, opts);
    const myAlive = aliveUnits(state2, side);
    const oppAlive = aliveUnits(state2, otherSide(side));
    const bucket = Math.floor(state2.turnCount / Math.max(1, params.planHoldTurns));
    const bucketHash = hashString(`${state2.initialPool.join(",")}|${side}|${bucket}|${opts.rngSalt ?? 0}`);
    const switchRoll = bucketHash % 1e3 / 1e3;
    const aliveHasChougou = myAlive.some((u) => isFormationCardId(u.cardId) && !u.isCurry);
    const aliveHasCombo = myAlive.some((u) => isComboCard(u.cardId));
    const centerRow = getCenterRow(state2);
    const aliveHasSpecial = myAlive.some(
      (u) => u.cardId === "sasaki" || u.cardId === "ham" || u.cardId === "turmeric_rice" && !u.isCurry
    );
    const enemyHasSasaki = oppAlive.some((f) => f.cardId === "sasaki" && f.y === centerRow);
    const planBroken = baseStyle === "chougou" && !aliveHasChougou || baseStyle === "combo" && !aliveHasCombo || baseStyle === "special" && !aliveHasSpecial;
    if (planBroken && switchRoll < params.planSwitchChance) {
      if (aliveHasChougou) return "chougou";
      if (aliveHasCombo) return "combo";
      if (aliveHasSpecial) return "special";
      return "melee";
    }
    if (opts.strength === "strong" && switchRoll < params.planSwitchChance) {
      if (enemyHasSasaki) return "melee";
      if (aliveHasChougou && baseStyle !== "chougou" && myAlive.length >= 2) {
        const chougouCount = myAlive.filter((u) => isFormationCardId(u.cardId)).length;
        if (chougouCount >= 2) return "chougou";
      }
      if (aliveHasCombo && baseStyle !== "combo" && state2.comboState?.[side]) {
        return "combo";
      }
    }
    return baseStyle;
  }
  function isStyleFavoriteCard(c, style) {
    switch (style) {
      case "melee":
        return c.id === "karaage" || c.id === "neko" || c.id === "maap" || c.id === "dangan" || c.id === "spice_100" || c.id === "garam_masala" || c.id === "jab_spam_man" || c.id === "misunderstood_okizeme" || c.id === "crouching_mp" || c.id === "onomatopoeia_gamer";
      case "special":
        return c.id === "sasaki" || c.id === "ham" || c.id === "turmeric_rice" || c.id === "turmeric" || c.id === "nafuda" || c.id === "one_frame_chance";
      case "chougou":
        return isChougouCard(c.id) || c.id === "turmeric" || c.id === "burnt_onion";
      case "combo":
        return isComboCard(c.id) || c.id === "misunderstood_okizeme" || c.id === "chair_scrape_sound" || c.id === "lever_mash_time" || c.id === "corner_freeze";
      case "endurance":
        return c.id === "ori" || c.id === "school_corridor" || c.id === "doctor" || c.id === "sweet_lassi" || c.id === "coin_stack_spectator" || c.id === "kekkai" || c.id === "ishi" || c.id === "burnt_onion" || c.id === "cabinet_ashtray" || c.id === "big_naan" || c.id === "crow_pigeon_turf" || c.id === "bgm_only_listener";
    }
  }
  function chooseHumanCpuDraftPick(state2, opts = { strength: "strong" }) {
    const params = getParams(opts);
    const mySide = state2.pickTurn;
    const myPicks = state2.picks[mySide];
    const oppPicks = state2.picks[otherSide(mySide)];
    const style = resolveBaseStyle(state2, mySide, opts);
    const rand = makeHumanRng(
      state2,
      41217 + state2.pool.length * 41 + (opts.rngSalt ?? 0)
    );
    const oppHasCombo = oppPicks.some((id) => isComboCard(id));
    const oppHasChougou = oppPicks.some((id) => isChougouCard(id));
    const fixateOnThreat = rand() < params.draftFixationRate;
    const noticesCounters = rand() >= params.draftMissCounterRate;
    let bestId = state2.pool[0];
    let bestScore = -1e9;
    for (const id of state2.pool) {
      const c = getCard(id);
      let s = c.hp * 1.6 + rand() * (opts.strength === "weak" ? 10 : 4.5);
      if (c.threat) {
        s += fixateOnThreat ? 18 : 10;
      }
      if (isStyleFavoriteCard(c, style)) {
        s += opts.strength === "weak" ? 9.5 : 6;
      }
      if (rand() >= params.missConditionRate * 0.7) {
        if (id === "turmeric" && myPicks.some((p) => isChougouCard(p))) s += 4.5;
        if (isComboCard(id) && myPicks.some((p) => isComboInitiatorId(p))) s += 3.5;
        if (isComboInitiatorId(id) && myPicks.some((p) => isComboCard(p))) s += 3.5;
      }
      if (noticesCounters) {
        if ((c.counters ?? []).some((t) => oppPicks.includes(t))) {
          s += opts.strength === "strong" ? 7.5 : 4;
        }
        if (oppHasCombo && (id === "bgm_only_listener" || id === "crow_pigeon_turf" || id === "dead_button_stick" || id === "crouching_mp")) {
          s += opts.strength === "strong" ? 5 : 2.5;
        }
        if (oppHasChougou && (id === "hard_rice" || id === "fukujinzuke" || id === "rakkyo")) {
          s += opts.strength === "strong" ? 4.5 : 2;
        }
      }
      if (s > bestScore) {
        bestScore = s;
        bestId = id;
      }
    }
    return bestId;
  }
  function chooseHumanCpuPlacement(state2, side, opts = { strength: "strong" }) {
    const fmt = getMatchFormat(state2);
    const params = getParams(opts);
    const picks = [...state2.picks[side]];
    const enemy = aliveUnits(state2, otherSide(side));
    const style = resolveBaseStyle(state2, side, opts);
    const rand = makeHumanRng(
      state2,
      41474 + (side === "A" ? 7 : 19) + (opts.rngSalt ?? 0)
    );
    const scoredPicks = picks.map((cid) => {
      const c = getCard(cid);
      let sc = c.hp * 1.2 + rand() * (opts.strength === "weak" ? 6.5 : 2.8);
      if (c.threat) sc += 4.5;
      if (isStyleFavoriteCard(c, style)) sc += 3;
      if (cid === "doctor" || cid === "coin_stack_spectator") {
        sc -= opts.strength === "strong" ? 5 : 1.5;
      }
      if (opts.strength === "strong" && enemy.length > 0 && (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
        sc += 5.5;
      }
      return { cid, sc };
    });
    scoredPicks.sort((a, b) => b.sc - a.sc);
    const starters = scoredPicks.slice(0, fmt.initialPlaced).map((x) => x.cid);
    const slots = new Array(fmt.boardW).fill(null);
    const centerCol = Math.floor(fmt.boardW / 2);
    const wantsAdj = (style === "chougou" || starters.some((cid) => isFormationCardId(cid))) && rand() >= params.missConditionRate;
    const used = /* @__PURE__ */ new Set();
    const placedCols = [];
    for (const cid of starters) {
      const c = getCard(cid);
      let bestCol = -1;
      let bestScore = -1e9;
      for (let col = 0; col < fmt.boardW; col++) {
        if (used.has(col)) continue;
        let sc = rand() * (opts.strength === "weak" ? 6 : 2.2);
        if (fmt.boardW > 3) {
          sc += Math.max(0, 2 - Math.abs(col - centerCol)) * 0.9;
        }
        if (col === centerCol && (cid === "sasaki" || cid === "second_day_pot")) sc += 3;
        if (rand() >= params.missBlindspotRate) {
          if (cid === "uyu" || cid === "bad_footsies") {
            if (fmt.boardW === 3) {
              if (col !== 1) sc += 3;
            } else if (col >= 2 && col <= fmt.boardW - 3) {
              sc += 3;
            }
          }
        }
        if (wantsAdj && placedCols.some((pc) => Math.abs(col - pc) === 1)) {
          sc += 6.5;
        }
        if (enemy.length > 0 && rand() >= params.draftMissCounterRate * 0.6) {
          const foe = enemy.find((e) => e.x === col);
          if (foe) {
            if ((c.counters ?? []).includes(foe.cardId)) sc += 7;
            if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) sc -= 6.5;
          }
        }
        if (sc > bestScore) {
          bestScore = sc;
          bestCol = col;
        }
      }
      placedCols.push(bestCol);
      used.add(bestCol);
      slots[bestCol] = cid;
    }
    return slots;
  }
  function isPositionThreatenedLocally(state2, u, destX, destY, foes, scope) {
    const probe = { ...u, x: destX, y: destY };
    for (let i = 0; i < foes.length; i++) {
      const f = foes[i];
      if (f.sealed > 0) continue;
      if (scope === "adjacent") {
        if (manhattan(f, probe) === 1) return true;
      } else {
        if (estimateFastActiveDamage(f, probe, false, false) > 0) return true;
      }
    }
    return false;
  }
  function chooseHumanCpuAction(state2, side, opts = { strength: "strong" }) {
    const params = getParams(opts);
    const acts = getAllActions(state2, side);
    if (acts.length <= 1) return acts[0];
    const nonPass = acts.filter((a) => a.type !== "PASS");
    if (nonPass.length === 0) return acts[0];
    const rand = makeHumanRng(
      state2,
      41731 + state2.round * 107 + (side === "A" ? 3 : 13) + (opts.rngSalt ?? 0)
    );
    const fmt = getMatchFormat(state2);
    const centerRow = getCenterRow(state2);
    const centerCol = (fmt.boardW - 1) / 2;
    const soonErosionStart = firstErosionRound(fmt) - 2;
    const plan = resolveActivePlan(state2, side, opts, params);
    const myAlive = aliveUnits(state2, side);
    const opp = otherSide(side);
    const foes = aliveUnits(state2, opp);
    const noticesCondition = rand() >= params.missConditionRate;
    const noticesErosion = rand() >= params.ignoreErosionRate;
    const noticesBlindspot = rand() >= params.missBlindspotRate;
    const noticesRange = rand() >= params.missRangeRate;
    const noticesLethal = rand() >= params.missLethalRate;
    const oppLink = state2.comboState?.[opp] ?? null;
    const oppFollowUps = noticesCondition ? getComboFollowUpUnits(state2, opp) : [];
    let bestAct = nonPass[0];
    let bestScore = -1e9;
    for (let i = 0; i < nonPass.length; i++) {
      const act = nonPass[i];
      let s = (rand() - 0.5) * 2 * params.actionNoise;
      if (act.type === "ACTIVE") {
        const u = state2.units.find((x) => x.uid === act.uid);
        const t = act.targetUid ? state2.units.find((x) => x.uid === act.targetUid) : void 0;
        const chougouNow = isChougouActive(state2, u);
        const comboNow = Boolean(t && t.side !== side && isComboTriggered(state2, u, t));
        if (t && t.side !== side) {
          const perceivedDmg = estimateFastActiveDamage(
            u,
            t,
            noticesCondition && chougouNow,
            noticesCondition && comboNow
          );
          s += 13 + perceivedDmg * 2.5;
          if (perceivedDmg >= t.hp) {
            if (noticesLethal) {
              s += 32;
            } else {
              s -= 10;
            }
          }
          if (getCard(t.cardId).threat || t.isCurry) s += 11;
          if (t.cardId === "sasaki" && t.y === centerRow) {
            s += opts.strength === "strong" ? 36 : 18;
          }
          if (comboNow) {
            if (noticesCondition) {
              s += plan === "combo" ? 16 : 9;
              if (noticesBlindspot && t.cardId === "crouching_mp" && !isPassiveDisabled(t)) {
                s -= u.hp <= 2 ? 20 : 8;
              }
            } else {
              s -= 14;
            }
          }
          if (isChougouCard(u.cardId) && !u.isCurry) {
            if (chougouNow) {
              if (noticesCondition) {
                s += plan === "chougou" ? 13 : 7;
                if (u.cardId === "spicy_thali") {
                  const rowHits = foes.filter((f) => f.y === t.y).length;
                  s += Math.max(0, rowHits - 1) * 10;
                }
              } else {
                s -= 10;
              }
            } else if (u.cardId === "turmeric_rice" && t.hp > 1 && noticesCondition) {
              s -= 4;
            }
          }
          if (noticesCondition && !comboNow && !isComboBlockedForSide(state2, side) && myAlive.some((a) => a.uid !== u.uid && isComboCard(a.cardId) && a.sealed === 0)) {
            s += plan === "combo" ? 6 : 2;
          }
          if (u.cardId === "bgm_only_listener" && oppLink && noticesCondition) {
            const hasOwnMark = oppLink.targetUids.some((uid) => myAlive.some((a) => a.uid === uid));
            if (hasOwnMark) s += opts.strength === "strong" ? 26 : 12;
          }
          if (plan === "melee" && manhattan(u, t) === 1) s += 5;
          if (plan === "special" && (u.cardId === "ham" || u.cardId === "sasaki" || u.isCurry)) {
            s += 6;
          }
          if (u.cardId === "rakkyo" && (t.isCurry || t.hp >= 6)) s += 12;
          if (u.cardId === "soutou" && t.hp >= 6) s += 12;
          if (u.cardId === "dead_button_stick" && isComboCard(t.cardId) && noticesCondition) s += 9;
        } else {
          s += 8;
          if (u.cardId === "ham" && !u.charged) {
            s += plan === "special" ? 16 : 9;
          }
          if (u.cardId === "turmeric_rice" && !u.isCurry && chougouNow) {
            if (noticesCondition) {
              s += plan === "chougou" || plan === "special" ? 28 : 20;
              if (hasAdjacentTurmericAt(state2, u, u.x, u.y)) s += 7;
            } else {
              s -= 12;
            }
          }
          if ((u.cardId === "doctor" || u.cardId === "sweet_lassi" || u.cardId === "coin_stack_spectator") && t && t.side === side) {
            const missing = t.maxhp - t.hp;
            s += missing * (plan === "endurance" ? 9 : 6) - (missing === 0 ? 10 : 0);
          }
          if (u.cardId === "ori" || u.cardId === "school_corridor") {
            s += plan === "endurance" ? 12 : 5;
          }
          if (u.cardId === "lever_mash_time") {
            if (act.secondaryTargetUid) {
              const st = foes.find((f) => f.uid === act.secondaryTargetUid);
              s += st && st.hp <= 1 && noticesLethal ? 24 : 9;
            } else {
              s -= 6;
            }
          }
        }
        if ((u.cardId === "neko" || u.cardId === "empty_retort" || u.cardId === "misunderstood_okizeme") && act.x !== void 0 && act.y !== void 0 && noticesBlindspot && state2.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) {
          s -= 26;
        }
      } else if (act.type === "MOVE") {
        const u = state2.units.find((x) => x.uid === act.uid);
        const distCenterBefore = Math.abs(u.y - centerRow);
        const distCenterAfter = Math.abs(act.y - centerRow);
        s += (distCenterBefore - distCenterAfter) * 3.5;
        if (fmt.boardW > 3) {
          s += (Math.abs(u.x - centerCol) - Math.abs(act.x - centerCol)) * 1.4;
          if (foes.length > 0 && plan !== "melee") {
            let minB = 99;
            let minA = 99;
            for (const f of foes) {
              const db = manhattan(u, f);
              const da = manhattan({ x: act.x, y: act.y }, f);
              if (db < minB) minB = db;
              if (da < minA) minA = da;
            }
            if (minB > 2 && minA < minB) s += 2.6;
          }
        }
        if (u.cardId === "sasaki" && act.y === centerRow) {
          s += plan === "special" ? 28 : 20;
        }
        if (noticesErosion) {
          const eNow = erosionDamageAt(state2.round, act.x, act.y, fmt);
          const eCur = erosionDamageAt(state2.round, u.x, u.y, fmt);
          if (eNow > 0) s -= 14 * eNow;
          if (eCur > 0 && eNow === 0) s += 12;
          if (state2.round >= soonErosionStart && opts.strength === "strong") {
            const eSoon = erosionDamageAt(state2.round + 2, act.x, act.y, fmt);
            if (eSoon > 0) s -= 4;
          }
        }
        if (noticesBlindspot) {
          if (state2.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) {
            s -= 28;
          }
          if (u.cardId === "ham") {
            const hasGoodDist = foes.some((f) => {
              const d = manhattan({ x: act.x, y: act.y }, f);
              return d >= 3 && d <= 4;
            });
            if (hasGoodDist) s += 7;
            if (u.charged) s -= 12;
          }
        }
        if (noticesRange) {
          const curDanger = isPositionThreatenedLocally(state2, u, u.x, u.y, foes, params.threatScope);
          const destDanger = isPositionThreatenedLocally(
            state2,
            u,
            act.x,
            act.y,
            foes,
            params.threatScope
          );
          if (curDanger && !destDanger && (u.hp <= 2 || plan === "endurance")) {
            s += opts.strength === "strong" ? 14 : 6;
          } else if (!curDanger && destDanger && (u.hp <= 2 || plan === "endurance")) {
            s -= opts.strength === "strong" ? 12 : 4;
          }
          if (noticesCondition && oppLink && oppLink.targetUids.includes(u.uid) && oppFollowUps.length > 0 && opts.strength === "strong") {
            const curHit = oppFollowUps.some((f) => estimateFastActiveDamage(f, u, false, true) > 0);
            const probe = { ...u, x: act.x, y: act.y };
            const destHit = oppFollowUps.some(
              (f) => estimateFastActiveDamage(f, probe, false, true) > 0
            );
            if (curHit && !destHit) s += 16;
          }
        }
        if (noticesCondition) {
          const destAdjAllies = myAlive.filter(
            (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1
          );
          const destBlocked = isChougouBlockedAt(state2, side, act.x, act.y);
          if (destAdjAllies.length > 0 && !destBlocked && (isFormationCardId(u.cardId) && !u.isCurry || destAdjAllies.some((a) => isFormationCardId(a.cardId) && !a.isCurry))) {
            s += plan === "chougou" ? 12 : 6;
          }
        }
        if (plan === "melee" && foes.length > 0) {
          let minBefore = 99;
          let minAfter = 99;
          for (const f of foes) {
            const db = manhattan(u, f);
            const da = manhattan({ x: act.x, y: act.y }, f);
            if (db < minBefore) minBefore = db;
            if (da < minAfter) minAfter = da;
          }
          if (minAfter < minBefore) s += 6;
        }
        if (noticesCondition && isComboCard(u.cardId) && state2.comboState?.[side] && state2.comboState[side].initiatorUid !== u.uid && !isComboBlockedForSide(state2, side)) {
          const mf = foes.find((f) => state2.comboState[side].targetUids.includes(f.uid));
          if (mf && manhattan({ x: act.x, y: act.y }, mf) < manhattan(u, mf)) {
            s += plan === "combo" ? 11 : 6;
          }
        }
      } else if (act.type === "DEPLOY") {
        const c = getCard(act.cardId);
        if (myAlive.length <= 1) {
          const solo = myAlive[0];
          if (rand() < params.reserveDelayRate * 0.45 && solo && solo.hp >= 3) {
            s += 8;
          } else {
            s += 38 + (solo && solo.hp <= 2 ? 22 : 8);
          }
        } else {
          if (state2.round <= 1) s -= 3;
          else if (state2.round <= 3) s += rand() < params.reserveDelayRate ? -2 : 5;
          else s += 11;
          if (myAlive.some((u) => u.hp <= 2)) s += 11;
          if (isStyleFavoriteCard(c, plan)) s += 4;
        }
        if (noticesErosion && erosionDamageAt(state2.round, act.x, act.y, fmt) > 0) {
          s -= 12;
        }
        if (noticesBlindspot && state2.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) {
          s -= 32;
        }
        if (noticesCondition && isFormationCardId(act.cardId)) {
          if (myAlive.some((a) => manhattan({ x: act.x, y: act.y }, a) === 1)) {
            s += plan === "chougou" ? 10 : 5;
          }
        }
      }
      if (s > bestScore) {
        bestScore = s;
        bestAct = act;
      }
    }
    return bestAct;
  }

  // src/engine/simCpu.ts
  var SIM_CPU_LABELS = {
    normal: "\u73FE\u884C\u901A\u5E38CPU",
    efficient_strong: "\u52B9\u7387\u578B(\u5F37)",
    efficient_weak: "\u52B9\u7387\u578B(\u5F31)",
    human_strong: "\u4EBA\u9593\u578B(\u5F37)",
    human_weak: "\u4EBA\u9593\u578B(\u5F31)"
  };
  function chooseSimDraftPick(state2, agent) {
    switch (agent.id) {
      case "normal":
        return chooseCpuDraftPick(state2);
      case "efficient_strong":
        return chooseEfficientCpuDraftPick(state2, {
          strength: "strong",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "efficient_weak":
        return chooseEfficientCpuDraftPick(state2, {
          strength: "weak",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "human_strong":
        return chooseHumanCpuDraftPick(state2, {
          strength: "strong",
          ...agent.humanOpts
        });
      case "human_weak":
        return chooseHumanCpuDraftPick(state2, {
          strength: "weak",
          ...agent.humanOpts
        });
    }
  }
  function chooseNormalCpuPlacementGeneral(state2, side) {
    const fmt = getMatchFormat(state2);
    let seed = state2.rngState ^ state2.turnCount * 2654435761 ^ 8738 + (side === "A" ? 1 : 2) | 0;
    const rand = () => {
      const [v, next] = nextRandom(seed);
      seed = next;
      return v;
    };
    const picks = [...state2.picks[side]];
    const enemy = aliveUnits(state2, otherSide(side));
    const slots = new Array(fmt.boardW).fill(null);
    const starterScored = picks.map((cid) => {
      const c = getCard(cid);
      let sc = c.hp * 1.1 + rand() * 3.5;
      if (c.threat) sc += 3.5;
      if (cid === "doctor" || cid === "coin_stack_spectator") sc -= 5;
      if (cid === "sweet_lassi") sc -= 2;
      if (cid === "turmeric" && picks.some((p) => p !== cid && isChougouCard(p))) sc += 3;
      if (enemy.length > 0 && (c.counters || []).some((t) => enemy.some((u) => u.cardId === t))) {
        sc += 7;
      }
      return { cid, sc };
    });
    starterScored.sort((a, b) => b.sc - a.sc);
    const starters = starterScored.slice(0, Math.min(fmt.initialPlaced, fmt.boardW)).map((s) => s.cid);
    const wantsAdj = starters.some((cid) => isChougouCard(cid) || cid === "turmeric" || isComboCard(cid));
    const centerCol = (fmt.boardW - 1) / 2;
    const used = /* @__PURE__ */ new Set();
    let lastCol = -1;
    for (const cid of starters) {
      const c = getCard(cid);
      let bestCol = -1;
      let bestScore = -1e9;
      for (let x = 0; x < fmt.boardW; x++) {
        if (used.has(x)) continue;
        const foe = enemy.find((u) => u.x === x);
        let sc = rand() * 2 - Math.abs(x - centerCol) * 0.6;
        if (foe && (c.counters || []).includes(foe.cardId)) sc += 10;
        if (foe && c.threat && (getCard(foe.cardId).counters || []).includes(cid)) sc -= 10;
        if (wantsAdj && lastCol >= 0 && Math.abs(x - lastCol) === 1) sc += 6;
        if (sc > bestScore) {
          bestScore = sc;
          bestCol = x;
        }
      }
      if (bestCol < 0) {
        for (let x = 0; x < fmt.boardW; x++) {
          if (!used.has(x)) {
            bestCol = x;
            break;
          }
        }
      }
      if (bestCol >= 0) {
        used.add(bestCol);
        slots[bestCol] = cid;
        lastCol = bestCol;
      }
    }
    return slots;
  }
  function chooseSimPlacement(state2, side, agent) {
    switch (agent.id) {
      case "normal": {
        const fmt = getMatchFormat(state2);
        if (fmt.boardW !== 3 || fmt.initialPlaced !== 2 || state2.picks[side].length !== 3) {
          return chooseNormalCpuPlacementGeneral(state2, side);
        }
        return chooseCpuPlacement(state2, side, "normal");
      }
      case "efficient_strong":
        return chooseEfficientCpuPlacement(state2, side, {
          strength: "strong",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "efficient_weak":
        return chooseEfficientCpuPlacement(state2, side, {
          strength: "weak",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "human_strong":
        return chooseHumanCpuPlacement(state2, side, {
          strength: "strong",
          ...agent.humanOpts
        });
      case "human_weak":
        return chooseHumanCpuPlacement(state2, side, {
          strength: "weak",
          ...agent.humanOpts
        });
    }
  }
  function chooseSimAction(state2, side, agent) {
    switch (agent.id) {
      case "normal":
        return chooseCpuAction(state2, side, "normal");
      case "efficient_strong":
        return chooseEfficientCpuAction(state2, side, {
          strength: "strong",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "efficient_weak":
        return chooseEfficientCpuAction(state2, side, {
          strength: "weak",
          weights: agent.weights,
          ...agent.efficientOpts
        });
      case "human_strong":
        return chooseHumanCpuAction(state2, side, {
          strength: "strong",
          ...agent.humanOpts
        });
      case "human_weak":
        return chooseHumanCpuAction(state2, side, {
          strength: "weak",
          ...agent.humanOpts
        });
    }
  }

  // src/sim/cardVersions.ts
  var KNOWN_EXPANSION_VERSIONS = {
    exp01: [
      {
        expansionId: "exp01",
        versionId: "v0.9",
        label: "v0.9\uFF08\u73FE\u884C\u30FB\u6B63\u672C\uFF09",
        shortLabel: "v0.9",
        isCurrent: true,
        summary: "\u7B2C1\u5F3E\u6B63\u672C\uFF0818\u679A\u30FB\u5BFE\u7B563\u679A\u5E95\u4E0A\u3052\u53CD\u6620\u6E08\uFF09",
        cardPatches: {}
      }
    ],
    exp02: [
      {
        expansionId: "exp02",
        versionId: "v0.3.2",
        label: "v0.3.2\uFF08\u73FE\u884C\u30FB\u5B89\u5168\u5F01\u9069\u7528\uFF09",
        shortLabel: "v0.3.2",
        isCurrent: true,
        summary: "\u73FE\u884C\u672C\u756A\uFF1A\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FCHP4\u30FB\u6A2A\u5217\u4E00\u5F8B2\u30C0\u30E1\uFF0F\u5C04\u7A0B2\u30EA\u30EF\u30FC\u30AF\u9069\u7528\u6E08",
        cardPatches: {}
      },
      {
        expansionId: "exp02",
        versionId: "v0.3.1",
        label: "v0.3.1\uFF08\u6700\u7D42\u8ABF\u6574\u30FB\u5B89\u5168\u5F01\u524D\uFF09",
        shortLabel: "v0.3.1",
        isCurrent: false,
        summary: "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC HP5\uFF08\u6A2A\u5217\u4E00\u5F8B2\u30C0\u30E1\uFF09",
        cardPatches: {
          spicy_thali: { hp: 5 }
        }
      },
      {
        expansionId: "exp02",
        versionId: "v0.3",
        label: "v0.3\uFF08\u96A3\u63A5\u4F9D\u5B58\u89E3\u6D88\u30EA\u30EF\u30FC\u30AF\uFF09",
        shortLabel: "v0.3",
        isCurrent: false,
        summary: "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC HP5\u30FB\u8ABF\u5408\u6A2A\u5217\u713C\u304D \u4E3B\u5BFE\u8C613\u30C0\u30E1\uFF0F\u4ED62\u30C0\u30E1",
        cardPatches: {
          spicy_thali: {
            hp: 5,
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u5BFE\u8C61\u306E\u3044\u308B\u6A2A1\u5217\uFF08\u6700\u59273\u30DE\u30B9\uFF09\u306E\u6575\u5168\u54E1\u306B2\u30C0\u30E1\u30FC\u30B8\uFF08\u4E3B\u5BFE\u8C61\u306F3\u30C0\u30E1\u30FC\u30B8\uFF09"
          }
        }
      },
      {
        expansionId: "exp02",
        versionId: "v0.2",
        label: "v0.2\uFF08v0.2\u8ABF\u6574\u78BA\u5B9A\u6848\uFF09",
        shortLabel: "v0.2",
        isCurrent: false,
        summary: "\u6575\u96A3\u63A5\u30FB\u524D1\u30DE\u30B9\u4E3B\u4F53\uFF08\u30BF\u30FC\u30EA\u30FCHP5\u524D\u6A2A3\u30DE\u30B93\u30C0\u30E1\uFF0F\u30E9\u30C3\u30B7\u30FC2\u301C3\u56DE\u5FA9\uFF0F\u7126\u3052\u7389\u306D\u304E\u88AB\u30C0\u30E1-1\uFF0F\u30AB\u30EC\u30FC\u96A3\u63A53\u30C0\u30E1\uFF0F\u3089\u3063\u304D\u3087\u3046\u30FB\u76BF\u30FB\u8F9B\u3055100\u96A3\u63A5\uFF0F\u30CA\u30F3\u30FB\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u524D1\u30DE\u30B9\uFF09",
        cardPatches: {
          turmeric_rice: {
            text: "\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u5473\u65B9\u96A3\u63A5\u3060\u3051\u3067\u300E\u30AB\u30EC\u30FC\u300F\uFF08\u73FE\u5728HP+2\u30FB\u6700\u59276\uFF0F\u96A3\u63A53\u30C0\u30E1\uFF09\u306B\u5909\u8EAB\u53EF\uFF08\u6575\u96A3\u63A5\u6642\u306F1\u30C0\u30E1\u3082\u4E0E\u3048\u308B\uFF09\u3002\u96A3\u63A5\u76F8\u624B\u304C\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300F\u306A\u3089HP6\u5168\u56DE\u5FA9"
          },
          spicy_thali: {
            hp: 5,
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u524D1\u30DE\u30B9\u3068\u305D\u306E\u5DE6\u53F3\u306E\u6575\u306B\u30823\u30C0\u30E1\u30FC\u30B8\uFF08\u524D\u6A2A3\u30DE\u30B9\uFF09"
          },
          fukujinzuke: {
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\uFF08\u96A3\u63A5\u307E\u305F\u306F\u8ABF\u5408\u6301\u3061\u306A\u3089+1\u30C0\u30E1\u30FC\u30B8\u30FB\u8A082\uFF09"
          },
          rakkyo: {
            text: "\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u300E\u30AB\u30EC\u30FC\u300F\u307E\u305F\u306FHP6\u4EE5\u4E0A\u306A\u30894\u30C0\u30E1\u30FC\u30B8"
          },
          empty_retort: {
            text: "\u7A81\u9032\uFF081\u30DE\u30B9\u79FB\u52D5\uFF0B\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\uFF09\u3002\u8ABF\u5408\uFF1A\u79FB\u52D5\u5148\u3067\u5473\u65B9\u96A3\u63A5\u3057\u3066\u3044\u308C\u3070+2\u30C0\u30E1\u30FC\u30B8\uFF08\u8A083\uFF09"
          },
          wrong_ratio: {
            text: "\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3092\u8FFD\u52A0"
          },
          big_naan: {
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A\u81EA\u5206\u306EHP\u30921\u56DE\u5FA9"
          },
          garam_masala: {
            text: "\u524D1\u30DE\u30B9\u306B3\u30C0\u30E1\u30FC\u30B8\u3002\u8ABF\u5408\uFF1A4\u30C0\u30E1\u30FC\u30B8"
          },
          sweet_lassi: {
            text: "\u5473\u65B91\u4F53\u306EHP\u30922\u56DE\u5FA9\u3002\u8ABF\u5408\uFF1A\u56DE\u5FA9\u91CF+1\uFF08\u8A083\uFF09",
            keywords: ["\u56DE\u5FA9", "\u8ABF\u5408"]
          },
          burnt_onion: {
            text: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u96A3\u63A5\u3059\u308B\u5473\u65B9\u306E\u88AB\u30C0\u30E1\u30FC\u30B8-1\uFF08\u4FB5\u98DF\u9664\u304F\uFF09",
            keywords: ["\u88AB\u30C0\u30E1\u8EFD\u6E1B"]
          },
          spice_100: {
            text: "\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u81EA\u5206\u306E\u6B8B\u308AHP\u304C2\u4EE5\u4E0B\u306A\u30893\u30C0\u30E1\u30FC\u30B8"
          }
        }
      }
    ],
    exp03: [
      {
        expansionId: "exp03",
        versionId: "v0.3.2",
        label: "v0.3.2\uFF08\u73FE\u884C\u30FB\u5B89\u5168\u5F01\u9069\u7528\uFF09",
        shortLabel: "v0.3.2",
        isCurrent: true,
        summary: "\u73FE\u884C\u672C\u756A\uFF1A\u6295\u3052\u629C\u3051\u53F3\u624BHP4\u30FB\u30A2\u30B1\u30B3\u30F3HP3(\u7279\u52B93)\u30FB\u30AB\u30E9\u30B9HP4\u30FB\u30DE\u30FC\u30AF\u6D88\u8CBB\u578B\u9023\u7E4B",
        cardPatches: {}
      },
      {
        expansionId: "exp03",
        versionId: "v0.3.1",
        label: "v0.3.1\uFF08\u6700\u7D42\u8ABF\u6574\u30FB\u5B89\u5168\u5F01\u524D\uFF09",
        shortLabel: "v0.3.1",
        isCurrent: false,
        summary: "\u6295\u3052\u629C\u3051\u53F3\u624B HP5\uFF0F\u30A2\u30B1\u30B3\u30F3 HP4\uFF08\u7279\u52B93\u30C0\u30E1\uFF09\uFF0F\u30AB\u30E9\u30B9\u3068\u30CF\u30C8 HP4",
        cardPatches: {
          failed_throw_tech: { hp: 5 },
          dead_button_stick: { hp: 4 }
        }
      },
      {
        expansionId: "exp03",
        versionId: "v0.3",
        label: "v0.3\uFF08\u96A3\u63A5\u4F9D\u5B58\u89E3\u6D88\u30FB\u30DE\u30FC\u30AF\u578B\u9023\u7E4B\uFF09",
        shortLabel: "v0.3",
        isCurrent: false,
        summary: "\u30AB\u30E9\u30B9\u3068\u30CF\u30C8 HP5\uFF0F\u6295\u3052\u629C\u3051\u53F3\u624B HP5\uFF08\u79FB\u52D5\u4E0D\u53EFor\u30DE\u30FC\u30AF\u4ED8\u304D3\u30C0\u30E1\uFF09\uFF0F\u30A2\u30B1\u30B3\u30F3 HP4\uFF08\u9023\u7E4B\u6301\u30614\u30C0\u30E1\uFF09",
        cardPatches: {
          crow_pigeon_turf: { hp: 5 },
          dead_button_stick: {
            hp: 4,
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u300E\u9023\u7E4B\u300F\u6301\u3061\u306A\u30894\u30C0\u30E1\u30FC\u30B8"
          },
          failed_throw_tech: {
            hp: 5,
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u79FB\u52D5\u4E0D\u53EF\u307E\u305F\u306F\u30DE\u30FC\u30AF\u4ED8\u304D\u306A\u30893\u30C0\u30E1\u30FC\u30B8"
          }
        }
      },
      {
        expansionId: "exp03",
        versionId: "v0.1",
        label: "v0.1\uFF08\u521D\u7248\u30FB\u76F4\u524D\u624B\u756A\u63EE\u767A\u578B\u9023\u7E4B\uFF09",
        shortLabel: "v0.1",
        isCurrent: false,
        summary: "\u76F4\u524D\u306E\u81EA\u624B\u756A\u63EE\u767A\u578B\u300E\u9023\u7E4B\u300F\uFF0F\u30AB\u30E9\u30B9HP5\u88AB\u5F3E\u6642\u6B21\u30BF\u30FC\u30F3\u9023\u7E4B\u5C01\u3058\uFF0FBGM1\u30C0\u30E1\u5C65\u6B74\u30EA\u30BB\u30C3\u30C8\uFF0F\u64EC\u97F3\u30FB\u30A2\u30B1\u30B3\u30F3(HP4\u30FB\u7279\u52B94)\u30FB1\u30D5\u30EC(\u9023\u7E4B3)\u30FB\u30AC\u30FC\u30C9\u4E0D\u80FD(1\u30C0\u30E1)\u30FB\u53F3\u624B(HP5)\u524D1\u30DE\u30B9\uFF0F\u6307(\u9023\u7E4B2)\u30FB\u3057\u3083\u304C\u307F\u4E2DP\u96A3\u63A5\uFF0F\u65E9\u53E3\u9023\u7E4B1\u56DE\u5FA9",
        cardPatches: {
          onomatopoeia_gamer: {
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A0\u30672\u30C0\u30E1\u30FC\u30B8\uFF08\u8A084\uFF09"
          },
          forgotten_combo_finger: {
            text: "\u96A3\u63A51\u30C0\u30E1\u30FC\u30B8\uFF0B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A01\u30C0\u30E1\u30FC\u30B8\uFF08\u8A082\uFF09\uFF0B\u6B21\u306E\u624B\u756A\u79FB\u52D5\u4E0D\u53EF"
          },
          yukkuri_fast: {
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A01\u30C0\u30E1\u30FC\u30B8\uFF08\u8A083\uFF09\uFF0B\u81EA\u5206\u306EHP1\u56DE\u5FA9"
          },
          crow_pigeon_turf: {
            hp: 5,
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u81EA\u5206\u304C\u30C0\u30E1\u30FC\u30B8\u3092\u53D7\u3051\u305F\u76F4\u5F8C\u306E\u76F8\u624B\u624B\u756A\u3001\u6575\u306E\u300E\u9023\u7E4B\u300F\u306F\u767A\u52D5\u3057\u306A\u3044",
            keywords: ["\u9023\u7E4B\u5C01\u3058"]
          },
          bgm_only_listener: {
            text: "2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\u3002\u76F4\u524D\u306E\u76F8\u624B\u624B\u756A\u306E\u653B\u6483\u5C65\u6B74\u3092\u30EA\u30BB\u30C3\u30C8\u3059\u308B\uFF08\u9023\u7E4B\u4E0D\u767A\uFF09",
            keywords: ["\u5C65\u6B74\u30EA\u30BB\u30C3\u30C8"]
          },
          dead_button_stick: {
            hp: 4,
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u300E\u9023\u7E4B\u300F\u6301\u3061\u306A\u30894\u30C0\u30E1\u30FC\u30B8"
          },
          crouching_mp: {
            text: "\u96A3\u63A52\u30C0\u30E1\u30FC\u30B8\u3002\u30D1\u30C3\u30B7\u30D6\uFF1A\u81EA\u5206\u304C\u300E\u9023\u7E4B\u300F\u306E\u5BFE\u8C61\u306B\u306A\u3063\u305F\u3068\u304D\u3001\u653B\u6483\u8005\u306B2\u30C0\u30E1\u30FC\u30B8\u8FD4\u3059"
          },
          one_frame_chance: {
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u9023\u7E4B\uFF1A\u8FFD\u52A0\u30671\u30C0\u30E1\u30FC\u30B8\uFF08\u8A083\uFF09"
          },
          unblockable_claim: {
            text: "\u524D1\u30DE\u30B9\u306B1\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057\u3002\u9023\u7E4B\uFF1A\u3055\u3089\u306B1\u30DE\u30B9\u62BC\u3057\u51FA\u3057\uFF08\u8A082\u30DE\u30B9\uFF09"
          },
          failed_throw_tech: {
            hp: 5,
            text: "\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\u3002\u5BFE\u8C61\u304C\u79FB\u52D5\u4E0D\u53EF\u72B6\u614B\u306A\u30893\u30C0\u30E1\u30FC\u30B8"
          }
        }
      }
    ]
  };
  function getExpansionVersionCatalog() {
    const registered = getAllExpansions();
    return registered.map((exp) => {
      const slot = EXPANSION_SLOTS.find((s) => s.id === exp.id);
      const known = KNOWN_EXPANSION_VERSIONS[exp.id];
      const versions = known && known.length > 0 ? known : [
        {
          expansionId: exp.id,
          versionId: "current",
          label: "\u73FE\u884C",
          shortLabel: "\u73FE\u884C",
          isCurrent: true,
          summary: `${exp.name}\uFF08${exp.cards.length}\u679A\u30FB\u767B\u9332\u6E08\u73FE\u884C\u30C7\u30FC\u30BF\uFF09`,
          cardPatches: {}
        }
      ];
      const defEntry = versions.find((v) => v.isCurrent) ?? versions[0];
      return {
        expansionId: exp.id,
        badge: slot?.badge ?? exp.id.toUpperCase(),
        shortName: slot?.shortName ?? exp.name,
        title: slot?.title ?? exp.name,
        cardCount: exp.cards.length,
        defaultVersionId: defEntry.versionId,
        versions
      };
    });
  }
  function getDefaultExpansionVersions() {
    const out = {};
    for (const item of getExpansionVersionCatalog()) {
      out[item.expansionId] = item.defaultVersionId;
    }
    return out;
  }
  function getVersionEntry(expansionId, versionId) {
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
  function buildSimCardOverrideMap(expansionIds, expansionVersions) {
    if (!expansionVersions) return null;
    const overrides = /* @__PURE__ */ new Map();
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

  // src/sim/weightsCatalog.ts
  var WEIGHTS_V1 = {
    unitCountDiff: 2.0959,
    hpDiff: 3.3672,
    killDiff: 2.2931,
    reserveValue: 2.92,
    soloRisk: 2.9126,
    erosionExposure: 1.9007,
    rangeThreat: 2.015,
    centerControl: 2.1832,
    chougouReady: 0.6256,
    comboMarkValue: 0.9176,
    sasakiProgress: 2.692,
    curryChargeBuff: 1.1067,
    statusControl: 0.8386,
    threatAlive: 0.5689,
    lowHpVulnerability: 1.9092,
    counterMatchup: 0.5961
  };
  var BUILTIN_WEIGHTS_CATALOG = [
    {
      id: "weights-v1",
      version: 1,
      label: "weights-v1\uFF08\u5B66\u7FD2\u6E08\u307F\u6700\u65B0\u30FBv0\u6BD459.31%\uFF09",
      description: "\u81EA\u5DF1\u5BFE\u6226\u5B66\u7FD2 v1\uFF08TD(\u03BB)+L2\u30ED\u30B8\u30B9\u30C6\u30A3\u30C3\u30AF\u56DE\u5E30\u30FB20,000\u8A66\u5408\u691C\u8A3C\u63A1\u7528\uFF09",
      weights: WEIGHTS_V1
    },
    {
      id: "weights-v0",
      version: 0,
      label: "weights-v0\uFF08\u521D\u671F\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u624B\u8ABF\u6574\uFF09",
      description: "\u81EA\u5DF1\u5BFE\u6226\u5B66\u7FD2\u524D\u306E\u521D\u671F\u624B\u8ABF\u6574\u91CD\u307F\u30C6\u30FC\u30D6\u30EB",
      weights: DEFAULT_EFFICIENT_WEIGHTS
    }
  ];
  var DEFAULT_WEIGHTS_ID = "weights-v1";
  function resolveWeightsById(id, extraCatalog) {
    if (extraCatalog) {
      const extra = extraCatalog.find((w) => w.id === id);
      if (extra) return extra.weights;
    }
    const found = BUILTIN_WEIGHTS_CATALOG.find((w) => w.id === id);
    return found ? found.weights : WEIGHTS_V1;
  }
  async function discoverWeightsCatalog() {
    const list = [...BUILTIN_WEIGHTS_CATALOG];
    if (typeof window === "undefined" || window.location.protocol === "file:") {
      return list;
    }
    try {
      const res = await fetch("data/cpu-weights/latest.json", { cache: "no-store" });
      if (!res.ok) return list;
      const latest = await res.json();
      if (!latest.file || typeof latest.activeVersion !== "number") return list;
      const alreadyHas = list.some((w) => w.version === latest.activeVersion);
      if (alreadyHas) return list;
      const wRes = await fetch(`data/cpu-weights/${latest.file}`, { cache: "no-store" });
      if (!wRes.ok) return list;
      const parsed = await wRes.json();
      if (parsed && parsed.weights && parsed.name) {
        const wrText = parsed.validation ? `\u30FB\u52DD\u7387${parsed.validation.winRateDecided.toFixed(2)}%` : "";
        list.unshift({
          id: parsed.name,
          version: parsed.version,
          label: `${parsed.name}\uFF08\u81EA\u52D5\u691C\u51FA\u6700\u65B0${wrText}\uFF09`,
          description: parsed.description || "\u81EA\u52D5\u691C\u51FA\u3055\u308C\u305F\u5B66\u7FD2\u6E08\u307F\u91CD\u307F",
          weights: parsed.weights
        });
      }
    } catch {
    }
    return list;
  }

  // src/sim/simRunner.ts
  function buildDefaultErosionSchedule(boardH, startTurn) {
    const startRound = Math.max(1, Math.round(startTurn / 2));
    const maxDepth = Math.max(1, Math.floor((boardH - 1) / 2));
    const stages = [];
    let r = startRound;
    for (let d = 1; d <= maxDepth; d++) {
      stages.push({ startRound: r, scope: d, damage: 1 });
      r += 2;
    }
    stages.push({ startRound: r, scope: "all", damage: 1 });
    stages.push({ startRound: r + 2, scope: "all", damage: 2 });
    return stages;
  }
  function buildMatchFormat(input) {
    const normExps = normalizeExpansionIds(input.expansionIds);
    const initialPlaced = Math.max(1, input.picksPerSide - input.reserveCount);
    const sortedSchedule = [...input.erosionSchedule].map((s) => ({
      startRound: Math.max(1, Math.round(s.startRound)),
      scope: s.scope === "all" ? "all" : Math.max(1, Math.round(s.scope)),
      damage: s.damage === 2 ? 2 : 1
    })).sort((a, b) => a.startRound - b.startRound);
    const isStandardPool = input.poolSize === STANDARD_FORMAT.poolSize;
    const isBigMatchPool = input.poolSize === BIG_MATCH_FORMAT.poolSize;
    const cards = getCardsForExpansions(normExps);
    const totalCards = cards.length;
    const totalThreats = cards.filter((c) => c.threat).length;
    const minPossibleThreats = Math.max(0, input.poolSize - (totalCards - totalThreats));
    let maxThreatsInPool;
    let counterBudgetByThreats;
    if (isStandardPool) {
      maxThreatsInPool = Math.max(minPossibleThreats, STANDARD_FORMAT.maxThreatsInPool);
      counterBudgetByThreats = [...STANDARD_FORMAT.counterBudgetByThreats];
    } else if (isBigMatchPool) {
      maxThreatsInPool = Math.max(minPossibleThreats, BIG_MATCH_FORMAT.maxThreatsInPool);
      counterBudgetByThreats = [...BIG_MATCH_FORMAT.counterBudgetByThreats];
    } else {
      const scaledThreats = Math.max(1, Math.round(input.poolSize * 2 / 9));
      maxThreatsInPool = Math.max(minPossibleThreats, Math.min(totalThreats, scaledThreats));
      const maxBudget = Math.max(1, Math.round(input.poolSize / 3));
      counterBudgetByThreats = [0];
      for (let t = 1; t <= Math.max(1, maxThreatsInPool); t++) {
        counterBudgetByThreats.push(Math.min(maxBudget, t * 2));
      }
    }
    const lastRound = sortedSchedule[sortedSchedule.length - 1]?.startRound ?? 18;
    const defaultMaxTurns = Math.max(200, lastRound * 2 + 120, input.boardW * input.boardH * 5);
    const hasNonCurrentVersion = normExps.some((id) => {
      const v = input.expansionVersions[id];
      const entry = getVersionEntry(id, v);
      return !entry.isCurrent;
    });
    const fmt = {
      id: input.presetId ?? `custom_${input.boardW}x${input.boardH}`,
      boardW: input.boardW,
      boardH: input.boardH,
      poolSize: input.poolSize,
      picksPerSide: input.picksPerSide,
      initialPlaced,
      reserveCount: input.reserveCount,
      killsToWin: input.killsToWin,
      maxThreatsInPool,
      counterBudgetByThreats,
      countersPerThreat: 2,
      erosionSchedule: sortedSchedule,
      maxTurnCount: input.maxTurnCount ?? defaultMaxTurns
    };
    if (hasNonCurrentVersion) {
      fmt.expansionVersions = { ...input.expansionVersions };
    }
    return fmt;
  }
  function validateSimConfig(config) {
    const errors = [];
    const fmt = config.format;
    if (!config.expansionIds.length) {
      errors.push("\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\u30921\u3064\u4EE5\u4E0AON\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    const totalCards = getCardsForExpansions(config.expansionIds).length;
    if (fmt.boardW < 2 || fmt.boardW > 11) {
      errors.push("\u76E4\u9762\u306E\u5E45\u306F 2\u301C11 \u306E\u7BC4\u56F2\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (fmt.boardH < 3 || fmt.boardH > 11) {
      errors.push("\u76E4\u9762\u306E\u9AD8\u3055\u306F 3\u301C11 \u306E\u7BC4\u56F2\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (fmt.picksPerSide < 1 || fmt.picksPerSide > 8) {
      errors.push("\u30D4\u30C3\u30AF\u679A\u6570\u306F 1\u301C8 \u306E\u7BC4\u56F2\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (fmt.reserveCount < 0 || fmt.reserveCount >= fmt.picksPerSide) {
      errors.push("\u63A7\u3048\u679A\u6570\u306F 0 \u4EE5\u4E0A\u304B\u3064\u30D4\u30C3\u30AF\u679A\u6570\u672A\u6E80\u306B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u521D\u671F\u914D\u7F6E\u304C1\u4F53\u4EE5\u4E0A\u5FC5\u8981\u3067\u3059\uFF09\u3002");
    }
    const initialPlaced = fmt.picksPerSide - fmt.reserveCount;
    if (initialPlaced > fmt.boardW) {
      errors.push(`\u521D\u671F\u914D\u7F6E\u6570\uFF08${initialPlaced}\u4F53\uFF09\u304C\u76E4\u9762\u306E\u5E45\uFF08${fmt.boardW}\u5217\uFF09\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002`);
    }
    if (fmt.poolSize < fmt.picksPerSide * 2) {
      errors.push(`\u30D7\u30FC\u30EB\u679A\u6570\uFF08${fmt.poolSize}\uFF09\u306F \u4E21\u8005\u30D4\u30C3\u30AF\u5408\u8A08\uFF08${fmt.picksPerSide * 2}\u679A\uFF09\u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`);
    }
    if (fmt.poolSize > totalCards) {
      errors.push(`\u30D7\u30FC\u30EB\u679A\u6570\uFF08${fmt.poolSize}\uFF09\u304C\u9078\u629E\u4E2D\u30BB\u30C3\u30C8\u306E\u5408\u8A08\u679A\u6570\uFF08${totalCards}\u679A\uFF09\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002`);
    }
    if (config.killsToWin < 1 || config.killsToWin > fmt.picksPerSide) {
      errors.push(`\u52DD\u5229\u6761\u4EF6\u306E\u6483\u7834\u6570\uFF08${config.killsToWin}\uFF09\u306F 1\u301C${fmt.picksPerSide} \u306E\u7BC4\u56F2\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002`);
    }
    if (fmt.erosionSchedule.length === 0) {
      errors.push("\u4FB5\u98DF\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u30921\u6BB5\u968E\u4EE5\u4E0A\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    if (config.games < 1 || config.games > 2e5) {
      errors.push("\u8A66\u5408\u6570\u306F 1\u301C200,000 \u306E\u7BC4\u56F2\u3067\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002");
    }
    return errors;
  }
  function roleTypeOf(c) {
    if (c.threat) return "\u8981\u6CE8\u610F";
    if ((c.counters?.length ?? 0) > 0) return "\u5BFE\u7B56";
    return "\u6A19\u6E96";
  }
  function createEmptySimAgg(expansionIds, expansionVersions) {
    const norm = normalizeExpansionIds(expansionIds);
    const overrides = buildSimCardOverrideMap(norm, expansionVersions);
    const cardStats = {};
    for (const baseCard of getCardsForExpansions(norm)) {
      const c = overrides?.get(baseCard.id) ?? baseCard;
      const verEntry = getVersionEntry(c.expansionId, expansionVersions[c.expansionId]);
      cardStats[c.id] = {
        cardId: c.id,
        name: c.name,
        expansionId: c.expansionId,
        versionId: verEntry.versionId,
        roleType: roleTypeOf(c),
        hp: c.hp,
        offered: 0,
        picked: 0,
        w: 0,
        l: 0,
        d: 0
      };
    }
    return {
      games: 0,
      sideAWins: 0,
      sideBWins: 0,
      draws: 0,
      draftFirstWins: 0,
      battleFirstWins: 0,
      totalTurns: 0,
      turns: [],
      winDetails: {
        annihilation: 0,
        kills: 0,
        sasaki: 0,
        erosion: 0,
        trap: 0,
        turn_limit: 0,
        draw: 0
      },
      totalChougou: 0,
      gamesWithChougou: 0,
      totalCurry: 0,
      gamesWithCurry: 0,
      totalCombos: 0,
      gamesWithCombo: 0,
      oneSideComboGames: 0,
      oneSideComboWins: 0,
      oneSideComboLosses: 0,
      oneSideComboDraws: 0,
      bothSidesComboGames: 0,
      bothSidesComboDraws: 0,
      totalMoves: 0,
      totalActives: 0,
      totalDeploys: 0,
      totalPasses: 0,
      lostWithReserve: 0,
      threatAny: { w: 0, l: 0, d: 0 },
      threatVsZero: { w: 0, l: 0, d: 0 },
      cardStats,
      cpuMs: 0
    };
  }
  function mergeSimAgg(dst, src) {
    dst.games += src.games;
    dst.sideAWins += src.sideAWins;
    dst.sideBWins += src.sideBWins;
    dst.draws += src.draws;
    dst.draftFirstWins += src.draftFirstWins;
    dst.battleFirstWins += src.battleFirstWins;
    dst.totalTurns += src.totalTurns;
    for (let i = 0; i < src.turns.length; i++) dst.turns.push(src.turns[i]);
    for (const k of Object.keys(dst.winDetails)) {
      dst.winDetails[k] += src.winDetails[k];
    }
    dst.totalChougou += src.totalChougou;
    dst.gamesWithChougou += src.gamesWithChougou;
    dst.totalCurry += src.totalCurry;
    dst.gamesWithCurry += src.gamesWithCurry;
    dst.totalCombos += src.totalCombos;
    dst.gamesWithCombo += src.gamesWithCombo;
    dst.oneSideComboGames += src.oneSideComboGames;
    dst.oneSideComboWins += src.oneSideComboWins;
    dst.oneSideComboLosses += src.oneSideComboLosses;
    dst.oneSideComboDraws += src.oneSideComboDraws;
    dst.bothSidesComboGames += src.bothSidesComboGames;
    dst.bothSidesComboDraws += src.bothSidesComboDraws;
    dst.totalMoves += src.totalMoves;
    dst.totalActives += src.totalActives;
    dst.totalDeploys += src.totalDeploys;
    dst.totalPasses += src.totalPasses;
    dst.lostWithReserve += src.lostWithReserve;
    dst.threatAny.w += src.threatAny.w;
    dst.threatAny.l += src.threatAny.l;
    dst.threatAny.d += src.threatAny.d;
    dst.threatVsZero.w += src.threatVsZero.w;
    dst.threatVsZero.l += src.threatVsZero.l;
    dst.threatVsZero.d += src.threatVsZero.d;
    for (const cid of Object.keys(src.cardStats)) {
      const s = src.cardStats[cid];
      const d = dst.cardStats[cid];
      if (!d) {
        dst.cardStats[cid] = { ...s };
      } else {
        d.offered += s.offered;
        d.picked += s.picked;
        d.w += s.w;
        d.l += s.l;
        d.d += s.d;
      }
    }
    dst.cpuMs += src.cpuMs;
  }
  function runSimSlice(config, startIndex, count, onProgress) {
    const normExps = normalizeExpansionIds(config.expansionIds);
    const overrides = buildSimCardOverrideMap(normExps, config.expansionVersions);
    setSimCardOverrides(overrides);
    try {
      const agg = createEmptySimAgg(normExps, config.expansionVersions);
      agg.games = count;
      agg.turns = new Array(count);
      const agentA = {
        id: config.cpuA.id,
        weights: config.cpuA.weights
      };
      const agentB = {
        id: config.cpuB.id,
        weights: config.cpuB.weights
      };
      const fmt = config.format;
      const maxGuard = fmt.maxTurnCount + 16;
      const progressInterval = count >= 200 ? 25 : Math.max(1, Math.floor(count / 4));
      let reported = 0;
      const t0 = performance.now();
      for (let offset = 0; offset < count; offset++) {
        const i = startIndex + offset;
        let battleFirst;
        if (config.seatMode === "alternate") {
          battleFirst = i % 2 === 0 ? "A" : "B";
        } else if (config.seatMode === "a_draft_first") {
          battleFirst = "B";
        } else if (config.seatMode === "b_draft_first") {
          battleFirst = "A";
        }
        const gameSeed = (config.seed + i + 1) * 7919 >>> 0 || 1;
        let st = createInitialState({
          mode: "cpu",
          lottery: config.lottery,
          killsToWin: config.killsToWin,
          format: fmt,
          expansionIds: normExps,
          battleFirst,
          seed: gameSeed
        });
        for (let p = 0; p < st.initialPool.length; p++) {
          const stat = agg.cardStats[st.initialPool[p]];
          if (stat) stat.offered++;
        }
        while (st.phase === "draft") {
          const turnAgent = st.pickTurn === "A" ? agentA : agentB;
          const pick = chooseSimDraftPick(st, turnAgent);
          st = reduceGame(st, { type: "DRAFT_PICK", cardId: pick });
        }
        while (st.phase === "place") {
          const side = st.placeTurn;
          const placeAgent = side === "A" ? agentA : agentB;
          const slots = chooseSimPlacement(st, side, placeAgent);
          st = reduceGame(st, { type: "COMMIT_PLACEMENT", side, slots });
        }
        let guard = 0;
        let comboA = 0;
        let comboB = 0;
        while (st.phase === "battle" && guard < maxGuard) {
          const side = st.turnSide;
          const actAgent = side === "A" ? agentA : agentB;
          const prevComboCount = st.stats.comboCount;
          const act = chooseSimAction(st, side, actAgent);
          if (act.type === "MOVE") agg.totalMoves++;
          else if (act.type === "ACTIVE") agg.totalActives++;
          else if (act.type === "DEPLOY") agg.totalDeploys++;
          else if (act.type === "PASS") agg.totalPasses++;
          st = reduceGame(st, act);
          const comboDelta = st.stats.comboCount - prevComboCount;
          if (comboDelta > 0) {
            if (side === "A") comboA += comboDelta;
            else comboB += comboDelta;
          }
          guard++;
        }
        agg.turns[offset] = st.turnCount;
        agg.totalTurns += st.turnCount;
        const winner = st.winner ?? "draw";
        if (winner === "draw") {
          agg.draws++;
        } else {
          if (winner === "A") agg.sideAWins++;
          else agg.sideBWins++;
          if (winner === st.draftFirst) agg.draftFirstWins++;
          else agg.battleFirstWins++;
          const loser = winner === "A" ? "B" : "A";
          if (getReserveCards(st, loser).length > 0) {
            agg.lostWithReserve++;
          }
        }
        const detail = st.winDetail ?? (winner === "draw" ? "draw" : "annihilation");
        agg.winDetails[detail] = (agg.winDetails[detail] ?? 0) + 1;
        agg.totalChougou += st.stats.chougouCount;
        if (st.stats.chougouCount > 0) agg.gamesWithChougou++;
        agg.totalCurry += st.stats.curryTransformCount;
        if (st.stats.curryTransformCount > 0) agg.gamesWithCurry++;
        agg.totalCombos += st.stats.comboCount;
        if (st.stats.comboCount > 0) agg.gamesWithCombo++;
        if (comboA > 0 && comboB > 0) {
          agg.bothSidesComboGames++;
          if (winner === "draw") agg.bothSidesComboDraws++;
        } else if (comboA > 0 || comboB > 0) {
          agg.oneSideComboGames++;
          const triggerSide = comboA > 0 ? "A" : "B";
          if (winner === "draw") agg.oneSideComboDraws++;
          else if (winner === triggerSide) agg.oneSideComboWins++;
          else agg.oneSideComboLosses++;
        }
        const threatsA = st.picks.A.filter((cid) => getCard(cid).threat).length;
        const threatsB = st.picks.B.filter((cid) => getCard(cid).threat).length;
        const recordBucket = (b, side) => {
          if (winner === "draw") b.d++;
          else if (winner === side) b.w++;
          else b.l++;
        };
        if (threatsA > 0) recordBucket(agg.threatAny, "A");
        if (threatsB > 0) recordBucket(agg.threatAny, "B");
        if (threatsA > 0 && threatsB === 0) recordBucket(agg.threatVsZero, "A");
        if (threatsB > 0 && threatsA === 0) recordBucket(agg.threatVsZero, "B");
        for (const side of ["A", "B"]) {
          const picks = st.picks[side];
          for (let k = 0; k < picks.length; k++) {
            const cs = agg.cardStats[picks[k]];
            if (!cs) continue;
            cs.picked++;
            if (winner === "draw") cs.d++;
            else if (winner === side) cs.w++;
            else cs.l++;
          }
        }
        if (onProgress && offset + 1 - reported >= progressInterval) {
          onProgress(offset + 1 - reported);
          reported = offset + 1;
        }
      }
      if (onProgress && count - reported > 0) {
        onProgress(count - reported);
      }
      agg.cpuMs = performance.now() - t0;
      return agg;
    } finally {
      setSimCardOverrides(null);
    }
  }
  function percentile(sorted, p) {
    if (sorted.length === 0) return 0;
    const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
    return sorted[idx];
  }
  function medianOf(sorted) {
    if (sorted.length === 0) return 0;
    const mid = Math.floor(sorted.length / 2);
    if (sorted.length % 2 === 1) return sorted[mid];
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  function estimateRunSeconds(config, workerCount) {
    const cpuCostMs = (id) => {
      switch (id) {
        case "efficient_strong":
          return 55;
        case "efficient_weak":
          return 16;
        case "human_strong":
          return 7.5;
        case "human_weak":
          return 5.5;
        case "normal":
          return 4.8;
      }
    };
    const baseSingleThreadMs = (cpuCostMs(config.cpuA.id) + cpuCostMs(config.cpuB.id)) / 2;
    const areaRatio = Math.max(0.6, config.format.boardW * config.format.boardH / 15);
    const pickRatio = Math.max(0.6, config.format.picksPerSide / 3);
    const formatScale = Math.pow(areaRatio, 0.45) * Math.pow(pickRatio, 0.55);
    const perGameSingleMs = baseSingleThreadMs * formatScale;
    const effWorkers = Math.max(1, Math.min(workerCount, 12) * 0.8 + Math.max(0, workerCount - 12) * 0.35);
    return 0.35 + config.games * perGameSingleMs / (effWorkers * 1e3);
  }
  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "\u2014";
    if (sec < 1) return `${Math.max(1, Math.round(sec * 1e3))}ms`;
    if (sec < 60) return `${sec.toFixed(1)}\u79D2`;
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return `${m}\u5206${s}\u79D2`;
  }
  function formatErosionCompact(schedule) {
    if (schedule.length === 0) return "none";
    const startTurn = schedule[0].startRound * 2;
    const stages = schedule.map((s) => `${s.startRound}R:${s.scope === "all" ? "all" : `d${s.scope}`}:dmg${s.damage}`).join(",");
    return `${startTurn}T(${stages})`;
  }
  function formatCpuTag(c) {
    if (c.id === "efficient_strong" || c.id === "efficient_weak") {
      return `${c.id}(${c.weightsId})`;
    }
    return c.id;
  }
  function formatCpuDisplay(c) {
    const base = SIM_CPU_LABELS[c.id];
    if (c.id === "efficient_strong" || c.id === "efficient_weak") {
      return `${base} [${c.weightsId}]`;
    }
    return base;
  }
  function pct(num, den) {
    if (den <= 0) return "N/A";
    return `${(num / den * 100).toFixed(2)}%`;
  }
  function formatNeiroLog(config, agg, meta) {
    const lines = [];
    const normExps = normalizeExpansionIds(config.expansionIds);
    const setsTag = normExps.map((id) => `${id}@${getVersionEntry(id, config.expansionVersions[id]).versionId}`).join("+");
    const fmt = config.format;
    const elapsedSec = (meta.wallMs / 1e3).toFixed(2);
    const statusTag = meta.aborted ? "aborted=true" : "aborted=false";
    lines.push(
      `meta | run_info | \u5B9F\u884C\u6761\u4EF6 | executed_at=${meta.executedAtIso} preset=${config.presetName} sets=${setsTag} cpu_a=${formatCpuTag(config.cpuA)} cpu_b=${formatCpuTag(config.cpuB)} board=${fmt.boardW}x${fmt.boardH} pool=${fmt.poolSize} picks=${fmt.picksPerSide} initial=${fmt.initialPlaced} reserve=${fmt.reserveCount} kills_to_win=${config.killsToWin} lottery=${config.lottery} seat_mode=${config.seatMode} erosion=${formatErosionCompact(fmt.erosionSchedule)} games=${agg.games}/${config.games} seed=${config.seed} workers=${meta.workersUsed} elapsed_sec=${elapsedSec} ${statusTag}`
    );
    const sortedTurns = [...agg.turns].sort((a, b) => a - b);
    const med = medianOf(sortedTurns);
    const mean = agg.games > 0 ? agg.totalTurns / agg.games : 0;
    const p10 = percentile(sortedTurns, 0.1);
    const p25 = percentile(sortedTurns, 0.25);
    const p75 = percentile(sortedTurns, 0.75);
    const p90 = percentile(sortedTurns, 0.9);
    const p95 = percentile(sortedTurns, 0.95);
    const decided = agg.games - agg.draws;
    lines.push(`summary | games | \u5B8C\u4E86\u8A66\u5408\u6570 | ${agg.games} (\u6C7A\u7740=${decided}, \u5F15\u5206=${agg.draws})`);
    lines.push(
      `summary | median_turns | \u30BF\u30FC\u30F3\u6570\u4E2D\u592E\u5024 | ${med}T (\u5E73\u5747=${mean.toFixed(2)}T, P10=${p10}, P25=${p25}, P75=${p75}, P90=${p90}, P95=${p95})`
    );
    lines.push(`summary | draw_rate | \u5F15\u304D\u5206\u3051\u7387 | ${pct(agg.draws, agg.games)} (${agg.draws}/${agg.games})`);
    lines.push(
      `summary | draft_first_win_rate | \u30C9\u30E9\u30D5\u30C8\u5148\u624B\u52DD\u7387(\u6C7A\u7740) | ${pct(agg.draftFirstWins, decided)} (${agg.draftFirstWins}/${decided}; \u5F15\u5206\u542B=${pct(agg.draftFirstWins, agg.games)})`
    );
    lines.push(
      `summary | battle_first_win_rate | \u30D0\u30C8\u30EB\u5148\u653B\u52DD\u7387(\u6C7A\u7740) | ${pct(agg.battleFirstWins, decided)} (${agg.battleFirstWins}/${decided}; \u5F15\u5206\u542B=${pct(agg.battleFirstWins, agg.games)})`
    );
    lines.push(
      `summary | side_a_win_rate | A\u5074\u52DD\u7387(\u6C7A\u7740)[${formatCpuTag(config.cpuA)}] | ${pct(agg.sideAWins, decided)} (\u52DD=${agg.sideAWins}, \u6557=${agg.sideBWins}, \u5206=${agg.draws}; \u5F15\u5206\u542B=${pct(agg.sideAWins, agg.games)})`
    );
    lines.push(
      `summary | side_b_win_rate | B\u5074\u52DD\u7387(\u6C7A\u7740)[${formatCpuTag(config.cpuB)}] | ${pct(agg.sideBWins, decided)} (\u52DD=${agg.sideBWins}, \u6557=${agg.sideAWins}, \u5206=${agg.draws}; \u5F15\u5206\u542B=${pct(agg.sideBWins, agg.games)})`
    );
    const chougouPerGame = agg.games > 0 ? (agg.totalChougou / agg.games).toFixed(4) : "0.0000";
    const curryPerGame = agg.games > 0 ? (agg.totalCurry / agg.games).toFixed(4) : "0.0000";
    lines.push(
      `summary | chougou_rate | \u8ABF\u5408\u767A\u52D5\u7387 | \u8A66\u5408\u7387=${pct(agg.gamesWithChougou, agg.games)} (${agg.gamesWithChougou}/${agg.games}), \u56DE\u6570=${chougouPerGame}\u56DE/\u8A66\u5408 (\u7DCF=${agg.totalChougou}\u56DE, \u30AB\u30EC\u30FC\u5909\u8EAB=${curryPerGame}\u56DE/\u8A66\u5408\u30FB\u8A66\u5408\u7387=${pct(agg.gamesWithCurry, agg.games)})`
    );
    const comboPerGame = agg.games > 0 ? (agg.totalCombos / agg.games).toFixed(4) : "0.0000";
    const oneSideDecided = agg.oneSideComboWins + agg.oneSideComboLosses;
    lines.push(
      `summary | renkei_rate | \u9023\u7E4B\u767A\u52D5\u7387 | \u8A66\u5408\u7387=${pct(agg.gamesWithCombo, agg.games)} (${agg.gamesWithCombo}/${agg.games}), \u56DE\u6570=${comboPerGame}\u56DE/\u8A66\u5408 (\u7DCF=${agg.totalCombos}\u56DE, \u7247\u5074\u767A\u52D5\u6642\u52DD\u7387=${pct(agg.oneSideComboWins, oneSideDecided)} [${agg.oneSideComboWins}/${oneSideDecided}], \u4E21\u8005\u767A\u52D5=${agg.bothSidesComboGames}\u8A66\u5408)`
    );
    const totalActions = agg.totalMoves + agg.totalActives + agg.totalDeploys + agg.totalPasses;
    lines.push(
      `summary | combat_activity | \u6226\u95D8\u6D3B\u6027\u5EA6 | \u6280\u6BD4\u7387=${pct(agg.totalActives, totalActions)} (\u6280=${(agg.totalActives / Math.max(1, agg.games)).toFixed(2)}/\u79FB\u52D5=${(agg.totalMoves / Math.max(1, agg.games)).toFixed(2)}/\u51FA\u6483=${(agg.totalDeploys / Math.max(1, agg.games)).toFixed(2)}/\u30D1\u30B9=${(agg.totalPasses / Math.max(1, agg.games)).toFixed(2)}), \u63A7\u3048\u6B8B\u3057\u6557\u5317=${pct(agg.lostWithReserve, decided)}`
    );
    lines.push(
      `summary | win_breakdown | \u6C7A\u7740\u5185\u8A33 | \u4FB5\u98DF=${pct(agg.winDetails.erosion, agg.games)}, \u5168\u6EC5=${pct(agg.winDetails.annihilation, agg.games)}, \u6483\u7834=${pct(agg.winDetails.kills, agg.games)}, \u4F50\u3005\u6728=${pct(agg.winDetails.sasaki, agg.games)}, \u7F60=${pct(agg.winDetails.trap, agg.games)}, \u30BF\u30FC\u30F3\u4E0A\u9650=${pct(agg.winDetails.turn_limit, agg.games)}, \u5F15\u5206=${pct(agg.draws, agg.games)}`
    );
    const threatAnyDec = agg.threatAny.w + agg.threatAny.l;
    const threatVs0Dec = agg.threatVsZero.w + agg.threatVsZero.l;
    lines.push(
      `summary | threat_win_rate | \u8981\u6CE8\u610F\u4FDD\u6301\u52DD\u7387(\u6C7A\u7740) | 1+\u5168\u4F53=${pct(agg.threatAny.w, threatAnyDec)} (${agg.threatAny.w}/${threatAnyDec}), 1+vs0=${pct(agg.threatVsZero.w, threatVs0Dec)} (${agg.threatVsZero.w}/${threatVs0Dec})`
    );
    const cardsSorted = Object.values(agg.cardStats).sort((a, b) => {
      const da = a.w + a.l;
      const db = b.w + b.l;
      const wa = da > 0 ? a.w / da : -1;
      const wb = db > 0 ? b.w / db : -1;
      if (wb !== wa) return wb - wa;
      return b.picked - a.picked;
    });
    for (const c of cardsSorted) {
      const dec = c.w + c.l;
      const wr = pct(c.w, dec);
      const pickRate = pct(c.picked, c.offered);
      const overallAdopt = pct(c.picked, agg.games);
      lines.push(
        `card | ${c.cardId} | \u30AB\u30FC\u30C9\u6210\u7E3E[${c.name}] | \u5F3E=${c.expansionId}@${c.versionId}, \u533A\u5206=${c.roleType}, HP=${c.hp}, \u51FA\u73FE=${c.offered}, \u30D4\u30C3\u30AF=${c.picked}, \u30D4\u30C3\u30AF\u7387=${pickRate}, \u5168\u8A66\u5408\u63A1\u7528\u7387=${overallAdopt}, \u4FDD\u6301\u52DD\u7387=${wr}, \u52DD=${c.w}, \u6557=${c.l}, \u5206=${c.d}`
      );
    }
    return lines.join("\n");
  }

  // src/sim/simApp.ts
  var CPU_OPTIONS = [
    "normal",
    "efficient_strong",
    "efficient_weak",
    "human_strong",
    "human_weak"
  ];
  var catalog = getExpansionVersionCatalog();
  var weightsCatalog = [...BUILTIN_WEIGHTS_CATALOG];
  var hwCores = typeof navigator !== "undefined" && navigator.hardwareConcurrency ? Math.max(1, Math.min(16, navigator.hardwareConcurrency)) : 4;
  var initialEnabled = {};
  for (const item of catalog) {
    initialEnabled[item.expansionId] = true;
  }
  var state = {
    presetName: "standard",
    enabledExpansions: initialEnabled,
    expansionVersions: getDefaultExpansionVersions(),
    cpuAId: "efficient_strong",
    cpuAWeightsId: DEFAULT_WEIGHTS_ID,
    cpuBId: "efficient_strong",
    cpuBWeightsId: DEFAULT_WEIGHTS_ID,
    seatMode: "alternate",
    boardW: STANDARD_FORMAT.boardW,
    boardH: STANDARD_FORMAT.boardH,
    picksPerSide: STANDARD_FORMAT.picksPerSide,
    reserveCount: STANDARD_FORMAT.reserveCount,
    poolSize: STANDARD_FORMAT.poolSize,
    lottery: "competitive",
    killsMode: "all",
    customKillsToWin: STANDARD_FORMAT.killsToWin,
    erosionStartTurn: STANDARD_FORMAT.erosionSchedule[0].startRound * 2,
    erosionSchedule: STANDARD_FORMAT.erosionSchedule.map((s) => ({ ...s })),
    games: 1e3,
    seed: 1,
    workerCount: hwCores,
    running: false,
    completedGames: 0,
    totalGames: 0,
    runStartMs: 0,
    activeWorkersCount: 0,
    lastConfig: null,
    lastAgg: null,
    lastMeta: null,
    lastLogText: "",
    filterExp: "all",
    filterRole: "all",
    searchQuery: "",
    sortKey: "winRate",
    sortAsc: false,
    copyMessage: ""
  };
  var activeRunId = 0;
  var activeWorkers = [];
  var blobWorkerUrl = null;
  var abortRequested = false;
  var progressTimer = null;
  var liveAgg = null;
  var liveConfig = null;
  function getSelectedExpansionIds() {
    return catalog.filter((item) => state.enabledExpansions[item.expansionId]).map((item) => item.expansionId);
  }
  function getEffectiveKillsToWin() {
    if (state.killsMode === "all") return state.picksPerSide;
    if (state.killsMode === "3") return 3;
    if (state.killsMode === "2") return 2;
    return state.customKillsToWin;
  }
  function buildCurrentConfig() {
    const expansionIds = getSelectedExpansionIds();
    const killsToWin = getEffectiveKillsToWin();
    const format = buildMatchFormat({
      presetId: state.presetName,
      boardW: state.boardW,
      boardH: state.boardH,
      poolSize: state.poolSize,
      picksPerSide: state.picksPerSide,
      reserveCount: state.reserveCount,
      killsToWin,
      erosionSchedule: state.erosionSchedule,
      expansionIds: expansionIds.length > 0 ? expansionIds : ["exp01"],
      expansionVersions: state.expansionVersions
    });
    return {
      presetName: state.presetName,
      expansionIds,
      expansionVersions: { ...state.expansionVersions },
      cpuA: {
        id: state.cpuAId,
        weightsId: state.cpuAWeightsId,
        weights: resolveWeightsById(state.cpuAWeightsId, weightsCatalog)
      },
      cpuB: {
        id: state.cpuBId,
        weightsId: state.cpuBWeightsId,
        weights: resolveWeightsById(state.cpuBWeightsId, weightsCatalog)
      },
      format,
      lottery: state.lottery,
      killsToWin,
      seatMode: state.seatMode,
      games: state.games,
      seed: state.seed
    };
  }
  function applyFormatPreset(preset) {
    if (preset === "standard") {
      state.presetName = "standard";
      state.boardW = STANDARD_FORMAT.boardW;
      state.boardH = STANDARD_FORMAT.boardH;
      state.picksPerSide = STANDARD_FORMAT.picksPerSide;
      state.reserveCount = STANDARD_FORMAT.reserveCount;
      state.poolSize = STANDARD_FORMAT.poolSize;
      state.killsMode = "all";
      state.customKillsToWin = STANDARD_FORMAT.killsToWin;
      state.erosionStartTurn = STANDARD_FORMAT.erosionSchedule[0].startRound * 2;
      state.erosionSchedule = STANDARD_FORMAT.erosionSchedule.map((s) => ({ ...s }));
    } else {
      const startTurn = preset === "big_40t" ? 40 : preset === "big_60t" ? 60 : 50;
      state.presetName = preset;
      state.boardW = BIG_MATCH_FORMAT.boardW;
      state.boardH = BIG_MATCH_FORMAT.boardH;
      state.picksPerSide = BIG_MATCH_FORMAT.picksPerSide;
      state.reserveCount = BIG_MATCH_FORMAT.reserveCount;
      state.poolSize = BIG_MATCH_FORMAT.poolSize;
      state.killsMode = "all";
      state.customKillsToWin = BIG_MATCH_FORMAT.killsToWin;
      state.erosionStartTurn = startTurn;
      state.erosionSchedule = buildDefaultErosionSchedule(BIG_MATCH_FORMAT.boardH, startTurn);
    }
  }
  function spawnSimWorker() {
    if (typeof Worker === "undefined") return null;
    const isFileProtocol = typeof window !== "undefined" && window.location.protocol === "file:";
    if (!isFileProtocol) {
      try {
        return new Worker("dist/sim-worker.js");
      } catch {
      }
    }
    const inlineCode = '(()=>{var Ft=[{id:"maap",expansionId:"exp01",name:"\\u30DE\\u30FC\\u30D7",hp:6,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3059",artPath:"assets/cards/maap.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"sasaki",expansionId:"exp01",name:"\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u4E2D\\u592E\\u5217\\u3067\\u81EA\\u5206\\u306E\\u624B\\u756A\\u7D42\\u4E86\\u30923\\u56DE\\u8FCE\\u3048\\u308B\\u3068\\u7279\\u6B8A\\u52DD\\u5229",artPath:"assets/cards/sasaki.jpg",keywords:["\\u7279\\u6B8A\\u52DD\\u5229"]},{id:"ham",expansionId:"exp01",name:"\\u5B9D\\u77F3\\u3092\\u3061\\u308A\\u3070\\u3081\\u305F\\u751F\\u30CF\\u30FC\\u30E0",hp:4,move:"side",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u30C1\\u30E3\\u30FC\\u30B8\\uFF081\\u624B\\u756A\\u5F85\\u6A5F\\uFF09\\u306E\\u5F8C\\u30013\\u301C4\\u30DE\\u30B9\\u5148\\u306E\\u65751\\u4F53\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u81F3\\u8FD1\\u306F\\u6B7B\\u89D2\\uFF09",artPath:"assets/cards/ham.jpg",keywords:["\\u30C1\\u30E3\\u30FC\\u30B8"]},{id:"soutou",expansionId:"exp01",name:"\\u76F8\\u5F53\\u8001",hp:3,move:"diag",counters:["maap"],role:"\\u5BFE\\u7B56\\uFF08\\u30DE\\u30FC\\u30D7\\u3001\\u77F3\\uFF09",text:"\\u524D1\\u30DE\\u30B9\\u306B\\u3001HP6\\u4EE5\\u4E0A\\u306A\\u30894\\u3001\\u305D\\u308C\\u4EE5\\u59162\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/soutou.jpg",keywords:["\\u7279\\u52B9"]},{id:"wani",expansionId:"exp01",name:"\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09",hp:4,move:"orth",counters:["ham","maap","sasaki"],role:"\\u5BFE\\u7B56\\uFF08\\u751F\\u30CF\\u30FC\\u30E0\\u3001\\u30DE\\u30FC\\u30D7\\u3001\\u4F50\\u3005\\u6728\\uFF09",text:"\\u540C\\u5217\\u306E\\u65751\\u4F53\\u30921\\u30DE\\u30B9\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/wani.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"kekkai",expansionId:"exp01",name:"\\u5BBF\\u306E\\u7D50\\u754C",hp:5,move:"side",counters:["taakaku"],role:"\\u5BFE\\u7B56\\uFF08\\u30BF\\u30FC\\u89D2\\uFF09",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u540C\\u3058\\u5217\\u306E\\u5473\\u65B9\\u306F\\u7BC4\\u56F2\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u53D7\\u3051\\u306A\\u3044",artPath:"assets/cards/kekkai.jpg",keywords:["\\u30D1\\u30C3\\u30B7\\u30D6\\u9632\\u8B77"]},{id:"sokudo",expansionId:"exp01",name:"\\u79D2\\u901F5\\u30BF\\u30FC\\u30E0\\u30E1\\u30FC\\u30C8\\u30EB\\u3067\\u901A\\u308A\\u904E\\u304E\\u305F\\u4F55\\u304B",hp:3,move:"warp",counters:["ham"],role:"\\u5BFE\\u7B56\\uFF08\\u751F\\u30CF\\u30FC\\u30E0\\uFF09",text:"\\u30EF\\u30FC\\u30D7\\u79FB\\u52D5\\u3002\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/sokudo.jpg",keywords:["\\u30EF\\u30FC\\u30D7"]},{id:"kisei",expansionId:"exp01",name:"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236",hp:4,move:"orth",counters:["sasaki","ham","taakaku"],role:"\\u5BFE\\u7B56\\uFF08\\u4F50\\u3005\\u6728\\u3001\\u751F\\u30CF\\u30FC\\u30E0\\u3001\\u30BF\\u30FC\\u89D2\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u52B9\\u679C\\u30921\\u30BF\\u30FC\\u30F3\\u5C01\\u3058\\u308B",artPath:"assets/cards/kisei.jpg",keywords:["\\u5C01\\u3058"]},{id:"karaage",expansionId:"exp01",name:"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC",hp:5,move:"orth",role:"\\u901A\\u5E38\\u8FD1\\u63A5",text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/karaage.jpg"},{id:"neko",expansionId:"exp01",name:"\\u732B\\u30D1\\u30F3\\u30C1",hp:5,move:"orth",role:"\\u7A81\\u9032\\u8FD1\\u63A5",text:"\\u7A81\\u9032: 1\\u30DE\\u30B9\\u79FB\\u52D5\\u3057\\u3066\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/neko.jpg",keywords:["\\u7A81\\u9032"]},{id:"uyu",expansionId:"exp01",name:"\\u3046\\u309B\\u3085\\u309B",hp:4,move:"side",role:"\\u8EF8\\u305A\\u3089\\u3057\\u5C04\\u6483",text:"\\u659C\\u3081\\u524D2\\u30DE\\u30B9\\u5148\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/uyu.jpg"},{id:"celebu",expansionId:"exp01",name:"\\u30A2\\u30A4\\u30ED\\u30DC\\u30C3\\u30C8\\u3068\\u30BB\\u30EC\\u30D6\\u5A5A\\u3057\\u305F\\u30BF\\u30FC\\u30DE\\u30FC",hp:5,move:"orth",role:"\\u4FB5\\u98DF\\u62BC\\u3057\\u8FBC\\u307F",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/celebu.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"nafuda",expansionId:"exp01",name:"\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D",hp:3,move:"orth",role:"\\u4F4D\\u7F6E\\u5E72\\u6E09",text:"\\u5473\\u65B9\\u304B\\u65751\\u4F53\\u3068\\u4F4D\\u7F6E\\u3092\\u5165\\u308C\\u66FF\\u3048\\u308B\\u3002\\u6575\\u306A\\u30891\\u30C0\\u30E1\\u30FC\\u30B8\\u3001\\u5473\\u65B9\\u306A\\u3089HP1\\u56DE\\u5FA9",artPath:"assets/cards/nafuda.jpg",keywords:["\\u4F4D\\u7F6E\\u5165\\u66FF"]},{id:"ori",expansionId:"exp01",name:"\\u3086\\u8650\\u306E\\u6ABB",hp:4,move:"side",role:"\\u76E4\\u9762\\u8A2D\\u7F6E",text:"\\u7A7A\\u304D\\u30DE\\u30B9\\u306B\\u7F60\\u3002\\u8E0F\\u3093\\u3060\\u6575\\u306F3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/ori.jpg",keywords:["\\u7F60","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"doctor",expansionId:"exp01",name:"\\u30C9\\u30AF\\u30BF\\u30FC\\u30E0",hp:3,move:"orth",role:"\\u56DE\\u5FA9",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9\\u3059\\u308B",artPath:"assets/cards/doctor.jpg",keywords:["\\u56DE\\u5FA9"]},{id:"taakaku",expansionId:"exp01",name:"\\u30BF\\u30FC\\u89D2",hp:4,move:"none",role:"\\u4E2D\\u592E\\u5217\\u5236\\u5727",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u30E9\\u30A6\\u30F3\\u30C9\\u7D42\\u4E86\\u6642\\u3001\\u4E2D\\u592E\\u5217\\u306E\\u6575\\u5168\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/taakaku.jpg",keywords:["\\u4E2D\\u592E\\u5217\\u5236\\u5727"]},{id:"ishi",expansionId:"exp01",name:"\\u81EA\\u5DF1\\u7D39\\u4ECB\\u3092\\u805E\\u304B\\u3055\\u308C\\u305F\\u77F3",hp:5,move:"none",role:"\\u58C1",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/ishi.jpg"},{id:"dangan",expansionId:"exp01",name:"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38",hp:3,move:"jump",role:"\\u8106\\u3044\\u9AD8\\u706B\\u529B",text:"\\u524D1\\u30DE\\u30B9\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/dangan.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D"]}];var ze={id:"exp01",name:"\\u7B2C1\\u5F3E \\u57FA\\u672C\\u30BB\\u30C3\\u30C8",pieceShape:"shogi",cards:Ft};var Ot=[{id:"turmeric_rice",expansionId:"exp02",name:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5473\\u65B9\\u96A3\\u63A5\\u3060\\u3051\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\uFF08\\u73FE\\u5728HP+2\\u30FB\\u6700\\u59276\\uFF0F2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u3001\\u96A3\\u63A5\\u306A\\u30893\\u30C0\\u30E1\\uFF09\\u306B\\u5909\\u8EAB\\u53EF\\uFF08\\u6575\\u96A3\\u63A5\\u6642\\u306F1\\u30C0\\u30E1\\u3082\\u4E0E\\u3048\\u308B\\uFF09\\u3002\\u96A3\\u63A5\\u76F8\\u624B\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u306A\\u3089HP6\\u5168\\u56DE\\u5FA9",artPath:"assets/cards/exp02/turmeric_rice.jpg",keywords:["\\u8ABF\\u5408","\\u5909\\u8EAB"]},{id:"spicy_thali",expansionId:"exp02",name:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5BFE\\u8C61\\u306E\\u3044\\u308B\\u6A2A1\\u5217\\uFF08\\u6700\\u59273\\u30DE\\u30B9\\uFF09\\u306E\\u6575\\u5168\\u54E1\\u306B\\u4E00\\u5F8B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/spicy_thali.jpg",keywords:["\\u8ABF\\u5408","\\u7BC4\\u56F2\\u653B\\u6483"]},{id:"second_day_pot",expansionId:"exp02",name:"\\u4E8C\\u65E5\\u76EE\\u306E\\u934B",hp:5,move:"none",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0",artPath:"assets/cards/exp02/second_day_pot.jpg",keywords:["\\u8ABF\\u5408","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"fukujinzuke",expansionId:"exp02",name:"\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41",hp:4,move:"orth",counters:["turmeric_rice","spicy_thali","second_day_pot"],role:"\\u5BFE\\u7B56\\uFF08\\u8ABF\\u5408\\u5168\\u822C\\u30FB\\u96A3\\u63A5\\u5D29\\u3057\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u5BFE\\u8C61\\u304C\\u5473\\u65B9\\u3068\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308B\\u3001\\u307E\\u305F\\u306F\\u8ABF\\u5408\\u6301\\u3061\\u306A\\u3089+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09",artPath:"assets/cards/exp02/fukujinzuke.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"rakkyo",expansionId:"exp02",name:"\\u3089\\u3063\\u304D\\u3087\\u3046\\u3092\\u6700\\u5F8C\\u307E\\u3067\\u6B8B\\u3059\\u4EBA",hp:4,move:"diag",counters:["turmeric_rice","second_day_pot","maap"],role:"\\u5BFE\\u7B56\\uFF08\\u30AB\\u30EC\\u30FC\\u30FB\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u30FB\\u30DE\\u30FC\\u30D7\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u307E\\u305F\\u306FHP6\\u4EE5\\u4E0A\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/rakkyo.jpg",keywords:["\\u7279\\u52B9"]},{id:"hard_rice",expansionId:"exp02",name:"\\u30B9\\u30D7\\u30FC\\u30F3\\u304C\\u66F2\\u304C\\u308B\\u307B\\u3069\\u786C\\u3044\\u7C73",hp:5,move:"orth",counters:["turmeric_rice","spicy_thali","second_day_pot"],role:"\\u5BFE\\u7B56\\uFF08\\u8ABF\\u5408\\u5168\\u822C\\u30FB\\u5BC6\\u7740\\u5C01\\u3058\\uFF09",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u306B\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306F\\u300E\\u8ABF\\u5408\\u300F\\u3092\\u767A\\u52D5\\u3067\\u304D\\u306A\\u3044",artPath:"assets/cards/exp02/hard_rice.jpg",keywords:["\\u8ABF\\u5408\\u5C01\\u3058"]},{id:"free_naan",expansionId:"exp02",name:"\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u7121\\u6599\\u306B\\u91E3\\u3089\\u308C\\u305F\\u5BA2",hp:4,move:"orth",counters:["second_day_pot","turmeric_rice","spicy_thali"],role:"\\u5BFE\\u7B56\\uFF08\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u30FB\\u9663\\u5F62\\u5D29\\u3057\\uFF09",text:"\\u540C\\u5217\\u306E\\u65751\\u4F53\\u3092\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u96A3\\u63A5\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp02/free_naan.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"water_drinker",expansionId:"exp02",name:"\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u3066\\u5473\\u899A\\u304C\\u6B7B\\u3093\\u3060\\u5BA2",hp:4,move:"side",counters:["spicy_thali","turmeric_rice"],role:"\\u5BFE\\u7B56\\uFF08\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u30FB\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5BFE\\u8C61\\u306E\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u30921\\u30BF\\u30FC\\u30F3\\u5C01\\u3058\\u308B",artPath:"assets/cards/exp02/water_drinker.jpg",keywords:["\\u5C01\\u3058"]},{id:"turmeric",expansionId:"exp02",name:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF",hp:5,move:"orth",role:"\\u8ABF\\u5408\\u652F\\u63F4",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u306E\\u300E\\u8ABF\\u5408\\u300F\\u30C0\\u30E1\\u30FC\\u30B8+1",artPath:"assets/cards/exp02/turmeric.jpg",keywords:["\\u8ABF\\u5408"]},{id:"empty_retort",expansionId:"exp02",name:"\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8",hp:4,move:"orth",role:"\\u7A81\\u9032\\u8ABF\\u5408",text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09\\u3002\\u8ABF\\u5408\\uFF1A\\u79FB\\u52D5\\u958B\\u59CB\\u6642\\u306B\\u5473\\u65B9\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308C\\u3070\\u7A81\\u9032\\u30C0\\u30E1\\u30FC\\u30B83",artPath:"assets/cards/exp02/empty_retort.jpg",keywords:["\\u7A81\\u9032","\\u8ABF\\u5408"]},{id:"instant_coffee",expansionId:"exp02",name:"\\u96A0\\u3057\\u5473\\u306E\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC",hp:4,move:"side",role:"\\u62D8\\u675F\\u8ABF\\u5408",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/exp02/instant_coffee.jpg",keywords:["\\u8ABF\\u5408","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"wrong_ratio",expansionId:"exp02",name:"\\u30EB\\u30FC\\u3068\\u3054\\u98EF\\u306E\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF",hp:5,move:"orth",role:"\\u62BC\\u51FA\\u8ABF\\u5408",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0",artPath:"assets/cards/exp02/wrong_ratio.jpg",keywords:["\\u8ABF\\u5408","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"big_naan",expansionId:"exp02",name:"\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\uFF08\\u3067\\u304B\\u3044\\uFF09",hp:5,move:"orth",role:"\\u8010\\u4E45\\u8ABF\\u5408",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u5206\\u306EHP\\u30921\\u56DE\\u5FA9",artPath:"assets/cards/exp02/big_naan.jpg",keywords:["\\u8ABF\\u5408","\\u56DE\\u5FA9"]},{id:"garam_masala",expansionId:"exp02",name:"\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u306E\\u84CB\\u304C\\u5916\\u308C\\u305F\\u77AC\\u9593",hp:3,move:"jump",role:"\\u8DF3\\u8E8D\\u9AD8\\u706B\\u529B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A3\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/garam_masala.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D","\\u8ABF\\u5408"]},{id:"school_corridor",expansionId:"exp02",name:"\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B",hp:4,move:"side",role:"\\u76E4\\u9762\\u8A2D\\u7F6E",text:"\\u7A7A\\u304D\\u30DE\\u30B9\\u306B\\u7F60\\u3002\\u8E0F\\u3093\\u3060\\u6575\\u306F2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/exp02/school_corridor.jpg",keywords:["\\u7F60","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"sweet_lassi",expansionId:"exp02",name:"\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08\\u7518\\u3059\\u304E\\u308B\\uFF09",hp:3,move:"orth",role:"\\u56DE\\u5FA9\\u30FB\\u5F37\\u5316\\u8ABF\\u5408",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+1\\u3002\\u8ABF\\u5408\\uFF1AHP1\\u56DE\\u5FA9\\uFF0B\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+2",artPath:"assets/cards/exp02/sweet_lassi.jpg",keywords:["\\u56DE\\u5FA9","\\u653B\\u6483\\u5F37\\u5316","\\u8ABF\\u5408"]},{id:"burnt_onion",expansionId:"exp02",name:"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E",hp:4,move:"none",role:"\\u53CD\\u5C04\\u58C1",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u304C\\u4FB5\\u98DF\\u4EE5\\u5916\\u3067\\u88AB\\u5F3E\\u6642\\u3001\\u653B\\u6483\\u8005\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u53CD\\u5C04",artPath:"assets/cards/exp02/burnt_onion.jpg",keywords:["\\u53CD\\u5C04"]},{id:"spice_100",expansionId:"exp02",name:"\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100\\u3092\\u983C\\u3093\\u3067\\u7121\\u8A00\\u306B\\u306A\\u308B\\u7537",hp:4,move:"orth",role:"\\u80CC\\u6C34\\u4E2D\\u8DDD\\u96E2",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u81EA\\u5206\\u306E\\u6B8B\\u308AHP\\u304C2\\u4EE5\\u4E0B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/spice_100.jpg"}];var Ke={id:"exp02",name:"\\u7B2C2\\u5F3E \\u30AB\\u30EC\\u30FC\\u7DE8",pieceShape:"kikko",cards:Ot};var jt=[{id:"onomatopoeia_gamer",expansionId:"exp03",name:"\\u64EC\\u97F3\\u3057\\u304B\\u8A00\\u308F\\u306A\\u3044\\u683C\\u30B2\\u30FC\\u30DE\\u30FC",hp:5,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09",artPath:"assets/cards/exp03/onomatopoeia_gamer.jpg",keywords:["\\u9023\\u7E4B"]},{id:"forgotten_combo_finger",expansionId:"exp03",name:"\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u3092\\u899A\\u3048\\u3066\\u3044\\u306A\\u3044\\u6307",hp:5,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A02\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/exp03/forgotten_combo_finger.jpg",keywords:["\\u9023\\u7E4B","\\u62BC\\u3057\\u51FA\\u3057","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"yukkuri_fast",expansionId:"exp03",name:"\\u3086\\u3063\\u304F\\u308A\\u3057\\u3066\\u3044\\u3063\\u3066\\u306D\\uFF08\\u65E9\\u53E3\\uFF09",hp:4,move:"side",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09",artPath:"assets/cards/exp03/yukkuri_fast.jpg",keywords:["\\u9023\\u7E4B"]},{id:"crow_pigeon_turf",expansionId:"exp03",name:"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044",hp:4,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u9023\\u7E4B\\u5168\\u822C\\u30FB\\u5272\\u308A\\u8FBC\\u307F\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u4ED8\\u3051\\u3089\\u308C\\u305F\\u3068\\u304D\\u3001\\u76F4\\u3061\\u306B\\u30DE\\u30FC\\u30AF\\u3092\\u6D88\\u3059",artPath:"assets/cards/exp03/crow_pigeon_turf.jpg",keywords:["\\u30DE\\u30FC\\u30AF\\u89E3\\u9664"]},{id:"bgm_only_listener",expansionId:"exp03",name:"\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA",hp:4,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u9023\\u7E4B\\u5168\\u822C\\u30FB\\u30B3\\u30F3\\u30DC\\u30AB\\u30C3\\u30C8\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u8ECD\\u306E\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u89E3\\u9664\\uFF08\\u89E3\\u9664\\u6210\\u529F\\u6642+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09",artPath:"assets/cards/exp03/bgm_only_listener.jpg",keywords:["\\u30DE\\u30FC\\u30AF\\u89E3\\u9664"]},{id:"dead_button_stick",expansionId:"exp03",name:"\\u30A2\\u30B1\\u30B3\\u30F3\\u306E\\u30DC\\u30BF\\u30F3\\u304C1\\u500B\\u6B7B\\u3093\\u3067\\u308B",hp:3,move:"diag",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u64EC\\u97F3\\u30FB\\u6307\\u30FB\\u65E9\\u53E3\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/dead_button_stick.jpg",keywords:["\\u7279\\u52B9"]},{id:"crouching_mp",expansionId:"exp03",name:"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP",hp:5,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger"],role:"\\u5BFE\\u7B56\\uFF08\\u64EC\\u97F3\\u30FB\\u6307\\u30FB\\u66B4\\u308C\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306E\\u5BFE\\u8C61\\u306B\\u306A\\u3063\\u305F\\u3068\\u304D\\u3001\\u653B\\u6483\\u8005\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3059",artPath:"assets/cards/exp03/crouching_mp.jpg",keywords:["\\u53CD\\u6483"]},{id:"corner_freeze",expansionId:"exp03",name:"\\u753B\\u9762\\u7AEF\\u3067\\u56FA\\u307E\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593",hp:4,move:"side",counters:["yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u65E9\\u53E3\\u30FB\\u9060\\u8DDD\\u96E2\\u59CB\\u52D5\\uFF09",text:"\\u540C\\u52172\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u3092\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u96A3\\u63A5\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp03/corner_freeze.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"misunderstood_okizeme",expansionId:"exp03",name:"\\u8D77\\u304D\\u653B\\u3081\\u306E\\u6982\\u5FF5\\u3092\\u8AA4\\u89E3\\u3057\\u3066\\u3044\\u308B\\u5BA2",hp:5,move:"orth",role:"\\u7A81\\u9032\\u59CB\\u52D5",text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp03/misunderstood_okizeme.jpg",keywords:["\\u7A81\\u9032"]},{id:"one_frame_chance",expansionId:"exp03",name:"1\\u30D5\\u30EC\\u30FC\\u30E0\\u3060\\u3051\\u898B\\u3048\\u305F\\u52DD\\u6A5F",hp:3,move:"jump",role:"\\u8DF3\\u8E8D\\u9023\\u7E4B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09",artPath:"assets/cards/exp03/one_frame_chance.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D","\\u9023\\u7E4B"]},{id:"jab_spam_man",expansionId:"exp03",name:"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\u3067\\u52DD\\u3064\\u7537",hp:5,move:"orth",role:"\\u8FD1\\u63A5\\u6A19\\u6E96",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/jab_spam_man.jpg"},{id:"unblockable_claim",expansionId:"exp03",name:"\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\uFF08\\u81EA\\u79F0\\uFF09",hp:4,move:"orth",role:"\\u62BC\\u51FA\\u9023\\u7E4B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u3055\\u3089\\u306B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09",artPath:"assets/cards/exp03/unblockable_claim.jpg",keywords:["\\u9023\\u7E4B","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"bad_footsies",expansionId:"exp03",name:"\\u5DEE\\u3057\\u5408\\u3044\\u306E\\u8DDD\\u96E2\\u611F\\u304C\\u30D0\\u30B0\\u3063\\u3066\\u308B\\u4EBA",hp:4,move:"side",role:"\\u659C\\u3081\\u9060\\u8DDD\\u96E2",text:"\\u659C\\u3081\\u524D2\\u30DE\\u30B9\\u5148\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/bad_footsies.jpg"},{id:"failed_throw_tech",expansionId:"exp03",name:"\\u6295\\u3052\\u629C\\u3051\\u306B\\u5931\\u6557\\u3057\\u305F\\u53F3\\u624B",hp:4,move:"orth",role:"\\u62D8\\u675F\\u7279\\u52B9",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u72B6\\u614B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/failed_throw_tech.jpg",keywords:["\\u7279\\u52B9"]},{id:"cabinet_ashtray",expansionId:"exp03",name:"\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF",hp:6,move:"none",role:"\\u9AD8\\u8010\\u4E45\\u56FA\\u5B9A\\u7832\\u53F0",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/cabinet_ashtray.jpg"},{id:"lever_mash_time",expansionId:"exp03",name:"\\u30EC\\u30D0\\u30FC\\u3092\\u30AC\\u30C1\\u30E3\\u30AC\\u30C1\\u30E3\\u3059\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593",hp:4,move:"orth",role:"\\u4F4D\\u7F6E\\u5165\\u66FF\\u59CB\\u52D5",text:"\\u5473\\u65B91\\u4F53\\u3068\\u4F4D\\u7F6E\\u3092\\u5165\\u308C\\u66FF\\u3048\\u3001\\u79FB\\u52D5\\u5148\\u3067\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/lever_mash_time.jpg",keywords:["\\u4F4D\\u7F6E\\u5165\\u308C\\u66FF\\u3048"]},{id:"chair_scrape_sound",expansionId:"exp03",name:"\\u8CA0\\u3051\\u305F\\u3042\\u3068\\u306B\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3",hp:4,move:"orth",role:"\\u9060\\u8DDD\\u96E2\\u62BC\\u51FA",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/exp03/chair_scrape_sound.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"coin_stack_spectator",expansionId:"exp03",name:"100\\u5186\\u7389\\u3092\\u7A4D\\u3080\\u3060\\u3051\\u306E\\u898B\\u5B66\\u52E2",hp:3,move:"orth",role:"\\u56DE\\u5FA9\\u652F\\u63F4",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9",artPath:"assets/cards/exp03/coin_stack_spectator.jpg",keywords:["\\u56DE\\u5FA9"]}];var Ze={id:"exp03",name:"\\u7B2C3\\u5F3E \\u683C\\u30B2\\u30FC\\u7DE8",pieceShape:"kifuda",cards:jt};var qe=new Map,Gt=new Map,pt=null;function ht(e){pt=e}function gt(e){qe.set(e.id,e);for(let r of e.cards)Gt.set(r.id,r)}gt(ze);gt(Ke);gt(Ze);var Je=[{id:"exp01",order:1,badge:"\\u7B2C1\\u5F3E",shortName:"\\u57FA\\u672C",title:"\\u7B2C1\\u5F3E\\uFF1A\\u57FA\\u672C",subtitle:"\\u5BBF\\u5834\\u756A\\u4ED8\\u30FB\\u57FA\\u672C\\u30BB\\u30C3\\u30C8",implemented:!0,cardCount:ze.cards.length,pieceShape:ze.pieceShape},{id:"exp02",order:2,badge:"\\u7B2C2\\u5F3E",shortName:"\\u30AB\\u30EC\\u30FC\\u7DE8",title:"\\u30AB\\u30EC\\u30FC\\u7DE8\\u300E\\u30AB\\u30EC\\u30FC\\u306B\\u306A\\u308C\\u3070\\u8A71\\u306F\\u5225\\u300F",subtitle:"\\u30AB\\u30EC\\u30FC\\u306B\\u306A\\u308C\\u3070\\u8A71\\u306F\\u5225",implemented:!0,cardCount:Ke.cards.length,pieceShape:Ke.pieceShape},{id:"exp03",order:3,badge:"\\u7B2C3\\u5F3E",shortName:"\\u683C\\u30B2\\u30FC\\u7DE8",title:"\\u683C\\u30B2\\u30FC\\u7DE8\\u300E\\u9023\\u7E4B\\u306E\\u7A3D\\u53E4\\u5834 \\u2014 COMBO DOJO\\u300F",subtitle:"\\u9023\\u7E4B\\u306E\\u7A3D\\u53E4\\u5834",implemented:!0,cardCount:Ze.cards.length,pieceShape:Ze.pieceShape},...[4,5,6,7,8,9].map(e=>({id:`exp0${e}`,order:e,badge:`\\u7B2C${e}\\u5F3E`,shortName:"\\u4ED5\\u8FBC\\u307F\\u4E2D",title:`\\u7B2C${e}\\u5F3E\\uFF08\\u4ED5\\u8FBC\\u307F\\u4E2D\\uFF09`,subtitle:"\\u4ED5\\u8FBC\\u307F\\u4E2D",implemented:!1,cardCount:0}))];function Nt(){return[...qe.values()]}function Pe(e){if(!Array.isArray(e)||e.length===0)return["exp01"];let r=new Set(e.filter(t=>qe.has(t)));if(r.size===0)return["exp01"];let o=[];for(let t of Je)r.has(t.id)&&o.push(t.id);for(let t of r)o.includes(t)||o.push(t);return o.length>0?o:["exp01"]}function Qe(e){let r=qe.get(e);if(!r)throw new Error(`Unknown expansion: ${e}`);return r}function We(e=["exp01"]){let r=[];for(let o of e)for(let t of Qe(o).cards)r.push(pt?.get(t.id)??t);return r}function b(e){let r=pt?.get(e);if(r)return r;let o=Gt.get(e);if(!o)throw new Error(`Unknown card: ${e}`);return o}function le(e){let r=e+1831565813|0,o=Math.imul(r^r>>>15,1|r);return o=o+Math.imul(o^o>>>7,61|o)^o,[((o^o>>>14)>>>0)/4294967296,r]}function yt(){return(Math.floor(Math.random()*4294967295)^Date.now())>>>0}var _e=2,pe={id:"standard",boardW:3,boardH:5,poolSize:9,picksPerSide:3,initialPlaced:2,reserveCount:1,killsToWin:3,maxThreatsInPool:2,counterBudgetByThreats:[0,2,3],countersPerThreat:2,erosionSchedule:[{startRound:12,scope:1,damage:1},{startRound:14,scope:2,damage:1},{startRound:16,scope:"all",damage:1},{startRound:18,scope:"all",damage:2}],maxTurnCount:200};function kr(e=50){let r=Math.max(1,Math.round(e/2));return{id:`big_match_${e}t`,boardW:7,boardH:7,poolSize:15,picksPerSide:5,initialPlaced:3,reserveCount:2,killsToWin:5,maxThreatsInPool:3,counterBudgetByThreats:[0,2,4,5],countersPerThreat:2,erosionSchedule:[{startRound:r,scope:1,damage:1},{startRound:r+2,scope:2,damage:1},{startRound:r+4,scope:3,damage:1},{startRound:r+6,scope:"all",damage:1},{startRound:r+8,scope:"all",damage:2}],maxTurnCount:300}}var Cr=kr(50);function Y(e){return e?.format??pe}function J(e){let r=e?.format?.expansionVersions?.exp02;return r==="v0.2"||r==="v0.3"||r==="v0.3.1"||r==="v0.3.2"?r:"v0.3.2"}function Z(e){let r=e?.format?.expansionVersions?.exp03;return r==="v0.1"||r==="v0.3"||r==="v0.3.1"||r==="v0.3.2"?r:"v0.3.2"}function ye(e){return Math.floor(Y(e).boardH/2)}function he(e,r){return Y(e).reserveCount>1?e.reserves?e.reserves[r]:e.reserve[r]?[e.reserve[r]]:[]:e.reserve[r]?[e.reserve[r]]:[]}function Ce(e,r,o=pe){return e>=0&&e<o.boardW&&r>=0&&r<o.boardH}function M(e,r){return Math.abs(e.x-r.x)+Math.abs(e.y-r.y)}function q(e){return e==="A"?-1:1}function et(e,r=pe){return e==="A"?r.boardH-1:0}function F(e){return e==="A"?"B":"A"}function se(e,r,o){return e.units.find(t=>t.hp>0&&t.x===r&&t.y===o)}function V(e,r){return e.units.filter(o=>o.hp>0&&(!r||o.side===r))}function He(e=pe){return e.erosionSchedule[0]?.startRound??12}function Yt(e=pe){return e.erosionSchedule[e.erosionSchedule.length-1]?.startRound??18}function Xt(e,r=pe){for(let o=0;o<r.erosionSchedule.length;o++)if(r.erosionSchedule[o].startRound===e)return!0;return!1}function bt(e,r=pe){let o=0;for(let t=0;t<r.erosionSchedule.length;t++){let d=r.erosionSchedule[t];e>=d.startRound&&d.damage>o&&(o=d.damage)}return o}function te(e,r,o,t=pe){let d=0,g=t.boardH;for(let u=0;u<t.erosionSchedule.length;u++){let p=t.erosionSchedule[u];if(e<p.startRound)continue;(p.scope==="all"||o<p.scope||o>=g-p.scope)&&p.damage>d&&(d=p.damage)}return d}function $e(e,r){if(r.moveLock>0||r.hp<=0)return[];let o=Y(e),t=b(r.cardId).move,d=[],u={orth:[[1,0],[-1,0],[0,1],[0,-1]],side:[[1,0],[-1,0]],diag:[[1,1],[1,-1],[-1,1],[-1,-1]],none:[]}[t];if(u)for(let[p,c]of u){let f=r.x+p,y=r.y+c;Ce(f,y,o)&&!se(e,f,y)&&d.push({x:f,y})}else if(t==="warp")for(let p=0;p<o.boardH;p++)for(let c=0;c<o.boardW;c++)!se(e,c,p)&&!(c===r.x&&p===r.y)&&d.push({x:c,y:p});else if(t==="jump")for(let p=0;p<o.boardH;p++)for(let c=0;c<o.boardW;c++)M(r,{x:c,y:p})===2&&!se(e,c,p)&&d.push({x:c,y:p});return d}function zt(e){return{x:e.x,y:e.y+q(e.side)}}var _r=new Set(["turmeric_rice","spicy_thali","second_day_pot","empty_retort","instant_coffee","wrong_ratio","big_naan","garam_masala","sweet_lassi"]);function O(e){return _r.has(e)}function X(e){return e.sealed>0||(e.buffSealed??0)>0}function Se(e,r,o,t){return V(e,F(r)).some(d=>d.cardId==="hard_rice"&&!X(d)&&M({x:o,y:t},d)===1)}function tt(e,r,o,t){return r.hp<=0||r.sealed>0||(r.buffSealed??0)>0||Se(e,r.side,o,t)?!1:V(e,r.side).some(d=>d.uid!==r.uid&&M({x:o,y:t},d)===1)}function j(e,r){return tt(e,r,r.x,r.y)}function Ie(e,r,o,t){return V(e,r.side).some(d=>d.uid!==r.uid&&d.cardId==="turmeric"&&M({x:o,y:t},d)===1)}function Q(e,r,o,t){return V(e,r.side).some(d=>d.uid!==r.uid&&d.cardId==="turmeric"&&!X(d)&&M({x:o,y:t},d)===1)?1:0}function Kt(e,r){return V(e,r.side).some(o=>o.uid!==r.uid&&o.cardId==="burnt_onion"&&!X(o)&&M(r,o)===1)}var Sr=new Set(["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast","one_frame_chance","unblockable_claim"]);function W(e){return Sr.has(e)}function ae(e,r){return e.turnSide===r?!!e.comboBlockedActive?.[r]:!!e.comboBlockedNext?.[r]}function oe(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||!W(r.cardId)||r.sealed>0||(r.buffSealed??0)>0||ae(e,r.side))return!1;let t=e.comboState?.[r.side];return!t||t.initiatorUid===r.uid?!1:t.targetUids.includes(o.uid)}function Zt(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||!W(r.cardId)||r.sealed>0||(r.buffSealed??0)>0||!ae(e,r.side))return!1;let t=e.comboState?.[r.side];return!t||t.initiatorUid===r.uid?!1:t.targetUids.includes(o.uid)}function xt(e,r,o){let t=e.comboState?.[r];return!t||!t.targetUids.includes(o)?!1:V(e,F(r)).some(d=>d.uid===o)}function Le(e,r){let o=e.comboState?.[r];return!o||ae(e,r)?[]:V(e,r).filter(t=>t.uid!==o.initiatorUid&&W(t.cardId)&&t.sealed===0&&(t.buffSealed??0)===0)}function ve(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||r.sealed>0)return!1;if(Z(e)==="v0.1"){let d=zt(r),g=o.x===d.x&&o.y===d.y;switch(r.cardId){case"onomatopoeia_gamer":case"crow_pigeon_turf":case"dead_button_stick":case"one_frame_chance":case"unblockable_claim":case"failed_throw_tech":return g;case"forgotten_combo_finger":case"crouching_mp":case"jab_spam_man":return M(r,o)===1;case"yukkuri_fast":case"bgm_only_listener":case"chair_scrape_sound":return M(r,o)<=2;case"corner_freeze":return o.x===r.x&&Math.abs(o.y-r.y)>=1&&Math.abs(o.y-r.y)<=2;case"bad_footsies":return Math.abs(o.x-r.x)===2&&o.y===r.y+2*q(r.side);case"cabinet_ashtray":{let u=(o.y-r.y)*q(r.side);return o.x===r.x&&u>=1&&u<=2}default:return Ve(e,r).some(u=>u.type==="ACTIVE"&&(u.targetUid===o.uid||u.secondaryTargetUid===o.uid))}}switch(r.cardId){case"onomatopoeia_gamer":case"forgotten_combo_finger":case"yukkuri_fast":case"crow_pigeon_turf":case"bgm_only_listener":case"dead_button_stick":case"crouching_mp":case"one_frame_chance":case"unblockable_claim":case"failed_throw_tech":case"chair_scrape_sound":return M(r,o)<=2;case"jab_spam_man":return M(r,o)===1;case"corner_freeze":return o.x===r.x&&Math.abs(o.y-r.y)>=1&&Math.abs(o.y-r.y)<=2;case"bad_footsies":return Math.abs(o.x-r.x)===2&&o.y===r.y+2*q(r.side);case"cabinet_ashtray":{let d=(o.y-r.y)*q(r.side);return o.x===r.x&&d>=1&&d<=2}default:return Ve(e,r).some(d=>d.type==="ACTIVE"&&(d.targetUid===o.uid||d.secondaryTargetUid===o.uid))}}function Ve(e,r){if(r.hp<=0)return[];let o=[],t=b(r.cardId),d=V(e,F(r.side)),g=V(e,r.side);for(let n of $e(e,r))o.push({type:"MOVE",uid:r.uid,x:n.x,y:n.y,label:`\\u300C${t.name}\\u300D\\u79FB\\u52D5 \\u2192 (${n.x+1},${n.y+1})`});if(r.sealed>0)return o;let u=Y(e),p=zt(r),c=Ce(p.x,p.y,u)?se(e,p.x,p.y):void 0,f=c&&c.side!==r.side?c:void 0,y=d.filter(n=>M(r,n)===1);switch(r.cardId){case"maap":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30DE\\u30FC\\u30D7: \\u524D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057"});break;case"sasaki":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"ham":if(!r.charged)o.push({type:"ACTIVE",uid:r.uid,x:r.x,y:r.y,label:"\\u751F\\u30CF\\u30FC\\u30E0: \\u30C1\\u30E3\\u30FC\\u30B8"});else for(let n of d.filter(s=>{let a=M(r,s);return a>=3&&a<=4}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u751F\\u30CF\\u30FC\\u30E0: \\u300C${b(n.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"soutou":if(f){let n=f.hp>=6?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:`\\u76F8\\u5F53\\u8001: \\u524D\\u306B${n}\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"wani":for(let n of d.filter(s=>s.x===r.x||M(r,s)===1)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"kekkai":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u5BBF\\u306E\\u7D50\\u754C: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"sokudo":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u79D2\\u901F\\u306E\\u4F55\\u304B: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"kisei":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5C01\\u3058`});break;case"karaage":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"neko":for(let n of $e(e,r))for(let s of d)Math.abs(s.x-n.x)+Math.abs(s.y-n.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:n.x,y:n.y,label:`\\u732B\\u30D1\\u30F3\\u30C1\\u7A81\\u9032: (${n.x+1},${n.y+1})\\u304B\\u3089\\u300C${b(s.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"uyu":for(let n of[-2,2]){let s=r.x+n,a=r.y+2*q(r.side);if(Ce(s,a,u)){let i=se(e,s,a);i&&i.side!==r.side&&o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u3046\\u309B\\u3085\\u309B: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}break;case"celebu":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30BB\\u30EC\\u30D6\\u5A5A\\u30BF\\u30FC\\u30DE\\u30FC: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057"});break;case"nafuda":for(let n of V(e).filter(s=>s.uid!==r.uid)){let s=n.side!==r.side?"\\uFF081\\u30C0\\u30E1\\uFF09":"\\uFF081\\u56DE\\u5FA9\\uFF09";o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u5165\\u66FF${s}`})}break;case"ori":for(let n=0;n<u.boardH;n++)for(let s=0;s<u.boardW;s++)!se(e,s,n)&&!e.traps.some(a=>a.x===s&&a.y===n)&&o.push({type:"ACTIVE",uid:r.uid,x:s,y:n,label:`\\u3086\\u8650\\u306E\\u6ABB: (${s+1},${n+1})\\u306B\\u7F60\\u3092\\u7F6E\\u304F`});break;case"doctor":for(let n of g.filter(s=>s.uid!==r.uid&&s.hp<s.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30C9\\u30AF\\u30BF\\u30FC\\u30E0: \\u300C${b(n.cardId).name}\\u300D\\u30922\\u56DE\\u5FA9`});break;case"taakaku":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30BF\\u30FC\\u89D2: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"ishi":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u77F3: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"dangan":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38: \\u524D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"turmeric_rice":{let n=J(e);if(r.isCurry){let s=n==="v0.2"?y:d.filter(a=>M(r,a)<=2);for(let a of s){let i=M(r,a)===1?3:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u30AB\\u30EC\\u30FC: \\u300C${b(a.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(y.length>0)for(let i of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${1+a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB`:`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});else s&&o.push({type:"ACTIVE",uid:r.uid,x:r.x,y:r.y,label:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u3010\\u8ABF\\u5408\\u3011: \\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB"})}break}case"spicy_thali":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2")if(s){let i=d.filter(l=>l.y===p.y&&Math.abs(l.x-p.x)<=1);if(i.length>0){let l=f??i[0];o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:p.x,y:p.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u524D\\u6A2A3\\u30DE\\u30B9\\u306B${3+a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08${i.length}\\u4F53\\uFF09`})}}else f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC: \\u300C${b(f.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});else for(let i of d.filter(l=>M(r,l)<=2))if(s){let l=d.filter(x=>x.y===i.y).length,m=(n==="v0.3"?3:2)+a,k=2+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n==="v0.3"?`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${m}\\u30C0\\u30E1\\uFF0B\\u540C\\u5217\\u4ED6${k}\\u30C0\\u30E1\\uFF08${l}\\u4F53\\uFF09`:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306E\\u6A2A\\u5217\\u5168\\u54E1\\u306B\\u4E00\\u5F8B${k}\\u30C0\\u30E1\\uFF08${l}\\u4F53\\uFF09`})}else o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"second_day_pot":{let n=j(e,r),a=2+(n?Q(e,r,r.x,r.y):0);for(let i of d.filter(l=>{let m=(l.y-r.y)*q(r.side);return l.x===r.x&&m>=1&&m<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n?`\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`:`\\u4E8C\\u65E5\\u76EE\\u306E\\u934B: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"fukujinzuke":{let n=J(e);for(let s of d.filter(a=>M(r,a)<=2)){let i=(n==="v0.2"?M(r,s)===1||O(s.cardId):V(e,s.side).some(l=>l.uid!==s.uid&&M(s,l)===1)||O(s.cardId))?2:1;o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:s.x,y:s.y,label:`\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41: \\u300C${b(s.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"rakkyo":{let s=J(e)==="v0.2"?y:d.filter(a=>M(r,a)<=2);for(let a of s){let i=a.isCurry||a.hp>=6?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u3089\\u3063\\u304D\\u3087\\u3046: \\u300C${b(a.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"hard_rice":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u786C\\u3044\\u7C73: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"free_naan":for(let n of d.filter(s=>s.x===r.x||M(r,s)===1)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u5BA2: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u5BA2: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"water_drinker":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u305F\\u5BA2: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u5C01\\u3058`});break;case"turmeric":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"empty_retort":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;for(let i of $e(e,r)){let l=n==="v0.2"?tt(e,r,i.x,i.y):s,m=l?n==="v0.2"?Q(e,r,i.x,i.y):a:0,k=(l?3:1)+m;for(let x of d)Math.abs(x.x-i.x)+Math.abs(x.y-i.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:x.uid,x:i.x,y:i.y,label:l?`\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8\\u3010\\u8ABF\\u5408\\u3011\\u7A81\\u9032: (${i.x+1},${i.y+1})\\u304B\\u3089\\u300C${b(x.cardId).name}\\u300D\\u306B${k}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032: (${i.x+1},${i.y+1})\\u304B\\u3089\\u300C${b(x.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"instant_coffee":{let n=j(e,r),s=n?Q(e,r,r.x,r.y):0,a=(n?2:1)+s;for(let i of d.filter(l=>M(r,l)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n?`\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF`:`\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"wrong_ratio":{let n=J(e),s=j(e,r),i=2+(s?Q(e,r,r.x,r.y):0),l=n==="v0.2"?y:d.filter(m=>{let k=(m.y-r.y)*q(r.side);return m.x===r.x&&k>=1&&k<=2});for(let m of l)o.push({type:"ACTIVE",uid:r.uid,targetUid:m.uid,x:m.x,y:m.y,label:s?`\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(m.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`:`\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF: \\u300C${b(m.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"big_naan":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2"){if(f){let i=2+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:s?`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(f.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EAHP1\\u56DE\\u5FA9`:`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3: \\u300C${b(f.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let i=(s?2:1)+a;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:s?`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EAHP1\\u56DE\\u5FA9`:`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"garam_masala":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2"){if(f){let i=(s?4:3)+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:s?`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(f.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9: \\u300C${b(f.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let i=(s?3:2)+a;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:s?`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9: \\u300C${b(l.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"school_corridor":for(let n=0;n<u.boardH;n++)for(let s=0;s<u.boardW;s++)!se(e,s,n)&&!e.traps.some(a=>a.x===s&&a.y===n)&&o.push({type:"ACTIVE",uid:r.uid,x:s,y:n,label:`\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B: (${s+1},${n+1})\\u306B\\u7F60\\u3092\\u7F6E\\u304F`});break;case"sweet_lassi":{let n=J(e),s=j(e,r);if(n==="v0.2"){let a=s?3:2;for(let i of g.filter(l=>l.uid!==r.uid&&l.hp<l.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30E9\\u30C3\\u30B7\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u3092${a}\\u56DE\\u5FA9`:`\\u30E9\\u30C3\\u30B7\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u3092${a}\\u56DE\\u5FA9`})}else{let a=s?2:1;for(let i of g.filter(l=>l.uid!==r.uid&&(l.hp<l.maxhp||(l.nextAtkBonus??0)<a)))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30E9\\u30C3\\u30B7\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+2`:`\\u30E9\\u30C3\\u30B7\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+1`})}break}case"burnt_onion":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"spice_100":{let n=J(e),s=r.hp<=2?3:2,a=n==="v0.2"?y:d.filter(i=>M(r,i)<=2);for(let i of a)o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100: \\u300C${b(i.cardId).name}\\u300D\\u306B${s}\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"onomatopoeia_gamer":{let s=Z(e)==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s){let i=oe(e,r,a),l=i?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:i?`\\u64EC\\u97F3\\u683C\\u30B2\\u30FC\\u30DE\\u30FC\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(a.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u64EC\\u97F3\\u683C\\u30B2\\u30FC\\u30DE\\u30FC: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"forgotten_combo_finger":{let n=Z(e),s=n==="v0.1"?y:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?2:3;for(let i of s){let l=oe(e,r,i);o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u6307\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF`:`\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u6307: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"yukkuri_fast":{let n=Z(e);for(let s of d.filter(a=>M(r,a)<=2)){let a=oe(e,r,s);o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:s.x,y:s.y,label:a?n==="v0.1"?`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(s.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA1\\u56DE\\u5FA9`:`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(s.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09: \\u300C${b(s.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"crow_pigeon_turf":{let s=Z(e)==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"bgm_only_listener":{let n=Z(e),s=e.comboState?.[F(r.side)],a=!!(s&&s.targetUids.some(l=>g.some(m=>m.uid===l))),i=n==="v0.1"?1:a?2:1;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:n==="v0.1"?`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8`:a?`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u8ECD\\u30DE\\u30FC\\u30AF\\u89E3\\u9664`:`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"dead_button_stick":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"||n==="v0.3"?4:3;for(let i of s){let l=W(i.cardId)?a:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u30DC\\u30BF\\u30F3\\u6B7B\\u30A2\\u30B1\\u30B3\\u30F3: \\u300C${b(i.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"crouching_mp":{let s=Z(e)==="v0.1"?y:d.filter(a=>M(r,a)<=2);for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u3057\\u3083\\u304C\\u307F\\u4E2DP: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"corner_freeze":for(let n of d.filter(s=>s.x===r.x&&Math.abs(s.y-r.y)>=1&&Math.abs(s.y-r.y)<=2)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u753B\\u9762\\u7AEF\\u56FA\\u307E\\u308A: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u753B\\u9762\\u7AEF\\u56FA\\u307E\\u308A: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"misunderstood_okizeme":for(let n of $e(e,r))for(let s of d)Math.abs(s.x-n.x)+Math.abs(s.y-n.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:n.x,y:n.y,label:`\\u8D77\\u304D\\u653B\\u3081\\u8AA4\\u89E3\\u5BA2\\u7A81\\u9032: (${n.x+1},${n.y+1})\\u304B\\u3089\\u300C${b(s.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"one_frame_chance":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?3:4;for(let i of s){let l=oe(e,r,i),m=l?a:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`1\\u30D5\\u30EC\\u306E\\u52DD\\u6A5F\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${m}\\u30C0\\u30E1\\u30FC\\u30B8`:`1\\u30D5\\u30EC\\u306E\\u52DD\\u6A5F: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"jab_spam_man":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"unblockable_claim":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?1:2;for(let i of s){let l=oe(e,r,i);o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B2\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057`:`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"bad_footsies":for(let n of[-2,2]){let s=r.x+n,a=r.y+2*q(r.side);if(Ce(s,a,u)){let i=se(e,s,a);i&&i.side!==r.side&&o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u8DDD\\u96E2\\u611F\\u30D0\\u30B0: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}break;case"failed_throw_tech":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s){let l=a.moveLock>0||n==="v0.3"&&xt(e,r.side,a.uid)?3:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u6295\\u3052\\u629C\\u3051\\u5931\\u6557\\u53F3\\u624B: \\u300C${b(a.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"cabinet_ashtray":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"lever_mash_time":for(let n of g.filter(s=>s.uid!==r.uid)){let s=d.filter(a=>M(n,a)===1);if(s.length===0)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u4F4D\\u7F6E\\u5165\\u66FF`});else for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,secondaryTargetUid:a.uid,x:n.x,y:n.y,label:`\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u5165\\u66FF\\u2192\\u300C${b(a.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"chair_scrape_sound":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`});break;case"coin_stack_spectator":for(let n of g.filter(s=>s.uid!==r.uid&&s.hp<s.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`100\\u5186\\u7389\\u898B\\u5B66\\u52E2: \\u300C${b(n.cardId).name}\\u300D\\u30922\\u56DE\\u5FA9`});break}return o}function Ir(e,r){if(e.phase!=="battle"||he(e,r).length===0)return[];let o=Y(e),t=et(r,o),d=[];for(let g=0;g<o.boardW;g++)se(e,g,t)||d.push({x:g,y:t});return d}function Ar(e,r){let o=he(e,r);if(o.length===0)return[];let t=Ir(e,r);if(t.length===0)return[];let d=[];for(let g of o){let u=b(g);for(let p of t)d.push({type:"DEPLOY",cardId:g,x:p.x,y:p.y,label:`\\u63A7\\u3048\\u51FA\\u6483: \\u300C${u.name}\\u300D\\u2192 (${p.x+1},${p.y+1})`})}return d}function be(e,r){let o=[];for(let t of V(e,r))o.push(...Ve(e,t));return o.push(...Ar(e,r)),e.passes[r]<2&&o.push({type:"PASS",forced:!1,label:"\\u4EFB\\u610F\\u30D1\\u30B9"}),o.length===0&&o.push({type:"PASS",forced:!0,label:"\\u5F37\\u5236\\u30D1\\u30B9"}),o}function kt(e){return{...e,expansionIds:[...e.expansionIds],initialPool:[...e.initialPool],pool:[...e.pool],picks:{A:[...e.picks.A],B:[...e.picks.B]},reserve:{...e.reserve},reserves:e.reserves?{A:[...e.reserves.A],B:[...e.reserves.B]}:void 0,units:e.units.map(r=>({...r})),traps:e.traps.map(r=>({...r})),passes:{...e.passes},kills:{...e.kills},log:[...e.log],lastEvents:[],comboState:{A:e.comboState?.A?{...e.comboState.A,targetUids:[...e.comboState.A.targetUids]}:null,B:e.comboState?.B?{...e.comboState.B,targetUids:[...e.comboState.B.targetUids]}:null},comboBlockedActive:{A:!!e.comboBlockedActive?.A,B:!!e.comboBlockedActive?.B},comboBlockedNext:{A:!!e.comboBlockedNext?.A,B:!!e.comboBlockedNext?.B},comboChain:{A:e.comboChain?.A??0,B:e.comboChain?.B??0},stats:{karaageHits:e.stats?.karaageHits??0,nekoHits:e.stats?.nekoHits??0,chougouCount:e.stats?.chougouCount??0,curryTransformCount:e.stats?.curryTransformCount??0,comboCount:e.stats?.comboCount??0,comboResetCount:e.stats?.comboResetCount??0,comboCrowBlocks:e.stats?.comboCrowBlocks??0,comboCounterHits:e.stats?.comboCounterHits??0}}}function vr(e,r,o,t=pe){let d=We(e),g=o,u=()=>{let[f,y]=le(g);return g=y,f},p=[],c=0;do{let f=d.map(y=>y.id);for(let y=f.length-1;y>0;y--){let n=Math.floor(u()*(y+1)),s=f[y];f[y]=f[n],f[n]=s}p=f.slice(0,Math.min(t.poolSize,f.length)),c++}while(c<200&&r==="competitive"&&p.filter(f=>b(f).threat).length>t.maxThreatsInPool);if(r==="competitive"){let f=d.filter(a=>a.threat&&p.includes(a.id)),y=t.counterBudgetByThreats,n=y[f.length]??y[y.length-1]??0,s=e.length===1&&e[0]==="exp01";for(let a of f){if(n<=0)break;let i=d.filter(m=>(m.counters||[]).includes(a.id)).map(m=>m.id);if(!s&&i.length>1)for(let m=i.length-1;m>0;m--){let k=Math.floor(u()*(m+1)),x=i[m];i[m]=i[k],i[k]=x}let l=i.filter(m=>p.includes(m)).length;for(let m of i){if(l>=t.countersPerThreat||n<=0)break;if(p.includes(m))continue;let k=p.filter(D=>!b(D).threat&&!(b(D).counters||[]).length);if(!k.length)break;let x=Math.floor(u()*k.length);p[p.indexOf(k[x])]=m,l++,n--}}}return{pool:p,rngState:g}}function Ct(e={}){let r=e.mode??"cpu",o=e.lottery??"competitive",t=e.format??pe,d=e.killsToWin??t.killsToWin,g=Pe(e.expansionIds),u=e.seed??yt(),[p,c]=le(u);u=c;let f=e.battleFirst??F(p<.5?"A":"B"),y=F(f),n;if(e.fixedPool&&e.fixedPool.length===t.poolSize)n=[...e.fixedPool];else{let x=vr(g,o,u,t);n=x.pool,u=x.rngState}let s=!!(e.fixedCpuPicks&&e.fixedCpuPicks.length===t.picksPerSide),a=s?[...e.fixedCpuPicks]:[],i=s?"A":y,l=x=>r==="online"?x==="A"?"\\u30DB\\u30B9\\u30C8":"\\u30B2\\u30B9\\u30C8":r==="cpu"?x==="A"?"\\u3042\\u306A\\u305F":"CPU":x,m=l(y),k=l(f);return{phase:"draft",mode:r,lottery:o,killsToWin:d,format:t,expansionIds:g,initialPool:[...n],pool:[...n],picks:{A:[],B:a},draftFirst:y,pickTurn:i,battleFirst:f,placeTurn:null,reserve:{A:null,B:null},reserves:{A:[],B:[]},units:[],traps:[],turnSide:null,round:1,turnCount:0,passes:{A:0,B:0},kills:{A:0,B:0},winner:null,winReason:null,winDetail:null,log:[`\\u30C9\\u30E9\\u30D5\\u30C8\\u5148\\u624B: ${m}\\uFF08\\u30D0\\u30C8\\u30EB\\u5F8C\\u653B\\uFF09\\uFF0F\\u30D0\\u30C8\\u30EB\\u5148\\u653B: ${k}`],lastEvents:[],rngState:u,nextUid:1,comboState:{A:null,B:null},comboBlockedActive:{A:!1,B:!1},comboBlockedNext:{A:!1,B:!1},comboChain:{A:0,B:0},stats:{karaageHits:0,nekoHits:0,chougouCount:0,curryTransformCount:0,comboCount:0,comboResetCount:0,comboCrowBlocks:0,comboCounterHits:0}}}function Ee(e,r){return e.mode==="online"?r==="A"?"\\u30DB\\u30B9\\u30C8":"\\u30B2\\u30B9\\u30C8":e.mode==="cpu"?r==="A"?"\\u3042\\u306A\\u305F":"CPU":r}function Te(e,r){if(r)return e.units.find(o=>o.uid===r&&o.hp>0)}function ne(e){return e.isCurry?"\\u30AB\\u30EC\\u30FC":b(e.cardId).name}function Me(e,r,o,t,d={}){if(r.hp<=0||o<=0)return 0;if((d.passive||d.aoe)&&V(e,r.side).find(n=>n.cardId==="kekkai"&&n.uid!==r.uid&&n.x===r.x&&!X(n)))return e.log.push(`\\u300C\\u5BBF\\u306E\\u7D50\\u754C\\u300D\\u304C\\u300C${ne(r)}\\u300D\\u3092\\u5B88\\u3063\\u305F`),e.lastEvents.push({type:"kekkai_block",uid:r.uid,cardId:r.cardId}),0;let g=J(e),u=Z(e),p=o;if(g==="v0.2"&&!d.isErosion&&Kt(e,r)&&(p=Math.max(0,p-1),p===0))return e.log.push(`\\u300C\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\u300D\\u304C\\u300C${ne(r)}\\u300D\\u306E\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u8EFD\\u6E1B\\u3057\\u305F`),0;let c=g!=="v0.2"&&!d.isErosion&&!d.isReflect&&d.attackerUid?V(e,r.side).find(y=>y.uid!==r.uid&&y.cardId==="burnt_onion"&&!X(y)&&M(r,y)===1):void 0;r.hp-=p;let f=r.hp<=0;if(e.log.push(`\\u300C${ne(r)}\\u300D\\u306B${p}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08${t}\\uFF09\\u6B8BHP${Math.max(r.hp,0)}`),e.lastEvents.push({type:"damage",uid:r.uid,cardId:r.cardId,amount:p,source:t,destroyed:f,x:r.x,y:r.y}),u==="v0.1"&&r.cardId==="crow_pigeon_turf"&&!X(r)&&!d.isErosion&&d.bySide&&d.bySide!==r.side&&(e.comboBlockedNext[d.bySide]=!0,e.stats.comboCrowBlocks++),d.comboTracker&&d.bySide&&r.side!==d.bySide&&d.comboTracker.targetUids.add(r.uid),f&&(e.log.push(`\\u300C${ne(r)}\\u300D\\u7834\\u58CA`),d.bySide&&e.kills[d.bySide]++),c&&d.attackerUid){let y=e.units.find(n=>n.uid===d.attackerUid&&n.hp>0&&n.side!==r.side);y&&(e.log.push(`\\u300C\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\u300D\\u306E\\u53CD\\u5C04\\uFF01\\u300C${ne(y)}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`),e.lastEvents.push({type:"passive_trigger",uid:c.uid,side:c.side,cardId:c.cardId,cardName:b(c.cardId).name,effectName:"\\u30C0\\u30E1\\u30FC\\u30B8\\u53CD\\u5C04\\uFF081\\u30C0\\u30E1\\uFF09"}),Me(e,y,1,"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\uFF08\\u53CD\\u5C04\\uFF09",{passive:!0,bySide:c.side,isReflect:!0}))}return p}function Ue(e,r){if(r.hp<=0)return;let o=e.traps.findIndex(t=>t.x===r.x&&t.y===r.y&&t.side!==r.side);if(o>=0){let t=e.traps[o],d=t.kind??"ori";e.traps.splice(o,1),e.log.push(`\\u300C${ne(r)}\\u300D\\u304C\\u7F60\\u3092\\u8E0F\\u3093\\u3060`),e.lastEvents.push({type:"trap_trigger",uid:r.uid,cardId:r.cardId,x:r.x,y:r.y,kind:d}),d==="corridor"?(Me(e,r,2,"\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B",{bySide:t.side}),r.hp>0&&de(e,r,0,q(t.side),"push")):(Me(e,r,3,"\\u3086\\u8650\\u306E\\u6ABB"),r.moveLock=2,r.hp>0&&e.lastEvents.push({type:"status",uid:r.uid,status:"moveLock"}))}}function je(e,r,o,t,d=!0){let g=r.x,u=r.y;r.x=o,r.y=t,r.cardId==="ham"&&(r.charged=!1),d&&e.lastEvents.push({type:"move",uid:r.uid,cardId:r.cardId,fromX:g,fromY:u,toX:o,toY:t,moveType:b(r.cardId).move}),Ue(e,r)}function de(e,r,o,t,d="push",g,u){let p=r.x+o,c=r.y+t;if(Ce(p,c,Y(e))&&!se(e,p,c)){let f=r.x,y=r.y;return je(e,r,p,c,!1),e.log.push(d==="pull"?`\\u300C${b(r.cardId).name}\\u300D\\u304C\\u5F15\\u304D\\u5BC4\\u305B\\u3089\\u308C\\u305F`:`\\u300C${b(r.cardId).name}\\u300D\\u304C\\u62BC\\u3057\\u51FA\\u3055\\u308C\\u305F`),e.lastEvents.push({type:"push",uid:r.uid,cardId:r.cardId,fromX:f,fromY:y,toX:p,toY:c,kind:d}),d==="push"&&g&&u&&r.side!==u&&g.targetUids.add(r.uid),!0}return!1}function qt(e,r){if(e.winner)return!0;let o=V(e,"A").length,t=V(e,"B").length,d=e.kills.A>=e.killsToWin||t===0,g=e.kills.B>=e.killsToWin||o===0;if(e.kills.A>=e.killsToWin&&e.kills.B>=e.killsToWin||o===0&&t===0?(e.winner="draw",e.winReason="draw"):d?(e.winner="A",e.winReason=t===0?"annihilation":"kills"):g&&(e.winner="B",e.winReason=o===0?"annihilation":"kills"),e.winner){e.phase="end";let u=e.winReason||"annihilation";return r==="erosion"&&e.lastEvents.some(p=>p.type==="erosion_tick")?u="erosion":e.lastEvents.some(p=>p.type==="trap_trigger")&&e.lastEvents.some(p=>p.type==="damage"&&p.destroyed&&(p.source==="\\u3086\\u8650\\u306E\\u6ABB"||p.source==="\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B"))&&(u="trap"),e.winDetail=u,e.log.push(e.winner==="draw"?"\\u5F15\\u304D\\u5206\\u3051":`${Ee(e,e.winner)} \\u306E\\u52DD\\u5229`),e.lastEvents.push({type:"win",winner:e.winner,reason:e.winReason||"annihilation",detail:u}),!0}return!1}function wr(e){let r=Y(e),o=ye(e);for(let d of V(e).filter(g=>g.cardId==="taakaku"&&!X(g))){let g=V(e,F(d.side)).filter(u=>u.y===o);g.length>0&&e.lastEvents.push({type:"passive_trigger",uid:d.uid,side:d.side,cardId:d.cardId,cardName:b(d.cardId).name,effectName:"\\u4E2D\\u592E\\u5217\\u5236\\u5727\\uFF081\\u30C0\\u30E1\\uFF09"});for(let u of g)Me(e,u,1,"\\u30BF\\u30FC\\u89D2\\uFF08\\u4E2D\\u592E\\u5217\\uFF09",{passive:!0,bySide:d.side,attackerUid:d.uid})}let t=V(e).map(d=>({u:d,d:te(e.round,d.x,d.y,r)})).filter(d=>d.d>0);if(t.length>0){e.log.push(`\\u4FB5\\u98DF\\u30DA\\u30CA\\u30EB\\u30C6\\u30A3\\uFF08R${e.round}\\u7D42\\u4E86\\u6642\\uFF09`);let d=[];for(let{u:g,d:u}of t)Me(e,g,u,"\\u4FB5\\u98DF",{bySide:F(g.side),isErosion:!0}),d.push(g.uid);e.lastEvents.push({type:"erosion_tick",round:e.round,level:bt(e.round,r)===2?2:1,damagedUids:d})}}function $(e,r,o,t,d={}){let g=b(r.cardId);e.lastEvents.push({type:"active_use",uid:r.uid,side:r.side,cardId:r.cardId,cardName:ne(r),effectName:o,targetUid:d.targetUid,fromX:r.x,fromY:r.y,toX:d.toX,toY:d.toY,isThreat:!!g.threat,kind:t,chougou:d.chougou,combo:d.combo,comboCount:d.comboCount})}function Fe(e,r,o,t,d){if(Zt(e,r,o))return e.stats.comboCrowBlocks++,e.log.push(`\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u5272\\u308A\\u8FBC\\u307F\\u306B\\u3088\\u308A\\u300C${ne(r)}\\u300D\\u306E\\u300E\\u9023\\u7E4B\\u300F\\u304C\\u4E0D\\u767A\\uFF01`),{triggered:!1,comboCount:0,counterUnit:null};if(!oe(e,r,o))return{triggered:!1,comboCount:0,counterUnit:null};e.stats.comboCount++;let g=Math.max(2,(e.comboChain[r.side]||1)+1);e.comboChain[r.side]=g,d.triggeredCombo=!0,e.log.push(`\\u3010\\u9023\\u7E4B ${g}HIT!\\u3011\\u300C${ne(r)}\\u300D\\u306E\\u8FFD\\u6483\\uFF08${t}\\uFF09`),e.lastEvents.push({type:"combo_trigger",uid:r.uid,side:r.side,cardId:r.cardId,cardName:ne(r),targetUid:o.uid,targetX:o.x,targetY:o.y,comboCount:g,bonusText:t});let u=o.cardId==="crouching_mp"&&!X(o)?o:null;return{triggered:!0,comboCount:g,counterUnit:u}}function Oe(e,r,o){!o||r.hp<=0||(e.stats.comboCounterHits++,e.log.push(`\\u300C\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\u300D\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306B\\u66B4\\u308C\\u53CD\\u6483\\uFF01\\u300C${ne(r)}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3057`),e.lastEvents.push({type:"passive_trigger",uid:o.uid,side:o.side,cardId:o.cardId,cardName:b(o.cardId).name,effectName:"\\u9023\\u7E4B\\u53CD\\u6483\\uFF082\\u30C0\\u30E1\\u8FD4\\u3057\\uFF09"}),Me(e,r,2,"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\uFF08\\u53CD\\u6483\\uFF09",{passive:!0,bySide:o.side,isReflect:!0}))}function Er(e){return X(e)?0:e.nextAtkBonus&&e.nextAtkBonus>0?e.nextAtkBonus:0}function Jt(e){for(let r of["A","B"]){let o=e.comboState[r];if(!o)continue;let t=F(r),d=o.targetUids.filter(g=>e.units.some(u=>u.uid===g&&u.side===t&&u.hp>0));d.length===0?(e.comboState[r]=null,e.comboChain[r]=0):d.length!==o.targetUids.length&&(o.targetUids=[d[0]])}}function Tr(e,r){let o=Te(e,r.uid);if(!o||o.sealed>0)return null;let t=Te(e,r.targetUid),d=Te(e,r.secondaryTargetUid),g=e.lastEvents.length,u=Er(o),p=!1,c=(n,s,a,i={})=>(p=!0,Me(e,n,s+u,a,{aoe:i.aoe,bySide:o.side,attackerUid:o.uid})),f={initiatorUid:o.uid,initiatorCardId:o.cardId,primaryTargetUid:o.cardId==="lever_mash_time"?d?.uid:t&&t.side!==o.side?t.uid:void 0,targetUids:new Set,triggeredCombo:!1};switch(o.cardId){case"maap":t&&t.side!==o.side&&($(e,o,"\\u62BC\\u3057\\u51FA\\u3057\\u5F37\\u6483\\uFF082\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30DE\\u30FC\\u30D7"),t.hp>0&&de(e,t,0,q(o.side),"push"));break;case"sasaki":t&&t.side!==o.side&&($(e,o,"\\u8B70\\u8AD6\\u653B\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC"));break;case"ham":o.charged?t&&t.side!==o.side&&($(e,o,"\\u751F\\u30CF\\u30FC\\u30E0\\u7832\\uFF08\\u9060\\u8DDD\\u96E23\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),o.charged=!1,c(t,3,"\\u5B9D\\u77F3\\u3092\\u3061\\u308A\\u3070\\u3081\\u305F\\u751F\\u30CF\\u30FC\\u30E0")):($(e,o,"\\u30C1\\u30E3\\u30FC\\u30B8\\u5F85\\u6A5F","charge",{toX:o.x,toY:o.y}),o.charged=!0,e.log.push("\\u751F\\u30CF\\u30FC\\u30E0\\u304C\\u30C1\\u30E3\\u30FC\\u30B8\\u3057\\u305F"),e.lastEvents.push({type:"status",uid:o.uid,status:"charged"}));break;case"soutou":if(t&&t.side!==o.side){let n=t.hp>=6?4:2;$(e,o,n===4?"HP6\\u4EE5\\u4E0A\\u7279\\u52B9\\uFF084\\u30C0\\u30E1\\uFF09":"\\u8001\\u306E\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,n,"\\u76F8\\u5F53\\u8001")}break;case"wani":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u81F3\\u8FD1\\u54AC\\u6483\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u5F15\\u304D\\u5BC4\\u305B\\u54AC\\u6483\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"kekkai":t&&t.side!==o.side&&($(e,o,"\\u7D50\\u754C\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u5BBF\\u306E\\u7D50\\u754C"));break;case"sokudo":t&&t.side!==o.side&&($(e,o,"\\u901A\\u904E\\u4E00\\u9583\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u79D2\\u901F\\u306E\\u4F55\\u304B"));break;case"kisei":t&&t.side!==o.side&&($(e,o,"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236\\uFF082\\u30C0\\u30E1\\uFF0B\\u5C01\\u3058\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236"),t.sealed=2,t.hp>0&&e.lastEvents.push({type:"status",uid:t.uid,status:"sealed"}));break;case"karaage":t&&t.side!==o.side&&($(e,o,"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),e.stats.karaageHits++,c(t,2,"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC"));break;case"neko":r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side&&($(e,o,"\\u732B\\u30D1\\u30F3\\u30C1\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y}),je(e,o,r.x,r.y),o.hp>0&&(e.stats.nekoHits++,c(t,1,"\\u732B\\u30D1\\u30F3\\u30C1")));break;case"uyu":t&&t.side!==o.side&&($(e,o,"\\u659C\\u3081\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u3046\\u309B\\u3085\\u309B"));break;case"celebu":t&&t.side!==o.side&&($(e,o,"\\u62BC\\u3057\\u51FA\\u3057\\u6383\\u9664\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BB\\u30EC\\u30D6\\u5A5A\\u30BF\\u30FC\\u30DE\\u30FC"),t.hp>0&&de(e,t,0,q(o.side),"push"));break;case"nafuda":if(t&&t.uid!==o.uid){$(e,o,t.side===o.side?"\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF08\\u5473\\u65B91\\u56DE\\u5FA9\\uFF09":"\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF08\\u65751\\u30C0\\u30E1\\uFF09","swap",{targetUid:t.uid,toX:t.x,toY:t.y});let n=o.x,s=o.y,a=t.x,i=t.y;if(o.x=a,o.y=i,t.x=n,t.y=s,e.lastEvents.push({type:"swap",uidA:o.uid,uidB:t.uid,ax:o.x,ay:o.y,bx:t.x,by:t.y}),Ue(e,o),Ue(e,t),t.hp>0)if(t.side!==o.side)c(t,1,"\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D");else{let l=t.hp;t.hp=Math.min(t.maxhp,t.hp+1),t.hp>l&&(e.log.push(`\\u300C${b(t.cardId).name}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:t.hp-l,x:t.x,y:t.y}))}}break;case"ori":r.x!==void 0&&r.y!==void 0&&Ce(r.x,r.y,Y(e))&&!se(e,r.x,r.y)&&!e.traps.some(n=>n.x===r.x&&n.y===r.y)&&($(e,o,"\\u7F60\\u8A2D\\u7F6E\\uFF08\\u3086\\u8650\\u306E\\u6ABB\\uFF09","trap",{toX:r.x,toY:r.y}),e.traps.push({id:`trap_${e.nextUid++}`,x:r.x,y:r.y,side:o.side}),e.log.push(`\\u7F60\\u3092(${r.x+1},${r.y+1})\\u306B\\u8A2D\\u7F6E`),e.lastEvents.push({type:"trap_set",x:r.x,y:r.y,side:o.side}));break;case"doctor":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,"\\u5FDC\\u6025\\u51E6\\u7F6E\\uFF08\\u5473\\u65B92\\u56DE\\u5FA9\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y});let n=t.hp;t.hp=Math.min(t.maxhp,t.hp+2);let s=t.hp-n;e.log.push(`\\u300C${b(t.cardId).name}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),s>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:s,x:t.x,y:t.y})}break;case"taakaku":t&&t.side!==o.side&&($(e,o,"\\u89D2\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BF\\u30FC\\u89D2"));break;case"ishi":t&&t.side!==o.side&&($(e,o,"\\u540C\\u5217\\u5C04\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u81EA\\u5DF1\\u7D39\\u4ECB\\u3092\\u805E\\u304B\\u3055\\u308C\\u305F\\u77F3"));break;case"dangan":t&&t.side!==o.side&&($(e,o,"\\u5F3E\\u4E38\\u6483\\u3061\\u629C\\u304D\\uFF083\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,3,"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38"));break;case"turmeric_rice":if(o.isCurry){if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?3:2;$(e,o,n?"\\u30AB\\u30EC\\u30FC\\uFF08\\u96A3\\u63A53\\u30C0\\u30E1\\uFF09":"\\u30AB\\u30EC\\u30FC\\uFF082\\u30DE\\u30B9\\u4EE5\\u51852\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30AB\\u30EC\\u30FC")}}else if(j(e,o)){e.stats.chougouCount++,e.stats.curryTransformCount++;let s=Ie(e,o,o.x,o.y);if(t&&t.side!==o.side){let l=1+Q(e,o,o.x,o.y);$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF0B${l}\\u30C0\\u30E1\\uFF09`:`\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP+2\\uFF0B${l}\\u30C0\\u30E1\\uFF09`,"transform",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:!0}),c(t,l,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\uFF08\\u8ABF\\u5408\\uFF09")}else $(e,o,s?"\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF09":"\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP+2\\uFF09","transform",{toX:o.x,toY:o.y,chougou:!0});o.isCurry=!0,o.maxhp=6;let a=o.hp;o.hp=s?6:Math.min(6,o.hp+2),e.log.push(s?"\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u300F\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u3068\\u8ABF\\u5408\\u3057\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB\\uFF01\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF09":`\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u300F\\u304C\\u8ABF\\u5408\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB\\uFF01\\uFF08HP${a}\\u2192${o.hp}/6\\uFF09`),e.lastEvents.push({type:"curry_transform",uid:o.uid,side:o.side,hp:o.hp,fullHeal:s}),o.hp>a&&e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:o.hp-a,x:o.x,y:o.y})}else t&&t.side!==o.side&&($(e,o,"\\u30E9\\u30A4\\u30B9\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9"));break;case"spicy_thali":{let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0;if(n==="v0.2")if(s){let i=o.y+q(o.side),l=V(e,F(o.side)).filter(m=>m.y===i&&Math.abs(m.x-o.x)<=1);if(l.length>0){e.stats.chougouCount++;let m=3+a;$(e,o,`\\u8ABF\\u5408\\u30FB\\u524D\\u6A2A3\\u30DE\\u30B9\\u713C\\u304D\\uFF08${m}\\u30C0\\u30E1\\uFF09`,"aoe",{targetUid:t?.uid??l[0].uid,toX:o.x,toY:i,chougou:!0});for(let k of l)c(k,m,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\uFF08\\u8ABF\\u5408\\u524D\\u6A2A3\\u30DE\\u30B9\\uFF09",{aoe:!0})}}else t&&t.side!==o.side&&($(e,o,"\\u6FC0\\u8F9B\\u30B9\\u30D1\\u30A4\\u30B9\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC"));else if(t&&t.side!==o.side)if(s){let i=t.y,l=V(e,F(o.side)).filter(x=>x.y===i);e.stats.chougouCount++;let m=(n==="v0.3"?3:2)+a,k=2+a;$(e,o,n==="v0.3"?`\\u8ABF\\u5408\\u30FB\\u6A2A\\u5217\\u713C\\u304D\\uFF08\\u4E3B${m}/\\u4ED6${k}\\u30C0\\u30E1\\uFF09`:`\\u8ABF\\u5408\\u30FB\\u6A2A\\u5217\\u713C\\u304D\\uFF08\\u4E00\\u5F8B${k}\\u30C0\\u30E1\\uFF09`,"aoe",{targetUid:t.uid,toX:t.x,toY:i,chougou:!0});for(let x of l){let D=x.uid===t.uid?m:k;c(x,D,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\uFF08\\u8ABF\\u5408\\u6A2A\\u5217\\u713C\\u304D\\uFF09",{aoe:!0})}}else $(e,o,"\\u6FC0\\u8F9B\\u30B9\\u30D1\\u30A4\\u30B9\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC");break}case"second_day_pot":if(t&&t.side!==o.side){let n=j(e,o),a=2+(n?Q(e,o,o.x,o.y):0);n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u4E8C\\u65E5\\u76EE\\u306E\\u716E\\u8FBC\\u307F\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`:"\\u716E\\u8FBC\\u307F\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09",n?"push":"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u4E8C\\u65E5\\u76EE\\u306E\\u934B"),n&&t.hp>0&&de(e,t,0,q(o.side),"push")}break;case"fukujinzuke":if(t&&t.side!==o.side){let a=(J(e)==="v0.2"?M(o,t)===1||O(t.cardId):V(e,t.side).some(i=>i.uid!==t.uid&&M(t,i)===1)||O(t.cardId))?2:1;if($(e,o,a===2?"\\u8D64\\u6C41\\u8ABF\\u5408\\u5D29\\u3057\\uFF082\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09":"\\u8D64\\u6C41\\u62BC\\u3057\\u51FA\\u3057\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,a,"\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41"),t.hp>0){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,i,l,"push")}}break;case"rakkyo":if(t&&t.side!==o.side){let n=!!t.isCurry||t.hp>=6,s=n?4:2;$(e,o,n?"\\u30AB\\u30EC\\u30FC/HP6\\u7279\\u52B9\\uFF084\\u30C0\\u30E1\\uFF09":"\\u3089\\u3063\\u304D\\u3087\\u3046\\u6253\\u3061\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u3089\\u3063\\u304D\\u3087\\u3046\\u3092\\u6700\\u5F8C\\u307E\\u3067\\u6B8B\\u3059\\u4EBA")}break;case"hard_rice":t&&t.side!==o.side&&($(e,o,"\\u786C\\u7C73\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30B9\\u30D7\\u30FC\\u30F3\\u304C\\u66F2\\u304C\\u308B\\u307B\\u3069\\u786C\\u3044\\u7C73"));break;case"free_naan":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u81F3\\u8FD1\\u304A\\u304B\\u308F\\u308A\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u304A\\u304B\\u308F\\u308A\\u5F15\\u304D\\u5BC4\\u305B\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u7121\\u6599\\u306B\\u91E3\\u3089\\u308C\\u305F\\u5BA2"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"water_drinker":t&&t.side!==o.side&&($(e,o,"\\u5473\\u899A\\u9EBB\\u75FA\\uFF082\\u30C0\\u30E1\\uFF0B\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u5C01\\u3058\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u3066\\u5473\\u899A\\u304C\\u6B7B\\u3093\\u3060\\u5BA2"),t.buffSealed=2,t.charged&&(t.charged=!1),t.nextAtkBonus&&(t.nextAtkBonus=0),t.hp>0&&e.lastEvents.push({type:"status",uid:t.uid,status:"buffSealed"}));break;case"turmeric":t&&t.side!==o.side&&($(e,o,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF"));break;case"empty_retort":if(r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0;if(je(e,o,r.x,r.y),o.hp>0){let i=n==="v0.2"?tt(e,o,o.x,o.y):s,l=i?n==="v0.2"?Q(e,o,o.x,o.y):a:0,m=(i?3:1)+l;i&&e.stats.chougouCount++,$(e,o,i?`\\u8ABF\\u5408\\u30FB\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032\\uFF08${m}\\u30C0\\u30E1\\uFF09`:"\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:i}),c(t,m,"\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8")}}break;case"instant_coffee":if(t&&t.side!==o.side){let n=j(e,o),s=n?Q(e,o,o.x,o.y):0,a=(n?2:1)+s;n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u96A0\\u3057\\u5473\\u62D8\\u675F\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF\\uFF09`:"\\u96A0\\u3057\\u5473\\u5C04\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u96A0\\u3057\\u5473\\u306E\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC"),n&&t.hp>0&&(t.moveLock=2,e.lastEvents.push({type:"status",uid:t.uid,status:"moveLock"}))}break;case"wrong_ratio":if(t&&t.side!==o.side){let n=j(e,o),a=2+(n?Q(e,o,o.x,o.y):0);if(n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u504F\\u914D\\u62BC\\u3057\\u51FA\\u3057\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`:"\\u504F\\u914D\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09",n?"push":"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u30EB\\u30FC\\u3068\\u3054\\u98EF\\u306E\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF"),n&&t.hp>0)if(J(e)==="v0.2"){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,i,l,"push")}else de(e,t,0,q(o.side),"push")}break;case"big_naan":if(t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0,i=(n==="v0.2"||s?2:1)+a;if(s&&e.stats.chougouCount++,$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u713C\\u304D\\u305F\\u3066\\u5927\\u30CA\\u30F3\\uFF08${i}\\u30C0\\u30E1\\uFF0B\\u81EA1\\u56DE\\u5FA9\\uFF09`:`\\u30CA\\u30F3\\u6253\\u3061\\uFF08${i}\\u30C0\\u30E1\\uFF09`,"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s}),c(t,i,"\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\uFF08\\u3067\\u304B\\u3044\\uFF09"),s&&o.hp>0){let l=o.hp;o.hp=Math.min(o.maxhp,o.hp+1);let m=o.hp-l;m>0&&(e.log.push(`\\u300C${ne(o)}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${o.hp}`),e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:m,x:o.x,y:o.y}))}}break;case"garam_masala":if(t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0,l=(n==="v0.2"?s?4:3:s?3:2)+a;s&&e.stats.chougouCount++,$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u7206\\u6563\\uFF08${l}\\u30C0\\u30E1\\uFF09`:`\\u30B9\\u30D1\\u30A4\\u30B9\\u6253\\u3061\\uFF08${l}\\u30C0\\u30E1\\uFF09`,"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s}),c(t,l,"\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u306E\\u84CB\\u304C\\u5916\\u308C\\u305F\\u77AC\\u9593")}break;case"school_corridor":r.x!==void 0&&r.y!==void 0&&Ce(r.x,r.y,Y(e))&&!se(e,r.x,r.y)&&!e.traps.some(n=>n.x===r.x&&n.y===r.y)&&($(e,o,"\\u7F60\\u8A2D\\u7F6E\\uFF08\\u7D66\\u98DF\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B\\uFF09","trap",{toX:r.x,toY:r.y}),e.traps.push({id:`trap_${e.nextUid++}`,x:r.x,y:r.y,side:o.side,kind:"corridor"}),e.log.push(`\\u7F60\\uFF08\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B\\uFF09\\u3092(${r.x+1},${r.y+1})\\u306B\\u8A2D\\u7F6E`),e.lastEvents.push({type:"trap_set",x:r.x,y:r.y,side:o.side,kind:"corridor"}));break;case"sweet_lassi":if(t&&t.side===o.side&&t.uid!==o.uid){let n=J(e),s=j(e,o);if(s&&e.stats.chougouCount++,n==="v0.2"){let a=s?3:2;$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u6975\\u7518\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08${a}\\u56DE\\u5FA9\\uFF09`:`\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08${a}\\u56DE\\u5FA9\\uFF09`,"heal",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s});let i=t.hp;t.hp=Math.min(t.maxhp,t.hp+a);let l=t.hp-i;e.log.push(`\\u300C${ne(t)}\\u300DHP${t.hp}/${t.maxhp}`),l>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:l,x:t.x,y:t.y})}else{let a=s?2:1;$(e,o,s?"\\u8ABF\\u5408\\u30FB\\u6975\\u7518\\u30E9\\u30C3\\u30B7\\u30FC\\uFF081\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+2\\uFF09":"\\u30E9\\u30C3\\u30B7\\u30FC\\uFF081\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+1\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s});let i=t.hp;t.hp=Math.min(t.maxhp,t.hp+1);let l=t.hp-i;t.nextAtkBonus=Math.max(t.nextAtkBonus??0,a),e.log.push(`\\u300C${ne(t)}\\u300DHP${t.hp}/${t.maxhp}\\u30FB\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+${t.nextAtkBonus}`),l>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:l,x:t.x,y:t.y}),e.lastEvents.push({type:"status",uid:t.uid,status:"atkBuff"})}}break;case"burnt_onion":t&&t.side!==o.side&&($(e,o,"\\u7126\\u3052\\u7389\\u306D\\u304E\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E"));break;case"spice_100":if(t&&t.side!==o.side){let n=o.hp<=2?3:2;$(e,o,n===3?"\\u7121\\u8A00\\u306E\\u80CC\\u6C34\\u6483\\uFF083\\u30C0\\u30E1\\uFF09":"\\u6FC0\\u8F9B\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,n,"\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100\\u3092\\u983C\\u3093\\u3067\\u7121\\u8A00\\u306B\\u306A\\u308B\\u7537")}break;case"onomatopoeia_gamer":if(t&&t.side!==o.side){let n=Fe(e,o,t,"+2\\u30C0\\u30E1\\uFF08\\u8A084\\uFF09",f),s=n.triggered?4:2;$(e,o,n.triggered?`\\u9023\\u7E4B\\u30FB\\u64EC\\u97F3\\u30D5\\u30A3\\u30CB\\u30C3\\u30B7\\u30E5\\uFF08${s}\\u30C0\\u30E1\\uFF09`:"\\u64EC\\u97F3\\u5F37\\u6253\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:n.triggered,comboCount:n.comboCount||void 0}),c(t,s,"\\u64EC\\u97F3\\u3057\\u304B\\u8A00\\u308F\\u306A\\u3044\\u683C\\u30B2\\u30FC\\u30DE\\u30FC"),n.triggered&&Oe(e,o,n.counterUnit)}break;case"forgotten_combo_finger":if(t&&t.side!==o.side){let n=Z(e),a=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A082\\uFF09\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF":"+2\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF",f),i=a.triggered?n==="v0.1"?2:3:1;if($(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB\\u8A18\\u61B6\\u9055\\u3044\\u30B3\\u30F3\\u30DC\\uFF08${i}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF0B\\u7E1B\\uFF09`:"\\u624B\\u7656\\u7A81\\u304D\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,i,"\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u3092\\u899A\\u3048\\u3066\\u3044\\u306A\\u3044\\u6307"),t.hp>0){let l=t.y===o.y?Math.sign(t.x-o.x):0,m=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,l,m,"push"),a.triggered&&t.hp>0&&(t.moveLock=2,e.lastEvents.push({type:"status",uid:t.uid,status:"moveLock"}))}a.triggered&&Oe(e,o,a.counterUnit)}break;case"yukkuri_fast":if(t&&t.side!==o.side){let n=Z(e),s=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09\\uFF0B\\u81EA1\\u56DE\\u5FA9":"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09",f),a=s.triggered?3:2;if($(e,o,s.triggered?"\\u9023\\u7E4B\\u30FB\\u65E9\\u53E3\\u89E3\\u8AAC\\uFF083\\u30C0\\u30E1\\uFF09":"\\u65E9\\u53E3\\u5F3E\\u5E55\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:s.triggered,comboCount:s.comboCount||void 0}),c(t,a,"\\u3086\\u3063\\u304F\\u308A\\u3057\\u3066\\u3044\\u3063\\u3066\\u306D\\uFF08\\u65E9\\u53E3\\uFF09"),s.triggered&&n==="v0.1"&&o.hp>0){let i=o.hp;o.hp=Math.min(o.maxhp,o.hp+1),o.hp>i&&e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:o.hp-i,x:o.x,y:o.y})}s.triggered&&Oe(e,o,s.counterUnit)}break;case"crow_pigeon_turf":t&&t.side!==o.side&&($(e,o,"\\u7E04\\u5F35\\u308A\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044"));break;case"bgm_only_listener":if(t&&t.side!==o.side){let n=Z(e),s=F(o.side),a=e.comboState[s],i=!!(a&&a.targetUids.some(m=>V(e,o.side).some(k=>k.uid===m))),l=n==="v0.1"?1:i?2:1;$(e,o,i?`BGM\\u30AB\\u30C3\\u30C8\\uFF08${l}\\u30C0\\u30E1\\uFF0B\\u81EA\\u8ECD\\u30DE\\u30FC\\u30AF\\u89E3\\u9664\\uFF09`:"BGM\\u9451\\u8CDE\\uFF081\\u30C0\\u30E1\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,l,"\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA"),i&&(e.comboState[s]=null,e.comboChain[s]=0,e.stats.comboResetCount++,e.log.push("\\u300C\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA\\u300D\\u304C\\u81EA\\u8ECD\\u306E\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u89E3\\u9664\\uFF01")),e.lastEvents.push({type:"combo_reset",uid:o.uid,side:o.side,clearedSide:s,hadHistory:i})}break;case"dead_button_stick":if(t&&t.side!==o.side){let n=Z(e),s=W(t.cardId),i=s?n==="v0.1"||n==="v0.3"?4:3:2;$(e,o,s?`\\u9023\\u7E4B\\u6301\\u3061\\u7279\\u52B9\\uFF08${i}\\u30C0\\u30E1\\uFF09`:"\\u4E0D\\u767A\\u30DC\\u30BF\\u30F3\\u6253\\u3061\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,i,"\\u30A2\\u30B1\\u30B3\\u30F3\\u306E\\u30DC\\u30BF\\u30F3\\u304C1\\u500B\\u6B7B\\u3093\\u3067\\u308B")}break;case"crouching_mp":t&&t.side!==o.side&&($(e,o,"\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP"));break;case"corner_freeze":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u753B\\u9762\\u7AEF\\u56FA\\u3081\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u753B\\u9762\\u7AEF\\u5F15\\u304D\\u5BC4\\u305B\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u753B\\u9762\\u7AEF\\u3067\\u56FA\\u307E\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"misunderstood_okizeme":r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side&&($(e,o,"\\u8AA4\\u89E3\\u8D77\\u304D\\u653B\\u3081\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y}),je(e,o,r.x,r.y),o.hp>0&&c(t,1,"\\u8D77\\u304D\\u653B\\u3081\\u306E\\u6982\\u5FF5\\u3092\\u8AA4\\u89E3\\u3057\\u3066\\u3044\\u308B\\u5BA2"));break;case"one_frame_chance":if(t&&t.side!==o.side){let n=Z(e),a=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09":"+2\\u30C0\\u30E1\\uFF08\\u8A084\\uFF09",f),i=a.triggered?n==="v0.1"?3:4:2;$(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB1\\u30D5\\u30EC\\u78BA\\u5B9A\\u53CD\\u6483\\uFF08${i}\\u30C0\\u30E1\\uFF09`:"1\\u30D5\\u30EC\\u306E\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,i,"1\\u30D5\\u30EC\\u30FC\\u30E0\\u3060\\u3051\\u898B\\u3048\\u305F\\u52DD\\u6A5F"),a.triggered&&Oe(e,o,a.counterUnit)}break;case"jab_spam_man":t&&t.side!==o.side&&($(e,o,"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\u3067\\u52DD\\u3064\\u7537"));break;case"unblockable_claim":if(t&&t.side!==o.side){let s=Z(e)==="v0.1"?1:2,a=Fe(e,o,t,"\\u8FFD\\u52A01\\u30DE\\u30B9\\u62BC\\u51FA\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09",f);if($(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\uFF08\\u81EA\\u79F0\\uFF09\\uFF08${s}\\u30C0\\u30E1\\uFF0B2\\u30DE\\u30B9\\u62BC\\u51FA\\uFF09`:`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\uFF08\\u81EA\\u79F0\\uFF09\\uFF08${s}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`,"push",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,s,"\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\uFF08\\u81EA\\u79F0\\uFF09"),t.hp>0){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y),m=de(e,t,i,l,"push");a.triggered&&m&&t.hp>0&&de(e,t,i,l,"push")}a.triggered&&Oe(e,o,a.counterUnit)}break;case"bad_footsies":t&&t.side!==o.side&&($(e,o,"\\u30D0\\u30B0\\u5DEE\\u3057\\u5408\\u3044\\uFF08\\u659C\\u3081\\u524D2\\u30DE\\u30B92\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u5DEE\\u3057\\u5408\\u3044\\u306E\\u8DDD\\u96E2\\u611F\\u304C\\u30D0\\u30B0\\u3063\\u3066\\u308B\\u4EBA"));break;case"failed_throw_tech":if(t&&t.side!==o.side){let n=Z(e),s=t.moveLock>0||n==="v0.3"&&xt(e,o.side,t.uid),a=s?3:2;$(e,o,s?"\\u62D8\\u675F\\u7279\\u52B9\\uFF083\\u30C0\\u30E1\\uFF09":"\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,a,"\\u6295\\u3052\\u629C\\u3051\\u306B\\u5931\\u6557\\u3057\\u305F\\u53F3\\u624B")}break;case"cabinet_ashtray":t&&t.side!==o.side&&($(e,o,"\\u7070\\u76BF\\u8D8A\\u3057\\u727D\\u5236\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF"));break;case"lever_mash_time":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,d?"\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3\\u5165\\u66FF\\uFF08\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\uFF09":"\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3\\u5165\\u66FF\\uFF08\\u5473\\u65B9\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF09","swap",{targetUid:t.uid,toX:t.x,toY:t.y});let n=o.x,s=o.y,a=t.x,i=t.y;o.x=a,o.y=i,t.x=n,t.y=s,e.lastEvents.push({type:"swap",uidA:o.uid,uidB:t.uid,ax:o.x,ay:o.y,bx:t.x,by:t.y}),Ue(e,o),Ue(e,t),o.hp>0&&d&&d.hp>0&&d.side!==o.side&&M(o,d)===1&&c(d,1,"\\u30EC\\u30D0\\u30FC\\u3092\\u30AC\\u30C1\\u30E3\\u30AC\\u30C1\\u30E3\\u3059\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593")}break;case"chair_scrape_sound":if(t&&t.side!==o.side&&($(e,o,"\\u6905\\u5B50\\u5F15\\u304D\\u885D\\u6483\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u8CA0\\u3051\\u305F\\u3042\\u3068\\u306B\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3"),t.hp>0)){let n=t.y===o.y?Math.sign(t.x-o.x):0,s=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,n,s,"push")}break;case"coin_stack_spectator":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,"100\\u5186\\u7389\\u5FDC\\u63F4\\uFF08\\u5473\\u65B92\\u56DE\\u5FA9\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y});let n=t.hp;t.hp=Math.min(t.maxhp,t.hp+2);let s=t.hp-n;e.log.push(`\\u300C${ne(t)}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),s>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:s,x:t.x,y:t.y})}break}p&&o.nextAtkBonus&&(o.nextAtkBonus=0);let y=F(o.side);for(let n=g;n<e.lastEvents.length;n++){let s=e.lastEvents[n];if(s.type==="damage"&&s.amount>0){if(s.source==="\\u3086\\u8650\\u306E\\u6ABB"||s.source==="\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B"||s.source.includes("\\u53CD\\u5C04")||s.source.includes("\\u53CD\\u6483"))continue;let a=e.units.find(i=>i.uid===s.uid);a&&a.side===y&&f.targetUids.add(a.uid)}else if(s.type==="push"&&s.kind==="push"){let a=e.units.find(i=>i.uid===s.uid);a&&a.side===y&&f.targetUids.add(a.uid)}}return f}function Ae(e,r){if(r.type==="DRAFT_PICK"){if(e.phase!=="draft")return e;let c=e.pool.indexOf(r.cardId);if(c<0)return e;let f=kt(e);f.pool.splice(c,1);let y=f.pickTurn;f.picks[y].push(r.cardId);let n=b(r.cardId);f.log.push(`${Ee(f,y)}\\u304C\\u300C${n.name}\\u300D\\u3092\\u30D4\\u30C3\\u30AF`),f.lastEvents.push({type:"draft_pick",side:y,cardId:r.cardId,isThreat:!!n.threat});let s=Y(f);if(f.picks.A.length===s.picksPerSide&&f.picks.B.length===s.picksPerSide)f.phase="place",f.placeTurn=F(f.battleFirst),f.log.push(`\\u30C9\\u30E9\\u30D5\\u30C8\\u7D42\\u4E86\\u3002\\u521D\\u671F\\u914D\\u7F6E\\u3078\\uFF08${Ee(f,f.placeTurn)}\\u304C\\u5148\\u914D\\u7F6E\\uFF09`);else{let a=F(y);f.pickTurn=f.picks[a].length<s.picksPerSide?a:y}return f}if(r.type==="COMMIT_PLACEMENT"){if(e.phase!=="place"||e.placeTurn!==r.side)return e;let c=Y(e),f=e.picks[r.side];if(f.length!==c.picksPerSide||r.slots.length!==c.boardW)return e;let y=r.slots.map((x,D)=>({cardId:x,x:D})).filter(x=>x.cardId!==null);if(y.length!==c.initialPlaced)return e;let n=new Set;for(let x of y){if(n.has(x.cardId)||!f.includes(x.cardId))return e;n.add(x.cardId)}let s=f.filter(x=>!n.has(x));if(s.length!==c.reserveCount)return e;let a=s[0]??null,i=kt(e),l=et(r.side,c),m=[];for(let{cardId:x,x:D}of y){let w=b(x);i.units.push({uid:`u_${i.nextUid++}`,cardId:x,side:r.side,x:D,y:l,hp:w.hp,maxhp:w.hp,charged:!1,sealed:0,buffSealed:0,moveLock:0,centerCount:0,isCurry:!1,nextAtkBonus:0}),m.push({cardId:x,x:D,y:l})}i.reserves||(i.reserves={A:[],B:[]}),i.reserves[r.side]=s,i.reserve[r.side]=a,i.lastEvents.push({type:"place_commit",side:r.side,placements:m,reserveCardId:a,reserveCardIds:s});let k=s.map(x=>b(x).name).join("\\u30FB");return i.log.push(`${Ee(i,r.side)}\\u306E\\u521D\\u671F\\u914D\\u7F6E\\u304C\\u5B8C\\u4E86\\uFF08\\u63A7\\u3048\\uFF1A${k||"\\u306A\\u3057"}\\uFF09`),V(i,"A").length===c.initialPlaced&&V(i,"B").length===c.initialPlaced?(i.phase="battle",i.placeTurn=null,i.turnSide=i.battleFirst,i.log.push(`\\u30D0\\u30C8\\u30EB\\u958B\\u59CB\\uFF01\\u5148\\u653B\\u306F${Ee(i,i.battleFirst)}`)):i.placeTurn=F(r.side),i}if(e.phase!=="battle"||e.winner||!e.turnSide)return e;let o=e.turnSide;if(r.type==="MOVE"){let c=Te(e,r.uid);if(!c||c.side!==o||!$e(e,c).some(y=>y.x===r.x&&y.y===r.y))return e}else if(r.type==="ACTIVE"){let c=Te(e,r.uid);if(!c||c.side!==o||!Ve(e,c).filter(n=>n.type==="ACTIVE").some(n=>{if(n.uid!==r.uid||(n.targetUid??void 0)!==(r.targetUid??void 0)||(n.secondaryTargetUid??void 0)!==(r.secondaryTargetUid??void 0))return!1;if(n.targetUid===void 0){if(r.x!==void 0&&n.x!==r.x||r.y!==void 0&&n.y!==r.y||n.x!==void 0&&r.x===void 0&&c.cardId!=="ham"&&c.cardId!=="turmeric_rice")return!1}else if(c.cardId==="neko"||c.cardId==="empty_retort"||c.cardId==="misunderstood_okizeme"){if(n.x!==r.x||n.y!==r.y)return!1}else if(r.x!==void 0&&n.x!==void 0&&n.x!==r.x||r.y!==void 0&&n.y!==void 0&&n.y!==r.y)return!1;return!0}))return e}else if(r.type==="PASS"){if(r.forced){let c=be(e,o);if(!(c.length===1&&c[0].type==="PASS"&&!!c[0].forced))return e}else if(e.passes[o]>=2)return e}let t=kt(e);t.log.push(`[R${t.round} ${Ee(t,o)}] ${r.label}`);let d=null;if(r.type==="MOVE"){let c=Te(t,r.uid);if(!c||c.side!==o)return e;je(t,c,r.x,r.y)}else if(r.type==="ACTIVE"){let c=Te(t,r.uid);if(!c||c.side!==o)return e;d=Tr(t,r)}else if(r.type==="DEPLOY"){let c=Y(t),f=he(t,o),y=f.indexOf(r.cardId),n=et(o,c);if(y<0||r.y!==n||!Ce(r.x,r.y,c)||se(t,r.x,r.y))return e;let s=r.cardId,a=b(s),i={uid:`u_${t.nextUid++}`,cardId:s,side:o,x:r.x,y:r.y,hp:a.hp,maxhp:a.hp,charged:!1,sealed:0,buffSealed:0,moveLock:0,centerCount:0,isCurry:!1,nextAtkBonus:0};t.units.push(i);let l=f.filter((m,k)=>k!==y);t.reserves||(t.reserves={A:he(t,"A"),B:he(t,"B")}),t.reserves[o]=l,t.reserve[o]=l[0]??null,t.lastEvents.push({type:"deploy",uid:i.uid,side:o,cardId:s,cardName:a.name,x:r.x,y:r.y,isThreat:!!a.threat}),Ue(t,i)}else if(r.type==="PASS"){if(!r.forced){if(t.passes[o]>=2)return e;t.passes[o]++}t.lastEvents.push({type:"pass",side:o,forced:!!r.forced})}if(t.turnCount++,Z(t)==="v0.1")if(d&&d.targetUids.size>0){let c=[...d.targetUids].filter(f=>t.units.some(y=>y.uid===f&&y.hp>0));c.length>0?(t.comboState[o]={initiatorUid:d.initiatorUid,initiatorCardId:d.initiatorCardId,targetUids:c,turnCount:t.turnCount},d.triggeredCombo||(t.comboChain[o]=1)):(t.comboState[o]=null,t.comboChain[o]=0)}else t.comboState[o]=null,t.comboChain[o]=0;else if(d){if(d.triggeredCombo)t.comboState[o]=null,t.comboChain[o]=0;else if(d.targetUids.size>0){let c=[...d.targetUids],f=d.primaryTargetUid&&d.targetUids.has(d.primaryTargetUid)?d.primaryTargetUid:c.find(n=>t.units.some(s=>s.uid===n&&s.hp>0))??c[0],y=t.units.find(n=>n.uid===f&&n.hp>0);y?y.cardId==="crow_pigeon_turf"&&!X(y)?(t.comboState[o]=null,t.comboChain[o]=0,t.stats.comboCrowBlocks++,t.log.push("\\u300C\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044\\u300D\\u304C\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u76F4\\u3061\\u306B\\u6D88\\u3057\\u305F\\uFF01"),t.lastEvents.push({type:"passive_trigger",uid:y.uid,side:y.side,cardId:y.cardId,cardName:b(y.cardId).name,effectName:"\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u5373\\u89E3\\u9664"})):(t.comboState[o]={initiatorUid:d.initiatorUid,initiatorCardId:d.initiatorCardId,targetUids:[y.uid],turnCount:t.turnCount},t.comboChain[o]=1):(t.comboState[o]=null,t.comboChain[o]=0)}}if(Jt(t),t.comboBlockedActive[o]=!1,qt(t))return t;let u=Y(t),p=ye(t);for(let c of V(t,o).filter(f=>f.cardId==="sasaki"))if(c.y===p){if(c.centerCount++,t.log.push(`\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC \\u4E2D\\u592E\\u5217\\u30AB\\u30A6\\u30F3\\u30C8${c.centerCount}/3`),t.lastEvents.push({type:"sasaki_count",uid:c.uid,count:c.centerCount}),c.centerCount>=3)return t.winner=c.side,t.winReason="sasaki",t.winDetail="sasaki",t.phase="end",t.log.push(`${Ee(t,c.side)} \\u306E\\u7279\\u6B8A\\u52DD\\u5229\\uFF08\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC\\uFF09`),t.lastEvents.push({type:"win",winner:c.side,reason:"sasaki",detail:"sasaki"}),t}else c.centerCount=0;if(o!==t.battleFirst){if(wr(t),Jt(t),qt(t,"erosion"))return t;let c=t.round;t.round++,t.lastEvents.push({type:"round_start",round:t.round}),Xt(t.round,u)&&c<t.round&&t.lastEvents.push({type:"erosion_expand",round:t.round,level:bt(t.round,u)===2?2:1})}t.turnSide=F(o),t.comboBlockedActive[t.turnSide]=t.comboBlockedNext[t.turnSide],t.comboBlockedNext[t.turnSide]=!1;for(let c of V(t,t.turnSide))c.sealed>0&&c.sealed--,c.buffSealed&&c.buffSealed>0&&c.buffSealed--,c.moveLock>0&&c.moveLock--;return t.turnCount>=u.maxTurnCount&&!t.winner&&(t.winner="draw",t.winReason="draw",t.winDetail="turn_limit",t.phase="end",t.log.push("\\u4E0A\\u9650\\u30BF\\u30FC\\u30F3\\u5230\\u9054\\u306B\\u3088\\u308A\\u5F15\\u304D\\u5206\\u3051"),t.lastEvents.push({type:"win",winner:"draw",reason:"draw",detail:"turn_limit"})),t}var Mr={story1:{randomActionChance:.44,blunderChance:.46,hesitateActiveChance:.5,tacticalWeight:.2,signatureWeight:.25,noise:18},story2:{randomActionChance:.25,blunderChance:.24,hesitateActiveChance:.22,tacticalWeight:.54,signatureWeight:.74,noise:11.5},story3:{randomActionChance:.19,blunderChance:.17,hesitateActiveChance:.15,tacticalWeight:.66,signatureWeight:.82,noise:9.5},story4:{randomActionChance:.17,blunderChance:.15,hesitateActiveChance:.12,tacticalWeight:.72,signatureWeight:.86,noise:8.5}};function _t(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function we(e){return O(e)||e==="turmeric"||e==="burnt_onion"}var Rr=new Set(["misunderstood_okizeme","chair_scrape_sound","corner_freeze","lever_mash_time","bgm_only_listener","bad_footsies","cabinet_ashtray","yukkuri_fast","forgotten_combo_finger","unblockable_claim","neko","wani","celebu","kisei","uyu","fukujinzuke","free_naan","empty_retort","water_drinker","instant_coffee"]);function Ge(e){return Rr.has(e)}function Pr(e,r,o,t){if(r.hp<=0||r.sealed>0)return!1;let d={uid:"__probe__",cardId:"jab_spam_man",side:F(r.side),x:o,y:t,hp:4,maxhp:4,charged:!1,sealed:0,moveLock:0,centerCount:0};return ve(e,r,d)}function er(e){let r=_t(e,4369+e.pool.length*37),o=e.picks[e.pickTurn],t=e.picks[F(e.pickTurn)],d=t.filter(n=>b(n).threat),g=t.some(n=>W(n)),u=o.some(n=>W(n)),p=o.some(n=>O(n)),c=o.includes("turmeric_rice"),f=o.includes("turmeric"),y=e.pool.map(n=>{let s=b(n),a=s.hp;return s.threat&&(a+=20),(s.counters||[]).some(i=>d.includes(i))&&(a+=6),n==="turmeric"&&p&&(a+=4),n==="turmeric"&&c&&(a+=4),n==="turmeric_rice"&&f&&(a+=4),u&&Ge(n)&&(a+=3.5),u&&W(n)&&(a+=2.5),g&&(n==="bgm_only_listener"||n==="crow_pigeon_turf"||n==="dead_button_stick"||n==="crouching_mp")&&(a+=4.5),n==="failed_throw_tech"&&o.includes("forgotten_combo_finger")&&(a+=3),a+=r()*4,{id:n,s:a}});return y.sort((n,s)=>s.s-n.s),y[0].id}function tr(e,r,o="normal"){let t=_t(e,8738+(r==="A"?1:2)),d=[...e.picks[r]],g=V(e,F(r)),u=[null,null,null];if(o==="story1"||o==="story2"){let n=[...d];for(let a=n.length-1;a>0;a--){let i=Math.floor(t()*(a+1));[n[a],n[i]]=[n[i],n[a]]}let s=[0,1,2];for(let a=s.length-1;a>0;a--){let i=Math.floor(t()*(a+1));[s[a],s[i]]=[s[i],s[a]]}return u[s[0]]=n[0],u[s[1]]=n[1],u}let p=d.map(n=>{let s=b(n),a=s.hp*1.1+t()*3.5;return s.threat&&(a+=3.5),(n==="doctor"||n==="coin_stack_spectator")&&(a-=5),n==="sweet_lassi"&&(a-=2),n==="turmeric"&&d.some(i=>i!==n&&O(i))&&(a+=3),W(n)&&d.some(i=>i!==n&&Ge(i))&&(a+=2.5),Ge(n)&&d.some(i=>i!==n&&W(i))&&(a+=2.5),g.length>0?((s.counters||[]).some(i=>g.some(l=>l.cardId===i))&&(a+=7),(n==="soutou"||n==="rakkyo")&&!g.some(i=>i.hp>=6||i.cardId==="turmeric_rice")&&(a-=3),n==="dead_button_stick"&&!g.some(i=>W(i.cardId))&&(a-=2.5),s.threat&&g.some(i=>(b(i.cardId).counters||[]).includes(n))&&(a-=2.5)):n==="soutou"&&(a-=2),{cid:n,sc:a}});p.sort((n,s)=>s.sc-n.sc);let c=[p[0].cid,p[1].cid],f=c.some(n=>we(n))||c.some(n=>W(n))&&c.some(n=>Ge(n));if(g.length>0){let n=[0,1,2],s=new Set,a=-1;for(let i of c){let l=b(i),m=-1,k=-1e9;for(let x of n){if(s.has(x))continue;let D=g.find(E=>E.x===x),w=t()*2;x===1&&i==="sasaki"&&(w+=3),x===1&&(i==="second_day_pot"||i==="burnt_onion")&&(w+=2.5),D&&(l.counters||[]).includes(D.cardId)&&(w+=10),D&&l.threat&&(b(D.cardId).counters||[]).includes(i)&&(w-=10),f&&a>=0&&Math.abs(x-a)===1&&(w+=9),w>k&&(k=w,m=x)}a<0&&(a=m),s.add(m),u[m]=i}return u}if(f){let n=t()<.5?[0,1]:[1,2];return t()<.5?(u[n[0]]=c[0],u[n[1]]=c[1]):(u[n[1]]=c[0],u[n[0]]=c[1]),u}let y=[0,1,2];for(let n=y.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[y[n],y[s]]=[y[s],y[n]]}return u[y[0]]=c[0],u[y[1]]=c[1],u}function Qt(e,r,o){let t=V(e,r),d=V(e,F(r)),g=b(o.cardId),u=0;if(t.length<=1){let f=t[0];u+=42,f&&f.hp<=2?u+=26:f&&f.hp<=3&&(u+=14)}else{let f=t.some(a=>a.hp<=2),y=t.some(a=>a.hp<a.maxhp),n=d.some(a=>a.cardId==="sasaki"&&a.y===_e)&&(g.counters||[]).includes("sasaki");e.round<=1?u-=2.5:e.round===2?u+=3.5:e.round<=4?u+=9.5:u+=13.5,f?u+=14:y&&(u+=6),(g.counters||[]).some(a=>d.some(i=>i.cardId===a))&&(u+=5),n&&(u+=16),(o.cardId==="doctor"||o.cardId==="sweet_lassi"||o.cardId==="coin_stack_spectator")&&t.some(a=>a.maxhp-a.hp>=2)&&(u+=9),o.cardId==="sasaki"&&e.round>=2&&(u+=8);let s=F(r);e.comboState?.[s]&&(o.cardId==="bgm_only_listener"||o.cardId==="crow_pigeon_turf")&&(u+=7),W(o.cardId)&&e.comboState?.[r]?u+=12:W(o.cardId)&&t.some(a=>Ge(a.cardId))&&(u+=4)}te(e.round,o.x,o.y)>0&&(u-=t.length<=1?6:14),e.traps.some(f=>f.x===o.x&&f.y===o.y&&f.side!==r)&&(u-=40);let p=t.filter(f=>M({x:o.x,y:o.y},f)===1);if(p.length>0&&!Se(e,r,o.x,o.y)){let f=we(o.cardId),y=p.some(n=>we(n.cardId)&&!n.isCurry);(f||y)&&(u+=11),(o.cardId==="turmeric"&&p.some(n=>n.cardId==="turmeric_rice"&&!n.isCurry)||o.cardId==="turmeric_rice"&&p.some(n=>n.cardId==="turmeric"))&&(u+=8)}let c=d.find(f=>f.x===o.x);return c&&((g.counters||[]).includes(c.cardId)&&(u+=4),(o.cardId==="wani"||o.cardId==="free_naan")&&(u+=3),o.cardId==="rakkyo"&&(c.isCurry||c.hp>=6)&&(u+=6),g.threat&&(b(c.cardId).counters||[]).includes(o.cardId)&&(u-=5)),o.x===1&&(u+=1.5),u}function rr(e,r,o="normal"){let t=_t(e,13107+e.round*97),d=be(e,r),g=V(e,F(r));if(o==="normal"){let a=V(e,r),i=F(r),l=e.comboState?.[i]??null,m=Le(e,i),k=a.filter(E=>W(E.cardId)&&E.sealed===0&&(E.buffSealed??0)===0),x=g.some(E=>E.cardId==="crow_pigeon_turf"&&!X(E)),D=d[0],w=-1e9;for(let E of d){let h=t()*3;if(E.type==="MOVE"){let A=e.units.find(S=>S.uid===E.uid);if(h-=Math.abs(E.y-_e)*2,te(e.round,E.x,E.y)>0&&(h-=12),e.traps.some(S=>S.x===E.x&&S.y===E.y&&S.side!==r)&&(h-=28),A.cardId==="sasaki"&&E.y===_e&&(h+=25),A.cardId==="ham"&&g.some(S=>Math.abs(S.x-E.x)+Math.abs(S.y-E.y)>=3)&&(h+=6),l&&l.targetUids.includes(A.uid)&&m.length>0){let S=m.some(R=>ve(e,R,A)),B=m.some(R=>Pr(e,R,E.x,E.y));S&&!B?(h+=28,(A.hp<=4||b(A.cardId).threat)&&(h+=10),A.cardId==="crouching_mp"&&!X(A)&&(h-=12)):!S&&B&&(h-=18)}if(W(A.cardId)&&e.comboState?.[r]&&e.comboState[r].initiatorUid!==A.uid&&!ae(e,r)){let S=g.filter(B=>e.comboState[r].targetUids.includes(B.uid));for(let B of S){let R=M(A,B),T=M({x:E.x,y:E.y},B);T<R&&(h+=T<=2?12:7)}}let I=a.filter(S=>S.uid!==A.uid&&M({x:E.x,y:E.y},S)===1),v=Se(e,r,E.x,E.y),_=we(A.cardId)&&!A.isCurry,C=I.some(S=>we(S.cardId)&&!S.isCurry);I.length>0&&!v&&(_||C)&&(h+=8,(A.cardId==="turmeric_rice"&&!A.isCurry||I.some(S=>S.cardId==="second_day_pot"||S.cardId==="turmeric_rice"&&!S.isCurry))&&(h+=7),(A.cardId==="turmeric_rice"&&!A.isCurry&&I.some(S=>S.cardId==="turmeric")||A.cardId==="turmeric"&&I.some(S=>S.cardId==="turmeric_rice"&&!S.isCurry))&&(h+=5)),_&&Se(e,r,A.x,A.y)&&!v&&(h+=6),A.cardId==="hard_rice"&&g.some(S=>O(S.cardId)&&!S.isCurry&&M({x:E.x,y:E.y},S)===1)&&(h+=9)}else if(E.type==="ACTIVE"){let A=e.units.find(_=>_.uid===E.uid),I=E.targetUid?e.units.find(_=>_.uid===E.targetUid):void 0;if(I&&I.side!==r?(h+=14,I.hp<=2&&(h+=30),(b(I.cardId).threat||I.isCurry)&&(h+=18),I.cardId==="sasaki"&&I.y===_e&&(h+=45)):h+=8,A.cardId==="ham"&&!A.charged&&(h+=10),A.cardId==="doctor"&&(h+=6),A.cardId==="turmeric_rice"&&!A.isCurry)j(e,A)?(h+=28,Ie(e,A,A.x,A.y)&&(h+=10)):I&&I.hp>1&&(h-=7);else if(A.cardId==="spicy_thali"&&j(e,A)&&I){let _=g.filter(S=>S.y===I.y).length,C=Ie(e,A,A.x,A.y)?10:0;h+=C+Math.max(0,_-1)*20}else A.cardId==="empty_retort"&&E.x!==void 0&&E.y!==void 0?(j(e,A)&&(h+=16),e.traps.some(_=>_.x===E.x&&_.y===E.y&&_.side!==r)&&(h-=30)):O(A.cardId)&&j(e,A)?(h+=12,A.cardId==="sweet_lassi"&&(h+=I&&I.hp<I.maxhp?6:2)):A.cardId==="sweet_lassi"?h+=I&&I.hp<I.maxhp?6:2:A.cardId==="rakkyo"&&I&&(I.isCurry||I.hp>=6)?h+=16:A.cardId==="fukujinzuke"&&I?(g.some(C=>C.uid!==I.uid&&M(I,C)===1)||O(I.cardId))&&(h+=10):A.cardId==="water_drinker"&&I&&(we(I.cardId)||I.cardId==="hard_rice"||I.charged)&&(h+=8);let v=A.cardId==="lever_mash_time"&&E.secondaryTargetUid?e.units.find(_=>_.uid===E.secondaryTargetUid):I;if(A.cardId==="coin_stack_spectator"&&(h+=6),A.cardId==="lever_mash_time"&&(v&&v.side!==r?(h+=10,v.hp<=1&&(h+=24)):I&&l&&l.targetUids.includes(I.uid)&&m.some(_=>ve(e,_,I))?h+=18:h-=6),I&&I.side!==r&&oe(e,A,I)&&(h+=26,A.cardId==="onomatopoeia_gamer"||A.cardId==="one_frame_chance"||A.cardId==="forgotten_combo_finger"?h+=10:A.cardId==="yukkuri_fast"&&(h+=8),I.cardId==="crouching_mp"&&!X(I)&&(A.hp<=2&&I.hp>4?h-=24:h-=11)),v&&v.side!==r&&!oe(e,A,v)&&!ae(e,r)){let _=k.filter(S=>S.uid!==A.uid),C=!!(e.reserve[r]&&W(e.reserve[r]));if(_.length>0||C){let S=v.cardId==="crow_pigeon_turf"&&!X(v);_.some(R=>ve(e,R,v))&&!S&&v.hp>1?h+=13:!S&&v.hp>1?h+=7:S&&x&&v.hp>2&&(h-=6)}}if(A.cardId==="bgm_only_listener"&&l&&l.targetUids.some(C=>a.some(S=>S.uid===C))){let C=m.length>0&&l.targetUids.some(S=>{let B=a.find(R=>R.uid===S);return B?m.some(R=>ve(e,R,B)):!1});h+=C?40:24}I&&I.side!==r&&l&&m.some(_=>_.uid===I.uid)&&l.targetUids.some(C=>{let S=a.find(B=>B.uid===C);return S?ve(e,I,S):!1})&&(h+=14,(A.cardId==="kisei"||A.cardId==="water_drinker")&&(h+=14),(A.cardId==="maap"||A.cardId==="celebu"||A.cardId==="fukujinzuke"||A.cardId==="chair_scrape_sound"||A.cardId==="forgotten_combo_finger"||A.cardId==="unblockable_claim"||A.cardId==="wani"||A.cardId==="free_naan"||A.cardId==="corner_freeze")&&(h+=10)),A.cardId==="dead_button_stick"&&I&&W(I.cardId)||A.cardId==="failed_throw_tech"&&I&&I.moveLock>0?h+=12:A.cardId==="misunderstood_okizeme"&&E.x!==void 0&&E.y!==void 0&&e.traps.some(_=>_.x===E.x&&_.y===E.y&&_.side!==r)&&(h-=30)}else E.type==="DEPLOY"?h+=Qt(e,r,E):h-=5;h>w&&(w=h,D=E)}return D}let u=Mr[o],p=d.filter(a=>a.type!=="PASS");if(p.length===0)return d[0];let c=V(e,r),f=c.length,y=p.map(a=>{let i=0;if(a.type==="MOVE"){let l=e.units.find(k=>k.uid===a.uid);i-=Math.abs(a.y-_e)*2*u.tacticalWeight,te(e.round,a.x,a.y)>0&&(i-=12*u.tacticalWeight),l.cardId==="sasaki"&&a.y===_e&&(i+=25*u.signatureWeight),l.cardId==="ham"&&g.some(k=>Math.abs(k.x-a.x)+Math.abs(k.y-a.y)>=3)&&(i+=6*u.signatureWeight);let m=c.filter(k=>k.uid!==l.uid&&M({x:a.x,y:a.y},k)===1);m.length>0&&!Se(e,r,a.x,a.y)&&(we(l.cardId)&&!l.isCurry||m.some(k=>we(k.cardId)&&!k.isCurry))&&(i+=7*u.signatureWeight,(l.cardId==="turmeric_rice"&&!l.isCurry||m.some(k=>k.cardId==="second_day_pot"||k.cardId==="turmeric_rice"&&!k.isCurry))&&(i+=6*u.signatureWeight))}else if(a.type==="ACTIVE"){let l=e.units.find(k=>k.uid===a.uid),m=a.targetUid?e.units.find(k=>k.uid===a.targetUid):void 0;if(m&&m.side!==r?(i+=14*u.tacticalWeight,m.hp<=2&&(i+=30*u.tacticalWeight),(b(m.cardId).threat||m.isCurry)&&(i+=18*u.tacticalWeight),m.cardId==="sasaki"&&m.y===_e&&(i+=45*u.tacticalWeight)):i+=8*u.tacticalWeight,l.cardId==="ham"&&!l.charged&&(i+=10*u.signatureWeight),l.cardId==="doctor"&&(i+=6*u.tacticalWeight),l.cardId==="turmeric_rice"&&!l.isCurry&&j(e,l))i+=24*u.signatureWeight;else if(l.cardId==="spicy_thali"&&j(e,l)&&m){let k=g.filter(D=>D.y===m.y).length,x=Ie(e,l,l.x,l.y)?8:0;i+=(x+Math.max(0,k-1)*14)*u.signatureWeight}else O(l.cardId)&&j(e,l)?i+=9*u.signatureWeight:l.cardId==="sweet_lassi"&&(i+=6*u.tacticalWeight)}else if(a.type==="DEPLOY"){let l=Qt(e,r,a),m=f<=1?Math.max(u.tacticalWeight,o==="story1"?.45:.85):u.tacticalWeight;i+=l*m}return{act:a,tactical:i,noisy:i+t()*u.noise}});if(f<=1&&o!=="story1"){let a=y.filter(i=>i.act.type==="DEPLOY");if(a.length>0&&t()<.78)return a.sort((i,l)=>l.noisy-i.noisy),a[0].act}let n=t();if(n<u.blunderChance&&y.length>1){let a=[...y].sort((l,m)=>l.tactical-m.tactical),i=Math.max(1,Math.ceil(a.length*.5));return a[Math.floor(t()*i)].act}if(n<u.blunderChance+u.randomActionChance)return p[Math.floor(t()*p.length)];let s=y.filter(a=>a.act.type==="MOVE");return s.length>0&&t()<u.hesitateActiveChance?(s.sort((a,i)=>i.noisy-a.noisy),s[0].act):(y.sort((a,i)=>i.noisy-a.noisy),y[0].act)}var rt={unitCountDiff:3.6,hpDiff:2.5,killDiff:2.8,reserveValue:2.4,soloRisk:3.8,erosionExposure:1.5,rangeThreat:1.35,centerControl:.45,chougouReady:.95,comboMarkValue:1.25,sasakiProgress:2.6,curryChargeBuff:1.25,statusControl:.9,threatAlive:.85,lowHpVulnerability:.95,counterMatchup:.65},ot=1e4,$r=-1e4,Ur=-18,Dr=new Set(["misunderstood_okizeme","chair_scrape_sound","corner_freeze","lever_mash_time","bgm_only_listener","bad_footsies","cabinet_ashtray","yukkuri_fast","forgotten_combo_finger","unblockable_claim","neko","wani","celebu","kisei","uyu","fukujinzuke","free_naan","empty_retort","water_drinker","instant_coffee"]);function ce(e){return O(e)||e==="turmeric"||e==="burnt_onion"}function fe(e){return Dr.has(e)}function De(e,r,o,t){if(e.hp<=0||r.hp<=0||e.sealed>0||e.side===r.side)return 0;let d=Math.abs(r.x-e.x),g=(r.y-e.y)*q(e.side),u=Math.abs(r.y-e.y),p=d+u,c=e.nextAtkBonus??0;if(e.isCurry)return p<=2?(p===1?3:2)+c:0;switch(e.cardId){case"maap":return d===0&&g===1?2+c:0;case"soutou":return d===0&&g===1?(r.hp>=6?4:2)+c:0;case"kekkai":case"celebu":case"taakaku":return d===0&&g===1?1+c:0;case"dangan":return d===0&&g===1?3+c:0;case"sasaki":case"sokudo":case"turmeric_rice":return p===1?1+c:0;case"karaage":case"turmeric":case"hard_rice":case"jab_spam_man":return p===1?2+c:0;case"neko":case"misunderstood_okizeme":return e.moveLock===0&&p<=2?1+c:0;case"empty_retort":return e.moveLock===0&&p<=2?(o?3:1)+c:0;case"ishi":case"cabinet_ashtray":return d===0&&g>=1&&g<=2?1+c:0;case"second_day_pot":case"wrong_ratio":case"burnt_onion":return d===0&&g>=1&&g<=2?2+c:0;case"wani":case"free_naan":return p===1?2+c:d===0?1+c:0;case"corner_freeze":return p===1?2+c:d===0&&u<=2?1+c:0;case"uyu":case"bad_footsies":return d===2&&g===2?2+c:0;case"ham":return e.charged&&p>=3&&p<=4?3+c:0;case"nafuda":return 1+c;case"kisei":case"spicy_thali":case"water_drinker":case"crow_pigeon_turf":case"crouching_mp":return p<=2?2+c:0;case"fukujinzuke":return p<=2?(O(r.cardId)?2:1)+c:0;case"rakkyo":return p<=2?(r.isCurry||r.hp>=6?4:2)+c:0;case"instant_coffee":case"big_naan":return p<=2?(o?2:1)+c:0;case"garam_masala":return p<=2?(o?3:2)+c:0;case"spice_100":return p<=2?(e.hp<=2?3:2)+c:0;case"onomatopoeia_gamer":case"one_frame_chance":return p<=2?(t?4:2)+c:0;case"forgotten_combo_finger":return p<=2?(t?3:1)+c:0;case"yukkuri_fast":return p<=2?(t?3:2)+c:0;case"unblockable_claim":return p<=2?2+c:0;case"bgm_only_listener":case"chair_scrape_sound":return p<=2?1+c:0;case"dead_button_stick":return p<=2?(W(r.cardId)?3:2)+c:0;case"failed_throw_tech":return p<=2?(r.moveLock>0?3:2)+c:0;default:return 0}}function Br(e,r,o){if(!e)return 0;let t=b(e),d=.65+t.hp*.1;t.threat&&(d+=.35),(W(e)||O(e))&&(d+=.12);let g=o.erosionSchedule[1]?.startRound??He(o)+2;return r>=g&&(d*=.85),d}function or(e,r,o){let t=0;for(let d=0;d<e.length;d++)t+=Br(e[d],r,o);return t}function nr(e,r){let o=F(r),t=Y(e),d=ye(e),g=(t.boardW-1)/2,u=Math.max(1,d),p=Math.max(1,g),c=e.units,f=c.length,y=0,n=0,s=0,a=0,i=99,l=99,m=0,k=0,x=0,D=0,w=0,E=0,h=0,A=0,I=0,v=0,_=0,C=0,S=0,B=0,R=0,T=0,U=0,L=0,H=0,G=0,K=e.round,Ye=K>=He(t)-2&&K<Yt(t),ct=e.comboState?.[r]??null,fr=e.comboState?.[o]??null,mr=ae(e,r),pr=ae(e,o);for(let ue=0;ue<f;ue++){let P=c[ue];if(P.hp<=0)continue;let ee=P.side===r,xe=b(P.cardId);ee?(y++,s+=P.hp,P.hp<i&&(i=P.hp)):(n++,a+=P.hp,P.hp<l&&(l=P.hp));let ge=te(K,P.x,P.y,t),ie=0;if(ge>0&&(ie+=P.hp<=ge?1.8:ge*.65),Ye){let N=te(K+2,P.x,P.y,t);N>ge&&(ie+=(N-ge)*(P.hp<=N?.55:.25))}ee?m+=ie:k+=ie;let re=(1-Math.abs(P.y-d)/u)*.5+(1-Math.abs(P.x-g)/p)*.12;if(ee?x+=re:D+=re,xe.threat&&(ee?S++:B++),P.hp<=2){let N=P.hp===1?1:.45;ee?R+=N:T+=N}let Re=0;P.sealed>0&&(Re+=.7),(P.buffSealed??0)>0&&(Re+=.45),P.moveLock>0&&(Re+=.5),ee?_+=Re:C+=Re;let ke=0;if(P.isCurry&&(ke+=1.3),P.cardId==="ham"&&P.charged&&(ke+=.85),P.nextAtkBonus&&(ke+=.45*P.nextAtkBonus),ee?I+=ke:v+=ke,P.cardId==="sasaki"&&!X(P)){let N=0;P.centerCount>=2?N+=3.2:P.centerCount===1&&(N+=1.05),P.y===d&&(N+=.75),ee?h+=N:A+=N}let ut=!1,Vt=!1,Ht=!1;for(let N=0;N<f;N++){if(ue===N)continue;let z=c[N];z.hp<=0||M(P,z)!==1||(z.side===P.side?(ut=!0,z.cardId==="turmeric"&&!X(z)&&(Vt=!0)):z.cardId==="hard_rice"&&!X(z)&&(Ht=!0))}let Lt=ut&&!Ht&&P.sealed===0&&(P.buffSealed??0)===0;if(Lt&&O(P.cardId)&&!P.isCurry){let N=.65;P.cardId==="turmeric_rice"?N+=.65:(P.cardId==="spicy_thali"||P.cardId==="second_day_pot")&&(N+=.3),Vt&&(N+=.4),ee?w+=N:E+=N}else ut&&!X(P)&&(P.cardId==="turmeric"||P.cardId==="burnt_onion")&&(ee?w+=.25:E+=.25);let lt=ee?ct:fr,xr=!(ee?mr:pr)&&lt!==null&&lt.initiatorUid!==P.uid&&W(P.cardId)&&P.sealed===0&&(P.buffSealed??0)===0,Xe=0;for(let N=0;N<f;N++){let z=c[N];if(z.hp<=0||z.side===P.side)continue;let ft=xr&&lt.targetUids.includes(z.uid),mt=De(P,z,Lt,ft);if(mt>0){let me=mt>=z.hp?1.15:.3*mt;z.cardId==="sasaki"&&z.y===d&&(me+=.35),ft&&z.cardId==="crouching_mp"&&!X(z)&&(me-=P.hp<=2?.9:.35),me>Xe&&(Xe=me)}if(P.sealed===0){let me=0;xe.counters&&xe.counters.includes(z.cardId)&&(me+=.35),(P.cardId==="rakkyo"||P.cardId==="soutou")&&(z.isCurry||z.hp>=6)&&(me+=.4),P.cardId==="dead_button_stick"&&W(z.cardId)&&(me+=.35),P.cardId==="failed_throw_tech"&&z.moveLock>0&&(me+=.45),P.cardId==="hard_rice"&&!X(P)&&O(z.cardId)&&!z.isCurry&&M(P,z)===1&&(me+=.65),ee?U+=me:L+=me}}ee?H+=Xe:G+=Xe}for(let ue=0;ue<e.traps.length;ue++)e.traps[ue].side===r?I+=.35:v+=.35;let $t=(ue,P)=>{let ee=e.comboState?.[ue];if(!ee||ae(e,ue))return 0;let xe=null;for(let ie=0;ie<f;ie++){let re=c[ie];if(re.hp>0&&re.side===P&&ee.targetUids.includes(re.uid)){xe=re;break}}if(!xe)return 0;let ge=0;for(let ie=0;ie<f;ie++){let re=c[ie];if(re.hp>0&&re.side===ue&&re.uid!==ee.initiatorUid&&W(re.cardId)&&re.sealed===0&&(re.buffSealed??0)===0){let ke=M(re,xe)<=2?1.35:.65;xe.cardId==="crouching_mp"&&!X(xe)&&(ke-=re.hp<=2?.8:.3),ke>ge&&(ge=ke)}}return ge===0&&he(e,ue).some(ie=>W(ie))&&(ge=.35),ge},hr=$t(r,o),gr=$t(o,r),Ut=he(e,r),Dt=he(e,o),yr=Ut.length>0,br=Dt.length>0,Bt=0,Wt=0;return y===1&&yr&&(Bt=i<=2?2.2:i<=3?1.1:.35),n===1&&br&&(Wt=l<=2?2.2:l<=3?1.1:.35),{unitCountDiff:y-n,hpDiff:(s-a)*.25,killDiff:(e.kills[r]-e.kills[o])/e.killsToWin*3,reserveValue:or(Ut,K,t)-or(Dt,K,t),soloRisk:Wt-Bt,erosionExposure:k-m,rangeThreat:H-G,centerControl:x-D,chougouReady:w-E,comboMarkValue:hr-gr,sasakiProgress:h-A,curryChargeBuff:I-v,statusControl:C-_,threatAlive:S-B,lowHpVulnerability:T-R,counterMatchup:U-L}}function St(e,r,o=rt){if(e.winner!==null)return e.winner===r?ot-e.turnCount:e.winner==="draw"?Ur:$r+e.turnCount;let t=nr(e,r);return Wr(t,o)}function Wr(e,r){return e.unitCountDiff*r.unitCountDiff+e.hpDiff*r.hpDiff+e.killDiff*r.killDiff+e.reserveValue*r.reserveValue+e.soloRisk*r.soloRisk+e.erosionExposure*r.erosionExposure+e.rangeThreat*r.rangeThreat+e.centerControl*r.centerControl+e.chougouReady*r.chougouReady+e.comboMarkValue*r.comboMarkValue+e.sasakiProgress*r.sasakiProgress+e.curryChargeBuff*r.curryChargeBuff+e.statusControl*r.statusControl+e.threatAlive*r.threatAlive+e.lowHpVulnerability*r.lowHpVulnerability+e.counterMatchup*r.counterMatchup}var ir=[];function nt(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function Vr(e){switch(e.type){case"ACTIVE":return`0:${e.uid}:${e.targetUid??""}:${e.secondaryTargetUid??""}:${e.x??-1}:${e.y??-1}`;case"DEPLOY":return`1:${e.cardId}:${e.x}:${e.y}`;case"MOVE":return`2:${e.uid}:${e.x}:${e.y}`;case"PASS":return"3:PASS"}}function Ne(e,r,o,t=5){let d=[...e].sort((y,n)=>n.score-y.score),g=Math.min(t,d.length);if(g<=1||r<=0)return d[0].item;let u=d[0].score,p=new Array(g),c=0;for(let y=0;y<g;y++){let n=Math.exp(Math.max(-20,(d[y].score-u)/r));p[y]=n,c+=n}let f=o()*c;for(let y=0;y<g;y++)if(f-=p[y],f<=0)return d[y].item;return d[g-1].item}function Hr(e){let r=b(e),o=r.hp*2.1;return r.threat&&(o+=7.5),r.move==="orth"?o+=1.6:r.move==="jump"||r.move==="warp"?o+=1.4:r.move==="diag"?o+=1.1:r.move==="side"?o+=.9:r.move==="none"&&(o-=.8),(e==="sasaki"||e==="turmeric_rice"||e==="spicy_thali")&&(o+=2),(e==="onomatopoeia_gamer"||e==="forgotten_combo_finger")&&(o+=1.6),(e==="unblockable_claim"||e==="crouching_mp"||e==="spice_100")&&(o+=1.8),(e==="big_naan"||e==="wrong_ratio"||e==="karaage"||e==="maap")&&(o+=1.4),(e==="failed_throw_tech"||e==="dead_button_stick")&&(o+=1.2),(e==="kisei"||e==="wani"||e==="fukujinzuke"||e==="rakkyo")&&(o+=1.1),(e==="doctor"||e==="coin_stack_spectator")&&(o-=1.2),o}function it(e,r={strength:"strong"}){let o=e.pickTurn,t=e.picks[o],d=e.picks[F(o)],g=r.strength==="weak",u=r.explorationNoise??(g?2.6:0),p=r.temperature??(g?1.7:0),c=nt(e,37121+e.pool.length*53+(r.rngSalt??0)),f=d.filter(h=>b(h).threat),y=d.some(h=>W(h)),n=d.some(h=>O(h)),s=d.some(h=>b(h).hp>=6||h==="turmeric_rice"),a=t.some(h=>O(h)),i=t.includes("turmeric"),l=t.includes("turmeric_rice"),m=t.some(h=>W(h)),k=t.some(h=>fe(h)),x=t.some(h=>h==="forgotten_combo_finger"||h==="instant_coffee"||h==="ori"),D=t.some(h=>h==="doctor"||h==="sweet_lassi"||h==="coin_stack_spectator"),w=t.some(h=>b(h).move==="none"),E=e.pool.map(h=>{let A=b(h),I=Hr(h);h==="turmeric"&&a&&(I+=4.5),h==="turmeric"&&l&&(I+=4.2),h==="turmeric_rice"&&i&&(I+=4.5),O(h)&&(a||i)&&(I+=2.2),h==="burnt_onion"&&a&&(I+=2),m&&fe(h)&&(I+=3.2),m&&W(h)&&(I+=2.4),W(h)&&k&&(I+=2.6),h==="failed_throw_tech"&&x&&(I+=3),(h==="forgotten_combo_finger"||h==="instant_coffee"||h==="ori")&&t.includes("failed_throw_tech")&&(I+=2.4),(h==="doctor"||h==="coin_stack_spectator")&&D&&(I-=4.5),A.move==="none"&&w&&(I-=3.2);let v=A.counters??[];for(let _ of d)v.includes(_)&&(I+=b(_).threat?5.2:2.8);y&&((h==="bgm_only_listener"||h==="crow_pigeon_turf"||h==="dead_button_stick"||h==="crouching_mp")&&(I+=4.2),h==="kisei"&&(I+=2)),n&&((h==="hard_rice"||h==="fukujinzuke"||h==="water_drinker")&&(I+=3.8),h==="rakkyo"&&d.includes("turmeric_rice")&&(I+=3.6)),s&&(h==="soutou"||h==="rakkyo")&&(I+=3.4),f.includes("sasaki")&&(h==="kisei"||h==="wani"||h==="taakaku")&&(I+=3.2),d.includes("turmeric_rice")&&h==="turmeric"&&(I+=3),d.includes("turmeric")&&h==="turmeric_rice"&&(I+=3.2),y&&W(h)&&A.threat&&(I+=2);for(let _ of d)(b(_).counters??[]).includes(h)&&(I-=A.threat?2.5:1.5);return u>0&&(I+=(c()-.5)*2*u),{item:h,score:I}});return p>0?Ne(E,p,c,4):(E.sort((h,A)=>A.score-h.score||(h.item<A.item?-1:h.item>A.item?1:0)),E[0].item)}function Lr(e,r){let o=[],t=[],d=g=>{if(t.length===r){o.push([...t]);return}for(let u=g;u<=e.length-(r-t.length);u++)t.push(e[u]),d(u+1),t.pop()};return d(0),o}function Fr(e,r,o){let t=Y(e),d=e.picks[r],g=V(e,F(r)),u=o.strength==="weak",p=o.explorationNoise??(u?2.4:0),c=o.temperature??(u?1.5:0),f=nt(e,37378+(r==="A"?11:23)+(o.rngSalt??0)),y=t.boardW,n=(y-1)/2,s=Math.max(1,n),a=Lr(d,t.initialPlaced),i=g.some(k=>k.cardId==="spicy_thali"),l=(k,x)=>{let D=b(k),w=(1-Math.abs(x-n)/s)*1.6,E=Math.abs(x-n);if(k==="sasaki"&&E<=1&&(w+=3.5-E*.8),(k==="second_day_pot"||k==="burnt_onion"||k==="taakaku")&&E<=1&&(w+=2.6-E*.5),k==="ham"&&x>0&&x<y-1&&(w+=1.4),k==="uyu"||k==="bad_footsies"){let h=(x>=2?1:0)+(x<=y-3?1:0);w+=h===2?2.8:h===1?.8:-2.5}D.move==="none"&&E<=1&&(w+=1.2);for(let h of g){let A=Math.abs(h.x-x);A===0?((D.counters??[]).includes(h.cardId)&&(w+=5.5),(k==="wani"||k==="free_naan"||k==="corner_freeze")&&(w+=2.4),D.threat&&(b(h.cardId).counters??[]).includes(k)&&(w-=6.5),k==="ham"&&(h.cardId==="wani"||h.cardId==="sokudo")&&(w-=3.5)):A===2?((k==="uyu"||k==="bad_footsies")&&(w+=2.5),k==="ham"&&(w+=1.6)):A===1&&(D.counters??[]).includes(h.cardId)&&(w+=1.8)}return w},m=[];for(let k of a){let x=new Set(k),D=d.filter(T=>!x.has(T)),w=0,E=!1,h=!1,A=!1,I=!1,v=!1;for(let T of k){let U=b(T);w+=U.hp*1.1,U.threat&&(w+=3.2),ce(T)&&(E=!0),T==="turmeric"&&(h=!0),O(T)&&(A=!0),W(T)&&(I=!0),fe(T)&&(v=!0),g.length>0&&(U.counters??[]).some(L=>g.some(H=>H.cardId===L))&&(w+=4.2)}h&&A&&(w+=4),I&&v&&(w+=3.2);for(let T of D){let U=b(T);(T==="doctor"||T==="coin_stack_spectator")&&(w+=4.2),T==="sweet_lassi"&&(w+=1.6),(T==="soutou"||T==="rakkyo")&&g.length>0&&!g.some(L=>L.hp>=6||L.cardId==="turmeric_rice")&&(w+=2.6),T==="dead_button_stick"&&g.length>0&&!g.some(L=>W(L.cardId))&&(w+=2.2),g.length>0&&(U.counters??[]).some(L=>g.some(H=>H.cardId===L))&&(w-=2.4)}let _=[...k].sort((T,U)=>{let L=H=>{let G=b(H),K=G.hp;return g.length>0&&(G.counters??[]).some(Ye=>g.some(ct=>ct.cardId===Ye))&&(K+=12),H==="sasaki"&&(K+=10),(H==="turmeric"||H==="turmeric_rice")&&(K+=8),ce(H)&&(K+=5),G.threat&&(K+=4),K};return L(U)-L(T)||(T<U?-1:T>U?1:0)}),C=new Array(y).fill(null),S=[],B=w;for(let T of _){let U=-1,L=-1e9;for(let H=0;H<y;H++){if(C[H]!==null)continue;let G=l(T,H);for(let K of S)Math.abs(H-K.col)===1?ce(T)||ce(K.cid)?G+=4.8:W(T)&&fe(K.cid)||W(K.cid)&&fe(T)?G+=2:i&&!E&&(G-=2):Math.abs(H-K.col)<=2&&(G+=.4);G>L&&(L=G,U=H)}C[U]=T,S.push({cid:T,col:U}),B+=L}p>0&&(B+=(f()-.5)*2*p);let R=C.map(T=>T??"_").join("|");m.push({item:C,score:B,key:R})}return c>0?Ne(m,c,f,4):(m.sort((k,x)=>x.score-k.score||(k.key<x.key?-1:k.key>x.key?1:0)),m[0].item)}function st(e,r,o={strength:"strong"}){let t=Y(e),d=e.picks[r];if(t.boardW!==3||t.initialPlaced!==2||d.length!==3)return Fr(e,r,o);let g=V(e,F(r)),u=o.strength==="weak",p=o.explorationNoise??(u?2.4:0),c=o.temperature??(u?1.5:0),f=nt(e,37378+(r==="A"?11:23)+(o.rngSalt??0)),y=[],n=[[0,1],[1,0],[1,2],[2,1],[0,2],[2,0]];for(let s=0;s<3;s++){let a=d[s],i=d.filter((h,A)=>A!==s),l=i[0],m=i[1],k=b(l),x=b(m),D=b(a),w=(k.hp+x.hp)*1.1;k.threat&&(w+=3.2),x.threat&&(w+=3.2),(a==="doctor"||a==="coin_stack_spectator")&&(w+=4.2),a==="sweet_lassi"&&(w+=1.6),(a==="soutou"||a==="rakkyo")&&g.length>0&&!g.some(h=>h.hp>=6||h.cardId==="turmeric_rice")&&(w+=2.6),a==="dead_button_stick"&&g.length>0&&!g.some(h=>W(h.cardId))&&(w+=2.2);let E=ce(l)||ce(m);(l==="turmeric"&&O(m)||m==="turmeric"&&O(l))&&(w+=4),(W(l)&&fe(m)||W(m)&&fe(l))&&(w+=3.4),g.length>0&&((k.counters??[]).some(h=>g.some(A=>A.cardId===h))||(x.counters??[]).some(h=>g.some(A=>A.cardId===h)))&&(w+=4.5),g.length>0&&(D.counters??[]).some(h=>g.some(A=>A.cardId===h))&&(w-=2.5);for(let[h,A]of n){let I=[null,null,null];I[h]=l,I[A]=m;let v=w,_=Math.abs(h-A)===1;_&&E&&(v+=5.5),_&&(W(l)&&fe(m)||W(m)&&fe(l))&&(v+=2.4);let C=(B,R)=>{let T=b(B),U=0;R===1?(B==="sasaki"&&(U+=3.5),(B==="second_day_pot"||B==="burnt_onion"||B==="taakaku")&&(U+=2.8),B==="ham"&&(U+=1.4),(B==="uyu"||B==="bad_footsies")&&(U-=2.5)):(B==="uyu"||B==="bad_footsies")&&(U+=2.8),T.move==="none"&&R===1&&(U+=1.2);for(let L of g)L.x===R?((T.counters??[]).includes(L.cardId)&&(U+=5.5),(B==="wani"||B==="free_naan"||B==="corner_freeze")&&(U+=2.4),T.threat&&(b(L.cardId).counters??[]).includes(B)&&(U-=6.5),B==="ham"&&(L.cardId==="wani"||L.cardId==="sokudo")&&(U-=3.5),L.cardId==="spicy_thali"&&_&&(U-=1.2)):Math.abs(L.x-R)===2&&((B==="uyu"||B==="bad_footsies")&&(U+=2.5),B==="ham"&&(U+=1.8));return U};v+=C(l,h)+C(m,A),_&&!E&&g.some(B=>B.cardId==="spicy_thali")&&(v-=2.2),p>0&&(v+=(f()-.5)*2*p);let S=`${I[0]??"_"}|${I[1]??"_"}|${I[2]??"_"}`;y.push({item:I,score:v,key:S})}}return c>0?Ne(y,c,f,4):(y.sort((s,a)=>a.score-s.score||(s.key<a.key?-1:s.key>a.key?1:0)),y[0].item)}function Be(e,r){for(let o=0;o<e.length;o++){let t=e[o];if(t.uid===r&&t.hp>0)return t}}function Or(e,r,o){let t=Y(e);if(t.boardW*t.boardH<=20)return o;let d=ye(e),g=(t.boardW-1)/2,u=e.units,p=[],c=new Map,f=new Map,y=(n,s,a,i)=>{let l=(t.boardH-Math.abs(s-d))*1.1+(t.boardW-Math.abs(n-g))*.4;!a&&te(e.round,n,s,t)>0&&(l-=8);let m=99,k=!1;for(let x=0;x<u.length;x++){let D=u[x];if(D.hp<=0||D.uid===i)continue;let w=Math.abs(D.x-n)+Math.abs(D.y-s);D.side!==r?(w<m&&(m=w),a&&w===1&&(l+=14),a&&w===2&&(l+=6),!a&&w===1&&(l+=10),!a&&w===2&&(l+=5)):w===1&&(k=!0)}return!a&&k&&(l+=2.5),m<99&&(l+=Math.max(0,6-m)*1.8),l};for(let n=0;n<o.length;n++){let s=o[n];if(s.type==="MOVE"){let a=Be(u,s.uid);if(a&&b(a.cardId).move==="warp"){let i=c.get(s.uid);i||(i=[],c.set(s.uid,i)),i.push({act:s,prio:y(s.x,s.y,!1,s.uid)});continue}}else if(s.type==="ACTIVE"&&s.targetUid===void 0&&s.x!==void 0&&s.y!==void 0){let a=Be(u,s.uid);if(a&&(a.cardId==="ori"||a.cardId==="school_corridor")){let i=f.get(s.uid);i||(i=[],f.set(s.uid,i)),i.push({act:s,prio:y(s.x,s.y,!0,s.uid)});continue}}p.push(s)}for(let n of c.values()){n.sort((a,i)=>i.prio-a.prio);let s=Math.min(10,n.length);for(let a=0;a<s;a++)p.push(n[a].act)}for(let n of f.values()){n.sort((a,i)=>i.prio-a.prio);let s=Math.min(8,n.length);for(let a=0;a<s;a++)p.push(n[a].act)}return p}function jr(e,r,o){let t=Y(e),d=ye(e),g=e.units;if(r.type==="ACTIVE"){let u=50,p=r.targetUid?Be(g,r.targetUid):void 0;if(p&&p.side!==e.turnSide){u+=25,p.hp<=2?u+=60:p.hp<=3&&(u+=25),p.cardId==="sasaki"&&p.y===d&&(u+=45),(b(p.cardId).threat||p.isCurry)&&(u+=20);let c=Be(g,r.uid);c&&oe(e,c,p)&&(u+=40)}else if(r.secondaryTargetUid){let c=Be(g,r.secondaryTargetUid);c&&(u+=c.hp<=1?65:22)}return u}if(r.type==="DEPLOY")return o<=1?110:35;if(r.type==="MOVE"){let u=15-Math.abs(r.y-d)*3,p=Be(g,r.uid);return p&&p.cardId==="sasaki"&&r.y===d&&(u+=80),te(e.round,r.x,r.y,t)>0&&(u-=12),u}return-100}function at(e,r,o={strength:"strong"}){let t=o.weights??rt,d=be(e,r);if(d.length<=1)return d[0];let g=Or(e,r,d),u=o.strength==="weak",p=o.explorationNoise??(u?1.45:0),c=o.temperature??(u?1.35:0),f=nt(e,37635+e.round*131+(r==="A"?5:17)+(o.rngSalt??0)),y=e.log.length>0?{...e,log:ir}:e,n=[],s=null,a="";for(let I=0;I<g.length;I++){let v=g[I];if(v.type==="PASS"&&g.length>1)continue;let _=Ae(y,v),C=Vr(v);_.winner===r&&!u&&p===0&&(s===null||C<a)&&(s=v,a=C);let S=St(_,r,t);n.push({act:v,next:_,v1:S,key:C})}if(s!==null)return s;if(u){let I=n.map(v=>({item:v.act,score:v.v1+(p>0?(f()-.5)*2*p:0)}));return Ne(I,c,f,4)}n.sort((I,v)=>v.v1-I.v1||(I.key<v.key?-1:I.key>v.key?1:0));let i=Math.min(o.maxMyCandidates??4,n.length),l=o.maxOppResponses??5,m=F(r),k=n[0].v1,x=-1/0,D=n[0].act,w=-1/0,E=-1/0,h=n[0].key,A=[];for(let I=0;I<i;I++){let v=n[I];if(I>=2&&k-v.v1>10.5&&v.v1>-ot+500)break;let _=v.next,C;if(_.winner!==null||_.turnSide!==m)C=v.v1;else{let S=be(_,m),B=0;for(let H=0;H<_.units.length;H++){let G=_.units[H];G.hp>0&&G.side===m&&B++}let R=[];for(let H=0;H<S.length;H++){let G=S[H];G.type==="PASS"&&S.length>1||R.push({act:G,prio:jr(_,G,B)})}R.length===0&&R.push({act:S[0],prio:-100}),R.sort((H,G)=>G.prio-H.prio);let T=_.log.length>0?{..._,log:ir}:_,U=Math.min(l,R.length),L=1/0;for(let H=0;H<U;H++){let G=Ae(T,R[H].act),K=St(G,r,t);if(K<L&&(L=K,p===0&&c===0&&L<x||L<=-ot+500))break}C=L}if(p>0||c>0){let S=p>0?(f()-.5)*2*p:0;A.push({item:v.act,score:C+S})}else(C>w+1e-9||Math.abs(C-w)<=1e-9&&(v.v1>E+1e-9||Math.abs(v.v1-E)<=1e-9&&v.key<h))&&(w=C,E=v.v1,h=v.key,D=v.act,w>x&&(x=w))}return p>0||c>0?Ne(A,Math.max(.01,c),f,4):D}var Gr={weak:{missRangeRate:.36,missBlindspotRate:.44,missConditionRate:.72,ignoreErosionRate:.5,missLethalRate:.32,threatScope:"adjacent",planHoldTurns:6,planSwitchChance:.14,draftFixationRate:.62,draftMissCounterRate:.75,actionNoise:15,reserveDelayRate:.48},strong:{missRangeRate:.1,missBlindspotRate:.14,missConditionRate:.46,ignoreErosionRate:.16,missLethalRate:.08,threatScope:"range",planHoldTurns:3,planSwitchChance:.68,draftFixationRate:.28,draftMissCounterRate:.3,actionNoise:6.2,reserveDelayRate:.12}};function It(e){let r=Gr[e.strength];return e.paramsOverride?{...r,...e.paramsOverride}:r}function At(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function ar(e){let r=2166136261;for(let o=0;o<e.length;o++)r^=e.charCodeAt(o),r=Math.imul(r,16777619);return r>>>0}function vt(e,r,o){if(o.preferredStyle)return o.preferredStyle;let t=e.initialPool.join(","),d=ar(`${t}|${r}|${o.strength}|${o.rngSalt??0}`),g=e.initialPool.some(c=>O(c)),u=e.initialPool.some(c=>W(c)),p=["melee","special","endurance"];return g&&p.push("chougou"),u&&p.push("combo"),p[d%p.length]}function Nr(e,r,o,t){let d=vt(e,r,o),g=V(e,r),u=V(e,F(r)),p=Math.floor(e.turnCount/Math.max(1,t.planHoldTurns)),f=ar(`${e.initialPool.join(",")}|${r}|${p}|${o.rngSalt??0}`)%1e3/1e3,y=g.some(m=>ce(m.cardId)&&!m.isCurry),n=g.some(m=>W(m.cardId)),s=ye(e),a=g.some(m=>m.cardId==="sasaki"||m.cardId==="ham"||m.cardId==="turmeric_rice"&&!m.isCurry),i=u.some(m=>m.cardId==="sasaki"&&m.y===s);if((d==="chougou"&&!y||d==="combo"&&!n||d==="special"&&!a)&&f<t.planSwitchChance)return y?"chougou":n?"combo":a?"special":"melee";if(o.strength==="strong"&&f<t.planSwitchChance){if(i)return"melee";if(y&&d!=="chougou"&&g.length>=2&&g.filter(k=>ce(k.cardId)).length>=2)return"chougou";if(n&&d!=="combo"&&e.comboState?.[r])return"combo"}return d}function wt(e,r){switch(r){case"melee":return e.id==="karaage"||e.id==="neko"||e.id==="maap"||e.id==="dangan"||e.id==="spice_100"||e.id==="garam_masala"||e.id==="jab_spam_man"||e.id==="misunderstood_okizeme"||e.id==="crouching_mp"||e.id==="onomatopoeia_gamer";case"special":return e.id==="sasaki"||e.id==="ham"||e.id==="turmeric_rice"||e.id==="turmeric"||e.id==="nafuda"||e.id==="one_frame_chance";case"chougou":return O(e.id)||e.id==="turmeric"||e.id==="burnt_onion";case"combo":return W(e.id)||e.id==="misunderstood_okizeme"||e.id==="chair_scrape_sound"||e.id==="lever_mash_time"||e.id==="corner_freeze";case"endurance":return e.id==="ori"||e.id==="school_corridor"||e.id==="doctor"||e.id==="sweet_lassi"||e.id==="coin_stack_spectator"||e.id==="kekkai"||e.id==="ishi"||e.id==="burnt_onion"||e.id==="cabinet_ashtray"||e.id==="big_naan"||e.id==="crow_pigeon_turf"||e.id==="bgm_only_listener"}}function Et(e,r={strength:"strong"}){let o=It(r),t=e.pickTurn,d=e.picks[t],g=e.picks[F(t)],u=vt(e,t,r),p=At(e,41217+e.pool.length*41+(r.rngSalt??0)),c=g.some(i=>W(i)),f=g.some(i=>O(i)),y=p()<o.draftFixationRate,n=p()>=o.draftMissCounterRate,s=e.pool[0],a=-1e9;for(let i of e.pool){let l=b(i),m=l.hp*1.6+p()*(r.strength==="weak"?10:4.5);l.threat&&(m+=y?18:10),wt(l,u)&&(m+=r.strength==="weak"?9.5:6),p()>=o.missConditionRate*.7&&(i==="turmeric"&&d.some(k=>O(k))&&(m+=4.5),W(i)&&d.some(k=>fe(k))&&(m+=3.5),fe(i)&&d.some(k=>W(k))&&(m+=3.5)),n&&((l.counters??[]).some(k=>g.includes(k))&&(m+=r.strength==="strong"?7.5:4),c&&(i==="bgm_only_listener"||i==="crow_pigeon_turf"||i==="dead_button_stick"||i==="crouching_mp")&&(m+=r.strength==="strong"?5:2.5),f&&(i==="hard_rice"||i==="fukujinzuke"||i==="rakkyo")&&(m+=r.strength==="strong"?4.5:2)),m>a&&(a=m,s=i)}return s}function Tt(e,r,o={strength:"strong"}){let t=Y(e),d=It(o),g=[...e.picks[r]],u=V(e,F(r)),p=vt(e,r,o),c=At(e,41474+(r==="A"?7:19)+(o.rngSalt??0)),f=g.map(m=>{let k=b(m),x=k.hp*1.2+c()*(o.strength==="weak"?6.5:2.8);return k.threat&&(x+=4.5),wt(k,p)&&(x+=3),(m==="doctor"||m==="coin_stack_spectator")&&(x-=o.strength==="strong"?5:1.5),o.strength==="strong"&&u.length>0&&(k.counters??[]).some(D=>u.some(w=>w.cardId===D))&&(x+=5.5),{cid:m,sc:x}});f.sort((m,k)=>k.sc-m.sc);let y=f.slice(0,t.initialPlaced).map(m=>m.cid),n=new Array(t.boardW).fill(null),s=Math.floor(t.boardW/2),a=(p==="chougou"||y.some(m=>ce(m)))&&c()>=d.missConditionRate,i=new Set,l=[];for(let m of y){let k=b(m),x=-1,D=-1e9;for(let w=0;w<t.boardW;w++){if(i.has(w))continue;let E=c()*(o.strength==="weak"?6:2.2);if(t.boardW>3&&(E+=Math.max(0,2-Math.abs(w-s))*.9),w===s&&(m==="sasaki"||m==="second_day_pot")&&(E+=3),c()>=d.missBlindspotRate&&(m==="uyu"||m==="bad_footsies")&&(t.boardW===3?w!==1&&(E+=3):w>=2&&w<=t.boardW-3&&(E+=3)),a&&l.some(h=>Math.abs(w-h)===1)&&(E+=6.5),u.length>0&&c()>=d.draftMissCounterRate*.6){let h=u.find(A=>A.x===w);h&&((k.counters??[]).includes(h.cardId)&&(E+=7),k.threat&&(b(h.cardId).counters??[]).includes(m)&&(E-=6.5))}E>D&&(D=E,x=w)}l.push(x),i.add(x),n[x]=m}return n}function sr(e,r,o,t,d,g){let u={...r,x:o,y:t};for(let p=0;p<d.length;p++){let c=d[p];if(!(c.sealed>0)){if(g==="adjacent"){if(M(c,u)===1)return!0}else if(De(c,u,!1,!1)>0)return!0}}return!1}function Mt(e,r,o={strength:"strong"}){let t=It(o),d=be(e,r);if(d.length<=1)return d[0];let g=d.filter(I=>I.type!=="PASS");if(g.length===0)return d[0];let u=At(e,41731+e.round*107+(r==="A"?3:13)+(o.rngSalt??0)),p=Y(e),c=ye(e),f=(p.boardW-1)/2,y=He(p)-2,n=Nr(e,r,o,t),s=V(e,r),a=F(r),i=V(e,a),l=u()>=t.missConditionRate,m=u()>=t.ignoreErosionRate,k=u()>=t.missBlindspotRate,x=u()>=t.missRangeRate,D=u()>=t.missLethalRate,w=e.comboState?.[a]??null,E=l?Le(e,a):[],h=g[0],A=-1e9;for(let I=0;I<g.length;I++){let v=g[I],_=(u()-.5)*2*t.actionNoise;if(v.type==="ACTIVE"){let C=e.units.find(T=>T.uid===v.uid),S=v.targetUid?e.units.find(T=>T.uid===v.targetUid):void 0,B=j(e,C),R=!!(S&&S.side!==r&&oe(e,C,S));if(S&&S.side!==r){let T=De(C,S,l&&B,l&&R);if(_+=13+T*2.5,T>=S.hp&&(D?_+=32:_-=10),(b(S.cardId).threat||S.isCurry)&&(_+=11),S.cardId==="sasaki"&&S.y===c&&(_+=o.strength==="strong"?36:18),R&&(l?(_+=n==="combo"?16:9,k&&S.cardId==="crouching_mp"&&!X(S)&&(_-=C.hp<=2?20:8)):_-=14),O(C.cardId)&&!C.isCurry)if(B)if(l){if(_+=n==="chougou"?13:7,C.cardId==="spicy_thali"){let U=i.filter(L=>L.y===S.y).length;_+=Math.max(0,U-1)*10}}else _-=10;else C.cardId==="turmeric_rice"&&S.hp>1&&l&&(_-=4);l&&!R&&!ae(e,r)&&s.some(U=>U.uid!==C.uid&&W(U.cardId)&&U.sealed===0)&&(_+=n==="combo"?6:2),C.cardId==="bgm_only_listener"&&w&&l&&w.targetUids.some(L=>s.some(H=>H.uid===L))&&(_+=o.strength==="strong"?26:12),n==="melee"&&M(C,S)===1&&(_+=5),n==="special"&&(C.cardId==="ham"||C.cardId==="sasaki"||C.isCurry)&&(_+=6),C.cardId==="rakkyo"&&(S.isCurry||S.hp>=6)&&(_+=12),C.cardId==="soutou"&&S.hp>=6&&(_+=12),C.cardId==="dead_button_stick"&&W(S.cardId)&&l&&(_+=9)}else{if(_+=8,C.cardId==="ham"&&!C.charged&&(_+=n==="special"?16:9),C.cardId==="turmeric_rice"&&!C.isCurry&&B&&(l?(_+=n==="chougou"||n==="special"?28:20,Ie(e,C,C.x,C.y)&&(_+=7)):_-=12),(C.cardId==="doctor"||C.cardId==="sweet_lassi"||C.cardId==="coin_stack_spectator")&&S&&S.side===r){let T=S.maxhp-S.hp;_+=T*(n==="endurance"?9:6)-(T===0?10:0)}if((C.cardId==="ori"||C.cardId==="school_corridor")&&(_+=n==="endurance"?12:5),C.cardId==="lever_mash_time")if(v.secondaryTargetUid){let T=i.find(U=>U.uid===v.secondaryTargetUid);_+=T&&T.hp<=1&&D?24:9}else _-=6}(C.cardId==="neko"||C.cardId==="empty_retort"||C.cardId==="misunderstood_okizeme")&&v.x!==void 0&&v.y!==void 0&&k&&e.traps.some(T=>T.x===v.x&&T.y===v.y&&T.side!==r)&&(_-=26)}else if(v.type==="MOVE"){let C=e.units.find(R=>R.uid===v.uid),S=Math.abs(C.y-c),B=Math.abs(v.y-c);if(_+=(S-B)*3.5,p.boardW>3&&(_+=(Math.abs(C.x-f)-Math.abs(v.x-f))*1.4,i.length>0&&n!=="melee")){let R=99,T=99;for(let U of i){let L=M(C,U),H=M({x:v.x,y:v.y},U);L<R&&(R=L),H<T&&(T=H)}R>2&&T<R&&(_+=2.6)}if(C.cardId==="sasaki"&&v.y===c&&(_+=n==="special"?28:20),m){let R=te(e.round,v.x,v.y,p),T=te(e.round,C.x,C.y,p);R>0&&(_-=14*R),T>0&&R===0&&(_+=12),e.round>=y&&o.strength==="strong"&&te(e.round+2,v.x,v.y,p)>0&&(_-=4)}if(k&&(e.traps.some(R=>R.x===v.x&&R.y===v.y&&R.side!==r)&&(_-=28),C.cardId==="ham"&&(i.some(T=>{let U=M({x:v.x,y:v.y},T);return U>=3&&U<=4})&&(_+=7),C.charged&&(_-=12))),x){let R=sr(e,C,C.x,C.y,i,t.threatScope),T=sr(e,C,v.x,v.y,i,t.threatScope);if(R&&!T&&(C.hp<=2||n==="endurance")?_+=o.strength==="strong"?14:6:!R&&T&&(C.hp<=2||n==="endurance")&&(_-=o.strength==="strong"?12:4),l&&w&&w.targetUids.includes(C.uid)&&E.length>0&&o.strength==="strong"){let U=E.some(G=>De(G,C,!1,!0)>0),L={...C,x:v.x,y:v.y},H=E.some(G=>De(G,L,!1,!0)>0);U&&!H&&(_+=16)}}if(l){let R=s.filter(U=>U.uid!==C.uid&&M({x:v.x,y:v.y},U)===1),T=Se(e,r,v.x,v.y);R.length>0&&!T&&(ce(C.cardId)&&!C.isCurry||R.some(U=>ce(U.cardId)&&!U.isCurry))&&(_+=n==="chougou"?12:6)}if(n==="melee"&&i.length>0){let R=99,T=99;for(let U of i){let L=M(C,U),H=M({x:v.x,y:v.y},U);L<R&&(R=L),H<T&&(T=H)}T<R&&(_+=6)}if(l&&W(C.cardId)&&e.comboState?.[r]&&e.comboState[r].initiatorUid!==C.uid&&!ae(e,r)){let R=i.find(T=>e.comboState[r].targetUids.includes(T.uid));R&&M({x:v.x,y:v.y},R)<M(C,R)&&(_+=n==="combo"?11:6)}}else if(v.type==="DEPLOY"){let C=b(v.cardId);if(s.length<=1){let S=s[0];u()<t.reserveDelayRate*.45&&S&&S.hp>=3?_+=8:_+=38+(S&&S.hp<=2?22:8)}else e.round<=1?_-=3:e.round<=3?_+=u()<t.reserveDelayRate?-2:5:_+=11,s.some(S=>S.hp<=2)&&(_+=11),wt(C,n)&&(_+=4);m&&te(e.round,v.x,v.y,p)>0&&(_-=12),k&&e.traps.some(S=>S.x===v.x&&S.y===v.y&&S.side!==r)&&(_-=32),l&&ce(v.cardId)&&s.some(S=>M({x:v.x,y:v.y},S)===1)&&(_+=n==="chougou"?10:5)}_>A&&(A=_,h=v)}return h}function dr(e,r){switch(r.id){case"normal":return er(e);case"efficient_strong":return it(e,{strength:"strong",weights:r.weights,...r.efficientOpts});case"efficient_weak":return it(e,{strength:"weak",weights:r.weights,...r.efficientOpts});case"human_strong":return Et(e,{strength:"strong",...r.humanOpts});case"human_weak":return Et(e,{strength:"weak",...r.humanOpts})}}function Yr(e,r){let o=Y(e),t=e.rngState^e.turnCount*2654435761^8738+(r==="A"?1:2)|0,d=()=>{let[i,l]=le(t);return t=l,i},g=[...e.picks[r]],u=V(e,F(r)),p=new Array(o.boardW).fill(null),c=g.map(i=>{let l=b(i),m=l.hp*1.1+d()*3.5;return l.threat&&(m+=3.5),(i==="doctor"||i==="coin_stack_spectator")&&(m-=5),i==="sweet_lassi"&&(m-=2),i==="turmeric"&&g.some(k=>k!==i&&O(k))&&(m+=3),u.length>0&&(l.counters||[]).some(k=>u.some(x=>x.cardId===k))&&(m+=7),{cid:i,sc:m}});c.sort((i,l)=>l.sc-i.sc);let f=c.slice(0,Math.min(o.initialPlaced,o.boardW)).map(i=>i.cid),y=f.some(i=>O(i)||i==="turmeric"||W(i)),n=(o.boardW-1)/2,s=new Set,a=-1;for(let i of f){let l=b(i),m=-1,k=-1e9;for(let x=0;x<o.boardW;x++){if(s.has(x))continue;let D=u.find(E=>E.x===x),w=d()*2-Math.abs(x-n)*.6;D&&(l.counters||[]).includes(D.cardId)&&(w+=10),D&&l.threat&&(b(D.cardId).counters||[]).includes(i)&&(w-=10),y&&a>=0&&Math.abs(x-a)===1&&(w+=6),w>k&&(k=w,m=x)}if(m<0){for(let x=0;x<o.boardW;x++)if(!s.has(x)){m=x;break}}m>=0&&(s.add(m),p[m]=i,a=m)}return p}function cr(e,r,o){switch(o.id){case"normal":{let t=Y(e);return t.boardW!==3||t.initialPlaced!==2||e.picks[r].length!==3?Yr(e,r):tr(e,r,"normal")}case"efficient_strong":return st(e,r,{strength:"strong",weights:o.weights,...o.efficientOpts});case"efficient_weak":return st(e,r,{strength:"weak",weights:o.weights,...o.efficientOpts});case"human_strong":return Tt(e,r,{strength:"strong",...o.humanOpts});case"human_weak":return Tt(e,r,{strength:"weak",...o.humanOpts})}}function ur(e,r,o){switch(o.id){case"normal":return rr(e,r,"normal");case"efficient_strong":return at(e,r,{strength:"strong",weights:o.weights,...o.efficientOpts});case"efficient_weak":return at(e,r,{strength:"weak",weights:o.weights,...o.efficientOpts});case"human_strong":return Mt(e,r,{strength:"strong",...o.humanOpts});case"human_weak":return Mt(e,r,{strength:"weak",...o.humanOpts})}}var Xr={exp01:[{expansionId:"exp01",versionId:"v0.9",label:"v0.9\\uFF08\\u73FE\\u884C\\u30FB\\u6B63\\u672C\\uFF09",shortLabel:"v0.9",isCurrent:!0,summary:"\\u7B2C1\\u5F3E\\u6B63\\u672C\\uFF0818\\u679A\\u30FB\\u5BFE\\u7B563\\u679A\\u5E95\\u4E0A\\u3052\\u53CD\\u6620\\u6E08\\uFF09",cardPatches:{}}],exp02:[{expansionId:"exp02",versionId:"v0.3.2",label:"v0.3.2\\uFF08\\u73FE\\u884C\\u30FB\\u5B89\\u5168\\u5F01\\u9069\\u7528\\uFF09",shortLabel:"v0.3.2",isCurrent:!0,summary:"\\u73FE\\u884C\\u672C\\u756A\\uFF1A\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FCHP4\\u30FB\\u6A2A\\u5217\\u4E00\\u5F8B2\\u30C0\\u30E1\\uFF0F\\u5C04\\u7A0B2\\u30EA\\u30EF\\u30FC\\u30AF\\u9069\\u7528\\u6E08",cardPatches:{}},{expansionId:"exp02",versionId:"v0.3.1",label:"v0.3.1\\uFF08\\u6700\\u7D42\\u8ABF\\u6574\\u30FB\\u5B89\\u5168\\u5F01\\u524D\\uFF09",shortLabel:"v0.3.1",isCurrent:!1,summary:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC HP5\\uFF08\\u6A2A\\u5217\\u4E00\\u5F8B2\\u30C0\\u30E1\\uFF09",cardPatches:{spicy_thali:{hp:5}}},{expansionId:"exp02",versionId:"v0.3",label:"v0.3\\uFF08\\u96A3\\u63A5\\u4F9D\\u5B58\\u89E3\\u6D88\\u30EA\\u30EF\\u30FC\\u30AF\\uFF09",shortLabel:"v0.3",isCurrent:!1,summary:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC HP5\\u30FB\\u8ABF\\u5408\\u6A2A\\u5217\\u713C\\u304D \\u4E3B\\u5BFE\\u8C613\\u30C0\\u30E1\\uFF0F\\u4ED62\\u30C0\\u30E1",cardPatches:{spicy_thali:{hp:5,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5BFE\\u8C61\\u306E\\u3044\\u308B\\u6A2A1\\u5217\\uFF08\\u6700\\u59273\\u30DE\\u30B9\\uFF09\\u306E\\u6575\\u5168\\u54E1\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u4E3B\\u5BFE\\u8C61\\u306F3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09"}}},{expansionId:"exp02",versionId:"v0.2",label:"v0.2\\uFF08v0.2\\u8ABF\\u6574\\u78BA\\u5B9A\\u6848\\uFF09",shortLabel:"v0.2",isCurrent:!1,summary:"\\u6575\\u96A3\\u63A5\\u30FB\\u524D1\\u30DE\\u30B9\\u4E3B\\u4F53\\uFF08\\u30BF\\u30FC\\u30EA\\u30FCHP5\\u524D\\u6A2A3\\u30DE\\u30B93\\u30C0\\u30E1\\uFF0F\\u30E9\\u30C3\\u30B7\\u30FC2\\u301C3\\u56DE\\u5FA9\\uFF0F\\u7126\\u3052\\u7389\\u306D\\u304E\\u88AB\\u30C0\\u30E1-1\\uFF0F\\u30AB\\u30EC\\u30FC\\u96A3\\u63A53\\u30C0\\u30E1\\uFF0F\\u3089\\u3063\\u304D\\u3087\\u3046\\u30FB\\u76BF\\u30FB\\u8F9B\\u3055100\\u96A3\\u63A5\\uFF0F\\u30CA\\u30F3\\u30FB\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u524D1\\u30DE\\u30B9\\uFF09",cardPatches:{turmeric_rice:{text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5473\\u65B9\\u96A3\\u63A5\\u3060\\u3051\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\uFF08\\u73FE\\u5728HP+2\\u30FB\\u6700\\u59276\\uFF0F\\u96A3\\u63A53\\u30C0\\u30E1\\uFF09\\u306B\\u5909\\u8EAB\\u53EF\\uFF08\\u6575\\u96A3\\u63A5\\u6642\\u306F1\\u30C0\\u30E1\\u3082\\u4E0E\\u3048\\u308B\\uFF09\\u3002\\u96A3\\u63A5\\u76F8\\u624B\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u306A\\u3089HP6\\u5168\\u56DE\\u5FA9"},spicy_thali:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u524D1\\u30DE\\u30B9\\u3068\\u305D\\u306E\\u5DE6\\u53F3\\u306E\\u6575\\u306B\\u30823\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u524D\\u6A2A3\\u30DE\\u30B9\\uFF09"},fukujinzuke:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u96A3\\u63A5\\u307E\\u305F\\u306F\\u8ABF\\u5408\\u6301\\u3061\\u306A\\u3089+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09"},rakkyo:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u307E\\u305F\\u306FHP6\\u4EE5\\u4E0A\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},empty_retort:{text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09\\u3002\\u8ABF\\u5408\\uFF1A\\u79FB\\u52D5\\u5148\\u3067\\u5473\\u65B9\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308C\\u3070+2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09"},wrong_ratio:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0"},big_naan:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u81EA\\u5206\\u306EHP\\u30921\\u56DE\\u5FA9"},garam_masala:{text:"\\u524D1\\u30DE\\u30B9\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A4\\u30C0\\u30E1\\u30FC\\u30B8"},sweet_lassi:{text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9\\u3002\\u8ABF\\u5408\\uFF1A\\u56DE\\u5FA9\\u91CF+1\\uFF08\\u8A083\\uFF09",keywords:["\\u56DE\\u5FA9","\\u8ABF\\u5408"]},burnt_onion:{text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u306E\\u88AB\\u30C0\\u30E1\\u30FC\\u30B8-1\\uFF08\\u4FB5\\u98DF\\u9664\\u304F\\uFF09",keywords:["\\u88AB\\u30C0\\u30E1\\u8EFD\\u6E1B"]},spice_100:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u81EA\\u5206\\u306E\\u6B8B\\u308AHP\\u304C2\\u4EE5\\u4E0B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}}],exp03:[{expansionId:"exp03",versionId:"v0.3.2",label:"v0.3.2\\uFF08\\u73FE\\u884C\\u30FB\\u5B89\\u5168\\u5F01\\u9069\\u7528\\uFF09",shortLabel:"v0.3.2",isCurrent:!0,summary:"\\u73FE\\u884C\\u672C\\u756A\\uFF1A\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624BHP4\\u30FB\\u30A2\\u30B1\\u30B3\\u30F3HP3(\\u7279\\u52B93)\\u30FB\\u30AB\\u30E9\\u30B9HP4\\u30FB\\u30DE\\u30FC\\u30AF\\u6D88\\u8CBB\\u578B\\u9023\\u7E4B",cardPatches:{}},{expansionId:"exp03",versionId:"v0.3.1",label:"v0.3.1\\uFF08\\u6700\\u7D42\\u8ABF\\u6574\\u30FB\\u5B89\\u5168\\u5F01\\u524D\\uFF09",shortLabel:"v0.3.1",isCurrent:!1,summary:"\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B HP5\\uFF0F\\u30A2\\u30B1\\u30B3\\u30F3 HP4\\uFF08\\u7279\\u52B93\\u30C0\\u30E1\\uFF09\\uFF0F\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8 HP4",cardPatches:{failed_throw_tech:{hp:5},dead_button_stick:{hp:4}}},{expansionId:"exp03",versionId:"v0.3",label:"v0.3\\uFF08\\u96A3\\u63A5\\u4F9D\\u5B58\\u89E3\\u6D88\\u30FB\\u30DE\\u30FC\\u30AF\\u578B\\u9023\\u7E4B\\uFF09",shortLabel:"v0.3",isCurrent:!1,summary:"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8 HP5\\uFF0F\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B HP5\\uFF08\\u79FB\\u52D5\\u4E0D\\u53EFor\\u30DE\\u30FC\\u30AF\\u4ED8\\u304D3\\u30C0\\u30E1\\uFF09\\uFF0F\\u30A2\\u30B1\\u30B3\\u30F3 HP4\\uFF08\\u9023\\u7E4B\\u6301\\u30614\\u30C0\\u30E1\\uFF09",cardPatches:{crow_pigeon_turf:{hp:5},dead_button_stick:{hp:4,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},failed_throw_tech:{hp:5,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u307E\\u305F\\u306F\\u30DE\\u30FC\\u30AF\\u4ED8\\u304D\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}},{expansionId:"exp03",versionId:"v0.1",label:"v0.1\\uFF08\\u521D\\u7248\\u30FB\\u76F4\\u524D\\u624B\\u756A\\u63EE\\u767A\\u578B\\u9023\\u7E4B\\uFF09",shortLabel:"v0.1",isCurrent:!1,summary:"\\u76F4\\u524D\\u306E\\u81EA\\u624B\\u756A\\u63EE\\u767A\\u578B\\u300E\\u9023\\u7E4B\\u300F\\uFF0F\\u30AB\\u30E9\\u30B9HP5\\u88AB\\u5F3E\\u6642\\u6B21\\u30BF\\u30FC\\u30F3\\u9023\\u7E4B\\u5C01\\u3058\\uFF0FBGM1\\u30C0\\u30E1\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8\\uFF0F\\u64EC\\u97F3\\u30FB\\u30A2\\u30B1\\u30B3\\u30F3(HP4\\u30FB\\u7279\\u52B94)\\u30FB1\\u30D5\\u30EC(\\u9023\\u7E4B3)\\u30FB\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD(1\\u30C0\\u30E1)\\u30FB\\u53F3\\u624B(HP5)\\u524D1\\u30DE\\u30B9\\uFF0F\\u6307(\\u9023\\u7E4B2)\\u30FB\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\u96A3\\u63A5\\uFF0F\\u65E9\\u53E3\\u9023\\u7E4B1\\u56DE\\u5FA9",cardPatches:{onomatopoeia_gamer:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09"},forgotten_combo_finger:{text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A082\\uFF09\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF"},yukkuri_fast:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09\\uFF0B\\u81EA\\u5206\\u306EHP1\\u56DE\\u5FA9"},crow_pigeon_turf:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u53D7\\u3051\\u305F\\u76F4\\u5F8C\\u306E\\u76F8\\u624B\\u624B\\u756A\\u3001\\u6575\\u306E\\u300E\\u9023\\u7E4B\\u300F\\u306F\\u767A\\u52D5\\u3057\\u306A\\u3044",keywords:["\\u9023\\u7E4B\\u5C01\\u3058"]},bgm_only_listener:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u76F4\\u524D\\u306E\\u76F8\\u624B\\u624B\\u756A\\u306E\\u653B\\u6483\\u5C65\\u6B74\\u3092\\u30EA\\u30BB\\u30C3\\u30C8\\u3059\\u308B\\uFF08\\u9023\\u7E4B\\u4E0D\\u767A\\uFF09",keywords:["\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8"]},dead_button_stick:{hp:4,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},crouching_mp:{text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306E\\u5BFE\\u8C61\\u306B\\u306A\\u3063\\u305F\\u3068\\u304D\\u3001\\u653B\\u6483\\u8005\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3059"},one_frame_chance:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30671\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09"},unblockable_claim:{text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u3055\\u3089\\u306B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09"},failed_throw_tech:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u72B6\\u614B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}}]};function zr(){return Nt().map(r=>{let o=Je.find(u=>u.id===r.id),t=Xr[r.id],d=t&&t.length>0?t:[{expansionId:r.id,versionId:"current",label:"\\u73FE\\u884C",shortLabel:"\\u73FE\\u884C",isCurrent:!0,summary:`${r.name}\\uFF08${r.cards.length}\\u679A\\u30FB\\u767B\\u9332\\u6E08\\u73FE\\u884C\\u30C7\\u30FC\\u30BF\\uFF09`,cardPatches:{}}],g=d.find(u=>u.isCurrent)??d[0];return{expansionId:r.id,badge:o?.badge??r.id.toUpperCase(),shortName:o?.shortName??r.name,title:o?.title??r.name,cardCount:r.cards.length,defaultVersionId:g.versionId,versions:d}})}function Rt(e,r){let o=zr().find(t=>t.expansionId===e);if(!o)throw new Error(`Unknown expansion in version catalog: ${e}`);if(r){let t=o.versions.find(d=>d.versionId===r);if(t)return t}return o.versions.find(t=>t.isCurrent)??o.versions[0]}function Pt(e,r){if(!r)return null;let o=new Map;for(let t of e){let d=r[t],g=Rt(t,d);if(Object.entries(g.cardPatches).length===0)continue;let p=Qe(t).cards;for(let c of p){let f=g.cardPatches[c.id];f&&o.set(c.id,{...c,...f})}}return o.size>0?o:null}function Kr(e){return e.threat?"\\u8981\\u6CE8\\u610F":(e.counters?.length??0)>0?"\\u5BFE\\u7B56":"\\u6A19\\u6E96"}function Zr(e,r){let o=Pe(e),t=Pt(o,r),d={};for(let g of We(o)){let u=t?.get(g.id)??g,p=Rt(u.expansionId,r[u.expansionId]);d[u.id]={cardId:u.id,name:u.name,expansionId:u.expansionId,versionId:p.versionId,roleType:Kr(u),hp:u.hp,offered:0,picked:0,w:0,l:0,d:0}}return{games:0,sideAWins:0,sideBWins:0,draws:0,draftFirstWins:0,battleFirstWins:0,totalTurns:0,turns:[],winDetails:{annihilation:0,kills:0,sasaki:0,erosion:0,trap:0,turn_limit:0,draw:0},totalChougou:0,gamesWithChougou:0,totalCurry:0,gamesWithCurry:0,totalCombos:0,gamesWithCombo:0,oneSideComboGames:0,oneSideComboWins:0,oneSideComboLosses:0,oneSideComboDraws:0,bothSidesComboGames:0,bothSidesComboDraws:0,totalMoves:0,totalActives:0,totalDeploys:0,totalPasses:0,lostWithReserve:0,threatAny:{w:0,l:0,d:0},threatVsZero:{w:0,l:0,d:0},cardStats:d,cpuMs:0}}function lr(e,r,o,t){let d=Pe(e.expansionIds),g=Pt(d,e.expansionVersions);ht(g);try{let u=Zr(d,e.expansionVersions);u.games=o,u.turns=new Array(o);let p={id:e.cpuA.id,weights:e.cpuA.weights},c={id:e.cpuB.id,weights:e.cpuB.weights},f=e.format,y=f.maxTurnCount+16,n=o>=200?25:Math.max(1,Math.floor(o/4)),s=0,a=performance.now();for(let i=0;i<o;i++){let l=r+i,m;e.seatMode==="alternate"?m=l%2===0?"A":"B":e.seatMode==="a_draft_first"?m="B":e.seatMode==="b_draft_first"&&(m="A");let k=(e.seed+l+1)*7919>>>0||1,x=Ct({mode:"cpu",lottery:e.lottery,killsToWin:e.killsToWin,format:f,expansionIds:d,battleFirst:m,seed:k});for(let C=0;C<x.initialPool.length;C++){let S=u.cardStats[x.initialPool[C]];S&&S.offered++}for(;x.phase==="draft";){let C=x.pickTurn==="A"?p:c,S=dr(x,C);x=Ae(x,{type:"DRAFT_PICK",cardId:S})}for(;x.phase==="place";){let C=x.placeTurn,B=cr(x,C,C==="A"?p:c);x=Ae(x,{type:"COMMIT_PLACEMENT",side:C,slots:B})}let D=0,w=0,E=0;for(;x.phase==="battle"&&D<y;){let C=x.turnSide,S=C==="A"?p:c,B=x.stats.comboCount,R=ur(x,C,S);R.type==="MOVE"?u.totalMoves++:R.type==="ACTIVE"?u.totalActives++:R.type==="DEPLOY"?u.totalDeploys++:R.type==="PASS"&&u.totalPasses++,x=Ae(x,R);let T=x.stats.comboCount-B;T>0&&(C==="A"?w+=T:E+=T),D++}u.turns[i]=x.turnCount,u.totalTurns+=x.turnCount;let h=x.winner??"draw";h==="draw"?u.draws++:(h==="A"?u.sideAWins++:u.sideBWins++,h===x.draftFirst?u.draftFirstWins++:u.battleFirstWins++,he(x,h==="A"?"B":"A").length>0&&u.lostWithReserve++);let A=x.winDetail??(h==="draw"?"draw":"annihilation");if(u.winDetails[A]=(u.winDetails[A]??0)+1,u.totalChougou+=x.stats.chougouCount,x.stats.chougouCount>0&&u.gamesWithChougou++,u.totalCurry+=x.stats.curryTransformCount,x.stats.curryTransformCount>0&&u.gamesWithCurry++,u.totalCombos+=x.stats.comboCount,x.stats.comboCount>0&&u.gamesWithCombo++,w>0&&E>0)u.bothSidesComboGames++,h==="draw"&&u.bothSidesComboDraws++;else if(w>0||E>0){u.oneSideComboGames++;let C=w>0?"A":"B";h==="draw"?u.oneSideComboDraws++:h===C?u.oneSideComboWins++:u.oneSideComboLosses++}let I=x.picks.A.filter(C=>b(C).threat).length,v=x.picks.B.filter(C=>b(C).threat).length,_=(C,S)=>{h==="draw"?C.d++:h===S?C.w++:C.l++};I>0&&_(u.threatAny,"A"),v>0&&_(u.threatAny,"B"),I>0&&v===0&&_(u.threatVsZero,"A"),v>0&&I===0&&_(u.threatVsZero,"B");for(let C of["A","B"]){let S=x.picks[C];for(let B=0;B<S.length;B++){let R=u.cardStats[S[B]];R&&(R.picked++,h==="draw"?R.d++:h===C?R.w++:R.l++)}}t&&i+1-s>=n&&(t(i+1-s),s=i+1)}return t&&o-s>0&&t(o-s),u.cpuMs=performance.now()-a,u}finally{ht(null)}}var dt=self;dt.onmessage=e=>{let r=e.data;if(!(!r||r.type!=="run"))try{let o=lr(r.config,r.startIndex,r.count,t=>{dt.postMessage({type:"progress",runId:r.runId,workerId:r.workerId,deltaGames:t})});dt.postMessage({type:"done",runId:r.runId,workerId:r.workerId,agg:o})}catch(o){dt.postMessage({type:"error",runId:r.runId,workerId:r.workerId,message:o instanceof Error?o.message:String(o)})}};})();\n'.length > 0 ? '(()=>{var Ft=[{id:"maap",expansionId:"exp01",name:"\\u30DE\\u30FC\\u30D7",hp:6,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3059",artPath:"assets/cards/maap.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"sasaki",expansionId:"exp01",name:"\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u4E2D\\u592E\\u5217\\u3067\\u81EA\\u5206\\u306E\\u624B\\u756A\\u7D42\\u4E86\\u30923\\u56DE\\u8FCE\\u3048\\u308B\\u3068\\u7279\\u6B8A\\u52DD\\u5229",artPath:"assets/cards/sasaki.jpg",keywords:["\\u7279\\u6B8A\\u52DD\\u5229"]},{id:"ham",expansionId:"exp01",name:"\\u5B9D\\u77F3\\u3092\\u3061\\u308A\\u3070\\u3081\\u305F\\u751F\\u30CF\\u30FC\\u30E0",hp:4,move:"side",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u30C1\\u30E3\\u30FC\\u30B8\\uFF081\\u624B\\u756A\\u5F85\\u6A5F\\uFF09\\u306E\\u5F8C\\u30013\\u301C4\\u30DE\\u30B9\\u5148\\u306E\\u65751\\u4F53\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u81F3\\u8FD1\\u306F\\u6B7B\\u89D2\\uFF09",artPath:"assets/cards/ham.jpg",keywords:["\\u30C1\\u30E3\\u30FC\\u30B8"]},{id:"soutou",expansionId:"exp01",name:"\\u76F8\\u5F53\\u8001",hp:3,move:"diag",counters:["maap"],role:"\\u5BFE\\u7B56\\uFF08\\u30DE\\u30FC\\u30D7\\u3001\\u77F3\\uFF09",text:"\\u524D1\\u30DE\\u30B9\\u306B\\u3001HP6\\u4EE5\\u4E0A\\u306A\\u30894\\u3001\\u305D\\u308C\\u4EE5\\u59162\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/soutou.jpg",keywords:["\\u7279\\u52B9"]},{id:"wani",expansionId:"exp01",name:"\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09",hp:4,move:"orth",counters:["ham","maap","sasaki"],role:"\\u5BFE\\u7B56\\uFF08\\u751F\\u30CF\\u30FC\\u30E0\\u3001\\u30DE\\u30FC\\u30D7\\u3001\\u4F50\\u3005\\u6728\\uFF09",text:"\\u540C\\u5217\\u306E\\u65751\\u4F53\\u30921\\u30DE\\u30B9\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/wani.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"kekkai",expansionId:"exp01",name:"\\u5BBF\\u306E\\u7D50\\u754C",hp:5,move:"side",counters:["taakaku"],role:"\\u5BFE\\u7B56\\uFF08\\u30BF\\u30FC\\u89D2\\uFF09",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u540C\\u3058\\u5217\\u306E\\u5473\\u65B9\\u306F\\u7BC4\\u56F2\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u53D7\\u3051\\u306A\\u3044",artPath:"assets/cards/kekkai.jpg",keywords:["\\u30D1\\u30C3\\u30B7\\u30D6\\u9632\\u8B77"]},{id:"sokudo",expansionId:"exp01",name:"\\u79D2\\u901F5\\u30BF\\u30FC\\u30E0\\u30E1\\u30FC\\u30C8\\u30EB\\u3067\\u901A\\u308A\\u904E\\u304E\\u305F\\u4F55\\u304B",hp:3,move:"warp",counters:["ham"],role:"\\u5BFE\\u7B56\\uFF08\\u751F\\u30CF\\u30FC\\u30E0\\uFF09",text:"\\u30EF\\u30FC\\u30D7\\u79FB\\u52D5\\u3002\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/sokudo.jpg",keywords:["\\u30EF\\u30FC\\u30D7"]},{id:"kisei",expansionId:"exp01",name:"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236",hp:4,move:"orth",counters:["sasaki","ham","taakaku"],role:"\\u5BFE\\u7B56\\uFF08\\u4F50\\u3005\\u6728\\u3001\\u751F\\u30CF\\u30FC\\u30E0\\u3001\\u30BF\\u30FC\\u89D2\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u52B9\\u679C\\u30921\\u30BF\\u30FC\\u30F3\\u5C01\\u3058\\u308B",artPath:"assets/cards/kisei.jpg",keywords:["\\u5C01\\u3058"]},{id:"karaage",expansionId:"exp01",name:"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC",hp:5,move:"orth",role:"\\u901A\\u5E38\\u8FD1\\u63A5",text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/karaage.jpg"},{id:"neko",expansionId:"exp01",name:"\\u732B\\u30D1\\u30F3\\u30C1",hp:5,move:"orth",role:"\\u7A81\\u9032\\u8FD1\\u63A5",text:"\\u7A81\\u9032: 1\\u30DE\\u30B9\\u79FB\\u52D5\\u3057\\u3066\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/neko.jpg",keywords:["\\u7A81\\u9032"]},{id:"uyu",expansionId:"exp01",name:"\\u3046\\u309B\\u3085\\u309B",hp:4,move:"side",role:"\\u8EF8\\u305A\\u3089\\u3057\\u5C04\\u6483",text:"\\u659C\\u3081\\u524D2\\u30DE\\u30B9\\u5148\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/uyu.jpg"},{id:"celebu",expansionId:"exp01",name:"\\u30A2\\u30A4\\u30ED\\u30DC\\u30C3\\u30C8\\u3068\\u30BB\\u30EC\\u30D6\\u5A5A\\u3057\\u305F\\u30BF\\u30FC\\u30DE\\u30FC",hp:5,move:"orth",role:"\\u4FB5\\u98DF\\u62BC\\u3057\\u8FBC\\u307F",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/celebu.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"nafuda",expansionId:"exp01",name:"\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D",hp:3,move:"orth",role:"\\u4F4D\\u7F6E\\u5E72\\u6E09",text:"\\u5473\\u65B9\\u304B\\u65751\\u4F53\\u3068\\u4F4D\\u7F6E\\u3092\\u5165\\u308C\\u66FF\\u3048\\u308B\\u3002\\u6575\\u306A\\u30891\\u30C0\\u30E1\\u30FC\\u30B8\\u3001\\u5473\\u65B9\\u306A\\u3089HP1\\u56DE\\u5FA9",artPath:"assets/cards/nafuda.jpg",keywords:["\\u4F4D\\u7F6E\\u5165\\u66FF"]},{id:"ori",expansionId:"exp01",name:"\\u3086\\u8650\\u306E\\u6ABB",hp:4,move:"side",role:"\\u76E4\\u9762\\u8A2D\\u7F6E",text:"\\u7A7A\\u304D\\u30DE\\u30B9\\u306B\\u7F60\\u3002\\u8E0F\\u3093\\u3060\\u6575\\u306F3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/ori.jpg",keywords:["\\u7F60","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"doctor",expansionId:"exp01",name:"\\u30C9\\u30AF\\u30BF\\u30FC\\u30E0",hp:3,move:"orth",role:"\\u56DE\\u5FA9",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9\\u3059\\u308B",artPath:"assets/cards/doctor.jpg",keywords:["\\u56DE\\u5FA9"]},{id:"taakaku",expansionId:"exp01",name:"\\u30BF\\u30FC\\u89D2",hp:4,move:"none",role:"\\u4E2D\\u592E\\u5217\\u5236\\u5727",text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6: \\u30E9\\u30A6\\u30F3\\u30C9\\u7D42\\u4E86\\u6642\\u3001\\u4E2D\\u592E\\u5217\\u306E\\u6575\\u5168\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/taakaku.jpg",keywords:["\\u4E2D\\u592E\\u5217\\u5236\\u5727"]},{id:"ishi",expansionId:"exp01",name:"\\u81EA\\u5DF1\\u7D39\\u4ECB\\u3092\\u805E\\u304B\\u3055\\u308C\\u305F\\u77F3",hp:5,move:"none",role:"\\u58C1",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/ishi.jpg"},{id:"dangan",expansionId:"exp01",name:"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38",hp:3,move:"jump",role:"\\u8106\\u3044\\u9AD8\\u706B\\u529B",text:"\\u524D1\\u30DE\\u30B9\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/dangan.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D"]}];var ze={id:"exp01",name:"\\u7B2C1\\u5F3E \\u57FA\\u672C\\u30BB\\u30C3\\u30C8",pieceShape:"shogi",cards:Ft};var Ot=[{id:"turmeric_rice",expansionId:"exp02",name:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5473\\u65B9\\u96A3\\u63A5\\u3060\\u3051\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\uFF08\\u73FE\\u5728HP+2\\u30FB\\u6700\\u59276\\uFF0F2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u3001\\u96A3\\u63A5\\u306A\\u30893\\u30C0\\u30E1\\uFF09\\u306B\\u5909\\u8EAB\\u53EF\\uFF08\\u6575\\u96A3\\u63A5\\u6642\\u306F1\\u30C0\\u30E1\\u3082\\u4E0E\\u3048\\u308B\\uFF09\\u3002\\u96A3\\u63A5\\u76F8\\u624B\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u306A\\u3089HP6\\u5168\\u56DE\\u5FA9",artPath:"assets/cards/exp02/turmeric_rice.jpg",keywords:["\\u8ABF\\u5408","\\u5909\\u8EAB"]},{id:"spicy_thali",expansionId:"exp02",name:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC",hp:4,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5BFE\\u8C61\\u306E\\u3044\\u308B\\u6A2A1\\u5217\\uFF08\\u6700\\u59273\\u30DE\\u30B9\\uFF09\\u306E\\u6575\\u5168\\u54E1\\u306B\\u4E00\\u5F8B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/spicy_thali.jpg",keywords:["\\u8ABF\\u5408","\\u7BC4\\u56F2\\u653B\\u6483"]},{id:"second_day_pot",expansionId:"exp02",name:"\\u4E8C\\u65E5\\u76EE\\u306E\\u934B",hp:5,move:"none",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0",artPath:"assets/cards/exp02/second_day_pot.jpg",keywords:["\\u8ABF\\u5408","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"fukujinzuke",expansionId:"exp02",name:"\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41",hp:4,move:"orth",counters:["turmeric_rice","spicy_thali","second_day_pot"],role:"\\u5BFE\\u7B56\\uFF08\\u8ABF\\u5408\\u5168\\u822C\\u30FB\\u96A3\\u63A5\\u5D29\\u3057\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u5BFE\\u8C61\\u304C\\u5473\\u65B9\\u3068\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308B\\u3001\\u307E\\u305F\\u306F\\u8ABF\\u5408\\u6301\\u3061\\u306A\\u3089+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09",artPath:"assets/cards/exp02/fukujinzuke.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"rakkyo",expansionId:"exp02",name:"\\u3089\\u3063\\u304D\\u3087\\u3046\\u3092\\u6700\\u5F8C\\u307E\\u3067\\u6B8B\\u3059\\u4EBA",hp:4,move:"diag",counters:["turmeric_rice","second_day_pot","maap"],role:"\\u5BFE\\u7B56\\uFF08\\u30AB\\u30EC\\u30FC\\u30FB\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u30FB\\u30DE\\u30FC\\u30D7\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u307E\\u305F\\u306FHP6\\u4EE5\\u4E0A\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/rakkyo.jpg",keywords:["\\u7279\\u52B9"]},{id:"hard_rice",expansionId:"exp02",name:"\\u30B9\\u30D7\\u30FC\\u30F3\\u304C\\u66F2\\u304C\\u308B\\u307B\\u3069\\u786C\\u3044\\u7C73",hp:5,move:"orth",counters:["turmeric_rice","spicy_thali","second_day_pot"],role:"\\u5BFE\\u7B56\\uFF08\\u8ABF\\u5408\\u5168\\u822C\\u30FB\\u5BC6\\u7740\\u5C01\\u3058\\uFF09",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u306B\\u96A3\\u63A5\\u3059\\u308B\\u6575\\u306F\\u300E\\u8ABF\\u5408\\u300F\\u3092\\u767A\\u52D5\\u3067\\u304D\\u306A\\u3044",artPath:"assets/cards/exp02/hard_rice.jpg",keywords:["\\u8ABF\\u5408\\u5C01\\u3058"]},{id:"free_naan",expansionId:"exp02",name:"\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u7121\\u6599\\u306B\\u91E3\\u3089\\u308C\\u305F\\u5BA2",hp:4,move:"orth",counters:["second_day_pot","turmeric_rice","spicy_thali"],role:"\\u5BFE\\u7B56\\uFF08\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u30FB\\u9663\\u5F62\\u5D29\\u3057\\uFF09",text:"\\u540C\\u5217\\u306E\\u65751\\u4F53\\u3092\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u96A3\\u63A5\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp02/free_naan.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"water_drinker",expansionId:"exp02",name:"\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u3066\\u5473\\u899A\\u304C\\u6B7B\\u3093\\u3060\\u5BA2",hp:4,move:"side",counters:["spicy_thali","turmeric_rice"],role:"\\u5BFE\\u7B56\\uFF08\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u30FB\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5BFE\\u8C61\\u306E\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u30921\\u30BF\\u30FC\\u30F3\\u5C01\\u3058\\u308B",artPath:"assets/cards/exp02/water_drinker.jpg",keywords:["\\u5C01\\u3058"]},{id:"turmeric",expansionId:"exp02",name:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF",hp:5,move:"orth",role:"\\u8ABF\\u5408\\u652F\\u63F4",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u306E\\u300E\\u8ABF\\u5408\\u300F\\u30C0\\u30E1\\u30FC\\u30B8+1",artPath:"assets/cards/exp02/turmeric.jpg",keywords:["\\u8ABF\\u5408"]},{id:"empty_retort",expansionId:"exp02",name:"\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8",hp:4,move:"orth",role:"\\u7A81\\u9032\\u8ABF\\u5408",text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09\\u3002\\u8ABF\\u5408\\uFF1A\\u79FB\\u52D5\\u958B\\u59CB\\u6642\\u306B\\u5473\\u65B9\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308C\\u3070\\u7A81\\u9032\\u30C0\\u30E1\\u30FC\\u30B83",artPath:"assets/cards/exp02/empty_retort.jpg",keywords:["\\u7A81\\u9032","\\u8ABF\\u5408"]},{id:"instant_coffee",expansionId:"exp02",name:"\\u96A0\\u3057\\u5473\\u306E\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC",hp:4,move:"side",role:"\\u62D8\\u675F\\u8ABF\\u5408",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/exp02/instant_coffee.jpg",keywords:["\\u8ABF\\u5408","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"wrong_ratio",expansionId:"exp02",name:"\\u30EB\\u30FC\\u3068\\u3054\\u98EF\\u306E\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF",hp:5,move:"orth",role:"\\u62BC\\u51FA\\u8ABF\\u5408",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0",artPath:"assets/cards/exp02/wrong_ratio.jpg",keywords:["\\u8ABF\\u5408","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"big_naan",expansionId:"exp02",name:"\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\uFF08\\u3067\\u304B\\u3044\\uFF09",hp:5,move:"orth",role:"\\u8010\\u4E45\\u8ABF\\u5408",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u5206\\u306EHP\\u30921\\u56DE\\u5FA9",artPath:"assets/cards/exp02/big_naan.jpg",keywords:["\\u8ABF\\u5408","\\u56DE\\u5FA9"]},{id:"garam_masala",expansionId:"exp02",name:"\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u306E\\u84CB\\u304C\\u5916\\u308C\\u305F\\u77AC\\u9593",hp:3,move:"jump",role:"\\u8DF3\\u8E8D\\u9AD8\\u706B\\u529B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A3\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/garam_masala.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D","\\u8ABF\\u5408"]},{id:"school_corridor",expansionId:"exp02",name:"\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B",hp:4,move:"side",role:"\\u76E4\\u9762\\u8A2D\\u7F6E",text:"\\u7A7A\\u304D\\u30DE\\u30B9\\u306B\\u7F60\\u3002\\u8E0F\\u3093\\u3060\\u6575\\u306F2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/exp02/school_corridor.jpg",keywords:["\\u7F60","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"sweet_lassi",expansionId:"exp02",name:"\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08\\u7518\\u3059\\u304E\\u308B\\uFF09",hp:3,move:"orth",role:"\\u56DE\\u5FA9\\u30FB\\u5F37\\u5316\\u8ABF\\u5408",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+1\\u3002\\u8ABF\\u5408\\uFF1AHP1\\u56DE\\u5FA9\\uFF0B\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+2",artPath:"assets/cards/exp02/sweet_lassi.jpg",keywords:["\\u56DE\\u5FA9","\\u653B\\u6483\\u5F37\\u5316","\\u8ABF\\u5408"]},{id:"burnt_onion",expansionId:"exp02",name:"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E",hp:4,move:"none",role:"\\u53CD\\u5C04\\u58C1",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u304C\\u4FB5\\u98DF\\u4EE5\\u5916\\u3067\\u88AB\\u5F3E\\u6642\\u3001\\u653B\\u6483\\u8005\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u53CD\\u5C04",artPath:"assets/cards/exp02/burnt_onion.jpg",keywords:["\\u53CD\\u5C04"]},{id:"spice_100",expansionId:"exp02",name:"\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100\\u3092\\u983C\\u3093\\u3067\\u7121\\u8A00\\u306B\\u306A\\u308B\\u7537",hp:4,move:"orth",role:"\\u80CC\\u6C34\\u4E2D\\u8DDD\\u96E2",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u81EA\\u5206\\u306E\\u6B8B\\u308AHP\\u304C2\\u4EE5\\u4E0B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp02/spice_100.jpg"}];var Ke={id:"exp02",name:"\\u7B2C2\\u5F3E \\u30AB\\u30EC\\u30FC\\u7DE8",pieceShape:"kikko",cards:Ot};var jt=[{id:"onomatopoeia_gamer",expansionId:"exp03",name:"\\u64EC\\u97F3\\u3057\\u304B\\u8A00\\u308F\\u306A\\u3044\\u683C\\u30B2\\u30FC\\u30DE\\u30FC",hp:5,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09",artPath:"assets/cards/exp03/onomatopoeia_gamer.jpg",keywords:["\\u9023\\u7E4B"]},{id:"forgotten_combo_finger",expansionId:"exp03",name:"\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u3092\\u899A\\u3048\\u3066\\u3044\\u306A\\u3044\\u6307",hp:5,move:"orth",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A02\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF",artPath:"assets/cards/exp03/forgotten_combo_finger.jpg",keywords:["\\u9023\\u7E4B","\\u62BC\\u3057\\u51FA\\u3057","\\u79FB\\u52D5\\u4E0D\\u53EF"]},{id:"yukkuri_fast",expansionId:"exp03",name:"\\u3086\\u3063\\u304F\\u308A\\u3057\\u3066\\u3044\\u3063\\u3066\\u306D\\uFF08\\u65E9\\u53E3\\uFF09",hp:4,move:"side",threat:!0,role:"\\u8981\\u6CE8\\u610F",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09",artPath:"assets/cards/exp03/yukkuri_fast.jpg",keywords:["\\u9023\\u7E4B"]},{id:"crow_pigeon_turf",expansionId:"exp03",name:"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044",hp:4,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u9023\\u7E4B\\u5168\\u822C\\u30FB\\u5272\\u308A\\u8FBC\\u307F\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u4ED8\\u3051\\u3089\\u308C\\u305F\\u3068\\u304D\\u3001\\u76F4\\u3061\\u306B\\u30DE\\u30FC\\u30AF\\u3092\\u6D88\\u3059",artPath:"assets/cards/exp03/crow_pigeon_turf.jpg",keywords:["\\u30DE\\u30FC\\u30AF\\u89E3\\u9664"]},{id:"bgm_only_listener",expansionId:"exp03",name:"\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA",hp:4,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u9023\\u7E4B\\u5168\\u822C\\u30FB\\u30B3\\u30F3\\u30DC\\u30AB\\u30C3\\u30C8\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u8ECD\\u306E\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u89E3\\u9664\\uFF08\\u89E3\\u9664\\u6210\\u529F\\u6642+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09",artPath:"assets/cards/exp03/bgm_only_listener.jpg",keywords:["\\u30DE\\u30FC\\u30AF\\u89E3\\u9664"]},{id:"dead_button_stick",expansionId:"exp03",name:"\\u30A2\\u30B1\\u30B3\\u30F3\\u306E\\u30DC\\u30BF\\u30F3\\u304C1\\u500B\\u6B7B\\u3093\\u3067\\u308B",hp:3,move:"diag",counters:["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u64EC\\u97F3\\u30FB\\u6307\\u30FB\\u65E9\\u53E3\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/dead_button_stick.jpg",keywords:["\\u7279\\u52B9"]},{id:"crouching_mp",expansionId:"exp03",name:"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP",hp:5,move:"orth",counters:["onomatopoeia_gamer","forgotten_combo_finger"],role:"\\u5BFE\\u7B56\\uFF08\\u64EC\\u97F3\\u30FB\\u6307\\u30FB\\u66B4\\u308C\\uFF09",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306E\\u5BFE\\u8C61\\u306B\\u306A\\u3063\\u305F\\u3068\\u304D\\u3001\\u653B\\u6483\\u8005\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3059",artPath:"assets/cards/exp03/crouching_mp.jpg",keywords:["\\u53CD\\u6483"]},{id:"corner_freeze",expansionId:"exp03",name:"\\u753B\\u9762\\u7AEF\\u3067\\u56FA\\u307E\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593",hp:4,move:"side",counters:["yukkuri_fast"],role:"\\u5BFE\\u7B56\\uFF08\\u65E9\\u53E3\\u30FB\\u9060\\u8DDD\\u96E2\\u59CB\\u52D5\\uFF09",text:"\\u540C\\u52172\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u3092\\u5F15\\u304D\\u5BC4\\u305B\\uFF0B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u96A3\\u63A5\\u306A\\u30892\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp03/corner_freeze.jpg",keywords:["\\u5F15\\u304D\\u5BC4\\u305B"]},{id:"misunderstood_okizeme",expansionId:"exp03",name:"\\u8D77\\u304D\\u653B\\u3081\\u306E\\u6982\\u5FF5\\u3092\\u8AA4\\u89E3\\u3057\\u3066\\u3044\\u308B\\u5BA2",hp:5,move:"orth",role:"\\u7A81\\u9032\\u59CB\\u52D5",text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09",artPath:"assets/cards/exp03/misunderstood_okizeme.jpg",keywords:["\\u7A81\\u9032"]},{id:"one_frame_chance",expansionId:"exp03",name:"1\\u30D5\\u30EC\\u30FC\\u30E0\\u3060\\u3051\\u898B\\u3048\\u305F\\u52DD\\u6A5F",hp:3,move:"jump",role:"\\u8DF3\\u8E8D\\u9023\\u7E4B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09",artPath:"assets/cards/exp03/one_frame_chance.jpg",keywords:["2\\u30DE\\u30B9\\u8DF3\\u8E8D","\\u9023\\u7E4B"]},{id:"jab_spam_man",expansionId:"exp03",name:"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\u3067\\u52DD\\u3064\\u7537",hp:5,move:"orth",role:"\\u8FD1\\u63A5\\u6A19\\u6E96",text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/jab_spam_man.jpg"},{id:"unblockable_claim",expansionId:"exp03",name:"\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\uFF08\\u81EA\\u79F0\\uFF09",hp:4,move:"orth",role:"\\u62BC\\u51FA\\u9023\\u7E4B",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u3055\\u3089\\u306B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09",artPath:"assets/cards/exp03/unblockable_claim.jpg",keywords:["\\u9023\\u7E4B","\\u62BC\\u3057\\u51FA\\u3057"]},{id:"bad_footsies",expansionId:"exp03",name:"\\u5DEE\\u3057\\u5408\\u3044\\u306E\\u8DDD\\u96E2\\u611F\\u304C\\u30D0\\u30B0\\u3063\\u3066\\u308B\\u4EBA",hp:4,move:"side",role:"\\u659C\\u3081\\u9060\\u8DDD\\u96E2",text:"\\u659C\\u3081\\u524D2\\u30DE\\u30B9\\u5148\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/bad_footsies.jpg"},{id:"failed_throw_tech",expansionId:"exp03",name:"\\u6295\\u3052\\u629C\\u3051\\u306B\\u5931\\u6557\\u3057\\u305F\\u53F3\\u624B",hp:4,move:"orth",role:"\\u62D8\\u675F\\u7279\\u52B9",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u72B6\\u614B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/failed_throw_tech.jpg",keywords:["\\u7279\\u52B9"]},{id:"cabinet_ashtray",expansionId:"exp03",name:"\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF",hp:6,move:"none",role:"\\u9AD8\\u8010\\u4E45\\u56FA\\u5B9A\\u7832\\u53F0",text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/cabinet_ashtray.jpg"},{id:"lever_mash_time",expansionId:"exp03",name:"\\u30EC\\u30D0\\u30FC\\u3092\\u30AC\\u30C1\\u30E3\\u30AC\\u30C1\\u30E3\\u3059\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593",hp:4,move:"orth",role:"\\u4F4D\\u7F6E\\u5165\\u66FF\\u59CB\\u52D5",text:"\\u5473\\u65B91\\u4F53\\u3068\\u4F4D\\u7F6E\\u3092\\u5165\\u308C\\u66FF\\u3048\\u3001\\u79FB\\u52D5\\u5148\\u3067\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8",artPath:"assets/cards/exp03/lever_mash_time.jpg",keywords:["\\u4F4D\\u7F6E\\u5165\\u308C\\u66FF\\u3048"]},{id:"chair_scrape_sound",expansionId:"exp03",name:"\\u8CA0\\u3051\\u305F\\u3042\\u3068\\u306B\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3",hp:4,move:"orth",role:"\\u9060\\u8DDD\\u96E2\\u62BC\\u51FA",text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057",artPath:"assets/cards/exp03/chair_scrape_sound.jpg",keywords:["\\u62BC\\u3057\\u51FA\\u3057"]},{id:"coin_stack_spectator",expansionId:"exp03",name:"100\\u5186\\u7389\\u3092\\u7A4D\\u3080\\u3060\\u3051\\u306E\\u898B\\u5B66\\u52E2",hp:3,move:"orth",role:"\\u56DE\\u5FA9\\u652F\\u63F4",text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9",artPath:"assets/cards/exp03/coin_stack_spectator.jpg",keywords:["\\u56DE\\u5FA9"]}];var Ze={id:"exp03",name:"\\u7B2C3\\u5F3E \\u683C\\u30B2\\u30FC\\u7DE8",pieceShape:"kifuda",cards:jt};var qe=new Map,Gt=new Map,pt=null;function ht(e){pt=e}function gt(e){qe.set(e.id,e);for(let r of e.cards)Gt.set(r.id,r)}gt(ze);gt(Ke);gt(Ze);var Je=[{id:"exp01",order:1,badge:"\\u7B2C1\\u5F3E",shortName:"\\u57FA\\u672C",title:"\\u7B2C1\\u5F3E\\uFF1A\\u57FA\\u672C",subtitle:"\\u5BBF\\u5834\\u756A\\u4ED8\\u30FB\\u57FA\\u672C\\u30BB\\u30C3\\u30C8",implemented:!0,cardCount:ze.cards.length,pieceShape:ze.pieceShape},{id:"exp02",order:2,badge:"\\u7B2C2\\u5F3E",shortName:"\\u30AB\\u30EC\\u30FC\\u7DE8",title:"\\u30AB\\u30EC\\u30FC\\u7DE8\\u300E\\u30AB\\u30EC\\u30FC\\u306B\\u306A\\u308C\\u3070\\u8A71\\u306F\\u5225\\u300F",subtitle:"\\u30AB\\u30EC\\u30FC\\u306B\\u306A\\u308C\\u3070\\u8A71\\u306F\\u5225",implemented:!0,cardCount:Ke.cards.length,pieceShape:Ke.pieceShape},{id:"exp03",order:3,badge:"\\u7B2C3\\u5F3E",shortName:"\\u683C\\u30B2\\u30FC\\u7DE8",title:"\\u683C\\u30B2\\u30FC\\u7DE8\\u300E\\u9023\\u7E4B\\u306E\\u7A3D\\u53E4\\u5834 \\u2014 COMBO DOJO\\u300F",subtitle:"\\u9023\\u7E4B\\u306E\\u7A3D\\u53E4\\u5834",implemented:!0,cardCount:Ze.cards.length,pieceShape:Ze.pieceShape},...[4,5,6,7,8,9].map(e=>({id:`exp0${e}`,order:e,badge:`\\u7B2C${e}\\u5F3E`,shortName:"\\u4ED5\\u8FBC\\u307F\\u4E2D",title:`\\u7B2C${e}\\u5F3E\\uFF08\\u4ED5\\u8FBC\\u307F\\u4E2D\\uFF09`,subtitle:"\\u4ED5\\u8FBC\\u307F\\u4E2D",implemented:!1,cardCount:0}))];function Nt(){return[...qe.values()]}function Pe(e){if(!Array.isArray(e)||e.length===0)return["exp01"];let r=new Set(e.filter(t=>qe.has(t)));if(r.size===0)return["exp01"];let o=[];for(let t of Je)r.has(t.id)&&o.push(t.id);for(let t of r)o.includes(t)||o.push(t);return o.length>0?o:["exp01"]}function Qe(e){let r=qe.get(e);if(!r)throw new Error(`Unknown expansion: ${e}`);return r}function We(e=["exp01"]){let r=[];for(let o of e)for(let t of Qe(o).cards)r.push(pt?.get(t.id)??t);return r}function b(e){let r=pt?.get(e);if(r)return r;let o=Gt.get(e);if(!o)throw new Error(`Unknown card: ${e}`);return o}function le(e){let r=e+1831565813|0,o=Math.imul(r^r>>>15,1|r);return o=o+Math.imul(o^o>>>7,61|o)^o,[((o^o>>>14)>>>0)/4294967296,r]}function yt(){return(Math.floor(Math.random()*4294967295)^Date.now())>>>0}var _e=2,pe={id:"standard",boardW:3,boardH:5,poolSize:9,picksPerSide:3,initialPlaced:2,reserveCount:1,killsToWin:3,maxThreatsInPool:2,counterBudgetByThreats:[0,2,3],countersPerThreat:2,erosionSchedule:[{startRound:12,scope:1,damage:1},{startRound:14,scope:2,damage:1},{startRound:16,scope:"all",damage:1},{startRound:18,scope:"all",damage:2}],maxTurnCount:200};function kr(e=50){let r=Math.max(1,Math.round(e/2));return{id:`big_match_${e}t`,boardW:7,boardH:7,poolSize:15,picksPerSide:5,initialPlaced:3,reserveCount:2,killsToWin:5,maxThreatsInPool:3,counterBudgetByThreats:[0,2,4,5],countersPerThreat:2,erosionSchedule:[{startRound:r,scope:1,damage:1},{startRound:r+2,scope:2,damage:1},{startRound:r+4,scope:3,damage:1},{startRound:r+6,scope:"all",damage:1},{startRound:r+8,scope:"all",damage:2}],maxTurnCount:300}}var Cr=kr(50);function Y(e){return e?.format??pe}function J(e){let r=e?.format?.expansionVersions?.exp02;return r==="v0.2"||r==="v0.3"||r==="v0.3.1"||r==="v0.3.2"?r:"v0.3.2"}function Z(e){let r=e?.format?.expansionVersions?.exp03;return r==="v0.1"||r==="v0.3"||r==="v0.3.1"||r==="v0.3.2"?r:"v0.3.2"}function ye(e){return Math.floor(Y(e).boardH/2)}function he(e,r){return Y(e).reserveCount>1?e.reserves?e.reserves[r]:e.reserve[r]?[e.reserve[r]]:[]:e.reserve[r]?[e.reserve[r]]:[]}function Ce(e,r,o=pe){return e>=0&&e<o.boardW&&r>=0&&r<o.boardH}function M(e,r){return Math.abs(e.x-r.x)+Math.abs(e.y-r.y)}function q(e){return e==="A"?-1:1}function et(e,r=pe){return e==="A"?r.boardH-1:0}function F(e){return e==="A"?"B":"A"}function se(e,r,o){return e.units.find(t=>t.hp>0&&t.x===r&&t.y===o)}function V(e,r){return e.units.filter(o=>o.hp>0&&(!r||o.side===r))}function He(e=pe){return e.erosionSchedule[0]?.startRound??12}function Yt(e=pe){return e.erosionSchedule[e.erosionSchedule.length-1]?.startRound??18}function Xt(e,r=pe){for(let o=0;o<r.erosionSchedule.length;o++)if(r.erosionSchedule[o].startRound===e)return!0;return!1}function bt(e,r=pe){let o=0;for(let t=0;t<r.erosionSchedule.length;t++){let d=r.erosionSchedule[t];e>=d.startRound&&d.damage>o&&(o=d.damage)}return o}function te(e,r,o,t=pe){let d=0,g=t.boardH;for(let u=0;u<t.erosionSchedule.length;u++){let p=t.erosionSchedule[u];if(e<p.startRound)continue;(p.scope==="all"||o<p.scope||o>=g-p.scope)&&p.damage>d&&(d=p.damage)}return d}function $e(e,r){if(r.moveLock>0||r.hp<=0)return[];let o=Y(e),t=b(r.cardId).move,d=[],u={orth:[[1,0],[-1,0],[0,1],[0,-1]],side:[[1,0],[-1,0]],diag:[[1,1],[1,-1],[-1,1],[-1,-1]],none:[]}[t];if(u)for(let[p,c]of u){let f=r.x+p,y=r.y+c;Ce(f,y,o)&&!se(e,f,y)&&d.push({x:f,y})}else if(t==="warp")for(let p=0;p<o.boardH;p++)for(let c=0;c<o.boardW;c++)!se(e,c,p)&&!(c===r.x&&p===r.y)&&d.push({x:c,y:p});else if(t==="jump")for(let p=0;p<o.boardH;p++)for(let c=0;c<o.boardW;c++)M(r,{x:c,y:p})===2&&!se(e,c,p)&&d.push({x:c,y:p});return d}function zt(e){return{x:e.x,y:e.y+q(e.side)}}var _r=new Set(["turmeric_rice","spicy_thali","second_day_pot","empty_retort","instant_coffee","wrong_ratio","big_naan","garam_masala","sweet_lassi"]);function O(e){return _r.has(e)}function X(e){return e.sealed>0||(e.buffSealed??0)>0}function Se(e,r,o,t){return V(e,F(r)).some(d=>d.cardId==="hard_rice"&&!X(d)&&M({x:o,y:t},d)===1)}function tt(e,r,o,t){return r.hp<=0||r.sealed>0||(r.buffSealed??0)>0||Se(e,r.side,o,t)?!1:V(e,r.side).some(d=>d.uid!==r.uid&&M({x:o,y:t},d)===1)}function j(e,r){return tt(e,r,r.x,r.y)}function Ie(e,r,o,t){return V(e,r.side).some(d=>d.uid!==r.uid&&d.cardId==="turmeric"&&M({x:o,y:t},d)===1)}function Q(e,r,o,t){return V(e,r.side).some(d=>d.uid!==r.uid&&d.cardId==="turmeric"&&!X(d)&&M({x:o,y:t},d)===1)?1:0}function Kt(e,r){return V(e,r.side).some(o=>o.uid!==r.uid&&o.cardId==="burnt_onion"&&!X(o)&&M(r,o)===1)}var Sr=new Set(["onomatopoeia_gamer","forgotten_combo_finger","yukkuri_fast","one_frame_chance","unblockable_claim"]);function W(e){return Sr.has(e)}function ae(e,r){return e.turnSide===r?!!e.comboBlockedActive?.[r]:!!e.comboBlockedNext?.[r]}function oe(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||!W(r.cardId)||r.sealed>0||(r.buffSealed??0)>0||ae(e,r.side))return!1;let t=e.comboState?.[r.side];return!t||t.initiatorUid===r.uid?!1:t.targetUids.includes(o.uid)}function Zt(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||!W(r.cardId)||r.sealed>0||(r.buffSealed??0)>0||!ae(e,r.side))return!1;let t=e.comboState?.[r.side];return!t||t.initiatorUid===r.uid?!1:t.targetUids.includes(o.uid)}function xt(e,r,o){let t=e.comboState?.[r];return!t||!t.targetUids.includes(o)?!1:V(e,F(r)).some(d=>d.uid===o)}function Le(e,r){let o=e.comboState?.[r];return!o||ae(e,r)?[]:V(e,r).filter(t=>t.uid!==o.initiatorUid&&W(t.cardId)&&t.sealed===0&&(t.buffSealed??0)===0)}function ve(e,r,o){if(r.hp<=0||o.hp<=0||r.side===o.side||r.sealed>0)return!1;if(Z(e)==="v0.1"){let d=zt(r),g=o.x===d.x&&o.y===d.y;switch(r.cardId){case"onomatopoeia_gamer":case"crow_pigeon_turf":case"dead_button_stick":case"one_frame_chance":case"unblockable_claim":case"failed_throw_tech":return g;case"forgotten_combo_finger":case"crouching_mp":case"jab_spam_man":return M(r,o)===1;case"yukkuri_fast":case"bgm_only_listener":case"chair_scrape_sound":return M(r,o)<=2;case"corner_freeze":return o.x===r.x&&Math.abs(o.y-r.y)>=1&&Math.abs(o.y-r.y)<=2;case"bad_footsies":return Math.abs(o.x-r.x)===2&&o.y===r.y+2*q(r.side);case"cabinet_ashtray":{let u=(o.y-r.y)*q(r.side);return o.x===r.x&&u>=1&&u<=2}default:return Ve(e,r).some(u=>u.type==="ACTIVE"&&(u.targetUid===o.uid||u.secondaryTargetUid===o.uid))}}switch(r.cardId){case"onomatopoeia_gamer":case"forgotten_combo_finger":case"yukkuri_fast":case"crow_pigeon_turf":case"bgm_only_listener":case"dead_button_stick":case"crouching_mp":case"one_frame_chance":case"unblockable_claim":case"failed_throw_tech":case"chair_scrape_sound":return M(r,o)<=2;case"jab_spam_man":return M(r,o)===1;case"corner_freeze":return o.x===r.x&&Math.abs(o.y-r.y)>=1&&Math.abs(o.y-r.y)<=2;case"bad_footsies":return Math.abs(o.x-r.x)===2&&o.y===r.y+2*q(r.side);case"cabinet_ashtray":{let d=(o.y-r.y)*q(r.side);return o.x===r.x&&d>=1&&d<=2}default:return Ve(e,r).some(d=>d.type==="ACTIVE"&&(d.targetUid===o.uid||d.secondaryTargetUid===o.uid))}}function Ve(e,r){if(r.hp<=0)return[];let o=[],t=b(r.cardId),d=V(e,F(r.side)),g=V(e,r.side);for(let n of $e(e,r))o.push({type:"MOVE",uid:r.uid,x:n.x,y:n.y,label:`\\u300C${t.name}\\u300D\\u79FB\\u52D5 \\u2192 (${n.x+1},${n.y+1})`});if(r.sealed>0)return o;let u=Y(e),p=zt(r),c=Ce(p.x,p.y,u)?se(e,p.x,p.y):void 0,f=c&&c.side!==r.side?c:void 0,y=d.filter(n=>M(r,n)===1);switch(r.cardId){case"maap":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30DE\\u30FC\\u30D7: \\u524D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057"});break;case"sasaki":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"ham":if(!r.charged)o.push({type:"ACTIVE",uid:r.uid,x:r.x,y:r.y,label:"\\u751F\\u30CF\\u30FC\\u30E0: \\u30C1\\u30E3\\u30FC\\u30B8"});else for(let n of d.filter(s=>{let a=M(r,s);return a>=3&&a<=4}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u751F\\u30CF\\u30FC\\u30E0: \\u300C${b(n.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"soutou":if(f){let n=f.hp>=6?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:`\\u76F8\\u5F53\\u8001: \\u524D\\u306B${n}\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"wani":for(let n of d.filter(s=>s.x===r.x||M(r,s)===1)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"kekkai":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u5BBF\\u306E\\u7D50\\u754C: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"sokudo":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u79D2\\u901F\\u306E\\u4F55\\u304B: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"kisei":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5C01\\u3058`});break;case"karaage":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"neko":for(let n of $e(e,r))for(let s of d)Math.abs(s.x-n.x)+Math.abs(s.y-n.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:n.x,y:n.y,label:`\\u732B\\u30D1\\u30F3\\u30C1\\u7A81\\u9032: (${n.x+1},${n.y+1})\\u304B\\u3089\\u300C${b(s.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"uyu":for(let n of[-2,2]){let s=r.x+n,a=r.y+2*q(r.side);if(Ce(s,a,u)){let i=se(e,s,a);i&&i.side!==r.side&&o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u3046\\u309B\\u3085\\u309B: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}break;case"celebu":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30BB\\u30EC\\u30D6\\u5A5A\\u30BF\\u30FC\\u30DE\\u30FC: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057"});break;case"nafuda":for(let n of V(e).filter(s=>s.uid!==r.uid)){let s=n.side!==r.side?"\\uFF081\\u30C0\\u30E1\\uFF09":"\\uFF081\\u56DE\\u5FA9\\uFF09";o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u5165\\u66FF${s}`})}break;case"ori":for(let n=0;n<u.boardH;n++)for(let s=0;s<u.boardW;s++)!se(e,s,n)&&!e.traps.some(a=>a.x===s&&a.y===n)&&o.push({type:"ACTIVE",uid:r.uid,x:s,y:n,label:`\\u3086\\u8650\\u306E\\u6ABB: (${s+1},${n+1})\\u306B\\u7F60\\u3092\\u7F6E\\u304F`});break;case"doctor":for(let n of g.filter(s=>s.uid!==r.uid&&s.hp<s.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30C9\\u30AF\\u30BF\\u30FC\\u30E0: \\u300C${b(n.cardId).name}\\u300D\\u30922\\u56DE\\u5FA9`});break;case"taakaku":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30BF\\u30FC\\u89D2: \\u524D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"ishi":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u77F3: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"dangan":f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38: \\u524D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8"});break;case"turmeric_rice":{let n=J(e);if(r.isCurry){let s=n==="v0.2"?y:d.filter(a=>M(r,a)<=2);for(let a of s){let i=M(r,a)===1?3:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u30AB\\u30EC\\u30FC: \\u300C${b(a.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(y.length>0)for(let i of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${1+a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB`:`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});else s&&o.push({type:"ACTIVE",uid:r.uid,x:r.x,y:r.y,label:"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u3010\\u8ABF\\u5408\\u3011: \\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB"})}break}case"spicy_thali":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2")if(s){let i=d.filter(l=>l.y===p.y&&Math.abs(l.x-p.x)<=1);if(i.length>0){let l=f??i[0];o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:p.x,y:p.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u524D\\u6A2A3\\u30DE\\u30B9\\u306B${3+a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08${i.length}\\u4F53\\uFF09`})}}else f&&o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC: \\u300C${b(f.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});else for(let i of d.filter(l=>M(r,l)<=2))if(s){let l=d.filter(x=>x.y===i.y).length,m=(n==="v0.3"?3:2)+a,k=2+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n==="v0.3"?`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${m}\\u30C0\\u30E1\\uFF0B\\u540C\\u5217\\u4ED6${k}\\u30C0\\u30E1\\uFF08${l}\\u4F53\\uFF09`:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306E\\u6A2A\\u5217\\u5168\\u54E1\\u306B\\u4E00\\u5F8B${k}\\u30C0\\u30E1\\uFF08${l}\\u4F53\\uFF09`})}else o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"second_day_pot":{let n=j(e,r),a=2+(n?Q(e,r,r.x,r.y):0);for(let i of d.filter(l=>{let m=(l.y-r.y)*q(r.side);return l.x===r.x&&m>=1&&m<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n?`\\u4E8C\\u65E5\\u76EE\\u306E\\u934B\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`:`\\u4E8C\\u65E5\\u76EE\\u306E\\u934B: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"fukujinzuke":{let n=J(e);for(let s of d.filter(a=>M(r,a)<=2)){let i=(n==="v0.2"?M(r,s)===1||O(s.cardId):V(e,s.side).some(l=>l.uid!==s.uid&&M(s,l)===1)||O(s.cardId))?2:1;o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:s.x,y:s.y,label:`\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41: \\u300C${b(s.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"rakkyo":{let s=J(e)==="v0.2"?y:d.filter(a=>M(r,a)<=2);for(let a of s){let i=a.isCurry||a.hp>=6?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u3089\\u3063\\u304D\\u3087\\u3046: \\u300C${b(a.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"hard_rice":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u786C\\u3044\\u7C73: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"free_naan":for(let n of d.filter(s=>s.x===r.x||M(r,s)===1)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u5BA2: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u5BA2: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"water_drinker":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u305F\\u5BA2: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u5C01\\u3058`});break;case"turmeric":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"empty_retort":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;for(let i of $e(e,r)){let l=n==="v0.2"?tt(e,r,i.x,i.y):s,m=l?n==="v0.2"?Q(e,r,i.x,i.y):a:0,k=(l?3:1)+m;for(let x of d)Math.abs(x.x-i.x)+Math.abs(x.y-i.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:x.uid,x:i.x,y:i.y,label:l?`\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8\\u3010\\u8ABF\\u5408\\u3011\\u7A81\\u9032: (${i.x+1},${i.y+1})\\u304B\\u3089\\u300C${b(x.cardId).name}\\u300D\\u306B${k}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032: (${i.x+1},${i.y+1})\\u304B\\u3089\\u300C${b(x.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"instant_coffee":{let n=j(e,r),s=n?Q(e,r,r.x,r.y):0,a=(n?2:1)+s;for(let i of d.filter(l=>M(r,l)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:n?`\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF`:`\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"wrong_ratio":{let n=J(e),s=j(e,r),i=2+(s?Q(e,r,r.x,r.y):0),l=n==="v0.2"?y:d.filter(m=>{let k=(m.y-r.y)*q(r.side);return m.x===r.x&&k>=1&&k<=2});for(let m of l)o.push({type:"ACTIVE",uid:r.uid,targetUid:m.uid,x:m.x,y:m.y,label:s?`\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(m.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`:`\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF: \\u300C${b(m.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"big_naan":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2"){if(f){let i=2+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:s?`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(f.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EAHP1\\u56DE\\u5FA9`:`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3: \\u300C${b(f.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let i=(s?2:1)+a;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:s?`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EAHP1\\u56DE\\u5FA9`:`\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"garam_masala":{let n=J(e),s=j(e,r),a=s?Q(e,r,r.x,r.y):0;if(n==="v0.2"){if(f){let i=(s?4:3)+a;o.push({type:"ACTIVE",uid:r.uid,targetUid:f.uid,x:f.x,y:f.y,label:s?`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(f.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9: \\u300C${b(f.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`})}}else{let i=(s?3:2)+a;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:s?`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9: \\u300C${b(l.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"school_corridor":for(let n=0;n<u.boardH;n++)for(let s=0;s<u.boardW;s++)!se(e,s,n)&&!e.traps.some(a=>a.x===s&&a.y===n)&&o.push({type:"ACTIVE",uid:r.uid,x:s,y:n,label:`\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B: (${s+1},${n+1})\\u306B\\u7F60\\u3092\\u7F6E\\u304F`});break;case"sweet_lassi":{let n=J(e),s=j(e,r);if(n==="v0.2"){let a=s?3:2;for(let i of g.filter(l=>l.uid!==r.uid&&l.hp<l.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30E9\\u30C3\\u30B7\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u3092${a}\\u56DE\\u5FA9`:`\\u30E9\\u30C3\\u30B7\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u3092${a}\\u56DE\\u5FA9`})}else{let a=s?2:1;for(let i of g.filter(l=>l.uid!==r.uid&&(l.hp<l.maxhp||(l.nextAtkBonus??0)<a)))o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:s?`\\u30E9\\u30C3\\u30B7\\u30FC\\u3010\\u8ABF\\u5408\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+2`:`\\u30E9\\u30C3\\u30B7\\u30FC: \\u300C${b(i.cardId).name}\\u300D\\u30921\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+1`})}break}case"burnt_onion":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"spice_100":{let n=J(e),s=r.hp<=2?3:2,a=n==="v0.2"?y:d.filter(i=>M(r,i)<=2);for(let i of a)o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100: \\u300C${b(i.cardId).name}\\u300D\\u306B${s}\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"onomatopoeia_gamer":{let s=Z(e)==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s){let i=oe(e,r,a),l=i?4:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:i?`\\u64EC\\u97F3\\u683C\\u30B2\\u30FC\\u30DE\\u30FC\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(a.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u64EC\\u97F3\\u683C\\u30B2\\u30FC\\u30DE\\u30FC: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"forgotten_combo_finger":{let n=Z(e),s=n==="v0.1"?y:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?2:3;for(let i of s){let l=oe(e,r,i);o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u6307\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF`:`\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u6307: \\u300C${b(i.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"yukkuri_fast":{let n=Z(e);for(let s of d.filter(a=>M(r,a)<=2)){let a=oe(e,r,s);o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:s.x,y:s.y,label:a?n==="v0.1"?`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(s.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA1\\u56DE\\u5FA9`:`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(s.cardId).name}\\u300D\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u3086\\u3063\\u304F\\u308A\\uFF08\\u65E9\\u53E3\\uFF09: \\u300C${b(s.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"crow_pigeon_turf":{let s=Z(e)==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"bgm_only_listener":{let n=Z(e),s=e.comboState?.[F(r.side)],a=!!(s&&s.targetUids.some(l=>g.some(m=>m.uid===l))),i=n==="v0.1"?1:a?2:1;for(let l of d.filter(m=>M(r,m)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:l.uid,x:l.x,y:l.y,label:n==="v0.1"?`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8`:a?`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B${i}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u81EA\\u8ECD\\u30DE\\u30FC\\u30AF\\u89E3\\u9664`:`BGM\\u3060\\u3051\\u8074\\u304F\\u4EBA: \\u300C${b(l.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"dead_button_stick":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"||n==="v0.3"?4:3;for(let i of s){let l=W(i.cardId)?a:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u30DC\\u30BF\\u30F3\\u6B7B\\u30A2\\u30B1\\u30B3\\u30F3: \\u300C${b(i.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"crouching_mp":{let s=Z(e)==="v0.1"?y:d.filter(a=>M(r,a)<=2);for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u3057\\u3083\\u304C\\u307F\\u4E2DP: \\u300C${b(a.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break}case"corner_freeze":for(let n of d.filter(s=>s.x===r.x&&Math.abs(s.y-r.y)>=1&&Math.abs(s.y-r.y)<=2)){let s=M(r,n)===1;o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:s?`\\u753B\\u9762\\u7AEF\\u56FA\\u307E\\u308A: \\u96A3\\u63A5\\u3059\\u308B\\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`:`\\u753B\\u9762\\u7AEF\\u56FA\\u307E\\u308A: \\u300C${b(n.cardId).name}\\u300D\\u3092\\u5F15\\u304D\\u5BC4\\u305B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"misunderstood_okizeme":for(let n of $e(e,r))for(let s of d)Math.abs(s.x-n.x)+Math.abs(s.y-n.y)===1&&o.push({type:"ACTIVE",uid:r.uid,targetUid:s.uid,x:n.x,y:n.y,label:`\\u8D77\\u304D\\u653B\\u3081\\u8AA4\\u89E3\\u5BA2\\u7A81\\u9032: (${n.x+1},${n.y+1})\\u304B\\u3089\\u300C${b(s.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"one_frame_chance":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?3:4;for(let i of s){let l=oe(e,r,i),m=l?a:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`1\\u30D5\\u30EC\\u306E\\u52DD\\u6A5F\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${m}\\u30C0\\u30E1\\u30FC\\u30B8`:`1\\u30D5\\u30EC\\u306E\\u52DD\\u6A5F: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"jab_spam_man":for(let n of y)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253: \\u300C${b(n.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"unblockable_claim":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(i=>M(r,i)<=2),a=n==="v0.1"?1:2;for(let i of s){let l=oe(e,r,i);o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:l?`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\u3010\\u9023\\u7E4B\\u3011: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B2\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057`:`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A: \\u300C${b(i.cardId).name}\\u300D\\u306B${a}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`})}break}case"bad_footsies":for(let n of[-2,2]){let s=r.x+n,a=r.y+2*q(r.side);if(Ce(s,a,u)){let i=se(e,s,a);i&&i.side!==r.side&&o.push({type:"ACTIVE",uid:r.uid,targetUid:i.uid,x:i.x,y:i.y,label:`\\u8DDD\\u96E2\\u611F\\u30D0\\u30B0: \\u300C${b(i.cardId).name}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8`})}}break;case"failed_throw_tech":{let n=Z(e),s=n==="v0.1"?f?[f]:[]:d.filter(a=>M(r,a)<=2);for(let a of s){let l=a.moveLock>0||n==="v0.3"&&xt(e,r.side,a.uid)?3:2;o.push({type:"ACTIVE",uid:r.uid,targetUid:a.uid,x:a.x,y:a.y,label:`\\u6295\\u3052\\u629C\\u3051\\u5931\\u6557\\u53F3\\u624B: \\u300C${b(a.cardId).name}\\u300D\\u306B${l}\\u30C0\\u30E1\\u30FC\\u30B8`})}break}case"cabinet_ashtray":for(let n of d.filter(s=>{let a=(s.y-r.y)*q(r.side);return s.x===r.x&&a>=1&&a<=2}))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`});break;case"lever_mash_time":for(let n of g.filter(s=>s.uid!==r.uid)){let s=d.filter(a=>M(n,a)===1);if(s.length===0)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u4F4D\\u7F6E\\u5165\\u66FF`});else for(let a of s)o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,secondaryTargetUid:a.uid,x:n.x,y:n.y,label:`\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3: \\u300C${b(n.cardId).name}\\u300D\\u3068\\u5165\\u66FF\\u2192\\u300C${b(a.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`})}break;case"chair_scrape_sound":for(let n of d.filter(s=>M(r,s)<=2))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3: \\u300C${b(n.cardId).name}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057`});break;case"coin_stack_spectator":for(let n of g.filter(s=>s.uid!==r.uid&&s.hp<s.maxhp))o.push({type:"ACTIVE",uid:r.uid,targetUid:n.uid,x:n.x,y:n.y,label:`100\\u5186\\u7389\\u898B\\u5B66\\u52E2: \\u300C${b(n.cardId).name}\\u300D\\u30922\\u56DE\\u5FA9`});break}return o}function Ir(e,r){if(e.phase!=="battle"||he(e,r).length===0)return[];let o=Y(e),t=et(r,o),d=[];for(let g=0;g<o.boardW;g++)se(e,g,t)||d.push({x:g,y:t});return d}function Ar(e,r){let o=he(e,r);if(o.length===0)return[];let t=Ir(e,r);if(t.length===0)return[];let d=[];for(let g of o){let u=b(g);for(let p of t)d.push({type:"DEPLOY",cardId:g,x:p.x,y:p.y,label:`\\u63A7\\u3048\\u51FA\\u6483: \\u300C${u.name}\\u300D\\u2192 (${p.x+1},${p.y+1})`})}return d}function be(e,r){let o=[];for(let t of V(e,r))o.push(...Ve(e,t));return o.push(...Ar(e,r)),e.passes[r]<2&&o.push({type:"PASS",forced:!1,label:"\\u4EFB\\u610F\\u30D1\\u30B9"}),o.length===0&&o.push({type:"PASS",forced:!0,label:"\\u5F37\\u5236\\u30D1\\u30B9"}),o}function kt(e){return{...e,expansionIds:[...e.expansionIds],initialPool:[...e.initialPool],pool:[...e.pool],picks:{A:[...e.picks.A],B:[...e.picks.B]},reserve:{...e.reserve},reserves:e.reserves?{A:[...e.reserves.A],B:[...e.reserves.B]}:void 0,units:e.units.map(r=>({...r})),traps:e.traps.map(r=>({...r})),passes:{...e.passes},kills:{...e.kills},log:[...e.log],lastEvents:[],comboState:{A:e.comboState?.A?{...e.comboState.A,targetUids:[...e.comboState.A.targetUids]}:null,B:e.comboState?.B?{...e.comboState.B,targetUids:[...e.comboState.B.targetUids]}:null},comboBlockedActive:{A:!!e.comboBlockedActive?.A,B:!!e.comboBlockedActive?.B},comboBlockedNext:{A:!!e.comboBlockedNext?.A,B:!!e.comboBlockedNext?.B},comboChain:{A:e.comboChain?.A??0,B:e.comboChain?.B??0},stats:{karaageHits:e.stats?.karaageHits??0,nekoHits:e.stats?.nekoHits??0,chougouCount:e.stats?.chougouCount??0,curryTransformCount:e.stats?.curryTransformCount??0,comboCount:e.stats?.comboCount??0,comboResetCount:e.stats?.comboResetCount??0,comboCrowBlocks:e.stats?.comboCrowBlocks??0,comboCounterHits:e.stats?.comboCounterHits??0}}}function vr(e,r,o,t=pe){let d=We(e),g=o,u=()=>{let[f,y]=le(g);return g=y,f},p=[],c=0;do{let f=d.map(y=>y.id);for(let y=f.length-1;y>0;y--){let n=Math.floor(u()*(y+1)),s=f[y];f[y]=f[n],f[n]=s}p=f.slice(0,Math.min(t.poolSize,f.length)),c++}while(c<200&&r==="competitive"&&p.filter(f=>b(f).threat).length>t.maxThreatsInPool);if(r==="competitive"){let f=d.filter(a=>a.threat&&p.includes(a.id)),y=t.counterBudgetByThreats,n=y[f.length]??y[y.length-1]??0,s=e.length===1&&e[0]==="exp01";for(let a of f){if(n<=0)break;let i=d.filter(m=>(m.counters||[]).includes(a.id)).map(m=>m.id);if(!s&&i.length>1)for(let m=i.length-1;m>0;m--){let k=Math.floor(u()*(m+1)),x=i[m];i[m]=i[k],i[k]=x}let l=i.filter(m=>p.includes(m)).length;for(let m of i){if(l>=t.countersPerThreat||n<=0)break;if(p.includes(m))continue;let k=p.filter(D=>!b(D).threat&&!(b(D).counters||[]).length);if(!k.length)break;let x=Math.floor(u()*k.length);p[p.indexOf(k[x])]=m,l++,n--}}}return{pool:p,rngState:g}}function Ct(e={}){let r=e.mode??"cpu",o=e.lottery??"competitive",t=e.format??pe,d=e.killsToWin??t.killsToWin,g=Pe(e.expansionIds),u=e.seed??yt(),[p,c]=le(u);u=c;let f=e.battleFirst??F(p<.5?"A":"B"),y=F(f),n;if(e.fixedPool&&e.fixedPool.length===t.poolSize)n=[...e.fixedPool];else{let x=vr(g,o,u,t);n=x.pool,u=x.rngState}let s=!!(e.fixedCpuPicks&&e.fixedCpuPicks.length===t.picksPerSide),a=s?[...e.fixedCpuPicks]:[],i=s?"A":y,l=x=>r==="online"?x==="A"?"\\u30DB\\u30B9\\u30C8":"\\u30B2\\u30B9\\u30C8":r==="cpu"?x==="A"?"\\u3042\\u306A\\u305F":"CPU":x,m=l(y),k=l(f);return{phase:"draft",mode:r,lottery:o,killsToWin:d,format:t,expansionIds:g,initialPool:[...n],pool:[...n],picks:{A:[],B:a},draftFirst:y,pickTurn:i,battleFirst:f,placeTurn:null,reserve:{A:null,B:null},reserves:{A:[],B:[]},units:[],traps:[],turnSide:null,round:1,turnCount:0,passes:{A:0,B:0},kills:{A:0,B:0},winner:null,winReason:null,winDetail:null,log:[`\\u30C9\\u30E9\\u30D5\\u30C8\\u5148\\u624B: ${m}\\uFF08\\u30D0\\u30C8\\u30EB\\u5F8C\\u653B\\uFF09\\uFF0F\\u30D0\\u30C8\\u30EB\\u5148\\u653B: ${k}`],lastEvents:[],rngState:u,nextUid:1,comboState:{A:null,B:null},comboBlockedActive:{A:!1,B:!1},comboBlockedNext:{A:!1,B:!1},comboChain:{A:0,B:0},stats:{karaageHits:0,nekoHits:0,chougouCount:0,curryTransformCount:0,comboCount:0,comboResetCount:0,comboCrowBlocks:0,comboCounterHits:0}}}function Ee(e,r){return e.mode==="online"?r==="A"?"\\u30DB\\u30B9\\u30C8":"\\u30B2\\u30B9\\u30C8":e.mode==="cpu"?r==="A"?"\\u3042\\u306A\\u305F":"CPU":r}function Te(e,r){if(r)return e.units.find(o=>o.uid===r&&o.hp>0)}function ne(e){return e.isCurry?"\\u30AB\\u30EC\\u30FC":b(e.cardId).name}function Me(e,r,o,t,d={}){if(r.hp<=0||o<=0)return 0;if((d.passive||d.aoe)&&V(e,r.side).find(n=>n.cardId==="kekkai"&&n.uid!==r.uid&&n.x===r.x&&!X(n)))return e.log.push(`\\u300C\\u5BBF\\u306E\\u7D50\\u754C\\u300D\\u304C\\u300C${ne(r)}\\u300D\\u3092\\u5B88\\u3063\\u305F`),e.lastEvents.push({type:"kekkai_block",uid:r.uid,cardId:r.cardId}),0;let g=J(e),u=Z(e),p=o;if(g==="v0.2"&&!d.isErosion&&Kt(e,r)&&(p=Math.max(0,p-1),p===0))return e.log.push(`\\u300C\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\u300D\\u304C\\u300C${ne(r)}\\u300D\\u306E\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u8EFD\\u6E1B\\u3057\\u305F`),0;let c=g!=="v0.2"&&!d.isErosion&&!d.isReflect&&d.attackerUid?V(e,r.side).find(y=>y.uid!==r.uid&&y.cardId==="burnt_onion"&&!X(y)&&M(r,y)===1):void 0;r.hp-=p;let f=r.hp<=0;if(e.log.push(`\\u300C${ne(r)}\\u300D\\u306B${p}\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08${t}\\uFF09\\u6B8BHP${Math.max(r.hp,0)}`),e.lastEvents.push({type:"damage",uid:r.uid,cardId:r.cardId,amount:p,source:t,destroyed:f,x:r.x,y:r.y}),u==="v0.1"&&r.cardId==="crow_pigeon_turf"&&!X(r)&&!d.isErosion&&d.bySide&&d.bySide!==r.side&&(e.comboBlockedNext[d.bySide]=!0,e.stats.comboCrowBlocks++),d.comboTracker&&d.bySide&&r.side!==d.bySide&&d.comboTracker.targetUids.add(r.uid),f&&(e.log.push(`\\u300C${ne(r)}\\u300D\\u7834\\u58CA`),d.bySide&&e.kills[d.bySide]++),c&&d.attackerUid){let y=e.units.find(n=>n.uid===d.attackerUid&&n.hp>0&&n.side!==r.side);y&&(e.log.push(`\\u300C\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\u300D\\u306E\\u53CD\\u5C04\\uFF01\\u300C${ne(y)}\\u300D\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8`),e.lastEvents.push({type:"passive_trigger",uid:c.uid,side:c.side,cardId:c.cardId,cardName:b(c.cardId).name,effectName:"\\u30C0\\u30E1\\u30FC\\u30B8\\u53CD\\u5C04\\uFF081\\u30C0\\u30E1\\uFF09"}),Me(e,y,1,"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E\\uFF08\\u53CD\\u5C04\\uFF09",{passive:!0,bySide:c.side,isReflect:!0}))}return p}function Ue(e,r){if(r.hp<=0)return;let o=e.traps.findIndex(t=>t.x===r.x&&t.y===r.y&&t.side!==r.side);if(o>=0){let t=e.traps[o],d=t.kind??"ori";e.traps.splice(o,1),e.log.push(`\\u300C${ne(r)}\\u300D\\u304C\\u7F60\\u3092\\u8E0F\\u3093\\u3060`),e.lastEvents.push({type:"trap_trigger",uid:r.uid,cardId:r.cardId,x:r.x,y:r.y,kind:d}),d==="corridor"?(Me(e,r,2,"\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B",{bySide:t.side}),r.hp>0&&de(e,r,0,q(t.side),"push")):(Me(e,r,3,"\\u3086\\u8650\\u306E\\u6ABB"),r.moveLock=2,r.hp>0&&e.lastEvents.push({type:"status",uid:r.uid,status:"moveLock"}))}}function je(e,r,o,t,d=!0){let g=r.x,u=r.y;r.x=o,r.y=t,r.cardId==="ham"&&(r.charged=!1),d&&e.lastEvents.push({type:"move",uid:r.uid,cardId:r.cardId,fromX:g,fromY:u,toX:o,toY:t,moveType:b(r.cardId).move}),Ue(e,r)}function de(e,r,o,t,d="push",g,u){let p=r.x+o,c=r.y+t;if(Ce(p,c,Y(e))&&!se(e,p,c)){let f=r.x,y=r.y;return je(e,r,p,c,!1),e.log.push(d==="pull"?`\\u300C${b(r.cardId).name}\\u300D\\u304C\\u5F15\\u304D\\u5BC4\\u305B\\u3089\\u308C\\u305F`:`\\u300C${b(r.cardId).name}\\u300D\\u304C\\u62BC\\u3057\\u51FA\\u3055\\u308C\\u305F`),e.lastEvents.push({type:"push",uid:r.uid,cardId:r.cardId,fromX:f,fromY:y,toX:p,toY:c,kind:d}),d==="push"&&g&&u&&r.side!==u&&g.targetUids.add(r.uid),!0}return!1}function qt(e,r){if(e.winner)return!0;let o=V(e,"A").length,t=V(e,"B").length,d=e.kills.A>=e.killsToWin||t===0,g=e.kills.B>=e.killsToWin||o===0;if(e.kills.A>=e.killsToWin&&e.kills.B>=e.killsToWin||o===0&&t===0?(e.winner="draw",e.winReason="draw"):d?(e.winner="A",e.winReason=t===0?"annihilation":"kills"):g&&(e.winner="B",e.winReason=o===0?"annihilation":"kills"),e.winner){e.phase="end";let u=e.winReason||"annihilation";return r==="erosion"&&e.lastEvents.some(p=>p.type==="erosion_tick")?u="erosion":e.lastEvents.some(p=>p.type==="trap_trigger")&&e.lastEvents.some(p=>p.type==="damage"&&p.destroyed&&(p.source==="\\u3086\\u8650\\u306E\\u6ABB"||p.source==="\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B"))&&(u="trap"),e.winDetail=u,e.log.push(e.winner==="draw"?"\\u5F15\\u304D\\u5206\\u3051":`${Ee(e,e.winner)} \\u306E\\u52DD\\u5229`),e.lastEvents.push({type:"win",winner:e.winner,reason:e.winReason||"annihilation",detail:u}),!0}return!1}function wr(e){let r=Y(e),o=ye(e);for(let d of V(e).filter(g=>g.cardId==="taakaku"&&!X(g))){let g=V(e,F(d.side)).filter(u=>u.y===o);g.length>0&&e.lastEvents.push({type:"passive_trigger",uid:d.uid,side:d.side,cardId:d.cardId,cardName:b(d.cardId).name,effectName:"\\u4E2D\\u592E\\u5217\\u5236\\u5727\\uFF081\\u30C0\\u30E1\\uFF09"});for(let u of g)Me(e,u,1,"\\u30BF\\u30FC\\u89D2\\uFF08\\u4E2D\\u592E\\u5217\\uFF09",{passive:!0,bySide:d.side,attackerUid:d.uid})}let t=V(e).map(d=>({u:d,d:te(e.round,d.x,d.y,r)})).filter(d=>d.d>0);if(t.length>0){e.log.push(`\\u4FB5\\u98DF\\u30DA\\u30CA\\u30EB\\u30C6\\u30A3\\uFF08R${e.round}\\u7D42\\u4E86\\u6642\\uFF09`);let d=[];for(let{u:g,d:u}of t)Me(e,g,u,"\\u4FB5\\u98DF",{bySide:F(g.side),isErosion:!0}),d.push(g.uid);e.lastEvents.push({type:"erosion_tick",round:e.round,level:bt(e.round,r)===2?2:1,damagedUids:d})}}function $(e,r,o,t,d={}){let g=b(r.cardId);e.lastEvents.push({type:"active_use",uid:r.uid,side:r.side,cardId:r.cardId,cardName:ne(r),effectName:o,targetUid:d.targetUid,fromX:r.x,fromY:r.y,toX:d.toX,toY:d.toY,isThreat:!!g.threat,kind:t,chougou:d.chougou,combo:d.combo,comboCount:d.comboCount})}function Fe(e,r,o,t,d){if(Zt(e,r,o))return e.stats.comboCrowBlocks++,e.log.push(`\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u5272\\u308A\\u8FBC\\u307F\\u306B\\u3088\\u308A\\u300C${ne(r)}\\u300D\\u306E\\u300E\\u9023\\u7E4B\\u300F\\u304C\\u4E0D\\u767A\\uFF01`),{triggered:!1,comboCount:0,counterUnit:null};if(!oe(e,r,o))return{triggered:!1,comboCount:0,counterUnit:null};e.stats.comboCount++;let g=Math.max(2,(e.comboChain[r.side]||1)+1);e.comboChain[r.side]=g,d.triggeredCombo=!0,e.log.push(`\\u3010\\u9023\\u7E4B ${g}HIT!\\u3011\\u300C${ne(r)}\\u300D\\u306E\\u8FFD\\u6483\\uFF08${t}\\uFF09`),e.lastEvents.push({type:"combo_trigger",uid:r.uid,side:r.side,cardId:r.cardId,cardName:ne(r),targetUid:o.uid,targetX:o.x,targetY:o.y,comboCount:g,bonusText:t});let u=o.cardId==="crouching_mp"&&!X(o)?o:null;return{triggered:!0,comboCount:g,counterUnit:u}}function Oe(e,r,o){!o||r.hp<=0||(e.stats.comboCounterHits++,e.log.push(`\\u300C\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\u300D\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306B\\u66B4\\u308C\\u53CD\\u6483\\uFF01\\u300C${ne(r)}\\u300D\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3057`),e.lastEvents.push({type:"passive_trigger",uid:o.uid,side:o.side,cardId:o.cardId,cardName:b(o.cardId).name,effectName:"\\u9023\\u7E4B\\u53CD\\u6483\\uFF082\\u30C0\\u30E1\\u8FD4\\u3057\\uFF09"}),Me(e,r,2,"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\uFF08\\u53CD\\u6483\\uFF09",{passive:!0,bySide:o.side,isReflect:!0}))}function Er(e){return X(e)?0:e.nextAtkBonus&&e.nextAtkBonus>0?e.nextAtkBonus:0}function Jt(e){for(let r of["A","B"]){let o=e.comboState[r];if(!o)continue;let t=F(r),d=o.targetUids.filter(g=>e.units.some(u=>u.uid===g&&u.side===t&&u.hp>0));d.length===0?(e.comboState[r]=null,e.comboChain[r]=0):d.length!==o.targetUids.length&&(o.targetUids=[d[0]])}}function Tr(e,r){let o=Te(e,r.uid);if(!o||o.sealed>0)return null;let t=Te(e,r.targetUid),d=Te(e,r.secondaryTargetUid),g=e.lastEvents.length,u=Er(o),p=!1,c=(n,s,a,i={})=>(p=!0,Me(e,n,s+u,a,{aoe:i.aoe,bySide:o.side,attackerUid:o.uid})),f={initiatorUid:o.uid,initiatorCardId:o.cardId,primaryTargetUid:o.cardId==="lever_mash_time"?d?.uid:t&&t.side!==o.side?t.uid:void 0,targetUids:new Set,triggeredCombo:!1};switch(o.cardId){case"maap":t&&t.side!==o.side&&($(e,o,"\\u62BC\\u3057\\u51FA\\u3057\\u5F37\\u6483\\uFF082\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30DE\\u30FC\\u30D7"),t.hp>0&&de(e,t,0,q(o.side),"push"));break;case"sasaki":t&&t.side!==o.side&&($(e,o,"\\u8B70\\u8AD6\\u653B\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC"));break;case"ham":o.charged?t&&t.side!==o.side&&($(e,o,"\\u751F\\u30CF\\u30FC\\u30E0\\u7832\\uFF08\\u9060\\u8DDD\\u96E23\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),o.charged=!1,c(t,3,"\\u5B9D\\u77F3\\u3092\\u3061\\u308A\\u3070\\u3081\\u305F\\u751F\\u30CF\\u30FC\\u30E0")):($(e,o,"\\u30C1\\u30E3\\u30FC\\u30B8\\u5F85\\u6A5F","charge",{toX:o.x,toY:o.y}),o.charged=!0,e.log.push("\\u751F\\u30CF\\u30FC\\u30E0\\u304C\\u30C1\\u30E3\\u30FC\\u30B8\\u3057\\u305F"),e.lastEvents.push({type:"status",uid:o.uid,status:"charged"}));break;case"soutou":if(t&&t.side!==o.side){let n=t.hp>=6?4:2;$(e,o,n===4?"HP6\\u4EE5\\u4E0A\\u7279\\u52B9\\uFF084\\u30C0\\u30E1\\uFF09":"\\u8001\\u306E\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,n,"\\u76F8\\u5F53\\u8001")}break;case"wani":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u81F3\\u8FD1\\u54AC\\u6483\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u5F15\\u304D\\u5BC4\\u305B\\u54AC\\u6483\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30EF\\u30CB\\uFF08\\u672C\\u7269\\uFF09"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"kekkai":t&&t.side!==o.side&&($(e,o,"\\u7D50\\u754C\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u5BBF\\u306E\\u7D50\\u754C"));break;case"sokudo":t&&t.side!==o.side&&($(e,o,"\\u901A\\u904E\\u4E00\\u9583\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u79D2\\u901F\\u306E\\u4F55\\u304B"));break;case"kisei":t&&t.side!==o.side&&($(e,o,"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236\\uFF082\\u30C0\\u30E1\\uFF0B\\u5C01\\u3058\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u66F8\\u304D\\u8FBC\\u307F\\u898F\\u5236"),t.sealed=2,t.hp>0&&e.lastEvents.push({type:"status",uid:t.uid,status:"sealed"}));break;case"karaage":t&&t.side!==o.side&&($(e,o,"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),e.stats.karaageHits++,c(t,2,"\\u5510\\u63DA\\u3052\\u30B3\\u30F3\\u30DC"));break;case"neko":r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side&&($(e,o,"\\u732B\\u30D1\\u30F3\\u30C1\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y}),je(e,o,r.x,r.y),o.hp>0&&(e.stats.nekoHits++,c(t,1,"\\u732B\\u30D1\\u30F3\\u30C1")));break;case"uyu":t&&t.side!==o.side&&($(e,o,"\\u659C\\u3081\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u3046\\u309B\\u3085\\u309B"));break;case"celebu":t&&t.side!==o.side&&($(e,o,"\\u62BC\\u3057\\u51FA\\u3057\\u6383\\u9664\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BB\\u30EC\\u30D6\\u5A5A\\u30BF\\u30FC\\u30DE\\u30FC"),t.hp>0&&de(e,t,0,q(o.side),"push"));break;case"nafuda":if(t&&t.uid!==o.uid){$(e,o,t.side===o.side?"\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF08\\u5473\\u65B91\\u56DE\\u5FA9\\uFF09":"\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF08\\u65751\\u30C0\\u30E1\\uFF09","swap",{targetUid:t.uid,toX:t.x,toY:t.y});let n=o.x,s=o.y,a=t.x,i=t.y;if(o.x=a,o.y=i,t.x=n,t.y=s,e.lastEvents.push({type:"swap",uidA:o.uid,uidB:t.uid,ax:o.x,ay:o.y,bx:t.x,by:t.y}),Ue(e,o),Ue(e,t),t.hp>0)if(t.side!==o.side)c(t,1,"\\u4F50\\u3005\\u6728\\u306E\\u540D\\u672D");else{let l=t.hp;t.hp=Math.min(t.maxhp,t.hp+1),t.hp>l&&(e.log.push(`\\u300C${b(t.cardId).name}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:t.hp-l,x:t.x,y:t.y}))}}break;case"ori":r.x!==void 0&&r.y!==void 0&&Ce(r.x,r.y,Y(e))&&!se(e,r.x,r.y)&&!e.traps.some(n=>n.x===r.x&&n.y===r.y)&&($(e,o,"\\u7F60\\u8A2D\\u7F6E\\uFF08\\u3086\\u8650\\u306E\\u6ABB\\uFF09","trap",{toX:r.x,toY:r.y}),e.traps.push({id:`trap_${e.nextUid++}`,x:r.x,y:r.y,side:o.side}),e.log.push(`\\u7F60\\u3092(${r.x+1},${r.y+1})\\u306B\\u8A2D\\u7F6E`),e.lastEvents.push({type:"trap_set",x:r.x,y:r.y,side:o.side}));break;case"doctor":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,"\\u5FDC\\u6025\\u51E6\\u7F6E\\uFF08\\u5473\\u65B92\\u56DE\\u5FA9\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y});let n=t.hp;t.hp=Math.min(t.maxhp,t.hp+2);let s=t.hp-n;e.log.push(`\\u300C${b(t.cardId).name}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),s>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:s,x:t.x,y:t.y})}break;case"taakaku":t&&t.side!==o.side&&($(e,o,"\\u89D2\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BF\\u30FC\\u89D2"));break;case"ishi":t&&t.side!==o.side&&($(e,o,"\\u540C\\u5217\\u5C04\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u81EA\\u5DF1\\u7D39\\u4ECB\\u3092\\u805E\\u304B\\u3055\\u308C\\u305F\\u77F3"));break;case"dangan":t&&t.side!==o.side&&($(e,o,"\\u5F3E\\u4E38\\u6483\\u3061\\u629C\\u304D\\uFF083\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,3,"\\u30EC\\u30AA\\u30F3\\u306E\\u5F3E\\u4E38"));break;case"turmeric_rice":if(o.isCurry){if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?3:2;$(e,o,n?"\\u30AB\\u30EC\\u30FC\\uFF08\\u96A3\\u63A53\\u30C0\\u30E1\\uFF09":"\\u30AB\\u30EC\\u30FC\\uFF082\\u30DE\\u30B9\\u4EE5\\u51852\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30AB\\u30EC\\u30FC")}}else if(j(e,o)){e.stats.chougouCount++,e.stats.curryTransformCount++;let s=Ie(e,o,o.x,o.y);if(t&&t.side!==o.side){let l=1+Q(e,o,o.x,o.y);$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF0B${l}\\u30C0\\u30E1\\uFF09`:`\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP+2\\uFF0B${l}\\u30C0\\u30E1\\uFF09`,"transform",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:!0}),c(t,l,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\uFF08\\u8ABF\\u5408\\uFF09")}else $(e,o,s?"\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF09":"\\u8ABF\\u5408\\u30FB\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u5909\\u8EAB\\uFF08HP+2\\uFF09","transform",{toX:o.x,toY:o.y,chougou:!0});o.isCurry=!0,o.maxhp=6;let a=o.hp;o.hp=s?6:Math.min(6,o.hp+2),e.log.push(s?"\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u300F\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u3068\\u8ABF\\u5408\\u3057\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB\\uFF01\\uFF08HP6\\u5168\\u56DE\\u5FA9\\uFF09":`\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9\\u300F\\u304C\\u8ABF\\u5408\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u306B\\u5909\\u8EAB\\uFF01\\uFF08HP${a}\\u2192${o.hp}/6\\uFF09`),e.lastEvents.push({type:"curry_transform",uid:o.uid,side:o.side,hp:o.hp,fullHeal:s}),o.hp>a&&e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:o.hp-a,x:o.x,y:o.y})}else t&&t.side!==o.side&&($(e,o,"\\u30E9\\u30A4\\u30B9\\u6253\\u3061\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u30E9\\u30A4\\u30B9"));break;case"spicy_thali":{let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0;if(n==="v0.2")if(s){let i=o.y+q(o.side),l=V(e,F(o.side)).filter(m=>m.y===i&&Math.abs(m.x-o.x)<=1);if(l.length>0){e.stats.chougouCount++;let m=3+a;$(e,o,`\\u8ABF\\u5408\\u30FB\\u524D\\u6A2A3\\u30DE\\u30B9\\u713C\\u304D\\uFF08${m}\\u30C0\\u30E1\\uFF09`,"aoe",{targetUid:t?.uid??l[0].uid,toX:o.x,toY:i,chougou:!0});for(let k of l)c(k,m,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\uFF08\\u8ABF\\u5408\\u524D\\u6A2A3\\u30DE\\u30B9\\uFF09",{aoe:!0})}}else t&&t.side!==o.side&&($(e,o,"\\u6FC0\\u8F9B\\u30B9\\u30D1\\u30A4\\u30B9\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC"));else if(t&&t.side!==o.side)if(s){let i=t.y,l=V(e,F(o.side)).filter(x=>x.y===i);e.stats.chougouCount++;let m=(n==="v0.3"?3:2)+a,k=2+a;$(e,o,n==="v0.3"?`\\u8ABF\\u5408\\u30FB\\u6A2A\\u5217\\u713C\\u304D\\uFF08\\u4E3B${m}/\\u4ED6${k}\\u30C0\\u30E1\\uFF09`:`\\u8ABF\\u5408\\u30FB\\u6A2A\\u5217\\u713C\\u304D\\uFF08\\u4E00\\u5F8B${k}\\u30C0\\u30E1\\uFF09`,"aoe",{targetUid:t.uid,toX:t.x,toY:i,chougou:!0});for(let x of l){let D=x.uid===t.uid?m:k;c(x,D,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC\\uFF08\\u8ABF\\u5408\\u6A2A\\u5217\\u713C\\u304D\\uFF09",{aoe:!0})}}else $(e,o,"\\u6FC0\\u8F9B\\u30B9\\u30D1\\u30A4\\u30B9\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC");break}case"second_day_pot":if(t&&t.side!==o.side){let n=j(e,o),a=2+(n?Q(e,o,o.x,o.y):0);n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u4E8C\\u65E5\\u76EE\\u306E\\u716E\\u8FBC\\u307F\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`:"\\u716E\\u8FBC\\u307F\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09",n?"push":"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u4E8C\\u65E5\\u76EE\\u306E\\u934B"),n&&t.hp>0&&de(e,t,0,q(o.side),"push")}break;case"fukujinzuke":if(t&&t.side!==o.side){let a=(J(e)==="v0.2"?M(o,t)===1||O(t.cardId):V(e,t.side).some(i=>i.uid!==t.uid&&M(t,i)===1)||O(t.cardId))?2:1;if($(e,o,a===2?"\\u8D64\\u6C41\\u8ABF\\u5408\\u5D29\\u3057\\uFF082\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09":"\\u8D64\\u6C41\\u62BC\\u3057\\u51FA\\u3057\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,a,"\\u798F\\u795E\\u6F2C\\u3051\\u306E\\u8D64\\u3059\\u304E\\u308B\\u6C41"),t.hp>0){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,i,l,"push")}}break;case"rakkyo":if(t&&t.side!==o.side){let n=!!t.isCurry||t.hp>=6,s=n?4:2;$(e,o,n?"\\u30AB\\u30EC\\u30FC/HP6\\u7279\\u52B9\\uFF084\\u30C0\\u30E1\\uFF09":"\\u3089\\u3063\\u304D\\u3087\\u3046\\u6253\\u3061\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u3089\\u3063\\u304D\\u3087\\u3046\\u3092\\u6700\\u5F8C\\u307E\\u3067\\u6B8B\\u3059\\u4EBA")}break;case"hard_rice":t&&t.side!==o.side&&($(e,o,"\\u786C\\u7C73\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30B9\\u30D7\\u30FC\\u30F3\\u304C\\u66F2\\u304C\\u308B\\u307B\\u3069\\u786C\\u3044\\u7C73"));break;case"free_naan":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u81F3\\u8FD1\\u304A\\u304B\\u308F\\u308A\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u304A\\u304B\\u308F\\u308A\\u5F15\\u304D\\u5BC4\\u305B\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u30CA\\u30F3\\u304A\\u304B\\u308F\\u308A\\u7121\\u6599\\u306B\\u91E3\\u3089\\u308C\\u305F\\u5BA2"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"water_drinker":t&&t.side!==o.side&&($(e,o,"\\u5473\\u899A\\u9EBB\\u75FA\\uFF082\\u30C0\\u30E1\\uFF0B\\u5F37\\u5316\\u30FB\\u30D1\\u30C3\\u30B7\\u30D6\\u5C01\\u3058\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6C34\\u3092\\u98F2\\u307F\\u3059\\u304E\\u3066\\u5473\\u899A\\u304C\\u6B7B\\u3093\\u3060\\u5BA2"),t.buffSealed=2,t.charged&&(t.charged=!1),t.nextAtkBonus&&(t.nextAtkBonus=0),t.hp>0&&e.lastEvents.push({type:"status",uid:t.uid,status:"buffSealed"}));break;case"turmeric":t&&t.side!==o.side&&($(e,o,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF"));break;case"empty_retort":if(r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0;if(je(e,o,r.x,r.y),o.hp>0){let i=n==="v0.2"?tt(e,o,o.x,o.y):s,l=i?n==="v0.2"?Q(e,o,o.x,o.y):a:0,m=(i?3:1)+l;i&&e.stats.chougouCount++,$(e,o,i?`\\u8ABF\\u5408\\u30FB\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032\\uFF08${m}\\u30C0\\u30E1\\uFF09`:"\\u30EC\\u30C8\\u30EB\\u30C8\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:i}),c(t,m,"\\u5177\\u306E\\u306A\\u3044\\u30EC\\u30C8\\u30EB\\u30C8")}}break;case"instant_coffee":if(t&&t.side!==o.side){let n=j(e,o),s=n?Q(e,o,o.x,o.y):0,a=(n?2:1)+s;n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u96A0\\u3057\\u5473\\u62D8\\u675F\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF\\uFF09`:"\\u96A0\\u3057\\u5473\\u5C04\\u6483\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u96A0\\u3057\\u5473\\u306E\\u30A4\\u30F3\\u30B9\\u30BF\\u30F3\\u30C8\\u30B3\\u30FC\\u30D2\\u30FC"),n&&t.hp>0&&(t.moveLock=2,e.lastEvents.push({type:"status",uid:t.uid,status:"moveLock"}))}break;case"wrong_ratio":if(t&&t.side!==o.side){let n=j(e,o),a=2+(n?Q(e,o,o.x,o.y):0);if(n&&e.stats.chougouCount++,$(e,o,n?`\\u8ABF\\u5408\\u30FB\\u504F\\u914D\\u62BC\\u3057\\u51FA\\u3057\\uFF08${a}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`:"\\u504F\\u914D\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09",n?"push":"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:n}),c(t,a,"\\u30EB\\u30FC\\u3068\\u3054\\u98EF\\u306E\\u914D\\u5206\\u3092\\u9593\\u9055\\u3048\\u305F\\u76BF"),n&&t.hp>0)if(J(e)==="v0.2"){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,i,l,"push")}else de(e,t,0,q(o.side),"push")}break;case"big_naan":if(t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0,i=(n==="v0.2"||s?2:1)+a;if(s&&e.stats.chougouCount++,$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u713C\\u304D\\u305F\\u3066\\u5927\\u30CA\\u30F3\\uFF08${i}\\u30C0\\u30E1\\uFF0B\\u81EA1\\u56DE\\u5FA9\\uFF09`:`\\u30CA\\u30F3\\u6253\\u3061\\uFF08${i}\\u30C0\\u30E1\\uFF09`,"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s}),c(t,i,"\\u713C\\u304D\\u305F\\u3066\\u306E\\u30CA\\u30F3\\uFF08\\u3067\\u304B\\u3044\\uFF09"),s&&o.hp>0){let l=o.hp;o.hp=Math.min(o.maxhp,o.hp+1);let m=o.hp-l;m>0&&(e.log.push(`\\u300C${ne(o)}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${o.hp}`),e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:m,x:o.x,y:o.y}))}}break;case"garam_masala":if(t&&t.side!==o.side){let n=J(e),s=j(e,o),a=s?Q(e,o,o.x,o.y):0,l=(n==="v0.2"?s?4:3:s?3:2)+a;s&&e.stats.chougouCount++,$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u7206\\u6563\\uFF08${l}\\u30C0\\u30E1\\uFF09`:`\\u30B9\\u30D1\\u30A4\\u30B9\\u6253\\u3061\\uFF08${l}\\u30C0\\u30E1\\uFF09`,"attack",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s}),c(t,l,"\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u306E\\u84CB\\u304C\\u5916\\u308C\\u305F\\u77AC\\u9593")}break;case"school_corridor":r.x!==void 0&&r.y!==void 0&&Ce(r.x,r.y,Y(e))&&!se(e,r.x,r.y)&&!e.traps.some(n=>n.x===r.x&&n.y===r.y)&&($(e,o,"\\u7F60\\u8A2D\\u7F6E\\uFF08\\u7D66\\u98DF\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B\\uFF09","trap",{toX:r.x,toY:r.y}),e.traps.push({id:`trap_${e.nextUid++}`,x:r.x,y:r.y,side:o.side,kind:"corridor"}),e.log.push(`\\u7F60\\uFF08\\u30AB\\u30EC\\u30FC\\u5ECA\\u4E0B\\uFF09\\u3092(${r.x+1},${r.y+1})\\u306B\\u8A2D\\u7F6E`),e.lastEvents.push({type:"trap_set",x:r.x,y:r.y,side:o.side,kind:"corridor"}));break;case"sweet_lassi":if(t&&t.side===o.side&&t.uid!==o.uid){let n=J(e),s=j(e,o);if(s&&e.stats.chougouCount++,n==="v0.2"){let a=s?3:2;$(e,o,s?`\\u8ABF\\u5408\\u30FB\\u6975\\u7518\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08${a}\\u56DE\\u5FA9\\uFF09`:`\\u30E9\\u30C3\\u30B7\\u30FC\\uFF08${a}\\u56DE\\u5FA9\\uFF09`,"heal",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s});let i=t.hp;t.hp=Math.min(t.maxhp,t.hp+a);let l=t.hp-i;e.log.push(`\\u300C${ne(t)}\\u300DHP${t.hp}/${t.maxhp}`),l>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:l,x:t.x,y:t.y})}else{let a=s?2:1;$(e,o,s?"\\u8ABF\\u5408\\u30FB\\u6975\\u7518\\u30E9\\u30C3\\u30B7\\u30FC\\uFF081\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+2\\uFF09":"\\u30E9\\u30C3\\u30B7\\u30FC\\uFF081\\u56DE\\u5FA9\\uFF0B\\u6B21\\u653B\\u6483+1\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y,chougou:s});let i=t.hp;t.hp=Math.min(t.maxhp,t.hp+1);let l=t.hp-i;t.nextAtkBonus=Math.max(t.nextAtkBonus??0,a),e.log.push(`\\u300C${ne(t)}\\u300DHP${t.hp}/${t.maxhp}\\u30FB\\u6B21\\u306E\\u653B\\u6483\\u30C0\\u30E1\\u30FC\\u30B8+${t.nextAtkBonus}`),l>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:l,x:t.x,y:t.y}),e.lastEvents.push({type:"status",uid:t.uid,status:"atkBuff"})}}break;case"burnt_onion":t&&t.side!==o.side&&($(e,o,"\\u7126\\u3052\\u7389\\u306D\\u304E\\u5C04\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u934B\\u306E\\u5E95\\u3067\\u7126\\u3052\\u305F\\u7389\\u306D\\u304E"));break;case"spice_100":if(t&&t.side!==o.side){let n=o.hp<=2?3:2;$(e,o,n===3?"\\u7121\\u8A00\\u306E\\u80CC\\u6C34\\u6483\\uFF083\\u30C0\\u30E1\\uFF09":"\\u6FC0\\u8F9B\\u6253\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,n,"\\u8F9B\\u3055\\u30EC\\u30D9\\u30EB100\\u3092\\u983C\\u3093\\u3067\\u7121\\u8A00\\u306B\\u306A\\u308B\\u7537")}break;case"onomatopoeia_gamer":if(t&&t.side!==o.side){let n=Fe(e,o,t,"+2\\u30C0\\u30E1\\uFF08\\u8A084\\uFF09",f),s=n.triggered?4:2;$(e,o,n.triggered?`\\u9023\\u7E4B\\u30FB\\u64EC\\u97F3\\u30D5\\u30A3\\u30CB\\u30C3\\u30B7\\u30E5\\uFF08${s}\\u30C0\\u30E1\\uFF09`:"\\u64EC\\u97F3\\u5F37\\u6253\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:n.triggered,comboCount:n.comboCount||void 0}),c(t,s,"\\u64EC\\u97F3\\u3057\\u304B\\u8A00\\u308F\\u306A\\u3044\\u683C\\u30B2\\u30FC\\u30DE\\u30FC"),n.triggered&&Oe(e,o,n.counterUnit)}break;case"forgotten_combo_finger":if(t&&t.side!==o.side){let n=Z(e),a=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A082\\uFF09\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF":"+2\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09\\uFF0B\\u79FB\\u52D5\\u4E0D\\u53EF",f),i=a.triggered?n==="v0.1"?2:3:1;if($(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB\\u8A18\\u61B6\\u9055\\u3044\\u30B3\\u30F3\\u30DC\\uFF08${i}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF0B\\u7E1B\\uFF09`:"\\u624B\\u7656\\u7A81\\u304D\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,i,"\\u6614\\u306E\\u30B3\\u30F3\\u30DC\\u3092\\u899A\\u3048\\u3066\\u3044\\u306A\\u3044\\u6307"),t.hp>0){let l=t.y===o.y?Math.sign(t.x-o.x):0,m=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,l,m,"push"),a.triggered&&t.hp>0&&(t.moveLock=2,e.lastEvents.push({type:"status",uid:t.uid,status:"moveLock"}))}a.triggered&&Oe(e,o,a.counterUnit)}break;case"yukkuri_fast":if(t&&t.side!==o.side){let n=Z(e),s=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09\\uFF0B\\u81EA1\\u56DE\\u5FA9":"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09",f),a=s.triggered?3:2;if($(e,o,s.triggered?"\\u9023\\u7E4B\\u30FB\\u65E9\\u53E3\\u89E3\\u8AAC\\uFF083\\u30C0\\u30E1\\uFF09":"\\u65E9\\u53E3\\u5F3E\\u5E55\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:s.triggered,comboCount:s.comboCount||void 0}),c(t,a,"\\u3086\\u3063\\u304F\\u308A\\u3057\\u3066\\u3044\\u3063\\u3066\\u306D\\uFF08\\u65E9\\u53E3\\uFF09"),s.triggered&&n==="v0.1"&&o.hp>0){let i=o.hp;o.hp=Math.min(o.maxhp,o.hp+1),o.hp>i&&e.lastEvents.push({type:"heal",uid:o.uid,cardId:o.cardId,amount:o.hp-i,x:o.x,y:o.y})}s.triggered&&Oe(e,o,s.counterUnit)}break;case"crow_pigeon_turf":t&&t.side!==o.side&&($(e,o,"\\u7E04\\u5F35\\u308A\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044"));break;case"bgm_only_listener":if(t&&t.side!==o.side){let n=Z(e),s=F(o.side),a=e.comboState[s],i=!!(a&&a.targetUids.some(m=>V(e,o.side).some(k=>k.uid===m))),l=n==="v0.1"?1:i?2:1;$(e,o,i?`BGM\\u30AB\\u30C3\\u30C8\\uFF08${l}\\u30C0\\u30E1\\uFF0B\\u81EA\\u8ECD\\u30DE\\u30FC\\u30AF\\u89E3\\u9664\\uFF09`:"BGM\\u9451\\u8CDE\\uFF081\\u30C0\\u30E1\\uFF09","seal",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,l,"\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA"),i&&(e.comboState[s]=null,e.comboChain[s]=0,e.stats.comboResetCount++,e.log.push("\\u300C\\u683C\\u30B2\\u30FC\\u306EBGM\\u3060\\u3051\\u8074\\u304F\\u4EBA\\u300D\\u304C\\u81EA\\u8ECD\\u306E\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u89E3\\u9664\\uFF01")),e.lastEvents.push({type:"combo_reset",uid:o.uid,side:o.side,clearedSide:s,hadHistory:i})}break;case"dead_button_stick":if(t&&t.side!==o.side){let n=Z(e),s=W(t.cardId),i=s?n==="v0.1"||n==="v0.3"?4:3:2;$(e,o,s?`\\u9023\\u7E4B\\u6301\\u3061\\u7279\\u52B9\\uFF08${i}\\u30C0\\u30E1\\uFF09`:"\\u4E0D\\u767A\\u30DC\\u30BF\\u30F3\\u6253\\u3061\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,i,"\\u30A2\\u30B1\\u30B3\\u30F3\\u306E\\u30DC\\u30BF\\u30F3\\u304C1\\u500B\\u6B7B\\u3093\\u3067\\u308B")}break;case"crouching_mp":t&&t.side!==o.side&&($(e,o,"\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u6607\\u7ADC\\u62F3\\u3092\\u51FA\\u305D\\u3046\\u3068\\u3057\\u3066\\u3057\\u3083\\u304C\\u307F\\u4E2DP"));break;case"corner_freeze":if(t&&t.side!==o.side){let n=M(o,t)===1,s=n?2:1;$(e,o,n?"\\u753B\\u9762\\u7AEF\\u56FA\\u3081\\uFF08\\u96A3\\u63A52\\u30C0\\u30E1\\uFF09":"\\u753B\\u9762\\u7AEF\\u5F15\\u304D\\u5BC4\\u305B\\uFF08\\u5F15\\u5BC4\\uFF0B1\\u30C0\\u30E1\\uFF09",n?"attack":"pull",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,s,"\\u753B\\u9762\\u7AEF\\u3067\\u56FA\\u307E\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593"),t.hp>0&&!n&&de(e,t,0,t.y<o.y?1:-1,"pull")}break;case"misunderstood_okizeme":r.x!==void 0&&r.y!==void 0&&t&&t.side!==o.side&&($(e,o,"\\u8AA4\\u89E3\\u8D77\\u304D\\u653B\\u3081\\u7A81\\u9032\\uFF08\\u79FB\\u52D5\\uFF0B1\\u30C0\\u30E1\\uFF09","rush",{targetUid:t.uid,toX:t.x,toY:t.y}),je(e,o,r.x,r.y),o.hp>0&&c(t,1,"\\u8D77\\u304D\\u653B\\u3081\\u306E\\u6982\\u5FF5\\u3092\\u8AA4\\u89E3\\u3057\\u3066\\u3044\\u308B\\u5BA2"));break;case"one_frame_chance":if(t&&t.side!==o.side){let n=Z(e),a=Fe(e,o,t,n==="v0.1"?"+1\\u30C0\\u30E1\\uFF08\\u8A083\\uFF09":"+2\\u30C0\\u30E1\\uFF08\\u8A084\\uFF09",f),i=a.triggered?n==="v0.1"?3:4:2;$(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB1\\u30D5\\u30EC\\u78BA\\u5B9A\\u53CD\\u6483\\uFF08${i}\\u30C0\\u30E1\\uFF09`:"1\\u30D5\\u30EC\\u306E\\u4E00\\u6483\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,i,"1\\u30D5\\u30EC\\u30FC\\u30E0\\u3060\\u3051\\u898B\\u3048\\u305F\\u52DD\\u6A5F"),a.triggered&&Oe(e,o,a.counterUnit)}break;case"jab_spam_man":t&&t.side!==o.side&&($(e,o,"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u5F31\\u30D1\\u30F3\\u30C1\\u9023\\u6253\\u3067\\u52DD\\u3064\\u7537"));break;case"unblockable_claim":if(t&&t.side!==o.side){let s=Z(e)==="v0.1"?1:2,a=Fe(e,o,t,"\\u8FFD\\u52A01\\u30DE\\u30B9\\u62BC\\u51FA\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09",f);if($(e,o,a.triggered?`\\u9023\\u7E4B\\u30FB\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\uFF08\\u81EA\\u79F0\\uFF09\\uFF08${s}\\u30C0\\u30E1\\uFF0B2\\u30DE\\u30B9\\u62BC\\u51FA\\uFF09`:`\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\uFF08\\u81EA\\u79F0\\uFF09\\uFF08${s}\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09`,"push",{targetUid:t.uid,toX:t.x,toY:t.y,combo:a.triggered,comboCount:a.comboCount||void 0}),c(t,s,"\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD\\u9023\\u643A\\uFF08\\u81EA\\u79F0\\uFF09"),t.hp>0){let i=t.y===o.y?Math.sign(t.x-o.x):0,l=t.y===o.y?0:Math.sign(t.y-o.y),m=de(e,t,i,l,"push");a.triggered&&m&&t.hp>0&&de(e,t,i,l,"push")}a.triggered&&Oe(e,o,a.counterUnit)}break;case"bad_footsies":t&&t.side!==o.side&&($(e,o,"\\u30D0\\u30B0\\u5DEE\\u3057\\u5408\\u3044\\uFF08\\u659C\\u3081\\u524D2\\u30DE\\u30B92\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,2,"\\u5DEE\\u3057\\u5408\\u3044\\u306E\\u8DDD\\u96E2\\u611F\\u304C\\u30D0\\u30B0\\u3063\\u3066\\u308B\\u4EBA"));break;case"failed_throw_tech":if(t&&t.side!==o.side){let n=Z(e),s=t.moveLock>0||n==="v0.3"&&xt(e,o.side,t.uid),a=s?3:2;$(e,o,s?"\\u62D8\\u675F\\u7279\\u52B9\\uFF083\\u30C0\\u30E1\\uFF09":"\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B\\uFF082\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,a,"\\u6295\\u3052\\u629C\\u3051\\u306B\\u5931\\u6557\\u3057\\u305F\\u53F3\\u624B")}break;case"cabinet_ashtray":t&&t.side!==o.side&&($(e,o,"\\u7070\\u76BF\\u8D8A\\u3057\\u727D\\u5236\\uFF081\\u30C0\\u30E1\\uFF09","attack",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u5BFE\\u6226\\u53F0\\u306E\\u7070\\u76BF"));break;case"lever_mash_time":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,d?"\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3\\u5165\\u66FF\\uFF08\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\uFF09":"\\u30EC\\u30D0\\u30FC\\u30AC\\u30C1\\u30E3\\u5165\\u66FF\\uFF08\\u5473\\u65B9\\u4F4D\\u7F6E\\u5165\\u66FF\\uFF09","swap",{targetUid:t.uid,toX:t.x,toY:t.y});let n=o.x,s=o.y,a=t.x,i=t.y;o.x=a,o.y=i,t.x=n,t.y=s,e.lastEvents.push({type:"swap",uidA:o.uid,uidB:t.uid,ax:o.x,ay:o.y,bx:t.x,by:t.y}),Ue(e,o),Ue(e,t),o.hp>0&&d&&d.hp>0&&d.side!==o.side&&M(o,d)===1&&c(d,1,"\\u30EC\\u30D0\\u30FC\\u3092\\u30AC\\u30C1\\u30E3\\u30AC\\u30C1\\u30E3\\u3059\\u308B\\u3060\\u3051\\u306E\\u6642\\u9593")}break;case"chair_scrape_sound":if(t&&t.side!==o.side&&($(e,o,"\\u6905\\u5B50\\u5F15\\u304D\\u885D\\u6483\\uFF081\\u30C0\\u30E1\\uFF0B\\u62BC\\u51FA\\uFF09","push",{targetUid:t.uid,toX:t.x,toY:t.y}),c(t,1,"\\u8CA0\\u3051\\u305F\\u3042\\u3068\\u306B\\u6905\\u5B50\\u3092\\u5F15\\u304F\\u97F3"),t.hp>0)){let n=t.y===o.y?Math.sign(t.x-o.x):0,s=t.y===o.y?0:Math.sign(t.y-o.y);de(e,t,n,s,"push")}break;case"coin_stack_spectator":if(t&&t.side===o.side&&t.uid!==o.uid){$(e,o,"100\\u5186\\u7389\\u5FDC\\u63F4\\uFF08\\u5473\\u65B92\\u56DE\\u5FA9\\uFF09","heal",{targetUid:t.uid,toX:t.x,toY:t.y});let n=t.hp;t.hp=Math.min(t.maxhp,t.hp+2);let s=t.hp-n;e.log.push(`\\u300C${ne(t)}\\u300D\\u56DE\\u5FA9 \\u6B8BHP${t.hp}`),s>0&&e.lastEvents.push({type:"heal",uid:t.uid,cardId:t.cardId,amount:s,x:t.x,y:t.y})}break}p&&o.nextAtkBonus&&(o.nextAtkBonus=0);let y=F(o.side);for(let n=g;n<e.lastEvents.length;n++){let s=e.lastEvents[n];if(s.type==="damage"&&s.amount>0){if(s.source==="\\u3086\\u8650\\u306E\\u6ABB"||s.source==="\\u7D66\\u98DF\\u306E\\u30AB\\u30EC\\u30FC\\u306E\\u306B\\u304A\\u3044\\u304C\\u3059\\u308B\\u5ECA\\u4E0B"||s.source.includes("\\u53CD\\u5C04")||s.source.includes("\\u53CD\\u6483"))continue;let a=e.units.find(i=>i.uid===s.uid);a&&a.side===y&&f.targetUids.add(a.uid)}else if(s.type==="push"&&s.kind==="push"){let a=e.units.find(i=>i.uid===s.uid);a&&a.side===y&&f.targetUids.add(a.uid)}}return f}function Ae(e,r){if(r.type==="DRAFT_PICK"){if(e.phase!=="draft")return e;let c=e.pool.indexOf(r.cardId);if(c<0)return e;let f=kt(e);f.pool.splice(c,1);let y=f.pickTurn;f.picks[y].push(r.cardId);let n=b(r.cardId);f.log.push(`${Ee(f,y)}\\u304C\\u300C${n.name}\\u300D\\u3092\\u30D4\\u30C3\\u30AF`),f.lastEvents.push({type:"draft_pick",side:y,cardId:r.cardId,isThreat:!!n.threat});let s=Y(f);if(f.picks.A.length===s.picksPerSide&&f.picks.B.length===s.picksPerSide)f.phase="place",f.placeTurn=F(f.battleFirst),f.log.push(`\\u30C9\\u30E9\\u30D5\\u30C8\\u7D42\\u4E86\\u3002\\u521D\\u671F\\u914D\\u7F6E\\u3078\\uFF08${Ee(f,f.placeTurn)}\\u304C\\u5148\\u914D\\u7F6E\\uFF09`);else{let a=F(y);f.pickTurn=f.picks[a].length<s.picksPerSide?a:y}return f}if(r.type==="COMMIT_PLACEMENT"){if(e.phase!=="place"||e.placeTurn!==r.side)return e;let c=Y(e),f=e.picks[r.side];if(f.length!==c.picksPerSide||r.slots.length!==c.boardW)return e;let y=r.slots.map((x,D)=>({cardId:x,x:D})).filter(x=>x.cardId!==null);if(y.length!==c.initialPlaced)return e;let n=new Set;for(let x of y){if(n.has(x.cardId)||!f.includes(x.cardId))return e;n.add(x.cardId)}let s=f.filter(x=>!n.has(x));if(s.length!==c.reserveCount)return e;let a=s[0]??null,i=kt(e),l=et(r.side,c),m=[];for(let{cardId:x,x:D}of y){let w=b(x);i.units.push({uid:`u_${i.nextUid++}`,cardId:x,side:r.side,x:D,y:l,hp:w.hp,maxhp:w.hp,charged:!1,sealed:0,buffSealed:0,moveLock:0,centerCount:0,isCurry:!1,nextAtkBonus:0}),m.push({cardId:x,x:D,y:l})}i.reserves||(i.reserves={A:[],B:[]}),i.reserves[r.side]=s,i.reserve[r.side]=a,i.lastEvents.push({type:"place_commit",side:r.side,placements:m,reserveCardId:a,reserveCardIds:s});let k=s.map(x=>b(x).name).join("\\u30FB");return i.log.push(`${Ee(i,r.side)}\\u306E\\u521D\\u671F\\u914D\\u7F6E\\u304C\\u5B8C\\u4E86\\uFF08\\u63A7\\u3048\\uFF1A${k||"\\u306A\\u3057"}\\uFF09`),V(i,"A").length===c.initialPlaced&&V(i,"B").length===c.initialPlaced?(i.phase="battle",i.placeTurn=null,i.turnSide=i.battleFirst,i.log.push(`\\u30D0\\u30C8\\u30EB\\u958B\\u59CB\\uFF01\\u5148\\u653B\\u306F${Ee(i,i.battleFirst)}`)):i.placeTurn=F(r.side),i}if(e.phase!=="battle"||e.winner||!e.turnSide)return e;let o=e.turnSide;if(r.type==="MOVE"){let c=Te(e,r.uid);if(!c||c.side!==o||!$e(e,c).some(y=>y.x===r.x&&y.y===r.y))return e}else if(r.type==="ACTIVE"){let c=Te(e,r.uid);if(!c||c.side!==o||!Ve(e,c).filter(n=>n.type==="ACTIVE").some(n=>{if(n.uid!==r.uid||(n.targetUid??void 0)!==(r.targetUid??void 0)||(n.secondaryTargetUid??void 0)!==(r.secondaryTargetUid??void 0))return!1;if(n.targetUid===void 0){if(r.x!==void 0&&n.x!==r.x||r.y!==void 0&&n.y!==r.y||n.x!==void 0&&r.x===void 0&&c.cardId!=="ham"&&c.cardId!=="turmeric_rice")return!1}else if(c.cardId==="neko"||c.cardId==="empty_retort"||c.cardId==="misunderstood_okizeme"){if(n.x!==r.x||n.y!==r.y)return!1}else if(r.x!==void 0&&n.x!==void 0&&n.x!==r.x||r.y!==void 0&&n.y!==void 0&&n.y!==r.y)return!1;return!0}))return e}else if(r.type==="PASS"){if(r.forced){let c=be(e,o);if(!(c.length===1&&c[0].type==="PASS"&&!!c[0].forced))return e}else if(e.passes[o]>=2)return e}let t=kt(e);t.log.push(`[R${t.round} ${Ee(t,o)}] ${r.label}`);let d=null;if(r.type==="MOVE"){let c=Te(t,r.uid);if(!c||c.side!==o)return e;je(t,c,r.x,r.y)}else if(r.type==="ACTIVE"){let c=Te(t,r.uid);if(!c||c.side!==o)return e;d=Tr(t,r)}else if(r.type==="DEPLOY"){let c=Y(t),f=he(t,o),y=f.indexOf(r.cardId),n=et(o,c);if(y<0||r.y!==n||!Ce(r.x,r.y,c)||se(t,r.x,r.y))return e;let s=r.cardId,a=b(s),i={uid:`u_${t.nextUid++}`,cardId:s,side:o,x:r.x,y:r.y,hp:a.hp,maxhp:a.hp,charged:!1,sealed:0,buffSealed:0,moveLock:0,centerCount:0,isCurry:!1,nextAtkBonus:0};t.units.push(i);let l=f.filter((m,k)=>k!==y);t.reserves||(t.reserves={A:he(t,"A"),B:he(t,"B")}),t.reserves[o]=l,t.reserve[o]=l[0]??null,t.lastEvents.push({type:"deploy",uid:i.uid,side:o,cardId:s,cardName:a.name,x:r.x,y:r.y,isThreat:!!a.threat}),Ue(t,i)}else if(r.type==="PASS"){if(!r.forced){if(t.passes[o]>=2)return e;t.passes[o]++}t.lastEvents.push({type:"pass",side:o,forced:!!r.forced})}if(t.turnCount++,Z(t)==="v0.1")if(d&&d.targetUids.size>0){let c=[...d.targetUids].filter(f=>t.units.some(y=>y.uid===f&&y.hp>0));c.length>0?(t.comboState[o]={initiatorUid:d.initiatorUid,initiatorCardId:d.initiatorCardId,targetUids:c,turnCount:t.turnCount},d.triggeredCombo||(t.comboChain[o]=1)):(t.comboState[o]=null,t.comboChain[o]=0)}else t.comboState[o]=null,t.comboChain[o]=0;else if(d){if(d.triggeredCombo)t.comboState[o]=null,t.comboChain[o]=0;else if(d.targetUids.size>0){let c=[...d.targetUids],f=d.primaryTargetUid&&d.targetUids.has(d.primaryTargetUid)?d.primaryTargetUid:c.find(n=>t.units.some(s=>s.uid===n&&s.hp>0))??c[0],y=t.units.find(n=>n.uid===f&&n.hp>0);y?y.cardId==="crow_pigeon_turf"&&!X(y)?(t.comboState[o]=null,t.comboChain[o]=0,t.stats.comboCrowBlocks++,t.log.push("\\u300C\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8\\u306E\\u7E04\\u5F35\\u308A\\u4E89\\u3044\\u300D\\u304C\\u300E\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u300F\\u3092\\u76F4\\u3061\\u306B\\u6D88\\u3057\\u305F\\uFF01"),t.lastEvents.push({type:"passive_trigger",uid:y.uid,side:y.side,cardId:y.cardId,cardName:b(y.cardId).name,effectName:"\\u9023\\u7E4B\\u30DE\\u30FC\\u30AF\\u5373\\u89E3\\u9664"})):(t.comboState[o]={initiatorUid:d.initiatorUid,initiatorCardId:d.initiatorCardId,targetUids:[y.uid],turnCount:t.turnCount},t.comboChain[o]=1):(t.comboState[o]=null,t.comboChain[o]=0)}}if(Jt(t),t.comboBlockedActive[o]=!1,qt(t))return t;let u=Y(t),p=ye(t);for(let c of V(t,o).filter(f=>f.cardId==="sasaki"))if(c.y===p){if(c.centerCount++,t.log.push(`\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC \\u4E2D\\u592E\\u5217\\u30AB\\u30A6\\u30F3\\u30C8${c.centerCount}/3`),t.lastEvents.push({type:"sasaki_count",uid:c.uid,count:c.centerCount}),c.centerCount>=3)return t.winner=c.side,t.winReason="sasaki",t.winDetail="sasaki",t.phase="end",t.log.push(`${Ee(t,c.side)} \\u306E\\u7279\\u6B8A\\u52DD\\u5229\\uFF08\\u4F50\\u3005\\u6728\\u5F37\\u3055\\u8B70\\u8AD6\\u30B9\\u30EC\\uFF09`),t.lastEvents.push({type:"win",winner:c.side,reason:"sasaki",detail:"sasaki"}),t}else c.centerCount=0;if(o!==t.battleFirst){if(wr(t),Jt(t),qt(t,"erosion"))return t;let c=t.round;t.round++,t.lastEvents.push({type:"round_start",round:t.round}),Xt(t.round,u)&&c<t.round&&t.lastEvents.push({type:"erosion_expand",round:t.round,level:bt(t.round,u)===2?2:1})}t.turnSide=F(o),t.comboBlockedActive[t.turnSide]=t.comboBlockedNext[t.turnSide],t.comboBlockedNext[t.turnSide]=!1;for(let c of V(t,t.turnSide))c.sealed>0&&c.sealed--,c.buffSealed&&c.buffSealed>0&&c.buffSealed--,c.moveLock>0&&c.moveLock--;return t.turnCount>=u.maxTurnCount&&!t.winner&&(t.winner="draw",t.winReason="draw",t.winDetail="turn_limit",t.phase="end",t.log.push("\\u4E0A\\u9650\\u30BF\\u30FC\\u30F3\\u5230\\u9054\\u306B\\u3088\\u308A\\u5F15\\u304D\\u5206\\u3051"),t.lastEvents.push({type:"win",winner:"draw",reason:"draw",detail:"turn_limit"})),t}var Mr={story1:{randomActionChance:.44,blunderChance:.46,hesitateActiveChance:.5,tacticalWeight:.2,signatureWeight:.25,noise:18},story2:{randomActionChance:.25,blunderChance:.24,hesitateActiveChance:.22,tacticalWeight:.54,signatureWeight:.74,noise:11.5},story3:{randomActionChance:.19,blunderChance:.17,hesitateActiveChance:.15,tacticalWeight:.66,signatureWeight:.82,noise:9.5},story4:{randomActionChance:.17,blunderChance:.15,hesitateActiveChance:.12,tacticalWeight:.72,signatureWeight:.86,noise:8.5}};function _t(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function we(e){return O(e)||e==="turmeric"||e==="burnt_onion"}var Rr=new Set(["misunderstood_okizeme","chair_scrape_sound","corner_freeze","lever_mash_time","bgm_only_listener","bad_footsies","cabinet_ashtray","yukkuri_fast","forgotten_combo_finger","unblockable_claim","neko","wani","celebu","kisei","uyu","fukujinzuke","free_naan","empty_retort","water_drinker","instant_coffee"]);function Ge(e){return Rr.has(e)}function Pr(e,r,o,t){if(r.hp<=0||r.sealed>0)return!1;let d={uid:"__probe__",cardId:"jab_spam_man",side:F(r.side),x:o,y:t,hp:4,maxhp:4,charged:!1,sealed:0,moveLock:0,centerCount:0};return ve(e,r,d)}function er(e){let r=_t(e,4369+e.pool.length*37),o=e.picks[e.pickTurn],t=e.picks[F(e.pickTurn)],d=t.filter(n=>b(n).threat),g=t.some(n=>W(n)),u=o.some(n=>W(n)),p=o.some(n=>O(n)),c=o.includes("turmeric_rice"),f=o.includes("turmeric"),y=e.pool.map(n=>{let s=b(n),a=s.hp;return s.threat&&(a+=20),(s.counters||[]).some(i=>d.includes(i))&&(a+=6),n==="turmeric"&&p&&(a+=4),n==="turmeric"&&c&&(a+=4),n==="turmeric_rice"&&f&&(a+=4),u&&Ge(n)&&(a+=3.5),u&&W(n)&&(a+=2.5),g&&(n==="bgm_only_listener"||n==="crow_pigeon_turf"||n==="dead_button_stick"||n==="crouching_mp")&&(a+=4.5),n==="failed_throw_tech"&&o.includes("forgotten_combo_finger")&&(a+=3),a+=r()*4,{id:n,s:a}});return y.sort((n,s)=>s.s-n.s),y[0].id}function tr(e,r,o="normal"){let t=_t(e,8738+(r==="A"?1:2)),d=[...e.picks[r]],g=V(e,F(r)),u=[null,null,null];if(o==="story1"||o==="story2"){let n=[...d];for(let a=n.length-1;a>0;a--){let i=Math.floor(t()*(a+1));[n[a],n[i]]=[n[i],n[a]]}let s=[0,1,2];for(let a=s.length-1;a>0;a--){let i=Math.floor(t()*(a+1));[s[a],s[i]]=[s[i],s[a]]}return u[s[0]]=n[0],u[s[1]]=n[1],u}let p=d.map(n=>{let s=b(n),a=s.hp*1.1+t()*3.5;return s.threat&&(a+=3.5),(n==="doctor"||n==="coin_stack_spectator")&&(a-=5),n==="sweet_lassi"&&(a-=2),n==="turmeric"&&d.some(i=>i!==n&&O(i))&&(a+=3),W(n)&&d.some(i=>i!==n&&Ge(i))&&(a+=2.5),Ge(n)&&d.some(i=>i!==n&&W(i))&&(a+=2.5),g.length>0?((s.counters||[]).some(i=>g.some(l=>l.cardId===i))&&(a+=7),(n==="soutou"||n==="rakkyo")&&!g.some(i=>i.hp>=6||i.cardId==="turmeric_rice")&&(a-=3),n==="dead_button_stick"&&!g.some(i=>W(i.cardId))&&(a-=2.5),s.threat&&g.some(i=>(b(i.cardId).counters||[]).includes(n))&&(a-=2.5)):n==="soutou"&&(a-=2),{cid:n,sc:a}});p.sort((n,s)=>s.sc-n.sc);let c=[p[0].cid,p[1].cid],f=c.some(n=>we(n))||c.some(n=>W(n))&&c.some(n=>Ge(n));if(g.length>0){let n=[0,1,2],s=new Set,a=-1;for(let i of c){let l=b(i),m=-1,k=-1e9;for(let x of n){if(s.has(x))continue;let D=g.find(E=>E.x===x),w=t()*2;x===1&&i==="sasaki"&&(w+=3),x===1&&(i==="second_day_pot"||i==="burnt_onion")&&(w+=2.5),D&&(l.counters||[]).includes(D.cardId)&&(w+=10),D&&l.threat&&(b(D.cardId).counters||[]).includes(i)&&(w-=10),f&&a>=0&&Math.abs(x-a)===1&&(w+=9),w>k&&(k=w,m=x)}a<0&&(a=m),s.add(m),u[m]=i}return u}if(f){let n=t()<.5?[0,1]:[1,2];return t()<.5?(u[n[0]]=c[0],u[n[1]]=c[1]):(u[n[1]]=c[0],u[n[0]]=c[1]),u}let y=[0,1,2];for(let n=y.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[y[n],y[s]]=[y[s],y[n]]}return u[y[0]]=c[0],u[y[1]]=c[1],u}function Qt(e,r,o){let t=V(e,r),d=V(e,F(r)),g=b(o.cardId),u=0;if(t.length<=1){let f=t[0];u+=42,f&&f.hp<=2?u+=26:f&&f.hp<=3&&(u+=14)}else{let f=t.some(a=>a.hp<=2),y=t.some(a=>a.hp<a.maxhp),n=d.some(a=>a.cardId==="sasaki"&&a.y===_e)&&(g.counters||[]).includes("sasaki");e.round<=1?u-=2.5:e.round===2?u+=3.5:e.round<=4?u+=9.5:u+=13.5,f?u+=14:y&&(u+=6),(g.counters||[]).some(a=>d.some(i=>i.cardId===a))&&(u+=5),n&&(u+=16),(o.cardId==="doctor"||o.cardId==="sweet_lassi"||o.cardId==="coin_stack_spectator")&&t.some(a=>a.maxhp-a.hp>=2)&&(u+=9),o.cardId==="sasaki"&&e.round>=2&&(u+=8);let s=F(r);e.comboState?.[s]&&(o.cardId==="bgm_only_listener"||o.cardId==="crow_pigeon_turf")&&(u+=7),W(o.cardId)&&e.comboState?.[r]?u+=12:W(o.cardId)&&t.some(a=>Ge(a.cardId))&&(u+=4)}te(e.round,o.x,o.y)>0&&(u-=t.length<=1?6:14),e.traps.some(f=>f.x===o.x&&f.y===o.y&&f.side!==r)&&(u-=40);let p=t.filter(f=>M({x:o.x,y:o.y},f)===1);if(p.length>0&&!Se(e,r,o.x,o.y)){let f=we(o.cardId),y=p.some(n=>we(n.cardId)&&!n.isCurry);(f||y)&&(u+=11),(o.cardId==="turmeric"&&p.some(n=>n.cardId==="turmeric_rice"&&!n.isCurry)||o.cardId==="turmeric_rice"&&p.some(n=>n.cardId==="turmeric"))&&(u+=8)}let c=d.find(f=>f.x===o.x);return c&&((g.counters||[]).includes(c.cardId)&&(u+=4),(o.cardId==="wani"||o.cardId==="free_naan")&&(u+=3),o.cardId==="rakkyo"&&(c.isCurry||c.hp>=6)&&(u+=6),g.threat&&(b(c.cardId).counters||[]).includes(o.cardId)&&(u-=5)),o.x===1&&(u+=1.5),u}function rr(e,r,o="normal"){let t=_t(e,13107+e.round*97),d=be(e,r),g=V(e,F(r));if(o==="normal"){let a=V(e,r),i=F(r),l=e.comboState?.[i]??null,m=Le(e,i),k=a.filter(E=>W(E.cardId)&&E.sealed===0&&(E.buffSealed??0)===0),x=g.some(E=>E.cardId==="crow_pigeon_turf"&&!X(E)),D=d[0],w=-1e9;for(let E of d){let h=t()*3;if(E.type==="MOVE"){let A=e.units.find(S=>S.uid===E.uid);if(h-=Math.abs(E.y-_e)*2,te(e.round,E.x,E.y)>0&&(h-=12),e.traps.some(S=>S.x===E.x&&S.y===E.y&&S.side!==r)&&(h-=28),A.cardId==="sasaki"&&E.y===_e&&(h+=25),A.cardId==="ham"&&g.some(S=>Math.abs(S.x-E.x)+Math.abs(S.y-E.y)>=3)&&(h+=6),l&&l.targetUids.includes(A.uid)&&m.length>0){let S=m.some(R=>ve(e,R,A)),B=m.some(R=>Pr(e,R,E.x,E.y));S&&!B?(h+=28,(A.hp<=4||b(A.cardId).threat)&&(h+=10),A.cardId==="crouching_mp"&&!X(A)&&(h-=12)):!S&&B&&(h-=18)}if(W(A.cardId)&&e.comboState?.[r]&&e.comboState[r].initiatorUid!==A.uid&&!ae(e,r)){let S=g.filter(B=>e.comboState[r].targetUids.includes(B.uid));for(let B of S){let R=M(A,B),T=M({x:E.x,y:E.y},B);T<R&&(h+=T<=2?12:7)}}let I=a.filter(S=>S.uid!==A.uid&&M({x:E.x,y:E.y},S)===1),v=Se(e,r,E.x,E.y),_=we(A.cardId)&&!A.isCurry,C=I.some(S=>we(S.cardId)&&!S.isCurry);I.length>0&&!v&&(_||C)&&(h+=8,(A.cardId==="turmeric_rice"&&!A.isCurry||I.some(S=>S.cardId==="second_day_pot"||S.cardId==="turmeric_rice"&&!S.isCurry))&&(h+=7),(A.cardId==="turmeric_rice"&&!A.isCurry&&I.some(S=>S.cardId==="turmeric")||A.cardId==="turmeric"&&I.some(S=>S.cardId==="turmeric_rice"&&!S.isCurry))&&(h+=5)),_&&Se(e,r,A.x,A.y)&&!v&&(h+=6),A.cardId==="hard_rice"&&g.some(S=>O(S.cardId)&&!S.isCurry&&M({x:E.x,y:E.y},S)===1)&&(h+=9)}else if(E.type==="ACTIVE"){let A=e.units.find(_=>_.uid===E.uid),I=E.targetUid?e.units.find(_=>_.uid===E.targetUid):void 0;if(I&&I.side!==r?(h+=14,I.hp<=2&&(h+=30),(b(I.cardId).threat||I.isCurry)&&(h+=18),I.cardId==="sasaki"&&I.y===_e&&(h+=45)):h+=8,A.cardId==="ham"&&!A.charged&&(h+=10),A.cardId==="doctor"&&(h+=6),A.cardId==="turmeric_rice"&&!A.isCurry)j(e,A)?(h+=28,Ie(e,A,A.x,A.y)&&(h+=10)):I&&I.hp>1&&(h-=7);else if(A.cardId==="spicy_thali"&&j(e,A)&&I){let _=g.filter(S=>S.y===I.y).length,C=Ie(e,A,A.x,A.y)?10:0;h+=C+Math.max(0,_-1)*20}else A.cardId==="empty_retort"&&E.x!==void 0&&E.y!==void 0?(j(e,A)&&(h+=16),e.traps.some(_=>_.x===E.x&&_.y===E.y&&_.side!==r)&&(h-=30)):O(A.cardId)&&j(e,A)?(h+=12,A.cardId==="sweet_lassi"&&(h+=I&&I.hp<I.maxhp?6:2)):A.cardId==="sweet_lassi"?h+=I&&I.hp<I.maxhp?6:2:A.cardId==="rakkyo"&&I&&(I.isCurry||I.hp>=6)?h+=16:A.cardId==="fukujinzuke"&&I?(g.some(C=>C.uid!==I.uid&&M(I,C)===1)||O(I.cardId))&&(h+=10):A.cardId==="water_drinker"&&I&&(we(I.cardId)||I.cardId==="hard_rice"||I.charged)&&(h+=8);let v=A.cardId==="lever_mash_time"&&E.secondaryTargetUid?e.units.find(_=>_.uid===E.secondaryTargetUid):I;if(A.cardId==="coin_stack_spectator"&&(h+=6),A.cardId==="lever_mash_time"&&(v&&v.side!==r?(h+=10,v.hp<=1&&(h+=24)):I&&l&&l.targetUids.includes(I.uid)&&m.some(_=>ve(e,_,I))?h+=18:h-=6),I&&I.side!==r&&oe(e,A,I)&&(h+=26,A.cardId==="onomatopoeia_gamer"||A.cardId==="one_frame_chance"||A.cardId==="forgotten_combo_finger"?h+=10:A.cardId==="yukkuri_fast"&&(h+=8),I.cardId==="crouching_mp"&&!X(I)&&(A.hp<=2&&I.hp>4?h-=24:h-=11)),v&&v.side!==r&&!oe(e,A,v)&&!ae(e,r)){let _=k.filter(S=>S.uid!==A.uid),C=!!(e.reserve[r]&&W(e.reserve[r]));if(_.length>0||C){let S=v.cardId==="crow_pigeon_turf"&&!X(v);_.some(R=>ve(e,R,v))&&!S&&v.hp>1?h+=13:!S&&v.hp>1?h+=7:S&&x&&v.hp>2&&(h-=6)}}if(A.cardId==="bgm_only_listener"&&l&&l.targetUids.some(C=>a.some(S=>S.uid===C))){let C=m.length>0&&l.targetUids.some(S=>{let B=a.find(R=>R.uid===S);return B?m.some(R=>ve(e,R,B)):!1});h+=C?40:24}I&&I.side!==r&&l&&m.some(_=>_.uid===I.uid)&&l.targetUids.some(C=>{let S=a.find(B=>B.uid===C);return S?ve(e,I,S):!1})&&(h+=14,(A.cardId==="kisei"||A.cardId==="water_drinker")&&(h+=14),(A.cardId==="maap"||A.cardId==="celebu"||A.cardId==="fukujinzuke"||A.cardId==="chair_scrape_sound"||A.cardId==="forgotten_combo_finger"||A.cardId==="unblockable_claim"||A.cardId==="wani"||A.cardId==="free_naan"||A.cardId==="corner_freeze")&&(h+=10)),A.cardId==="dead_button_stick"&&I&&W(I.cardId)||A.cardId==="failed_throw_tech"&&I&&I.moveLock>0?h+=12:A.cardId==="misunderstood_okizeme"&&E.x!==void 0&&E.y!==void 0&&e.traps.some(_=>_.x===E.x&&_.y===E.y&&_.side!==r)&&(h-=30)}else E.type==="DEPLOY"?h+=Qt(e,r,E):h-=5;h>w&&(w=h,D=E)}return D}let u=Mr[o],p=d.filter(a=>a.type!=="PASS");if(p.length===0)return d[0];let c=V(e,r),f=c.length,y=p.map(a=>{let i=0;if(a.type==="MOVE"){let l=e.units.find(k=>k.uid===a.uid);i-=Math.abs(a.y-_e)*2*u.tacticalWeight,te(e.round,a.x,a.y)>0&&(i-=12*u.tacticalWeight),l.cardId==="sasaki"&&a.y===_e&&(i+=25*u.signatureWeight),l.cardId==="ham"&&g.some(k=>Math.abs(k.x-a.x)+Math.abs(k.y-a.y)>=3)&&(i+=6*u.signatureWeight);let m=c.filter(k=>k.uid!==l.uid&&M({x:a.x,y:a.y},k)===1);m.length>0&&!Se(e,r,a.x,a.y)&&(we(l.cardId)&&!l.isCurry||m.some(k=>we(k.cardId)&&!k.isCurry))&&(i+=7*u.signatureWeight,(l.cardId==="turmeric_rice"&&!l.isCurry||m.some(k=>k.cardId==="second_day_pot"||k.cardId==="turmeric_rice"&&!k.isCurry))&&(i+=6*u.signatureWeight))}else if(a.type==="ACTIVE"){let l=e.units.find(k=>k.uid===a.uid),m=a.targetUid?e.units.find(k=>k.uid===a.targetUid):void 0;if(m&&m.side!==r?(i+=14*u.tacticalWeight,m.hp<=2&&(i+=30*u.tacticalWeight),(b(m.cardId).threat||m.isCurry)&&(i+=18*u.tacticalWeight),m.cardId==="sasaki"&&m.y===_e&&(i+=45*u.tacticalWeight)):i+=8*u.tacticalWeight,l.cardId==="ham"&&!l.charged&&(i+=10*u.signatureWeight),l.cardId==="doctor"&&(i+=6*u.tacticalWeight),l.cardId==="turmeric_rice"&&!l.isCurry&&j(e,l))i+=24*u.signatureWeight;else if(l.cardId==="spicy_thali"&&j(e,l)&&m){let k=g.filter(D=>D.y===m.y).length,x=Ie(e,l,l.x,l.y)?8:0;i+=(x+Math.max(0,k-1)*14)*u.signatureWeight}else O(l.cardId)&&j(e,l)?i+=9*u.signatureWeight:l.cardId==="sweet_lassi"&&(i+=6*u.tacticalWeight)}else if(a.type==="DEPLOY"){let l=Qt(e,r,a),m=f<=1?Math.max(u.tacticalWeight,o==="story1"?.45:.85):u.tacticalWeight;i+=l*m}return{act:a,tactical:i,noisy:i+t()*u.noise}});if(f<=1&&o!=="story1"){let a=y.filter(i=>i.act.type==="DEPLOY");if(a.length>0&&t()<.78)return a.sort((i,l)=>l.noisy-i.noisy),a[0].act}let n=t();if(n<u.blunderChance&&y.length>1){let a=[...y].sort((l,m)=>l.tactical-m.tactical),i=Math.max(1,Math.ceil(a.length*.5));return a[Math.floor(t()*i)].act}if(n<u.blunderChance+u.randomActionChance)return p[Math.floor(t()*p.length)];let s=y.filter(a=>a.act.type==="MOVE");return s.length>0&&t()<u.hesitateActiveChance?(s.sort((a,i)=>i.noisy-a.noisy),s[0].act):(y.sort((a,i)=>i.noisy-a.noisy),y[0].act)}var rt={unitCountDiff:3.6,hpDiff:2.5,killDiff:2.8,reserveValue:2.4,soloRisk:3.8,erosionExposure:1.5,rangeThreat:1.35,centerControl:.45,chougouReady:.95,comboMarkValue:1.25,sasakiProgress:2.6,curryChargeBuff:1.25,statusControl:.9,threatAlive:.85,lowHpVulnerability:.95,counterMatchup:.65},ot=1e4,$r=-1e4,Ur=-18,Dr=new Set(["misunderstood_okizeme","chair_scrape_sound","corner_freeze","lever_mash_time","bgm_only_listener","bad_footsies","cabinet_ashtray","yukkuri_fast","forgotten_combo_finger","unblockable_claim","neko","wani","celebu","kisei","uyu","fukujinzuke","free_naan","empty_retort","water_drinker","instant_coffee"]);function ce(e){return O(e)||e==="turmeric"||e==="burnt_onion"}function fe(e){return Dr.has(e)}function De(e,r,o,t){if(e.hp<=0||r.hp<=0||e.sealed>0||e.side===r.side)return 0;let d=Math.abs(r.x-e.x),g=(r.y-e.y)*q(e.side),u=Math.abs(r.y-e.y),p=d+u,c=e.nextAtkBonus??0;if(e.isCurry)return p<=2?(p===1?3:2)+c:0;switch(e.cardId){case"maap":return d===0&&g===1?2+c:0;case"soutou":return d===0&&g===1?(r.hp>=6?4:2)+c:0;case"kekkai":case"celebu":case"taakaku":return d===0&&g===1?1+c:0;case"dangan":return d===0&&g===1?3+c:0;case"sasaki":case"sokudo":case"turmeric_rice":return p===1?1+c:0;case"karaage":case"turmeric":case"hard_rice":case"jab_spam_man":return p===1?2+c:0;case"neko":case"misunderstood_okizeme":return e.moveLock===0&&p<=2?1+c:0;case"empty_retort":return e.moveLock===0&&p<=2?(o?3:1)+c:0;case"ishi":case"cabinet_ashtray":return d===0&&g>=1&&g<=2?1+c:0;case"second_day_pot":case"wrong_ratio":case"burnt_onion":return d===0&&g>=1&&g<=2?2+c:0;case"wani":case"free_naan":return p===1?2+c:d===0?1+c:0;case"corner_freeze":return p===1?2+c:d===0&&u<=2?1+c:0;case"uyu":case"bad_footsies":return d===2&&g===2?2+c:0;case"ham":return e.charged&&p>=3&&p<=4?3+c:0;case"nafuda":return 1+c;case"kisei":case"spicy_thali":case"water_drinker":case"crow_pigeon_turf":case"crouching_mp":return p<=2?2+c:0;case"fukujinzuke":return p<=2?(O(r.cardId)?2:1)+c:0;case"rakkyo":return p<=2?(r.isCurry||r.hp>=6?4:2)+c:0;case"instant_coffee":case"big_naan":return p<=2?(o?2:1)+c:0;case"garam_masala":return p<=2?(o?3:2)+c:0;case"spice_100":return p<=2?(e.hp<=2?3:2)+c:0;case"onomatopoeia_gamer":case"one_frame_chance":return p<=2?(t?4:2)+c:0;case"forgotten_combo_finger":return p<=2?(t?3:1)+c:0;case"yukkuri_fast":return p<=2?(t?3:2)+c:0;case"unblockable_claim":return p<=2?2+c:0;case"bgm_only_listener":case"chair_scrape_sound":return p<=2?1+c:0;case"dead_button_stick":return p<=2?(W(r.cardId)?3:2)+c:0;case"failed_throw_tech":return p<=2?(r.moveLock>0?3:2)+c:0;default:return 0}}function Br(e,r,o){if(!e)return 0;let t=b(e),d=.65+t.hp*.1;t.threat&&(d+=.35),(W(e)||O(e))&&(d+=.12);let g=o.erosionSchedule[1]?.startRound??He(o)+2;return r>=g&&(d*=.85),d}function or(e,r,o){let t=0;for(let d=0;d<e.length;d++)t+=Br(e[d],r,o);return t}function nr(e,r){let o=F(r),t=Y(e),d=ye(e),g=(t.boardW-1)/2,u=Math.max(1,d),p=Math.max(1,g),c=e.units,f=c.length,y=0,n=0,s=0,a=0,i=99,l=99,m=0,k=0,x=0,D=0,w=0,E=0,h=0,A=0,I=0,v=0,_=0,C=0,S=0,B=0,R=0,T=0,U=0,L=0,H=0,G=0,K=e.round,Ye=K>=He(t)-2&&K<Yt(t),ct=e.comboState?.[r]??null,fr=e.comboState?.[o]??null,mr=ae(e,r),pr=ae(e,o);for(let ue=0;ue<f;ue++){let P=c[ue];if(P.hp<=0)continue;let ee=P.side===r,xe=b(P.cardId);ee?(y++,s+=P.hp,P.hp<i&&(i=P.hp)):(n++,a+=P.hp,P.hp<l&&(l=P.hp));let ge=te(K,P.x,P.y,t),ie=0;if(ge>0&&(ie+=P.hp<=ge?1.8:ge*.65),Ye){let N=te(K+2,P.x,P.y,t);N>ge&&(ie+=(N-ge)*(P.hp<=N?.55:.25))}ee?m+=ie:k+=ie;let re=(1-Math.abs(P.y-d)/u)*.5+(1-Math.abs(P.x-g)/p)*.12;if(ee?x+=re:D+=re,xe.threat&&(ee?S++:B++),P.hp<=2){let N=P.hp===1?1:.45;ee?R+=N:T+=N}let Re=0;P.sealed>0&&(Re+=.7),(P.buffSealed??0)>0&&(Re+=.45),P.moveLock>0&&(Re+=.5),ee?_+=Re:C+=Re;let ke=0;if(P.isCurry&&(ke+=1.3),P.cardId==="ham"&&P.charged&&(ke+=.85),P.nextAtkBonus&&(ke+=.45*P.nextAtkBonus),ee?I+=ke:v+=ke,P.cardId==="sasaki"&&!X(P)){let N=0;P.centerCount>=2?N+=3.2:P.centerCount===1&&(N+=1.05),P.y===d&&(N+=.75),ee?h+=N:A+=N}let ut=!1,Vt=!1,Ht=!1;for(let N=0;N<f;N++){if(ue===N)continue;let z=c[N];z.hp<=0||M(P,z)!==1||(z.side===P.side?(ut=!0,z.cardId==="turmeric"&&!X(z)&&(Vt=!0)):z.cardId==="hard_rice"&&!X(z)&&(Ht=!0))}let Lt=ut&&!Ht&&P.sealed===0&&(P.buffSealed??0)===0;if(Lt&&O(P.cardId)&&!P.isCurry){let N=.65;P.cardId==="turmeric_rice"?N+=.65:(P.cardId==="spicy_thali"||P.cardId==="second_day_pot")&&(N+=.3),Vt&&(N+=.4),ee?w+=N:E+=N}else ut&&!X(P)&&(P.cardId==="turmeric"||P.cardId==="burnt_onion")&&(ee?w+=.25:E+=.25);let lt=ee?ct:fr,xr=!(ee?mr:pr)&&lt!==null&&lt.initiatorUid!==P.uid&&W(P.cardId)&&P.sealed===0&&(P.buffSealed??0)===0,Xe=0;for(let N=0;N<f;N++){let z=c[N];if(z.hp<=0||z.side===P.side)continue;let ft=xr&&lt.targetUids.includes(z.uid),mt=De(P,z,Lt,ft);if(mt>0){let me=mt>=z.hp?1.15:.3*mt;z.cardId==="sasaki"&&z.y===d&&(me+=.35),ft&&z.cardId==="crouching_mp"&&!X(z)&&(me-=P.hp<=2?.9:.35),me>Xe&&(Xe=me)}if(P.sealed===0){let me=0;xe.counters&&xe.counters.includes(z.cardId)&&(me+=.35),(P.cardId==="rakkyo"||P.cardId==="soutou")&&(z.isCurry||z.hp>=6)&&(me+=.4),P.cardId==="dead_button_stick"&&W(z.cardId)&&(me+=.35),P.cardId==="failed_throw_tech"&&z.moveLock>0&&(me+=.45),P.cardId==="hard_rice"&&!X(P)&&O(z.cardId)&&!z.isCurry&&M(P,z)===1&&(me+=.65),ee?U+=me:L+=me}}ee?H+=Xe:G+=Xe}for(let ue=0;ue<e.traps.length;ue++)e.traps[ue].side===r?I+=.35:v+=.35;let $t=(ue,P)=>{let ee=e.comboState?.[ue];if(!ee||ae(e,ue))return 0;let xe=null;for(let ie=0;ie<f;ie++){let re=c[ie];if(re.hp>0&&re.side===P&&ee.targetUids.includes(re.uid)){xe=re;break}}if(!xe)return 0;let ge=0;for(let ie=0;ie<f;ie++){let re=c[ie];if(re.hp>0&&re.side===ue&&re.uid!==ee.initiatorUid&&W(re.cardId)&&re.sealed===0&&(re.buffSealed??0)===0){let ke=M(re,xe)<=2?1.35:.65;xe.cardId==="crouching_mp"&&!X(xe)&&(ke-=re.hp<=2?.8:.3),ke>ge&&(ge=ke)}}return ge===0&&he(e,ue).some(ie=>W(ie))&&(ge=.35),ge},hr=$t(r,o),gr=$t(o,r),Ut=he(e,r),Dt=he(e,o),yr=Ut.length>0,br=Dt.length>0,Bt=0,Wt=0;return y===1&&yr&&(Bt=i<=2?2.2:i<=3?1.1:.35),n===1&&br&&(Wt=l<=2?2.2:l<=3?1.1:.35),{unitCountDiff:y-n,hpDiff:(s-a)*.25,killDiff:(e.kills[r]-e.kills[o])/e.killsToWin*3,reserveValue:or(Ut,K,t)-or(Dt,K,t),soloRisk:Wt-Bt,erosionExposure:k-m,rangeThreat:H-G,centerControl:x-D,chougouReady:w-E,comboMarkValue:hr-gr,sasakiProgress:h-A,curryChargeBuff:I-v,statusControl:C-_,threatAlive:S-B,lowHpVulnerability:T-R,counterMatchup:U-L}}function St(e,r,o=rt){if(e.winner!==null)return e.winner===r?ot-e.turnCount:e.winner==="draw"?Ur:$r+e.turnCount;let t=nr(e,r);return Wr(t,o)}function Wr(e,r){return e.unitCountDiff*r.unitCountDiff+e.hpDiff*r.hpDiff+e.killDiff*r.killDiff+e.reserveValue*r.reserveValue+e.soloRisk*r.soloRisk+e.erosionExposure*r.erosionExposure+e.rangeThreat*r.rangeThreat+e.centerControl*r.centerControl+e.chougouReady*r.chougouReady+e.comboMarkValue*r.comboMarkValue+e.sasakiProgress*r.sasakiProgress+e.curryChargeBuff*r.curryChargeBuff+e.statusControl*r.statusControl+e.threatAlive*r.threatAlive+e.lowHpVulnerability*r.lowHpVulnerability+e.counterMatchup*r.counterMatchup}var ir=[];function nt(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function Vr(e){switch(e.type){case"ACTIVE":return`0:${e.uid}:${e.targetUid??""}:${e.secondaryTargetUid??""}:${e.x??-1}:${e.y??-1}`;case"DEPLOY":return`1:${e.cardId}:${e.x}:${e.y}`;case"MOVE":return`2:${e.uid}:${e.x}:${e.y}`;case"PASS":return"3:PASS"}}function Ne(e,r,o,t=5){let d=[...e].sort((y,n)=>n.score-y.score),g=Math.min(t,d.length);if(g<=1||r<=0)return d[0].item;let u=d[0].score,p=new Array(g),c=0;for(let y=0;y<g;y++){let n=Math.exp(Math.max(-20,(d[y].score-u)/r));p[y]=n,c+=n}let f=o()*c;for(let y=0;y<g;y++)if(f-=p[y],f<=0)return d[y].item;return d[g-1].item}function Hr(e){let r=b(e),o=r.hp*2.1;return r.threat&&(o+=7.5),r.move==="orth"?o+=1.6:r.move==="jump"||r.move==="warp"?o+=1.4:r.move==="diag"?o+=1.1:r.move==="side"?o+=.9:r.move==="none"&&(o-=.8),(e==="sasaki"||e==="turmeric_rice"||e==="spicy_thali")&&(o+=2),(e==="onomatopoeia_gamer"||e==="forgotten_combo_finger")&&(o+=1.6),(e==="unblockable_claim"||e==="crouching_mp"||e==="spice_100")&&(o+=1.8),(e==="big_naan"||e==="wrong_ratio"||e==="karaage"||e==="maap")&&(o+=1.4),(e==="failed_throw_tech"||e==="dead_button_stick")&&(o+=1.2),(e==="kisei"||e==="wani"||e==="fukujinzuke"||e==="rakkyo")&&(o+=1.1),(e==="doctor"||e==="coin_stack_spectator")&&(o-=1.2),o}function it(e,r={strength:"strong"}){let o=e.pickTurn,t=e.picks[o],d=e.picks[F(o)],g=r.strength==="weak",u=r.explorationNoise??(g?2.6:0),p=r.temperature??(g?1.7:0),c=nt(e,37121+e.pool.length*53+(r.rngSalt??0)),f=d.filter(h=>b(h).threat),y=d.some(h=>W(h)),n=d.some(h=>O(h)),s=d.some(h=>b(h).hp>=6||h==="turmeric_rice"),a=t.some(h=>O(h)),i=t.includes("turmeric"),l=t.includes("turmeric_rice"),m=t.some(h=>W(h)),k=t.some(h=>fe(h)),x=t.some(h=>h==="forgotten_combo_finger"||h==="instant_coffee"||h==="ori"),D=t.some(h=>h==="doctor"||h==="sweet_lassi"||h==="coin_stack_spectator"),w=t.some(h=>b(h).move==="none"),E=e.pool.map(h=>{let A=b(h),I=Hr(h);h==="turmeric"&&a&&(I+=4.5),h==="turmeric"&&l&&(I+=4.2),h==="turmeric_rice"&&i&&(I+=4.5),O(h)&&(a||i)&&(I+=2.2),h==="burnt_onion"&&a&&(I+=2),m&&fe(h)&&(I+=3.2),m&&W(h)&&(I+=2.4),W(h)&&k&&(I+=2.6),h==="failed_throw_tech"&&x&&(I+=3),(h==="forgotten_combo_finger"||h==="instant_coffee"||h==="ori")&&t.includes("failed_throw_tech")&&(I+=2.4),(h==="doctor"||h==="coin_stack_spectator")&&D&&(I-=4.5),A.move==="none"&&w&&(I-=3.2);let v=A.counters??[];for(let _ of d)v.includes(_)&&(I+=b(_).threat?5.2:2.8);y&&((h==="bgm_only_listener"||h==="crow_pigeon_turf"||h==="dead_button_stick"||h==="crouching_mp")&&(I+=4.2),h==="kisei"&&(I+=2)),n&&((h==="hard_rice"||h==="fukujinzuke"||h==="water_drinker")&&(I+=3.8),h==="rakkyo"&&d.includes("turmeric_rice")&&(I+=3.6)),s&&(h==="soutou"||h==="rakkyo")&&(I+=3.4),f.includes("sasaki")&&(h==="kisei"||h==="wani"||h==="taakaku")&&(I+=3.2),d.includes("turmeric_rice")&&h==="turmeric"&&(I+=3),d.includes("turmeric")&&h==="turmeric_rice"&&(I+=3.2),y&&W(h)&&A.threat&&(I+=2);for(let _ of d)(b(_).counters??[]).includes(h)&&(I-=A.threat?2.5:1.5);return u>0&&(I+=(c()-.5)*2*u),{item:h,score:I}});return p>0?Ne(E,p,c,4):(E.sort((h,A)=>A.score-h.score||(h.item<A.item?-1:h.item>A.item?1:0)),E[0].item)}function Lr(e,r){let o=[],t=[],d=g=>{if(t.length===r){o.push([...t]);return}for(let u=g;u<=e.length-(r-t.length);u++)t.push(e[u]),d(u+1),t.pop()};return d(0),o}function Fr(e,r,o){let t=Y(e),d=e.picks[r],g=V(e,F(r)),u=o.strength==="weak",p=o.explorationNoise??(u?2.4:0),c=o.temperature??(u?1.5:0),f=nt(e,37378+(r==="A"?11:23)+(o.rngSalt??0)),y=t.boardW,n=(y-1)/2,s=Math.max(1,n),a=Lr(d,t.initialPlaced),i=g.some(k=>k.cardId==="spicy_thali"),l=(k,x)=>{let D=b(k),w=(1-Math.abs(x-n)/s)*1.6,E=Math.abs(x-n);if(k==="sasaki"&&E<=1&&(w+=3.5-E*.8),(k==="second_day_pot"||k==="burnt_onion"||k==="taakaku")&&E<=1&&(w+=2.6-E*.5),k==="ham"&&x>0&&x<y-1&&(w+=1.4),k==="uyu"||k==="bad_footsies"){let h=(x>=2?1:0)+(x<=y-3?1:0);w+=h===2?2.8:h===1?.8:-2.5}D.move==="none"&&E<=1&&(w+=1.2);for(let h of g){let A=Math.abs(h.x-x);A===0?((D.counters??[]).includes(h.cardId)&&(w+=5.5),(k==="wani"||k==="free_naan"||k==="corner_freeze")&&(w+=2.4),D.threat&&(b(h.cardId).counters??[]).includes(k)&&(w-=6.5),k==="ham"&&(h.cardId==="wani"||h.cardId==="sokudo")&&(w-=3.5)):A===2?((k==="uyu"||k==="bad_footsies")&&(w+=2.5),k==="ham"&&(w+=1.6)):A===1&&(D.counters??[]).includes(h.cardId)&&(w+=1.8)}return w},m=[];for(let k of a){let x=new Set(k),D=d.filter(T=>!x.has(T)),w=0,E=!1,h=!1,A=!1,I=!1,v=!1;for(let T of k){let U=b(T);w+=U.hp*1.1,U.threat&&(w+=3.2),ce(T)&&(E=!0),T==="turmeric"&&(h=!0),O(T)&&(A=!0),W(T)&&(I=!0),fe(T)&&(v=!0),g.length>0&&(U.counters??[]).some(L=>g.some(H=>H.cardId===L))&&(w+=4.2)}h&&A&&(w+=4),I&&v&&(w+=3.2);for(let T of D){let U=b(T);(T==="doctor"||T==="coin_stack_spectator")&&(w+=4.2),T==="sweet_lassi"&&(w+=1.6),(T==="soutou"||T==="rakkyo")&&g.length>0&&!g.some(L=>L.hp>=6||L.cardId==="turmeric_rice")&&(w+=2.6),T==="dead_button_stick"&&g.length>0&&!g.some(L=>W(L.cardId))&&(w+=2.2),g.length>0&&(U.counters??[]).some(L=>g.some(H=>H.cardId===L))&&(w-=2.4)}let _=[...k].sort((T,U)=>{let L=H=>{let G=b(H),K=G.hp;return g.length>0&&(G.counters??[]).some(Ye=>g.some(ct=>ct.cardId===Ye))&&(K+=12),H==="sasaki"&&(K+=10),(H==="turmeric"||H==="turmeric_rice")&&(K+=8),ce(H)&&(K+=5),G.threat&&(K+=4),K};return L(U)-L(T)||(T<U?-1:T>U?1:0)}),C=new Array(y).fill(null),S=[],B=w;for(let T of _){let U=-1,L=-1e9;for(let H=0;H<y;H++){if(C[H]!==null)continue;let G=l(T,H);for(let K of S)Math.abs(H-K.col)===1?ce(T)||ce(K.cid)?G+=4.8:W(T)&&fe(K.cid)||W(K.cid)&&fe(T)?G+=2:i&&!E&&(G-=2):Math.abs(H-K.col)<=2&&(G+=.4);G>L&&(L=G,U=H)}C[U]=T,S.push({cid:T,col:U}),B+=L}p>0&&(B+=(f()-.5)*2*p);let R=C.map(T=>T??"_").join("|");m.push({item:C,score:B,key:R})}return c>0?Ne(m,c,f,4):(m.sort((k,x)=>x.score-k.score||(k.key<x.key?-1:k.key>x.key?1:0)),m[0].item)}function st(e,r,o={strength:"strong"}){let t=Y(e),d=e.picks[r];if(t.boardW!==3||t.initialPlaced!==2||d.length!==3)return Fr(e,r,o);let g=V(e,F(r)),u=o.strength==="weak",p=o.explorationNoise??(u?2.4:0),c=o.temperature??(u?1.5:0),f=nt(e,37378+(r==="A"?11:23)+(o.rngSalt??0)),y=[],n=[[0,1],[1,0],[1,2],[2,1],[0,2],[2,0]];for(let s=0;s<3;s++){let a=d[s],i=d.filter((h,A)=>A!==s),l=i[0],m=i[1],k=b(l),x=b(m),D=b(a),w=(k.hp+x.hp)*1.1;k.threat&&(w+=3.2),x.threat&&(w+=3.2),(a==="doctor"||a==="coin_stack_spectator")&&(w+=4.2),a==="sweet_lassi"&&(w+=1.6),(a==="soutou"||a==="rakkyo")&&g.length>0&&!g.some(h=>h.hp>=6||h.cardId==="turmeric_rice")&&(w+=2.6),a==="dead_button_stick"&&g.length>0&&!g.some(h=>W(h.cardId))&&(w+=2.2);let E=ce(l)||ce(m);(l==="turmeric"&&O(m)||m==="turmeric"&&O(l))&&(w+=4),(W(l)&&fe(m)||W(m)&&fe(l))&&(w+=3.4),g.length>0&&((k.counters??[]).some(h=>g.some(A=>A.cardId===h))||(x.counters??[]).some(h=>g.some(A=>A.cardId===h)))&&(w+=4.5),g.length>0&&(D.counters??[]).some(h=>g.some(A=>A.cardId===h))&&(w-=2.5);for(let[h,A]of n){let I=[null,null,null];I[h]=l,I[A]=m;let v=w,_=Math.abs(h-A)===1;_&&E&&(v+=5.5),_&&(W(l)&&fe(m)||W(m)&&fe(l))&&(v+=2.4);let C=(B,R)=>{let T=b(B),U=0;R===1?(B==="sasaki"&&(U+=3.5),(B==="second_day_pot"||B==="burnt_onion"||B==="taakaku")&&(U+=2.8),B==="ham"&&(U+=1.4),(B==="uyu"||B==="bad_footsies")&&(U-=2.5)):(B==="uyu"||B==="bad_footsies")&&(U+=2.8),T.move==="none"&&R===1&&(U+=1.2);for(let L of g)L.x===R?((T.counters??[]).includes(L.cardId)&&(U+=5.5),(B==="wani"||B==="free_naan"||B==="corner_freeze")&&(U+=2.4),T.threat&&(b(L.cardId).counters??[]).includes(B)&&(U-=6.5),B==="ham"&&(L.cardId==="wani"||L.cardId==="sokudo")&&(U-=3.5),L.cardId==="spicy_thali"&&_&&(U-=1.2)):Math.abs(L.x-R)===2&&((B==="uyu"||B==="bad_footsies")&&(U+=2.5),B==="ham"&&(U+=1.8));return U};v+=C(l,h)+C(m,A),_&&!E&&g.some(B=>B.cardId==="spicy_thali")&&(v-=2.2),p>0&&(v+=(f()-.5)*2*p);let S=`${I[0]??"_"}|${I[1]??"_"}|${I[2]??"_"}`;y.push({item:I,score:v,key:S})}}return c>0?Ne(y,c,f,4):(y.sort((s,a)=>a.score-s.score||(s.key<a.key?-1:s.key>a.key?1:0)),y[0].item)}function Be(e,r){for(let o=0;o<e.length;o++){let t=e[o];if(t.uid===r&&t.hp>0)return t}}function Or(e,r,o){let t=Y(e);if(t.boardW*t.boardH<=20)return o;let d=ye(e),g=(t.boardW-1)/2,u=e.units,p=[],c=new Map,f=new Map,y=(n,s,a,i)=>{let l=(t.boardH-Math.abs(s-d))*1.1+(t.boardW-Math.abs(n-g))*.4;!a&&te(e.round,n,s,t)>0&&(l-=8);let m=99,k=!1;for(let x=0;x<u.length;x++){let D=u[x];if(D.hp<=0||D.uid===i)continue;let w=Math.abs(D.x-n)+Math.abs(D.y-s);D.side!==r?(w<m&&(m=w),a&&w===1&&(l+=14),a&&w===2&&(l+=6),!a&&w===1&&(l+=10),!a&&w===2&&(l+=5)):w===1&&(k=!0)}return!a&&k&&(l+=2.5),m<99&&(l+=Math.max(0,6-m)*1.8),l};for(let n=0;n<o.length;n++){let s=o[n];if(s.type==="MOVE"){let a=Be(u,s.uid);if(a&&b(a.cardId).move==="warp"){let i=c.get(s.uid);i||(i=[],c.set(s.uid,i)),i.push({act:s,prio:y(s.x,s.y,!1,s.uid)});continue}}else if(s.type==="ACTIVE"&&s.targetUid===void 0&&s.x!==void 0&&s.y!==void 0){let a=Be(u,s.uid);if(a&&(a.cardId==="ori"||a.cardId==="school_corridor")){let i=f.get(s.uid);i||(i=[],f.set(s.uid,i)),i.push({act:s,prio:y(s.x,s.y,!0,s.uid)});continue}}p.push(s)}for(let n of c.values()){n.sort((a,i)=>i.prio-a.prio);let s=Math.min(10,n.length);for(let a=0;a<s;a++)p.push(n[a].act)}for(let n of f.values()){n.sort((a,i)=>i.prio-a.prio);let s=Math.min(8,n.length);for(let a=0;a<s;a++)p.push(n[a].act)}return p}function jr(e,r,o){let t=Y(e),d=ye(e),g=e.units;if(r.type==="ACTIVE"){let u=50,p=r.targetUid?Be(g,r.targetUid):void 0;if(p&&p.side!==e.turnSide){u+=25,p.hp<=2?u+=60:p.hp<=3&&(u+=25),p.cardId==="sasaki"&&p.y===d&&(u+=45),(b(p.cardId).threat||p.isCurry)&&(u+=20);let c=Be(g,r.uid);c&&oe(e,c,p)&&(u+=40)}else if(r.secondaryTargetUid){let c=Be(g,r.secondaryTargetUid);c&&(u+=c.hp<=1?65:22)}return u}if(r.type==="DEPLOY")return o<=1?110:35;if(r.type==="MOVE"){let u=15-Math.abs(r.y-d)*3,p=Be(g,r.uid);return p&&p.cardId==="sasaki"&&r.y===d&&(u+=80),te(e.round,r.x,r.y,t)>0&&(u-=12),u}return-100}function at(e,r,o={strength:"strong"}){let t=o.weights??rt,d=be(e,r);if(d.length<=1)return d[0];let g=Or(e,r,d),u=o.strength==="weak",p=o.explorationNoise??(u?1.45:0),c=o.temperature??(u?1.35:0),f=nt(e,37635+e.round*131+(r==="A"?5:17)+(o.rngSalt??0)),y=e.log.length>0?{...e,log:ir}:e,n=[],s=null,a="";for(let I=0;I<g.length;I++){let v=g[I];if(v.type==="PASS"&&g.length>1)continue;let _=Ae(y,v),C=Vr(v);_.winner===r&&!u&&p===0&&(s===null||C<a)&&(s=v,a=C);let S=St(_,r,t);n.push({act:v,next:_,v1:S,key:C})}if(s!==null)return s;if(u){let I=n.map(v=>({item:v.act,score:v.v1+(p>0?(f()-.5)*2*p:0)}));return Ne(I,c,f,4)}n.sort((I,v)=>v.v1-I.v1||(I.key<v.key?-1:I.key>v.key?1:0));let i=Math.min(o.maxMyCandidates??4,n.length),l=o.maxOppResponses??5,m=F(r),k=n[0].v1,x=-1/0,D=n[0].act,w=-1/0,E=-1/0,h=n[0].key,A=[];for(let I=0;I<i;I++){let v=n[I];if(I>=2&&k-v.v1>10.5&&v.v1>-ot+500)break;let _=v.next,C;if(_.winner!==null||_.turnSide!==m)C=v.v1;else{let S=be(_,m),B=0;for(let H=0;H<_.units.length;H++){let G=_.units[H];G.hp>0&&G.side===m&&B++}let R=[];for(let H=0;H<S.length;H++){let G=S[H];G.type==="PASS"&&S.length>1||R.push({act:G,prio:jr(_,G,B)})}R.length===0&&R.push({act:S[0],prio:-100}),R.sort((H,G)=>G.prio-H.prio);let T=_.log.length>0?{..._,log:ir}:_,U=Math.min(l,R.length),L=1/0;for(let H=0;H<U;H++){let G=Ae(T,R[H].act),K=St(G,r,t);if(K<L&&(L=K,p===0&&c===0&&L<x||L<=-ot+500))break}C=L}if(p>0||c>0){let S=p>0?(f()-.5)*2*p:0;A.push({item:v.act,score:C+S})}else(C>w+1e-9||Math.abs(C-w)<=1e-9&&(v.v1>E+1e-9||Math.abs(v.v1-E)<=1e-9&&v.key<h))&&(w=C,E=v.v1,h=v.key,D=v.act,w>x&&(x=w))}return p>0||c>0?Ne(A,Math.max(.01,c),f,4):D}var Gr={weak:{missRangeRate:.36,missBlindspotRate:.44,missConditionRate:.72,ignoreErosionRate:.5,missLethalRate:.32,threatScope:"adjacent",planHoldTurns:6,planSwitchChance:.14,draftFixationRate:.62,draftMissCounterRate:.75,actionNoise:15,reserveDelayRate:.48},strong:{missRangeRate:.1,missBlindspotRate:.14,missConditionRate:.46,ignoreErosionRate:.16,missLethalRate:.08,threatScope:"range",planHoldTurns:3,planSwitchChance:.68,draftFixationRate:.28,draftMissCounterRate:.3,actionNoise:6.2,reserveDelayRate:.12}};function It(e){let r=Gr[e.strength];return e.paramsOverride?{...r,...e.paramsOverride}:r}function At(e,r){let o=e.rngState^e.turnCount*2654435761^r|0;return()=>{let[t,d]=le(o);return o=d,t}}function ar(e){let r=2166136261;for(let o=0;o<e.length;o++)r^=e.charCodeAt(o),r=Math.imul(r,16777619);return r>>>0}function vt(e,r,o){if(o.preferredStyle)return o.preferredStyle;let t=e.initialPool.join(","),d=ar(`${t}|${r}|${o.strength}|${o.rngSalt??0}`),g=e.initialPool.some(c=>O(c)),u=e.initialPool.some(c=>W(c)),p=["melee","special","endurance"];return g&&p.push("chougou"),u&&p.push("combo"),p[d%p.length]}function Nr(e,r,o,t){let d=vt(e,r,o),g=V(e,r),u=V(e,F(r)),p=Math.floor(e.turnCount/Math.max(1,t.planHoldTurns)),f=ar(`${e.initialPool.join(",")}|${r}|${p}|${o.rngSalt??0}`)%1e3/1e3,y=g.some(m=>ce(m.cardId)&&!m.isCurry),n=g.some(m=>W(m.cardId)),s=ye(e),a=g.some(m=>m.cardId==="sasaki"||m.cardId==="ham"||m.cardId==="turmeric_rice"&&!m.isCurry),i=u.some(m=>m.cardId==="sasaki"&&m.y===s);if((d==="chougou"&&!y||d==="combo"&&!n||d==="special"&&!a)&&f<t.planSwitchChance)return y?"chougou":n?"combo":a?"special":"melee";if(o.strength==="strong"&&f<t.planSwitchChance){if(i)return"melee";if(y&&d!=="chougou"&&g.length>=2&&g.filter(k=>ce(k.cardId)).length>=2)return"chougou";if(n&&d!=="combo"&&e.comboState?.[r])return"combo"}return d}function wt(e,r){switch(r){case"melee":return e.id==="karaage"||e.id==="neko"||e.id==="maap"||e.id==="dangan"||e.id==="spice_100"||e.id==="garam_masala"||e.id==="jab_spam_man"||e.id==="misunderstood_okizeme"||e.id==="crouching_mp"||e.id==="onomatopoeia_gamer";case"special":return e.id==="sasaki"||e.id==="ham"||e.id==="turmeric_rice"||e.id==="turmeric"||e.id==="nafuda"||e.id==="one_frame_chance";case"chougou":return O(e.id)||e.id==="turmeric"||e.id==="burnt_onion";case"combo":return W(e.id)||e.id==="misunderstood_okizeme"||e.id==="chair_scrape_sound"||e.id==="lever_mash_time"||e.id==="corner_freeze";case"endurance":return e.id==="ori"||e.id==="school_corridor"||e.id==="doctor"||e.id==="sweet_lassi"||e.id==="coin_stack_spectator"||e.id==="kekkai"||e.id==="ishi"||e.id==="burnt_onion"||e.id==="cabinet_ashtray"||e.id==="big_naan"||e.id==="crow_pigeon_turf"||e.id==="bgm_only_listener"}}function Et(e,r={strength:"strong"}){let o=It(r),t=e.pickTurn,d=e.picks[t],g=e.picks[F(t)],u=vt(e,t,r),p=At(e,41217+e.pool.length*41+(r.rngSalt??0)),c=g.some(i=>W(i)),f=g.some(i=>O(i)),y=p()<o.draftFixationRate,n=p()>=o.draftMissCounterRate,s=e.pool[0],a=-1e9;for(let i of e.pool){let l=b(i),m=l.hp*1.6+p()*(r.strength==="weak"?10:4.5);l.threat&&(m+=y?18:10),wt(l,u)&&(m+=r.strength==="weak"?9.5:6),p()>=o.missConditionRate*.7&&(i==="turmeric"&&d.some(k=>O(k))&&(m+=4.5),W(i)&&d.some(k=>fe(k))&&(m+=3.5),fe(i)&&d.some(k=>W(k))&&(m+=3.5)),n&&((l.counters??[]).some(k=>g.includes(k))&&(m+=r.strength==="strong"?7.5:4),c&&(i==="bgm_only_listener"||i==="crow_pigeon_turf"||i==="dead_button_stick"||i==="crouching_mp")&&(m+=r.strength==="strong"?5:2.5),f&&(i==="hard_rice"||i==="fukujinzuke"||i==="rakkyo")&&(m+=r.strength==="strong"?4.5:2)),m>a&&(a=m,s=i)}return s}function Tt(e,r,o={strength:"strong"}){let t=Y(e),d=It(o),g=[...e.picks[r]],u=V(e,F(r)),p=vt(e,r,o),c=At(e,41474+(r==="A"?7:19)+(o.rngSalt??0)),f=g.map(m=>{let k=b(m),x=k.hp*1.2+c()*(o.strength==="weak"?6.5:2.8);return k.threat&&(x+=4.5),wt(k,p)&&(x+=3),(m==="doctor"||m==="coin_stack_spectator")&&(x-=o.strength==="strong"?5:1.5),o.strength==="strong"&&u.length>0&&(k.counters??[]).some(D=>u.some(w=>w.cardId===D))&&(x+=5.5),{cid:m,sc:x}});f.sort((m,k)=>k.sc-m.sc);let y=f.slice(0,t.initialPlaced).map(m=>m.cid),n=new Array(t.boardW).fill(null),s=Math.floor(t.boardW/2),a=(p==="chougou"||y.some(m=>ce(m)))&&c()>=d.missConditionRate,i=new Set,l=[];for(let m of y){let k=b(m),x=-1,D=-1e9;for(let w=0;w<t.boardW;w++){if(i.has(w))continue;let E=c()*(o.strength==="weak"?6:2.2);if(t.boardW>3&&(E+=Math.max(0,2-Math.abs(w-s))*.9),w===s&&(m==="sasaki"||m==="second_day_pot")&&(E+=3),c()>=d.missBlindspotRate&&(m==="uyu"||m==="bad_footsies")&&(t.boardW===3?w!==1&&(E+=3):w>=2&&w<=t.boardW-3&&(E+=3)),a&&l.some(h=>Math.abs(w-h)===1)&&(E+=6.5),u.length>0&&c()>=d.draftMissCounterRate*.6){let h=u.find(A=>A.x===w);h&&((k.counters??[]).includes(h.cardId)&&(E+=7),k.threat&&(b(h.cardId).counters??[]).includes(m)&&(E-=6.5))}E>D&&(D=E,x=w)}l.push(x),i.add(x),n[x]=m}return n}function sr(e,r,o,t,d,g){let u={...r,x:o,y:t};for(let p=0;p<d.length;p++){let c=d[p];if(!(c.sealed>0)){if(g==="adjacent"){if(M(c,u)===1)return!0}else if(De(c,u,!1,!1)>0)return!0}}return!1}function Mt(e,r,o={strength:"strong"}){let t=It(o),d=be(e,r);if(d.length<=1)return d[0];let g=d.filter(I=>I.type!=="PASS");if(g.length===0)return d[0];let u=At(e,41731+e.round*107+(r==="A"?3:13)+(o.rngSalt??0)),p=Y(e),c=ye(e),f=(p.boardW-1)/2,y=He(p)-2,n=Nr(e,r,o,t),s=V(e,r),a=F(r),i=V(e,a),l=u()>=t.missConditionRate,m=u()>=t.ignoreErosionRate,k=u()>=t.missBlindspotRate,x=u()>=t.missRangeRate,D=u()>=t.missLethalRate,w=e.comboState?.[a]??null,E=l?Le(e,a):[],h=g[0],A=-1e9;for(let I=0;I<g.length;I++){let v=g[I],_=(u()-.5)*2*t.actionNoise;if(v.type==="ACTIVE"){let C=e.units.find(T=>T.uid===v.uid),S=v.targetUid?e.units.find(T=>T.uid===v.targetUid):void 0,B=j(e,C),R=!!(S&&S.side!==r&&oe(e,C,S));if(S&&S.side!==r){let T=De(C,S,l&&B,l&&R);if(_+=13+T*2.5,T>=S.hp&&(D?_+=32:_-=10),(b(S.cardId).threat||S.isCurry)&&(_+=11),S.cardId==="sasaki"&&S.y===c&&(_+=o.strength==="strong"?36:18),R&&(l?(_+=n==="combo"?16:9,k&&S.cardId==="crouching_mp"&&!X(S)&&(_-=C.hp<=2?20:8)):_-=14),O(C.cardId)&&!C.isCurry)if(B)if(l){if(_+=n==="chougou"?13:7,C.cardId==="spicy_thali"){let U=i.filter(L=>L.y===S.y).length;_+=Math.max(0,U-1)*10}}else _-=10;else C.cardId==="turmeric_rice"&&S.hp>1&&l&&(_-=4);l&&!R&&!ae(e,r)&&s.some(U=>U.uid!==C.uid&&W(U.cardId)&&U.sealed===0)&&(_+=n==="combo"?6:2),C.cardId==="bgm_only_listener"&&w&&l&&w.targetUids.some(L=>s.some(H=>H.uid===L))&&(_+=o.strength==="strong"?26:12),n==="melee"&&M(C,S)===1&&(_+=5),n==="special"&&(C.cardId==="ham"||C.cardId==="sasaki"||C.isCurry)&&(_+=6),C.cardId==="rakkyo"&&(S.isCurry||S.hp>=6)&&(_+=12),C.cardId==="soutou"&&S.hp>=6&&(_+=12),C.cardId==="dead_button_stick"&&W(S.cardId)&&l&&(_+=9)}else{if(_+=8,C.cardId==="ham"&&!C.charged&&(_+=n==="special"?16:9),C.cardId==="turmeric_rice"&&!C.isCurry&&B&&(l?(_+=n==="chougou"||n==="special"?28:20,Ie(e,C,C.x,C.y)&&(_+=7)):_-=12),(C.cardId==="doctor"||C.cardId==="sweet_lassi"||C.cardId==="coin_stack_spectator")&&S&&S.side===r){let T=S.maxhp-S.hp;_+=T*(n==="endurance"?9:6)-(T===0?10:0)}if((C.cardId==="ori"||C.cardId==="school_corridor")&&(_+=n==="endurance"?12:5),C.cardId==="lever_mash_time")if(v.secondaryTargetUid){let T=i.find(U=>U.uid===v.secondaryTargetUid);_+=T&&T.hp<=1&&D?24:9}else _-=6}(C.cardId==="neko"||C.cardId==="empty_retort"||C.cardId==="misunderstood_okizeme")&&v.x!==void 0&&v.y!==void 0&&k&&e.traps.some(T=>T.x===v.x&&T.y===v.y&&T.side!==r)&&(_-=26)}else if(v.type==="MOVE"){let C=e.units.find(R=>R.uid===v.uid),S=Math.abs(C.y-c),B=Math.abs(v.y-c);if(_+=(S-B)*3.5,p.boardW>3&&(_+=(Math.abs(C.x-f)-Math.abs(v.x-f))*1.4,i.length>0&&n!=="melee")){let R=99,T=99;for(let U of i){let L=M(C,U),H=M({x:v.x,y:v.y},U);L<R&&(R=L),H<T&&(T=H)}R>2&&T<R&&(_+=2.6)}if(C.cardId==="sasaki"&&v.y===c&&(_+=n==="special"?28:20),m){let R=te(e.round,v.x,v.y,p),T=te(e.round,C.x,C.y,p);R>0&&(_-=14*R),T>0&&R===0&&(_+=12),e.round>=y&&o.strength==="strong"&&te(e.round+2,v.x,v.y,p)>0&&(_-=4)}if(k&&(e.traps.some(R=>R.x===v.x&&R.y===v.y&&R.side!==r)&&(_-=28),C.cardId==="ham"&&(i.some(T=>{let U=M({x:v.x,y:v.y},T);return U>=3&&U<=4})&&(_+=7),C.charged&&(_-=12))),x){let R=sr(e,C,C.x,C.y,i,t.threatScope),T=sr(e,C,v.x,v.y,i,t.threatScope);if(R&&!T&&(C.hp<=2||n==="endurance")?_+=o.strength==="strong"?14:6:!R&&T&&(C.hp<=2||n==="endurance")&&(_-=o.strength==="strong"?12:4),l&&w&&w.targetUids.includes(C.uid)&&E.length>0&&o.strength==="strong"){let U=E.some(G=>De(G,C,!1,!0)>0),L={...C,x:v.x,y:v.y},H=E.some(G=>De(G,L,!1,!0)>0);U&&!H&&(_+=16)}}if(l){let R=s.filter(U=>U.uid!==C.uid&&M({x:v.x,y:v.y},U)===1),T=Se(e,r,v.x,v.y);R.length>0&&!T&&(ce(C.cardId)&&!C.isCurry||R.some(U=>ce(U.cardId)&&!U.isCurry))&&(_+=n==="chougou"?12:6)}if(n==="melee"&&i.length>0){let R=99,T=99;for(let U of i){let L=M(C,U),H=M({x:v.x,y:v.y},U);L<R&&(R=L),H<T&&(T=H)}T<R&&(_+=6)}if(l&&W(C.cardId)&&e.comboState?.[r]&&e.comboState[r].initiatorUid!==C.uid&&!ae(e,r)){let R=i.find(T=>e.comboState[r].targetUids.includes(T.uid));R&&M({x:v.x,y:v.y},R)<M(C,R)&&(_+=n==="combo"?11:6)}}else if(v.type==="DEPLOY"){let C=b(v.cardId);if(s.length<=1){let S=s[0];u()<t.reserveDelayRate*.45&&S&&S.hp>=3?_+=8:_+=38+(S&&S.hp<=2?22:8)}else e.round<=1?_-=3:e.round<=3?_+=u()<t.reserveDelayRate?-2:5:_+=11,s.some(S=>S.hp<=2)&&(_+=11),wt(C,n)&&(_+=4);m&&te(e.round,v.x,v.y,p)>0&&(_-=12),k&&e.traps.some(S=>S.x===v.x&&S.y===v.y&&S.side!==r)&&(_-=32),l&&ce(v.cardId)&&s.some(S=>M({x:v.x,y:v.y},S)===1)&&(_+=n==="chougou"?10:5)}_>A&&(A=_,h=v)}return h}function dr(e,r){switch(r.id){case"normal":return er(e);case"efficient_strong":return it(e,{strength:"strong",weights:r.weights,...r.efficientOpts});case"efficient_weak":return it(e,{strength:"weak",weights:r.weights,...r.efficientOpts});case"human_strong":return Et(e,{strength:"strong",...r.humanOpts});case"human_weak":return Et(e,{strength:"weak",...r.humanOpts})}}function Yr(e,r){let o=Y(e),t=e.rngState^e.turnCount*2654435761^8738+(r==="A"?1:2)|0,d=()=>{let[i,l]=le(t);return t=l,i},g=[...e.picks[r]],u=V(e,F(r)),p=new Array(o.boardW).fill(null),c=g.map(i=>{let l=b(i),m=l.hp*1.1+d()*3.5;return l.threat&&(m+=3.5),(i==="doctor"||i==="coin_stack_spectator")&&(m-=5),i==="sweet_lassi"&&(m-=2),i==="turmeric"&&g.some(k=>k!==i&&O(k))&&(m+=3),u.length>0&&(l.counters||[]).some(k=>u.some(x=>x.cardId===k))&&(m+=7),{cid:i,sc:m}});c.sort((i,l)=>l.sc-i.sc);let f=c.slice(0,Math.min(o.initialPlaced,o.boardW)).map(i=>i.cid),y=f.some(i=>O(i)||i==="turmeric"||W(i)),n=(o.boardW-1)/2,s=new Set,a=-1;for(let i of f){let l=b(i),m=-1,k=-1e9;for(let x=0;x<o.boardW;x++){if(s.has(x))continue;let D=u.find(E=>E.x===x),w=d()*2-Math.abs(x-n)*.6;D&&(l.counters||[]).includes(D.cardId)&&(w+=10),D&&l.threat&&(b(D.cardId).counters||[]).includes(i)&&(w-=10),y&&a>=0&&Math.abs(x-a)===1&&(w+=6),w>k&&(k=w,m=x)}if(m<0){for(let x=0;x<o.boardW;x++)if(!s.has(x)){m=x;break}}m>=0&&(s.add(m),p[m]=i,a=m)}return p}function cr(e,r,o){switch(o.id){case"normal":{let t=Y(e);return t.boardW!==3||t.initialPlaced!==2||e.picks[r].length!==3?Yr(e,r):tr(e,r,"normal")}case"efficient_strong":return st(e,r,{strength:"strong",weights:o.weights,...o.efficientOpts});case"efficient_weak":return st(e,r,{strength:"weak",weights:o.weights,...o.efficientOpts});case"human_strong":return Tt(e,r,{strength:"strong",...o.humanOpts});case"human_weak":return Tt(e,r,{strength:"weak",...o.humanOpts})}}function ur(e,r,o){switch(o.id){case"normal":return rr(e,r,"normal");case"efficient_strong":return at(e,r,{strength:"strong",weights:o.weights,...o.efficientOpts});case"efficient_weak":return at(e,r,{strength:"weak",weights:o.weights,...o.efficientOpts});case"human_strong":return Mt(e,r,{strength:"strong",...o.humanOpts});case"human_weak":return Mt(e,r,{strength:"weak",...o.humanOpts})}}var Xr={exp01:[{expansionId:"exp01",versionId:"v0.9",label:"v0.9\\uFF08\\u73FE\\u884C\\u30FB\\u6B63\\u672C\\uFF09",shortLabel:"v0.9",isCurrent:!0,summary:"\\u7B2C1\\u5F3E\\u6B63\\u672C\\uFF0818\\u679A\\u30FB\\u5BFE\\u7B563\\u679A\\u5E95\\u4E0A\\u3052\\u53CD\\u6620\\u6E08\\uFF09",cardPatches:{}}],exp02:[{expansionId:"exp02",versionId:"v0.3.2",label:"v0.3.2\\uFF08\\u73FE\\u884C\\u30FB\\u5B89\\u5168\\u5F01\\u9069\\u7528\\uFF09",shortLabel:"v0.3.2",isCurrent:!0,summary:"\\u73FE\\u884C\\u672C\\u756A\\uFF1A\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FCHP4\\u30FB\\u6A2A\\u5217\\u4E00\\u5F8B2\\u30C0\\u30E1\\uFF0F\\u5C04\\u7A0B2\\u30EA\\u30EF\\u30FC\\u30AF\\u9069\\u7528\\u6E08",cardPatches:{}},{expansionId:"exp02",versionId:"v0.3.1",label:"v0.3.1\\uFF08\\u6700\\u7D42\\u8ABF\\u6574\\u30FB\\u5B89\\u5168\\u5F01\\u524D\\uFF09",shortLabel:"v0.3.1",isCurrent:!1,summary:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC HP5\\uFF08\\u6A2A\\u5217\\u4E00\\u5F8B2\\u30C0\\u30E1\\uFF09",cardPatches:{spicy_thali:{hp:5}}},{expansionId:"exp02",versionId:"v0.3",label:"v0.3\\uFF08\\u96A3\\u63A5\\u4F9D\\u5B58\\u89E3\\u6D88\\u30EA\\u30EF\\u30FC\\u30AF\\uFF09",shortLabel:"v0.3",isCurrent:!1,summary:"\\u6FC0\\u8F9B\\u30BF\\u30FC\\u30EA\\u30FC HP5\\u30FB\\u8ABF\\u5408\\u6A2A\\u5217\\u713C\\u304D \\u4E3B\\u5BFE\\u8C613\\u30C0\\u30E1\\uFF0F\\u4ED62\\u30C0\\u30E1",cardPatches:{spicy_thali:{hp:5,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5BFE\\u8C61\\u306E\\u3044\\u308B\\u6A2A1\\u5217\\uFF08\\u6700\\u59273\\u30DE\\u30B9\\uFF09\\u306E\\u6575\\u5168\\u54E1\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u4E3B\\u5BFE\\u8C61\\u306F3\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09"}}},{expansionId:"exp02",versionId:"v0.2",label:"v0.2\\uFF08v0.2\\u8ABF\\u6574\\u78BA\\u5B9A\\u6848\\uFF09",shortLabel:"v0.2",isCurrent:!1,summary:"\\u6575\\u96A3\\u63A5\\u30FB\\u524D1\\u30DE\\u30B9\\u4E3B\\u4F53\\uFF08\\u30BF\\u30FC\\u30EA\\u30FCHP5\\u524D\\u6A2A3\\u30DE\\u30B93\\u30C0\\u30E1\\uFF0F\\u30E9\\u30C3\\u30B7\\u30FC2\\u301C3\\u56DE\\u5FA9\\uFF0F\\u7126\\u3052\\u7389\\u306D\\u304E\\u88AB\\u30C0\\u30E1-1\\uFF0F\\u30AB\\u30EC\\u30FC\\u96A3\\u63A53\\u30C0\\u30E1\\uFF0F\\u3089\\u3063\\u304D\\u3087\\u3046\\u30FB\\u76BF\\u30FB\\u8F9B\\u3055100\\u96A3\\u63A5\\uFF0F\\u30CA\\u30F3\\u30FB\\u30AC\\u30E9\\u30E0\\u30DE\\u30B5\\u30E9\\u524D1\\u30DE\\u30B9\\uFF09",cardPatches:{turmeric_rice:{text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u5473\\u65B9\\u96A3\\u63A5\\u3060\\u3051\\u3067\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\uFF08\\u73FE\\u5728HP+2\\u30FB\\u6700\\u59276\\uFF0F\\u96A3\\u63A53\\u30C0\\u30E1\\uFF09\\u306B\\u5909\\u8EAB\\u53EF\\uFF08\\u6575\\u96A3\\u63A5\\u6642\\u306F1\\u30C0\\u30E1\\u3082\\u4E0E\\u3048\\u308B\\uFF09\\u3002\\u96A3\\u63A5\\u76F8\\u624B\\u304C\\u300E\\u30BF\\u30FC\\u30E1\\u30EA\\u30C3\\u30AF\\u300F\\u306A\\u3089HP6\\u5168\\u56DE\\u5FA9"},spicy_thali:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u524D1\\u30DE\\u30B9\\u3068\\u305D\\u306E\\u5DE6\\u53F3\\u306E\\u6575\\u306B\\u30823\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u524D\\u6A2A3\\u30DE\\u30B9\\uFF09"},fukujinzuke:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u96A3\\u63A5\\u307E\\u305F\\u306F\\u8ABF\\u5408\\u6301\\u3061\\u306A\\u3089+1\\u30C0\\u30E1\\u30FC\\u30B8\\u30FB\\u8A082\\uFF09"},rakkyo:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u30AB\\u30EC\\u30FC\\u300F\\u307E\\u305F\\u306FHP6\\u4EE5\\u4E0A\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},empty_retort:{text:"\\u7A81\\u9032\\uFF081\\u30DE\\u30B9\\u79FB\\u52D5\\uFF0B\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF09\\u3002\\u8ABF\\u5408\\uFF1A\\u79FB\\u52D5\\u5148\\u3067\\u5473\\u65B9\\u96A3\\u63A5\\u3057\\u3066\\u3044\\u308C\\u3070+2\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09"},wrong_ratio:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3092\\u8FFD\\u52A0"},big_naan:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A\\u81EA\\u5206\\u306EHP\\u30921\\u56DE\\u5FA9"},garam_masala:{text:"\\u524D1\\u30DE\\u30B9\\u306B3\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u8ABF\\u5408\\uFF1A4\\u30C0\\u30E1\\u30FC\\u30B8"},sweet_lassi:{text:"\\u5473\\u65B91\\u4F53\\u306EHP\\u30922\\u56DE\\u5FA9\\u3002\\u8ABF\\u5408\\uFF1A\\u56DE\\u5FA9\\u91CF+1\\uFF08\\u8A083\\uFF09",keywords:["\\u56DE\\u5FA9","\\u8ABF\\u5408"]},burnt_onion:{text:"\\u540C\\u52172\\u30DE\\u30B9\\u524D\\u307E\\u3067\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u96A3\\u63A5\\u3059\\u308B\\u5473\\u65B9\\u306E\\u88AB\\u30C0\\u30E1\\u30FC\\u30B8-1\\uFF08\\u4FB5\\u98DF\\u9664\\u304F\\uFF09",keywords:["\\u88AB\\u30C0\\u30E1\\u8EFD\\u6E1B"]},spice_100:{text:"\\u96A3\\u63A5\\u3059\\u308B\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u81EA\\u5206\\u306E\\u6B8B\\u308AHP\\u304C2\\u4EE5\\u4E0B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}}],exp03:[{expansionId:"exp03",versionId:"v0.3.2",label:"v0.3.2\\uFF08\\u73FE\\u884C\\u30FB\\u5B89\\u5168\\u5F01\\u9069\\u7528\\uFF09",shortLabel:"v0.3.2",isCurrent:!0,summary:"\\u73FE\\u884C\\u672C\\u756A\\uFF1A\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624BHP4\\u30FB\\u30A2\\u30B1\\u30B3\\u30F3HP3(\\u7279\\u52B93)\\u30FB\\u30AB\\u30E9\\u30B9HP4\\u30FB\\u30DE\\u30FC\\u30AF\\u6D88\\u8CBB\\u578B\\u9023\\u7E4B",cardPatches:{}},{expansionId:"exp03",versionId:"v0.3.1",label:"v0.3.1\\uFF08\\u6700\\u7D42\\u8ABF\\u6574\\u30FB\\u5B89\\u5168\\u5F01\\u524D\\uFF09",shortLabel:"v0.3.1",isCurrent:!1,summary:"\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B HP5\\uFF0F\\u30A2\\u30B1\\u30B3\\u30F3 HP4\\uFF08\\u7279\\u52B93\\u30C0\\u30E1\\uFF09\\uFF0F\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8 HP4",cardPatches:{failed_throw_tech:{hp:5},dead_button_stick:{hp:4}}},{expansionId:"exp03",versionId:"v0.3",label:"v0.3\\uFF08\\u96A3\\u63A5\\u4F9D\\u5B58\\u89E3\\u6D88\\u30FB\\u30DE\\u30FC\\u30AF\\u578B\\u9023\\u7E4B\\uFF09",shortLabel:"v0.3",isCurrent:!1,summary:"\\u30AB\\u30E9\\u30B9\\u3068\\u30CF\\u30C8 HP5\\uFF0F\\u6295\\u3052\\u629C\\u3051\\u53F3\\u624B HP5\\uFF08\\u79FB\\u52D5\\u4E0D\\u53EFor\\u30DE\\u30FC\\u30AF\\u4ED8\\u304D3\\u30C0\\u30E1\\uFF09\\uFF0F\\u30A2\\u30B1\\u30B3\\u30F3 HP4\\uFF08\\u9023\\u7E4B\\u6301\\u30614\\u30C0\\u30E1\\uFF09",cardPatches:{crow_pigeon_turf:{hp:5},dead_button_stick:{hp:4,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},failed_throw_tech:{hp:5,text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u307E\\u305F\\u306F\\u30DE\\u30FC\\u30AF\\u4ED8\\u304D\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}},{expansionId:"exp03",versionId:"v0.1",label:"v0.1\\uFF08\\u521D\\u7248\\u30FB\\u76F4\\u524D\\u624B\\u756A\\u63EE\\u767A\\u578B\\u9023\\u7E4B\\uFF09",shortLabel:"v0.1",isCurrent:!1,summary:"\\u76F4\\u524D\\u306E\\u81EA\\u624B\\u756A\\u63EE\\u767A\\u578B\\u300E\\u9023\\u7E4B\\u300F\\uFF0F\\u30AB\\u30E9\\u30B9HP5\\u88AB\\u5F3E\\u6642\\u6B21\\u30BF\\u30FC\\u30F3\\u9023\\u7E4B\\u5C01\\u3058\\uFF0FBGM1\\u30C0\\u30E1\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8\\uFF0F\\u64EC\\u97F3\\u30FB\\u30A2\\u30B1\\u30B3\\u30F3(HP4\\u30FB\\u7279\\u52B94)\\u30FB1\\u30D5\\u30EC(\\u9023\\u7E4B3)\\u30FB\\u30AC\\u30FC\\u30C9\\u4E0D\\u80FD(1\\u30C0\\u30E1)\\u30FB\\u53F3\\u624B(HP5)\\u524D1\\u30DE\\u30B9\\uFF0F\\u6307(\\u9023\\u7E4B2)\\u30FB\\u3057\\u3083\\u304C\\u307F\\u4E2DP\\u96A3\\u63A5\\uFF0F\\u65E9\\u53E3\\u9023\\u7E4B1\\u56DE\\u5FA9",cardPatches:{onomatopoeia_gamer:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30672\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A084\\uFF09"},forgotten_combo_finger:{text:"\\u96A3\\u63A51\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A082\\uFF09\\uFF0B\\u6B21\\u306E\\u624B\\u756A\\u79FB\\u52D5\\u4E0D\\u53EF"},yukkuri_fast:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A01\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09\\uFF0B\\u81EA\\u5206\\u306EHP1\\u56DE\\u5FA9"},crow_pigeon_turf:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u30C0\\u30E1\\u30FC\\u30B8\\u3092\\u53D7\\u3051\\u305F\\u76F4\\u5F8C\\u306E\\u76F8\\u624B\\u624B\\u756A\\u3001\\u6575\\u306E\\u300E\\u9023\\u7E4B\\u300F\\u306F\\u767A\\u52D5\\u3057\\u306A\\u3044",keywords:["\\u9023\\u7E4B\\u5C01\\u3058"]},bgm_only_listener:{text:"2\\u30DE\\u30B9\\u4EE5\\u5185\\u306E\\u65751\\u4F53\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u76F4\\u524D\\u306E\\u76F8\\u624B\\u624B\\u756A\\u306E\\u653B\\u6483\\u5C65\\u6B74\\u3092\\u30EA\\u30BB\\u30C3\\u30C8\\u3059\\u308B\\uFF08\\u9023\\u7E4B\\u4E0D\\u767A\\uFF09",keywords:["\\u5C65\\u6B74\\u30EA\\u30BB\\u30C3\\u30C8"]},dead_button_stick:{hp:4,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u6301\\u3061\\u306A\\u30894\\u30C0\\u30E1\\u30FC\\u30B8"},crouching_mp:{text:"\\u96A3\\u63A52\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u30D1\\u30C3\\u30B7\\u30D6\\uFF1A\\u81EA\\u5206\\u304C\\u300E\\u9023\\u7E4B\\u300F\\u306E\\u5BFE\\u8C61\\u306B\\u306A\\u3063\\u305F\\u3068\\u304D\\u3001\\u653B\\u6483\\u8005\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u8FD4\\u3059"},one_frame_chance:{text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u9023\\u7E4B\\uFF1A\\u8FFD\\u52A0\\u30671\\u30C0\\u30E1\\u30FC\\u30B8\\uFF08\\u8A083\\uFF09"},unblockable_claim:{text:"\\u524D1\\u30DE\\u30B9\\u306B1\\u30C0\\u30E1\\u30FC\\u30B8\\uFF0B\\u62BC\\u3057\\u51FA\\u3057\\u3002\\u9023\\u7E4B\\uFF1A\\u3055\\u3089\\u306B1\\u30DE\\u30B9\\u62BC\\u3057\\u51FA\\u3057\\uFF08\\u8A082\\u30DE\\u30B9\\uFF09"},failed_throw_tech:{hp:5,text:"\\u524D1\\u30DE\\u30B9\\u306B2\\u30C0\\u30E1\\u30FC\\u30B8\\u3002\\u5BFE\\u8C61\\u304C\\u79FB\\u52D5\\u4E0D\\u53EF\\u72B6\\u614B\\u306A\\u30893\\u30C0\\u30E1\\u30FC\\u30B8"}}}]};function zr(){return Nt().map(r=>{let o=Je.find(u=>u.id===r.id),t=Xr[r.id],d=t&&t.length>0?t:[{expansionId:r.id,versionId:"current",label:"\\u73FE\\u884C",shortLabel:"\\u73FE\\u884C",isCurrent:!0,summary:`${r.name}\\uFF08${r.cards.length}\\u679A\\u30FB\\u767B\\u9332\\u6E08\\u73FE\\u884C\\u30C7\\u30FC\\u30BF\\uFF09`,cardPatches:{}}],g=d.find(u=>u.isCurrent)??d[0];return{expansionId:r.id,badge:o?.badge??r.id.toUpperCase(),shortName:o?.shortName??r.name,title:o?.title??r.name,cardCount:r.cards.length,defaultVersionId:g.versionId,versions:d}})}function Rt(e,r){let o=zr().find(t=>t.expansionId===e);if(!o)throw new Error(`Unknown expansion in version catalog: ${e}`);if(r){let t=o.versions.find(d=>d.versionId===r);if(t)return t}return o.versions.find(t=>t.isCurrent)??o.versions[0]}function Pt(e,r){if(!r)return null;let o=new Map;for(let t of e){let d=r[t],g=Rt(t,d);if(Object.entries(g.cardPatches).length===0)continue;let p=Qe(t).cards;for(let c of p){let f=g.cardPatches[c.id];f&&o.set(c.id,{...c,...f})}}return o.size>0?o:null}function Kr(e){return e.threat?"\\u8981\\u6CE8\\u610F":(e.counters?.length??0)>0?"\\u5BFE\\u7B56":"\\u6A19\\u6E96"}function Zr(e,r){let o=Pe(e),t=Pt(o,r),d={};for(let g of We(o)){let u=t?.get(g.id)??g,p=Rt(u.expansionId,r[u.expansionId]);d[u.id]={cardId:u.id,name:u.name,expansionId:u.expansionId,versionId:p.versionId,roleType:Kr(u),hp:u.hp,offered:0,picked:0,w:0,l:0,d:0}}return{games:0,sideAWins:0,sideBWins:0,draws:0,draftFirstWins:0,battleFirstWins:0,totalTurns:0,turns:[],winDetails:{annihilation:0,kills:0,sasaki:0,erosion:0,trap:0,turn_limit:0,draw:0},totalChougou:0,gamesWithChougou:0,totalCurry:0,gamesWithCurry:0,totalCombos:0,gamesWithCombo:0,oneSideComboGames:0,oneSideComboWins:0,oneSideComboLosses:0,oneSideComboDraws:0,bothSidesComboGames:0,bothSidesComboDraws:0,totalMoves:0,totalActives:0,totalDeploys:0,totalPasses:0,lostWithReserve:0,threatAny:{w:0,l:0,d:0},threatVsZero:{w:0,l:0,d:0},cardStats:d,cpuMs:0}}function lr(e,r,o,t){let d=Pe(e.expansionIds),g=Pt(d,e.expansionVersions);ht(g);try{let u=Zr(d,e.expansionVersions);u.games=o,u.turns=new Array(o);let p={id:e.cpuA.id,weights:e.cpuA.weights},c={id:e.cpuB.id,weights:e.cpuB.weights},f=e.format,y=f.maxTurnCount+16,n=o>=200?25:Math.max(1,Math.floor(o/4)),s=0,a=performance.now();for(let i=0;i<o;i++){let l=r+i,m;e.seatMode==="alternate"?m=l%2===0?"A":"B":e.seatMode==="a_draft_first"?m="B":e.seatMode==="b_draft_first"&&(m="A");let k=(e.seed+l+1)*7919>>>0||1,x=Ct({mode:"cpu",lottery:e.lottery,killsToWin:e.killsToWin,format:f,expansionIds:d,battleFirst:m,seed:k});for(let C=0;C<x.initialPool.length;C++){let S=u.cardStats[x.initialPool[C]];S&&S.offered++}for(;x.phase==="draft";){let C=x.pickTurn==="A"?p:c,S=dr(x,C);x=Ae(x,{type:"DRAFT_PICK",cardId:S})}for(;x.phase==="place";){let C=x.placeTurn,B=cr(x,C,C==="A"?p:c);x=Ae(x,{type:"COMMIT_PLACEMENT",side:C,slots:B})}let D=0,w=0,E=0;for(;x.phase==="battle"&&D<y;){let C=x.turnSide,S=C==="A"?p:c,B=x.stats.comboCount,R=ur(x,C,S);R.type==="MOVE"?u.totalMoves++:R.type==="ACTIVE"?u.totalActives++:R.type==="DEPLOY"?u.totalDeploys++:R.type==="PASS"&&u.totalPasses++,x=Ae(x,R);let T=x.stats.comboCount-B;T>0&&(C==="A"?w+=T:E+=T),D++}u.turns[i]=x.turnCount,u.totalTurns+=x.turnCount;let h=x.winner??"draw";h==="draw"?u.draws++:(h==="A"?u.sideAWins++:u.sideBWins++,h===x.draftFirst?u.draftFirstWins++:u.battleFirstWins++,he(x,h==="A"?"B":"A").length>0&&u.lostWithReserve++);let A=x.winDetail??(h==="draw"?"draw":"annihilation");if(u.winDetails[A]=(u.winDetails[A]??0)+1,u.totalChougou+=x.stats.chougouCount,x.stats.chougouCount>0&&u.gamesWithChougou++,u.totalCurry+=x.stats.curryTransformCount,x.stats.curryTransformCount>0&&u.gamesWithCurry++,u.totalCombos+=x.stats.comboCount,x.stats.comboCount>0&&u.gamesWithCombo++,w>0&&E>0)u.bothSidesComboGames++,h==="draw"&&u.bothSidesComboDraws++;else if(w>0||E>0){u.oneSideComboGames++;let C=w>0?"A":"B";h==="draw"?u.oneSideComboDraws++:h===C?u.oneSideComboWins++:u.oneSideComboLosses++}let I=x.picks.A.filter(C=>b(C).threat).length,v=x.picks.B.filter(C=>b(C).threat).length,_=(C,S)=>{h==="draw"?C.d++:h===S?C.w++:C.l++};I>0&&_(u.threatAny,"A"),v>0&&_(u.threatAny,"B"),I>0&&v===0&&_(u.threatVsZero,"A"),v>0&&I===0&&_(u.threatVsZero,"B");for(let C of["A","B"]){let S=x.picks[C];for(let B=0;B<S.length;B++){let R=u.cardStats[S[B]];R&&(R.picked++,h==="draw"?R.d++:h===C?R.w++:R.l++)}}t&&i+1-s>=n&&(t(i+1-s),s=i+1)}return t&&o-s>0&&t(o-s),u.cpuMs=performance.now()-a,u}finally{ht(null)}}var dt=self;dt.onmessage=e=>{let r=e.data;if(!(!r||r.type!=="run"))try{let o=lr(r.config,r.startIndex,r.count,t=>{dt.postMessage({type:"progress",runId:r.runId,workerId:r.workerId,deltaGames:t})});dt.postMessage({type:"done",runId:r.runId,workerId:r.workerId,agg:o})}catch(o){dt.postMessage({type:"error",runId:r.runId,workerId:r.workerId,message:o instanceof Error?o.message:String(o)})}};})();\n' : null;
    if (inlineCode) {
      try {
        if (!blobWorkerUrl) {
          blobWorkerUrl = URL.createObjectURL(
            new Blob([inlineCode], { type: "application/javascript" })
          );
        }
        return new Worker(blobWorkerUrl);
      } catch {
        return null;
      }
    }
    return null;
  }
  function terminateAllWorkers() {
    for (const w of activeWorkers) {
      try {
        w.terminate();
      } catch {
      }
    }
    activeWorkers = [];
    if (progressTimer !== null) {
      window.clearInterval(progressTimer);
      progressTimer = null;
    }
  }
  function finishRun(aborted) {
    terminateAllWorkers();
    const wallMs = Math.max(1, performance.now() - state.runStartMs);
    state.running = false;
    if (liveConfig && liveAgg && liveAgg.games > 0) {
      const meta = {
        executedAtIso: (/* @__PURE__ */ new Date()).toISOString(),
        wallMs,
        workersUsed: state.activeWorkersCount,
        aborted
      };
      state.lastConfig = liveConfig;
      state.lastAgg = liveAgg;
      state.lastMeta = meta;
      state.lastLogText = formatNeiroLog(liveConfig, liveAgg, meta);
    }
    liveAgg = null;
    liveConfig = null;
    render();
  }
  function updateProgressDomOnly() {
    const fill = document.getElementById("sim-progress-fill");
    const label = document.getElementById("sim-progress-label");
    const speedEl = document.getElementById("sim-progress-speed");
    if (!fill || !label || !speedEl) return;
    const pctNum = state.totalGames > 0 ? Math.min(100, state.completedGames / state.totalGames * 100) : 0;
    fill.style.width = `${pctNum.toFixed(1)}%`;
    const elapsedSec = Math.max(0.05, (performance.now() - state.runStartMs) / 1e3);
    const gps = state.completedGames / elapsedSec;
    const remGames = Math.max(0, state.totalGames - state.completedGames);
    const remSec = gps > 0.1 ? remGames / gps : 0;
    label.textContent = `${state.completedGames.toLocaleString()} / ${state.totalGames.toLocaleString()} \u8A66\u5408 (${pctNum.toFixed(1)}%)`;
    speedEl.textContent = `\u7D4C\u904E ${formatDuration(elapsedSec)} / \u6B8B\u308A\u76EE\u5B89 ${gps > 0.1 ? formatDuration(remSec) : "\u8A08\u6E2C\u4E2D..."} (${gps.toFixed(1)} \u8A66\u5408/\u79D2\u30FB${state.activeWorkersCount}\u4E26\u5217)`;
  }
  function startSimulation() {
    const config = buildCurrentConfig();
    const errors = validateSimConfig(config);
    if (errors.length > 0) {
      render();
      return;
    }
    terminateAllWorkers();
    activeRunId++;
    const runId = activeRunId;
    abortRequested = false;
    const desiredWorkers = Math.max(1, Math.min(16, Math.min(state.workerCount, config.games)));
    const agg = createEmptySimAgg(config.expansionIds, config.expansionVersions);
    liveAgg = agg;
    liveConfig = config;
    state.running = true;
    state.completedGames = 0;
    state.totalGames = config.games;
    state.runStartMs = performance.now();
    state.copyMessage = "";
    const workers = [];
    for (let i = 0; i < desiredWorkers; i++) {
      const w = spawnSimWorker();
      if (!w) break;
      workers.push(w);
    }
    if (workers.length === 0) {
      state.activeWorkersCount = 1;
      render();
      const chunkSize2 = Math.max(5, Math.min(50, Math.ceil(config.games / 40)));
      let nextIdx = 0;
      const step = () => {
        if (runId !== activeRunId || abortRequested) {
          finishRun(true);
          return;
        }
        const count = Math.min(chunkSize2, config.games - nextIdx);
        if (count <= 0) {
          finishRun(false);
          return;
        }
        const sliceAgg = runSimSlice(config, nextIdx, count);
        mergeSimAgg(agg, sliceAgg);
        nextIdx += count;
        state.completedGames = nextIdx;
        updateProgressDomOnly();
        window.setTimeout(step, 0);
      };
      window.setTimeout(step, 0);
      return;
    }
    activeWorkers = workers;
    state.activeWorkersCount = workers.length;
    render();
    const targetChunks = Math.min(config.games, Math.max(workers.length * 4, Math.ceil(config.games / 120)));
    const chunkSize = Math.max(1, Math.ceil(config.games / targetChunks));
    const chunks = [];
    for (let s = 0; s < config.games; s += chunkSize) {
      chunks.push({ start: s, count: Math.min(chunkSize, config.games - s) });
    }
    let nextChunkPos = 0;
    let remainingChunks = chunks.length;
    let reportedByProgress = 0;
    const dispatchNext = (w, workerId) => {
      if (runId !== activeRunId || abortRequested) return;
      if (nextChunkPos >= chunks.length) return;
      const ch = chunks[nextChunkPos++];
      const req = {
        type: "run",
        runId,
        workerId,
        config,
        startIndex: ch.start,
        count: ch.count
      };
      w.postMessage(req);
    };
    workers.forEach((w, idx) => {
      w.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || msg.runId !== runId || abortRequested) return;
        if (msg.type === "progress") {
          reportedByProgress += msg.deltaGames;
          state.completedGames = Math.min(state.totalGames, reportedByProgress);
          updateProgressDomOnly();
        } else if (msg.type === "done") {
          mergeSimAgg(agg, msg.agg);
          remainingChunks--;
          if (agg.games > state.completedGames) {
            state.completedGames = agg.games;
          }
          updateProgressDomOnly();
          if (remainingChunks <= 0) {
            state.completedGames = state.totalGames;
            finishRun(false);
          } else {
            dispatchNext(w, idx);
          }
        } else if (msg.type === "error") {
          console.error("SimWorker error:", msg.message);
          finishRun(true);
        }
      };
      w.onerror = (err) => {
        console.error("Worker runtime error:", err.message);
        if (runId === activeRunId && !abortRequested) {
          finishRun(true);
        }
      };
      dispatchNext(w, idx);
    });
    progressTimer = window.setInterval(() => {
      if (state.running) updateProgressDomOnly();
    }, 250);
  }
  function abortSimulation() {
    if (!state.running) return;
    abortRequested = true;
    finishRun(true);
  }
  function esc(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pctText(num, den) {
    if (den <= 0) return "\u2014";
    return `${(num / den * 100).toFixed(2)}%`;
  }
  function makeLogFilename(config, agg) {
    const now = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const sets = config.expansionIds.join("_");
    return `sim-${stamp}-${config.format.boardW}x${config.format.boardH}-${sets}-${agg.games}g.log`;
  }
  function renderResultsHtml() {
    if (!state.lastAgg || !state.lastConfig || !state.lastMeta) {
      return "";
    }
    const agg = state.lastAgg;
    const cfg = state.lastConfig;
    const meta = state.lastMeta;
    const sortedTurns = [...agg.turns].sort((a, b) => a - b);
    const med = medianOf(sortedTurns);
    const mean = agg.games > 0 ? agg.totalTurns / agg.games : 0;
    const p10 = percentile(sortedTurns, 0.1);
    const p25 = percentile(sortedTurns, 0.25);
    const p75 = percentile(sortedTurns, 0.75);
    const p90 = percentile(sortedTurns, 0.9);
    const p95 = percentile(sortedTurns, 0.95);
    const decided = agg.games - agg.draws;
    const wallSec = meta.wallMs / 1e3;
    const gps = wallSec > 0 ? agg.games / wallSec : 0;
    const oneSideDecided = agg.oneSideComboWins + agg.oneSideComboLosses;
    const threatAnyDec = agg.threatAny.w + agg.threatAny.l;
    const threatVs0Dec = agg.threatVsZero.w + agg.threatVsZero.l;
    const cardsAll = Object.values(agg.cardStats);
    const filteredCards = cardsAll.filter((c) => {
      if (state.filterExp !== "all" && c.expansionId !== state.filterExp) return false;
      if (state.filterRole !== "all" && c.roleType !== state.filterRole) return false;
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.trim().toLowerCase();
        if (!c.name.toLowerCase().includes(q) && !c.cardId.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    const metricOf = (c, key) => {
      const dec = c.w + c.l;
      switch (key) {
        case "winRate":
          return dec > 0 ? c.w / dec : -1;
        case "pickRate":
          return c.offered > 0 ? c.picked / c.offered : -1;
        case "adoptRate":
          return agg.games > 0 ? c.picked / agg.games : -1;
        case "picked":
          return c.picked;
        case "offered":
          return c.offered;
        case "hp":
          return c.hp;
        case "name":
          return c.name;
        case "expansionId":
          return c.expansionId;
      }
    };
    filteredCards.sort((a, b) => {
      const va = metricOf(a, state.sortKey);
      const vb = metricOf(b, state.sortKey);
      let cmp = 0;
      if (typeof va === "string" && typeof vb === "string") {
        cmp = va.localeCompare(vb, "ja");
      } else {
        cmp = va - vb;
      }
      return state.sortAsc ? cmp : -cmp;
    });
    const sortArrow = (k) => state.sortKey === k ? state.sortAsc ? " \u25B2" : " \u25BC" : "";
    const rowsHtml = filteredCards.map((c, idx) => {
      const dec = c.w + c.l;
      const wrVal = dec > 0 ? c.w / dec * 100 : -1;
      const wrClass = wrVal >= 60 ? "wr-high" : wrVal >= 45 ? "wr-mid" : "wr-low";
      const roleCls = c.roleType === "\u8981\u6CE8\u610F" ? "role-threat" : c.roleType === "\u5BFE\u7B56" ? "role-counter" : "role-std";
      return `
        <tr>
          <td class="num">${idx + 1}</td>
          <td><strong>${esc(c.name)}</strong></td>
          <td>${esc(c.expansionId)}@${esc(c.versionId)}</td>
          <td><span class="role-pill ${roleCls}">${esc(c.roleType)}</span></td>
          <td class="num">${c.hp}</td>
          <td class="num">${c.offered.toLocaleString()}</td>
          <td class="num">${c.picked.toLocaleString()}</td>
          <td class="num">${pctText(c.picked, c.offered)}</td>
          <td class="num">${pctText(c.picked, agg.games)}</td>
          <td class="num ${wrClass}">${pctText(c.w, dec)}</td>
          <td class="num">${c.w}-${c.l}-${c.d}</td>
        </tr>`;
    }).join("");
    const expFilterOptions = cfg.expansionIds.map((id) => {
      const item = catalog.find((x) => x.expansionId === id);
      const label = item ? `${item.badge} ${item.shortName}` : id;
      return `<option value="${esc(id)}" ${state.filterExp === id ? "selected" : ""}>${esc(label)}</option>`;
    }).join("");
    return `
    <section class="results-section" id="sim-results">
      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u7D50\u679C\u30B5\u30DE\u30EA\u30FC ${meta.aborted ? "\uFF08\u4E2D\u65AD\u30FB\u9014\u4E2D\u96C6\u8A08\uFF09" : ""}</h2>
          <span class="panel-sub">${agg.games.toLocaleString()}\u8A66\u5408 / ${formatDuration(wallSec)} (${gps.toFixed(1)} \u8A66\u5408/\u79D2\u30FB${meta.workersUsed}\u4E26\u5217)</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">\u30BF\u30FC\u30F3\u6570 \u4E2D\u592E\u5024</div>
            <div class="kpi-value is-amber">${med}T</div>
            <div class="kpi-detail">\u5E73\u5747 ${mean.toFixed(2)}T / P10=${p10} P25=${p25} P75=${p75} P90=${p90} P95=${p95}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u5F15\u304D\u5206\u3051\u7387</div>
            <div class="kpi-value ${agg.draws / Math.max(1, agg.games) > 0.1 ? "is-vermilion" : "is-teal"}">${pctText(agg.draws, agg.games)}</div>
            <div class="kpi-detail">${agg.draws.toLocaleString()} / ${agg.games.toLocaleString()} \u8A66\u5408\uFF08\u6C7A\u7740 ${decided.toLocaleString()}\uFF09</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u30C9\u30E9\u30D5\u30C8\u5148\u624B\u52DD\u7387\uFF08\u6C7A\u7740\uFF09</div>
            <div class="kpi-value">${pctText(agg.draftFirstWins, decided)}</div>
            <div class="kpi-detail">\u30D0\u30C8\u30EB\u5148\u653B ${pctText(agg.battleFirstWins, decided)}\uFF08\u5F15\u5206\u542B: ${pctText(agg.draftFirstWins, agg.games)}\uFF09</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">A\u5074 vs B\u5074 \u52DD\u7387\uFF08\u6C7A\u7740\uFF09</div>
            <div class="kpi-value is-teal">${pctText(agg.sideAWins, decided)}</div>
            <div class="kpi-detail">A(${esc(formatCpuDisplay(cfg.cpuA))}) ${agg.sideAWins}\u52DD / B(${esc(formatCpuDisplay(cfg.cpuB))}) ${agg.sideBWins}\u52DD</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u8ABF\u5408 \u767A\u52D5\u7387</div>
            <div class="kpi-value">${pctText(agg.gamesWithChougou, agg.games)}</div>
            <div class="kpi-detail">${(agg.totalChougou / Math.max(1, agg.games)).toFixed(3)}\u56DE/\u8A66\u5408\uFF08\u30AB\u30EC\u30FC\u5909\u8EAB ${(agg.totalCurry / Math.max(1, agg.games)).toFixed(3)}\u56DE/\u8A66\u5408\uFF09</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u9023\u7E4B \u767A\u52D5\u7387</div>
            <div class="kpi-value">${pctText(agg.gamesWithCombo, agg.games)}</div>
            <div class="kpi-detail">${(agg.totalCombos / Math.max(1, agg.games)).toFixed(3)}\u56DE/\u8A66\u5408 / \u7247\u5074\u767A\u52D5\u52DD\u7387 ${pctText(agg.oneSideComboWins, oneSideDecided)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u6C7A\u7740\u5185\u8A33</div>
            <div class="kpi-value" style="font-size:15px">\u4FB5\u98DF ${pctText(agg.winDetails.erosion, agg.games)} / \u5168\u6EC5 ${pctText(agg.winDetails.annihilation, agg.games)}</div>
            <div class="kpi-detail">\u6483\u7834 ${pctText(agg.winDetails.kills, agg.games)} / \u4F50\u3005\u6728 ${pctText(agg.winDetails.sasaki, agg.games)} / \u7F60 ${pctText(agg.winDetails.trap, agg.games)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">\u8981\u6CE8\u610F\u4FDD\u6301\u52DD\u7387\uFF08\u6C7A\u7740\uFF09</div>
            <div class="kpi-value">${pctText(agg.threatAny.w, threatAnyDec)}</div>
            <div class="kpi-detail">1+ vs 0\u679A: ${pctText(agg.threatVsZero.w, threatVs0Dec)} / \u63A7\u3048\u6B8B\u3057\u6557\u5317 ${pctText(agg.lostWithReserve, decided)}</div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">\u30AB\u30FC\u30C9\u5225 \u30D4\u30C3\u30AF\u7387\u30FB\u4FDD\u6301\u52DD\u7387\uFF08${filteredCards.length} / ${cardsAll.length}\u679A\uFF09</h2>
          <span class="panel-sub">\u5217\u898B\u51FA\u3057\u30AF\u30EA\u30C3\u30AF\u3067\u30BD\u30FC\u30C8 / 60%\u4EE5\u4E0A\u3092\u6731\u5F37\u8ABF</span>
        </div>
        <div class="table-controls">
          <select id="sim-filter-exp" aria-label="\u5F3E\u30D5\u30A3\u30EB\u30BF">
            <option value="all" ${state.filterExp === "all" ? "selected" : ""}>\u5168\u5F3E\u8868\u793A</option>
            ${expFilterOptions}
          </select>
          <select id="sim-filter-role" aria-label="\u533A\u5206\u30D5\u30A3\u30EB\u30BF">
            <option value="all" ${state.filterRole === "all" ? "selected" : ""}>\u5168\u533A\u5206</option>
            <option value="\u8981\u6CE8\u610F" ${state.filterRole === "\u8981\u6CE8\u610F" ? "selected" : ""}>\u8981\u6CE8\u610F</option>
            <option value="\u5BFE\u7B56" ${state.filterRole === "\u5BFE\u7B56" ? "selected" : ""}>\u5BFE\u7B56</option>
            <option value="\u6A19\u6E96" ${state.filterRole === "\u6A19\u6E96" ? "selected" : ""}>\u6A19\u6E96</option>
          </select>
          <input type="text" id="sim-search-card" placeholder="\u30AB\u30FC\u30C9\u540D\u30FBID\u691C\u7D22..." value="${esc(state.searchQuery)}" />
        </div>
        <div class="table-scroll">
          <table class="stats-table">
            <thead>
              <tr>
                <th class="num">#</th>
                <th data-sort="name">\u30AB\u30FC\u30C9\u540D${sortArrow("name")}</th>
                <th data-sort="expansionId">\u5F3E\u30FB\u7248${sortArrow("expansionId")}</th>
                <th>\u533A\u5206</th>
                <th class="num" data-sort="hp">HP${sortArrow("hp")}</th>
                <th class="num" data-sort="offered">\u51FA\u73FE${sortArrow("offered")}</th>
                <th class="num" data-sort="picked">\u30D4\u30C3\u30AF${sortArrow("picked")}</th>
                <th class="num" data-sort="pickRate">\u30D4\u30C3\u30AF\u7387${sortArrow("pickRate")}</th>
                <th class="num" data-sort="adoptRate">\u5168\u8A66\u5408\u63A1\u7528\u7387${sortArrow("adoptRate")}</th>
                <th class="num" data-sort="winRate">\u4FDD\u6301\u52DD\u7387(\u6C7A\u7740)${sortArrow("winRate")}</th>
                <th class="num">\u52DD-\u6557-\u5206</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="11">\u8A72\u5F53\u3059\u308B\u30AB\u30FC\u30C9\u304C\u3042\u308A\u307E\u305B\u3093</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">\u7D50\u679C\u30ED\u30B0\u66F8\u304D\u51FA\u3057\uFF08\u306D\u3044\u308D\u8AAD\u8FBC\u7528\u30FB1\u884C1\u6307\u6A19\u5F62\u5F0F\uFF09</h2>
          <div class="log-actions">
            <button type="button" class="btn btn-teal btn-sm" id="btn-copy-log">\u30ED\u30B0\u3092\u30B3\u30D4\u30FC</button>
            <button type="button" class="btn btn-amber btn-sm" id="btn-download-log">.log \u30C0\u30A6\u30F3\u30ED\u30FC\u30C9</button>
            ${state.copyMessage ? `<span class="copy-feedback" id="copy-feedback">${esc(state.copyMessage)}</span>` : ""}
          </div>
        </div>
        <textarea id="sim-log-output" class="log-textarea" readonly spellcheck="false">${esc(state.lastLogText)}</textarea>
      </div>
    </section>
  `;
  }
  function render() {
    const root = document.getElementById("sim-app");
    if (!root) return;
    const selectedExps = getSelectedExpansionIds();
    const totalSelectedCards = selectedExps.length > 0 ? getCardsForExpansions(selectedExps).length : 0;
    const currentConfig = buildCurrentConfig();
    const errors = validateSimConfig(currentConfig);
    const estSec = estimateRunSeconds(
      currentConfig,
      Math.max(1, Math.min(state.workerCount, state.games))
    );
    const initialPlaced = Math.max(0, state.picksPerSide - state.reserveCount);
    const expRowsHtml = catalog.map((item) => {
      const enabled = Boolean(state.enabledExpansions[item.expansionId]);
      const verId = state.expansionVersions[item.expansionId] ?? item.defaultVersionId;
      const verEntry = getVersionEntry(item.expansionId, verId);
      const isHistorical = enabled && !verEntry.isCurrent;
      const optionsHtml = item.versions.map(
        (v) => `<option value="${esc(v.versionId)}" ${v.versionId === verEntry.versionId ? "selected" : ""}>${esc(v.label)}</option>`
      ).join("");
      return `
        <div class="exp-row ${enabled ? "is-enabled" : ""} ${isHistorical ? "is-historical" : ""}">
          <div class="exp-row-top">
            <label class="exp-toggle-label">
              <input type="checkbox" data-exp-toggle="${esc(item.expansionId)}" ${enabled ? "checked" : ""} ${state.running ? "disabled" : ""}>
              <span class="exp-badge">${esc(item.badge)}</span>
              <span>${esc(item.shortName)}\uFF08${item.cardCount}\u679A\uFF09</span>
            </label>
            <select class="exp-version-select" data-exp-version="${esc(item.expansionId)}" aria-label="${esc(item.shortName)}\u306E\u30D0\u30FC\u30B8\u30E7\u30F3" ${state.running ? "disabled" : ""}>
              ${optionsHtml}
            </select>
          </div>
          <div class="exp-summary">${isHistorical ? "\u26A0 \u904E\u53BB\u7248\u9069\u7528\u4E2D: " : ""}${esc(verEntry.summary)}</div>
        </div>
      `;
    }).join("");
    const renderCpuOptions = (selected) => CPU_OPTIONS.map(
      (id) => `<option value="${id}" ${id === selected ? "selected" : ""}>${esc(SIM_CPU_LABELS[id])}</option>`
    ).join("");
    const renderWeightsOptions = (selected) => weightsCatalog.map(
      (w) => `<option value="${esc(w.id)}" ${w.id === selected ? "selected" : ""}>${esc(w.label)}</option>`
    ).join("");
    const isEffA = state.cpuAId === "efficient_strong" || state.cpuAId === "efficient_weak";
    const isEffB = state.cpuBId === "efficient_strong" || state.cpuBId === "efficient_weak";
    const maxDepth = Math.max(1, Math.floor(state.boardH / 2));
    const erosionRowsHtml = state.erosionSchedule.map((stg, idx) => {
      const scopeOpts = [];
      for (let d = 1; d <= Math.max(maxDepth, typeof stg.scope === "number" ? stg.scope : 1); d++) {
        scopeOpts.push(
          `<option value="${d}" ${stg.scope === d ? "selected" : ""}>\u7AEF\u304B\u3089${d}\u5217\u76EE\u307E\u3067</option>`
        );
      }
      scopeOpts.push(`<option value="all" ${stg.scope === "all" ? "selected" : ""}>\u5168\u30DE\u30B9</option>`);
      return `
        <tr>
          <td>\u7B2C${idx + 1}\u6BB5\u968E</td>
          <td>
            <input type="number" min="1" max="150" class="num-input-sm" data-erosion-round="${idx}" value="${stg.startRound}" ${state.running ? "disabled" : ""}>
          </td>
          <td class="erosion-turn-hint">${stg.startRound * 2}T\u301C</td>
          <td>
            <select data-erosion-scope="${idx}" ${state.running ? "disabled" : ""}>${scopeOpts.join("")}</select>
          </td>
          <td>
            <select data-erosion-dmg="${idx}" ${state.running ? "disabled" : ""}>
              <option value="1" ${stg.damage === 1 ? "selected" : ""}>1\u30C0\u30E1</option>
              <option value="2" ${stg.damage === 2 ? "selected" : ""}>2\u30C0\u30E1</option>
            </select>
          </td>
          <td>
            <button type="button" class="btn btn-sm" data-erosion-del="${idx}" ${state.running || state.erosionSchedule.length <= 1 ? "disabled" : ""}>\u524A\u9664</button>
          </td>
        </tr>
      `;
    }).join("");
    const gamesPresetBtns = [100, 1e3, 5e3, 1e4, 25e3].map(
      (n) => `<button type="button" class="btn btn-sm btn-preset ${state.games === n ? "is-active" : ""}" data-games-preset="${n}" ${state.running ? "disabled" : ""}>${n.toLocaleString()}</button>`
    ).join("");
    root.innerHTML = `
    <header class="sim-header">
      <div class="sim-title-wrap">
        <h1 class="sim-title">\u5BBF\u5834\u756A\u4ED8\u5408\u6226 \u30BF\u30FC\u30F3\u30BF \u2014 \u30B7\u30DF\u30E5\u30EC\u30FC\u30BF\u30FCGUI</h1>
        <span class="sim-badge">AUTHOR TOOL</span>
      </div>
      <div class="sim-header-meta">\u30D6\u30E9\u30A6\u30B6\u5185 Web Worker \u4E26\u5217\u5B9F\u884C / \u672C\u756A\u30A8\u30F3\u30B8\u30F3\u6D41\u7528\u30FB\u672C\u4F53\u30EB\u30FC\u30EB\u7121\u5909\u66F4</div>
    </header>

    <div class="preset-bar">
      <span class="preset-bar-label">\u30D5\u30A9\u30FC\u30DE\u30C3\u30C8\u30D7\u30EA\u30BB\u30C3\u30C8:</span>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === "standard" ? "is-active" : ""}" data-format-preset="standard" ${state.running ? "disabled" : ""}>\u73FE\u884C\uFF083\xD75\u30FB3\u30D4\u30C3\u30AF\u30FB\u63A7\u30481\u30FB\u30D7\u30FC\u30EB9\u30FB\u4FB5\u98DF24T\uFF09</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === "big_50t" ? "is-active" : ""}" data-format-preset="big_50t" ${state.running ? "disabled" : ""}>\u30D3\u30C3\u30B0\u30DE\u30C3\u30C1\uFF087\xD77\u30FB5\u30D4\u30C3\u30AF\u30FB\u63A7\u30482\u30FB\u30D7\u30FC\u30EB15\u30FB\u4FB5\u98DF50T\uFF09</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === "big_40t" ? "is-active" : ""}" data-format-preset="big_40t" ${state.running ? "disabled" : ""}>\u30D3\u30C3\u30B0\u30DE\u30C3\u30C1 40T</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === "big_60t" ? "is-active" : ""}" data-format-preset="big_60t" ${state.running ? "disabled" : ""}>\u30D3\u30C3\u30B0\u30DE\u30C3\u30C1 60T</button>
    </div>

    <div class="config-grid">
      <!-- 1. Card Sets & Versions -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">1. \u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\uFF06\u30D0\u30FC\u30B8\u30E7\u30F3</h2>
          <span class="panel-sub">\u9078\u629E\u4E2D: ${selectedExps.length}\u5F3E / \u8A08 ${totalSelectedCards}\u679A</span>
        </div>
        <div class="field-row">
          <button type="button" class="btn btn-sm" data-exp-quick="all" ${state.running ? "disabled" : ""}>\u5168\u5F3EON</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp01" ${state.running ? "disabled" : ""}>\u7B2C1\u5F3E\u306E\u307F</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp02" ${state.running ? "disabled" : ""}>\u30AB\u30EC\u30FC\u5358\u4F53</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp03" ${state.running ? "disabled" : ""}>\u683C\u30B2\u30FC\u5358\u4F53</button>
          <button type="button" class="btn btn-sm" id="btn-versions-latest" ${state.running ? "disabled" : ""}>\u5168\u3066\u73FE\u884C\u7248\u306B\u623B\u3059</button>
        </div>
        <div class="exp-list">${expRowsHtml}</div>
      </section>

      <!-- 2. CPU & Weights -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">2. CPU\u5BFE\u6226\u8A2D\u5B9A\uFF06\u5B66\u7FD2\u6E08\u307F\u91CD\u307F</h2>
          <button type="button" class="btn btn-sm" id="btn-mirror-cpu" ${state.running ? "disabled" : ""}>B\u5074\u3092A\u5074\u3068\u63C3\u3048\u308B</button>
        </div>
        <div class="cpu-grid">
          <div class="cpu-box side-a">
            <div class="cpu-box-title">A\u5074\uFF08\u30D7\u30EC\u30A4\u30E4\u30FCA\uFF09</div>
            <div class="field">
              <label class="field-label" for="sel-cpu-a">CPU\u7A2E\u5225</label>
              <select id="sel-cpu-a" ${state.running ? "disabled" : ""}>${renderCpuOptions(state.cpuAId)}</select>
            </div>
            <div class="field weights-wrap ${isEffA ? "" : "is-dimmed"}">
              <label class="field-label" for="sel-weights-a">\u5B66\u7FD2\u6E08\u307F\u91CD\u307F\uFF08\u52B9\u7387\u578B\u7528\uFF09</label>
              <select id="sel-weights-a" ${state.running || !isEffA ? "disabled" : ""}>${renderWeightsOptions(state.cpuAWeightsId)}</select>
            </div>
          </div>
          <div class="cpu-box side-b">
            <div class="cpu-box-title">B\u5074\uFF08\u30D7\u30EC\u30A4\u30E4\u30FCB\uFF09</div>
            <div class="field">
              <label class="field-label" for="sel-cpu-b">CPU\u7A2E\u5225</label>
              <select id="sel-cpu-b" ${state.running ? "disabled" : ""}>${renderCpuOptions(state.cpuBId)}</select>
            </div>
            <div class="field weights-wrap ${isEffB ? "" : "is-dimmed"}">
              <label class="field-label" for="sel-weights-b">\u5B66\u7FD2\u6E08\u307F\u91CD\u307F\uFF08\u52B9\u7387\u578B\u7528\uFF09</label>
              <select id="sel-weights-b" ${state.running || !isEffB ? "disabled" : ""}>${renderWeightsOptions(state.cpuBWeightsId)}</select>
            </div>
          </div>
        </div>
        <div class="field-row">
          <div class="field field-grow">
            <label class="field-label" for="sel-seat-mode">\u5148\u5F8C\u6C7A\u5B9A\u65B9\u5F0F</label>
            <select id="sel-seat-mode" ${state.running ? "disabled" : ""}>
              <option value="alternate" ${state.seatMode === "alternate" ? "selected" : ""}>\u5148\u5F8C\u4EA4\u4E92\u5165\u66FF\uFF08\u5E2D\u6B21\u30D0\u30A4\u30A2\u30B90\u30FB\u63A8\u5968\uFF09</option>
              <option value="random" ${state.seatMode === "random" ? "selected" : ""}>\u6BCE\u8A66\u5408\u30E9\u30F3\u30C0\u30E0</option>
              <option value="a_draft_first" ${state.seatMode === "a_draft_first" ? "selected" : ""}>A\u5074\u30C9\u30E9\u30D5\u30C8\u5148\u624B\u56FA\u5B9A\uFF08B\u30D0\u30C8\u30EB\u5148\u653B\uFF09</option>
              <option value="b_draft_first" ${state.seatMode === "b_draft_first" ? "selected" : ""}>B\u5074\u30C9\u30E9\u30D5\u30C8\u5148\u624B\u56FA\u5B9A\uFF08A\u30D0\u30C8\u30EB\u5148\u653B\uFF09</option>
            </select>
          </div>
        </div>
      </section>

      <!-- 3. Board, Draft, Win Condition -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">3. \u76E4\u9762\u30FB\u30D4\u30C3\u30AF\u30FB\u62BD\u9078\u30FB\u52DD\u5229\u6761\u4EF6</h2>
          <span class="inline-pill">\u521D\u671F\u914D\u7F6E: ${initialPlaced}\u4F53 / \u76E4\u9762 ${state.boardW}\xD7${state.boardH}</span>
        </div>
        <div class="field-row">
          <button type="button" class="btn btn-sm" data-board-preset="3x5" ${state.running ? "disabled" : ""}>\u76E4\u9762 3\xD75</button>
          <button type="button" class="btn btn-sm" data-board-preset="7x7" ${state.running ? "disabled" : ""}>\u76E4\u9762 7\xD77</button>
          <button type="button" class="btn btn-sm" data-draft-preset="standard" ${state.running ? "disabled" : ""}>\u73FE\u884C\uFF083/\u63A71/\u30D79\uFF09</button>
          <button type="button" class="btn btn-sm" data-draft-preset="big" ${state.running ? "disabled" : ""}>\u30D3\u30C3\u30B0\uFF085/\u63A72/\u30D715\uFF09</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field-label" for="inp-board-w">\u76E4\u9762\u5E45 (W)</label>
            <input type="number" id="inp-board-w" class="num-input-sm" min="2" max="11" value="${state.boardW}" ${state.running ? "disabled" : ""}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-board-h">\u76E4\u9762\u9AD8\u3055 (H)</label>
            <input type="number" id="inp-board-h" class="num-input-sm" min="3" max="11" value="${state.boardH}" ${state.running ? "disabled" : ""}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-picks">\u30D4\u30C3\u30AF\u679A\u6570</label>
            <input type="number" id="inp-picks" class="num-input-sm" min="1" max="8" value="${state.picksPerSide}" ${state.running ? "disabled" : ""}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-reserve">\u63A7\u3048\u679A\u6570</label>
            <input type="number" id="inp-reserve" class="num-input-sm" min="0" max="7" value="${state.reserveCount}" ${state.running ? "disabled" : ""}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-pool">\u30D7\u30FC\u30EB\u679A\u6570</label>
            <input type="number" id="inp-pool" class="num-input-sm" min="2" max="90" value="${state.poolSize}" ${state.running ? "disabled" : ""}>
          </div>
        </div>
        <div class="field-row">
          <div class="field field-grow">
            <label class="field-label" for="sel-lottery">\u62BD\u9078\u65B9\u5F0F</label>
            <select id="sel-lottery" ${state.running ? "disabled" : ""}>
              <option value="competitive" ${state.lottery === "competitive" ? "selected" : ""}>\u7AF6\u6280\u62BD\u9078\uFF08\u8981\u6CE8\u610F\u4E0A\u9650\uFF0B\u5BFE\u7B56\u4FDD\u8A3C\uFF09</option>
              <option value="random" ${state.lottery === "random" ? "selected" : ""}>\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0</option>
            </select>
          </div>
          <div class="field field-grow">
            <label class="field-label" for="sel-kills-mode">\u52DD\u5229\u6761\u4EF6</label>
            <select id="sel-kills-mode" ${state.running ? "disabled" : ""}>
              <option value="all" ${state.killsMode === "all" ? "selected" : ""}>${state.picksPerSide}\u4F53\u5168\u6EC5\uFF08\u30D4\u30C3\u30AF\u6570\u3068\u540C\u6570\uFF09</option>
              <option value="3" ${state.killsMode === "3" ? "selected" : ""}>3\u4F53\u5168\u6EC5 / 3\u4F53\u7834\u58CA</option>
              <option value="2" ${state.killsMode === "2" ? "selected" : ""}>2\u4F53\u7834\u58CA</option>
              <option value="custom" ${state.killsMode === "custom" ? "selected" : ""}>\u4EFB\u610F\u6483\u7834\u6570</option>
            </select>
          </div>
          ${state.killsMode === "custom" ? `<div class="field">
                  <label class="field-label" for="inp-custom-kills">\u6483\u7834\u6570</label>
                  <input type="number" id="inp-custom-kills" class="num-input-sm" min="1" max="8" value="${state.customKillsToWin}" ${state.running ? "disabled" : ""}>
                </div>` : ""}
        </div>
      </section>

      <!-- 4. Erosion Schedule -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">4. \u4FB5\u98DF\u8A2D\u5B9A\uFF08\u958B\u59CB\u30BF\u30FC\u30F3\uFF06\u6BB5\u968E\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\uFF09</h2>
          <button type="button" class="btn btn-sm" id="btn-erosion-add" ${state.running ? "disabled" : ""}>\uFF0B\u6BB5\u968E\u8FFD\u52A0</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field-label" for="inp-erosion-start">\u4FB5\u98DF\u958B\u59CB\u30BF\u30FC\u30F3 (2\xD7\u958B\u59CB\u5DE1)</label>
            <input type="number" id="inp-erosion-start" class="num-input-md" min="2" max="200" step="2" value="${state.erosionStartTurn}" ${state.running ? "disabled" : ""}>
          </div>
          <button type="button" class="btn btn-sm btn-teal" id="btn-erosion-autogen" ${state.running ? "disabled" : ""}>\u958B\u59CB\u30BF\u30FC\u30F3\u304B\u3089\u81EA\u52D5\u751F\u6210</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="24" ${state.running ? "disabled" : ""}>24T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="40" ${state.running ? "disabled" : ""}>40T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="50" ${state.running ? "disabled" : ""}>50T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="60" ${state.running ? "disabled" : ""}>60T</button>
        </div>
        <div class="erosion-table-wrap">
          <table class="erosion-table">
            <thead>
              <tr>
                <th>\u6BB5\u968E</th>
                <th>\u958B\u59CB\u5DE1 (R)</th>
                <th>\u958B\u59CB\u30BF\u30FC\u30F3</th>
                <th>\u4FB5\u98DF\u7BC4\u56F2</th>
                <th>\u30C0\u30E1\u30FC\u30B8</th>
                <th></th>
              </tr>
            </thead>
            <tbody>${erosionRowsHtml}</tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- 5. Execution Panel -->
    <section class="panel run-panel">
      <div class="run-top-row">
        <div class="field">
          <label class="field-label" for="inp-games">\u8A66\u5408\u6570</label>
          <div class="field-row" style="margin-bottom:0">
            <input type="number" id="inp-games" class="num-input-md" min="1" max="200000" value="${state.games}" ${state.running ? "disabled" : ""}>
            <div class="games-presets">${gamesPresetBtns}</div>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="inp-seed">\u30B7\u30FC\u30C9\u5024</label>
          <div class="field-row" style="margin-bottom:0; gap:4px">
            <input type="number" id="inp-seed" class="num-input-md" min="1" max="999999999" value="${state.seed}" ${state.running ? "disabled" : ""}>
            <button type="button" class="btn btn-sm" id="btn-rand-seed" ${state.running ? "disabled" : ""}>\u4E71\u6570</button>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="inp-workers">\u4E26\u5217Worker\u6570 (\u4E0A\u9650${hwCores})</label>
          <input type="number" id="inp-workers" class="num-input-sm" min="1" max="16" value="${state.workerCount}" ${state.running ? "disabled" : ""}>
        </div>
      </div>

      <div class="run-action-row">
        <div class="run-buttons">
          <button type="button" class="btn btn-primary" id="btn-run-sim" ${state.running || errors.length > 0 ? "disabled" : ""}>
            ${state.running ? "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u5B9F\u884C\u4E2D..." : "\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3\u5B9F\u884C"}
          </button>
          <button type="button" class="btn btn-danger" id="btn-abort-sim" ${state.running ? "" : "disabled"}>\u4E2D\u65AD</button>
        </div>
        <div class="eta-box">
          \u76EE\u5B89\u6642\u9593: <strong>\u7D04 ${formatDuration(estSec)}</strong>\uFF08${state.games.toLocaleString()}\u8A66\u5408 / ${Math.min(state.workerCount, state.games)}\u4E26\u5217 / ${state.boardW}\xD7${state.boardH}\uFF09
        </div>
      </div>

      ${errors.length > 0 ? `<div class="error-banner">\u8A2D\u5B9A\u306B\u4E0D\u6574\u5408\u304C\u3042\u308A\u307E\u3059:<ul>${errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul></div>` : ""}

      ${state.running || state.lastAgg ? `<div class="progress-wrap">
              <div class="progress-meta">
                <span id="sim-progress-label">${state.running ? `${state.completedGames.toLocaleString()} / ${state.totalGames.toLocaleString()} \u8A66\u5408` : `\u5B8C\u4E86: ${state.lastAgg?.games.toLocaleString() ?? 0} \u8A66\u5408${state.lastMeta?.aborted ? "\uFF08\u4E2D\u65AD\uFF09" : ""}`}</span>
                <span id="sim-progress-speed">${state.running ? "\u5B9F\u884C\u4E2D..." : state.lastMeta ? `\u6240\u8981\u6642\u9593 ${formatDuration(state.lastMeta.wallMs / 1e3)} (${((state.lastAgg?.games ?? 0) / Math.max(1e-3, state.lastMeta.wallMs / 1e3)).toFixed(1)} \u8A66\u5408/\u79D2)` : ""}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" id="sim-progress-fill" style="width:${state.running ? state.totalGames > 0 ? (state.completedGames / state.totalGames * 100).toFixed(1) : "0" : "100"}%"></div>
              </div>
            </div>` : ""}
    </section>

    ${renderResultsHtml()}
  `;
    bindEvents();
    if (state.running) updateProgressDomOnly();
  }
  function bindEvents() {
    document.querySelectorAll("[data-format-preset]").forEach((btn) => {
      btn.onclick = () => {
        const p = btn.dataset.formatPreset;
        applyFormatPreset(p);
        render();
      };
    });
    document.querySelectorAll("[data-exp-quick]").forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.expQuick;
        for (const item of catalog) {
          state.enabledExpansions[item.expansionId] = mode === "all" ? true : item.expansionId === mode;
        }
        render();
      };
    });
    const btnLatestVer = document.getElementById("btn-versions-latest");
    if (btnLatestVer) {
      btnLatestVer.onclick = () => {
        state.expansionVersions = getDefaultExpansionVersions();
        render();
      };
    }
    document.querySelectorAll("[data-exp-toggle]").forEach((cb) => {
      cb.onchange = () => {
        const id = cb.dataset.expToggle;
        state.enabledExpansions[id] = cb.checked;
        render();
      };
    });
    document.querySelectorAll("[data-exp-version]").forEach((sel) => {
      sel.onchange = () => {
        const id = sel.dataset.expVersion;
        state.expansionVersions[id] = sel.value;
        render();
      };
    });
    const selCpuA = document.getElementById("sel-cpu-a");
    if (selCpuA) {
      selCpuA.onchange = () => {
        state.cpuAId = selCpuA.value;
        render();
      };
    }
    const selCpuB = document.getElementById("sel-cpu-b");
    if (selCpuB) {
      selCpuB.onchange = () => {
        state.cpuBId = selCpuB.value;
        render();
      };
    }
    const selWeightsA = document.getElementById("sel-weights-a");
    if (selWeightsA) {
      selWeightsA.onchange = () => {
        state.cpuAWeightsId = selWeightsA.value;
        render();
      };
    }
    const selWeightsB = document.getElementById("sel-weights-b");
    if (selWeightsB) {
      selWeightsB.onchange = () => {
        state.cpuBWeightsId = selWeightsB.value;
        render();
      };
    }
    const btnMirror = document.getElementById("btn-mirror-cpu");
    if (btnMirror) {
      btnMirror.onclick = () => {
        state.cpuBId = state.cpuAId;
        state.cpuBWeightsId = state.cpuAWeightsId;
        render();
      };
    }
    const selSeat = document.getElementById("sel-seat-mode");
    if (selSeat) {
      selSeat.onchange = () => {
        state.seatMode = selSeat.value;
        render();
      };
    }
    document.querySelectorAll("[data-board-preset]").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.boardPreset === "3x5") {
          state.boardW = 3;
          state.boardH = 5;
        } else {
          state.boardW = 7;
          state.boardH = 7;
        }
        state.presetName = "custom";
        state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, state.erosionStartTurn);
        render();
      };
    });
    document.querySelectorAll("[data-draft-preset]").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.draftPreset === "standard") {
          state.picksPerSide = 3;
          state.reserveCount = 1;
          state.poolSize = 9;
        } else {
          state.picksPerSide = 5;
          state.reserveCount = 2;
          state.poolSize = 15;
        }
        state.presetName = "custom";
        render();
      };
    });
    const bindNum = (id, cb) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.onchange = () => {
        const n = parseInt(el.value, 10);
        if (Number.isFinite(n)) {
          cb(n);
          render();
        }
      };
    };
    bindNum("inp-board-w", (v) => {
      state.boardW = v;
      state.presetName = "custom";
    });
    bindNum("inp-board-h", (v) => {
      state.boardH = v;
      state.presetName = "custom";
    });
    bindNum("inp-picks", (v) => {
      state.picksPerSide = v;
      state.presetName = "custom";
    });
    bindNum("inp-reserve", (v) => {
      state.reserveCount = v;
      state.presetName = "custom";
    });
    bindNum("inp-pool", (v) => {
      state.poolSize = v;
      state.presetName = "custom";
    });
    bindNum("inp-custom-kills", (v) => {
      state.customKillsToWin = v;
    });
    bindNum("inp-games", (v) => {
      state.games = Math.max(1, v);
    });
    bindNum("inp-seed", (v) => {
      state.seed = Math.max(1, v);
    });
    bindNum("inp-workers", (v) => {
      state.workerCount = Math.max(1, Math.min(16, v));
    });
    const selLottery = document.getElementById("sel-lottery");
    if (selLottery) {
      selLottery.onchange = () => {
        state.lottery = selLottery.value;
        render();
      };
    }
    const selKills = document.getElementById("sel-kills-mode");
    if (selKills) {
      selKills.onchange = () => {
        state.killsMode = selKills.value;
        render();
      };
    }
    bindNum("inp-erosion-start", (v) => {
      state.erosionStartTurn = Math.max(2, v);
    });
    const btnErosionAuto = document.getElementById("btn-erosion-autogen");
    if (btnErosionAuto) {
      btnErosionAuto.onclick = () => {
        state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, state.erosionStartTurn);
        render();
      };
    }
    document.querySelectorAll("[data-erosion-quick]").forEach((btn) => {
      btn.onclick = () => {
        const t = parseInt(btn.dataset.erosionQuick, 10);
        state.erosionStartTurn = t;
        state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, t);
        render();
      };
    });
    const btnErosionAdd = document.getElementById("btn-erosion-add");
    if (btnErosionAdd) {
      btnErosionAdd.onclick = () => {
        const last = state.erosionSchedule[state.erosionSchedule.length - 1];
        state.erosionSchedule.push({
          startRound: (last?.startRound ?? 12) + 2,
          scope: "all",
          damage: 2
        });
        render();
      };
    }
    document.querySelectorAll("[data-erosion-round]").forEach((inp) => {
      inp.onchange = () => {
        const idx = parseInt(inp.dataset.erosionRound, 10);
        const val = Math.max(1, parseInt(inp.value, 10) || 1);
        state.erosionSchedule[idx].startRound = val;
        if (idx === 0) state.erosionStartTurn = val * 2;
        render();
      };
    });
    document.querySelectorAll("[data-erosion-scope]").forEach((sel) => {
      sel.onchange = () => {
        const idx = parseInt(sel.dataset.erosionScope, 10);
        state.erosionSchedule[idx].scope = sel.value === "all" ? "all" : parseInt(sel.value, 10);
        render();
      };
    });
    document.querySelectorAll("[data-erosion-dmg]").forEach((sel) => {
      sel.onchange = () => {
        const idx = parseInt(sel.dataset.erosionDmg, 10);
        state.erosionSchedule[idx].damage = sel.value === "2" ? 2 : 1;
        render();
      };
    });
    document.querySelectorAll("[data-erosion-del]").forEach((btn) => {
      btn.onclick = () => {
        const idx = parseInt(btn.dataset.erosionDel, 10);
        if (state.erosionSchedule.length > 1) {
          state.erosionSchedule.splice(idx, 1);
          render();
        }
      };
    });
    document.querySelectorAll("[data-games-preset]").forEach((btn) => {
      btn.onclick = () => {
        state.games = parseInt(btn.dataset.gamesPreset, 10);
        render();
      };
    });
    const btnRandSeed = document.getElementById("btn-rand-seed");
    if (btnRandSeed) {
      btnRandSeed.onclick = () => {
        state.seed = Math.floor(Math.random() * 9e6) + 1;
        render();
      };
    }
    const btnRun = document.getElementById("btn-run-sim");
    if (btnRun) btnRun.onclick = startSimulation;
    const btnAbort = document.getElementById("btn-abort-sim");
    if (btnAbort) btnAbort.onclick = abortSimulation;
    const filterExp = document.getElementById("sim-filter-exp");
    if (filterExp) {
      filterExp.onchange = () => {
        state.filterExp = filterExp.value;
        render();
      };
    }
    const filterRole = document.getElementById("sim-filter-role");
    if (filterRole) {
      filterRole.onchange = () => {
        state.filterRole = filterRole.value;
        render();
      };
    }
    const searchCard = document.getElementById("sim-search-card");
    if (searchCard) {
      searchCard.oninput = () => {
        state.searchQuery = searchCard.value;
        const pos = searchCard.selectionStart ?? searchCard.value.length;
        render();
        const restored = document.getElementById("sim-search-card");
        if (restored) {
          restored.focus();
          restored.setSelectionRange(pos, pos);
        }
      };
    }
    document.querySelectorAll("th[data-sort]").forEach((th) => {
      th.onclick = () => {
        const k = th.dataset.sort;
        if (state.sortKey === k) {
          state.sortAsc = !state.sortAsc;
        } else {
          state.sortKey = k;
          state.sortAsc = k === "name" || k === "expansionId";
        }
        render();
      };
    });
    const btnCopy = document.getElementById("btn-copy-log");
    if (btnCopy) {
      btnCopy.onclick = async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(state.lastLogText);
          } else {
            const ta = document.getElementById("sim-log-output");
            if (ta) {
              ta.select();
              document.execCommand("copy");
            }
          }
          state.copyMessage = "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\uFF01";
        } catch {
          const ta = document.getElementById("sim-log-output");
          if (ta) {
            ta.select();
            document.execCommand("copy");
            state.copyMessage = "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\uFF01";
          } else {
            state.copyMessage = "\u30B3\u30D4\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F";
          }
        }
        render();
      };
    }
    const btnDownload = document.getElementById("btn-download-log");
    if (btnDownload) {
      btnDownload.onclick = () => {
        if (!state.lastConfig || !state.lastAgg || !state.lastLogText) return;
        const blob = new Blob([state.lastLogText + "\n"], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = makeLogFilename(state.lastConfig, state.lastAgg);
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
      };
    }
  }
  async function init() {
    render();
    const discovered = await discoverWeightsCatalog();
    if (discovered.length !== weightsCatalog.length) {
      weightsCatalog = discovered;
      render();
    }
  }
  init();
})();
//# sourceMappingURL=sim.js.map
