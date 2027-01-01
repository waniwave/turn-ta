(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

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
  var CURRY_TRANSFORMED_ART = "assets/cards/exp02/curry_transformed.jpg";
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
  function getRegisteredExpansionIds() {
    return [...expansions.keys()];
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
  function getTotalCardsForExpansions(ids) {
    const norm = normalizeExpansionIds(ids);
    return norm.reduce((sum, id) => sum + getExpansion(id).cards.length, 0);
  }
  function formatActiveExpansionsSummary(ids) {
    const norm = normalizeExpansionIds(ids);
    const labels = norm.map((id) => {
      const slot = EXPANSION_SLOTS.find((s) => s.id === id);
      if (!slot) return getExpansion(id).name;
      return slot.id === "exp01" ? "\u7B2C1\u5F3E\uFF1A\u57FA\u672C" : slot.shortName;
    });
    const total = getTotalCardsForExpansions(norm);
    return `${labels.join("\uFF0B")}\uFF08${total}\u679A\uFF09`;
  }
  function expansionIdsForPreset(preset) {
    if (preset === "exp02") return ["exp02"];
    if (preset === "mixed") return ["exp01", "exp02"];
    return ["exp01"];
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
  function getPieceShapeForCard(cardId) {
    const card = getCard(cardId);
    return getExpansion(card.expansionId).pieceShape;
  }
  var MOVE_LABEL = {
    orth: "\u524D\u5F8C\u5DE6\u53F31",
    side: "\u5DE6\u53F31",
    diag: "\u659C\u30811",
    warp: "\u30EF\u30FC\u30D7",
    jump: "2\u30DE\u30B9\u8DF3\u8E8D",
    none: "\u79FB\u52D5\u4E0D\u53EF"
  };
  var MOVE_DETAIL = {
    orth: "\u524D\u5F8C\u5DE6\u53F31\u30DE\u30B9",
    side: "\u5DE6\u53F31\u30DE\u30B9",
    diag: "\u659C\u30811\u30DE\u30B9",
    warp: "\u30EF\u30FC\u30D7\uFF08\u4EFB\u610F\u306E\u7A7A\u304D\u30DE\u30B9\uFF09",
    jump: "2\u30DE\u30B9\u8DF3\u8E8D\uFF08\u8DDD\u96E22\u306E\u7A7A\u304D\u30DE\u30B9\uFF09",
    none: "\u79FB\u52D5\u4E0D\u53EF"
  };

  // src/engine/rules.ts
  var BOARD_W = 3;
  var BOARD_H = 5;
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
  function getMatchFormat(state) {
    return state?.format ?? STANDARD_FORMAT;
  }
  function getExp02RulesVersion(state) {
    const v = state?.format?.expansionVersions?.exp02;
    if (v === "v0.2" || v === "v0.3" || v === "v0.3.1" || v === "v0.3.2") return v;
    return "v0.3.2";
  }
  function getExp03RulesVersion(state) {
    const v = state?.format?.expansionVersions?.exp03;
    if (v === "v0.1" || v === "v0.3" || v === "v0.3.1" || v === "v0.3.2") return v;
    return "v0.3.2";
  }
  function getCenterRow(state) {
    return Math.floor(getMatchFormat(state).boardH / 2);
  }
  function getReserveCards(state, side) {
    const fmt = getMatchFormat(state);
    if (fmt.reserveCount > 1) {
      if (state.reserves) return state.reserves[side];
      return state.reserve[side] ? [state.reserve[side]] : [];
    }
    return state.reserve[side] ? [state.reserve[side]] : [];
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
  function unitAt(state, x, y) {
    return state.units.find((u) => u.hp > 0 && u.x === x && u.y === y);
  }
  function aliveUnits(state, side) {
    return state.units.filter((u) => u.hp > 0 && (!side || u.side === side));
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
  function getErosionCountdown(round) {
    if (round < 12) {
      const rem = 12 - round;
      return {
        currentLevel: 0,
        currentLabel: "\u4FB5\u98DF\u306A\u3057",
        currentScope: "\u5B89\u5168",
        nextRound: 12,
        roundsRemaining: rem,
        nextSummary: "\u7B2C12\u5DE1\u3067\u6700\u5F8C\u5217\u306B\u4FB5\u98DF-1(1\u30C0\u30E1)",
        shortText: rem === 1 ? "\u6B21\u5DE1\u304B\u3089\u4FB5\u98DF\u958B\u59CB\uFF01\uFF08\u7B2C12\u5DE1\u30FB\u6700\u5F8C\u5217 \u4FB5\u98DF-1\uFF09" : `\u4FB5\u98DF\u958B\u59CB\u307E\u3067\u3042\u3068${rem}\u5DE1\uFF08\u7B2C12\u5DE1\u30FB\u6700\u5F8C\u5217 \u4FB5\u98DF-1\uFF09`,
        urgent: rem === 1
      };
    }
    if (round < 14) {
      const rem = 14 - round;
      return {
        currentLevel: 1,
        currentLabel: "\u4FB5\u98DF-1\u30FB\u6700\u5F8C\u5217",
        currentScope: "\u6700\u5F8C\u52171\u30C0\u30E1",
        nextRound: 14,
        roundsRemaining: rem,
        nextSummary: "\u7B2C14\u5DE1\u30672\u5217\u76EE\u307E\u3067\u4FB5\u98DF-1(1\u30C0\u30E1)",
        shortText: rem === 1 ? "\u6B21\u306F\u7B2C14\u5DE1\u30672\u5217\u76EE\u307E\u3067\u4FB5\u98DF\u62E1\u5927\uFF08\u3042\u30681\u5DE1\uFF09" : `\u6B21\u306F\u7B2C14\u5DE1\u30672\u5217\u76EE\u307E\u3067\u4FB5\u98DF\u62E1\u5927\uFF08\u3042\u3068${rem}\u5DE1\uFF09`,
        urgent: rem === 1
      };
    }
    if (round < 16) {
      const rem = 16 - round;
      return {
        currentLevel: 1,
        currentLabel: "\u4FB5\u98DF-1\u30FB2\u5217\u76EE",
        currentScope: "2\u5217\u76EE\u307E\u30671\u30C0\u30E1",
        nextRound: 16,
        roundsRemaining: rem,
        nextSummary: "\u7B2C16\u5DE1\u3067\u516815\u30DE\u30B9\u4FB5\u98DF-1(1\u30C0\u30E1)",
        shortText: rem === 1 ? "\u6B21\u306F\u7B2C16\u5DE1\u3067\u5168\u30DE\u30B9\u4FB5\u98DF\u62E1\u5927\uFF08\u3042\u30681\u5DE1\uFF09" : `\u6B21\u306F\u7B2C16\u5DE1\u3067\u5168\u30DE\u30B9\u4FB5\u98DF\u62E1\u5927\uFF08\u3042\u3068${rem}\u5DE1\uFF09`,
        urgent: rem === 1
      };
    }
    if (round < 18) {
      const rem = 18 - round;
      return {
        currentLevel: 1,
        currentLabel: "\u4FB5\u98DF-1\u30FB\u5168\u30DE\u30B9",
        currentScope: "\u5168\u30DE\u30B91\u30C0\u30E1",
        nextRound: 18,
        roundsRemaining: rem,
        nextSummary: "\u7B2C18\u5DE1\u3067\u5168\u30DE\u30B9\u4FB5\u98DF-2(2\u30C0\u30E1\u52A0\u901F)",
        shortText: rem === 1 ? "\u6B21\u306F\u7B2C18\u5DE1\u3067\u5168\u30DE\u30B9\u4FB5\u98DF-2\uFF08\u3042\u30681\u5DE1\uFF09" : `\u6B21\u306F\u7B2C18\u5DE1\u3067\u5168\u30DE\u30B9\u4FB5\u98DF-2\uFF08\u3042\u3068${rem}\u5DE1\uFF09`,
        urgent: rem === 1
      };
    }
    return {
      currentLevel: 2,
      currentLabel: "\u4FB5\u98DF-2\u30FB\u5168\u30DE\u30B9",
      currentScope: "\u5168\u30DE\u30B92\u30C0\u30E1",
      nextRound: null,
      roundsRemaining: null,
      nextSummary: "\u6700\u5927\u4FB5\u98DF\uFF08\u6BCE\u5DE1\u7D42\u4E86\u6642\u30FB\u5168\u30DE\u30B9\u4FB5\u98DF-2\uFF09",
      shortText: "\u6700\u5927\u4FB5\u98DF\uFF08\u4FB5\u98DF-2\uFF09\u767A\u52D5\u4E2D\uFF08\u6BCE\u5DE1\u5168\u30DE\u30B92\u30C0\u30E1\uFF09",
      urgent: true
    };
  }
  function getErosionGaugePercent(round) {
    const clamped = Math.max(0, Math.min(18, round));
    if (clamped <= 12) {
      return clamped / 12 * 52;
    }
    return 52 + (clamped - 12) / 6 * 48;
  }
  function isNewlyScorchedCell(round, x, y) {
    return erosionDamageAt(round, x, y) > erosionDamageAt(round - 1, x, y);
  }
  function getErosionPreviewAt(round, x, y) {
    const cd = getErosionCountdown(round);
    if (cd.nextRound === null || cd.roundsRemaining === null) return null;
    const currentDmg = erosionDamageAt(round, x, y);
    const nextDmg = erosionDamageAt(cd.nextRound, x, y);
    if (nextDmg <= currentDmg) return null;
    return {
      nextRound: cd.nextRound,
      roundsRemaining: cd.roundsRemaining,
      nextDamage: nextDmg,
      imminent: cd.roundsRemaining === 1,
      isEscalation: currentDmg > 0 && nextDmg === 2
    };
  }
  function moveDestinations(state, u) {
    if (u.moveLock > 0 || u.hp <= 0) return [];
    const fmt = getMatchFormat(state);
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
        if (inBoard(x, y, fmt) && !unitAt(state, x, y)) {
          out.push({ x, y });
        }
      }
    } else if (moveType === "warp") {
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
          if (!unitAt(state, x, y) && !(x === u.x && y === u.y)) {
            out.push({ x, y });
          }
        }
      }
    } else if (moveType === "jump") {
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
          if (manhattan(u, { x, y }) === 2 && !unitAt(state, x, y)) {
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
  function isChougouBlockedAt(state, side, x, y) {
    return aliveUnits(state, otherSide(side)).some(
      (f) => f.cardId === "hard_rice" && !isPassiveDisabled(f) && manhattan({ x, y }, f) === 1
    );
  }
  function isChougouActiveAt(state, u, x, y) {
    if (u.hp <= 0) return false;
    if (u.sealed > 0 || (u.buffSealed ?? 0) > 0) return false;
    if (isChougouBlockedAt(state, u.side, x, y)) return false;
    return aliveUnits(state, u.side).some(
      (a) => a.uid !== u.uid && manhattan({ x, y }, a) === 1
    );
  }
  function isChougouActive(state, u) {
    return isChougouActiveAt(state, u, u.x, u.y);
  }
  function hasAdjacentTurmericAt(state, u, x, y) {
    return aliveUnits(state, u.side).some(
      (a) => a.uid !== u.uid && a.cardId === "turmeric" && manhattan({ x, y }, a) === 1
    );
  }
  function getChougouDamageBonusAt(state, u, x, y) {
    return aliveUnits(state, u.side).some(
      (a) => a.uid !== u.uid && a.cardId === "turmeric" && !isPassiveDisabled(a) && manhattan({ x, y }, a) === 1
    ) ? 1 : 0;
  }
  function hasAdjacentBurntOnion(state, u) {
    return aliveUnits(state, u.side).some(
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
  function isComboBlockedForSide(state, side) {
    if (state.turnSide === side) {
      return Boolean(state.comboBlockedActive?.[side]);
    }
    return Boolean(state.comboBlockedNext?.[side]);
  }
  function isComboTriggered(state, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0) return false;
    if (attacker.side === target.side) return false;
    if (!isComboCard(attacker.cardId)) return false;
    if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
    if (isComboBlockedForSide(state, attacker.side)) return false;
    const link = state.comboState?.[attacker.side];
    if (!link) return false;
    if (link.initiatorUid === attacker.uid) return false;
    return link.targetUids.includes(target.uid);
  }
  function isComboBlockedByCrow(state, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0) return false;
    if (attacker.side === target.side) return false;
    if (!isComboCard(attacker.cardId)) return false;
    if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
    if (!isComboBlockedForSide(state, attacker.side)) return false;
    const link = state.comboState?.[attacker.side];
    if (!link) return false;
    if (link.initiatorUid === attacker.uid) return false;
    return link.targetUids.includes(target.uid);
  }
  function isComboMarkedTarget(state, bySide, targetUid) {
    const link = state.comboState?.[bySide];
    if (!link) return false;
    if (!link.targetUids.includes(targetUid)) return false;
    return aliveUnits(state, otherSide(bySide)).some((u) => u.uid === targetUid);
  }
  function getComboFollowUpUnits(state, side) {
    const link = state.comboState?.[side];
    if (!link || isComboBlockedForSide(state, side)) return [];
    return aliveUnits(state, side).filter(
      (u) => u.uid !== link.initiatorUid && isComboCard(u.cardId) && u.sealed === 0 && (u.buffSealed ?? 0) === 0
    );
  }
  function canUnitActiveHitTarget(state, attacker, target) {
    if (attacker.hp <= 0 || target.hp <= 0 || attacker.side === target.side || attacker.sealed > 0) {
      return false;
    }
    const exp03Ver = getExp03RulesVersion(state);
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
          return getUnitActions(state, attacker).some(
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
        return getUnitActions(state, attacker).some(
          (a) => a.type === "ACTIVE" && (a.targetUid === target.uid || a.secondaryTargetUid === target.uid)
        );
    }
  }
  function getUnitActions(state, u) {
    if (u.hp <= 0) return [];
    const acts = [];
    const card = getCard(u.cardId);
    const foes = aliveUnits(state, otherSide(u.side));
    const allies = aliveUnits(state, u.side);
    for (const d of moveDestinations(state, u)) {
      acts.push({
        type: "MOVE",
        uid: u.uid,
        x: d.x,
        y: d.y,
        label: `\u300C${card.name}\u300D\u79FB\u52D5 \u2192 (${d.x + 1},${d.y + 1})`
      });
    }
    if (u.sealed > 0) return acts;
    const fmt = getMatchFormat(state);
    const fc = frontCell(u);
    const frontEnemy = inBoard(fc.x, fc.y, fmt) ? unitAt(state, fc.x, fc.y) : void 0;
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
        for (const d of moveDestinations(state, u)) {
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
            const f = unitAt(state, x, y);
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
        for (const a of aliveUnits(state).filter((other) => other.uid !== u.uid)) {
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
            if (!unitAt(state, x, y) && !state.traps.some((t) => t.x === x && t.y === y)) {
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
        const exp02Ver = getExp02RulesVersion(state);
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
          const chougou = isChougouActive(state, u);
          const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const exp02Ver = getExp02RulesVersion(state);
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const exp02Ver = getExp02RulesVersion(state);
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          const bonusCond = exp02Ver === "v0.2" ? manhattan(u, f) === 1 || isChougouCard(f.cardId) : aliveUnits(state, f.side).some((a) => a.uid !== f.uid && manhattan(f, a) === 1) || isChougouCard(f.cardId);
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
        const exp02Ver = getExp02RulesVersion(state);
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
        const exp02Ver = getExp02RulesVersion(state);
        const startChougou = isChougouActive(state, u);
        const startBonus = startChougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
        for (const d of moveDestinations(state, u)) {
          const chougou = exp02Ver === "v0.2" ? isChougouActiveAt(state, u, d.x, d.y) : startChougou;
          const bonus = chougou ? exp02Ver === "v0.2" ? getChougouDamageBonusAt(state, u, d.x, d.y) : startBonus : 0;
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
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const exp02Ver = getExp02RulesVersion(state);
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const exp02Ver = getExp02RulesVersion(state);
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
        const exp02Ver = getExp02RulesVersion(state);
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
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
            if (!unitAt(state, x, y) && !state.traps.some((t) => t.x === x && t.y === y)) {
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
        const exp02Ver = getExp02RulesVersion(state);
        const chougou = isChougouActive(state, u);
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
        const exp02Ver = getExp02RulesVersion(state);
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
        const exp03Ver = getExp03RulesVersion(state);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          const combo = isComboTriggered(state, u, f);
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
        const exp03Ver = getExp03RulesVersion(state);
        const targets = exp03Ver === "v0.1" ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
        const comboDmg = exp03Ver === "v0.1" ? 2 : 3;
        for (const f of targets) {
          const combo = isComboTriggered(state, u, f);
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
        const exp03Ver = getExp03RulesVersion(state);
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          const combo = isComboTriggered(state, u, f);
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
        const exp03Ver = getExp03RulesVersion(state);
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
        const exp03Ver = getExp03RulesVersion(state);
        const oppLink = state.comboState?.[otherSide(u.side)];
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
        const exp03Ver = getExp03RulesVersion(state);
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
        const exp03Ver = getExp03RulesVersion(state);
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
        for (const d of moveDestinations(state, u)) {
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
        const exp03Ver = getExp03RulesVersion(state);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        const comboDmg = exp03Ver === "v0.1" ? 3 : 4;
        for (const f of targets) {
          const combo = isComboTriggered(state, u, f);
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
        const exp03Ver = getExp03RulesVersion(state);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        const baseDmg = exp03Ver === "v0.1" ? 1 : 2;
        for (const f of targets) {
          const combo = isComboTriggered(state, u, f);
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
            const f = unitAt(state, x, y);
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
        const exp03Ver = getExp03RulesVersion(state);
        const targets = exp03Ver === "v0.1" ? isFrontFoe ? [isFrontFoe] : [] : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of targets) {
          const isSpec = f.moveLock > 0 || exp03Ver === "v0.3" && isComboMarkedTarget(state, u.side, f.uid);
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
  function getDeployDestinations(state, side) {
    if (state.phase !== "battle" || getReserveCards(state, side).length === 0) return [];
    const fmt = getMatchFormat(state);
    const y = backRow(side, fmt);
    const out = [];
    for (let x = 0; x < fmt.boardW; x++) {
      if (!unitAt(state, x, y)) {
        out.push({ x, y });
      }
    }
    return out;
  }
  function getDeployActions(state, side) {
    const reserves = getReserveCards(state, side);
    if (reserves.length === 0) return [];
    const dests = getDeployDestinations(state, side);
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
  function getAllActions(state, side) {
    const acts = [];
    for (const u of aliveUnits(state, side)) {
      acts.push(...getUnitActions(state, u));
    }
    acts.push(...getDeployActions(state, side));
    if (state.passes[side] < 2) {
      acts.push({ type: "PASS", forced: false, label: "\u4EFB\u610F\u30D1\u30B9" });
    }
    if (acts.length === 0) {
      acts.push({ type: "PASS", forced: true, label: "\u5F37\u5236\u30D1\u30B9" });
    }
    return acts;
  }

  // src/engine/reducer.ts
  function cloneState(state) {
    return {
      ...state,
      expansionIds: [...state.expansionIds],
      initialPool: [...state.initialPool],
      pool: [...state.pool],
      picks: { A: [...state.picks.A], B: [...state.picks.B] },
      reserve: { ...state.reserve },
      reserves: state.reserves ? { A: [...state.reserves.A], B: [...state.reserves.B] } : void 0,
      units: state.units.map((u) => ({ ...u })),
      traps: state.traps.map((t) => ({ ...t })),
      passes: { ...state.passes },
      kills: { ...state.kills },
      log: [...state.log],
      lastEvents: [],
      comboState: {
        A: state.comboState?.A ? { ...state.comboState.A, targetUids: [...state.comboState.A.targetUids] } : null,
        B: state.comboState?.B ? { ...state.comboState.B, targetUids: [...state.comboState.B.targetUids] } : null
      },
      comboBlockedActive: {
        A: Boolean(state.comboBlockedActive?.A),
        B: Boolean(state.comboBlockedActive?.B)
      },
      comboBlockedNext: {
        A: Boolean(state.comboBlockedNext?.A),
        B: Boolean(state.comboBlockedNext?.B)
      },
      comboChain: {
        A: state.comboChain?.A ?? 0,
        B: state.comboChain?.B ?? 0
      },
      stats: {
        karaageHits: state.stats?.karaageHits ?? 0,
        nekoHits: state.stats?.nekoHits ?? 0,
        chougouCount: state.stats?.chougouCount ?? 0,
        curryTransformCount: state.stats?.curryTransformCount ?? 0,
        comboCount: state.stats?.comboCount ?? 0,
        comboResetCount: state.stats?.comboResetCount ?? 0,
        comboCrowBlocks: state.stats?.comboCrowBlocks ?? 0,
        comboCounterHits: state.stats?.comboCounterHits ?? 0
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
  function sideName(state, side) {
    if (state.mode === "online") return side === "A" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8";
    if (state.mode === "cpu") return side === "A" ? "\u3042\u306A\u305F" : "CPU";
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
  function reduceGame(state, action) {
    if (action.type === "DRAFT_PICK") {
      if (state.phase !== "draft") return state;
      const idx = state.pool.indexOf(action.cardId);
      if (idx < 0) return state;
      const st2 = cloneState(state);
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
      if (state.phase !== "place" || state.placeTurn !== action.side) return state;
      const fmt2 = getMatchFormat(state);
      const expected = state.picks[action.side];
      if (expected.length !== fmt2.picksPerSide || action.slots.length !== fmt2.boardW) return state;
      const placedEntries = action.slots.map((cardId, x) => ({ cardId, x })).filter((entry) => entry.cardId !== null);
      if (placedEntries.length !== fmt2.initialPlaced) return state;
      const placedSet = /* @__PURE__ */ new Set();
      for (const e of placedEntries) {
        if (placedSet.has(e.cardId) || !expected.includes(e.cardId)) return state;
        placedSet.add(e.cardId);
      }
      const reserveCardIds = expected.filter((id) => !placedSet.has(id));
      if (reserveCardIds.length !== fmt2.reserveCount) return state;
      const reserveCardId = reserveCardIds[0] ?? null;
      const st2 = cloneState(state);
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
    if (state.phase !== "battle" || state.winner || !state.turnSide) return state;
    const currentSide = state.turnSide;
    if (action.type === "MOVE") {
      const origUnit = findUnit(state, action.uid);
      if (!origUnit || origUnit.side !== currentSide) return state;
      const legalMoves = moveDestinations(state, origUnit);
      if (!legalMoves.some((d) => d.x === action.x && d.y === action.y)) {
        return state;
      }
    } else if (action.type === "ACTIVE") {
      const origUnit = findUnit(state, action.uid);
      if (!origUnit || origUnit.side !== currentSide) return state;
      const legalActives = getUnitActions(state, origUnit).filter(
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
      if (!matchesLegal) return state;
    } else if (action.type === "PASS") {
      if (action.forced) {
        const allActs = getAllActions(state, currentSide);
        const isTrulyForced = allActs.length === 1 && allActs[0].type === "PASS" && Boolean(allActs[0].forced);
        if (!isTrulyForced) return state;
      } else if (state.passes[currentSide] >= 2) {
        return state;
      }
    }
    const st = cloneState(state);
    st.log.push(`[R${st.round} ${sideName(st, currentSide)}] ${action.label}`);
    let turnComboTracker = null;
    if (action.type === "MOVE") {
      const u = findUnit(st, action.uid);
      if (!u || u.side !== currentSide) return state;
      moveUnitTo(st, u, action.x, action.y);
    } else if (action.type === "ACTIVE") {
      const u = findUnit(st, action.uid);
      if (!u || u.side !== currentSide) return state;
      turnComboTracker = executeActive(st, action);
    } else if (action.type === "DEPLOY") {
      const fmt2 = getMatchFormat(st);
      const currentReserves = getReserveCards(st, currentSide);
      const resIdx = currentReserves.indexOf(action.cardId);
      const expectedY = backRow(currentSide, fmt2);
      if (resIdx < 0 || action.y !== expectedY || !inBoard(action.x, action.y, fmt2) || unitAt(st, action.x, action.y)) {
        return state;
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
        if (st.passes[currentSide] >= 2) return state;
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
  function reduceGameForSide(state, action, actorSide) {
    if (state.phase === "draft") {
      if (action.type !== "DRAFT_PICK" || state.pickTurn !== actorSide) return state;
      return reduceGame(state, action);
    }
    if (state.phase === "place") {
      if (action.type !== "COMMIT_PLACEMENT" || state.placeTurn !== actorSide || action.side !== actorSide) {
        return state;
      }
      return reduceGame(state, action);
    }
    if (state.phase === "battle") {
      if (state.turnSide !== actorSide || action.type === "DRAFT_PICK" || action.type === "COMMIT_PLACEMENT") {
        return state;
      }
      return reduceGame(state, action);
    }
    return state;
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
  function makeCpuRng(state, salt) {
    let seed = state.rngState ^ state.turnCount * 2654435761 ^ salt | 0;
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
  function canActiveHitPos(state, attacker, destX, destY) {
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
    return canUnitActiveHitTarget(state, attacker, fakeTarget);
  }
  function chooseCpuDraftPick(state) {
    const rand = makeCpuRng(state, 4369 + state.pool.length * 37);
    const myPicks = state.picks[state.pickTurn];
    const oppPicks = state.picks[otherSide(state.pickTurn)];
    const enemyThreats = oppPicks.filter((p) => getCard(p).threat);
    const enemyHasCombo = oppPicks.some((p) => isComboCard(p));
    const myHasCombo = myPicks.some((p) => isComboCard(p));
    const hasChougouPick = myPicks.some((p) => isChougouCard(p));
    const hasTurmericRice = myPicks.includes("turmeric_rice");
    const hasTurmeric = myPicks.includes("turmeric");
    const scored = state.pool.map((id) => {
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
  function chooseCpuPlacement(state, side, difficulty = "normal") {
    const rand = makeCpuRng(state, 8738 + (side === "A" ? 1 : 2));
    const picks = [...state.picks[side]];
    const enemy = aliveUnits(state, otherSide(side));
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
  function scoreDeployAction(state, side, act) {
    const myAlive = aliveUnits(state, side);
    const foes = aliveUnits(state, otherSide(side));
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
      if (state.round <= 1) {
        s -= 2.5;
      } else if (state.round === 2) {
        s += 3.5;
      } else if (state.round <= 4) {
        s += 9.5;
      } else {
        s += 13.5;
      }
      if (anyLow) s += 14;
      else if (anyDamaged) s += 6;
      if ((c.counters || []).some((t) => foes.some((f) => f.cardId === t))) s += 5;
      if (sasakiCenterThreat) s += 16;
      if ((act.cardId === "doctor" || act.cardId === "sweet_lassi" || act.cardId === "coin_stack_spectator") && myAlive.some((u) => u.maxhp - u.hp >= 2)) s += 9;
      if (act.cardId === "sasaki" && state.round >= 2) s += 8;
      const opp = otherSide(side);
      if (state.comboState?.[opp] && (act.cardId === "bgm_only_listener" || act.cardId === "crow_pigeon_turf")) {
        s += 7;
      }
      if (isComboCard(act.cardId) && state.comboState?.[side]) {
        s += 12;
      } else if (isComboCard(act.cardId) && myAlive.some((u) => isComboInitiatorCard(u.cardId))) {
        s += 4;
      }
    }
    if (erosionDamageAt(state.round, act.x, act.y) > 0) {
      s -= myAlive.length <= 1 ? 6 : 14;
    }
    if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
      s -= 40;
    }
    const adjAllies = myAlive.filter((a) => manhattan({ x: act.x, y: act.y }, a) === 1);
    if (adjAllies.length > 0 && !isChougouBlockedAt(state, side, act.x, act.y)) {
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
  function chooseCpuAction(state, side, difficulty = "normal") {
    const rand = makeCpuRng(state, 13107 + state.round * 97);
    const acts = getAllActions(state, side);
    const foes = aliveUnits(state, otherSide(side));
    if (difficulty === "normal") {
      const myAlive2 = aliveUnits(state, side);
      const opp = otherSide(side);
      const oppComboLink = state.comboState?.[opp] ?? null;
      const oppFollowUps = getComboFollowUpUnits(state, opp);
      const myComboUnits = myAlive2.filter((a) => isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0);
      const enemyCrowBlocksNext = foes.some(
        (f) => f.cardId === "crow_pigeon_turf" && !isPassiveDisabled(f)
      );
      let best = acts[0];
      let bestScore = -1e9;
      for (const act of acts) {
        let s = rand() * 3;
        if (act.type === "MOVE") {
          const u = state.units.find((unit) => unit.uid === act.uid);
          s -= Math.abs(act.y - CENTER_ROW) * 2;
          if (erosionDamageAt(state.round, act.x, act.y) > 0) s -= 12;
          if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) s -= 28;
          if (u.cardId === "sasaki" && act.y === CENTER_ROW) s += 25;
          if (u.cardId === "ham" && foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)) {
            s += 6;
          }
          if (oppComboLink && oppComboLink.targetUids.includes(u.uid) && oppFollowUps.length > 0) {
            const currentlyInDanger = oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, u));
            const destInDanger = oppFollowUps.some((f) => canActiveHitPos(state, f, act.x, act.y));
            if (currentlyInDanger && !destInDanger) {
              s += 28;
              if (u.hp <= 4 || getCard(u.cardId).threat) s += 10;
              if (u.cardId === "crouching_mp" && !isPassiveDisabled(u)) s -= 12;
            } else if (!currentlyInDanger && destInDanger) {
              s -= 18;
            }
          }
          if (isComboCard(u.cardId) && state.comboState?.[side] && state.comboState[side].initiatorUid !== u.uid && !isComboBlockedForSide(state, side)) {
            const markedFoes = foes.filter((f) => state.comboState[side].targetUids.includes(f.uid));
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
          const destBlocked = isChougouBlockedAt(state, side, act.x, act.y);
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
          if (selfNeedsChougou && isChougouBlockedAt(state, side, u.x, u.y) && !destBlocked) {
            s += 6;
          }
          if (u.cardId === "hard_rice") {
            if (foes.some((f) => isChougouCard(f.cardId) && !f.isCurry && manhattan({ x: act.x, y: act.y }, f) === 1)) {
              s += 9;
            }
          }
        } else if (act.type === "ACTIVE") {
          const u = state.units.find((unit) => unit.uid === act.uid);
          const t = act.targetUid ? state.units.find((unit) => unit.uid === act.targetUid) : void 0;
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
            if (isChougouActive(state, u)) {
              s += 28;
              if (hasAdjacentTurmericAt(state, u, u.x, u.y)) s += 10;
            } else if (t && t.hp > 1) {
              s -= 7;
            }
          } else if (u.cardId === "spicy_thali" && isChougouActive(state, u) && t) {
            const hitCount = foes.filter((f) => f.y === t.y).length;
            const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 10 : 0;
            s += turmericBonus + Math.max(0, hitCount - 1) * 20;
          } else if (u.cardId === "empty_retort" && act.x !== void 0 && act.y !== void 0) {
            if (isChougouActive(state, u)) s += 16;
            if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
          } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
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
          const effectiveTarget = u.cardId === "lever_mash_time" && act.secondaryTargetUid ? state.units.find((unit) => unit.uid === act.secondaryTargetUid) : t;
          if (u.cardId === "coin_stack_spectator") {
            s += 6;
          }
          if (u.cardId === "lever_mash_time") {
            if (effectiveTarget && effectiveTarget.side !== side) {
              s += 10;
              if (effectiveTarget.hp <= 1) s += 24;
            } else {
              if (t && oppComboLink && oppComboLink.targetUids.includes(t.uid) && oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, t))) {
                s += 18;
              } else {
                s -= 6;
              }
            }
          }
          if (t && t.side !== side && isComboTriggered(state, u, t)) {
            s += 26;
            if (u.cardId === "onomatopoeia_gamer" || u.cardId === "one_frame_chance") s += 10;
            else if (u.cardId === "forgotten_combo_finger") s += 10;
            else if (u.cardId === "yukkuri_fast") s += 8;
            if (t.cardId === "crouching_mp" && !isPassiveDisabled(t)) {
              if (u.hp <= 2 && t.hp > 4) s -= 24;
              else s -= 11;
            }
          }
          if (effectiveTarget && effectiveTarget.side !== side && !isComboTriggered(state, u, effectiveTarget) && !isComboBlockedForSide(state, side)) {
            const otherComboAllies = myComboUnits.filter((a) => a.uid !== u.uid);
            const hasReserveCombo = Boolean(state.reserve[side] && isComboCard(state.reserve[side]));
            if (otherComboAllies.length > 0 || hasReserveCombo) {
              const isTargetCrow = effectiveTarget.cardId === "crow_pigeon_turf" && !isPassiveDisabled(effectiveTarget);
              const inAllyFollowUpRange = otherComboAllies.some((a) => canUnitActiveHitTarget(state, a, effectiveTarget));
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
                return ally ? oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, ally)) : false;
              });
              s += anyAllyInDanger ? 40 : 24;
            }
          }
          if (t && t.side !== side && oppComboLink && oppFollowUps.some((f) => f.uid === t.uid)) {
            const threatensMarked = oppComboLink.targetUids.some((uid) => {
              const ally = myAlive2.find((a) => a.uid === uid);
              return ally ? canUnitActiveHitTarget(state, t, ally) : false;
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
            if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
          }
        } else if (act.type === "DEPLOY") {
          s += scoreDeployAction(state, side, act);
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
    const myAlive = aliveUnits(state, side);
    const myAliveCount = myAlive.length;
    const scored = nonPass.map((act) => {
      let tactical = 0;
      if (act.type === "MOVE") {
        const u = state.units.find((unit) => unit.uid === act.uid);
        tactical -= Math.abs(act.y - CENTER_ROW) * 2 * profile.tacticalWeight;
        if (erosionDamageAt(state.round, act.x, act.y) > 0) {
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
        if (destAdjAllies.length > 0 && !isChougouBlockedAt(state, side, act.x, act.y) && (isFormationPartner(u.cardId) && !u.isCurry || destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry))) {
          tactical += 7 * profile.signatureWeight;
          if (u.cardId === "turmeric_rice" && !u.isCurry || destAdjAllies.some(
            (a) => a.cardId === "second_day_pot" || a.cardId === "turmeric_rice" && !a.isCurry
          )) {
            tactical += 6 * profile.signatureWeight;
          }
        }
      } else if (act.type === "ACTIVE") {
        const u = state.units.find((unit) => unit.uid === act.uid);
        const t = act.targetUid ? state.units.find((unit) => unit.uid === act.targetUid) : void 0;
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
        if (u.cardId === "turmeric_rice" && !u.isCurry && isChougouActive(state, u)) {
          tactical += 24 * profile.signatureWeight;
        } else if (u.cardId === "spicy_thali" && isChougouActive(state, u) && t) {
          const hitCount = foes.filter((f) => f.y === t.y).length;
          const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 8 : 0;
          tactical += (turmericBonus + Math.max(0, hitCount - 1) * 14) * profile.signatureWeight;
        } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
          tactical += 9 * profile.signatureWeight;
        } else if (u.cardId === "sweet_lassi") {
          tactical += 6 * profile.tacticalWeight;
        }
      } else if (act.type === "DEPLOY") {
        const baseDeploy = scoreDeployAction(state, side, act);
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

  // src/engine/arcade.ts
  var ARCADE_PERSONAS = [
    {
      id: "melee",
      name: "\u8FD1\u63A5\u6D3E",
      styleTitle: "\u8FD1\u63A5\u30B4\u30EA\u62BC\u3057",
      hint: "\u9AD8\u706B\u529B\u3068\u7A81\u9032\u672D\u3092\u597D\u307F\u3001\u4E2D\u592E\u3078\u8E0F\u307F\u8FBC\u3093\u3067\u6B63\u9762\u7A81\u7834\u3092\u72D9\u3046\u3002",
      badgeChar: "\u653B"
    },
    {
      id: "special",
      name: "\u7279\u6B8A\u6D3E",
      styleTitle: "\u7279\u6B8A\u52DD\u5229\u30FB\u5909\u8EAB\u72D9\u3044",
      hint: "\u4F50\u3005\u6728\u306E\u4E2D\u592E\u5236\u5727\u3084\u30AB\u30EC\u30FC\u5909\u8EAB\u30FB\u30C1\u30E3\u30FC\u30B8\u7832\u3092\u6700\u512A\u5148\u3067\u901A\u3059\u3002",
      badgeChar: "\u5947"
    },
    {
      id: "formation",
      name: "\u8ABF\u5408\u6D3E",
      styleTitle: "\u8ABF\u5408\u30FB\u96A3\u63A5\u91CD\u8996",
      hint: "\u5473\u65B9\u540C\u58EB\u306E\u96A3\u63A5\u9663\u5F62\u3092\u56FA\u3081\u3001\u8ABF\u5408\u5F37\u5316\u3084\u56DE\u5FA9\u306E\u9023\u9396\u3067\u62BC\u3059\u3002",
      badgeChar: "\u8ABF"
    },
    {
      id: "control",
      name: "\u6301\u4E45\u6D3E",
      styleTitle: "\u9632\u5FA1\u30FB\u4FB5\u98DF\u5F85\u3061",
      hint: "\u7F60\u30FB\u62BC\u3057\u51FA\u3057\u30FB\u56DE\u5FA9\u30FB\u8EFD\u6E1B\u58C1\u3092\u99C6\u4F7F\u3057\u3001\u7D42\u76E4\u306E\u4FB5\u98DF\u6226\u3078\u8A98\u3046\u3002",
      badgeChar: "\u5B88"
    },
    {
      id: "counter",
      name: "\u5BFE\u7B56\u6D3E",
      styleTitle: "\u5BFE\u7B56\u30D4\u30C3\u30AF\u91CD\u8996",
      hint: "\u3053\u3061\u3089\u306E\u7DE8\u6210\u3092\u898B\u3066\u7279\u52B9\u30FB\u5C01\u3058\u30FB\u5D29\u3057\u672D\u3092\u7684\u78BA\u306B\u5DEE\u3057\u8FBC\u3080\u3002",
      badgeChar: "\u5BFE"
    },
    {
      id: "threat",
      name: "\u8981\u6CE8\u610F\u6D3E",
      styleTitle: "\u8981\u6CE8\u610F\u504F\u91CD",
      hint: "\u8981\u6CE8\u610F\u672D\u3092\u6700\u512A\u5148\u3067\u78BA\u4FDD\u3057\u3001\u5727\u5012\u7684\u306A\u5358\u4F53\u6027\u80FD\u3067\u62BC\u3057\u5207\u308B\u3002",
      badgeChar: "\u8B66"
    }
  ];
  var ARCADE_TIERS = [
    { tier: 1, rankName: "\u898B\u7FD2\u3044", bandLabel: "\u5E8F\u76E4", stageRangeLabel: "1\u6226\u76EE" },
    { tier: 2, rankName: "\u756A\u982D", bandLabel: "\u5E8F\u76E4\u301C\u4E2D\u76E4", stageRangeLabel: "2\u6226\u76EE" },
    { tier: 3, rankName: "\u4E2D\u5805", bandLabel: "\u4E2D\u76E4", stageRangeLabel: "3\u301C4\u6226\u76EE" },
    { tier: 4, rankName: "\u5927\u95A2", bandLabel: "\u7D42\u76E4", stageRangeLabel: "5\u301C6\u6226\u76EE" },
    { tier: 5, rankName: "\u6A2A\u7DB1", bandLabel: "\u6700\u5965", stageRangeLabel: "7\u6226\u76EE\u301C" }
  ];
  function getArcadeTierMeta(tier) {
    return ARCADE_TIERS.find((t) => t.tier === tier) ?? ARCADE_TIERS[0];
  }
  function getTierForStage(stage) {
    if (stage <= 1) return 1;
    if (stage === 2) return 2;
    if (stage <= 4) return 3;
    if (stage <= 6) return 4;
    return 5;
  }
  function getBanzukeRankForStreak(streak) {
    if (streak <= 0) return "\u524D\u76F8\u64B2";
    if (streak === 1) return "\u5E8F\u30CE\u53E3";
    if (streak === 2) return "\u5E8F\u4E8C\u6BB5";
    if (streak === 3) return "\u4E09\u6BB5\u76EE";
    if (streak === 4) return "\u5E55\u4E0B";
    if (streak === 5) return "\u5341\u4E21";
    if (streak === 6) return "\u524D\u982D";
    if (streak === 7) return "\u5C0F\u7D50";
    if (streak === 8) return "\u95A2\u8107";
    if (streak === 9) return "\u5927\u95A2";
    return "\u6A2A\u7DB1";
  }
  function formatArcadeDate(d = /* @__PURE__ */ new Date()) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd}`;
  }
  function formatArcadeExpansionCompact(ids) {
    const norm = normalizeExpansionIds(ids);
    const allRegistered = getRegisteredExpansionIds();
    if (norm.length >= 3 && norm.length === allRegistered.length) {
      return `\u5168${norm.length}\u5F3E`;
    }
    const labels = norm.map((id) => {
      const slot = EXPANSION_SLOTS.find((s) => s.id === id);
      if (slot) return slot.shortName.replace(/編$/, "");
      try {
        return getExpansion(id).name;
      } catch {
        return id;
      }
    });
    return labels.join("\uFF0B");
  }
  function deterministicShuffle(items, seed) {
    const arr = [...items];
    let s = seed | 0;
    for (let i = arr.length - 1; i > 0; i--) {
      const [val, next] = nextRandom(s);
      s = next;
      const j = Math.floor(val * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function sameExpansionSet(a, b) {
    if (!b || a.length !== b.length) return false;
    return a.every((id, idx) => id === b[idx]);
  }
  function generateArcadeStageExpansions(stage, runSeed, prevExpansionIds, registeredIdsOverride) {
    const registered = registeredIdsOverride && registeredIdsOverride.length > 0 ? [...registeredIdsOverride] : getRegisteredExpansionIds();
    const n = registered.length;
    if (n <= 1) {
      return { expansionIds: [registered[0] ?? "exp01"], kind: "single" };
    }
    const singlesOrder = deterministicShuffle(registered, runSeed ^ 1103515245);
    const allSet = normalizeExpansionIds(registered);
    const pairSets = [];
    if (n >= 3) {
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          pairSets.push(normalizeExpansionIds([registered[i], registered[j]]));
        }
      }
    }
    const shuffledPairs = deterministicShuffle(pairSets, runSeed ^ 668265261);
    const pickNonRepeating = (candidates) => {
      for (const c of candidates) {
        if (!sameExpansionSet(c, prevExpansionIds)) return c;
      }
      return candidates[0];
    };
    let chosen;
    if (stage <= 1) {
      chosen = [singlesOrder[0]];
    } else if (stage === 2) {
      chosen = pickNonRepeating(singlesOrder.slice(1).map((id) => [id]).concat([[singlesOrder[0]]]));
    } else if (n === 2) {
      if (stage % 2 === 1) {
        chosen = allSet;
      } else {
        const idx = Math.floor(stage / 2 - 1) % n;
        const orderedSingles = [
          [singlesOrder[idx]],
          [singlesOrder[(idx + 1) % n]]
        ];
        chosen = pickNonRepeating(orderedSingles);
      }
    } else {
      if (stage <= 4) {
        const idx = (stage - 3) % shuffledPairs.length;
        const rotated = [...shuffledPairs.slice(idx), ...shuffledPairs.slice(0, idx)];
        chosen = pickNonRepeating(rotated);
      } else if (stage % 2 === 1) {
        chosen = allSet;
      } else {
        const idx = (Math.floor(stage / 2) - 1) % shuffledPairs.length;
        const rotated = [...shuffledPairs.slice(idx), ...shuffledPairs.slice(0, idx)];
        chosen = pickNonRepeating(rotated);
      }
    }
    const normalized = normalizeExpansionIds(chosen);
    const kind = normalized.length >= n ? "all" : normalized.length > 1 ? "mixed" : "single";
    return { expansionIds: normalized, kind };
  }
  function chooseArcadeStagePersona(stage, expansionIds, runSeed, prevPersonaId) {
    const hasChougouPool = getCardsForExpansions([...expansionIds]).some(
      (c) => isChougouCard(c.id)
    );
    const eligible = ARCADE_PERSONAS.filter(
      (p) => hasChougouPool ? true : p.id !== "formation"
    );
    const cycleIdx = Math.floor((stage - 1) / eligible.length);
    const shuffled = deterministicShuffle(
      eligible,
      runSeed ^ (cycleIdx + 1) * 2654435761
    );
    const slot = (stage - 1) % shuffled.length;
    let picked = shuffled[slot];
    if (prevPersonaId && picked.id === prevPersonaId && shuffled.length > 1) {
      picked = shuffled[(slot + 1) % shuffled.length];
    }
    return picked;
  }
  function generateArcadeStageConfig(stage, runSeed, prevStage, registeredIdsOverride) {
    const { expansionIds, kind } = generateArcadeStageExpansions(
      stage,
      runSeed,
      prevStage?.expansionIds,
      registeredIdsOverride
    );
    const persona = chooseArcadeStagePersona(
      stage,
      expansionIds,
      runSeed,
      prevStage?.persona.id
    );
    const tier = getArcadeTierMeta(getTierForStage(stage));
    const isVariantRule = stage >= 4 && stage % 4 === 0;
    const killsToWin = isVariantRule ? 2 : 3;
    const matchSeed = (runSeed ^ stage * 2246822507 ^ 324508639) >>> 0;
    return {
      stage,
      expansionIds,
      expansionKind: kind,
      expansionLabel: formatActiveExpansionsSummary(expansionIds),
      expansionShortLabel: formatArcadeExpansionCompact(expansionIds),
      persona,
      tier,
      lottery: "competitive",
      killsToWin,
      isVariantRule,
      matchSeed: matchSeed || 1
    };
  }
  function createArcadeRun(prevBestStreak, seedOverride, nowDate = /* @__PURE__ */ new Date()) {
    const runSeed = seedOverride ?? makeSeed();
    const stageConfig = generateArcadeStageConfig(1, runSeed, null);
    return {
      runId: `arc_${runSeed.toString(36)}_${Date.now().toString(36)}`,
      runSeed,
      dateStr: formatArcadeDate(nowDate),
      currentStage: 1,
      streak: 0,
      stageConfig,
      history: [],
      status: "prematch",
      endReason: null,
      isNewBest: false,
      prevBestStreak
    };
  }
  function recordArcadeMatchResult(run, finishedState) {
    const cfg = run.stageConfig;
    const result = finishedState.winner === "A" ? "win" : finishedState.winner === "B" ? "lose" : "draw";
    const rec = {
      stage: cfg.stage,
      expansionIds: [...cfg.expansionIds],
      expansionShortLabel: cfg.expansionShortLabel,
      expansionKind: cfg.expansionKind,
      personaId: cfg.persona.id,
      personaName: cfg.persona.name,
      personaBadgeChar: cfg.persona.badgeChar,
      tier: cfg.tier.tier,
      tierName: cfg.tier.rankName,
      killsToWin: cfg.killsToWin,
      result,
      rounds: finishedState.round,
      turns: finishedState.turnCount,
      winReason: finishedState.winReason,
      playerPicks: [...finishedState.picks.A],
      cpuPicks: [...finishedState.picks.B]
    };
    const nextHistory = [...run.history, rec];
    if (result === "win") {
      const nextStreak = run.streak + 1;
      const nextStage = cfg.stage + 1;
      const nextStageConfig = generateArcadeStageConfig(nextStage, run.runSeed, cfg);
      return {
        ...run,
        streak: nextStreak,
        currentStage: nextStage,
        stageConfig: nextStageConfig,
        history: nextHistory,
        status: "prematch",
        endReason: null,
        isNewBest: nextStreak > run.prevBestStreak
      };
    }
    return {
      ...run,
      history: nextHistory,
      status: "ended",
      endReason: result === "draw" ? "draw" : "lose",
      isNewBest: run.streak > run.prevBestStreak
    };
  }
  function updateArcadeBestRecord(best, run) {
    const reachedStage = run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
    const improvedStreak = run.streak > best.bestStreak;
    const improvedStage = run.streak === best.bestStreak && reachedStage > best.bestStage;
    return {
      bestStreak: improvedStreak ? run.streak : best.bestStreak,
      bestStage: improvedStreak || improvedStage ? reachedStage : best.bestStage,
      bestDate: improvedStreak || improvedStage ? run.dateStr : best.bestDate,
      totalRuns: best.totalRuns + 1
    };
  }

  // src/engine/arcadeCpu.ts
  var ARCADE_TIER_PARAMS = {
    // Tier 1 (見習い・1戦目): target player(normal CPU) win rate ~88-92%
    1: {
      draftNoise: 20,
      draftSkillWeight: 0.45,
      draftDenyWeight: 0,
      placeNoise: 12,
      placeRandomChance: 0.58,
      randomActionChance: 0.34,
      blunderChance: 0.34,
      hesitateActiveChance: 0.34,
      tacticalWeight: 0.38,
      personaWeight: 0.75,
      actionNoise: 15,
      lookaheadWeight: 0,
      lookaheadTopK: 0,
      checkEnemyDanger: false
    },
    // Tier 2 (番頭・2戦目): target player(normal CPU) win rate ~76-82%
    2: {
      draftNoise: 12,
      draftSkillWeight: 0.72,
      draftDenyWeight: 0.12,
      placeNoise: 8,
      placeRandomChance: 0.25,
      randomActionChance: 0.2,
      blunderChance: 0.19,
      hesitateActiveChance: 0.18,
      tacticalWeight: 0.65,
      personaWeight: 0.88,
      actionNoise: 10.5,
      lookaheadWeight: 0,
      lookaheadTopK: 0,
      checkEnemyDanger: false
    },
    // Tier 3 (中堅・3〜4戦目): target player(normal CPU) win rate ~62-70%
    3: {
      draftNoise: 6.5,
      draftSkillWeight: 0.95,
      draftDenyWeight: 0.3,
      placeNoise: 4.5,
      placeRandomChance: 0.05,
      randomActionChance: 0.08,
      blunderChance: 0.08,
      hesitateActiveChance: 0.06,
      tacticalWeight: 0.9,
      personaWeight: 1,
      actionNoise: 6.5,
      lookaheadWeight: 0.12,
      lookaheadTopK: 4,
      checkEnemyDanger: false
    },
    // Tier 4 (大関・5〜6戦目): target player(normal CPU) win rate ~50-56%
    4: {
      draftNoise: 4,
      draftSkillWeight: 1.05,
      draftDenyWeight: 0.45,
      placeNoise: 3,
      placeRandomChance: 0,
      randomActionChance: 0.035,
      blunderChance: 0.035,
      hesitateActiveChance: 0.02,
      tacticalWeight: 1,
      personaWeight: 1,
      actionNoise: 4.8,
      lookaheadWeight: 0.38,
      lookaheadTopK: 6,
      checkEnemyDanger: false
    },
    // Tier 5 (横綱・7戦目〜): target player(normal CPU) win rate ~42-48% (strong but beatable by humans!)
    5: {
      draftNoise: 2.8,
      draftSkillWeight: 1.15,
      draftDenyWeight: 0.65,
      placeNoise: 2.2,
      placeRandomChance: 0,
      randomActionChance: 0.02,
      blunderChance: 0.02,
      hesitateActiveChance: 0,
      tacticalWeight: 1.05,
      personaWeight: 1,
      actionNoise: 3.8,
      lookaheadWeight: 0.7,
      lookaheadTopK: 10,
      checkEnemyDanger: true
    }
  };
  function makeArcadeRng(state, salt) {
    let seed = state.rngState ^ state.turnCount * 2654435761 ^ salt | 0;
    return () => {
      const [val, next] = nextRandom(seed);
      seed = next;
      return val;
    };
  }
  function isFormationPartner2(cardId) {
    return isChougouCard(cardId) || cardId === "turmeric" || cardId === "burnt_onion";
  }
  function hasKeyword(c, kw) {
    return (c.keywords ?? []).includes(kw);
  }
  function isMeleeCard(c) {
    if (c.id === "karaage" || c.id === "neko" || c.id === "dangan" || c.id === "maap" || c.id === "spice_100" || c.id === "empty_retort" || c.id === "garam_masala" || c.id === "wrong_ratio" || c.id === "hard_rice" || c.id === "spicy_thali" || c.id === "onomatopoeia_gamer" || c.id === "forgotten_combo_finger" || c.id === "misunderstood_okizeme" || c.id === "jab_spam_man" || c.id === "one_frame_chance" || c.id === "crouching_mp") {
      return true;
    }
    return (c.move === "orth" || c.move === "jump") && (c.hp >= 5 || hasKeyword(c, "\u7A81\u9032"));
  }
  function isSpecialCard(c) {
    return c.id === "sasaki" || c.id === "turmeric_rice" || c.id === "turmeric" || c.id === "ham" || c.id === "taakaku" || c.id === "nafuda" || isComboCard(c.id) || hasKeyword(c, "\u7279\u6B8A\u52DD\u5229") || hasKeyword(c, "\u5909\u8EAB") || hasKeyword(c, "\u30C1\u30E3\u30FC\u30B8") || hasKeyword(c, "\u9023\u7E4B");
  }
  function isControlCard(c) {
    return c.id === "ori" || c.id === "school_corridor" || c.id === "celebu" || c.id === "kekkai" || c.id === "ishi" || c.id === "doctor" || c.id === "sweet_lassi" || c.id === "burnt_onion" || c.id === "taakaku" || c.id === "big_naan" || c.id === "second_day_pot" || c.id === "instant_coffee" || c.id === "fukujinzuke" || c.id === "kisei" || c.id === "crow_pigeon_turf" || c.id === "bgm_only_listener" || c.id === "cabinet_ashtray" || c.id === "chair_scrape_sound" || c.id === "coin_stack_spectator" || c.move === "none" || hasKeyword(c, "\u7F60") || hasKeyword(c, "\u62BC\u3057\u51FA\u3057") || hasKeyword(c, "\u56DE\u5FA9") || hasKeyword(c, "\u5C01\u3058") || hasKeyword(c, "\u79FB\u52D5\u4E0D\u53EF");
  }
  function isCounterCard(c) {
    return c.counters && c.counters.length > 0 || hasKeyword(c, "\u5C01\u3058") || hasKeyword(c, "\u7279\u52B9");
  }
  function personaDraftScore(c, persona, myPicks, enemyPicks, pool) {
    let bonus = 0;
    const enemyThreats = enemyPicks.filter((id) => getCard(id).threat);
    const poolThreats = pool.filter((id) => getCard(id).threat);
    switch (persona) {
      case "melee":
        if (isMeleeCard(c)) bonus += 11;
        if (c.hp >= 5) bonus += 4;
        if (c.id === "karaage" || c.id === "neko" || c.id === "maap" || c.id === "spice_100" || c.id === "garam_masala") {
          bonus += 5;
        }
        if (c.move === "none") bonus -= 6;
        if (c.id === "doctor" || c.id === "sweet_lassi") bonus -= 4;
        break;
      case "special":
        if (c.id === "sasaki" || c.id === "turmeric_rice") bonus += 15;
        else if (c.id === "ham" || c.id === "turmeric") bonus += 10;
        else if (isSpecialCard(c)) bonus += 8;
        if (c.id === "turmeric" && myPicks.includes("turmeric_rice")) bonus += 11;
        if (c.id === "turmeric_rice" && myPicks.includes("turmeric")) bonus += 11;
        if ((c.id === "kekkai" || c.id === "burnt_onion" || c.id === "doctor") && myPicks.some((p) => isSpecialCard(getCard(p)))) {
          bonus += 6;
        }
        break;
      case "formation":
        if (isChougouCard(c.id)) bonus += 12;
        if (c.id === "turmeric" || c.id === "burnt_onion") bonus += 14;
        if (c.id === "turmeric_rice" || c.id === "spicy_thali" || c.id === "second_day_pot") bonus += 7;
        if (c.id === "sweet_lassi" || c.id === "big_naan" || c.id === "kekkai" || c.id === "doctor") bonus += 6;
        if (myPicks.some((p) => isChougouCard(p)) && (c.id === "turmeric" || isChougouCard(c.id))) {
          bonus += 6;
        }
        break;
      case "control":
        if (isControlCard(c)) bonus += 10;
        if (c.id === "ori" || c.id === "school_corridor" || c.id === "celebu" || c.id === "second_day_pot") {
          bonus += 6;
        }
        if (c.id === "doctor" || c.id === "sweet_lassi" || c.id === "kekkai" || c.id === "burnt_onion") {
          bonus += 6;
        }
        if (c.hp >= 5) bonus += 3;
        break;
      case "counter":
        if (isCounterCard(c)) bonus += 9;
        if ((c.counters ?? []).some((t) => enemyPicks.includes(t))) bonus += 16;
        if ((c.counters ?? []).some((t) => enemyThreats.includes(t))) bonus += 10;
        if ((c.counters ?? []).some((t) => poolThreats.includes(t))) bonus += 5;
        if (c.id === "kisei" || c.id === "water_drinker" || c.id === "hard_rice" || c.id === "wani" || c.id === "fukujinzuke") {
          bonus += 4;
        }
        break;
      case "threat":
        if (c.threat) bonus += 24;
        if (c.id === "dangan" || c.id === "garam_masala" || c.id === "soutou" || c.id === "rakkyo") {
          bonus += 6;
        }
        if (c.hp >= 5) bonus += 3;
        break;
    }
    return bonus;
  }
  function chooseArcadeCpuDraftPick(state, profile) {
    const params = ARCADE_TIER_PARAMS[profile.tier];
    const rand = makeArcadeRng(state, 20753 + state.pool.length * 43 + profile.tier * 13);
    const mySide = state.pickTurn;
    const myPicks = state.picks[mySide];
    const enemyPicks = state.picks[otherSide(mySide)];
    const enemyThreats = enemyPicks.filter((p) => getCard(p).threat);
    const hasChougouPick = myPicks.some((p) => isChougouCard(p));
    const hasTurmericRice = myPicks.includes("turmeric_rice");
    const hasTurmeric = myPicks.includes("turmeric");
    const scored = state.pool.map((id) => {
      const c = getCard(id);
      let core = c.hp * 1.4;
      if (c.threat) core += 18;
      if ((c.counters ?? []).some((t) => enemyThreats.includes(t))) core += 7.5;
      if (id === "turmeric" && hasChougouPick) core += 5;
      if (id === "turmeric" && hasTurmericRice) core += 7;
      if (id === "turmeric_rice" && hasTurmeric) core += 7;
      if (id === "hard_rice" && enemyPicks.some((p) => isChougouCard(p))) core += 6;
      if ((id === "rakkyo" || id === "soutou") && enemyPicks.some((p) => getCard(p).hp >= 6 || p === "turmeric_rice")) {
        core += 5;
      }
      let deny = 0;
      if (params.draftDenyWeight > 0) {
        if (id === "turmeric" && enemyPicks.includes("turmeric_rice")) deny += 8;
        if (id === "turmeric_rice" && enemyPicks.includes("turmeric")) deny += 8;
        if ((c.counters ?? []).some((t) => myPicks.includes(t))) deny += 5;
      }
      const pBonus = personaDraftScore(c, profile.persona, myPicks, enemyPicks, state.pool);
      const total = core * params.draftSkillWeight + deny * params.draftDenyWeight + pBonus * params.personaWeight + rand() * params.draftNoise;
      return { id, total };
    });
    scored.sort((a, b) => b.total - a.total);
    return scored[0].id;
  }
  function chooseArcadeCpuPlacement(state, side, profile) {
    const params = ARCADE_TIER_PARAMS[profile.tier];
    const rand = makeArcadeRng(state, 25122 + (side === "A" ? 1 : 2) + profile.tier * 17);
    const picks = [...state.picks[side]];
    const enemy = aliveUnits(state, otherSide(side));
    if (rand() < params.placeRandomChance) {
      const shuffledPicks = [...picks];
      for (let i = shuffledPicks.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [shuffledPicks[i], shuffledPicks[j]] = [shuffledPicks[j], shuffledPicks[i]];
      }
      const cols = [0, 1, 2];
      for (let i = cols.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [cols[i], cols[j]] = [cols[j], cols[i]];
      }
      const slots = [null, null, null];
      slots[cols[0]] = shuffledPicks[0];
      slots[cols[1]] = shuffledPicks[1];
      return slots;
    }
    let bestSlots = [picks[0], picks[1], null];
    let bestScore = -1e9;
    for (let reserveIdx = 0; reserveIdx < 3; reserveIdx++) {
      const reserveId = picks[reserveIdx];
      const starters = picks.filter((_, i) => i !== reserveIdx);
      const pairs = [
        [0, 1],
        [1, 0],
        [0, 2],
        [2, 0],
        [1, 2],
        [2, 1]
      ];
      for (const [c0, c1] of pairs) {
        const slots = [null, null, null];
        slots[c0] = starters[0];
        slots[c1] = starters[1];
        const card0 = getCard(starters[0]);
        const card1 = getCard(starters[1]);
        const resCard = getCard(reserveId);
        let sc = (card0.hp + card1.hp) * 1.1 + rand() * params.placeNoise;
        if (reserveId === "doctor" || reserveId === "sweet_lassi") sc += 5;
        if ((reserveId === "soutou" || reserveId === "rakkyo") && enemy.length > 0 && !enemy.some((u) => u.hp >= 6 || u.cardId === "turmeric_rice")) {
          sc += 4;
        }
        if (resCard.threat) sc -= profile.persona === "threat" ? 9 : 3.5;
        const adjacent = Math.abs(c0 - c1) === 1;
        const wantsAdj = isFormationPartner2(starters[0]) || isFormationPartner2(starters[1]);
        if (adjacent && wantsAdj) {
          sc += profile.persona === "formation" ? 14 : 9;
        }
        if (adjacent && (starters[0] === "turmeric_rice" && starters[1] === "turmeric" || starters[1] === "turmeric_rice" && starters[0] === "turmeric")) {
          sc += profile.persona === "special" || profile.persona === "formation" ? 14 : 8;
        }
        const placements = [
          { cid: starters[0], card: card0, col: c0 },
          { cid: starters[1], card: card1, col: c1 }
        ];
        for (const p of placements) {
          if (p.col === 1 && (p.cid === "sasaki" || p.cid === "second_day_pot" || p.cid === "burnt_onion" || p.cid === "taakaku")) {
            sc += profile.persona === "special" || profile.persona === "control" ? 6 : 3;
          }
          if (profile.persona === "melee" && isMeleeCard(p.card)) sc += 4;
          if (profile.persona === "special" && isSpecialCard(p.card)) sc += 5;
          if (profile.persona === "control" && isControlCard(p.card)) sc += 3.5;
          if (profile.persona === "threat" && p.card.threat) sc += 5;
          const foe = enemy.find((u) => u.x === p.col);
          if (foe) {
            if ((p.card.counters ?? []).includes(foe.cardId)) {
              sc += profile.persona === "counter" ? 15 : 10;
            }
            if (p.card.threat && (getCard(foe.cardId).counters ?? []).includes(p.cid)) {
              sc -= profile.persona === "threat" || profile.persona === "special" ? 13 : 9;
            }
            if (profile.persona === "melee" && isMeleeCard(p.card)) {
              sc += 3;
            }
          }
        }
        if (sc > bestScore) {
          bestScore = sc;
          bestSlots = slots;
        }
      }
    }
    return bestSlots;
  }
  function scoreArcadeDeploy(state, side, act, persona) {
    const myAlive = aliveUnits(state, side);
    const foes = aliveUnits(state, otherSide(side));
    const c = getCard(act.cardId);
    let s = 0;
    if (myAlive.length <= 1) {
      const survivor = myAlive[0];
      s += 46;
      if (survivor && survivor.hp <= 2) s += 30;
      else if (survivor && survivor.hp <= 3) s += 16;
    } else {
      const anyLow = myAlive.some((u) => u.hp <= 2);
      const anyDamaged = myAlive.some((u) => u.hp < u.maxhp);
      const sasakiCenterThreat = foes.some((f) => f.cardId === "sasaki" && f.y === CENTER_ROW) && (c.counters ?? []).includes("sasaki");
      if (state.round <= 1) s -= persona === "melee" || persona === "threat" ? 0 : 2.5;
      else if (state.round === 2) s += persona === "melee" ? 7 : 3.5;
      else if (state.round <= 4) s += 10;
      else s += 14;
      if (anyLow) s += 15;
      else if (anyDamaged) s += 6;
      if ((c.counters ?? []).some((t) => foes.some((f) => f.cardId === t))) {
        s += persona === "counter" ? 11 : 5;
      }
      if (sasakiCenterThreat) s += 18;
      if ((act.cardId === "doctor" || act.cardId === "sweet_lassi" || act.cardId === "coin_stack_spectator") && myAlive.some((u) => u.maxhp - u.hp >= 2)) {
        s += persona === "control" || persona === "formation" ? 13 : 9;
      }
      if (act.cardId === "sasaki" && state.round >= 2) {
        s += persona === "special" ? 14 : 8;
      }
      if (c.threat && persona === "threat") s += 8;
      if (persona === "control" && state.round <= 2 && !anyDamaged) s -= 4;
    }
    if (erosionDamageAt(state.round, act.x, act.y) > 0) {
      s -= myAlive.length <= 1 ? 6 : persona === "control" ? 19 : 14;
    }
    if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
      s -= 42;
    }
    const adjAllies = myAlive.filter((a) => manhattan({ x: act.x, y: act.y }, a) === 1);
    if (adjAllies.length > 0 && !isChougouBlockedAt(state, side, act.x, act.y)) {
      const deployIsChougou = isFormationPartner2(act.cardId);
      const allyIsChougou = adjAllies.some((a) => isFormationPartner2(a.cardId) && !a.isCurry);
      if (deployIsChougou || allyIsChougou) {
        s += persona === "formation" ? 16 : 11;
      }
      if (act.cardId === "turmeric" && adjAllies.some((a) => a.cardId === "turmeric_rice" && !a.isCurry) || act.cardId === "turmeric_rice" && adjAllies.some((a) => a.cardId === "turmeric")) {
        s += persona === "special" || persona === "formation" ? 13 : 8;
      }
    }
    const colFoe = foes.find((f) => f.x === act.x);
    if (colFoe) {
      if ((c.counters ?? []).includes(colFoe.cardId)) s += persona === "counter" ? 8 : 4;
      if (act.cardId === "wani" || act.cardId === "free_naan") s += 3;
      if (act.cardId === "rakkyo" && (colFoe.isCurry || colFoe.hp >= 6)) s += 7;
      if (c.threat && (getCard(colFoe.cardId).counters ?? []).includes(act.cardId)) s -= 6;
    }
    if (act.x === 1) s += 1.5;
    return s;
  }
  function scoreHeuristicAction(state, side, act, persona, tacticalW, personaW) {
    const myAlive = aliveUnits(state, side);
    const foes = aliveUnits(state, otherSide(side));
    let tactical = 0;
    let pMod = 0;
    if (act.type === "MOVE") {
      const u = state.units.find((unit) => unit.uid === act.uid);
      const c = getCard(u.cardId);
      tactical -= Math.abs(act.y - CENTER_ROW) * 2;
      const curErosion = erosionDamageAt(state.round, u.x, u.y);
      const destErosion = erosionDamageAt(state.round, act.x, act.y);
      if (destErosion > 0) tactical -= 13 * destErosion;
      if (curErosion > 0 && destErosion === 0) tactical += 10;
      if (state.round >= 10 && erosionDamageAt(state.round + 2, act.x, act.y) > 0) {
        tactical -= persona === "control" ? 7 : 3;
      }
      if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
        tactical -= 32;
      }
      if (u.cardId === "sasaki" && act.y === CENTER_ROW) {
        tactical += 26;
        if (persona === "special") pMod += 16;
      }
      if (u.cardId === "ham" && foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)) {
        tactical += 6;
        if (persona === "special" || persona === "threat") pMod += 5;
      }
      const curMinDist = foes.reduce((m, f) => Math.min(m, manhattan(u, f)), 99);
      const nextMinDist = foes.reduce((m, f) => Math.min(m, manhattan({ x: act.x, y: act.y }, f)), 99);
      if (persona === "melee") {
        if (nextMinDist < curMinDist) pMod += 7;
        if (nextMinDist === 1) pMod += 6;
      } else if (persona === "control") {
        if (destErosion === 0 && curErosion > 0) pMod += 8;
        if (act.y === CENTER_ROW) pMod += 4;
      }
      const destAdjAllies = myAlive.filter(
        (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1
      );
      const destBlocked = isChougouBlockedAt(state, side, act.x, act.y);
      const selfNeedsChougou = isFormationPartner2(u.cardId) && !u.isCurry;
      const allyNeedsChougou = destAdjAllies.some((a) => isFormationPartner2(a.cardId) && !a.isCurry);
      if (destAdjAllies.length > 0 && !destBlocked && (selfNeedsChougou || allyNeedsChougou)) {
        tactical += 8;
        if (persona === "formation") pMod += 12;
        if (u.cardId === "turmeric_rice" && !u.isCurry || destAdjAllies.some((a) => a.cardId === "second_day_pot" || a.cardId === "turmeric_rice" && !a.isCurry)) {
          tactical += 7;
          if (persona === "special" || persona === "formation") pMod += 8;
        }
        if (u.cardId === "turmeric_rice" && !u.isCurry && destAdjAllies.some((a) => a.cardId === "turmeric") || u.cardId === "turmeric" && destAdjAllies.some((a) => a.cardId === "turmeric_rice" && !a.isCurry)) {
          tactical += 6;
          if (persona === "special" || persona === "formation") pMod += 7;
        }
      }
      if (selfNeedsChougou && isChougouBlockedAt(state, side, u.x, u.y) && !destBlocked) {
        tactical += 6;
      }
      if (u.cardId === "hard_rice") {
        if (foes.some((f) => isChougouCard(f.cardId) && !f.isCurry && manhattan({ x: act.x, y: act.y }, f) === 1)) {
          tactical += 10;
          if (persona === "counter") pMod += 10;
        }
      }
      if (persona === "counter" && (c.counters ?? []).length > 0) {
        const targetFoe = foes.find((f) => (c.counters ?? []).includes(f.cardId));
        if (targetFoe && manhattan({ x: act.x, y: act.y }, targetFoe) < manhattan(u, targetFoe)) {
          pMod += 8;
        }
      }
      if (persona === "threat" && (c.threat || u.isCurry) && nextMinDist < curMinDist) {
        pMod += 5;
      }
    } else if (act.type === "ACTIVE") {
      const u = state.units.find((unit) => unit.uid === act.uid);
      const c = getCard(u.cardId);
      const t = act.targetUid ? state.units.find((unit) => unit.uid === act.targetUid) : void 0;
      if (t && t.side !== side) {
        tactical += 14;
        if (t.hp <= 2) tactical += 30;
        if (getCard(t.cardId).threat || t.isCurry) {
          tactical += 18;
          if (persona === "counter") pMod += 12;
        }
        if (t.cardId === "sasaki" && t.y === CENTER_ROW) {
          tactical += 48;
          if (persona === "counter") pMod += 10;
        }
        if (persona === "melee") pMod += 7;
        if (persona === "threat" && (c.threat || u.isCurry)) pMod += 10;
      } else {
        tactical += 8;
      }
      if (u.cardId === "ham" && !u.charged) {
        tactical += 10;
        if (persona === "special" || persona === "threat") pMod += 11;
      }
      if (u.cardId === "doctor") {
        tactical += 6;
        if (persona === "control" || persona === "formation") pMod += 8;
        if (persona === "melee") pMod -= 4;
      }
      if (u.cardId === "ori" || u.cardId === "school_corridor") {
        if (persona === "control") pMod += 11;
      }
      if (u.cardId === "celebu" || u.cardId === "fukujinzuke" || u.cardId === "second_day_pot") {
        if (persona === "control" && state.round >= 9) pMod += 9;
      }
      if (u.cardId === "turmeric_rice" && !u.isCurry) {
        if (isChougouActive(state, u)) {
          tactical += 30;
          if (hasAdjacentTurmericAt(state, u, u.x, u.y)) tactical += 11;
          if (persona === "special" || persona === "formation" || persona === "threat") pMod += 14;
        } else if (t && t.hp > 1) {
          tactical -= 7;
        }
      } else if (u.cardId === "spicy_thali" && isChougouActive(state, u) && t) {
        const hitCount = foes.filter((f) => f.y === t.y).length;
        const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 10 : 0;
        tactical += turmericBonus + Math.max(0, hitCount - 1) * 20;
        if (hitCount >= 2 && (persona === "formation" || persona === "threat")) pMod += 8;
      } else if (u.cardId === "empty_retort" && act.x !== void 0 && act.y !== void 0) {
        if (isChougouActive(state, u)) {
          tactical += 16;
          if (persona === "formation") pMod += 8;
        }
        if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) tactical -= 32;
      } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
        tactical += 12;
        if (persona === "formation") pMod += 10;
        if (u.cardId === "sweet_lassi") {
          tactical += t && t.hp < t.maxhp ? 6 : 2;
          if (persona === "control" || persona === "formation") pMod += 6;
        }
      } else if (u.cardId === "sweet_lassi") {
        tactical += t && t.hp < t.maxhp ? 6 : 2;
        if (persona === "control" || persona === "formation") pMod += 7;
      } else if (u.cardId === "rakkyo" && t && (t.isCurry || t.hp >= 6)) {
        tactical += 17;
        if (persona === "counter") pMod += 10;
      } else if (u.cardId === "soutou" && t && t.hp >= 6) {
        tactical += 17;
        if (persona === "counter") pMod += 10;
      } else if (u.cardId === "fukujinzuke" && t) {
        if (foes.some((other) => other.uid !== t.uid && manhattan(t, other) === 1) || isChougouCard(t.cardId)) {
          tactical += 10;
          if (persona === "counter") pMod += 9;
        }
      } else if ((u.cardId === "water_drinker" || u.cardId === "kisei") && t) {
        if (isFormationPartner2(t.cardId) || t.cardId === "hard_rice" || t.charged || t.cardId === "sasaki" || isComboCard(t.cardId)) {
          tactical += 9;
          if (persona === "counter" || persona === "control") pMod += 9;
        }
      }
      const opp = otherSide(side);
      const oppComboLink = state.comboState?.[opp] ?? null;
      const oppFollowUps = getComboFollowUpUnits(state, opp);
      if (t && t.side !== side && isComboTriggered(state, u, t)) {
        tactical += 26;
        if (persona === "melee" || persona === "special" || persona === "threat") pMod += 10;
        if (t.cardId === "crouching_mp" && !isPassiveDisabled(t)) {
          tactical -= u.hp <= 2 ? 22 : 10;
        }
      }
      if (u.cardId === "bgm_only_listener" && oppComboLink) {
        const hasOwnMark = oppComboLink.targetUids.some((uid) => myAlive.some((a) => a.uid === uid));
        if (hasOwnMark) {
          tactical += oppFollowUps.length > 0 ? 34 : 22;
          if (persona === "counter" || persona === "control") pMod += 12;
        }
      }
      if (u.cardId === "dead_button_stick" && t && isComboCard(t.cardId)) {
        tactical += 12;
        if (persona === "counter") pMod += 10;
      }
      if (u.cardId === "failed_throw_tech" && t && t.moveLock > 0) {
        tactical += 12;
      }
      if (u.cardId === "coin_stack_spectator") {
        tactical += 6;
        if (persona === "control" || persona === "formation") pMod += 7;
      }
      if (u.cardId === "lever_mash_time") {
        if (act.secondaryTargetUid) tactical += 11;
        else tactical -= 5;
      }
      if (t && t.side !== side && !isComboTriggered(state, u, t) && !isComboBlockedForSide(state, side)) {
        const otherComboAllies = myAlive.filter(
          (a) => a.uid !== u.uid && isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0
        );
        if (otherComboAllies.length > 0 && !(t.cardId === "crow_pigeon_turf" && !isPassiveDisabled(t)) && otherComboAllies.some((a) => canUnitActiveHitTarget(state, a, t))) {
          tactical += 11;
        }
      }
    } else if (act.type === "DEPLOY") {
      tactical += scoreArcadeDeploy(state, side, act, persona);
    } else {
      tactical -= 12;
    }
    return tactical * tacticalW + pMod * personaW;
  }
  function evaluatePostActionBoard(next, side, persona, checkEnemyDanger) {
    const opp = otherSide(side);
    if (next.winner === side) return 1e3;
    if (next.winner === opp) return -1e3;
    if (next.winner === "draw") return -40;
    const myAlive = aliveUnits(next, side);
    const foeAlive = aliveUnits(next, opp);
    const myRes = next.reserve[side] ? 1 : 0;
    const foeRes = next.reserve[opp] ? 1 : 0;
    let score = 0;
    score += (myAlive.length - foeAlive.length) * 34;
    score += (myRes - foeRes) * 24;
    score += (next.kills[side] - next.kills[opp]) * (next.killsToWin === 2 ? 32 : 20);
    if (myAlive.length === 1 && myRes === 1) {
      const solo = myAlive[0];
      if (solo.hp <= 2) score -= 55;
      else if (solo.hp <= 3) score -= 24;
    }
    if (foeAlive.length === 1 && foeRes === 1 && foeAlive[0].hp <= 2) {
      score += 36;
    }
    const evalUnit = (u, isOwn) => {
      const c = getCard(u.cardId);
      let v = u.hp * 10;
      if (c.threat || u.isCurry) v += 10;
      if (u.isCurry) v += 14;
      if (u.charged) v += 9;
      if (u.sealed > 0) v -= 7;
      if (u.moveLock > 0) v -= 6;
      if (u.cardId === "sasaki") {
        v += u.centerCount * 32;
        if (u.y === CENTER_ROW) v += persona === "special" && isOwn ? 24 : 16;
      }
      const eNow = erosionDamageAt(next.round, u.x, u.y);
      if (eNow > 0) {
        v -= eNow * (u.hp <= eNow ? 26 : 10);
      }
      if (next.round >= 10) {
        const eSoon = erosionDamageAt(next.round + 2, u.x, u.y);
        if (eSoon > 0) v -= eSoon * (persona === "control" && isOwn ? 5 : 2.5);
      }
      v -= Math.abs(u.y - CENTER_ROW) * 1.6;
      if (isFormationPartner2(u.cardId) && !u.isCurry && isChougouActive(next, u)) {
        v += persona === "formation" && isOwn ? 9 : 5;
      }
      return v;
    };
    for (const u of myAlive) score += evalUnit(u, true);
    for (const u of foeAlive) score -= evalUnit(u, false);
    for (const tr of next.traps) {
      score += tr.side === side ? persona === "control" ? 7 : 4 : -4;
    }
    if (checkEnemyDanger && !next.winner && next.turnSide === opp) {
      const enemyActs = getAllActions(next, opp);
      let worstPenalty = 0;
      for (const ea of enemyActs) {
        if (ea.type !== "ACTIVE") continue;
        const afterEnemy = reduceGame(next, ea);
        if (afterEnemy.winner === opp) {
          worstPenalty = Math.max(worstPenalty, 220);
          break;
        }
        const myAfter = aliveUnits(afterEnemy, side).length;
        if (myAfter < myAlive.length) {
          worstPenalty = Math.max(worstPenalty, 26);
        }
      }
      score -= worstPenalty * 0.55;
    }
    return score;
  }
  function chooseArcadeCpuAction(state, side, profile) {
    const params = ARCADE_TIER_PARAMS[profile.tier];
    const rand = makeArcadeRng(
      state,
      29491 + state.round * 101 + profile.tier * 29 + (side === "A" ? 3 : 7)
    );
    const acts = getAllActions(state, side);
    const nonPass = acts.filter((a) => a.type !== "PASS");
    if (nonPass.length === 0) return acts[0];
    const myAliveCount = aliveUnits(state, side).length;
    const scored = nonPass.map((act) => {
      let h = scoreHeuristicAction(
        state,
        side,
        act,
        profile.persona,
        params.tacticalWeight,
        params.personaWeight
      );
      if (act.type === "DEPLOY" && myAliveCount <= 1 && profile.tier >= 2) {
        const baseDeploy = scoreArcadeDeploy(state, side, act, profile.persona);
        h = Math.max(h, baseDeploy * 0.9);
      }
      return {
        act,
        heuristic: h,
        finalScore: h + rand() * params.actionNoise
      };
    });
    if (myAliveCount <= 1 && profile.tier >= 2) {
      const deploys = scored.filter((item) => item.act.type === "DEPLOY");
      if (deploys.length > 0 && rand() < (profile.tier >= 4 ? 0.92 : 0.78)) {
        deploys.sort((a, b) => b.finalScore - a.finalScore);
        return deploys[0].act;
      }
    }
    if (params.lookaheadWeight > 0 && params.lookaheadTopK > 0) {
      const byHeuristic = [...scored].sort((a, b) => b.heuristic - a.heuristic);
      const evalCount = Math.min(params.lookaheadTopK, byHeuristic.length);
      for (let i = 0; i < evalCount; i++) {
        const item = byHeuristic[i];
        const next = reduceGame(state, item.act);
        const boardVal = evaluatePostActionBoard(
          next,
          side,
          profile.persona,
          params.checkEnemyDanger
        );
        if (next.winner === side) {
          return item.act;
        }
        item.finalScore = item.heuristic * (1 - params.lookaheadWeight * 0.45) + boardVal * params.lookaheadWeight + rand() * params.actionNoise;
      }
    }
    const roll = rand();
    if (roll < params.blunderChance && scored.length > 1) {
      const byAsc = [...scored].sort((a, b) => a.heuristic - b.heuristic);
      const weakPool = Math.max(1, Math.ceil(byAsc.length * 0.5));
      return byAsc[Math.floor(rand() * weakPool)].act;
    }
    if (roll < params.blunderChance + params.randomActionChance) {
      return nonPass[Math.floor(rand() * nonPass.length)];
    }
    const moves = scored.filter((item) => item.act.type === "MOVE");
    if (moves.length > 0 && rand() < params.hesitateActiveChance) {
      moves.sort((a, b) => b.finalScore - a.finalScore);
      return moves[0].act;
    }
    scored.sort((a, b) => b.finalScore - a.finalScore);
    return scored[0].act;
  }

  // src/net/onlineSeries.ts
  var ONLINE_PROTOCOL_VERSION = 2;
  function otherOnlineSide(side) {
    return side === "A" ? "B" : "A";
  }
  function normalizeOnlineMatchConfig(raw) {
    const expansionIds = normalizeExpansionIds(raw?.expansionIds);
    const lottery = raw?.lottery === "random" ? "random" : "competitive";
    const killsToWin = raw?.killsToWin === 2 ? 2 : 3;
    const draftFirstPref = raw?.draftFirstPref === "host" || raw?.draftFirstPref === "guest" ? raw.draftFirstPref : "random";
    const matchFormat = raw?.matchFormat === "bo3" ? "bo3" : "bo1";
    return {
      expansionIds,
      lottery,
      killsToWin,
      draftFirstPref,
      matchFormat
    };
  }
  function onlineMatchFormatLabel(format) {
    return format === "bo3" ? "BO3\uFF082\u672C\u5148\u53D6\uFF09" : "1\u672C\u52DD\u8CA0\uFF08BO1\uFF09";
  }
  function validateOnlineCompatibility(params) {
    const localProto = params.localProtocolVersion ?? ONLINE_PROTOCOL_VERSION;
    const remoteVersion = typeof params.remoteVersion === "string" ? params.remoteVersion.trim() : "";
    const remoteProto = typeof params.remoteProtocolVersion === "number" && Number.isFinite(params.remoteProtocolVersion) ? params.remoteProtocolVersion : null;
    const localLabel = params.localRole === "host" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8";
    const remoteLabel = params.localRole === "host" ? "\u30B2\u30B9\u30C8" : "\u30DB\u30B9\u30C8";
    if (!remoteVersion || remoteVersion !== params.localVersion || remoteProto !== localProto) {
      const remoteDesc = remoteVersion ? `${remoteVersion}${remoteProto !== null ? ` (proto v${remoteProto})` : " (\u65E7\u30D7\u30ED\u30C8\u30B3\u30EB)"}` : "\u4E0D\u660E\uFF08\u65E7\u30D0\u30FC\u30B8\u30E7\u30F3\uFF09";
      return {
        ok: false,
        reason: `\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u5BFE\u6226\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\uFF08${localLabel}: ${params.localVersion} (proto v${localProto}) \uFF0F ${remoteLabel}: ${remoteDesc}\uFF09\u3002\u53CC\u65B9\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u6700\u65B0\u7248\u306B\u63C3\u3048\u3066\u304F\u3060\u3055\u3044\u3002`
      };
    }
    if (Array.isArray(params.remoteExpansionIds)) {
      const registered = new Set(getRegisteredExpansionIds());
      const unknown = params.remoteExpansionIds.filter((id) => !registered.has(id));
      if (unknown.length > 0) {
        return {
          ok: false,
          reason: `\u672A\u5BFE\u5FDC\u306E\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\uFF08${unknown.join(", ")}\uFF09\u304C\u542B\u307E\u308C\u3066\u3044\u308B\u305F\u3081\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u6700\u65B0\u7248\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`
        };
      }
      if (params.remoteExpansionIds.length === 0) {
        return {
          ok: false,
          reason: "\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\u8A2D\u5B9A\u304C\u4E0D\u6B63\u306A\u305F\u3081\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002"
        };
      }
    }
    return { ok: true };
  }
  function resolveGame1DraftFirst(pref, randomBit) {
    if (pref === "host") return "A";
    if (pref === "guest") return "B";
    return (Math.abs(Math.floor(randomBit)) & 1) === 0 ? "A" : "B";
  }
  function getDraftFirstForGame(game1DraftFirst, gameNumber) {
    const n = Math.max(1, Math.floor(gameNumber));
    return n % 2 === 1 ? game1DraftFirst : otherOnlineSide(game1DraftFirst);
  }
  function getBattleFirstForGame(game1DraftFirst, gameNumber) {
    return otherOnlineSide(getDraftFirstForGame(game1DraftFirst, gameNumber));
  }
  function createOnlineSeries(params) {
    return {
      seriesId: params.seriesId,
      matchFormat: params.matchFormat,
      winsToClinch: params.matchFormat === "bo3" ? 2 : 1,
      gameNumber: 1,
      scores: { A: 0, B: 0 },
      draws: 0,
      game1DraftFirst: params.game1DraftFirst,
      recordedGameNumber: 0,
      seriesWinner: null
    };
  }
  function cloneOnlineSeries(series) {
    if (!series) return null;
    return {
      ...series,
      scores: { A: series.scores.A, B: series.scores.B }
    };
  }
  function recordSeriesGameResult(series, winner) {
    if (series.recordedGameNumber >= series.gameNumber) {
      return series;
    }
    const nextScores = { A: series.scores.A, B: series.scores.B };
    let nextDraws = series.draws;
    let nextSeriesWinner = series.seriesWinner;
    if (winner === "A" || winner === "B") {
      nextScores[winner] += 1;
      if (nextScores[winner] >= series.winsToClinch) {
        nextSeriesWinner = winner;
      }
    } else {
      nextDraws += 1;
      if (series.matchFormat === "bo1") {
        nextSeriesWinner = "draw";
      }
    }
    return {
      ...series,
      scores: nextScores,
      draws: nextDraws,
      recordedGameNumber: series.gameNumber,
      seriesWinner: nextSeriesWinner
    };
  }
  function advanceSeriesToNextGame(series) {
    if (series.seriesWinner !== null) {
      return series;
    }
    return {
      ...series,
      scores: { A: series.scores.A, B: series.scores.B },
      gameNumber: series.gameNumber + 1
    };
  }
  function formatSeriesScoreFromPerspective(series, localSide2) {
    const oppSide = otherOnlineSide(localSide2);
    const myWins = series.scores[localSide2];
    const oppWins = series.scores[oppSide];
    const compact = `${myWins}-${oppWins}`;
    const withDraws = series.draws > 0 ? `${compact}\uFF08\u5F15\u5206${series.draws}\uFF09` : compact;
    return { myWins, oppWins, compact, withDraws };
  }

  // src/net/peerClient.ts
  var ROOM_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  var PEER_PREFIX = "turnta-room-v1-";
  var PEERJS_CDN_URLS = [
    "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js",
    "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js"
  ];
  function generateRoomCode(length = 6) {
    const bytes = new Uint8Array(length);
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < length; i++) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    let code = "";
    for (let i = 0; i < length; i++) {
      code += ROOM_ALPHABET[bytes[i] % ROOM_ALPHABET.length];
    }
    return code;
  }
  function normalizeRoomCode(raw) {
    const half = raw.replace(
      /[Ａ-Ｚａ-ｚ０-９]/g,
      (ch) => String.fromCharCode(ch.charCodeAt(0) - 65248)
    );
    return half.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  }
  function generateMatchId() {
    return `m_${Date.now().toString(36)}_${generateRoomCode(4)}`;
  }
  function getGlobalPeerCtor() {
    if (typeof window === "undefined") return null;
    const ctor = window.Peer;
    return typeof ctor === "function" ? ctor : null;
  }
  var peerLoadPromise = null;
  function loadScript(url, timeoutMs = 9e3) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        script.remove();
        reject(new Error(`Timeout loading ${url}`));
      }, timeoutMs);
      script.onload = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve();
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        script.remove();
        reject(new Error(`Failed loading ${url}`));
      };
      document.head.appendChild(script);
    });
  }
  async function ensurePeerJsLoaded() {
    const existing = getGlobalPeerCtor();
    if (existing) return existing;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new Error(
        "\u30AA\u30D5\u30E9\u30A4\u30F3\u306E\u305F\u3081\u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u6226\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3059\u308B\u304B\u3001CPU\u5BFE\u6226\u3078\u304A\u623B\u308A\u304F\u3060\u3055\u3044\u3002"
      );
    }
    if (peerLoadPromise) return peerLoadPromise;
    peerLoadPromise = (async () => {
      for (const url of PEERJS_CDN_URLS) {
        try {
          await loadScript(url, 9e3);
          const ctor = getGlobalPeerCtor();
          if (ctor) return ctor;
        } catch {
        }
      }
      throw new Error(
        "PeerJS\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF08\u30AA\u30D5\u30E9\u30A4\u30F3\u307E\u305F\u306FCDN\u969C\u5BB3\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\uFF09\u3002CPU\u5BFE\u6226\u3078\u623B\u3063\u3066\u904A\u3079\u307E\u3059\u3002"
      );
    })();
    try {
      return await peerLoadPromise;
    } catch (err) {
      peerLoadPromise = null;
      throw err;
    }
  }
  function getPeerOptions() {
    const custom = typeof window !== "undefined" ? window.__TURN_TA_PEER_OPTIONS__ : void 0;
    return {
      debug: 0,
      config: {
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" }
        ]
      },
      ...custom ?? {}
    };
  }
  function describePeerError(err) {
    const type = err && typeof err === "object" && "type" in err ? String(err.type) : "";
    switch (type) {
      case "peer-unavailable":
        return "\u6307\u5B9A\u3055\u308C\u305F\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30B3\u30FC\u30C9\u3092\u78BA\u8A8D\u3057\u3066\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
      case "network":
      case "socket-error":
      case "socket-closed":
      case "server-error":
        return "\u30B7\u30B0\u30CA\u30EA\u30F3\u30B0\u30B5\u30FC\u30D0\u30FC\u3078\u306E\u63A5\u7D9A\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3059\u308B\u304B\u3001CPU\u5BFE\u6226\u3078\u304A\u623B\u308A\u304F\u3060\u3055\u3044\u3002";
      case "browser-incompatible":
        return "\u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u306FWebRTC\uFF08P2P\u901A\u4FE1\uFF09\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093\u3002";
      case "webrtc":
        return "\u76F8\u624B\u3068\u306EP2P\u63A5\u7D9A\u3092\u78BA\u7ACB\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08\u30D5\u30A1\u30A4\u30A2\u30A6\u30A9\u30FC\u30EB\u307E\u305F\u306FNAT\u5236\u9650\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\uFF09\u3002";
      case "unavailable-id":
        return "\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\u304C\u91CD\u8907\u3057\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u30EB\u30FC\u30E0\u3092\u4F5C\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      default:
        if (err instanceof Error && err.message) return err.message;
        return "\u901A\u4FE1\u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002\u6642\u9593\u3092\u304A\u3044\u3066\u518D\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
    }
  }
  var PeerRoomClient = class {
    constructor(role, roomCode, callbacks) {
      __publicField(this, "peer", null);
      __publicField(this, "conn", null);
      __publicField(this, "role");
      __publicField(this, "roomCode");
      __publicField(this, "callbacks");
      __publicField(this, "destroyed", false);
      __publicField(this, "heartbeatTimer", null);
      __publicField(this, "connectTimeout", null);
      __publicField(this, "intentionalLeave", false);
      this.role = role;
      this.roomCode = normalizeRoomCode(roomCode);
      this.callbacks = callbacks;
    }
    getRoomCode() {
      return this.roomCode;
    }
    isConnected() {
      return Boolean(this.conn && this.conn.open && !this.destroyed);
    }
    async startHost() {
      const Peer = await ensurePeerJsLoaded();
      if (this.destroyed) return;
      let attempts = 0;
      const openWithRetry = () => new Promise((resolve, reject) => {
        if (this.destroyed) {
          resolve();
          return;
        }
        const peerId = `${PEER_PREFIX}${this.roomCode}`;
        const peer = new Peer(peerId, getPeerOptions());
        this.peer = peer;
        let opened = false;
        const openTimer = window.setTimeout(() => {
          if (!opened && !this.destroyed) {
            try {
              peer.destroy();
            } catch {
            }
            reject(
              new Error(
                "\u30B7\u30B0\u30CA\u30EA\u30F3\u30B0\u30B5\u30FC\u30D0\u30FC\u3078\u306E\u63A5\u7D9A\u304C\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3059\u308B\u304B\u3001CPU\u5BFE\u6226\u3078\u304A\u623B\u308A\u304F\u3060\u3055\u3044\u3002"
              )
            );
          }
        }, 12e3);
        peer.on("open", () => {
          opened = true;
          window.clearTimeout(openTimer);
          if (this.destroyed) return;
          this.callbacks.onRoomReady?.(this.roomCode);
          resolve();
        });
        peer.on("connection", (rawConn) => {
          const incoming = rawConn;
          if (this.destroyed) {
            try {
              incoming.close();
            } catch {
            }
            return;
          }
          if (this.conn && this.conn.open) {
            try {
              incoming.close();
            } catch {
            }
            return;
          }
          this.attachConnection(incoming);
        });
        peer.on("error", (err) => {
          const errType = err && typeof err === "object" && "type" in err ? String(err.type) : "";
          if (!opened) {
            window.clearTimeout(openTimer);
            try {
              peer.destroy();
            } catch {
            }
            if (errType === "unavailable-id" && attempts < 2) {
              attempts++;
              this.roomCode = generateRoomCode(6);
              openWithRetry().then(resolve, reject);
              return;
            }
            reject(new Error(describePeerError(err)));
            return;
          }
          this.callbacks.onError(describePeerError(err));
        });
        peer.on("disconnected", () => {
          if (!this.destroyed && !peer.destroyed) {
            try {
              peer.reconnect();
            } catch {
            }
          }
        });
      });
      await openWithRetry();
    }
    async startGuest() {
      const Peer = await ensurePeerJsLoaded();
      if (this.destroyed) return;
      if (this.roomCode.length < 4) {
        throw new Error("\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\uFF086\u6587\u5B57\u306E\u82F1\u6570\u5B57\uFF09\u3002");
      }
      await new Promise((resolve, reject) => {
        if (this.destroyed) {
          resolve();
          return;
        }
        const peer = new Peer(void 0, getPeerOptions());
        this.peer = peer;
        let settled = false;
        const failOnce = (msg) => {
          if (settled) return;
          settled = true;
          this.clearConnectTimeout();
          reject(new Error(msg));
        };
        this.connectTimeout = window.setTimeout(() => {
          failOnce(
            "\u30EB\u30FC\u30E0\u3078\u306E\u63A5\u7D9A\u304C\u30BF\u30A4\u30E0\u30A2\u30A6\u30C8\u3057\u307E\u3057\u305F\u3002\u30B3\u30FC\u30C9\u304C\u6B63\u3057\u3044\u304B\u3001\u30DB\u30B9\u30C8\u304C\u5F85\u6A5F\u4E2D\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
          );
        }, 12e3);
        peer.on("open", () => {
          if (this.destroyed) return;
          const targetId = `${PEER_PREFIX}${this.roomCode}`;
          const conn = peer.connect(targetId, { reliable: true });
          this.attachConnection(conn, () => {
            if (!settled) {
              settled = true;
              this.clearConnectTimeout();
              resolve();
            }
          });
        });
        peer.on("error", (err) => {
          const msg = describePeerError(err);
          if (!settled) {
            failOnce(msg);
            return;
          }
          this.callbacks.onError(msg);
        });
      });
    }
    attachConnection(conn, onInitialOpen) {
      this.conn = conn;
      let notifiedOpen = false;
      const handleOpen = () => {
        if (this.destroyed || notifiedOpen) return;
        notifiedOpen = true;
        this.startHeartbeat();
        onInitialOpen?.();
        this.callbacks.onPeerConnected();
      };
      if (conn.open) {
        handleOpen();
      } else {
        conn.on("open", handleOpen);
      }
      conn.on("data", (raw) => {
        if (this.destroyed || !raw || typeof raw !== "object") return;
        const msg = raw;
        if (msg.type === "PING") {
          this.send({ type: "PONG", ts: msg.ts });
          return;
        }
        if (msg.type === "PONG") {
          return;
        }
        this.callbacks.onMessage(msg);
      });
      conn.on("close", () => {
        this.stopHeartbeat();
        if (this.conn === conn) {
          this.conn = null;
        }
        if (!this.destroyed && !this.intentionalLeave) {
          this.callbacks.onPeerDisconnected(
            this.role === "host" ? "\u30B2\u30B9\u30C8\u3068\u306E\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F\u3002" : "\u30DB\u30B9\u30C8\u3068\u306E\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F\u3002"
          );
        }
      });
      conn.on("error", (err) => {
        if (!this.destroyed) {
          this.callbacks.onError(describePeerError(err));
        }
      });
    }
    send(msg) {
      if (!this.conn || !this.conn.open || this.destroyed) return false;
      try {
        this.conn.send(msg);
        return true;
      } catch {
        return false;
      }
    }
    /** Closes the active peer data connection while keeping the host room open for future peers. */
    closeActiveConnection() {
      this.stopHeartbeat();
      if (this.conn) {
        const target = this.conn;
        this.conn = null;
        try {
          target.close();
        } catch {
        }
      }
    }
    leaveAndDestroy() {
      this.intentionalLeave = true;
      if (this.conn && this.conn.open) {
        try {
          this.conn.send({ type: "LEAVE" });
        } catch {
        }
      }
      this.destroy();
    }
    startHeartbeat() {
      this.stopHeartbeat();
      this.heartbeatTimer = window.setInterval(() => {
        if (this.conn && this.conn.open && !this.destroyed) {
          this.send({ type: "PING", ts: Date.now() });
        }
      }, 1e4);
    }
    stopHeartbeat() {
      if (this.heartbeatTimer !== null) {
        window.clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
      }
    }
    clearConnectTimeout() {
      if (this.connectTimeout !== null) {
        window.clearTimeout(this.connectTimeout);
        this.connectTimeout = null;
      }
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      this.stopHeartbeat();
      this.clearConnectTimeout();
      if (this.conn) {
        try {
          this.conn.close();
        } catch {
        }
        this.conn = null;
      }
      if (this.peer) {
        try {
          this.peer.destroy();
        } catch {
        }
        this.peer = null;
      }
    }
  };

  // src/ui/moveDots.ts
  function renderMoveDotsSVG(move, className = "move-dots") {
    const coords = [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [0, 2],
      [1, 2],
      [2, 2]
    ];
    const activeSet = /* @__PURE__ */ new Set();
    if (move === "orth") {
      activeSet.add("1,0");
      activeSet.add("0,1");
      activeSet.add("2,1");
      activeSet.add("1,2");
    } else if (move === "side") {
      activeSet.add("0,1");
      activeSet.add("2,1");
    } else if (move === "diag") {
      activeSet.add("0,0");
      activeSet.add("2,0");
      activeSet.add("0,2");
      activeSet.add("2,2");
    } else if (move === "warp") {
      for (const [x, y] of coords) {
        if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
      }
    } else if (move === "jump") {
      for (const [x, y] of coords) {
        if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
      }
    }
    let extra = "";
    if (move === "side") {
      extra = `<line x1="5" y1="13" x2="21" y2="13" class="md-connector"/>`;
    } else if (move === "warp") {
      extra = `<circle cx="13" cy="13" r="10.2" class="md-warp-orbit"/>`;
    } else if (move === "jump") {
      extra = `<rect x="2.2" y="2.2" width="21.6" height="21.6" rx="3" class="md-jump-orbit"/>`;
    }
    const cells = coords.map(([x, y]) => {
      const cx = 5 + x * 8;
      const cy = 5 + y * 8;
      if (x === 1 && y === 1) {
        if (move === "none") {
          return `<rect x="${cx - 2.6}" y="${cy - 2.6}" width="5.2" height="5.2" rx="0.8" class="md-center"/><line x1="3" y1="3" x2="23" y2="23" class="md-slash"/><line x1="23" y1="3" x2="3" y2="23" class="md-slash md-slash-sub"/>`;
        }
        return `<polygon points="${cx},${cy - 3.2} ${cx + 2.8},${cy - 1.1} ${cx + 2.3},${cy + 2.8} ${cx - 2.3},${cy + 2.8} ${cx - 2.8},${cy - 1.1}" class="md-center"/>`;
      }
      const isActive = activeSet.has(`${x},${y}`);
      if (move === "jump") {
        const isOrth = x === 1 || y === 1;
        return isOrth ? `<circle cx="${cx}" cy="${cy}" r="2.35" class="md-jump"/>` : `<polygon points="${cx},${cy - 2.5} ${cx + 2.5},${cy} ${cx},${cy + 2.5} ${cx - 2.5},${cy}" class="md-jump"/>`;
      }
      if (move === "warp") {
        return `<polygon points="${cx},${cy - 2.4} ${cx + 0.8},${cy - 0.8} ${cx + 2.4},${cy} ${cx + 0.8},${cy + 0.8} ${cx},${cy + 2.4} ${cx - 0.8},${cy + 0.8} ${cx - 2.4},${cy} ${cx - 0.8},${cy - 0.8}" class="md-warp"/>`;
      }
      if (move === "diag" && isActive) {
        return `<polygon points="${cx},${cy - 2.6} ${cx + 2.6},${cy} ${cx},${cy + 2.6} ${cx - 2.6},${cy}" class="md-active"/>`;
      }
      if (isActive) {
        return `<circle cx="${cx}" cy="${cy}" r="2.4" class="md-active"/>`;
      }
      return `<circle cx="${cx}" cy="${cy}" r="1.15" class="md-dim"/>`;
    }).join("");
    return `<svg class="${className} move-type-${move}" viewBox="0 0 26 26" aria-hidden="true">${extra}${cells}</svg>`;
  }
  function renderPieceSilhouetteSvg(shape, cx, cy, r) {
    switch (shape) {
      case "kikko": {
        const pts = [
          [cx, cy - r],
          [cx + r * 0.88, cy - r * 0.48],
          [cx + r * 0.88, cy + r * 0.48],
          [cx, cy + r],
          [cx - r * 0.88, cy + r * 0.48],
          [cx - r * 0.88, cy - r * 0.48]
        ].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
        return `<polygon points="${pts}" class="md-large-silhouette"/>`;
      }
      case "koban":
        return `<ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.86).toFixed(1)}" ry="${r.toFixed(1)}" class="md-large-silhouette"/>`;
      case "kifuda": {
        const w = r * 0.84;
        const ch = r * 0.34;
        const pts = [
          [cx - w + ch, cy - r],
          [cx + w - ch, cy - r],
          [cx + w, cy - r + ch],
          [cx + w, cy + r - ch * 0.5],
          [cx + w - ch * 0.5, cy + r],
          [cx - w + ch * 0.5, cy + r],
          [cx - w, cy + r - ch * 0.5],
          [cx - w, cy - r + ch]
        ].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
        return `<polygon points="${pts}" class="md-large-silhouette"/>`;
      }
      case "fan": {
        const d = `M ${cx} ${cy + r * 0.9} L ${cx - r * 0.95} ${cy - r * 0.35} A ${r * 1.25} ${r * 1.25} 0 0 1 ${cx + r * 0.95} ${cy - r * 0.35} Z`;
        return `<path d="${d}" class="md-large-silhouette"/>`;
      }
      case "shogi":
      default: {
        const pts = [
          [cx, cy - r],
          [cx + r * 0.9, cy - r * 0.32],
          [cx + r * 0.76, cy + r * 0.95],
          [cx - r * 0.76, cy + r * 0.95],
          [cx - r * 0.9, cy - r * 0.32]
        ].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
        return `<polygon points="${pts}" class="md-large-silhouette"/>`;
      }
    }
  }
  var MOVE_BADGE_META = {
    orth: { short: "\u524D\u5F8C\u5DE6\u53F31", tag: "\u6A19\u6E96", tone: "normal" },
    side: { short: "\u5DE6\u53F31", tag: "\u6A2A\u79FB\u52D5", tone: "normal" },
    diag: { short: "\u659C\u30811", tag: "\u659C\u3081", tone: "normal" },
    warp: { short: "\u4EFB\u610F\u7A7A\u304D\u30DE\u30B9", tag: "\u30EF\u30FC\u30D7", tone: "special" },
    jump: { short: "\u8DDD\u96E22\u8DF3\u8E8D", tag: "2\u6B69\u8DF3\u8E8D", tone: "special" },
    none: { short: "\u79FB\u52D5\u4E0D\u53EF", tag: "\u4E0D\u52D5", tone: "none" }
  };
  function renderMoveDiagramLargeSVG(move, shape, opts = {}) {
    const cls = [
      "move-diagram-lg",
      `move-type-${move}`,
      opts.threat ? "is-threat" : "",
      opts.className ?? ""
    ].filter(Boolean).join(" ");
    const pad = 4;
    const cell = 24;
    const total = pad * 2 + cell * 3;
    const activeSet = /* @__PURE__ */ new Set();
    if (move === "orth") {
      activeSet.add("1,0");
      activeSet.add("0,1");
      activeSet.add("2,1");
      activeSet.add("1,2");
    } else if (move === "side") {
      activeSet.add("0,1");
      activeSet.add("2,1");
    } else if (move === "diag") {
      activeSet.add("0,0");
      activeSet.add("2,0");
      activeSet.add("0,2");
      activeSet.add("2,2");
    } else if (move === "warp" || move === "jump") {
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
        }
      }
    }
    let gridBg = `<rect x="1.5" y="1.5" width="${total - 3}" height="${total - 3}" rx="4" class="md-lg-frame"/>`;
    let cellsSvg = "";
    let overlaySvg = "";
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 3; x++) {
        const rx = pad + x * cell;
        const ry = pad + y * cell;
        const cx = rx + cell / 2;
        const cy = ry + cell / 2;
        const isCenter = x === 1 && y === 1;
        const isActive = activeSet.has(`${x},${y}`);
        const cellCls = isCenter ? "md-lg-cell is-center" : isActive ? `md-lg-cell is-active is-${move}` : "md-lg-cell";
        cellsSvg += `<rect x="${rx + 1}" y="${ry + 1}" width="${cell - 2}" height="${cell - 2}" rx="2" class="${cellCls}"/>`;
        if (isCenter) {
          cellsSvg += renderPieceSilhouetteSvg(shape, cx, cy, 8.6);
          if (move === "none") {
            overlaySvg += `<line x1="${pad + 4}" y1="${pad + 4}" x2="${total - pad - 4}" y2="${total - pad - 4}" class="md-lg-none-slash"/><line x1="${total - pad - 4}" y1="${pad + 4}" x2="${pad + 4}" y2="${total - pad - 4}" class="md-lg-none-slash is-sub"/>`;
          }
        } else if (isActive) {
          if (move === "orth") {
            const dx = x - 1;
            const dy = y - 1;
            cellsSvg += `<circle cx="${cx}" cy="${cy}" r="5.6" class="md-lg-dot-normal"/>`;
            const ax = cx + dx * 2.1;
            const ay = cy + dy * 2.1;
            cellsSvg += `<circle cx="${ax}" cy="${ay}" r="1.9" class="md-lg-dot-core"/>`;
          } else if (move === "side") {
            const dir = x === 0 ? -1 : 1;
            cellsSvg += `<circle cx="${cx}" cy="${cy}" r="5.6" class="md-lg-dot-normal"/>`;
            cellsSvg += `<polygon points="${cx + dir * 3.8},${cy} ${cx - dir * 1.8},${cy - 3.2} ${cx - dir * 1.8},${cy + 3.2}" class="md-lg-dot-core"/>`;
          } else if (move === "diag") {
            cellsSvg += `<polygon points="${cx},${cy - 6.2} ${cx + 6.2},${cy} ${cx},${cy + 6.2} ${cx - 6.2},${cy}" class="md-lg-dot-normal"/>`;
            cellsSvg += `<circle cx="${cx}" cy="${cy}" r="2.1" class="md-lg-dot-core"/>`;
          } else if (move === "jump") {
            const isCardinal = x === 1 || y === 1;
            if (isCardinal) {
              cellsSvg += `<circle cx="${cx}" cy="${cy}" r="6.2" class="md-lg-jump-ring"/>`;
              cellsSvg += `<text x="${cx}" y="${cy + 3.1}" text-anchor="middle" class="md-lg-jump-num">2</text>`;
            } else {
              cellsSvg += `<polygon points="${cx},${cy - 5.6} ${cx + 5.6},${cy} ${cx},${cy + 5.6} ${cx - 5.6},${cy}" class="md-lg-jump-ring"/>`;
              cellsSvg += `<circle cx="${cx}" cy="${cy}" r="1.8" class="md-lg-jump-core"/>`;
            }
          } else if (move === "warp") {
            cellsSvg += `<polygon points="${cx},${cy - 6} ${cx + 1.9},${cy - 1.9} ${cx + 6},${cy} ${cx + 1.9},${cy + 1.9} ${cx},${cy + 6} ${cx - 1.9},${cy + 1.9} ${cx - 6},${cy} ${cx - 1.9},${cy - 1.9}" class="md-lg-warp-star"/>`;
          }
        } else {
          cellsSvg += `<circle cx="${cx}" cy="${cy}" r="1.8" class="md-lg-dot-dim"/>`;
        }
      }
    }
    if (move === "warp") {
      overlaySvg += `<rect x="3.5" y="3.5" width="${total - 7}" height="${total - 7}" rx="3" class="md-lg-warp-frame"/>`;
    } else if (move === "jump") {
      overlaySvg += `<rect x="3.5" y="3.5" width="${total - 7}" height="${total - 7}" rx="3" class="md-lg-jump-frame"/>`;
    }
    return `<svg class="${cls}" viewBox="0 0 ${total} ${total}" aria-hidden="true">${gridBg}${cellsSvg}${overlaySvg}</svg>`;
  }
  function renderErosionScopeIconSVG(targetRound, currentLevel) {
    const rows = [0, 1, 2, 3, 4];
    const isLv2 = currentLevel === 2 || targetRound === 18;
    const rects = rows.map((r) => {
      const y = 2 + r * 3.4;
      let state = "safe";
      if (isLv2) {
        state = "lv2";
      } else if (targetRound === 12) {
        if (r === 0 || r === 4) state = "next";
      } else if (targetRound === 14) {
        if (r === 0 || r === 4) state = "active";
        else if (r === 1 || r === 3) state = "next";
      } else if (targetRound === 16) {
        if (r === 2) state = "next";
        else state = "active";
      } else {
        state = "lv2";
      }
      return `<rect x="2" y="${y.toFixed(1)}" width="12" height="2.4" rx="0.6" class="ero-icon-row is-${state}"/>`;
    }).join("");
    return `<svg class="erosion-scope-icon ${isLv2 ? "is-lv2" : ""}" viewBox="0 0 16 20" aria-hidden="true"><rect x="0.75" y="0.75" width="14.5" height="18.5" rx="2" class="ero-icon-frame"/>${rects}</svg>`;
  }

  // src/ui/combatVisuals.ts
  function getUnitRangeGeometry(st, u) {
    const rangeCells = /* @__PURE__ */ new Set();
    const blindSpotCells = /* @__PURE__ */ new Set();
    const passiveCells = /* @__PURE__ */ new Set();
    const rushStrikeCells = /* @__PURE__ */ new Set();
    const addCell = (set, x, y) => {
      if (inBoard(x, y)) set.add(`${x},${y}`);
    };
    const fc = frontCell(u);
    const dir = frontDir(u.side);
    const allies = aliveUnits(st, u.side);
    if (u.cardId === "taakaku" && !isPassiveDisabled(u)) {
      for (let x = 0; x < BOARD_W; x++) {
        addCell(passiveCells, x, CENTER_ROW);
      }
    }
    switch (u.cardId) {
      case "maap":
      case "soutou":
      case "kekkai":
      case "celebu":
      case "taakaku":
      case "dangan": {
        addCell(rangeCells, fc.x, fc.y);
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "front1",
          shapeLabel: u.cardId === "taakaku" ? "\u524D1\u30DE\u30B9\uFF08\uFF0B\u4E2D\u592E\u5217\u5E38\u6642\uFF09" : "\u524D1\u30DE\u30B9",
          isAoe: false
        };
      }
      case "spicy_thali": {
        const chougou = isChougouActive(st, u);
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            const d = manhattan(u, { x, y });
            if (d >= 1 && d <= 2) addCell(rangeCells, x, y);
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "diamond2",
          shapeLabel: chougou ? "2\u30DE\u30B9\u4EE5\u5185\u2192\u6A2A\u5217\u713C\u304D\uFF08\u8ABF\u5408\uFF09" : "2\u30DE\u30B9\u4EE5\u5185\uFF08\u8ABF\u5408\u3067\u6A2A\u5217\u713C\u304D\uFF09",
          isAoe: chougou
        };
      }
      case "turmeric_rice": {
        if (u.isCurry) {
          for (let y = 0; y < BOARD_H; y++) {
            for (let x = 0; x < BOARD_W; x++) {
              const d = manhattan(u, { x, y });
              if (d >= 1 && d <= 2) addCell(rangeCells, x, y);
            }
          }
          return {
            rangeCells,
            blindSpotCells,
            passiveCells,
            rushStrikeCells,
            shapeKind: "diamond2",
            shapeLabel: "2\u30DE\u30B9\u4EE5\u5185\uFF08\u96A3\u63A53/2\u30DE\u30B92\uFF09",
            isAoe: false
          };
        }
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ]) {
          addCell(rangeCells, u.x + dx, u.y + dy);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "adj4",
          shapeLabel: "\u96A3\u63A54\u30DE\u30B9\uFF08\u8ABF\u5408\u3067\u5909\u8EAB\uFF09",
          isAoe: false
        };
      }
      case "sasaki":
      case "sokudo":
      case "karaage":
      case "hard_rice":
      case "turmeric":
      case "jab_spam_man": {
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ]) {
          addCell(rangeCells, u.x + dx, u.y + dy);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "adj4",
          shapeLabel: "\u96A3\u63A54\u30DE\u30B9",
          isAoe: false
        };
      }
      case "ham": {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            const d = manhattan(u, { x, y });
            if (d >= 3 && d <= 4) addCell(rangeCells, x, y);
            else if (d >= 1 && d <= 2) addCell(blindSpotCells, x, y);
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "sniper34",
          shapeLabel: u.charged ? "\u8DDD\u96E23\u301C4\uFF081\u301C2\u6B7B\u89D2\uFF09" : "\u6E9C\u3081\u5F8C\uFF1A\u8DDD\u96E23\u301C4\uFF081\u301C2\u6B7B\u89D2\uFF09",
          isAoe: false
        };
      }
      case "wani":
      case "free_naan": {
        for (let y = 0; y < BOARD_H; y++) {
          if (y !== u.y) addCell(rangeCells, u.x, y);
        }
        for (const dx of [-1, 1]) {
          addCell(rangeCells, u.x + dx, u.y);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "col_and_adj",
          shapeLabel: "\u540C\u5217\uFF0B\u5DE6\u53F3\u96A3\u63A5",
          isAoe: false
        };
      }
      case "corner_freeze": {
        for (const dy of [-2, -1, 1, 2]) {
          addCell(rangeCells, u.x, u.y + dy);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "col_and_adj",
          shapeLabel: "\u540C\u52172\u30DE\u30B9\u4EE5\u5185",
          isAoe: false
        };
      }
      case "kisei":
      case "fukujinzuke":
      case "rakkyo":
      case "water_drinker":
      case "instant_coffee":
      case "big_naan":
      case "garam_masala":
      case "spice_100":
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
      case "chair_scrape_sound": {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            const d = manhattan(u, { x, y });
            if (d >= 1 && d <= 2) addCell(rangeCells, x, y);
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "diamond2",
          shapeLabel: "2\u30DE\u30B9\u4EE5\u5185",
          isAoe: false
        };
      }
      case "neko":
      case "empty_retort":
      case "misunderstood_okizeme": {
        const dests = moveDestinations(st, u);
        for (const d of dests) {
          addCell(rangeCells, d.x, d.y);
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ]) {
            const sx = d.x + dx;
            const sy = d.y + dy;
            if (inBoard(sx, sy) && !(sx === u.x && sy === u.y)) {
              addCell(rushStrikeCells, sx, sy);
            }
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "rush",
          shapeLabel: "\u7A81\u9032\uFF081\u6B69\uFF0B\u96A3\u63A5\uFF09",
          isAoe: false
        };
      }
      case "uyu":
      case "bad_footsies": {
        for (const dx of [-2, 2]) {
          addCell(rangeCells, u.x + dx, u.y + 2 * dir);
        }
        for (const dx of [-1, 0, 1]) {
          const bx = u.x + dx;
          const by = u.y + dir;
          if (inBoard(bx, by)) addCell(blindSpotCells, bx, by);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "diag_front2",
          shapeLabel: "\u659C\u3081\u524D2\u30DE\u30B9\u5148",
          isAoe: false
        };
      }
      case "nafuda": {
        for (const other of aliveUnits(st).filter((o) => o.uid !== u.uid)) {
          addCell(rangeCells, other.x, other.y);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "swap",
          shapeLabel: "\u76E4\u9762\u306E\u4ED6\u99D2\u3068\u5165\u66FF",
          isAoe: false
        };
      }
      case "lever_mash_time": {
        for (const ally of allies.filter((a) => a.uid !== u.uid)) {
          addCell(rangeCells, ally.x, ally.y);
          for (const [dx, dy] of [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ]) {
            const sx = ally.x + dx;
            const sy = ally.y + dy;
            if (inBoard(sx, sy) && !(sx === u.x && sy === u.y)) {
              addCell(rushStrikeCells, sx, sy);
            }
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "swap",
          shapeLabel: "\u5473\u65B9\u3068\u5165\u66FF\uFF0B\u96A3\u63A51\u30C0\u30E1",
          isAoe: false
        };
      }
      case "ori":
      case "school_corridor": {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            if (!unitAt(st, x, y) && !st.traps.some((t) => t.x === x && t.y === y)) {
              addCell(rangeCells, x, y);
            }
          }
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "trap",
          shapeLabel: "\u7A7A\u304D\u30DE\u30B9\u306B\u7F60\u8A2D\u7F6E",
          isAoe: false
        };
      }
      case "doctor":
      case "sweet_lassi":
      case "coin_stack_spectator": {
        for (const a of allies.filter((ally) => ally.uid !== u.uid)) {
          addCell(rangeCells, a.x, a.y);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "heal",
          shapeLabel: u.cardId === "sweet_lassi" ? "\u5473\u65B91\u4F53\u3092\u56DE\u5FA9\uFF0B\u653B\u6483\u5F37\u5316" : "\u5473\u65B91\u4F53\u3092\u56DE\u5FA9",
          isAoe: false
        };
      }
      case "ishi":
      case "second_day_pot":
      case "wrong_ratio":
      case "burnt_onion":
      case "cabinet_ashtray": {
        for (const dist of [1, 2]) {
          addCell(rangeCells, u.x, u.y + dist * dir);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "col_front2",
          shapeLabel: "\u540C\u5217\u524D2\u30DE\u30B9",
          isAoe: false
        };
      }
      default:
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: "front1",
          shapeLabel: "\u5C04\u7A0B",
          isAoe: false
        };
    }
  }
  function getEnemyThreatOverlay(st, enemy) {
    const geom = getUnitRangeGeometry(st, enemy);
    const moveCells = /* @__PURE__ */ new Set();
    const attackCells = /* @__PURE__ */ new Set();
    for (const d of moveDestinations(st, enemy)) {
      moveCells.add(`${d.x},${d.y}`);
    }
    let statusNote = null;
    if (enemy.sealed > 0) {
      statusNote = "\u5C01\u3058\u4E2D\uFF08\u6B21\u624B\u756A\u30A2\u30AF\u30C6\u30A3\u30D6\u4E0D\u53EF\uFF09";
    } else if (enemy.cardId === "ham" && !enemy.charged) {
      statusNote = "\u672A\u30C1\u30E3\u30FC\u30B8\uFF08\u6B21\u624B\u756A\u306F\u6E9C\u3081\u306E\u307F\u30FB\u6E9C\u3081\u5F8C\u5C04\u7A0B\u3092\u8868\u793A\uFF09";
      for (const k of geom.rangeCells) attackCells.add(k);
    } else if (enemy.cardId === "neko" || enemy.cardId === "empty_retort" || enemy.cardId === "misunderstood_okizeme") {
      for (const k of geom.rushStrikeCells) attackCells.add(k);
    } else if (enemy.cardId === "doctor" || enemy.cardId === "sweet_lassi" || enemy.cardId === "coin_stack_spectator") {
      statusNote = "\u56DE\u5FA9\u5F79\uFF08\u653B\u6483\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u3057\uFF09";
    } else if (enemy.cardId === "lever_mash_time") {
      for (const k of geom.rushStrikeCells) attackCells.add(k);
    } else if (enemy.cardId === "ori" || enemy.cardId === "school_corridor") {
      statusNote = "\u7A7A\u304D\u30DE\u30B9\u5168\u4F53\u3078\u7F60\u8A2D\u7F6E\u53EF\u80FD";
      for (const k of geom.rangeCells) attackCells.add(k);
    } else {
      for (const k of geom.rangeCells) attackCells.add(k);
    }
    return {
      unit: enemy,
      attackCells,
      blindSpotCells: geom.blindSpotCells,
      moveCells,
      passiveCells: geom.passiveCells,
      statusNote,
      shapeLabel: geom.shapeLabel
    };
  }
  function predictUnitTargetOutcome(st, actor, target, opts) {
    const reasons = [];
    let extraTag;
    let isCombo = false;
    let comboBonusLabel;
    let counterDamage;
    if (target.side === actor.side) {
      if (actor.cardId === "doctor" || actor.cardId === "coin_stack_spectator") {
        const heal = Math.min(2, target.maxhp - target.hp);
        return {
          kind: "heal",
          amount: heal,
          rawAmount: 2,
          targetHpBefore: target.hp,
          targetHpAfter: Math.min(target.maxhp, target.hp + 2),
          targetMaxHp: target.maxhp,
          isLethal: false,
          reasons: []
        };
      }
      if (actor.cardId === "sweet_lassi") {
        const chougou = isChougouActive(st, actor);
        const atkBuff = chougou ? 2 : 1;
        if (chougou) reasons.push("\u8ABF\u5408");
        reasons.push(`\u653B+${atkBuff}`);
        const heal = Math.min(1, target.maxhp - target.hp);
        return {
          kind: "heal",
          amount: heal,
          rawAmount: 1,
          targetHpBefore: target.hp,
          targetHpAfter: Math.min(target.maxhp, target.hp + 1),
          targetMaxHp: target.maxhp,
          isLethal: false,
          reasons,
          extraTag: `\u653B+${atkBuff}`
        };
      }
      if (actor.cardId === "nafuda") {
        const heal = Math.min(1, target.maxhp - target.hp);
        return {
          kind: "heal",
          amount: heal,
          rawAmount: 1,
          targetHpBefore: target.hp,
          targetHpAfter: Math.min(target.maxhp, target.hp + 1),
          targetMaxHp: target.maxhp,
          isLethal: false,
          reasons: [],
          extraTag: "\u5165\u66FF"
        };
      }
    }
    let rawDmg = 0;
    let isAoe = false;
    switch (actor.cardId) {
      case "maap":
        rawDmg = 2;
        extraTag = "\u62BC\u51FA";
        break;
      case "sasaki":
      case "kekkai":
      case "sokudo":
      case "taakaku":
      case "ishi":
        rawDmg = 1;
        break;
      case "burnt_onion":
        rawDmg = 2;
        break;
      case "celebu":
        rawDmg = 1;
        extraTag = "\u62BC\u51FA";
        break;
      case "fukujinzuke": {
        const hasAdjAlly = aliveUnits(st, target.side).some(
          (a) => a.uid !== target.uid && manhattan(target, a) === 1
        );
        if (hasAdjAlly || isChougouCard(target.cardId)) {
          rawDmg = 2;
          reasons.push("\u8ABF\u5408\u5D29\u3057+1");
        } else {
          rawDmg = 1;
        }
        extraTag = "\u62BC\u51FA";
        break;
      }
      case "ham":
        rawDmg = 3;
        break;
      case "soutou":
        if (target.hp >= 6) {
          rawDmg = 4;
          reasons.push("HP6\u7279\u52B9");
        } else {
          rawDmg = 2;
        }
        break;
      case "wani":
      case "free_naan": {
        const isAdj = manhattan(actor, target) === 1;
        if (isAdj) {
          rawDmg = 2;
          reasons.push("\u96A3\u63A5\u5F37\u5316");
        } else {
          rawDmg = 1;
          extraTag = "\u5F15\u5BC4";
        }
        break;
      }
      case "kisei":
        rawDmg = 2;
        extraTag = "\u5C01\u3058";
        break;
      case "water_drinker":
        rawDmg = 2;
        extraTag = "\u7121\u529B\u5316";
        break;
      case "karaage":
      case "uyu":
      case "hard_rice":
      case "turmeric":
        rawDmg = 2;
        break;
      case "neko":
        rawDmg = 1;
        extraTag = "\u7A81\u9032";
        break;
      case "nafuda":
        rawDmg = 1;
        extraTag = "\u5165\u66FF";
        break;
      case "dangan":
        rawDmg = 3;
        break;
      case "turmeric_rice": {
        if (actor.isCurry) {
          if (manhattan(actor, target) === 1) {
            rawDmg = 3;
            reasons.push("\u96A3\u63A5\u5F37\u5316");
          } else {
            rawDmg = 2;
          }
        } else {
          const chougou = isChougouActive(st, actor);
          const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
          rawDmg = 1 + bonus;
          if (chougou) {
            extraTag = "\u5909\u8EAB";
            if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
          }
        }
        break;
      }
      case "spicy_thali": {
        const chougou = isChougouActive(st, actor);
        if (chougou) {
          const bonus = getChougouDamageBonusAt(st, actor, actor.x, actor.y);
          rawDmg = 2 + bonus;
          isAoe = true;
          reasons.push("\u8ABF\u5408\u6A2A\u5217");
          if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        } else {
          rawDmg = 2;
        }
        break;
      }
      case "second_day_pot": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = 2 + bonus;
        if (chougou) {
          extraTag = "\u62BC\u51FA";
          if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        }
        break;
      }
      case "rakkyo":
        if (target.isCurry) {
          rawDmg = 4;
          reasons.push("\uFF76\uFF9A\uFF70\u7279\u52B9");
        } else if (target.hp >= 6) {
          rawDmg = 4;
          reasons.push("HP6\u7279\u52B9");
        } else {
          rawDmg = 2;
        }
        break;
      case "empty_retort": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = (chougou ? 3 : 1) + bonus;
        if (chougou) reasons.push("\u8ABF\u5408+2");
        if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        extraTag = "\u7A81\u9032";
        break;
      }
      case "instant_coffee": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = (chougou ? 2 : 1) + bonus;
        if (chougou) {
          reasons.push("\u8ABF\u5408+1");
          extraTag = "\u7E1B";
          if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        }
        break;
      }
      case "wrong_ratio": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = 2 + bonus;
        if (chougou) {
          extraTag = "\u62BC\u51FA";
          if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        }
        break;
      }
      case "big_naan": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = (chougou ? 2 : 1) + bonus;
        if (chougou) {
          reasons.push("\u8ABF\u5408+1");
          extraTag = "\u81EA\u56DE\u5FA9";
          if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        }
        break;
      }
      case "garam_masala": {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = (chougou ? 3 : 2) + bonus;
        if (chougou) reasons.push("\u8ABF\u5408+1");
        if (bonus > 0) reasons.push("\uFF80\uFF70\uFF92\uFF98\uFF6F\uFF78+1");
        break;
      }
      case "spice_100": {
        if (actor.hp <= 2) {
          rawDmg = 3;
          reasons.push("\u80CC\u6C34+1");
        } else {
          rawDmg = 2;
        }
        break;
      }
      // ===== EXP03 格ゲー編（18枚） =====
      case "onomatopoeia_gamer": {
        if (isComboTriggered(st, actor, target)) {
          rawDmg = 4;
          isCombo = true;
          comboBonusLabel = "\u9023\u7E4B+2";
          reasons.push("\u9023\u7E4B+2");
        } else {
          rawDmg = 2;
          if (isComboBlockedByCrow(st, actor, target)) reasons.push("\u9023\u7E4B\u5C01\u3058");
        }
        break;
      }
      case "forgotten_combo_finger": {
        if (isComboTriggered(st, actor, target)) {
          rawDmg = 3;
          isCombo = true;
          comboBonusLabel = "\u9023\u7E4B+2\u30FB\u7E1B";
          reasons.push("\u9023\u7E4B+2\u30FB\u7E1B");
          extraTag = "\u62BC\u51FA+\u7E1B";
        } else {
          rawDmg = 1;
          extraTag = "\u62BC\u51FA";
          if (isComboBlockedByCrow(st, actor, target)) reasons.push("\u9023\u7E4B\u5C01\u3058");
        }
        break;
      }
      case "yukkuri_fast": {
        if (isComboTriggered(st, actor, target)) {
          rawDmg = 3;
          isCombo = true;
          comboBonusLabel = "\u9023\u7E4B+1";
          reasons.push("\u9023\u7E4B+1");
        } else {
          rawDmg = 2;
          if (isComboBlockedByCrow(st, actor, target)) reasons.push("\u9023\u7E4B\u5C01\u3058");
        }
        break;
      }
      case "crow_pigeon_turf":
      case "crouching_mp":
      case "jab_spam_man":
      case "bad_footsies":
        rawDmg = 2;
        break;
      case "bgm_only_listener": {
        const oppLink = st.comboState?.[otherSide(actor.side)];
        const hasOwnMark = Boolean(
          oppLink && oppLink.targetUids.some((uid) => aliveUnits(st, actor.side).some((a) => a.uid === uid))
        );
        rawDmg = hasOwnMark ? 2 : 1;
        extraTag = hasOwnMark ? "\u30DE\u30FC\u30AF\u89E3\u9664" : void 0;
        if (hasOwnMark) reasons.push("\u89E3\u9664+1");
        break;
      }
      case "dead_button_stick":
        if (isComboCard(target.cardId)) {
          rawDmg = 3;
          reasons.push("\u9023\u7E4B\u7279\u52B9");
        } else {
          rawDmg = 2;
        }
        break;
      case "corner_freeze": {
        const isAdj = manhattan(actor, target) === 1;
        if (isAdj) {
          rawDmg = 2;
          reasons.push("\u96A3\u63A5\u5F37\u5316");
        } else {
          rawDmg = 1;
          extraTag = "\u5F15\u5BC4";
        }
        break;
      }
      case "misunderstood_okizeme":
        rawDmg = 1;
        extraTag = "\u7A81\u9032";
        break;
      case "one_frame_chance": {
        if (isComboTriggered(st, actor, target)) {
          rawDmg = 4;
          isCombo = true;
          comboBonusLabel = "\u9023\u7E4B+2";
          reasons.push("\u9023\u7E4B+2");
        } else {
          rawDmg = 2;
          if (isComboBlockedByCrow(st, actor, target)) reasons.push("\u9023\u7E4B\u5C01\u3058");
        }
        break;
      }
      case "unblockable_claim": {
        rawDmg = 2;
        if (isComboTriggered(st, actor, target)) {
          isCombo = true;
          comboBonusLabel = "\u9023\u7E4B\u30FB2\u30DE\u30B9\u62BC\u51FA";
          reasons.push("\u9023\u7E4B2\u62BC\u51FA");
          extraTag = "2\u30DE\u30B9\u62BC\u51FA";
        } else {
          extraTag = "\u62BC\u51FA";
          if (isComboBlockedByCrow(st, actor, target)) reasons.push("\u9023\u7E4B\u5C01\u3058");
        }
        break;
      }
      case "failed_throw_tech":
        if (target.moveLock > 0) {
          rawDmg = 3;
          reasons.push("\u79FB\u52D5\u4E0D\u53EF\u7279\u52B9");
        } else {
          rawDmg = 2;
        }
        break;
      case "cabinet_ashtray":
        rawDmg = 1;
        break;
      case "lever_mash_time":
        rawDmg = 1;
        extraTag = "\u5165\u66FF\u6253\u6483";
        break;
      case "chair_scrape_sound":
        rawDmg = 1;
        extraTag = "\u62BC\u51FA";
        break;
      default:
        rawDmg = 1;
    }
    const atkBonus = !isPassiveDisabled(actor) && (actor.nextAtkBonus ?? 0) > 0 ? actor.nextAtkBonus : 0;
    if (atkBonus > 0) {
      rawDmg += atkBonus;
      reasons.push(`\u653B+${atkBonus}`);
    }
    if (isCombo && target.cardId === "crouching_mp" && !isPassiveDisabled(target)) {
      counterDamage = 2;
      reasons.push("\u53CD\u6483-2");
    }
    let finalDmg = rawDmg;
    if (isAoe && finalDmg > 0) {
      const kekkai = aliveUnits(st, target.side).find(
        (a) => a.cardId === "kekkai" && a.uid !== target.uid && a.x === target.x && !isPassiveDisabled(a)
      );
      if (kekkai) {
        finalDmg = 0;
        reasons.length = 0;
        reasons.push("\u7D50\u754C\u7121\u52B9");
      }
    }
    if (finalDmg > 0 && hasAdjacentBurntOnion(st, target)) {
      counterDamage = (counterDamage ?? 0) + 1;
      reasons.unshift("\u7389\u306D\u304E\u53CD\u5C04-1");
    }
    const hpAfter = Math.max(0, target.hp - finalDmg);
    return {
      kind: "damage",
      amount: finalDmg,
      rawAmount: rawDmg,
      targetHpBefore: target.hp,
      targetHpAfter: hpAfter,
      targetMaxHp: target.maxhp,
      isLethal: finalDmg > 0 && hpAfter <= 0,
      reasons,
      extraTag,
      isCombo,
      comboBonusLabel,
      counterDamage
    };
  }
  function predictActionOnCell(st, actor, action, cellX, cellY) {
    if (action.type !== "ACTIVE") return null;
    if (actor.cardId === "lever_mash_time" && action.secondaryTargetUid) {
      const secTarget = st.units.find((u) => u.uid === action.secondaryTargetUid && u.hp > 0);
      if (secTarget && (secTarget.x === cellX && secTarget.y === cellY || action.x === cellX && action.y === cellY)) {
        return predictUnitTargetOutcome(st, actor, secTarget);
      }
    }
    const targetAtCell = unitAt(st, cellX, cellY);
    if (!targetAtCell || targetAtCell.uid === actor.uid) {
      if ((actor.cardId === "neko" || actor.cardId === "empty_retort" || actor.cardId === "misunderstood_okizeme") && action.targetUid) {
        const rushTarget = st.units.find((u) => u.uid === action.targetUid && u.hp > 0);
        if (rushTarget && action.x !== void 0 && action.y !== void 0) {
          return predictUnitTargetOutcome(st, actor, rushTarget, {
            rushDest: { x: action.x, y: action.y }
          });
        }
      }
      return null;
    }
    const rushDest = (actor.cardId === "neko" || actor.cardId === "empty_retort" || actor.cardId === "misunderstood_okizeme") && action.x !== void 0 && action.y !== void 0 ? { x: action.x, y: action.y } : void 0;
    return predictUnitTargetOutcome(st, actor, targetAtCell, { rushDest });
  }
  function getBoardComboPressures(st) {
    if (st.phase !== "battle") return [];
    const results = [];
    for (const attackerSide of ["A", "B"]) {
      const link = st.comboState?.[attackerSide];
      if (!link) continue;
      const blockedByCrow = isComboBlockedForSide(st, attackerSide);
      const allFollowUps = getComboFollowUpUnits(st, attackerSide);
      const oppSide = otherSide(attackerSide);
      const initiatorName = getCard(link.initiatorCardId).name;
      for (const targetUid of link.targetUids) {
        const target = aliveUnits(st, oppSide).find((u) => u.uid === targetUid);
        if (!target) continue;
        const immediateChasers = [];
        if (!blockedByCrow) {
          for (const chaser of allFollowUps) {
            if (canUnitActiveHitTarget(st, chaser, target)) {
              const pred = predictUnitTargetOutcome(st, chaser, target);
              immediateChasers.push({ unit: chaser, prediction: pred });
            }
          }
        }
        immediateChasers.sort((a, b) => {
          const lethalDiff = Number(b.prediction.isLethal) - Number(a.prediction.isLethal);
          if (lethalDiff !== 0) return lethalDiff;
          return b.prediction.amount - a.prediction.amount;
        });
        results.push({
          target,
          attackerSide,
          initiatorCardId: link.initiatorCardId,
          initiatorName,
          blockedByCrow,
          immediateChasers,
          allFollowUps,
          primaryChaser: immediateChasers[0] ?? null
        });
      }
    }
    return results;
  }
  function renderComboPressureOverlaySVG(opts) {
    const { pressures, viewerSide, flipped } = opts;
    const activeLines = [];
    const toVis = (x, y) => ({
      vx: flipped ? BOARD_W - 1 - x : x,
      vy: flipped ? BOARD_H - 1 - y : y
    });
    const cellW = 100;
    const cellH = 100;
    for (const p of pressures) {
      if (p.blockedByCrow || p.immediateChasers.length === 0) continue;
      const tVis = toVis(p.target.x, p.target.y);
      const tx = tVis.vx * cellW + cellW / 2;
      const ty = tVis.vy * cellH + cellH / 2;
      const isDangerToViewer = p.target.side === viewerSide;
      const cls = isDangerToViewer ? "combo-pressure-line is-danger" : "combo-pressure-line is-chance";
      for (const ch of p.immediateChasers) {
        const cVis = toVis(ch.unit.x, ch.unit.y);
        const cx = cVis.vx * cellW + cellW / 2;
        const cy = cVis.vy * cellH + cellH / 2;
        const dx = tx - cx;
        const dy = ty - cy;
        const len = Math.hypot(dx, dy) || 1;
        const sx = cx + dx / len * 26;
        const sy = cy + dy / len * 26;
        const ex = tx - dx / len * 28;
        const ey = ty - dy / len * 28;
        activeLines.push(
          `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" class="${cls}" marker-end="url(#${isDangerToViewer ? "comboArrowDanger" : "comboArrowChance"})"/>`
        );
      }
    }
    if (activeLines.length === 0) return "";
    return `<svg class="board-combo-svg" viewBox="0 0 ${BOARD_W * cellW} ${BOARD_H * cellH}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <marker id="comboArrowDanger" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#e2553f"/>
      </marker>
      <marker id="comboArrowChance" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#f2b648"/>
      </marker>
    </defs>
    ${activeLines.join("")}
  </svg>`;
  }
  function classifyActiveVfx(cardId, kind, fromX, fromY, toX, toY) {
    if (kind === "transform") return "transform";
    if (kind === "aoe") return "aoe";
    if (kind === "heal") return "heal";
    if (kind === "seal") return "seal";
    if (kind === "trap") return "trap";
    if (kind === "swap") return "swap";
    if (kind === "charge") return "charge";
    if (kind === "push") return "push";
    if (kind === "pull") return "pull";
    if (kind === "passive") return "passive";
    if (cardId === "ham" || cardId === "uyu" || cardId === "ishi" || cardId === "burnt_onion" || cardId === "second_day_pot" || cardId === "bad_footsies" || cardId === "cabinet_ashtray" || cardId === "yukkuri_fast") {
      return "shot";
    }
    if (cardId === "instant_coffee" || cardId === "water_drinker" || cardId === "fukujinzuke" || cardId === "kisei" || cardId === "bgm_only_listener" || cardId === "chair_scrape_sound") {
      if (toX !== void 0 && toY !== void 0 && Math.abs(toX - fromX) + Math.abs(toY - fromY) >= 2) {
        return kind === "seal" ? "seal" : "shot";
      }
    }
    return "slash";
  }
  function getHpBarState(hp, maxhp) {
    if (hp <= 0) return "low";
    const ratio = maxhp > 0 ? hp / maxhp : 0;
    if (hp <= 1 || ratio <= 0.35) return "low";
    if (ratio <= 0.65) return "mid";
    return "high";
  }
  function renderBoardRangeOverlaySVG(opts) {
    const { origin, rangeCells, blindSpotCells, shapeKind, isEnemy, flipped } = opts;
    if (!origin || rangeCells.size === 0 && blindSpotCells.size === 0) return "";
    const toVis = (x, y) => ({
      vx: flipped ? BOARD_W - 1 - x : x,
      vy: flipped ? BOARD_H - 1 - y : y
    });
    const cellW = 100;
    const cellH = 100;
    const oVis = toVis(origin.x, origin.y);
    const ox = oVis.vx * cellW + cellW / 2;
    const oy = oVis.vy * cellH + cellH / 2;
    const lines = [];
    const contourCls = isEnemy ? "range-contour is-enemy" : "range-contour";
    const inset = 5;
    for (const key of rangeCells) {
      const [x, y] = key.split(",").map(Number);
      const { vx, vy } = toVis(x, y);
      const left = vx * cellW + inset;
      const right = (vx + 1) * cellW - inset;
      const top = vy * cellH + inset;
      const bottom = (vy + 1) * cellH - inset;
      const upKey = `${x},${flipped ? y + 1 : y - 1}`;
      const downKey = `${x},${flipped ? y - 1 : y + 1}`;
      const leftKey = `${flipped ? x + 1 : x - 1},${y}`;
      const rightKey = `${flipped ? x - 1 : x + 1},${y}`;
      if (!rangeCells.has(upKey)) {
        lines.push(`<line x1="${left}" y1="${top}" x2="${right}" y2="${top}" class="${contourCls}"/>`);
      }
      if (!rangeCells.has(downKey)) {
        lines.push(`<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" class="${contourCls}"/>`);
      }
      if (!rangeCells.has(leftKey)) {
        lines.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" class="${contourCls}"/>`);
      }
      if (!rangeCells.has(rightKey)) {
        lines.push(`<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" class="${contourCls}"/>`);
      }
    }
    const rayCls = isEnemy ? "range-ray is-enemy" : "range-ray";
    if (shapeKind === "diag_front2" || shapeKind === "col_front2" || shapeKind === "front_row3") {
      for (const key of rangeCells) {
        const [tx, ty] = key.split(",").map(Number);
        const tVis = toVis(tx, ty);
        const tcx = tVis.vx * cellW + cellW / 2;
        const tcy = tVis.vy * cellH + cellH / 2;
        lines.push(`<line x1="${ox}" y1="${oy}" x2="${tcx}" y2="${tcy}" class="${rayCls}"/>`);
      }
    } else if (shapeKind === "col_and_adj") {
      let minVy = oVis.vy;
      let maxVy = oVis.vy;
      for (const key of rangeCells) {
        const [tx, ty] = key.split(",").map(Number);
        if (tx === origin.x) {
          const { vy } = toVis(tx, ty);
          if (vy < minVy) minVy = vy;
          if (vy > maxVy) maxVy = vy;
        }
      }
      if (minVy !== maxVy) {
        lines.push(
          `<line x1="${ox}" y1="${minVy * cellH + 18}" x2="${ox}" y2="${maxVy * cellH + cellH - 18}" class="${rayCls}"/>`
        );
      }
    }
    if (blindSpotCells.size > 0) {
      for (const key of blindSpotCells) {
        const [x, y] = key.split(",").map(Number);
        const { vx, vy } = toVis(x, y);
        const left = vx * cellW + 6;
        const right = (vx + 1) * cellW - 6;
        const top = vy * cellH + 6;
        const bottom = (vy + 1) * cellH - 6;
        const upKey = `${x},${flipped ? y + 1 : y - 1}`;
        const downKey = `${x},${flipped ? y - 1 : y + 1}`;
        const leftKey = `${flipped ? x + 1 : x - 1},${y}`;
        const rightKey = `${flipped ? x - 1 : x + 1},${y}`;
        if (!blindSpotCells.has(upKey)) {
          lines.push(`<line x1="${left}" y1="${top}" x2="${right}" y2="${top}" class="blindspot-contour"/>`);
        }
        if (!blindSpotCells.has(downKey)) {
          lines.push(`<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" class="blindspot-contour"/>`);
        }
        if (!blindSpotCells.has(leftKey)) {
          lines.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" class="blindspot-contour"/>`);
        }
        if (!blindSpotCells.has(rightKey)) {
          lines.push(`<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" class="blindspot-contour"/>`);
        }
      }
    }
    return `<svg class="board-range-svg" viewBox="0 0 ${BOARD_W * cellW} ${BOARD_H * cellH}" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>`;
  }
  function renderCardRangePreviewSVG(cardId) {
    const card = getCard(cardId);
    const ux = 1;
    const uy = 3;
    const rangeSet = /* @__PURE__ */ new Set();
    const blindSet = /* @__PURE__ */ new Set();
    const add = (set, x, y) => {
      if (x >= 0 && x < 3 && y >= 0 && y < 5) set.add(`${x},${y}`);
    };
    switch (cardId) {
      case "maap":
      case "soutou":
      case "kekkai":
      case "celebu":
      case "taakaku":
      case "dangan":
        add(rangeSet, ux, uy - 1);
        break;
      case "sasaki":
      case "sokudo":
      case "karaage":
      case "turmeric_rice":
      case "hard_rice":
      case "turmeric":
      case "jab_spam_man":
        add(rangeSet, ux, uy - 1);
        add(rangeSet, ux, uy + 1);
        add(rangeSet, ux - 1, uy);
        add(rangeSet, ux + 1, uy);
        break;
      case "ham":
        for (let y = 0; y < 5; y++) {
          for (let x = 0; x < 3; x++) {
            const d = Math.abs(x - ux) + Math.abs(y - uy);
            if (d >= 3 && d <= 4) add(rangeSet, x, y);
            else if (d >= 1 && d <= 2) add(blindSet, x, y);
          }
        }
        break;
      case "wani":
      case "free_naan":
        for (let y = 0; y < 5; y++) if (y !== uy) add(rangeSet, ux, y);
        add(rangeSet, ux - 1, uy);
        add(rangeSet, ux + 1, uy);
        break;
      case "corner_freeze":
        add(rangeSet, ux, uy - 2);
        add(rangeSet, ux, uy - 1);
        add(rangeSet, ux, uy + 1);
        break;
      case "kisei":
      case "spicy_thali":
      case "fukujinzuke":
      case "rakkyo":
      case "water_drinker":
      case "instant_coffee":
      case "big_naan":
      case "garam_masala":
      case "spice_100":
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
        for (let y = 0; y < 5; y++) {
          for (let x = 0; x < 3; x++) {
            const d = Math.abs(x - ux) + Math.abs(y - uy);
            if (d >= 1 && d <= 2) add(rangeSet, x, y);
          }
        }
        break;
      case "uyu":
      case "bad_footsies":
        add(rangeSet, 2, 1);
        add(blindSet, 0, 2);
        add(blindSet, 1, 2);
        break;
      case "ishi":
      case "second_day_pot":
      case "wrong_ratio":
      case "burnt_onion":
      case "cabinet_ashtray":
        add(rangeSet, ux, uy - 1);
        add(rangeSet, ux, uy - 2);
        break;
      case "neko":
      case "empty_retort":
      case "misunderstood_okizeme":
        add(rangeSet, ux, uy - 1);
        add(rangeSet, ux - 1, uy);
        add(rangeSet, ux + 1, uy);
        add(rangeSet, ux, uy + 1);
        add(rangeSet, ux, uy - 2);
        add(rangeSet, ux - 1, uy - 1);
        add(rangeSet, ux + 1, uy - 1);
        break;
      default:
        for (let y = 0; y < 5; y++) {
          for (let x = 0; x < 3; x++) {
            if (!(x === ux && y === uy)) add(rangeSet, x, y);
          }
        }
        break;
    }
    const originX = cardId === "uyu" || cardId === "bad_footsies" ? 0 : ux;
    const originY = uy;
    const cw = 15;
    const ch = 13;
    const pad = 3;
    const w = pad * 2 + cw * 3;
    const h = pad * 2 + ch * 5;
    let cells = "";
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 3; x++) {
        const rx = pad + x * cw;
        const ry = pad + y * ch;
        const k = `${x},${y}`;
        const isOrigin = x === originX && y === originY;
        const cls = isOrigin ? "rp-cell is-origin" : rangeSet.has(k) ? cardId === "doctor" || cardId === "sweet_lassi" || cardId === "coin_stack_spectator" ? "rp-cell is-heal" : "rp-cell is-range" : blindSet.has(k) ? "rp-cell is-blind" : "rp-cell";
        cells += `<rect x="${rx + 0.8}" y="${ry + 0.8}" width="${cw - 1.6}" height="${ch - 1.6}" rx="1.5" class="${cls}"/>`;
        if (isOrigin) {
          const cx = rx + cw / 2;
          const cy = ry + ch / 2;
          cells += `<polygon points="${cx},${cy - 4} ${cx + 4},${cy - 1} ${cx + 3.2},${cy + 4} ${cx - 3.2},${cy + 4} ${cx - 4},${cy - 1}" class="rp-piece"/>`;
        } else if (blindSet.has(k)) {
          cells += `<line x1="${rx + 3}" y1="${ry + 3}" x2="${rx + cw - 3}" y2="${ry + ch - 3}" class="rp-blind-x"/>`;
          cells += `<line x1="${rx + cw - 3}" y1="${ry + 3}" x2="${rx + 3}" y2="${ry + ch - 3}" class="rp-blind-x"/>`;
        }
      }
    }
    return `<svg class="range-preview-svg ${card.threat ? "is-threat" : ""}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="3" class="rp-frame"/>${cells}</svg>`;
  }

  // src/data/glossary.ts
  var GLOSSARY_ENTRIES = [
    {
      term: "\u63A7\u3048\u30FB\u51FA\u6483\uFF08\u30EA\u30B6\u30FC\u30D6\u5236\uFF09",
      tag: "\u57FA\u672C\u30EB\u30FC\u30EB",
      desc: "\u30D4\u30C3\u30AF\u3057\u305F3\u679A\u306E\u3046\u30612\u4F53\u3092\u521D\u671F\u914D\u7F6E\u3057\u3001\u6B8B\u308A1\u4F53\u306F\u5B8C\u5168\u516C\u958B\u306E\u300C\u63A7\u3048\u300D\u3068\u306A\u308B\u3002\u81EA\u5206\u306E\u624B\u756A\u306B1\u624B\u756A\u6D88\u8CBB\u3057\u3066\u81EA\u9663\u6700\u5F8C\u5217\u306E\u7A7A\u304D\u30DE\u30B9\u3078\u51FA\u6483\u3067\u304D\u3001\u51FA\u6483\u30BF\u30FC\u30F3\u306F\u884C\u52D5\u4E0D\u53EF\uFF08\u4FB5\u98DF\u4E2D\u3067\u3082\u51FA\u6483\u53EF\u30FB\u6700\u5F8C\u5217\u304C\u5168\u3066\u57CB\u307E\u3063\u3066\u3044\u308B\u5834\u5408\u306F\u51FA\u6483\u4E0D\u53EF\uFF09\u3002\u63A7\u3048\u3092\u51FA\u6483\u3055\u305B\u306A\u3044\u307E\u307E\u76E4\u9762\u306E2\u4F53\u304C\u5168\u6EC5\u3059\u308B\u3068\u6557\u5317\u3068\u306A\u308B\u3002"
    },
    {
      term: "\u8981\u6CE8\u610F\u30AB\u30FC\u30C9",
      tag: "\u533A\u5206",
      desc: "\u6731\u8272\u5730\u306E\u5F37\u529B\u306A\u4E3B\u5F79\u672D\u3002\u7AF6\u6280\u62BD\u9078\u3067\u306F3\xD73\u5171\u6709\u30D7\u30FC\u30EB\uFF089\u679A\uFF09\u306E\u4E2D\u306B\u6700\u59272\u679A\u307E\u3067\u51FA\u73FE\u3057\u3001\u5BFE\u5FDC\u3059\u308B\u5BFE\u7B56\u30AB\u30FC\u30C9\u3082\u6700\u4F4E1\u679A\u4FDD\u8A3C\u3055\u308C\u308B\u3002",
      cards: ["\u30DE\u30FC\u30D7", "\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC", "\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0"]
    },
    {
      term: "\u7A81\u9032",
      tag: "\u884C\u52D5",
      desc: "1\u30DE\u30B9\u79FB\u52D5\u3057\u3001\u79FB\u52D5\u5148\u304B\u3089\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B\u305D\u306E\u307E\u307E1\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u308B\u30021\u624B\u756A\u3067\u79FB\u52D5\u3068\u653B\u6483\u3092\u540C\u6642\u306B\u884C\u3046\u3002",
      cards: ["\u732B\u30D1\u30F3\u30C1"]
    },
    {
      term: "\u30C1\u30E3\u30FC\u30B8",
      tag: "\u884C\u52D5",
      desc: "1\u624B\u756A\u5F85\u6A5F\u3057\u3066\u300C\u6E9C\u3081\u300D\u72B6\u614B\u306B\u306A\u308B\u3002\u6B21\u306E\u624B\u756A\u4EE5\u964D\u3001\u8DDD\u96E23\u301C4\u30DE\u30B9\u306E\u65751\u4F53\u306B3\u30C0\u30E1\u30FC\u30B8\u3092\u653E\u3066\u308B\uFF08\u81F3\u8FD11\u301C2\u30DE\u30B9\u306F\u6B7B\u89D2\uFF09\u3002\u79FB\u52D5\u3059\u308B\u3068\u6E9C\u3081\u306F\u89E3\u9664\u3055\u308C\u308B\u3002",
      cards: ["\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0"]
    },
    {
      term: "\u30EF\u30FC\u30D7",
      tag: "\u79FB\u52D5",
      desc: "\u8DDD\u96E2\u3084\u969C\u5BB3\u7269\u3092\u554F\u308F\u305A\u3001\u76E4\u9762\u4E0A\u306E\u4EFB\u610F\u306E\u7A7A\u304D\u30DE\u30B9\u3078\u77AC\u9593\u79FB\u52D5\u3067\u304D\u308B\u3002",
      cards: ["\u79D2\u901F5\u30BF\u30FC\u30E0\u30E1\u30FC\u30C8\u30EB\u3067\u901A\u308A\u904E\u304E\u305F\u4F55\u304B"]
    },
    {
      term: "2\u30DE\u30B9\u8DF3\u8E8D",
      tag: "\u79FB\u52D5",
      desc: "\u4ED6\u306E\u99D2\u3092\u98DB\u3073\u8D8A\u3048\u3066\u3001\u3061\u3087\u3046\u3069\u8DDD\u96E22\uFF08\u30DE\u30F3\u30CF\u30C3\u30BF\u30F3\u8DDD\u96E22\uFF09\u306E\u7A7A\u304D\u30DE\u30B9\u3078\u79FB\u52D5\u3067\u304D\u308B\u3002",
      cards: ["\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38"]
    },
    {
      term: "\u62BC\u3057\u51FA\u3057",
      tag: "\u5F37\u5236\u79FB\u52D5",
      desc: "\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u305F\u5F8C\u3001\u5BFE\u8C61\u3092\u653B\u6483\u65B9\u5411\u30781\u30DE\u30B9\u62BC\u3057\u51FA\u3059\u3002\u62BC\u3057\u51FA\u3057\u5148\u304C\u76E4\u5916\u307E\u305F\u306F\u4ED6\u306E\u99D2\u3067\u585E\u304C\u3063\u3066\u3044\u308B\u5834\u5408\u306F\u79FB\u52D5\u305B\u305A\u3001\u8FFD\u52A0\u30C0\u30E1\u30FC\u30B8\u3082\u306A\u3044\u3002",
      cards: ["\u30DE\u30FC\u30D7", "\u30A2\u30A4\u30ED\u30DC\u30C3\u30C8\u3068\u30BB\u30EC\u30D6\u5A5A\u3057\u305F\u30BF\u30FC\u30DE\u30FC"]
    },
    {
      term: "\u5F15\u304D\u5BC4\u305B",
      tag: "\u5F37\u5236\u79FB\u52D5",
      desc: "\u540C\u3058\u7E26\u5217\uFF08\u540C\u5217\uFF09\u306B\u3044\u308B\u65751\u4F53\u3092\u81EA\u5206\u5074\u30781\u30DE\u30B9\u5F15\u304D\u5BC4\u305B\u30011\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u308B\u3002\u3059\u3067\u306B\u96A3\u63A5\u3059\u308B\u6575\u306A\u30892\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u308B\u3002\u624B\u524D\u304C\u585E\u304C\u3063\u3066\u3044\u308B\u5834\u5408\u306F\u79FB\u52D5\u3057\u306A\u3044\u3002",
      cards: ["\u30EF\u30CB\uFF08\u672C\u7269\uFF09"]
    },
    {
      term: "\u4F4D\u7F6E\u5165\u308C\u66FF\u3048",
      tag: "\u5F37\u5236\u79FB\u52D5",
      desc: "\u8DDD\u96E2\u7121\u5236\u9650\u3067\u76E4\u9762\u4E0A\u306E\u5473\u65B9\u307E\u305F\u306F\u65751\u4F53\u3068\u81EA\u5206\u306E\u4F4D\u7F6E\u3092\u5165\u308C\u66FF\u3048\u308B\u3002\u5BFE\u8C61\u304C\u6575\u306A\u30891\u30C0\u30E1\u30FC\u30B8\u3001\u5473\u65B9\u306A\u3089HP\u30921\u56DE\u5FA9\u3059\u308B\u3002",
      cards: ["\u4F50\u3005\u6728\u306E\u540D\u672D"]
    },
    {
      term: "\u7F60\u30FB\u79FB\u52D5\u4E0D\u53EF",
      tag: "\u8A2D\u7F6E\u30FB\u72B6\u614B\u7570\u5E38",
      desc: "\u7A7A\u304D\u30DE\u30B9\u306B\u7F60\u3092\u8A2D\u7F6E\u3059\u308B\u3002\u6575\u304C\u305D\u306E\u30DE\u30B9\u306B\u5165\u308B\u3068\u7F60\u304C\u767A\u52D5\u3057\u30013\u30C0\u30E1\u30FC\u30B8\uFF0B\u6B21\u306E\u624B\u756A\u306E\u9593\u300C\u79FB\u52D5\u4E0D\u53EF\uFF08\u7E1B\uFF09\u300D\u306B\u3059\u308B\u3002",
      cards: ["\u3086\u8650\u306E\u6ABB"]
    },
    {
      term: "\u5C01\u3058",
      tag: "\u72B6\u614B\u7570\u5E38",
      desc: "2\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u3064\u3064\u3001\u5BFE\u8C61\u306E\u30A2\u30AF\u30C6\u30A3\u30D6\u52B9\u679C\u304A\u3088\u3073\u30D1\u30C3\u30B7\u30D6\u52B9\u679C\u3092\u6B21\u306E\u624B\u756A\u307E\u3067\u7121\u52B9\u5316\u3059\u308B\uFF08\u901A\u5E38\u79FB\u52D5\u306F\u53EF\u80FD\uFF09\u3002",
      cards: ["\u66F8\u304D\u8FBC\u307F\u898F\u5236"]
    },
    {
      term: "\u7D50\u754C\uFF08\u30D1\u30C3\u30B7\u30D6\u9632\u8B77\uFF09",
      tag: "\u30D1\u30C3\u30B7\u30D6",
      desc: "\u540C\u3058\u7E26\u5217\u306B\u3044\u308B\u5473\u65B9\u306F\u3001\u7BC4\u56F2\u30C0\u30E1\u30FC\u30B8\u3084\u30D1\u30C3\u30B7\u30D6\u30C0\u30E1\u30FC\u30B8\uFF08\u30BF\u30FC\u89D2\u306E\u30E9\u30A6\u30F3\u30C9\u7D42\u4E86\u30C0\u30E1\u30FC\u30B8\u7B49\uFF09\u3092\u53D7\u3051\u306A\u3044\u3002\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\u306F\u9632\u3052\u306A\u3044\u3002",
      cards: ["\u5BBF\u306E\u7D50\u754C"]
    },
    {
      term: "\u7279\u52B9\uFF08HP6\u4EE5\u4E0A\uFF09",
      tag: "\u6761\u4EF6\u706B\u529B",
      desc: "\u5BFE\u8C61\u306E\u73FE\u5728HP\u304C6\u4EE5\u4E0A\u306A\u30894\u30C0\u30E1\u30FC\u30B8\u30015\u4EE5\u4E0B\u306A\u30892\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u308B\u3002\u9AD8HP\u306E\u58C1\u3084\u8981\u6CE8\u610F\u672D\u3078\u306E\u5207\u308A\u672D\u3002",
      cards: ["\u76F8\u5F53\u8001"]
    },
    {
      term: "\u56DE\u5FA9",
      tag: "\u652F\u63F4",
      desc: "\u5473\u65B91\u4F53\u306EHP\u3092\u56DE\u5FA9\u3059\u308B\uFF08\u6700\u5927HP\u3092\u8D85\u3048\u3066\u56DE\u5FA9\u306F\u3057\u306A\u3044\uFF09\u3002",
      cards: ["\u30C9\u30AF\u30BF\u30FC\u30E0", "\u4F50\u3005\u6728\u306E\u540D\u672D"]
    },
    {
      term: "\u4E2D\u592E\u5217\u5236\u5727",
      tag: "\u30D1\u30C3\u30B7\u30D6",
      desc: "\u30E9\u30A6\u30F3\u30C9\u7D42\u4E86\u6642\u3001\u4E2D\u592E\u5217\uFF083\u884C\u76EE\uFF09\u306B\u3044\u308B\u6575\u5168\u4F53\u306B1\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u308B\u3002\u5BBF\u306E\u7D50\u754C\u3068\u540C\u5217\u306E\u5473\u65B9\u306F\u9632\u8B77\u3055\u308C\u308B\u3002",
      cards: ["\u30BF\u30FC\u89D2"]
    },
    {
      term: "\u7279\u6B8A\u52DD\u5229",
      tag: "\u52DD\u5229\u6761\u4EF6",
      desc: "\u300C\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u300D\u304C\u4E2D\u592E\u5217\uFF083\u884C\u76EE\uFF09\u3067\u81EA\u5206\u306E\u624B\u756A\u7D42\u4E86\u3092\u7D2F\u8A083\u56DE\u8FCE\u3048\u308B\u3068\u3001\u6B8B\u5B58\u4F53\u6570\u306B\u95A2\u308F\u3089\u305A\u5373\u5EA7\u306B\u52DD\u5229\u3059\u308B\u3002",
      cards: ["\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC"]
    },
    {
      term: "\u8ABF\u5408\uFF08\u30AB\u30EC\u30FC\u7DE8\u30AD\u30FC\u30EF\u30FC\u30C9\uFF09",
      tag: "\u9663\u5F62\u30FB\u5F37\u5316",
      desc: "\u4ED6\u306E\u5473\u65B91\u4F53\u3068\u4E0A\u4E0B\u5DE6\u53F3\u306B\u96A3\u63A5\u3057\u3066\u3044\u308B\u72B6\u614B\u3067\u30A2\u30AF\u30C6\u30A3\u30D6\u52B9\u679C\u3092\u4F7F\u7528\u3059\u308B\u3068\u3001\u5F37\u5316\u52B9\u679C\uFF08\u30C0\u30E1\u30FC\u30B8\u5897\u52A0\u30FB\u7BC4\u56F2\u5316\u30FB\u56DE\u5FA9\u5F37\u5316\u30FB\u300E\u30AB\u30EC\u30FC\u300F\u3078\u306E\u5909\u8EAB\u306A\u3069\uFF09\u304C\u767A\u52D5\u3059\u308B\u3002\u6575\u306E\u300C\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73\u300D\u3068\u96A3\u63A5\u3057\u3066\u3044\u308B\u9593\u306F\u8ABF\u5408\u3092\u767A\u52D5\u3067\u304D\u306A\u3044\u3002",
      cards: [
        "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9",
        "\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC",
        "\u4E8C\u65E5\u76EE\u306E\u934B",
        "\u5177\u306E\u306A\u3044\u30EC\u30C8\u30EB\u30C8",
        "\u96A0\u3057\u5473\u306E\u30A4\u30F3\u30B9\u30BF\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC",
        "\u30EB\u30FC\u3068\u3054\u98EF\u306E\u914D\u5206\u3092\u9593\u9055\u3048\u305F\u76BF",
        "\u713C\u304D\u305F\u3066\u306E\u30CA\u30F3\uFF08\u3067\u304B\u3044\uFF09",
        "\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u306E\u84CB\u304C\u5916\u308C\u305F\u77AC\u9593",
        "\u30E9\u30C3\u30B7\u30FC\uFF08\u7518\u3059\u304E\u308B\uFF09"
      ]
    },
    {
      term: "\u5909\u8EAB\uFF08\u30AB\u30EC\u30FC\uFF09",
      tag: "\u8ABF\u5408\u30FB\u5909\u8EAB",
      desc: "\u300C\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300D\u304C\u5473\u65B9\u96A3\u63A5\u306E\u8ABF\u5408\u6761\u4EF6\u3092\u6E80\u305F\u3057\u3066\u767A\u52D5\u3059\u308B\u3068\u300E\u30AB\u30EC\u30FC\u300F\uFF08\u73FE\u5728HP+2\u30FB\u6700\u5927HP6\uFF0F2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3001\u96A3\u63A5\u306A\u30893\u30C0\u30E1\u30FC\u30B8\uFF09\u306B\u5909\u8EAB\u3059\u308B\uFF08\u6575\u96A3\u63A5\u6642\u306F1\u30C0\u30E1\u30FC\u30B8\u3082\u4E0E\u3048\u308B\uFF09\u3002\u96A3\u63A5\u76F8\u624B\u304C\u300C\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300D\u306A\u3089HP6\u306B\u5168\u56DE\u5FA9\u3059\u308B\u3002\u5909\u8EAB\u5F8C\u306F\u300C\u3089\u3063\u304D\u3087\u3046\u3092\u6700\u5F8C\u307E\u3067\u6B8B\u3059\u4EBA\u300D\u3084\u300C\u76F8\u5F53\u8001\u300D\u306E\u7279\u52B9\u5BFE\u8C61\u3068\u306A\u308B\u3002",
      cards: ["\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9", "\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF"]
    },
    {
      term: "\u8ABF\u5408\u5C01\u3058\u30FB\u5F37\u5316\u5C01\u3058",
      tag: "\u5BFE\u7B56\u30FB\u30D1\u30C3\u30B7\u30D6",
      desc: "\u300C\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73\u300D\u306F\u96A3\u63A5\u3059\u308B\u6575\u306E\u300E\u8ABF\u5408\u300F\u3092\u5E38\u6642\u5C01\u3058\u308B\u3002\u300C\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2\u300D\u306F2\u30DE\u30B9\u4EE5\u5185\u306E\u6575\u306B2\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u3001\u5BFE\u8C61\u306E\u5F37\u5316\u30FB\u8ABF\u5408\u30FB\u30D1\u30C3\u30B7\u30D6\u30921\u30BF\u30FC\u30F3\u5C01\u3058\u308B\u3002",
      cards: ["\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73", "\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2"]
    },
    {
      term: "\u30C0\u30E1\u30FC\u30B8\u53CD\u5C04",
      tag: "\u30D1\u30C3\u30B7\u30D6",
      desc: "\u300C\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E\u300D\u306B\u96A3\u63A5\u3059\u308B\u5473\u65B9\u304C\u4FB5\u98DF\u4EE5\u5916\u3067\u30C0\u30E1\u30FC\u30B8\u3092\u53D7\u3051\u305F\u3068\u304D\u3001\u653B\u6483\u8005\u306B1\u30C0\u30E1\u30FC\u30B8\u3092\u53CD\u5C04\u3059\u308B\u3002",
      cards: ["\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E"]
    },
    {
      term: "\u9023\u7E4B\uFF08\u683C\u30B2\u30FC\u7DE8\u30AD\u30FC\u30EF\u30FC\u30C9\uFF09",
      tag: "\u30DE\u30FC\u30AF\u6D88\u8CBB\u578B\u9023\u643A",
      desc: "\u81EA\u5206\u306E\u30E6\u30CB\u30C3\u30C8\u304C\u6575\u306B\u30C0\u30E1\u30FC\u30B8\uFF08\u307E\u305F\u306F\u62BC\u3057\u51FA\u3057\uFF09\u3092\u4E0E\u3048\u308B\u3068\u3001\u305D\u306E\u6575\u306B\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u304C\u4ED8\u4E0E\u3055\u308C\u308B\uFF08\u81EA\u8ECD\u306B\u3064\u304D\u76E4\u9762\u6700\u59271\u4F53\u30FB\u5225\u306E\u6575\u306B\u5F53\u3066\u308B\u3068\u4E0A\u66F8\u304D\uFF09\u3002\u30DE\u30FC\u30AF\u306F\u76F8\u624B\u304C\u79FB\u52D5\u3057\u3066\u3082\u6D88\u3048\u305A\u3001\u30DE\u30FC\u30AF\u3092\u4ED8\u3051\u305F\u306E\u3068\u306F\u5225\u306E\u5473\u65B9\u304C\u300E\u9023\u7E4B\u300F\u6301\u3061\u306E\u30A2\u30AF\u30C6\u30A3\u30D6\u52B9\u679C\u3092\u4F7F\u3046\u3068\u8FFD\u52A0\u52B9\u679C\u304C\u767A\u52D5\u3057\u3066\u30DE\u30FC\u30AF\u3092\u6D88\u8CBB\u3059\u308B\u3002\u30DE\u30FC\u30AF\u306F\u76E4\u9762\u4E0A\u306B\u5B8C\u5168\u60C5\u5831\u3068\u3057\u3066\u516C\u958B\u3055\u308C\u308B\u3002",
      cards: [
        "\u64EC\u97F3\u3057\u304B\u8A00\u308F\u306A\u3044\u683C\u30B2\u30FC\u30DE\u30FC",
        "\u6614\u306E\u30B3\u30F3\u30DC\u3092\u899A\u3048\u3066\u3044\u306A\u3044\u6307",
        "\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\uFF08\u65E9\u53E3\uFF09",
        "1\u30D5\u30EC\u30FC\u30E0\u3060\u3051\u898B\u3048\u305F\u52DD\u6A5F",
        "\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A\uFF08\u81EA\u79F0\uFF09"
      ]
    },
    {
      term: "\u30DE\u30FC\u30AF\u89E3\u9664\u30FB\u66B4\u308C\u53CD\u6483",
      tag: "\u683C\u30B2\u30FC\u7DE8\u5BFE\u7B56",
      desc: "\u300C\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044\u300D\u306F\u81EA\u5206\u304C\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u4ED8\u3051\u3089\u308C\u305F\u3068\u304D\u76F4\u3061\u306B\u30DE\u30FC\u30AF\u3092\u6D88\u3059\u3002\u300C\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA\u300D\u306F2\u30DE\u30B9\u4EE5\u5185\u306E\u6575\u306B1\u30C0\u30E1\u30FC\u30B8\u3092\u4E0E\u3048\u3064\u3064\u81EA\u8ECD\u306E\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u3092\u89E3\u9664\u3057\u3001\u89E3\u9664\u6210\u529F\u6642\u306F\u8FFD\u52A01\u30C0\u30E1\u30FC\u30B8\uFF08\u8A082\uFF09\u3002\u300C\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP\u300D\u306F\u81EA\u5206\u304C\u300E\u9023\u7E4B\u300F\u306E\u5BFE\u8C61\u306B\u306A\u3063\u305F\u3068\u304D\u653B\u6483\u8005\u306B2\u30C0\u30E1\u30FC\u30B8\u8FD4\u3059\u3002",
      cards: [
        "\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044",
        "\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA",
        "\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP",
        "\u30A2\u30B1\u30B3\u30F3\u306E\u30DC\u30BF\u30F3\u304C1\u500B\u6B7B\u3093\u3067\u308B"
      ]
    },
    {
      term: "\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3",
      tag: "\u76E4\u9762\u30EB\u30FC\u30EB",
      desc: "\u9577\u5F15\u304F\u5BFE\u5C40\u3092\u53CE\u675F\u3055\u305B\u308B\u305F\u3081\u3001\u7B2C12\u5DE1\u7D42\u4E86\u6642\u304B\u3089\u76E4\u9762\u304C\u6BB5\u968E\u7684\u306B\u4FB5\u98DF\u3055\u308C\u3001\u5BFE\u8C61\u30DE\u30B9\u4E0A\u306E\u5168\u99D2\u306B\u4E21\u8ECD\u540C\u6642\u30C0\u30E1\u30FC\u30B8\u304C\u5165\u308B\uFF0812R\u6700\u5F8C\u5217 \u4FB5\u98DF-1\u219214R2\u5217\u76EE \u4FB5\u98DF-1\u219216R\u516815\u30DE\u30B9 \u4FB5\u98DF-1\u219218R\u516815\u30DE\u30B9 \u4FB5\u98DF-2\uFF09\u3002"
    }
  ];
  var APP_VERSION = "v1.8";
  var CURRENT_EXPANSION_ID = "exp01";
  var CURRENT_EXPANSION_BADGE = "\u7B2C1\u5F3E\uFF0B\u30AB\u30EC\u30FC\u7DE8\uFF0B\u683C\u30B2\u30FC\u7DE8\uFF08\u516854\u679A\uFF09";

  // src/ui/arcadeCardCanvas.ts
  var PALETTE = {
    night: "#171a2e",
    wood: "#efe6d0",
    vermilion: "#e2553f",
    teal: "#6cc8bd",
    amber: "#f2b648",
    muted: "#4a4e69"
  };
  var CARD_W = 720;
  var CARD_H = 1040;
  var cachedLogoImg = null;
  var logoLoadAttempted = false;
  function loadLogoImage() {
    if (logoLoadAttempted) return Promise.resolve(cachedLogoImg);
    logoLoadAttempted = true;
    if (typeof Image === "undefined") return Promise.resolve(null);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        cachedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = "assets/logo.png";
    });
  }
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }
  function fitText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let out = text;
    while (out.length > 1 && ctx.measureText(`${out}\u2026`).width > maxWidth) {
      out = out.slice(0, -1);
    }
    return `${out}\u2026`;
  }
  async function drawArcadeRecordCanvas(canvas, run, best) {
    canvas.width = CARD_W;
    canvas.height = CARD_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const logoImg = await loadLogoImage();
    const reachedStage = run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
    const rankName = getBanzukeRankForStreak(run.streak);
    const wins = run.history.filter((m) => m.result === "win");
    const finalMatch = run.history[run.history.length - 1] ?? null;
    ctx.fillStyle = PALETTE.night;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    ctx.strokeStyle = PALETTE.amber;
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, CARD_W - 32, CARD_H - 32);
    const sheetX = 28;
    const sheetY = 28;
    const sheetW = CARD_W - 56;
    const sheetH = CARD_H - 56;
    drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 8);
    ctx.fillStyle = PALETTE.wood;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = PALETTE.night;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = PALETTE.muted;
    ctx.strokeRect(sheetX + 8, sheetY + 8, sheetW - 16, sheetH - 16);
    const roofX = sheetX + 12;
    const roofY = sheetY + 12;
    const roofW = sheetW - 24;
    const roofH = 92;
    drawRoundedRect(ctx, roofX, roofY, roofW, roofH, 4);
    ctx.fillStyle = PALETTE.night;
    ctx.fill();
    if (logoImg && logoImg.naturalWidth > 0) {
      const targetH = 74;
      const aspect = logoImg.naturalWidth / logoImg.naturalHeight;
      const targetW = Math.min(180, targetH * aspect);
      ctx.drawImage(logoImg, roofX + 14, roofY + (roofH - targetH) / 2, targetW, targetH);
    } else {
      ctx.fillStyle = PALETTE.wood;
      ctx.font = '400 28px "Dela Gothic One", sans-serif';
      ctx.textBaseline = "middle";
      ctx.fillText("\u30BF\u30FC\u30F3\u30BF", roofX + 20, roofY + 38);
      ctx.fillStyle = PALETTE.amber;
      ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
      ctx.fillText("TURN-TA", roofX + 22, roofY + 68);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '400 22px "Dela Gothic One", sans-serif';
    ctx.fillText("\u5BBF\u5834\u756A\u4ED8\u30FB\u30A2\u30FC\u30B1\u30FC\u30C9\u9023\u6226\u8A18\u9332", roofX + roofW - 18, roofY + 42);
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText(`${run.dateStr}  |  ${APP_VERSION}`, roofX + roofW - 18, roofY + 72);
    ctx.textAlign = "left";
    const heroX = sheetX + 20;
    const heroY = roofY + roofH + 16;
    const heroW = sheetW - 40;
    const heroH = 192;
    drawRoundedRect(ctx, heroX, heroY, heroW, heroH, 6);
    ctx.fillStyle = PALETTE.night;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.amber;
    ctx.stroke();
    const hankoSize = 114;
    const hankoX = heroX + 22;
    const hankoY = heroY + (heroH - hankoSize) / 2;
    drawRoundedRect(ctx, hankoX, hankoY, hankoSize, hankoSize, 6);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = PALETTE.wood;
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hankoX + 7, hankoY + 7, hankoSize - 14, hankoSize - 14);
    ctx.textAlign = "center";
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText("\u756A\u4ED8\u79F0\u53F7", hankoX + hankoSize / 2, hankoY + 28);
    ctx.font = `400 ${rankName.length >= 3 ? 28 : 34}px "Dela Gothic One", sans-serif`;
    ctx.fillText(rankName, hankoX + hankoSize / 2, hankoY + 72);
    ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText(`\u7B2C${reachedStage}\u6226\u5230\u9054`, hankoX + hankoSize / 2, hankoY + 98);
    const statX = hankoX + hankoSize + 28;
    ctx.textAlign = "left";
    ctx.fillStyle = PALETTE.teal;
    ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText("\u52DD\u3061\u629C\u304D\u8A18\u9332", statX, heroY + 42);
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '400 72px "Dela Gothic One", sans-serif';
    const streakNum = String(run.streak);
    ctx.fillText(streakNum, statX, heroY + 116);
    const numW = ctx.measureText(streakNum).width;
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '400 32px "Dela Gothic One", sans-serif';
    ctx.fillText("\u9023\u52DD", statX + numW + 8, heroY + 112);
    if (run.isNewBest && run.streak > 0) {
      const pillW = 152;
      const pillH = 30;
      const pillX = heroX + heroW - pillW - 18;
      const pillY = heroY + 20;
      drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 4);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = PALETTE.amber;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = PALETTE.wood;
      ctx.font = '400 15px "Dela Gothic One", sans-serif';
      ctx.fillText("\u81EA\u5DF1\u30D9\u30B9\u30C8\u66F4\u65B0\uFF01", pillX + pillW / 2, pillY + 21);
      ctx.textAlign = "left";
    }
    const stopLabel = run.endReason === "draw" ? `\u7B2C${reachedStage}\u6226 \u5F15\u5206\u7D42\u4E86\uFF08${finalMatch?.personaName ?? ""}\uFF09` : run.endReason === "retire" ? `\u7B2C${reachedStage}\u6226 \u9014\u4E2D\u7D42\u4E86` : finalMatch ? `\u7B2C${reachedStage}\u6226 ${finalMatch.personaName}\uFF08${finalMatch.tierName}\uFF09\u306B\u6557\u5317` : "\u5BFE\u5C40\u672A\u5B9F\u65BD";
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '700 16px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText(fitText(ctx, stopLabel, heroW - (statX - heroX) - 18), statX, heroY + 148);
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '700 15px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText(
      `\u81EA\u5DF1\u6700\u9AD8\uFF1A${Math.max(best.bestStreak, run.streak)}\u9023\u52DD\uFF08\u7B2C${Math.max(best.bestStage, reachedStage)}\u6226\u5230\u9054\uFF09`,
      statX,
      heroY + 174
    );
    const expSecX = sheetX + 20;
    const expSecY = heroY + heroH + 18;
    const expSecW = sheetW - 40;
    const expSecH = 122;
    drawRoundedRect(ctx, expSecX, expSecY, expSecW, expSecH, 5);
    ctx.fillStyle = PALETTE.wood;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.night;
    ctx.stroke();
    ctx.fillStyle = PALETTE.night;
    ctx.fillRect(expSecX, expSecY, expSecW, 32);
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '400 15px "Dela Gothic One", sans-serif';
    ctx.fillText("\u4F7F\u7528\u5F3E\u306E\u7D44\u307F\u5408\u308F\u305B\u5C65\u6B74", expSecX + 12, expSecY + 22);
    ctx.textAlign = "right";
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText(`\u5168${run.history.length}\u6226`, expSecX + expSecW - 12, expSecY + 21);
    ctx.textAlign = "left";
    const maxChips = 8;
    const shownExp = run.history.slice(0, maxChips);
    const chipCols = 4;
    const chipGap = 8;
    const chipAreaX = expSecX + 10;
    const chipAreaY = expSecY + 40;
    const chipW = (expSecW - 20 - chipGap * (chipCols - 1)) / chipCols;
    const chipH = 34;
    shownExp.forEach((rec, idx) => {
      const col = idx % chipCols;
      const row = Math.floor(idx / chipCols);
      const cx = chipAreaX + col * (chipW + chipGap);
      const cy = chipAreaY + row * (chipH + 6);
      drawRoundedRect(ctx, cx, cy, chipW, chipH, 4);
      ctx.fillStyle = rec.expansionKind === "all" ? PALETTE.night : rec.expansionKind === "mixed" ? PALETTE.muted : PALETTE.wood;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = rec.result === "win" ? PALETTE.teal : PALETTE.vermilion;
      ctx.stroke();
      const textColor = rec.expansionKind === "single" ? PALETTE.night : PALETTE.wood;
      ctx.fillStyle = textColor;
      ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
      const label = `${rec.stage}\u6226:${rec.expansionShortLabel}`;
      ctx.fillText(fitText(ctx, label, chipW - 12), cx + 6, cy + 22);
    });
    if (run.history.length > maxChips) {
      ctx.fillStyle = PALETTE.muted;
      ctx.font = '700 12px "Zen Kaku Gothic New", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(`\u2026\u307B\u304B ${run.history.length - maxChips}\u6226`, expSecX + expSecW - 12, expSecY + expSecH - 8);
      ctx.textAlign = "left";
    }
    const listX = sheetX + 20;
    const listY = expSecY + expSecH + 16;
    const listW = sheetW - 40;
    const footerH = 44;
    const listH = sheetY + sheetH - footerH - 14 - listY;
    drawRoundedRect(ctx, listX, listY, listW, listH, 5);
    ctx.fillStyle = PALETTE.wood;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = PALETTE.night;
    ctx.stroke();
    ctx.fillStyle = PALETTE.night;
    ctx.fillRect(listX, listY, listW, 34);
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '400 16px "Dela Gothic One", sans-serif';
    ctx.fillText("\u5012\u3057\u305FCPU\u306E\u65B9\u5411\u6027\u30FB\u5168\u5BFE\u6226\u756A\u4ED8", listX + 12, listY + 23);
    ctx.textAlign = "right";
    ctx.fillStyle = PALETTE.teal;
    ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText(`\u6483\u7834 ${wins.length}\u4EBA`, listX + listW - 12, listY + 22);
    ctx.textAlign = "left";
    const maxRows = 10;
    const displayRows = run.history.length <= maxRows ? run.history : [...run.history.slice(0, maxRows - 1), run.history[run.history.length - 1]];
    const omittedCount = Math.max(0, run.history.length - displayRows.length);
    const rowStartY = listY + 42;
    const availH = listH - 52 - (omittedCount > 0 ? 22 : 0);
    const rowH = Math.min(39, Math.floor(availH / Math.max(1, displayRows.length)));
    if (displayRows.length === 0) {
      ctx.fillStyle = PALETTE.muted;
      ctx.font = '700 18px "Zen Kaku Gothic New", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("\u5BFE\u5C40\u5C65\u6B74\u306A\u3057", listX + listW / 2, rowStartY + 60);
      ctx.textAlign = "left";
    } else {
      displayRows.forEach((rec, i) => {
        const ry = rowStartY + i * rowH;
        if (i % 2 === 1) {
          ctx.fillStyle = "rgba(23, 26, 46, 0.06)";
          ctx.fillRect(listX + 6, ry, listW - 12, rowH - 2);
        }
        ctx.strokeStyle = "rgba(74, 78, 105, 0.3)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(listX + 10, ry + rowH - 2);
        ctx.lineTo(listX + listW - 10, ry + rowH - 2);
        ctx.stroke();
        const midY = ry + Math.round(rowH * 0.65);
        ctx.fillStyle = PALETTE.night;
        ctx.font = '400 15px "Dela Gothic One", sans-serif';
        ctx.fillText(`${rec.stage}\u4EBA\u76EE`, listX + 14, midY);
        const resTag = rec.result === "win" ? "\u52DD" : rec.result === "lose" ? "\u6557" : "\u5F15";
        const resBg = rec.result === "win" ? PALETTE.teal : rec.result === "lose" ? PALETTE.vermilion : PALETTE.muted;
        const badgeY = ry + Math.floor((rowH - 24) / 2);
        drawRoundedRect(ctx, listX + 82, badgeY, 28, 24, 3);
        ctx.fillStyle = resBg;
        ctx.fill();
        ctx.textAlign = "center";
        ctx.fillStyle = rec.result === "win" ? PALETTE.night : PALETTE.wood;
        ctx.font = '400 14px "Dela Gothic One", sans-serif';
        ctx.fillText(resTag, listX + 96, badgeY + 18);
        ctx.textAlign = "left";
        drawRoundedRect(ctx, listX + 120, badgeY, 24, 24, 3);
        ctx.fillStyle = PALETTE.night;
        ctx.fill();
        ctx.textAlign = "center";
        ctx.fillStyle = PALETTE.amber;
        ctx.font = '400 13px "Dela Gothic One", sans-serif';
        ctx.fillText(rec.personaBadgeChar, listX + 132, badgeY + 17);
        ctx.textAlign = "left";
        ctx.fillStyle = PALETTE.night;
        ctx.font = '400 15px "Dela Gothic One", sans-serif';
        ctx.fillText(rec.personaName, listX + 150, midY);
        ctx.fillStyle = PALETTE.muted;
        ctx.font = '700 13.5px "Zen Kaku Gothic New", sans-serif';
        ctx.fillText(`(${rec.tierName})`, listX + 230, midY);
        ctx.fillStyle = PALETTE.night;
        ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
        ctx.fillText(fitText(ctx, rec.expansionShortLabel, 158), listX + 314, midY);
        ctx.textAlign = "right";
        const ruleTag = rec.killsToWin === 2 ? "2\u4F53\u6226\u30FB" : "";
        ctx.fillStyle = rec.killsToWin === 2 ? PALETTE.vermilion : PALETTE.muted;
        ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
        ctx.fillText(`${ruleTag}R${rec.rounds}/${rec.turns}\u624B`, listX + listW - 14, midY);
        ctx.textAlign = "left";
      });
      if (omittedCount > 0) {
        ctx.fillStyle = PALETTE.muted;
        ctx.font = '700 13px "Zen Kaku Gothic New", sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(
          `\uFF08\u9014\u4E2D ${omittedCount}\u6226\u7701\u7565\u30FB\u5168${wins.length}\u52DD\u306E\u9023\u52DD\u756A\u4ED8\uFF09`,
          listX + listW / 2,
          listY + listH - 10
        );
        ctx.textAlign = "left";
      }
    }
    const footY = sheetY + sheetH - footerH - 8;
    ctx.fillStyle = PALETTE.night;
    drawRoundedRect(ctx, sheetX + 20, footY, sheetW - 40, footerH - 4, 4);
    ctx.fill();
    ctx.fillStyle = PALETTE.wood;
    ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText("\u5BBF\u5834\u756A\u4ED8\u5408\u6226 \u30BF\u30FC\u30F3\u30BF\uFF08TURN-TA\uFF09", sheetX + 34, footY + 25);
    ctx.textAlign = "right";
    ctx.fillStyle = PALETTE.amber;
    ctx.font = '700 14px "Zen Kaku Gothic New", sans-serif';
    ctx.fillText("#\u30BF\u30FC\u30F3\u30BF #\u30A2\u30FC\u30B1\u30FC\u30C9\u9023\u52DD\u756A\u4ED8", sheetX + sheetW - 34, footY + 25);
    ctx.textAlign = "left";
  }
  function buildArcadeRecordFilename(run) {
    const compactDate = run.dateStr.replace(/\./g, "");
    return `turn-ta-arcade-${compactDate}-${run.streak}wins.png`;
  }
  async function generateArcadeRecordPng(run, best) {
    const canvas = document.createElement("canvas");
    await drawArcadeRecordCanvas(canvas, run, best);
    const filename = buildArcadeRecordFilename(run);
    const dataUrl = canvas.toDataURL("image/png");
    const blob = await new Promise((resolve) => {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob((b) => resolve(b), "image/png");
      } else {
        resolve(null);
      }
    });
    return { dataUrl, blob, filename };
  }
  async function shareOrDownloadArcadeRecord(run, best, preferDownload = false) {
    const { dataUrl, blob, filename } = await generateArcadeRecordPng(run, best);
    const rank = getBanzukeRankForStreak(run.streak);
    const shareText = `\u30BF\u30FC\u30F3\u30BF\uFF08TURN-TA\uFF09\u30A2\u30FC\u30B1\u30FC\u30C9\u30E2\u30FC\u30C9\uFF1A${run.streak}\u9023\u52DD\uFF08\u79F0\u53F7\uFF1A${rank}\uFF09\uFF01 #\u30BF\u30FC\u30F3\u30BF`;
    if (!preferDownload && blob && typeof File !== "undefined" && typeof navigator !== "undefined") {
      const file = new File([blob], filename, { type: "image/png" });
      const nav = navigator;
      if (typeof nav.share === "function" && typeof nav.canShare === "function") {
        try {
          if (nav.canShare({ files: [file] })) {
            await nav.share({
              title: "\u30BF\u30FC\u30F3\u30BF \u30A2\u30FC\u30B1\u30FC\u30C9\u9023\u6226\u8A18\u9332",
              text: shareText,
              files: [file]
            });
            return { method: "share", filename };
          }
        } catch (err) {
          if (err && typeof err === "object" && err.name === "AbortError") {
            return { method: "share", filename, cancelled: true };
          }
        }
      }
    }
    const link = document.createElement("a");
    link.href = blob ? URL.createObjectURL(blob) : dataUrl;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (blob) {
      window.setTimeout(() => URL.revokeObjectURL(link.href), 2e3);
    }
    return { method: "download", filename };
  }

  // src/audio/sfx.ts
  var SoundEngine = class {
    constructor() {
      __publicField(this, "ctx", null);
      __publicField(this, "muted", false);
    }
    ensureCtx() {
      if (this.muted || typeof window === "undefined") return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          this.ctx = new AC();
        } catch {
          return null;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      return this.ctx;
    }
    /** Crisp shogi woodblock clack */
    playWoodClack(pitch = 520, gainVal = 0.18) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + 0.065);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.075);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    }
    /** Heavy ink stamp for threat card pick */
    playThreatStamp() {
      this.playWoodClack(260, 0.26);
      setTimeout(() => this.playWoodClack(180, 0.22), 55);
    }
    /** Sharp impact hit */
    playDamage() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.11);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
    /** Gentle chime for healing */
    playHeal() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    }
    /** Deep drum thud for erosion expansion */
    playErosion() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.28);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    }
    /** Crisp active-skill cut-in clap (hyoshigi wood clapper) */
    playActiveCutin(isThreat = false) {
      this.playWoodClack(isThreat ? 380 : 640, 0.22);
      setTimeout(() => this.playWoodClack(isThreat ? 520 : 840, 0.16), 65);
    }
    /** Sliding whoosh for push / pull / swap */
    playSlide() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    }
    /** High shimmer for warp */
    playWarp() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.12);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    }
    /** Match end cadence */
    playWin(won) {
      this.playMatchEnd(won ? "win" : "lose");
    }
    playMatchEnd(outcome) {
      if (outcome === "win") {
        const notes = [440, 554.37, 659.25, 880];
        notes.forEach((f, i) => {
          setTimeout(() => this.playWoodClack(f, 0.17), i * 105);
        });
      } else if (outcome === "lose") {
        const notes = [349.23, 311.13, 261.63];
        notes.forEach((f, i) => {
          setTimeout(() => this.playWoodClack(f, 0.12), i * 150);
        });
      } else {
        const notes = [440, 392, 440];
        notes.forEach((f, i) => {
          setTimeout(() => this.playWoodClack(f, 0.13), i * 130);
        });
      }
    }
  };
  var sfx = new SoundEngine();

  // src/audio/bgm.ts
  var TRACK_URLS = {
    battle: "assets/audio/bgm-battle.mp3",
    story: "assets/audio/bgm-story.mp3"
  };
  var TARGET_VOLUME = 0.36;
  var FADE_IN_SEC = 0.42;
  var FADE_OUT_SEC = 0.36;
  var MUTE_FADE_SEC = 0.14;
  var BgmEngine = class {
    constructor() {
      __publicField(this, "desiredTrack", null);
      __publicField(this, "playingTrack", null);
      __publicField(this, "muted", false);
      __publicField(this, "unlocked", false);
      __publicField(this, "transitionSeq", 0);
      // Web Audio API path (gapless loop + click-free GainNode fades over HTTP/HTTPS)
      __publicField(this, "ctx", null);
      __publicField(this, "buffers", /* @__PURE__ */ new Map());
      __publicField(this, "inflightLoads", /* @__PURE__ */ new Map());
      __publicField(this, "failedTracks", /* @__PURE__ */ new Set());
      __publicField(this, "activeWebNode", null);
      // HTMLAudioElement fallback path (used for file:// where fetch() is blocked by CORS)
      __publicField(this, "htmlAudios", /* @__PURE__ */ new Map());
      __publicField(this, "htmlFadeRaf", null);
      __publicField(this, "activeHtmlTrack", null);
      __publicField(this, "listenersBound", false);
      this.bindLifecycleListeners();
    }
    useWebAudio() {
      if (typeof window === "undefined") return false;
      if (window.location?.protocol === "file:") return false;
      const AC = window.AudioContext || window.webkitAudioContext;
      return typeof AC === "function" && typeof window.fetch === "function";
    }
    bindLifecycleListeners() {
      if (this.listenersBound || typeof window === "undefined") return;
      this.listenersBound = true;
      const onFirstGesture = () => {
        if (this.unlocked) return;
        this.unlocked = true;
        window.removeEventListener("pointerdown", onFirstGesture, true);
        window.removeEventListener("keydown", onFirstGesture, true);
        window.removeEventListener("touchstart", onFirstGesture, true);
        window.removeEventListener("click", onFirstGesture, true);
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {
          });
        }
        if (!this.muted && this.desiredTrack) {
          void this.syncPlayback();
        }
      };
      window.addEventListener("pointerdown", onFirstGesture, { capture: true, passive: true });
      window.addEventListener("keydown", onFirstGesture, { capture: true, passive: true });
      window.addEventListener("touchstart", onFirstGesture, { capture: true, passive: true });
      window.addEventListener("click", onFirstGesture, { capture: true, passive: true });
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", () => {
          if (!this.unlocked) return;
          if (document.hidden) {
            this.pauseForBackground();
          } else if (!this.muted) {
            this.resumeFromBackground();
          }
        });
      }
    }
    ensureContext() {
      if (!this.useWebAudio()) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try {
          this.ctx = new AC();
        } catch {
          return null;
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      return this.ctx;
    }
    /** Set muted state (syncs with sfx.muted and persisted settings). */
    setMuted(muted) {
      if (this.muted === muted) return;
      this.muted = muted;
      if (this.muted) {
        this.fadeOutAll(MUTE_FADE_SEC);
      } else if (this.unlocked && this.desiredTrack) {
        void this.syncPlayback();
      }
    }
    /** Request a track for the current screen ('battle' | 'story' | null). */
    setTrack(track) {
      if (this.desiredTrack === track && (track === null || this.playingTrack === track)) {
        return;
      }
      this.desiredTrack = track;
      if (!this.unlocked) return;
      if (this.muted) {
        if (track === null) this.playingTrack = null;
        return;
      }
      void this.syncPlayback();
    }
    async loadBuffer(track) {
      if (this.buffers.has(track)) return this.buffers.get(track);
      if (this.failedTracks.has(track)) return null;
      const existing = this.inflightLoads.get(track);
      if (existing) return existing;
      const promise = (async () => {
        const ctx = this.ensureContext();
        if (!ctx) return null;
        try {
          const res = await fetch(TRACK_URLS[track]);
          if (!res.ok) {
            this.failedTracks.add(track);
            return null;
          }
          const arr = await res.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arr.slice(0));
          this.buffers.set(track, decoded);
          return decoded;
        } catch {
          this.failedTracks.add(track);
          return null;
        } finally {
          this.inflightLoads.delete(track);
        }
      })();
      this.inflightLoads.set(track, promise);
      return promise;
    }
    async syncPlayback() {
      const seq = ++this.transitionSeq;
      const target = this.desiredTrack;
      if (this.muted || !this.unlocked || target === null) {
        this.fadeOutAll(FADE_OUT_SEC);
        return;
      }
      if (this.playingTrack === target) {
        return;
      }
      if (this.useWebAudio()) {
        await this.playWebAudioTrack(target, seq);
      } else {
        this.playHtmlAudioTrack(target, seq);
      }
    }
    async playWebAudioTrack(track, seq) {
      const ctx = this.ensureContext();
      if (!ctx) {
        this.playHtmlAudioTrack(track, seq);
        return;
      }
      const buffer = await this.loadBuffer(track);
      if (seq !== this.transitionSeq || this.muted || this.desiredTrack !== track) return;
      if (!buffer) {
        this.fadeOutAll(FADE_OUT_SEC);
        return;
      }
      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
        }
      }
      if (seq !== this.transitionSeq || this.muted || this.desiredTrack !== track) return;
      this.stopWebAudioNode(this.activeWebNode, FADE_OUT_SEC);
      this.activeWebNode = null;
      try {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        const gain = ctx.createGain();
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(1e-4, now);
        gain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start(0);
        this.activeWebNode = { track, source, gain };
        this.playingTrack = track;
      } catch {
        this.playingTrack = null;
      }
    }
    stopWebAudioNode(node, fadeSec) {
      if (!node || !this.ctx) return;
      const now = this.ctx.currentTime;
      try {
        const currentVal = Math.max(1e-4, node.gain.gain.value);
        node.gain.gain.cancelScheduledValues(now);
        node.gain.gain.setValueAtTime(currentVal, now);
        node.gain.gain.linearRampToValueAtTime(1e-4, now + fadeSec);
        node.source.stop(now + fadeSec + 0.04);
        node.source.onended = () => {
          try {
            node.source.disconnect();
            node.gain.disconnect();
          } catch {
          }
        };
      } catch {
        try {
          node.source.stop();
        } catch {
        }
      }
    }
    getOrCreateHtmlAudio(track) {
      let audio = this.htmlAudios.get(track);
      if (!audio) {
        audio = new Audio(TRACK_URLS[track]);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0;
        audio.addEventListener("error", () => {
          this.failedTracks.add(track);
          if (this.activeHtmlTrack === track) {
            this.activeHtmlTrack = null;
            this.playingTrack = null;
          }
        });
        this.htmlAudios.set(track, audio);
      }
      return audio;
    }
    cancelHtmlFade() {
      if (this.htmlFadeRaf !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(this.htmlFadeRaf);
        this.htmlFadeRaf = null;
      }
    }
    playHtmlAudioTrack(track, seq) {
      if (this.failedTracks.has(track)) {
        this.fadeOutAll(FADE_OUT_SEC);
        return;
      }
      const prevTrack = this.activeHtmlTrack;
      const prevAudio = prevTrack ? this.htmlAudios.get(prevTrack) ?? null : null;
      const nextAudio = this.getOrCreateHtmlAudio(track);
      this.cancelHtmlFade();
      nextAudio.volume = 0;
      const playPromise = nextAudio.play();
      if (playPromise) {
        playPromise.catch(() => {
          if (this.activeHtmlTrack === track) {
            this.activeHtmlTrack = null;
            this.playingTrack = null;
          }
        });
      }
      this.activeHtmlTrack = track;
      this.playingTrack = track;
      const startTime = performance.now();
      const prevStartVol = prevAudio ? prevAudio.volume : 0;
      const durMs = FADE_IN_SEC * 1e3;
      const step = (now) => {
        if (seq !== this.transitionSeq || this.muted) return;
        const t = Math.min(1, (now - startTime) / durMs);
        nextAudio.volume = Math.min(TARGET_VOLUME, TARGET_VOLUME * t);
        if (prevAudio && prevAudio !== nextAudio) {
          prevAudio.volume = Math.max(0, prevStartVol * (1 - t));
          if (t >= 1) {
            prevAudio.pause();
            prevAudio.currentTime = 0;
          }
        }
        if (t < 1) {
          this.htmlFadeRaf = requestAnimationFrame(step);
        } else {
          this.htmlFadeRaf = null;
        }
      };
      this.htmlFadeRaf = requestAnimationFrame(step);
    }
    fadeOutAll(fadeSec) {
      this.transitionSeq++;
      this.playingTrack = null;
      if (this.activeWebNode) {
        this.stopWebAudioNode(this.activeWebNode, fadeSec);
        this.activeWebNode = null;
      }
      if (this.activeHtmlTrack) {
        const audio = this.htmlAudios.get(this.activeHtmlTrack);
        this.activeHtmlTrack = null;
        this.cancelHtmlFade();
        if (audio && !audio.paused) {
          const startVol = audio.volume;
          const startTime = performance.now();
          const durMs = Math.max(60, fadeSec * 1e3);
          const step = (now) => {
            const t = Math.min(1, (now - startTime) / durMs);
            audio.volume = Math.max(0, startVol * (1 - t));
            if (t < 1) {
              this.htmlFadeRaf = requestAnimationFrame(step);
            } else {
              audio.pause();
              this.htmlFadeRaf = null;
            }
          };
          this.htmlFadeRaf = requestAnimationFrame(step);
        }
      }
    }
    pauseForBackground() {
      if (this.ctx && this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {
        });
      }
      if (this.activeHtmlTrack) {
        const audio = this.htmlAudios.get(this.activeHtmlTrack);
        if (audio && !audio.paused) audio.pause();
      }
    }
    resumeFromBackground() {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      if (this.activeHtmlTrack) {
        const audio = this.htmlAudios.get(this.activeHtmlTrack);
        if (audio && audio.paused) audio.play().catch(() => {
        });
      }
    }
    getDebugState() {
      return {
        desiredTrack: this.desiredTrack,
        playingTrack: this.playingTrack,
        muted: this.muted,
        unlocked: this.unlocked,
        mode: this.useWebAudio() ? "webaudio" : "htmlaudio",
        loadedTracks: [...this.buffers.keys()],
        failedTracks: [...this.failedTracks]
      };
    }
  };
  var bgm = new BgmEngine();

  // src/data/story.ts
  var STORY_ARCS = [
    {
      id: "exp01",
      badge: "\u7B2C1\u5F3E",
      shortTitle: "\u7B2C1\u5F3E\uFF1A\u5165\u9580\u7DE8",
      title: "\u30BF\u30FC\u5BBF\u30FB\u5165\u9580\u7DE8",
      subtitle: "\u5BBF\u306E\u5EA7\u5B66\u30FB\u5165\u9580\u7DE8\uFF08\u51684\u8A71\uFF09",
      finaleSub: "\u7B2C1\u5F3E\uFF1A\u57FA\u672C\u30BB\u30C3\u30C8 \u51684\u8A71 \u8AAD\u4E86",
      epPrefix: "",
      okamiSub: "\u30BF\u30FC\u5BBF\u30FB\u6848\u5185\u5F79"
    },
    {
      id: "exp02",
      badge: "\u7B2C2\u5F3E",
      shortTitle: "\u7B2C2\u5F3E\uFF1A\u30AB\u30EC\u30FC\u7DE8",
      title: "\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225",
      subtitle: "\u307E\u304B\u306A\u3044\u5834\u30FB\u300E\u8ABF\u5408\u300F\u7DE8\uFF08\u51684\u8A71\uFF09",
      finaleSub: "\u7B2C2\u5F3E\uFF1A\u30AB\u30EC\u30FC\u7DE8 \u51684\u8A71 \u8AAD\u4E86",
      epPrefix: "\u30AB\u30EC\u30FC\u7DE8",
      okamiSub: "\u307E\u304B\u306A\u3044\u5834\u30FB\u6848\u5185\u5F79"
    },
    {
      id: "exp03",
      badge: "\u7B2C3\u5F3E",
      shortTitle: "\u7B2C3\u5F3E\uFF1A\u683C\u30B2\u30FC\u7DE8",
      title: "\u9023\u7E4B\u306E\u7A3D\u53E4\u5834",
      subtitle: "\u7A3D\u53E4\u5834\u30FB\u300E\u9023\u7E4B\u300F\u7DE8\uFF08\u51684\u8A71\uFF09",
      finaleSub: "\u7B2C3\u5F3E\uFF1A\u683C\u30B2\u30FC\u7DE8 \u51684\u8A71 \u8AAD\u4E86",
      epPrefix: "\u683C\u30B2\u30FC\u7DE8",
      okamiSub: "\u7A3D\u53E4\u5834\u30FB\u6848\u5185\u5F79"
    }
  ];
  var STORY_EPISODES = [
    {
      id: 1,
      arc: "exp01",
      arcEpisodeNum: 1,
      numeral: "\u7B2C\u4E00\u8A71",
      title: "\u96A3\u306E\u7A74\u3068\u3001\u5510\u63DA\u3052\u3068\u3001\u732B\u30D1\u30F3\u30C1",
      opponentName: "\u5E38\u9023\u5BA2\u30FB\u30BF\u30CA\u30AB",
      opponentShort: "\u30BF\u30CA\u30AB",
      themeSummary: "\u5B8C\u5168\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB\u30FB\u57FA\u672C\u64CD\u4F5C\u30FB\u4F4D\u7F6E\u5E72\u6E09\u30FB\u63A7\u3048\u51FA\u6483",
      scene: "entrance",
      sceneLabel: "\u30BF\u30FC\u5BBF\u30FB\u7384\u95A2\u5ECA\u4E0B",
      isFixedTutorial: true,
      cpuPicks: ["ham", "sokudo", "nafuda"],
      cpuDifficulty: "story1",
      playerDraftPool: [
        "ham",
        "wani",
        "sokudo",
        "kisei",
        "celebu",
        "dangan",
        "nafuda",
        "karaage",
        "neko"
      ],
      recommendedCards: ["wani", "celebu", "dangan"],
      draftHint: "\u5973\u5C06\u306E\u6848\u5185\u306B\u5F93\u3063\u30663\u679A\u3092\u9078\u629E\uFF08\u5B8C\u5168\u56FA\u5B9A\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB\uFF09",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u6697\u3044\u753B\u9762\u3002\u9060\u304F\u3067\u8AB0\u304B\u304C\u558B\u3063\u3066\u3044\u308B\u58F0\uFF09",
          mood: "dark"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5BB6\u306E\u96A3\u306B\u7A74\u304C\u3067\u304D\u3066\u3044\u305F\u3002\u6628\u65E5\u307E\u3067\u306F\u99D0\u8ECA\u5834\u3060\u3063\u305F\u6C17\u304C\u3059\u308B\u300D",
          eventArt: {
            src: "assets/story/ep1-hole-inn.jpg",
            alt: "\u5BB6\u306E\u96A3\u306B\u3067\u304D\u305F\u7A74\u3068\u660E\u304B\u308A\u306E\u5148\u306E\u30BF\u30FC\u5BBF\u306E\u6696\u7C3E"
          },
          mood: "dark"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u964D\u308A\u3066\u307F\u305F\u3089\u3001\u5ECA\u4E0B\u3060\u3063\u305F\u3002\u3084\u3051\u306B\u660E\u308B\u3044\u300D",
          eventArt: {
            src: "assets/story/ep1-hole-inn.jpg",
            alt: "\u5BB6\u306E\u96A3\u306B\u3067\u304D\u305F\u7A74\u3068\u660E\u304B\u308A\u306E\u5148\u306E\u30BF\u30FC\u5BBF\u306E\u6696\u7C3E"
          }
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u6696\u7C3E\u306B\u300E\u30BF\u30FC\u5BBF\u300F\u306E\u6587\u5B57\u3002\u5965\u304B\u3089\u58F0\u304C\u805E\u3053\u3048\u308B\uFF09",
          eventArt: {
            src: "assets/story/ep1-hole-inn.jpg",
            alt: "\u5BB6\u306E\u96A3\u306B\u3067\u304D\u305F\u7A74\u3068\u660E\u304B\u308A\u306E\u5148\u306E\u30BF\u30FC\u5BBF\u306E\u6696\u7C3E"
          }
        },
        {
          speaker: "\u5965\u306E\u58F0A",
          kind: "voice",
          text: "\u300C\u3060\u304B\u3089\u30A8\u30A2\u30D7\u306F\u9ED9\u3063\u3066\u308D\u3002\u5510\u63DA\u3052\u30B3\u30F3\u30DC\u306E\u96A3\u63A52\u30C0\u30E1\u3092\u8210\u3081\u308B\u306A\u300D",
          showcaseCards: ["karaage"]
        },
        {
          speaker: "\u5965\u306E\u58F0B",
          kind: "voice",
          text: "\u300C\u732B\u30D1\u30F3\u30C1\u3067\u7A81\u9032\u3057\u305F\u3089\u5148\u624B\u53D6\u308C\u308B\u3060\u308D\u3002\u673A\u4E0A\u8AD6\u4E59\u300D",
          showcaseCards: ["karaage", "neko"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u3046\u308B\u3055\u3044\u306A\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u6696\u7C3E\u306E\u5965\u304B\u3089\u5973\u5C06\u304C\u73FE\u308C\u308B\uFF09"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u305B\u3002\u300E\u30BF\u30FC\u5BBF\u300F\u3078\u3088\u3046\u3053\u305D\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3053\u3053\u306F\u5BBF\u5C4B\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306F\u3044\u3002\u7279\u7570\u70B9\u306E\u5BBF\u5C4B\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u7686\u3055\u307E\u3001\u5965\u3067\u300E\u30BF\u30FC\u30E0\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u300F\u306E\u7D9A\u304D\u3092\u306A\u3055\u3063\u3066\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u3046\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u90E8\u5C4B\u3068\u3001\u8B70\u8AD6\u7528\u306E\u6728\u672D\u3092\u3054\u7528\u610F\u3044\u305F\u3057\u307E\u3057\u305F\u3002\u3069\u3046\u305E\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u6D74\u8863\u59FF\u306E\u7537\u30FB\u30BF\u30CA\u30AB\u304C\u8FD1\u3065\u3044\u3066\u304F\u308B\uFF09"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u304A\u3044\u3001\u65B0\u5165\u308A\u3002\u304A\u524D\u3001\u5510\u63DA\u3052\u30B3\u30F3\u30DC\u3068\u732B\u30D1\u30F3\u30C1\u3001\u3069\u3063\u3061\u304C\u5F37\u3044\u3068\u601D\u3046\u300D",
          showcaseCards: ["karaage", "neko"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5510\u63DA\u3052\u306F\u98DF\u3079\u7269\u3067\u3059\u3088\u306D\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u306F\u3042\uFF1F\u3000\u30A8\u30A2\u30D7\u304B\u3002\u3044\u3044\u304B\u3089\u5EA7\u308C\u3002\u76E4\u9762\u3067\u5206\u304B\u3089\u305B\u3066\u3084\u308B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u30BF\u30CA\u30AB\u69D8\u3001\u304A\u5BA2\u69D8\u306F\u307E\u3060\u304A\u7740\u304D\u306B\u306A\u3063\u305F\u3070\u304B\u308A\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u307E\u305A\u306F\u5F53\u9928\u306E\u300E\u57FA\u672C\u306E\u578B\u300F\u3092\u4E00\u5C40\u3001\u306A\u305E\u3063\u3066\u3044\u305F\u3060\u304D\u307E\u3059\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3042\uFF1F\u3000\u307E\u305F\u30A2\u30EC\u304B\u3088\u3002\u4FFA\u306F\u5510\u63DA\u3052\u3068\u732B\u30D1\u30F3\u30C1\u3067\u6BB4\u308A\u5408\u3044\u305F\u3044\u3093\u3060\u304C\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u624B\u304C\u7A7A\u3044\u3066\u304A\u308A\u307E\u3057\u305F\u306E\u3067\u3001\u3044\u3064\u3082\u306E\u7A3D\u53E4\u5F79\u3092\u304A\u9858\u3044\u3067\u304D\u307E\u3059\u3067\u3057\u3087\u3046\u304B\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u30C1\u30C3\u3001\u5206\u304B\u3063\u305F\u3088\u3002\u53F0\u672C\u3069\u304A\u308A\u300E\u751F\u30CF\u30FC\u30E0\u300F\u5074\u3092\u3084\u308C\u3070\u3044\u3044\u3093\u3060\u308D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5B9F\u969B\u306E\u5BFE\u5C40\u3067\u306F\u3001\u672D\u9078\u3073\u3082\u914D\u7F6E\u3082\u3059\u3079\u3066\u304A\u5BA2\u69D8\u306E\u81EA\u7531\u3067\u3054\u3056\u3044\u307E\u3059\u304C\u3001\u521D\u56DE\u306E\u307F\u7DF4\u7FD2\u7528\u306E\u578B\u3068\u3057\u3066\u624B\u9806\u3092\u3054\u6848\u5185\u3044\u305F\u3057\u307E\u3059\u3002\u304A\u8336\u306F\u3042\u3068\u3067\u304A\u6301\u3061\u3057\u307E\u3059\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u30DE\u30B8\u304B\u3088\u3002\u7A3D\u53E4\u5F79\u306A\u306E\u306B\u666E\u901A\u306B\u8CA0\u3051\u308B\u3068\u8179\u7ACB\u3064\u306A\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u52DD\u3061\u307E\u3057\u305F\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u30C1\u30C3\u3001\u751F\u30CF\u30FC\u30E0\u306F\u4FFA\u306E\u672C\u8077\u3058\u3083\u306D\u3048\u3093\u3060\u3002\u6B21\u306F\u5510\u63DA\u3052\u3068\u732B\u30D1\u30F3\u30C1\u3067\u76F8\u624B\u3057\u3066\u3084\u308B\u304B\u3089\u306A\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30BF\u30CA\u30AB\u3001\u53BB\u308B\uFF09"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u75B2\u308C\u3055\u307E\u3067\u3054\u3056\u3044\u307E\u3057\u305F\u3002\u57FA\u672C\u306E\u578B\u306F\u4EE5\u4E0A\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3053\u306E\u5148\u306E\u5BFE\u5C40\u306F\u3001\u30C9\u30E9\u30D5\u30C8\u3082\u914D\u7F6E\u3082\u3059\u3079\u3066\u304A\u5BA2\u69D8\u306E\u81EA\u7531\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u304A\u597D\u304D\u306A\u3088\u3046\u306B\u304A\u6253\u3061\u304F\u3060\u3055\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u300E\u30A2\u30A4\u30ED\u30DC\u30C3\u30C8\u3068\u30BB\u30EC\u30D6\u5A5A\u3057\u305F\u30BF\u30FC\u30DE\u30FC\u300F\u3063\u3066\u3001\u8AB0\u306A\u3093\u3067\u3059\u304B\u300D",
          showcaseCards: ["celebu"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3055\u3042\u3002\u9928\u5185\u306E\u5ECA\u4E0B\u306F\u5E83\u3046\u3054\u3056\u3044\u307E\u3059\u306E\u3067\u3001\u3088\u308D\u3057\u3051\u308C\u3070\u5965\u3082\u3054\u89A7\u304F\u3060\u3055\u3044\u300D"
        }
      ]
    },
    {
      id: 2,
      arc: "exp01",
      arcEpisodeNum: 2,
      numeral: "\u7B2C\u4E8C\u8A71",
      title: "\u6E6F\u3051\u3080\u308A\u3068\u3001\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0",
      opponentName: "\u9577\u98A8\u5442\u5BA2\u30FB\u30DF\u30BA\u30CE",
      opponentShort: "\u30DF\u30BA\u30CE",
      themeSummary: "\u8981\u6CE8\u610F\u30AB\u30FC\u30C9\u30FB\u5F15\u304D\u5BC4\u305B\u30FB\u30EF\u30FC\u30D7\u5BFE\u7B56",
      scene: "bath",
      sceneLabel: "\u5927\u6D74\u5834\u524D\u306E\u5ECA\u4E0B",
      cpuPicks: ["ham", "ishi", "doctor"],
      cpuDifficulty: "story2",
      playerDraftPool: [
        "wani",
        "sokudo",
        "karaage",
        "neko",
        "celebu",
        "dangan",
        "uyu",
        "doctor",
        "ishi"
      ],
      recommendedCards: ["wani", "sokudo"],
      draftHint: "\u5BFE\u7B56\u672D\u306E\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u300E\u79D2\u901F5\u30BF\u30FC\u30E0\u30E1\u30FC\u30C8\u30EB\u300F\u3067\u751F\u30CF\u30FC\u30E0\u306E\u6B7B\u89D2\u3078",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5927\u6D74\u5834\u306E\u524D\u306E\u5ECA\u4E0B\u3002\u6E6F\u6C17\u304C\u6F02\u3063\u3066\u3044\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5ECA\u4E0B\u309230\u5206\u6B69\u3044\u305F\u304C\u3001\u307E\u305F\u98A8\u5442\u306E\u524D\u306B\u51FA\u305F\u300D"
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u304A\u3044\u5144\u3061\u3083\u3093\u3002\u3055\u3063\u304D\u30BF\u30CA\u30AB\u306E\u7A3D\u53E4\u53F0\u3092\u30DC\u30B3\u3063\u305F\u65B0\u5165\u308A\u3060\u308D\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u306F\u3044\u300D"
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u3042\u3044\u3064\u306E\u751F\u30CF\u30FC\u30E0\u306F\u305F\u3060\u306E\u578B\u3060\u3002\u672C\u7269\u306E\u300E\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0\u300F\u69CB\u7BC9\u3063\u3066\u3084\u3064\u3092\u898B\u305B\u3066\u3084\u308B\u3088\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30DF\u30BA\u30CE\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u51FA\u3059\uFF09",
          showcaseCards: ["ham"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3055\u3063\u304D\u3082\u898B\u307E\u3057\u305F\u300D",
          showcaseCards: ["ham"]
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u58C1\u306E\u300E\u77F3\u300F\u3068\u56DE\u5FA9\u306E\u300E\u30C9\u30AF\u30BF\u30FC\u30E0\u300F\u3067\u56FA\u3081\u305F\u30AC\u30C1\u7DE8\u6210\u3060\u3002\u3053\u3053\u304B\u3089\u306F\u81EA\u7531\u30C9\u30E9\u30D5\u30C8\u3060\u304B\u3089\u306A\u3001\u90FD\u5408\u3088\u304F\u30EF\u30CB\u304C\u53D6\u308C\u308B\u3068\u601D\u3046\u306A\u3088\u300D",
          showcaseCards: ["ham", "ishi", "doctor"],
          eventArt: {
            src: "assets/story/ep2-bath-ham.jpg",
            alt: "\u6E6F\u3051\u3080\u308A\u306E\u98A8\u5442\u5834\u3068\u6E6F\u8239\u306E\u7E01\u306E\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u308C\u306F\u56F0\u308A\u307E\u3059\u306D\u300D",
          showcaseCards: ["ham"],
          eventArt: {
            src: "assets/story/ep2-bath-ham.jpg",
            alt: "\u6E6F\u3051\u3080\u308A\u306E\u98A8\u5442\u5834\u3068\u6E6F\u8239\u306E\u7E01\u306E\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3053\u3053\u304B\u3089\u306F\u578B\u3067\u306F\u306A\u304F\u5B9F\u6226\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u304A\u597D\u304D\u306A\u672D\u3092\u9078\u3073\u3001\u3054\u81EA\u7531\u306B\u914D\u7F6E\u306A\u3055\u3063\u3066\u304F\u3060\u3055\u3044\u300D",
          eventArt: {
            src: "assets/story/ep2-bath-ham.jpg",
            alt: "\u6E6F\u3051\u3080\u308A\u306E\u98A8\u5442\u5834\u3068\u6E6F\u8239\u306E\u7E01\u306E\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3082\u3057\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u304C\u304A\u624B\u5143\u306B\u306A\u304F\u3068\u3082\u3001\u300E\u79D2\u901F5\u30BF\u30FC\u30E0\u30E1\u30FC\u30C8\u30EB\u3067\u901A\u308A\u904E\u304E\u305F\u4F55\u304B\u300F\u3067\u61D0\u3078\u5165\u308B\u624B\u3082\u3054\u3056\u3044\u307E\u3059\u300D",
          showcaseCards: ["wani", "sokudo"]
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u304A\u3044\u5973\u5C06\u3001\u5225\u306E\u653B\u7565\u6CD5\u3092\u558B\u308B\u306A\u3002\u2026\u2026\u307E\u3042\u3044\u3044\u3001\u304B\u304B\u3063\u3066\u3053\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u8003\u3048\u3066\u9078\u3073\u307E\u3059\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u3046\u308F\u3001\u751F\u30CF\u30FC\u30E0\u304C\u30EF\u30CB\u306B\u5F15\u304D\u305A\u308A\u51FA\u3055\u308C\u305F\u3002\u30AF\u30BD\u30B2\u30FC\u3002\u4FEE\u6B63\u3057\u308D\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u81F3\u8FD1\u8DDD\u96E2\u3060\u3068\u6483\u3066\u306A\u3044\u3093\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u30E1\u30BF\u672D\u30D4\u30F3\u523A\u3057\u3068\u304B\u6027\u683C\u60AA\u3044\u306A\u3001\u304A\u524D\u3002\u2026\u2026\u307E\u3042\u3001\u6B21\u306F\u901A\u3059\u304B\u3089\u306A\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30DF\u30BA\u30CE\u3001\u98A8\u5442\u3078\u623B\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30E1\u30BF\u672D\u3001\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u4E0A\u624B\u3067\u3057\u305F\u3088\u3002\u5965\u306E\u5EA7\u6577\u3082\u3001\u305D\u308D\u305D\u308D\u8CD1\u3084\u304B\u306B\u306A\u3063\u3066\u307E\u3044\u308A\u307E\u3057\u305F\u300D"
        }
      ]
    },
    {
      id: 3,
      arc: "exp01",
      arcEpisodeNum: 3,
      numeral: "\u7B2C\u4E09\u8A71",
      title: "\u4E2D\u592E\u5217\u306E\u8AD6\u7834\u738B",
      opponentName: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
      opponentShort: "\u30B3\u30C6\u30CF\u30F3",
      themeSummary: "\u7279\u6B8A\u52DD\u5229\u30FB\u30BF\u30FC\u89D2\u30FB\u66F8\u304D\u8FBC\u307F\u898F\u5236\u30FB\u7F60",
      scene: "hall",
      sceneLabel: "\u5929\u4E95\u306E\u898B\u3048\u306A\u3044\u5927\u5E83\u9593",
      cpuPicks: ["sasaki", "kekkai", "nafuda"],
      cpuDifficulty: "story3",
      playerDraftPool: [
        "kisei",
        "taakaku",
        "ori",
        "wani",
        "karaage",
        "neko",
        "celebu",
        "uyu",
        "dangan"
      ],
      recommendedCards: ["kisei", "taakaku", "ori"],
      draftHint: "\u300E\u66F8\u304D\u8FBC\u307F\u898F\u5236\u300F\u300E\u30BF\u30FC\u89D2\u300F\u300E\u3086\u8650\u306E\u6ABB\u300F\u3067\u4E2D\u592E\u5217\u306E\u7279\u6B8A\u52DD\u5229\u3092\u963B\u6B62",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5929\u4E95\u304C\u898B\u3048\u306A\u3044\u307B\u3069\u9AD8\u3044\u5927\u5E83\u9593\u3002\u9685\u3067\u7537\u304C\u6728\u306E\u677F\u3092\u53E9\u3044\u3066\u3044\u308B\uFF09"
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u30AB\u30BF\u30AB\u30BF\u2026\u2026\u306F\u3044\u8AD6\u7834\u3002\u4E2D\u592E\u52173\u30BF\u30FC\u30F3\u3001\u304A\u75B2\u308C\u69D8\u3067\u3057\u305F\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u4F55\u3092\u53E9\u3044\u3066\u3044\u308B\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u3093\uFF1F\u3000\u751F\u30CF\u30FC\u30E0\u3092\u30EF\u30CB\u3067\u72E9\u3063\u305F\u65B0\u5165\u308A\u304B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u306F\u3044\u300D"
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u6BB4\u308A\u5408\u3044\u3068\u304B\u539F\u59CB\u4EBA\u3060\u3088\u3002\u4ECA\u306E\u6642\u4EE3\u306F\u300E\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u300F\u3067\u7279\u6B8A\u52DD\u5229\u3060\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30B3\u30C6\u30CF\u30F3\u3001\u6731\u8272\u306E\u672D\u3092\u7F6E\u304F\uFF09",
          showcaseCards: ["sasaki"]
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u4E2D\u592E\u5217\u3067\u81EA\u5206\u306E\u624B\u756A\u30923\u56DE\u7D42\u3048\u305F\u3089\u3001\u4FFA\u306E\u52DD\u3061\u3002\u304A\u524D\u304C\u4F55\u70B9\u524A\u308D\u3046\u304C\u95A2\u4FC2\u306A\u3044\u3002\u306F\u3044GG\u300D",
          showcaseCards: ["sasaki"],
          eventArt: {
            src: "assets/story/ep3-hall-debate.jpg",
            alt: "\u5EA7\u6577\u306E\u5927\u5E83\u9593\u3067\u4E2D\u592E\u5217\u3092\u56F2\u3093\u3067\u8B70\u8AD6\u3059\u308B\u5BBF\u6CCA\u5BA2\u305F\u3061\u306E\u30B7\u30EB\u30A8\u30C3\u30C8"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30B9\u30EC\u30C3\u30C9\u304C\u76E4\u9762\u306B\u4E57\u3063\u3066\u3044\u308B\u3093\u3067\u3059\u304B\u300D",
          showcaseCards: ["sasaki"],
          eventArt: {
            src: "assets/story/ep3-hall-debate.jpg",
            alt: "\u5EA7\u6577\u306E\u5927\u5E83\u9593\u3067\u4E2D\u592E\u5217\u3092\u56F2\u3093\u3067\u8B70\u8AD6\u3059\u308B\u5BBF\u6CCA\u5BA2\u305F\u3061\u306E\u30B7\u30EB\u30A8\u30C3\u30C8"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u4E2D\u592E\u5217\u306B\u5C45\u5EA7\u308B\u306A\u3089\u3001\u300E\u30BF\u30FC\u89D2\u300F\u3067\u6BCE\u30E9\u30A6\u30F3\u30C9\u524A\u308B\u304B\u3001\u300E\u66F8\u304D\u8FBC\u307F\u898F\u5236\u300F\u30671\u30BF\u30FC\u30F3\u9ED9\u3089\u305B\u308B\u3068\u3088\u308D\u3057\u3044\u3067\u3059\u3088\u300D",
          showcaseCards: ["taakaku", "kisei"]
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u898F\u5236\u3068\u304B\u904B\u55B6\u306E\u72AC\u304B\u3002\u8A00\u8AD6\u306E\u81EA\u7531\u3092\u4FB5\u5BB3\u3059\u308B\u306A\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3058\u3083\u3042\u3001\u898F\u5236\u3067\u300D",
          showcaseCards: ["kisei"]
        }
      ],
      epilogue: [
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u898F\u5236\u5165\u308C\u3089\u308C\u3066\u30AB\u30A6\u30F3\u30C8\u6B62\u307E\u3063\u305F\u3002\u7BA1\u7406\u4EBA\u547C\u3079\u3002\u4E0D\u5F53\u898F\u5236\u3060\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u66F8\u304D\u8FBC\u307F\u898F\u5236\u3001\u5F37\u3044\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5EA7\u6577\u306E\u30B3\u30C6\u30CF\u30F3",
          kind: "opponent",
          text: "\u300C\u6B21\u30B9\u30EC\u7ACB\u3066\u3066\u51FA\u76F4\u3057\u3066\u304F\u308B\u308F\u3002\u899A\u3048\u3068\u3051\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30B3\u30C6\u30CF\u30F3\u3001\u5E83\u9593\u306E\u9727\u306E\u5965\u3078\u6D88\u3048\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u3055\u3063\u304D\u3059\u308C\u9055\u3063\u305F\u5BA2\u3001\u5C11\u3057\u5149\u3063\u3066\u3044\u307E\u305B\u3093\u3067\u3057\u305F\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u9577\u304F\u304A\u6CCA\u307E\u308A\u306E\u65B9\u306F\u3001\u7686\u3055\u307E\u5C11\u3057\u305A\u3064\u304A\u5149\u308A\u306B\u306A\u308A\u307E\u3059\u306E\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u96E2\u308C\u306B\u3044\u3089\u3063\u3057\u3083\u308B\u300E\u6700\u53E4\u53C2\u306E\u304A\u5BA2\u69D8\u300F\u304C\u3001\u304A\u5BA2\u69D8\u3068\u4E00\u5C40\u6253\u3061\u305F\u3044\u3068\u7533\u3057\u3066\u304A\u308A\u307E\u3057\u305F\u3088\u300D"
        }
      ]
    },
    {
      id: 4,
      arc: "exp01",
      arcEpisodeNum: 4,
      numeral: "\u7B2C\u56DB\u8A71",
      title: "\u96E2\u308C\u306E\u5BA2\u3068\u30DE\u30FC\u30D7",
      opponentName: "\u6700\u53E4\u53C2\u306E\u5BA2",
      opponentShort: "\u6700\u53E4\u53C2\u306E\u5BA2",
      themeSummary: "\u7DCF\u307E\u3068\u3081\u30FB\u76F8\u5F53\u8001\u7279\u52B9\u30FB\u521D\u671F\u914D\u7F6E\u306E\u8AAD\u307F\u5408\u3044",
      scene: "annex",
      sceneLabel: "\u5BBF\u306E\u6700\u5965\u306E\u96E2\u308C",
      cpuPicks: ["maap", "neko", "uyu"],
      cpuDifficulty: "story4",
      playerDraftPool: [
        "soutou",
        "wani",
        "kisei",
        "karaage",
        "neko",
        "sokudo",
        "celebu",
        "ori",
        "dangan"
      ],
      recommendedCards: ["soutou", "wani", "kisei"],
      draftHint: "\u300E\u76F8\u5F53\u8001\u300F\uFF08HP6\u4EE5\u4E0A\u306B4\u30C0\u30E1\uFF09\u30FB\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u300E\u66F8\u304D\u8FBC\u307F\u898F\u5236\u300F\u3067\u30DC\u30B9\u6226\u306B\u6311\u3080",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5BBF\u306E\u6700\u5965\u306E\u96E2\u308C\u3002\u7573\u306E\u5411\u3053\u3046\u304C\u6697\u3044\u591C\u7A7A\u306B\u7D9A\u3044\u3066\u3044\u308B\u3002\u7537\u304C\u4E00\u4EBA\u5EA7\u3063\u3066\u3044\u308B\uFF09"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u6765\u305F\u304B\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7537\u306E\u8F2A\u90ED\u304C\u3001\u884C\u706F\u306E\u5149\u306E\u4E2D\u3067\u308F\u305A\u304B\u306B\u6DE1\u304F\u6EF2\u3093\u3067\u3044\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u6700\u53E4\u53C2\u306E\u65B9\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u6614\u306F\u540D\u524D\u3082\u3042\u3063\u305F\u6C17\u304C\u3059\u308B\u304C\u306A\u3002\u4ECA\u306F\u3082\u3046\u3001\u76E4\u9762\u306E\u3053\u3068\u3057\u304B\u899A\u3048\u3066\u3044\u306A\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u3046\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u304A\u524D\u3001\u5EA7\u6577\u3067\u300E\u66F8\u304D\u8FBC\u307F\u898F\u5236\u300F\u3092\u523A\u3057\u305F\u3089\u3057\u3044\u306A\u3002\u60AA\u304F\u306A\u3044\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7537\u304C\u6731\u8272\u306E\u6728\u672D\u3092\u7F6E\u304F\u3002\u300E\u30DE\u30FC\u30D7\u300F\uFF09",
          showcaseCards: ["maap"]
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u4FFA\u306E\u300E\u30DE\u30FC\u30D7\u300F\u3060\u3002HP6\u3001\u524D1\u30DE\u30B9\u306B2\u30C0\u30E1\u30FC\u30B8\uFF0B\u62BC\u3057\u51FA\u3057\u3002\u2026\u2026\u307E\u3042\u3001\u30A8\u30A2\u30D7\u306B\u306F\u6B62\u3081\u3089\u308C\u3093\u3088\u300D",
          showcaseCards: ["maap"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300CHP6\u306F\u9AD8\u3044\u3067\u3059\u306D\u300D",
          showcaseCards: ["maap"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u30DE\u30FC\u30D7\u300F\u306B\u306F\u300E\u76F8\u5F53\u8001\u300F\u304C\u3088\u304F\u52B9\u304D\u307E\u3059\u3088\u3002HP6\u4EE5\u4E0A\u306E\u6575\u306B4\u30C0\u30E1\u30FC\u30B8\u3067\u3054\u3056\u3044\u307E\u3059\u304B\u3089\u300D",
          showcaseCards: ["soutou"]
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u5973\u5C06\u3001\u4F59\u8A08\u306A\u3053\u3068\u3092\u3002\u2026\u2026\u3055\u3042\u3001\u30C9\u30E9\u30D5\u30C8\u3092\u59CB\u3081\u3088\u3046\u3002\u304A\u524D\u306E\u300E\u6700\u5F37\u300F\u3092\u898B\u305B\u3066\u307F\u308D\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u76F8\u5F53\u8001\u3092\u63A2\u3057\u307E\u3059\u300D",
          showcaseCards: ["soutou"]
        }
      ],
      epilogue: [
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u76F8\u5F53\u8001\u306E\u659C\u3081\u79FB\u52D5\u304B\u3089\u6B63\u9762\u3092\u53D6\u3063\u305F\u304B\u3002\u3084\u308B\u306A\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300CHP6\u30924\u70B9\u3067\u524A\u308C\u308B\u306E\u306F\u5927\u304D\u3044\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u3044\u3084\u3001\u4ECA\u306E\u8A66\u5408\u306F\u4FFA\u306E\u521D\u671F\u914D\u7F6E\u304C\u7518\u304B\u3063\u305F\u3060\u3051\u3060\u3002\u53C2\u8003\u8A18\u9332\u3060\u306A\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u3046\u3067\u3059\u304B\u3002\u3058\u3083\u3042\u3001\u3082\u3046\u4E00\u56DE\u3084\u308A\u307E\u3059\u304B\u300D"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u6B21\u306F\u300E\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0\u62BD\u9078\u300F\u306B\u3057\u3088\u3046\u3002\u76F8\u5F53\u8001\u304C\u6765\u306A\u3044\u76E4\u9762\u3067\u3001\u304A\u524D\u304C\u3069\u3046\u52D5\u304F\u304B\u898B\u305F\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u6765\u306A\u304B\u3063\u305F\u3089\u3001\u30EF\u30CB\u3068\u62BC\u3057\u51FA\u3057\u3067\u4FB5\u98DF\u306B\u843D\u3068\u3057\u307E\u3059\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u4E3B\u4EBA\u516C\u304C\u672D\u3092\u63E1\u308B\u3002\u305D\u306E\u6307\u5148\u304C\u3001\u307B\u3093\u306E\u4E00\u77AC\u3060\u3051\u884C\u706F\u306E\u5149\u306E\u3088\u3046\u306B\u6DE1\u304F\u6EF2\u3080\uFF09"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u4E8C\u65B9\u3001\u304A\u8336\u3092\u304A\u6301\u3061\u3044\u305F\u3057\u307E\u3057\u305F\u3002\u304A\u597D\u304D\u306A\u304A\u6642\u9593\u307E\u3067\u3001\u3054\u3086\u3063\u304F\u308A\u3069\u3046\u305E\u300D"
        },
        {
          speaker: "\u6700\u53E4\u53C2\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u3042\u3042\u3001\u3059\u307E\u306A\u3044\u306A\u3001\u30DE\u30FC\u30D7\u300D",
          eventArt: {
            src: "assets/story/ep4-annex-maap.jpg",
            alt: "\u96E2\u308C\u306E\u5BA2\u9593\u3068\u5973\u5C06\u30DE\u30FC\u30D7"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3044\u3044\u3048\u3001\u304A\u6C17\u306B\u306A\u3055\u3089\u305A\u3002\u2026\u2026\u3067\u306F\u3001\u307E\u305F\u5F8C\u307B\u3069\u300D",
          eventArt: {
            src: "assets/story/ep4-annex-maap.jpg",
            alt: "\u96E2\u308C\u306E\u5BA2\u9593\u3068\u5973\u5C06\u30DE\u30FC\u30D7"
          }
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5973\u5C06\u3001\u4E00\u793C\u3057\u3066\u8956\u3092\u9589\u3081\u308B\uFF09",
          eventArt: {
            src: "assets/story/ep4-annex-maap.jpg",
            alt: "\u96E2\u308C\u306E\u5BA2\u9593\u3068\u5973\u5C06\u30DE\u30FC\u30D7"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u3068\u308A\u3042\u3048\u305A\u3001\u3042\u3068\u4E00\u5C40\u3060\u3051\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u6697\u8EE2\u3002\u884C\u706F\u306E\u706B\u304C\u63FA\u308C\u308B\uFF09",
          mood: "dark"
        },
        {
          speaker: null,
          kind: "finale",
          text: "\u2015\u2015 \u7B2C1\u5F3E\u30B9\u30C8\u30FC\u30EA\u30FC\u300E\u30BF\u30FC\u5BBF\u30FB\u5165\u9580\u7DE8\u300F \u5B8C \u2015\u2015",
          mood: "finale"
        }
      ]
    },
    // =========================================================================
    // 第2弾 カレー編ストーリー『カレーになれば話は別 — CURRY OR NOTHING』（全4話）
    // Source of truth: story-curry-script-v1.md
    // すべてのセリフ・ト書きは脚本正本と完全一致。勝手な改変・追加禁止。
    // =========================================================================
    {
      id: 5,
      arc: "exp02",
      arcEpisodeNum: 1,
      numeral: "\u7B2C\u4E00\u8A71",
      title: "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B",
      opponentName: "\u5E38\u9023\u5BA2\u30FB\u30BF\u30CA\u30AB",
      opponentShort: "\u30BF\u30CA\u30AB",
      themeSummary: "\u65B0\u30AD\u30FC\u30EF\u30FC\u30C9\u300E\u8ABF\u5408\u300F\u306E\u57FA\u672C\u30FB\u62BC\u3057\u51FA\u3057\u30FB\u8ABF\u5408\u5C01\u3058",
      scene: "curry_corridor",
      sceneLabel: "\u307E\u304B\u306A\u3044\u5834\u3078\u7D9A\u304F\u5ECA\u4E0B\u30FB\u98DF\u5802",
      cpuPicks: ["empty_retort", "wrong_ratio", "big_naan"],
      cpuDifficulty: "story1",
      playerDraftPool: [
        "fukujinzuke",
        "hard_rice",
        "instant_coffee",
        "garam_masala",
        "school_corridor",
        "empty_retort",
        "wrong_ratio",
        "big_naan",
        "sweet_lassi"
      ],
      recommendedCards: ["fukujinzuke", "hard_rice"],
      draftHint: "\u300E\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41\u300F\u3067\u5F15\u304D\u96E2\u3059\u304B\u300E\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73\u300F\u3067\u8ABF\u5408\u5C01\u3058",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u9577\u3044\u5ECA\u4E0B\u3002\u3069\u3053\u304B\u3089\u304B\u30AB\u30EC\u30FC\u306E\u5302\u3044\u304C\u6F02\u3063\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/curry-ep1-corridor.jpg",
            alt: "\u8584\u6697\u3044\u5ECA\u4E0B\u3068\u307E\u304B\u306A\u3044\u5834\u306E\u6696\u7C3E\u304B\u3089\u6F02\u3046\u30AB\u30EC\u30FC\u306E\u6E6F\u6C17\u3001\u5973\u5C06\u3068\u5965\u306E\u30BF\u30CA\u30AB"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5ECA\u4E0B\u306E\u5302\u3044\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u306D\u3002\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u307F\u305F\u3044\u306A\u5302\u3044\u304C\u3057\u307E\u3059\u300D",
          eventArt: {
            src: "assets/story/curry-ep1-corridor.jpg",
            alt: "\u8584\u6697\u3044\u5ECA\u4E0B\u3068\u307E\u304B\u306A\u3044\u5834\u306E\u6696\u7C3E\u304B\u3089\u6F02\u3046\u30AB\u30EC\u30FC\u306E\u6E6F\u6C17\u3001\u5973\u5C06\u3068\u5965\u306E\u30BF\u30CA\u30AB"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u307E\u304B\u306A\u3044\u5834\u306E\u4ED5\u8FBC\u307F\u304C\u59CB\u307E\u308A\u307E\u3057\u305F\u306E\u3067\u3002\u3061\u3087\u3046\u3069\u304A\u8179\u304C\u7A7A\u304F\u9803\u5408\u3044\u3067\u3054\u3056\u3044\u307E\u3057\u3087\u3046\u300D",
          eventArt: {
            src: "assets/story/curry-ep1-corridor.jpg",
            alt: "\u8584\u6697\u3044\u5ECA\u4E0B\u3068\u307E\u304B\u306A\u3044\u5834\u306E\u6696\u7C3E\u304B\u3089\u6F02\u3046\u30AB\u30EC\u30FC\u306E\u6E6F\u6C17\u3001\u5973\u5C06\u3068\u5965\u306E\u30BF\u30CA\u30AB"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u305D\u3046\u3044\u3048\u3070\u3001\u5973\u5C06\u306F\u30DE\u30FC\u30D7\u306A\u3093\u3067\u3059\u3088\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306F\u3044\u3002\u305F\u3060\u3001\u307E\u304B\u306A\u3044\u5834\u3067\u306F\u4ECA\u306E\u3068\u3053\u308D\u300E\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u306F\u3042\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u300E\u307E\u304B\u306A\u3044\u5834\u300F\u306E\u6696\u7C3E\u3092\u304F\u3050\u308B\u3002\u3084\u3051\u306B\u5E83\u3044\u98DF\u5802\u306B\u3001\u30C6\u30FC\u30D6\u30EB\u304C\u6574\u7136\u3068\u4E26\u3093\u3067\u3044\u308B\u3002\u30BF\u30CA\u30AB\u304C\u6D74\u8863\u306E\u307E\u307E\u5EA7\u3063\u3066\u3044\u308B\uFF09"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u304A\u3044\u65B0\u5165\u308A\u3002\u3061\u3087\u3046\u3069\u3044\u3044\u3001\u3053\u3063\u3061\u6765\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30BF\u30CA\u30AB\u3055\u3093\u3001\u3054\u98EF\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3044\u3084\u3001\u307E\u304B\u306A\u3044\u5834\u306E\u672D\u304C\u65B0\u3057\u304F\u306A\u3063\u305F\u3093\u3060\u3088\u3002\u3053\u3053\u3067\u306F\u300E\u8ABF\u5408\u300F\u304C\u3059\u3079\u3066\u3060\u300D",
          showcaseCards: ["empty_retort", "wrong_ratio"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u8ABF\u5408\u300F\u306F\u3001\u4ED6\u306E\u5473\u65B9\u3068\u96A3\u308A\u5408\u3063\u305F\u72B6\u614B\u3067\u6280\u3092\u4F7F\u3046\u3068\u52B9\u679C\u304C\u5F37\u307E\u308B\u4ED5\u7D44\u307F\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u4E26\u3079\u3066\u6BB4\u308B\u3060\u3051\u3067\u5F37\u304F\u306A\u308B\u3093\u3060\u304B\u3089\u3001\u5358\u4F53\u3067\u6226\u3046\u5974\u306F\u3082\u3046\u53E4\u3044\u3002\u307B\u3089\u3001\u5E2D\u306B\u7740\u3051\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u76F8\u624B\u304C\u4E26\u3093\u3067\u300E\u8ABF\u5408\u300F\u3092\u72D9\u3063\u3066\u307E\u3044\u308A\u307E\u3059\u306A\u3089\u3001\u300E\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41\u300F\u3067\u62BC\u3057\u51FA\u3057\u3066\u5F15\u304D\u96E2\u3059\u304B\u3001\u300E\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73\u300F\u3067\u5BC6\u7740\u3057\u3066\u8ABF\u5408\u3092\u5C01\u3058\u308B\u3068\u3088\u308D\u3057\u3044\u304B\u3068\u300D",
          showcaseCards: ["fukujinzuke", "hard_rice"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u798F\u795E\u6F2C\u3051\u304B\u3001\u786C\u3044\u7C73\u306B\u3057\u307E\u3059\u300D",
          showcaseCards: ["fukujinzuke", "hard_rice"]
        }
      ],
      epilogue: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u30C1\u30C3\u3001\u4E26\u3079\u305F\u306E\u306B\u798F\u795E\u6F2C\u3051\u306E\u6C41\u3067\u5D29\u3055\u308C\u305F\u3002\u96A3\u306B\u3044\u306A\u3051\u308A\u3083\u305F\u3060\u306E\u30EC\u30C8\u30EB\u30C8\u3058\u3083\u306D\u3048\u304B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5177\u304C\u306A\u3044\u3067\u3059\u304B\u3089\u306D\u300D"
        },
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3046\u308B\u305B\u3048\u3002\u304A\u524D\u3001\u3061\u3087\u3063\u3068\u5965\u306E\u5E2D\u3082\u898B\u3066\u3053\u3044\u3088\u3002\u305A\u3063\u3068\u9ED9\u3063\u3066\u672D\u3092\u53E9\u3044\u3066\u308B\u30E4\u30D0\u3044\u5974\u304C\u3044\u308B\u304B\u3089\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30BF\u30CA\u30AB\u3001\u98DF\u5802\u306E\u5225\u306E\u5E2D\u3078\u79FB\u308B\uFF09"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u75B2\u308C\u3055\u307E\u3067\u3054\u3056\u3044\u307E\u3057\u305F\u3002\u300E\u8ABF\u5408\u300F\u306F\u5473\u65B9\u540C\u58EB\u306E\u8DDD\u96E2\u304C\u547D\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u5965\u306E\u5E2D\u304B\u3089\u306F\u3001\u5C11\u3057\u8F9B\u3044\u9999\u308A\u304C\u3057\u3066\u307E\u3044\u308A\u307E\u3057\u305F\u306D\u300D"
        }
      ]
    },
    {
      id: 6,
      arc: "exp02",
      arcEpisodeNum: 2,
      numeral: "\u7B2C\u4E8C\u8A71",
      title: "\u8F9B\u3055\u30EC\u30D9\u30EB100\u3068\u3001\u6A2A3\u30DE\u30B9",
      opponentName: "\u7121\u8A00\u306E\u5BA2",
      opponentShort: "\u7121\u8A00\u306E\u5BA2",
      themeSummary: "\u8981\u6CE8\u610F\u300E\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u300F\u6A2A3\u30DE\u30B9\u7BC4\u56F2\u30FB\u5C01\u3058\u30FB\u5D29\u3057\u30FB\u6563\u958B",
      scene: "curry_dining",
      sceneLabel: "\u307E\u304B\u306A\u3044\u5834\u30FB\u98DF\u5802\u306E\u5965\u306E\u5E2D",
      cpuPicks: ["spicy_thali", "spice_100", "sweet_lassi"],
      cpuDifficulty: "story2",
      playerDraftPool: [
        "water_drinker",
        "fukujinzuke",
        "hard_rice",
        "garam_masala",
        "instant_coffee",
        "empty_retort",
        "wrong_ratio",
        "school_corridor",
        "big_naan"
      ],
      recommendedCards: ["water_drinker", "fukujinzuke", "hard_rice"],
      draftHint: "\u300E\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2\u300F\u3067\u5F37\u5316\u5C01\u3058\u3001\u307E\u305F\u306F\u300E\u798F\u795E\u6F2C\u3051\u300F\u3067\u96A3\u63A5\u5D29\u3057",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u98DF\u5802\u306E\u5965\u3002\u4E00\u4EBA\u306E\u7537\u304C\u771F\u3063\u8D64\u306A\u76BF\u306E\u524D\u3067\u5FAE\u52D5\u3060\u306B\u305B\u305A\u5EA7\u3063\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/curry-ep2-silent-guest.jpg",
            alt: "\u98DF\u5802\u306E\u5965\u306E\u5E2D\u3067\u771F\u3063\u8D64\u306A\u30BF\u30FC\u30EA\u30FC\u76BF\u3068\u30E9\u30C3\u30B7\u30FC\u3092\u524D\u306B\u6731\u8272\u306E\u6728\u672D\u3092\u7F6E\u304F\u7121\u8A00\u306E\u5BA2"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3053\u3093\u306B\u3061\u306F\u300D",
          eventArt: {
            src: "assets/story/curry-ep2-silent-guest.jpg",
            alt: "\u98DF\u5802\u306E\u5965\u306E\u5E2D\u3067\u771F\u3063\u8D64\u306A\u30BF\u30FC\u30EA\u30FC\u76BF\u3068\u30E9\u30C3\u30B7\u30FC\u3092\u524D\u306B\u6731\u8272\u306E\u6728\u672D\u3092\u7F6E\u304F\u7121\u8A00\u306E\u5BA2"
          }
        },
        {
          speaker: "\u7121\u8A00\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D",
          eventArt: {
            src: "assets/story/curry-ep2-silent-guest.jpg",
            alt: "\u98DF\u5802\u306E\u5965\u306E\u5E2D\u3067\u771F\u3063\u8D64\u306A\u30BF\u30FC\u30EA\u30FC\u76BF\u3068\u30E9\u30C3\u30B7\u30FC\u3092\u524D\u306B\u6731\u8272\u306E\u6728\u672D\u3092\u7F6E\u304F\u7121\u8A00\u306E\u5BA2"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u98DF\u3079\u3066\u3044\u306A\u3044\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u7121\u8A00\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7121\u8A00\u306E\u5BA2\u3001\u9ED9\u3063\u3066\u6731\u8272\u306E\u6728\u672D\u3092\u5353\u306B\u7F6E\u304F\u3002\u300E\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u300F\uFF09",
          showcaseCards: ["spicy_thali"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3053\u3061\u3089\u306E\u304A\u5BA2\u69D8\u306F\u3001\u8F9B\u3055\u30EC\u30D9\u30EB100\u3092\u3054\u6CE8\u6587\u3055\u308C\u3066\u304B\u3089\u3001\u305A\u3063\u3068\u304A\u8A71\u3057\u306B\u306A\u308A\u307E\u305B\u3093\u306E\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u7F6E\u304B\u308C\u305F\u6731\u8272\u306E\u672D\u306F\u8981\u6CE8\u610F\u306E\u300E\u6FC0\u8F9B\u30BF\u30FC\u30EA\u30FC\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u5473\u65B9\u3068\u4E26\u3079\u3066\u300E\u8ABF\u5408\u300F\u3044\u305F\u3057\u307E\u3059\u3068\u3001\u524D\u306E\u6A2A3\u30DE\u30B9\u3092\u307E\u3068\u3081\u3066\u713C\u304D\u6255\u3063\u3066\u307E\u3044\u308A\u307E\u3059\u300D",
          showcaseCards: ["spicy_thali"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u6A2A\u306B\u4E26\u3076\u3068\u5371\u306A\u3044\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306F\u3044\u3002\u3053\u3061\u3089\u3082\u6A2A\u4E00\u5217\u306B\u56FA\u307E\u3089\u306A\u3044\u3088\u3046\u914D\u7F6E\u3092\u6563\u3089\u3059\u304B\u3001\u300E\u6C34\u3092\u98F2\u307F\u3059\u304E\u3066\u5473\u899A\u304C\u6B7B\u3093\u3060\u5BA2\u300F\u3067\u5F37\u5316\u3092\u5C01\u3058\u308B\u306E\u304C\u3088\u308D\u3057\u3044\u3067\u3057\u3087\u3046\u3002\u304A\u96A3\u306E\u76F8\u68D2\u3092\u62BC\u3057\u51FA\u3057\u3066\u300E\u8ABF\u5408\u300F\u3092\u4E0D\u767A\u306B\u3059\u308B\u624B\u3082\u3054\u3056\u3044\u307E\u3059\u300D",
          showcaseCards: ["water_drinker", "fukujinzuke"]
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7121\u8A00\u306E\u5BA2\u3001\u30B3\u30C3\u30D7\u306E\u30E9\u30C3\u30B7\u30FC\u3092\u4E00\u53E3\u3060\u3051\u98F2\u307F\u3001\u76E4\u9762\u3092\u6307\u3055\u3059\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u6253\u3061\u307E\u3057\u3087\u3046\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u7121\u8A00\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7121\u8A00\u306E\u5BA2\u3001\u9759\u304B\u306B\u9837\u304F\u3068\u3001\u5353\u4E0A\u306E\u6728\u672D\u3092\u4E01\u5BE7\u306B\u4ED5\u821E\u3044\u3001\u307E\u305F\u771F\u3063\u8D64\u306A\u76BF\u3092\u898B\u3064\u3081\u59CB\u3081\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u52DD\u3061\u307E\u3057\u305F\u3002\u2026\u2026\u3042\u306E\u3001\u304A\u6C34\u3001\u304A\u6301\u3061\u3057\u307E\u3057\u3087\u3046\u304B\u300D"
        },
        {
          speaker: "\u7121\u8A00\u306E\u5BA2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u6C17\u9063\u3044\u306A\u304F\u3002\u304A\u6C34\u3092\u98F2\u307F\u3059\u304E\u307E\u3059\u3068\u3001\u5473\u899A\u304C\u6B7B\u3093\u3067\u3057\u307E\u3044\u307E\u3059\u306E\u3067\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u3046\u3044\u3046\u554F\u984C\u306A\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3068\u3053\u308D\u3067\u3001\u53A8\u623F\u306E\u8FD1\u304F\u304B\u3089\u30DF\u30BA\u30CE\u69D8\u306E\u304A\u58F0\u304C\u805E\u3053\u3048\u3066\u304A\u308A\u307E\u3059\u3088\u3002\u305A\u3044\u3076\u3093\u9577\u3044\u3053\u3068\u53EC\u3057\u4E0A\u304C\u3063\u3066\u3044\u3089\u3063\u3057\u3083\u308B\u3088\u3046\u3067\u3059\u300D"
        }
      ]
    },
    {
      id: 7,
      arc: "exp02",
      arcEpisodeNum: 3,
      numeral: "\u7B2C\u4E09\u8A71",
      title: "\u4E8C\u65E5\u76EE\u306E\u934B\u3068\u3001\u304A\u304B\u308F\u308A\u7121\u6599",
      opponentName: "\u9577\u98A8\u5442\u5BA2\u30FB\u30DF\u30BA\u30CE",
      opponentShort: "\u30DF\u30BA\u30CE",
      themeSummary: "\u8981\u6CE8\u610F\u300E\u4E8C\u65E5\u76EE\u306E\u934B\u300F\u540C\u52172\u30DE\u30B9\u5236\u5727\u30FB\u5F15\u304D\u5BC4\u305B\u30FB\u5217\u305A\u3089\u3057",
      scene: "curry_counter",
      sceneLabel: "\u53A8\u623F\u524D\u306E\u30AB\u30A6\u30F3\u30BF\u30FC\u5E2D",
      cpuPicks: ["second_day_pot", "burnt_onion", "big_naan"],
      cpuDifficulty: "story3",
      playerDraftPool: [
        "free_naan",
        "fukujinzuke",
        "rakkyo",
        "garam_masala",
        "school_corridor",
        "wrong_ratio",
        "instant_coffee",
        "empty_retort",
        "big_naan"
      ],
      recommendedCards: ["free_naan", "fukujinzuke", "garam_masala"],
      draftHint: "\u300E\u30CA\u30F3\u304A\u304B\u308F\u308A\u7121\u6599\u306B\u91E3\u3089\u308C\u305F\u5BA2\u300F\u3067\u5F15\u304D\u5BC4\u305B\u308B\u304B\u300E\u798F\u795E\u6F2C\u3051\u300F\u300E\u30AC\u30E9\u30E0\u30DE\u30B5\u30E9\u300F\u3067\u653B\u7565",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u53A8\u623F\u306E\u524D\u306E\u30AB\u30A6\u30F3\u30BF\u30FC\u5E2D\u3002\u30C6\u30FC\u30D6\u30EB\u306E\u4E0A\u306B\u5DE8\u5927\u306A\u30CA\u30F3\u304C\u4F55\u679A\u3082\u7A4D\u307E\u308C\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/curry-ep3-naan-mountain.jpg",
            alt: "\u53A8\u623F\u524D\u30AB\u30A6\u30F3\u30BF\u30FC\u3067\u5C71\u7A4D\u307F\u306E\u30CA\u30F3\u3092\u524D\u306B\u5EA7\u308B\u30DF\u30BA\u30CE\u3068\u5965\u306E\u5BF8\u80F4\u934B\u3068\u4E8C\u65E5\u76EE\u306E\u934B\u306E\u6728\u672D"
          }
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u304A\u3044\u5144\u3061\u3083\u3093\u3002\u3055\u3063\u304D\u304B\u3089\u30CA\u30F3\u304C\u6B62\u307E\u3089\u306D\u3048\u3093\u3060\u3088\u300D",
          eventArt: {
            src: "assets/story/curry-ep3-naan-mountain.jpg",
            alt: "\u53A8\u623F\u524D\u30AB\u30A6\u30F3\u30BF\u30FC\u3067\u5C71\u7A4D\u307F\u306E\u30CA\u30F3\u3092\u524D\u306B\u5EA7\u308B\u30DF\u30BA\u30CE\u3068\u5965\u306E\u5BF8\u80F4\u934B\u3068\u4E8C\u65E5\u76EE\u306E\u934B\u306E\u6728\u672D"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30DF\u30BA\u30CE\u3055\u3093\u3001\u304A\u98A8\u5442\u306F\u3069\u3046\u3057\u305F\u3093\u3067\u3059\u304B\u300D",
          eventArt: {
            src: "assets/story/curry-ep3-naan-mountain.jpg",
            alt: "\u53A8\u623F\u524D\u30AB\u30A6\u30F3\u30BF\u30FC\u3067\u5C71\u7A4D\u307F\u306E\u30CA\u30F3\u3092\u524D\u306B\u5EA7\u308B\u30DF\u30BA\u30CE\u3068\u5965\u306E\u5BF8\u80F4\u934B\u3068\u4E8C\u65E5\u76EE\u306E\u934B\u306E\u6728\u672D"
          }
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u6E6F\u4E0A\u304C\u308A\u306B\u3061\u3087\u3063\u3068\u5BC4\u3063\u305F\u3089\u300E\u30CA\u30F3\u304A\u304B\u308F\u308A\u7121\u6599\u300F\u3063\u3066\u66F8\u3044\u3066\u3042\u3063\u3066\u306A\u3002\u6C17\u3065\u3044\u305F\u30896\u679A\u76EE\u3060\u3002\u2026\u2026\u307E\u3042\u3044\u3044\u3001\u751F\u30CF\u30FC\u30E0\u306E\u501F\u308A\u3092\u3053\u3053\u3067\u8FD4\u3057\u3066\u3084\u308B\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30DF\u30BA\u30CE\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u5353\u306B\u7F6E\u304F\u3002\u300E\u4E8C\u65E5\u76EE\u306E\u934B\u300F\uFF09",
          showcaseCards: ["second_day_pot"]
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u3053\u308C\u3092\u898B\u308D\u3002\u300E\u4E8C\u65E5\u76EE\u306E\u934B\u300F\u3060\u3002\u4E00\u6B69\u3082\u52D5\u304B\u306D\u3048\u4EE3\u308F\u308A\u306B\u3001\u6B63\u97622\u30DE\u30B9\u5148\u307E\u3067\u6483\u3061\u629C\u3044\u3066\u304F\u308B\u3002\u3057\u304B\u3082\u96A3\u306B\u300E\u934B\u306E\u5E95\u3067\u7126\u3052\u305F\u7389\u306D\u304E\u300F\u3092\u7F6E\u3051\u3070\u3001\u30AB\u30C1\u30AB\u30C1\u306E\u8981\u585E\u3060\u300D",
          showcaseCards: ["second_day_pot", "burnt_onion"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u934B\u304C\u52D5\u304B\u306A\u3044\u306E\u306F\u666E\u901A\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u4E8C\u65E5\u76EE\u306E\u934B\u300F\u306F\u6B63\u9762\u306E\u5217\u306B\u5C45\u5EA7\u308A\u307E\u3059\u3068\u975E\u5E38\u306B\u5384\u4ECB\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u305F\u3060\u3001\u52D5\u3051\u306A\u3044\u3068\u3044\u3046\u3053\u3068\u306F\u3001\u4E00\u5EA6\u5217\u3092\u305A\u3089\u3057\u3066\u3057\u307E\u3048\u3070\u624B\u51FA\u3057\u304C\u3067\u304D\u307E\u305B\u3093\u3002\u300E\u30CA\u30F3\u304A\u304B\u308F\u308A\u7121\u6599\u306B\u91E3\u3089\u308C\u305F\u5BA2\u300F\u3067\u524D\u3078\u5F15\u304D\u305A\u308A\u51FA\u3059\u304B\u3001\u5225\u5217\u304B\u3089\u56DE\u308A\u8FBC\u3093\u3067\u307F\u3066\u304F\u3060\u3055\u3044\u300D",
          showcaseCards: ["free_naan", "garam_masala"]
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u304A\u3044\u5973\u5C06\u3001\u307E\u305F\u4EBA\u306E\u69CB\u7BC9\u306E\u5F31\u70B9\u3092\u558B\u308A\u3084\u304C\u3063\u3066\u3002\u2026\u2026\u3044\u3044\u304B\u3089\u304B\u304B\u3063\u3066\u3053\u3044\u3001\u5144\u3061\u3083\u3093\u30027\u679A\u76EE\u306E\u30CA\u30F3\u304C\u713C\u304D\u4E0A\u304C\u308B\u524D\u306B\u7D42\u308F\u3089\u305B\u3066\u3084\u308B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u3046\u308F\u3001\u934B\u304C\u5F15\u304D\u305A\u308A\u51FA\u3055\u308C\u305F\u3002\u2026\u2026\u3044\u3084\u5F85\u3066\u3001\u7126\u3052\u305F\u7389\u306D\u304E\u307E\u3067\u843D\u3068\u3055\u308C\u305F\u3058\u3083\u306D\u3048\u304B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u52D5\u3051\u306A\u3044\u3068\u3001\u4F4D\u7F6E\u3092\u52D5\u304B\u3055\u308C\u305F\u3068\u304D\u304C\u5927\u5909\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u30DF\u30BA\u30CE",
          kind: "opponent",
          text: "\u300C\u30C1\u30C3\u2026\u2026\u307E\u3042\u3044\u3044\u3002\u3061\u3087\u3046\u30697\u679A\u76EE\u306E\u30CA\u30F3\u304C\u6765\u305F\u304B\u3089\u306A\u3002\u4FFA\u306F\u3082\u3046\u3061\u3087\u3063\u3068\u3053\u3053\u306B\u3044\u308B\u308F\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30DF\u30BA\u30CE\u3001\u5DE8\u5927\u306A\u30CA\u30F3\u3092\u3061\u304E\u308A\u59CB\u3081\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u53A8\u623F\u306E\u5965\u3001\u307E\u3060\u8AB0\u304B\u3044\u307E\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5F53\u9928\u306E\u300E\u307E\u304B\u306A\u3044\u4FC2\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u305A\u3063\u3068\u6614\u304B\u3089\u3001\u5927\u934B\u3092\u6DF7\u305C\u7D9A\u3051\u3066\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u3059\u306E\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3088\u308D\u3057\u3051\u308C\u3070\u3001\u6700\u5F8C\u306B\u3082\u3046\u4E00\u5C40\u3044\u304B\u304C\u3067\u3057\u3087\u3046\u3002\u307E\u304B\u306A\u3044\u5834\u306E\u770B\u677F\u672D\u3092\u3054\u89A7\u306B\u3044\u308C\u307E\u3059\u300D"
        }
      ]
    },
    {
      id: 8,
      arc: "exp02",
      arcEpisodeNum: 4,
      numeral: "\u7B2C\u56DB\u8A71",
      title: "\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225",
      opponentName: "\u307E\u304B\u306A\u3044\u4FC2",
      opponentShort: "\u307E\u304B\u306A\u3044\u4FC2",
      themeSummary: "\u7DCF\u307E\u3068\u3081\u30FB\u30AB\u30EC\u30FC\u5909\u8EAB\u963B\u6B62\u3068\u3089\u3063\u304D\u3087\u3046\u7279\u52B9\u306E\u99C6\u3051\u5F15\u304D",
      scene: "curry_kitchen",
      sceneLabel: "\u6E6F\u6C17\u7ACB\u3061\u8FBC\u3081\u308B\u53A8\u623F\u306E\u6700\u5965",
      cpuPicks: ["turmeric_rice", "turmeric", "wrong_ratio"],
      cpuDifficulty: "story4",
      playerDraftPool: [
        "rakkyo",
        "hard_rice",
        "fukujinzuke",
        "water_drinker",
        "garam_masala",
        "empty_retort",
        "instant_coffee",
        "free_naan",
        "school_corridor"
      ],
      recommendedCards: ["rakkyo", "hard_rice", "fukujinzuke"],
      draftHint: "\u300E\u786C\u3044\u7C73\u300F\u300E\u798F\u795E\u6F2C\u3051\u300F\u3067\u5909\u8EAB\u963B\u6B62\u3001\u307E\u305F\u306F\u300E\u3089\u3063\u304D\u3087\u3046\u300F\u306E\u7279\u52B94\u30C0\u30E1\u3067\u6483\u7834",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u53A8\u623F\u306E\u6700\u5965\u3002\u58C1\u306E\u5411\u3053\u3046\u306F\u9727\u306E\u3088\u3046\u306B\u767D\u304F\u971E\u307F\u3001\u5E83\u3055\u304C\u5206\u304B\u3089\u306A\u3044\u3002\u5DE8\u5927\u306A\u5BF8\u80F4\u934B\u306E\u524D\u3067\u3001\u8F2A\u90ED\u304C\u6DE1\u304F\u5149\u308B\u4EBA\u7269\u304C\u9759\u304B\u306B\u304A\u7389\u3092\u56DE\u3057\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/curry-ep4-makanai-chef.jpg",
            alt: "\u6E6F\u6C17\u306E\u7ACB\u3061\u8FBC\u3081\u308B\u53A8\u623F\u306E\u6700\u5965\u3067\u5DE8\u5927\u306A\u5BF8\u80F4\u934B\u3092\u6DF7\u305C\u308B\u307E\u304B\u306A\u3044\u4FC2\u3068\u96A3\u308A\u5408\u30462\u679A\u306E\u6728\u672D\u3001\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u3088\u304F\u6765\u305F\u306D\u3002\u8179\u306F\u6E1B\u3063\u3066\u3044\u308B\u304B\u300D",
          eventArt: {
            src: "assets/story/curry-ep4-makanai-chef.jpg",
            alt: "\u6E6F\u6C17\u306E\u7ACB\u3061\u8FBC\u3081\u308B\u53A8\u623F\u306E\u6700\u5965\u3067\u5DE8\u5927\u306A\u5BF8\u80F4\u934B\u3092\u6DF7\u305C\u308B\u307E\u304B\u306A\u3044\u4FC2\u3068\u96A3\u308A\u5408\u30462\u679A\u306E\u6728\u672D\u3001\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5C11\u3057\u3060\u3051\u300D",
          eventArt: {
            src: "assets/story/curry-ep4-makanai-chef.jpg",
            alt: "\u6E6F\u6C17\u306E\u7ACB\u3061\u8FBC\u3081\u308B\u53A8\u623F\u306E\u6700\u5965\u3067\u5DE8\u5927\u306A\u5BF8\u80F4\u934B\u3092\u6DF7\u305C\u308B\u307E\u304B\u306A\u3044\u4FC2\u3068\u96A3\u308A\u5408\u30462\u679A\u306E\u6728\u672D\u3001\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u305D\u3046\u304B\u3002\u306A\u3089\u3001\u3046\u3061\u306E\u770B\u677F\u3092\u51FA\u305D\u3046\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u307E\u304B\u306A\u3044\u4FC2\u30012\u679A\u306E\u6728\u672D\u3092\u4E26\u3079\u3066\u7F6E\u304F\u3002\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300F\u3068\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300F\uFF09",
          showcaseCards: ["turmeric_rice", "turmeric"]
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300F\u5358\u4F53\u306F\u3001\u307E\u3042\u3001\u305F\u3060\u306E\u9EC4\u8272\u3044\u3054\u98EF\u3060\u3002\u3060\u304C\u306A\u2015\u2015\u300D",
          showcaseCards: ["turmeric_rice"]
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u300E\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225\u300F\u3060\u300D",
          showcaseCards: ["turmeric_rice", "turmeric"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u30E9\u30A4\u30B9\u300F\u306F\u5473\u65B9\u3068\u96A3\u308A\u5408\u3063\u3066\u300E\u8ABF\u5408\u300F\u3044\u305F\u3057\u307E\u3059\u3068\u3001HP\u304C\u6700\u59276\u307E\u3067\u4E0A\u304C\u308A\u3001\u96A3\u63A53\u30C0\u30E1\u30FC\u30B8\u3092\u653E\u3064\u300E\u30AB\u30EC\u30FC\u300F\u3078\u5909\u8EAB\u3044\u305F\u3057\u307E\u3059\u300D",
          showcaseCards: ["turmeric_rice"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u7279\u306B\u300E\u30BF\u30FC\u30E1\u30EA\u30C3\u30AF\u300F\u304C\u96A3\u306B\u3054\u3056\u3044\u307E\u3059\u3068\u3001\u5909\u8EAB\u3068\u540C\u6642\u306BHP6\u307E\u3067\u5168\u56DE\u5FA9\u3044\u305F\u3057\u307E\u3059\u306E\u3002\u304A\u6C17\u3092\u4ED8\u3051\u304F\u3060\u3055\u3044\u307E\u305B\u300D",
          showcaseCards: ["turmeric_rice", "turmeric"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3054\u98EF\u3068\u7C89\u304C\u4E26\u3076\u3068\u3001\u6025\u306B\u5F37\u304F\u306A\u308B\u3093\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5909\u8EAB\u3059\u308B\u524D\u306B\u300E\u30B9\u30D7\u30FC\u30F3\u304C\u66F2\u304C\u308B\u307B\u3069\u786C\u3044\u7C73\u300F\u3084\u300E\u798F\u795E\u6F2C\u3051\u306E\u8D64\u3059\u304E\u308B\u6C41\u300F\u3067\u300E\u8ABF\u5408\u300F\u3092\u6B62\u3081\u308B\u3053\u3068\u3082\u3067\u304D\u307E\u3059\u3057\u3001\u3082\u3057\u5909\u8EAB\u3055\u308C\u3066\u3082\u300E\u3089\u3063\u304D\u3087\u3046\u3092\u6700\u5F8C\u307E\u3067\u6B8B\u3059\u4EBA\u300F\u306A\u30894\u30C0\u30E1\u30FC\u30B8\u304C\u3088\u304F\u901A\u308A\u307E\u3059\u300D",
          showcaseCards: ["hard_rice", "rakkyo"]
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u3055\u3066\u3001\u6B62\u3081\u308B\u304B\u3001\u5909\u8EAB\u3055\u305B\u3066\u304B\u3089\u98DF\u3079\u308B\u304B\u3002\u597D\u304D\u306B\u9078\u3093\u3067\u304F\u308C\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u307E\u305A\u306F\u30C9\u30E9\u30D5\u30C8\u304B\u3089\u3067\u3059\u306D\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u898B\u4E8B\u3060\u306A\u3002\u30AB\u30EC\u30FC\u306B\u306A\u3063\u3066\u3082\u3001\u3042\u308B\u3044\u306F\u306A\u308B\u524D\u3067\u3082\u3001\u304D\u3063\u3061\u308A\u634C\u304B\u308C\u305F\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3089\u3063\u304D\u3087\u3046\u3068\u798F\u795E\u6F2C\u3051\u304C\u983C\u3082\u3057\u304B\u3063\u305F\u3067\u3059\u300D"
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u4ED8\u3051\u5408\u308F\u305B\u3092\u4FAE\u308B\u5BA2\u306F\u3001\u3060\u3044\u305F\u3044\u4E8C\u65E5\u76EE\u306E\u934B\u306B\u6C88\u3080\u304B\u3089\u306A\u3002\u2026\u2026\u3055\u3066\u3001\u4E00\u5C40\u6E08\u3093\u3060\u3068\u3053\u308D\u3060\u3002\u4E00\u676F\u98DF\u3079\u3066\u3044\u304F\u304B\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u307E\u304B\u306A\u3044\u4FC2\u3001\u5927\u934B\u304B\u3089\u767D\u3044\u76BF\u3078\u30AB\u30EC\u30FC\u3092\u3088\u305D\u3044\u3001\u30AB\u30A6\u30F3\u30BF\u30FC\u3078\u5DEE\u3057\u51FA\u3059\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3044\u305F\u3060\u304D\u307E\u3059\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u4E3B\u4EBA\u516C\u3001\u4E00\u53E3\u98DF\u3079\u308B\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u2026\u2026\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u666E\u901A\u306E\u30AB\u30EC\u30FC\u3067\u3059\u306D\u3002\u304A\u3044\u3057\u3044\u3067\u3059\u300D"
        },
        {
          speaker: "\u307E\u304B\u306A\u3044\u4FC2",
          kind: "opponent",
          text: "\u300C\u3060\u308D\u3046\u3002\u660E\u65E5\u306B\u306A\u308C\u3070\u4E8C\u65E5\u76EE\u306E\u934B\u306B\u306A\u308B\u3002\u3082\u3063\u3068\u5473\u304C\u67D3\u307F\u308B\u305E\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u6C34\u3068\u304A\u4EE3\u308F\u308A\u3082\u3054\u7528\u610F\u3057\u3066\u304A\u308A\u307E\u3059\u3002\u3054\u3086\u3063\u304F\u308A\u304A\u53EC\u3057\u4E0A\u304C\u308A\u304F\u3060\u3055\u3044\u307E\u305B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u3058\u3083\u3042\u3001\u660E\u65E5\u3082\u98DF\u5802\u306B\u6765\u307E\u3059\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u53A8\u623F\u306E\u6E6F\u6C17\u304C\u3086\u3063\u304F\u308A\u3068\u753B\u9762\u3092\u8986\u3046\u3002\u304A\u7389\u304C\u934B\u3092\u6DF7\u305C\u308B\u97F3\u3060\u3051\u304C\u4E00\u5B9A\u306E\u30EA\u30BA\u30E0\u3067\u97FF\u304F\uFF09",
          mood: "dark"
        },
        {
          speaker: null,
          kind: "finale",
          text: "\u2015\u2015 \u7B2C2\u5F3E\u30B9\u30C8\u30FC\u30EA\u30FC\u300E\u30AB\u30EC\u30FC\u306B\u306A\u308C\u3070\u8A71\u306F\u5225\u300F \u5B8C \u2015\u2015",
          mood: "finale"
        }
      ]
    },
    // =========================================================================
    // 第3弾 格ゲー編ストーリー『連繋の稽古場 — COMBO DOJO』（全4話）
    // Source of truth: story-combo-script-v1.md
    // すべてのセリフ・ト書きは脚本正本と完全一致。勝手な改変・追加禁止。
    // =========================================================================
    {
      id: 9,
      arc: "exp03",
      arcEpisodeNum: 1,
      numeral: "\u7B2C\u4E00\u8A71",
      title: "\u3067\u3082\u3069\u3063\u304B\u3067\u6483\u305F\u306A\u304D\u3083\u3058\u3083\u3093",
      opponentName: "\u5E38\u9023\u5BA2\u30FB\u30AA\u30CC\u30AD",
      opponentShort: "\u30AA\u30CC\u30AD",
      themeSummary: "\u65B0\u30AD\u30FC\u30EF\u30FC\u30C9\u300E\u9023\u7E4B\u300F\u306E\u57FA\u672C\uFF08\u59CB\u52D5\u30DE\u30FC\u30AF\u2192\u5225\u5473\u65B9\u3067\u8FFD\u6483\uFF09",
      scene: "combo_entrance",
      sceneLabel: "\u5927\u5E83\u9593\u306E\u5965\u30FB\u7A3D\u53E4\u5834",
      cpuPicks: ["misunderstood_okizeme", "one_frame_chance", "coin_stack_spectator"],
      cpuDifficulty: "story1",
      playerDraftPool: [
        "unblockable_claim",
        "chair_scrape_sound",
        "jab_spam_man",
        "one_frame_chance",
        "forgotten_combo_finger",
        "misunderstood_okizeme",
        "lever_mash_time",
        "cabinet_ashtray",
        "coin_stack_spectator"
      ],
      recommendedCards: ["unblockable_claim", "chair_scrape_sound", "one_frame_chance"],
      draftHint: "\u59CB\u52D5\u5F79\uFF08\u300E\u30AC\u30FC\u30C9\u4E0D\u80FD\u9023\u643A\u300F\u300E\u6905\u5B50\u3092\u5F15\u304F\u97F3\u300F\uFF09\uFF0B\u8FFD\u6483\u5F79\uFF08\u300E1\u30D5\u30EC\u52DD\u6A5F\u300F\u300E\u6614\u306E\u30B3\u30F3\u30DC\u300F\uFF09\u3067\u9023\u7E4B\u3092\u4F53\u9A13",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5927\u5E83\u9593\u306E\u5965\u3002\u7573\u306E\u4E0A\u306B\u30A2\u30FC\u30B1\u30FC\u30C9\u7B50\u4F53\u304C\u4E26\u3073\u3001\u96FB\u5B50\u97F3\u304C\u5C0F\u3055\u304F\u9CF4\u3063\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/combo-ep1-onuki.jpg",
            alt: "\u7573\u306E\u5927\u5E83\u9593\u306B\u4E26\u3093\u3060\u30A2\u30FC\u30B1\u30FC\u30C9\u7B50\u4F53\u3068100\u5186\u7389\u306E\u5C71\u3001\u7B11\u9854\u3067\u6728\u672D\u3092\u4E26\u3079\u308B\u30AA\u30CC\u30AD\u3068\u5965\u306B\u63A7\u3048\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u2026\u2026\u5BBF\u306E\u4E2D\u306B\u30B2\u30FC\u30E0\u30BB\u30F3\u30BF\u30FC\u304C\u3042\u308B\u3093\u3067\u3059\u306D\u300D",
          eventArt: {
            src: "assets/story/combo-ep1-onuki.jpg",
            alt: "\u7573\u306E\u5927\u5E83\u9593\u306B\u4E26\u3093\u3060\u30A2\u30FC\u30B1\u30FC\u30C9\u7B50\u4F53\u3068100\u5186\u7389\u306E\u5C71\u3001\u7B11\u9854\u3067\u6728\u672D\u3092\u4E26\u3079\u308B\u30AA\u30CC\u30AD\u3068\u5965\u306B\u63A7\u3048\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5F53\u9928\u306E\u300E\u7A3D\u53E4\u5834\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u683C\u95D8\u30B2\u30FC\u30E0\u304C\u304A\u597D\u304D\u306A\u304A\u5BA2\u69D8\u304C\u3001\u3044\u3064\u306E\u9593\u306B\u304B\u7B50\u4F53\u3092\u6301\u3061\u8FBC\u307E\u308C\u307E\u3057\u3066\u300D",
          eventArt: {
            src: "assets/story/combo-ep1-onuki.jpg",
            alt: "\u7573\u306E\u5927\u5E83\u9593\u306B\u4E26\u3093\u3060\u30A2\u30FC\u30B1\u30FC\u30C9\u7B50\u4F53\u3068100\u5186\u7389\u306E\u5C71\u3001\u7B11\u9854\u3067\u6728\u672D\u3092\u4E26\u3079\u308B\u30AA\u30CC\u30AD\u3068\u5965\u306B\u63A7\u3048\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u304A\u3063\u3001\u65B0\u5165\u308A\u3058\u3083\u3093\uFF01 \u3061\u3087\u3046\u3069\u3044\u3044\u3001\u305D\u3053\u306B100\u5186\u7389\u7A4D\u3093\u3067\u5EA7\u308A\u306A\u3088\u3002\u3044\u3084\u3001\u7121\u6599\u306A\u3093\u3060\u3051\u3069\u3055\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u7121\u6599\u306A\u306E\u306B\u7A4D\u3080\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u6C17\u6301\u3061\u306E\u554F\u984C\u3060\u3088\u3002\u3044\u3044\u304B\u3001\u3053\u3053\u306F\u300E\u9023\u7E4B\u300F\u306E\u7A3D\u53E4\u5834\u3060\u30021\u767A\u5F53\u3066\u3066\u7D42\u308F\u308A\u3058\u3083\u3064\u307E\u3093\u306A\u3044\u3060\u308D\uFF1F \u8AB0\u304B\u3067\u89E6\u3063\u3066\u3001\u5225\u306E\u5473\u65B9\u3067\u7E4B\u3050\u3093\u3060\u3088\uFF01\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u9023\u7E4B\u300F\u306F\u3001\u6575\u306B\u30C0\u30E1\u30FC\u30B8\u3084\u62BC\u3057\u51FA\u3057\u3092\u4E0E\u3048\u308B\u3068\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u304C\u4ED8\u304D\u3001\u5225\u306E\u5473\u65B9\u304C\u300E\u9023\u7E4B\u300F\u6301\u3061\u306E\u6280\u3067\u8FFD\u6483\u3059\u308B\u3068\u8FFD\u52A0\u52B9\u679C\u304C\u767A\u52D5\u3059\u308B\u4ED5\u7D44\u307F\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u3061\u306A\u307F\u306B\u4FFA\u306E\u7406\u8AD6\u3060\u3068\u3001\u30CF\u30A4\u30EA\u30B9\u30AF\u306A\u7121\u6575\u6280\u306A\u3093\u3066\u3042\u3063\u305F\u3089\u6483\u3063\u3061\u3083\u3046\u304B\u3089\u3001\u6700\u521D\u304B\u3089\u7121\u3044\u307B\u3046\u304C\u5F37\u3044\u3093\u3060\u3088\u306A\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u6483\u305F\u306A\u3051\u308C\u3070\u3044\u3044\u3093\u3058\u3083\u306A\u3044\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u3067\u3082\u3069\u3063\u304B\u3067\u6483\u305F\u306A\u304D\u3083\u3058\u3083\u3093\uFF01 \u307B\u3089\u3001\u7406\u5C48\u306F\u3044\u3044\u304B\u3089\u300E\u8D77\u304D\u653B\u3081\u306E\u6982\u5FF5\u3092\u8AA4\u89E3\u3057\u3066\u3044\u308B\u5BA2\u300F\u3067\u7A81\u3063\u8FBC\u3080\u305C\u3002\u3053\u306E\u9023\u7E4B\u306F\u898B\u3048\u307E\u3044\uFF01\u300D",
          showcaseCards: ["misunderstood_okizeme", "one_frame_chance"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u5BA2\u69D8\u3082\u3001\u307E\u305A\u306F\u8AB0\u304B1\u4F53\u3067\u653B\u6483\u3057\u3066\u30DE\u30FC\u30AF\u3092\u4ED8\u3051\u3001\u6B21\u306E\u624B\u756A\u3067\u5225\u306E\u5473\u65B9\u304B\u3089\u8FFD\u6483\u3059\u308B\u6D41\u308C\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u307E\u305B\u300D",
          showcaseCards: ["chair_scrape_sound", "one_frame_chance"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u7E4B\u3044\u3067\u307F\u307E\u3059\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u3046\u308F\u30FC\u3001\u7DBA\u9E97\u306B\u7E4B\u304C\u3063\u305F\u306A\uFF01 \u306A\u3093\u304B\u8CA0\u3051\u305F\uFF01 \u4ECA\u306E\u306F\u3061\u3087\u3063\u3068\u300E\u8CA0\u3051\u305F\u3042\u3068\u306B\u6905\u5B50\u3092\u5F15\u304F\u97F3\u300F\u304C\u51FA\u3061\u3083\u3063\u305F\u3088\u300D",
          showcaseCards: ["chair_scrape_sound"]
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30AA\u30CC\u30AD\u3001\u672C\u5F53\u306B\u4E38\u6905\u5B50\u3092\u30AE\u30A3\u3068\u5F8C\u308D\u306B\u5F15\u304F\uFF09"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3044\u3044\u97F3\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u30AA\u30CC\u30AD",
          kind: "opponent",
          text: "\u300C\u3060\u308D\uFF1F \u2026\u2026\u304A\u3063\u3001\u3042\u3063\u3061\u306E\u5E2D\u3067\u30C8\u30AD\u30C9\u30A6\u304C\u5B9A\u898F\u51FA\u3057\u3066\u5F85\u3063\u3066\u308B\u305C\u3002\u3042\u3044\u3064\u3001\u9854\u304C\u6016\u304F\u3066\u65E9\u53E3\u3060\u3051\u3069\u6839\u306F\u771F\u9762\u76EE\u3060\u304B\u3089\u3001\u76F8\u624B\u3057\u3066\u3084\u3063\u3066\u3088\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u898B\u4E8B\u3067\u3054\u3056\u3044\u307E\u3057\u305F\u3002\u6B21\u306E\u304A\u5E2D\u306F\u3001\u8DDD\u96E2\u611F\u306B\u53B3\u3057\u3044\u304A\u5BA2\u69D8\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        }
      ]
    },
    {
      id: 10,
      arc: "exp03",
      arcEpisodeNum: 2,
      numeral: "\u7B2C\u4E8C\u8A71",
      title: "\u8DDD\u96E242\u30BB\u30F3\u30C1\u3068\u3001\u610F\u56F3\u306F\u4F55\u306A\u306E",
      opponentName: "\u7406\u8A70\u3081\u306E\u5BA2\u30FB\u30C8\u30AD\u30C9\u30A6",
      opponentShort: "\u30C8\u30AD\u30C9\u30A6",
      themeSummary: "\u8981\u6CE8\u610F2\u679A\u306E\u5727\u3068\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u306F\u9003\u3052\u3066\u3082\u6D88\u3048\u306A\u3044\u300F\u30EB\u30FC\u30EB\u306E\u4F53\u9A13",
      scene: "combo_ruler",
      sceneLabel: "\u7A3D\u53E4\u5834\u30FB\u96A3\u306E\u7B50\u4F53",
      cpuPicks: ["yukkuri_fast", "forgotten_combo_finger", "bad_footsies"],
      cpuDifficulty: "story2",
      playerDraftPool: [
        "corner_freeze",
        "failed_throw_tech",
        "lever_mash_time",
        "one_frame_chance",
        "jab_spam_man",
        "chair_scrape_sound",
        "unblockable_claim",
        "misunderstood_okizeme",
        "bad_footsies"
      ],
      recommendedCards: ["corner_freeze", "failed_throw_tech", "one_frame_chance"],
      draftHint: "\u300E\u753B\u9762\u7AEF\u3067\u56FA\u307E\u308B\u3060\u3051\u306E\u6642\u9593\u300F\u3067\u65E9\u53E3\u3092\u5F15\u304D\u5BC4\u305B\u3066\u300E\u53F3\u624B\u300F\u300E1\u30D5\u30EC\u52DD\u6A5F\u300F\u3067\u6483\u7834\u3002\u4F4D\u7F6E\u5165\u66FF\u3082\u6709\u52B9",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u96A3\u306E\u7B50\u4F53\u3002\u773C\u93E1\u3092\u304B\u3051\u305F\u7537\u304C\u3001\u5B9A\u898F\u3067\u81EA\u5206\u306E\u76EE\u3068\u76E4\u9762\u306E\u8DDD\u96E2\u3092\u6E2C\u308A\u306A\u304C\u3089\u3001\u5999\u306B\u6016\u3044\u9854\u3067\u3053\u3061\u3089\u3092\u7768\u3093\u3067\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/combo-ep2-tokidou.jpg",
            alt: "\u7B50\u4F53\u306E\u524D\u3067\u92ED\u3044\u771F\u9854\u306E\u307E\u307E\u6728\u306E\u5B9A\u898F\u3067\u8DDD\u96E2\u3092\u6E2C\u308A\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u69CB\u3048\u308B\u30C8\u30AD\u30C9\u30A6"
          }
        },
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u8DDD\u96E2\u300142\u30BB\u30F3\u30C1\u3002\u6E7F\u5EA6\u3001\u9069\u6B63\u3002\u4FFA\u306F\u5F37\u3044\u3001\u4FFA\u306F\u5F37\u3044\u3002\u3088\u3057\u3001\u59CB\u3081\u3088\u3046\u304B\u300D",
          eventArt: {
            src: "assets/story/combo-ep2-tokidou.jpg",
            alt: "\u7B50\u4F53\u306E\u524D\u3067\u92ED\u3044\u771F\u9854\u306E\u307E\u307E\u6728\u306E\u5B9A\u898F\u3067\u8DDD\u96E2\u3092\u6E2C\u308A\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u69CB\u3048\u308B\u30C8\u30AD\u30C9\u30A6"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3053\u3093\u306B\u3061\u306F\u3002\u2026\u2026\u305A\u3044\u3076\u3093\u6016\u3044\u9854\u3067\u3059\u306D\u300D",
          eventArt: {
            src: "assets/story/combo-ep2-tokidou.jpg",
            alt: "\u7B50\u4F53\u306E\u524D\u3067\u92ED\u3044\u771F\u9854\u306E\u307E\u307E\u6728\u306E\u5B9A\u898F\u3067\u8DDD\u96E2\u3092\u6E2C\u308A\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u69CB\u3048\u308B\u30C8\u30AD\u30C9\u30A6"
          }
        },
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u6C17\u5408\u306E\u8868\u308C\u3060\u3002\u3055\u3063\u305D\u304F\u76E4\u9762\u306E\u8A71\u3092\u3059\u308B\u304C\u3001\u541B\u306F\u300E\u5F8C\u308D\u3078\u4E0B\u304C\u308C\u3070\u9023\u7E4B\u306F\u5207\u308C\u308B\u300F\u3068\u601D\u3063\u3066\u3044\u306A\u3044\u304B\uFF1F\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u4E0B\u304C\u3063\u305F\u3089\u5207\u308C\u308B\u3093\u3058\u3083\u306A\u3044\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u7518\u3044\u3002\u4E00\u5EA6\u4ED8\u3044\u305F\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u306F\u3001\u3044\u304F\u3089\u79FB\u52D5\u3057\u3066\u9003\u3052\u3066\u3082\u6D88\u3048\u306A\u3044\u3002\u4FFA\u304C\u300E\u6614\u306E\u30B3\u30F3\u30DC\u3092\u899A\u3048\u3066\u3044\u306A\u3044\u6307\u300F\u3067\u62BC\u3057\u51FA\u3057\u3066\u30DE\u30FC\u30AF\u3092\u4ED8\u3051\u3001\u6B21\u306B\u300E\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\uFF08\u65E9\u53E3\uFF09\u300F\u3067\u5C04\u7A0B2\u304B\u3089\u6483\u3061\u629C\u304F\u3002\u5B8C\u5168\u306A\u7406\u8AD6\u5024\u3060\u300D",
          showcaseCards: ["forgotten_combo_finger", "yukkuri_fast"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u4EF0\u308B\u3068\u304A\u308A\u3001\u300E\u9023\u7E4B\u30DE\u30FC\u30AF\u300F\u306F\u6D88\u8CBB\u3055\u308C\u308B\u304B\u89E3\u9664\u3055\u308C\u308B\u307E\u3067\u76E4\u9762\u306B\u6B8B\u308A\u307E\u3059\u306E\u3002\u6731\u8272\u306E\u8981\u6CE8\u610F\u672D\u304C2\u679A\u3054\u3056\u3044\u307E\u3059\u306E\u3067\u3001\u5C04\u7A0B\u3068\u30DE\u30FC\u30AF\u306E\u4F4D\u7F6E\u306B\u306F\u304A\u6C17\u3092\u4ED8\u3051\u304F\u3060\u3055\u3044\u300D",
          showcaseCards: ["forgotten_combo_finger", "yukkuri_fast"]
        },
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u3055\u3042\u3001\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\u3086\u3063\u304F\u308A\u3057\u3066\u3044\u3063\u3066\u306D\u3002\u65E9\u53E3\u3060\u304C\u30D5\u30EC\u30FC\u30E0\u6D88\u8CBB\u306E\u4E00\u74B0\u3060\u300D",
          showcaseCards: ["yukkuri_fast"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u9003\u3052\u308B\u3060\u3051\u3058\u3083\u3060\u3081\u306A\u3093\u3067\u3059\u306D\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u5F85\u3066\u3002\u4ECA\u306E\u624B\u3001\u610F\u56F3\u306F\u4F55\u306A\u306E\uFF1F \u30DE\u30FC\u30AF\u3092\u6B8B\u3057\u305F\u307E\u307E\u3001\u8FFD\u6483\u5F79\u306E\u65B9\u3092\u5148\u306B\u843D\u3068\u3059\u306A\u3093\u3066\u2026\u2026\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30DE\u30FC\u30AF\u304C\u4ED8\u3044\u3066\u3044\u3066\u3082\u3001\u8FFD\u6483\u3059\u308B\u4EBA\u304C\u3044\u306A\u3051\u308C\u3070\u5927\u4E08\u592B\u304B\u3068\u601D\u3044\u307E\u3057\u3066\u300D"
        },
        {
          speaker: "\u30C8\u30AD\u30C9\u30A6",
          kind: "opponent",
          text: "\u300C\u3050\u3063\u2026\u2026\u5B9A\u898F\u306E\u76EE\u76DB\u308A\u304C1\u30DF\u30EA\u305A\u308C\u3066\u3044\u305F\u304B\u3002\u3082\u3046\u4E00\u5EA6\u3001\u6700\u521D\u304B\u3089\u8A08\u7B97\u3057\u76F4\u3057\u3066\u304F\u308B\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30C8\u30AD\u30C9\u30A6\u3001\u5B9A\u898F\u3092\u61D0\u306B\u3057\u307E\u3063\u3066\u65E9\u8DB3\u3067\u53BB\u308B\uFF09"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u8FFD\u6483\u5F79\u3092\u5148\u306B\u51E6\u7406\u3059\u308B\u306E\u3082\u7ACB\u6D3E\u306A\u5BFE\u7B56\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u305F\u3060\u3001\u6B21\u306E\u304A\u5BA2\u69D8\u306F\u300E\u30DE\u30FC\u30AF\u305D\u306E\u3082\u306E\u3092\u6D88\u3059\u30FB\u9006\u7528\u3059\u308B\u300F\u9054\u4EBA\u3067\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u3059\u3088\u300D"
        }
      ]
    },
    {
      id: 11,
      arc: "exp03",
      arcEpisodeNum: 3,
      numeral: "\u7B2C\u4E09\u8A71",
      title: "\u7A3D\u53E4\u5834\u4E94\u795E\u3068\u3001\u771F\u9854\u306E\u300C\u662F\u975E\u300D",
      opponentName: "\u7A3D\u53E4\u5834\u4E94\u795E\u30FB\u30CF\u30A4\u30BF",
      opponentShort: "\u30CF\u30A4\u30BF",
      themeSummary: "\u683C\u30B2\u30FC\u7DE8\u306E\u5BFE\u7B56\u672D4\u7A2E\uFF08\u5373\u6D88\u53BB\u30FB\u89E3\u9664\u30FB\u7279\u52B9\u30FB\u53CD\u6483\uFF09\u306E\u5F79\u5272\u4F53\u9A13",
      scene: "combo_fivegods",
      sceneLabel: "\u7A3D\u53E4\u5834\u306E\u5965\u30FB\u8D64\u3044\u5EA7\u5E03\u56E3",
      cpuPicks: ["crow_pigeon_turf", "bgm_only_listener", "crouching_mp"],
      cpuDifficulty: "story3",
      playerDraftPool: [
        "dead_button_stick",
        "corner_freeze",
        "failed_throw_tech",
        "jab_spam_man",
        "cabinet_ashtray",
        "chair_scrape_sound",
        "misunderstood_okizeme",
        "unblockable_claim",
        "bad_footsies"
      ],
      recommendedCards: ["jab_spam_man", "failed_throw_tech", "cabinet_ashtray"],
      draftHint: "\u5BFE\u7B56\u9663\u5F62\u306B\u306F\u300E\u5F31\u30D1\u30F3\u30C1\u9023\u6253\u300F\u300E\u6295\u3052\u629C\u3051\u5931\u6557\u306E\u53F3\u624B\u300F\u300E\u5BFE\u6226\u53F0\u306E\u7070\u76BF\u300F\u306E\u7D20\u6253\u70B9\u3067\u62BC\u3059\u624B\u3082\u6709\u52B9",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7A3D\u53E4\u5834\u306E\u5965\u3002\u30DC\u30BF\u30F3\u304C1\u500B\u53D6\u308C\u305F\u30A2\u30B1\u30B3\u30F3\u3092\u819D\u306B\u4E57\u305B\u305F\u7537\u304C\u3001\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u9996\u306B\u304B\u3051\u3066\u5F85\u3063\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/combo-ep3-haita.jpg",
            alt: "\u8D64\u3044\u5EA7\u5E03\u56E3\u306B\u80E1\u5750\u3092\u304B\u304D\u3001\u58CA\u308C\u305F\u30A2\u30B1\u30B3\u30F3\u3092\u819D\u306B\u4E57\u305B\u3066\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u9996\u306B\u304B\u3051\u305F\u30CF\u30A4\u30BF\u3068\u85CD\u8272\u306E\u5BFE\u7B56\u672D\u30FB\u7070\u76BF"
          }
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u304A\u3046\u3001\u30C8\u30AD\u30C9\u30A6\u5012\u3057\u305F\u3093\u304B\uFF1F \u30EF\u30A4\u306F\u7A3D\u53E4\u5834\u4E94\u795E\u306E\u4E00\u4EBA\u3001\u30CF\u30A4\u30BF\u3084\u3002\u307E\u3042\u3001\u3042\u3068\u306E\u56DB\u4EBA\u304C\u8AB0\u306A\u3093\u304B\u306F\u8AF8\u8AAC\u3042\u308B\u3051\u3069\u306A\u300D",
          eventArt: {
            src: "assets/story/combo-ep3-haita.jpg",
            alt: "\u8D64\u3044\u5EA7\u5E03\u56E3\u306B\u80E1\u5750\u3092\u304B\u304D\u3001\u58CA\u308C\u305F\u30A2\u30B1\u30B3\u30F3\u3092\u819D\u306B\u4E57\u305B\u3066\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u9996\u306B\u304B\u3051\u305F\u30CF\u30A4\u30BF\u3068\u85CD\u8272\u306E\u5BFE\u7B56\u672D\u30FB\u7070\u76BF"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u4E94\u795E\u306A\u306E\u306B\u8AF8\u8AAC\u3042\u308B\u3093\u3067\u3059\u304B\u300D",
          eventArt: {
            src: "assets/story/combo-ep3-haita.jpg",
            alt: "\u8D64\u3044\u5EA7\u5E03\u56E3\u306B\u80E1\u5750\u3092\u304B\u304D\u3001\u58CA\u308C\u305F\u30A2\u30B1\u30B3\u30F3\u3092\u819D\u306B\u4E57\u305B\u3066\u30D8\u30C3\u30C9\u30DB\u30F3\u3092\u9996\u306B\u304B\u3051\u305F\u30CF\u30A4\u30BF\u3068\u85CD\u8272\u306E\u5BFE\u7B56\u672D\u30FB\u7070\u76BF"
          }
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u6614\u306E\u5168\u56FD\u5927\u4F1A\u306E\u8A71\u3057\u305F\u3089\u9577\u306A\u308B\u304B\u3089\u5272\u611B\u3059\u308B\u3051\u3069\u3001\u304A\u524D\u3055\u3063\u304D\u304B\u3089\u6C17\u6301\u3061\u3088\u3046\u300E\u9023\u7E4B\u300F\u6C7A\u3081\u3066\u308B\u3089\u3057\u3044\u306A\u3002\u30EF\u30A4\u306E\u524D\u3067\u306F\u305D\u3046\u306F\u3044\u304B\u3078\u3093\u3067\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u30CF\u30A4\u30BF\u69D8\u306F\u5BFE\u7B56\u672D\u306E\u4F7F\u3044\u624B\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u300E\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u7E04\u5F35\u308A\u4E89\u3044\u300F\u306F\u30DE\u30FC\u30AF\u304C\u4ED8\u3044\u305F\u77AC\u9593\u306B\u6D88\u3057\u53BB\u308A\u3001\u300E\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA\u300F\u306F\u5473\u65B9\u306E\u30DE\u30FC\u30AF\u3092\u89E3\u9664\u3057\u3066\u307E\u3044\u308A\u307E\u3059\u300D",
          showcaseCards: ["crow_pigeon_turf", "bgm_only_listener"]
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u305D\u308C\u3060\u3051\u3084\u306A\u3044\u3067\u3002\u300E\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP\u300F\u306B\u9023\u7E4B\u6483\u3063\u3066\u307F\u3044\u30022\u30C0\u30E1\u30FC\u30B8\u306E\u53CD\u6483\u98DB\u3093\u3067\u304F\u308B\u3067\u3002\u307E\u3042\u3001\u672C\u5F53\u306F\u5BFE\u7A7A\u51FA\u305D\u3046\u3068\u3057\u3066\u30DF\u30B9\u3063\u305F\u3060\u3051\u306A\u3093\u3084\u3051\u3069\u306A\u300D",
          showcaseCards: ["crouching_mp"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u30DF\u30B9\u306A\u306E\u306B\u5F37\u3044\u3093\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u304A\u76F8\u624B\u306E\u5BFE\u7B56\u672D\u306F\u5F37\u529B\u3067\u3059\u304C\u3001\u3053\u3061\u3089\u3082\u300E\u30A2\u30B1\u30B3\u30F3\u306E\u30DC\u30BF\u30F3\u304C1\u500B\u6B7B\u3093\u3067\u308B\u300F\u3067\u9023\u7E4B\u6301\u3061\u3092\u72E9\u3063\u305F\u308A\u3001\u9023\u7E4B\u306B\u983C\u3089\u306A\u3044\u7D20\u306E\u6253\u70B9\u304C\u9AD8\u3044\u672D\u3067\u6226\u3048\u3070\u5D29\u305B\u307E\u3059\u3088\u300D",
          showcaseCards: ["dead_button_stick", "jab_spam_man"]
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u3078\u3063\u3001\u30EF\u30A4\u306E\u5BFE\u7B56\u9663\u5F62\u7834\u308C\u308B\u304B\u306A\uFF1F \u97F3\u697D\u8074\u304D\u306A\u304C\u3089\u76F8\u624B\u3057\u305F\u308B\u308F\uFF01\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u3050\u308F\u3063\u3001\u9023\u7E4B\u6368\u3066\u3066\u5F31\u30D1\u30F3\u30C1\u9023\u6253\u3060\u3051\u3067\u62BC\u3057\u5207\u3089\u308C\u305F\uFF01 \u5BFE\u7B56\u672D\u306E\u610F\u5473\u3042\u3089\u3078\u3093\u3084\u3093\uFF01\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u666E\u901A\u306B\u6BB4\u308B\u306E\u3082\u5927\u4E8B\u3067\u3059\u306D\u3002\u2026\u2026\u307E\u305F\u3001\u3053\u306E\u7DE8\u6210\u3067\u5BFE\u6226\u3057\u307E\u305B\u3093\u304B\u300D"
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u2026\u2026\u662F\u975E\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30CF\u30A4\u30BF\u3001\u307E\u3063\u305F\u304F\u601D\u3063\u3066\u3044\u306A\u3055\u305D\u3046\u306A\u771F\u9854\u3067\u7B54\u3048\u308B\uFF09"
        },
        {
          speaker: "\u30CF\u30A4\u30BF",
          kind: "opponent",
          text: "\u300C\u307E\u3042\u3048\u3048\u3001\u305D\u306E\u8ABF\u5B50\u3084\u3063\u305F\u3089\u4E00\u756A\u5965\u306E\u300E\u30A6\u30E1\u30D0\u30E9\u300F\u3055\u3093\u3068\u6253\u3063\u3066\u3082\u9762\u767D\u3044\u3093\u3061\u3083\u3046\u304B\u3002\u3042\u306E\u4EBA\u3001\u6614\u8A71\u3088\u308A\u54F2\u5B66\u9577\u3044\u304B\u3089\u899A\u609F\u3057\u3044\u3084\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306F\u3044\u3002\u6700\u5965\u306E\u7B50\u4F53\u306B\u3001\u5F53\u9928\u3067\u4E00\u756A\u9577\u304F\u30EC\u30D0\u30FC\u3092\u63E1\u3063\u3066\u3044\u3089\u3063\u3057\u3083\u308B\u304A\u5BA2\u69D8\u304C\u304A\u5F85\u3061\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        }
      ]
    },
    {
      id: 12,
      arc: "exp03",
      arcEpisodeNum: 4,
      numeral: "\u7B2C\u56DB\u8A71",
      title: "\u80CC\u6C34\u306E\u9023\u7E4B\u3001\u305F\u3060\u52DD\u3064\u3060\u3051\u3058\u3083\u3060\u3081\u306A\u3093\u3060",
      opponentName: "\u4F1D\u8AAC\u306E\u5E38\u9023\u30FB\u30A6\u30E1\u30D0\u30E9",
      opponentShort: "\u30A6\u30E1\u30D0\u30E9",
      themeSummary: "\u7DCF\u307E\u3068\u3081\u30DC\u30B9\u6226\u30FB\u8981\u6CE8\u610F\u300E\u64EC\u97F3\u300F4\u30C0\u30E1\u9023\u7E4B\u3068\u7DCF\u5408\u5BFE\u7B56\u306E\u5B9F\u8DF5",
      scene: "combo_innermost",
      sceneLabel: "\u7A3D\u53E4\u5834\u306E\u6700\u5965",
      cpuPicks: ["onomatopoeia_gamer", "unblockable_claim", "failed_throw_tech"],
      cpuDifficulty: "story4",
      playerDraftPool: [
        "crow_pigeon_turf",
        "bgm_only_listener",
        "dead_button_stick",
        "crouching_mp",
        "one_frame_chance",
        "yukkuri_fast",
        "lever_mash_time",
        "jab_spam_man",
        "unblockable_claim"
      ],
      recommendedCards: ["bgm_only_listener", "crouching_mp", "dead_button_stick"],
      draftHint: "\u300EBGM\u3060\u3051\u8074\u304F\u4EBA\u300F\u3067\u30DE\u30FC\u30AF\u89E3\u9664\u3001\u300E\u3057\u3083\u304C\u307F\u4E2DP\u300F\u3067\u53CD\u6483\u3001\u307E\u305F\u306F\u300E\u30A2\u30B1\u30B3\u30F3\u300F\u3067\u64EC\u97F3\u3092\u5148\u6483\u7834",
      battleFirst: "A",
      intro: [
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u7A3D\u53E4\u5834\u306E\u6700\u5965\u3002\u4ED6\u306E\u7B50\u4F53\u3088\u308A\u5C11\u3057\u3060\u3051\u9759\u304B\u306A\u4E00\u89D2\u306B\u3001\u4E00\u4EBA\u306E\u7537\u304C\u59FF\u52E2\u3088\u304F\u5EA7\u3063\u3066\u3044\u308B\uFF09",
          eventArt: {
            src: "assets/story/combo-ep4-umebara.jpg",
            alt: "\u8584\u6697\u3044\u7A3D\u53E4\u5834\u306E\u6700\u5965\u3067\u6DE1\u304F\u5149\u308B\u7B50\u4F53\u30681\u5217\u306B\u4E26\u3093\u3060100\u5186\u7389\u3001\u6D74\u8863\u59FF\u306E\u30A6\u30E1\u30D0\u30E9\u3068\u6731\u8272\u306E\u6728\u672D\u3001\u80CC\u5F8C\u3067\u6DF1\u304F\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u3088\u304F\u6765\u305F\u306D\u3002\u97F3\u306F\u805E\u3044\u3066\u3044\u305F\u3088\u3002\u3044\u3044\u300E\u9023\u7E4B\u300F\u306E\u97F3\u3060\u3063\u305F\u300D",
          eventArt: {
            src: "assets/story/combo-ep4-umebara.jpg",
            alt: "\u8584\u6697\u3044\u7A3D\u53E4\u5834\u306E\u6700\u5965\u3067\u6DE1\u304F\u5149\u308B\u7B50\u4F53\u30681\u5217\u306B\u4E26\u3093\u3060100\u5186\u7389\u3001\u6D74\u8863\u59FF\u306E\u30A6\u30E1\u30D0\u30E9\u3068\u6731\u8272\u306E\u6728\u672D\u3001\u80CC\u5F8C\u3067\u6DF1\u304F\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3042\u306A\u305F\u304C\u30A6\u30E1\u30D0\u30E9\u3055\u3093\u3067\u3059\u304B\u300D",
          eventArt: {
            src: "assets/story/combo-ep4-umebara.jpg",
            alt: "\u8584\u6697\u3044\u7A3D\u53E4\u5834\u306E\u6700\u5965\u3067\u6DE1\u304F\u5149\u308B\u7B50\u4F53\u30681\u5217\u306B\u4E26\u3093\u3060100\u5186\u7389\u3001\u6D74\u8863\u59FF\u306E\u30A6\u30E1\u30D0\u30E9\u3068\u6731\u8272\u306E\u6728\u672D\u3001\u80CC\u5F8C\u3067\u6DF1\u304F\u4E00\u793C\u3059\u308B\u5973\u5C06"
          }
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u3042\u3042\u3002\u4FFA\u308214\u6B73\u306E\u9803\u306F\u3001\u305F\u3060\u52DD\u3061\u305F\u3044\u3060\u3051\u3067\u76E4\u9762\u3092\u53E9\u3044\u3066\u3044\u305F\u6642\u671F\u304C\u3042\u3063\u3066\u306D\u3002\u3067\u3082\u3001\u3042\u308B\u3068\u304D\u6C17\u3065\u3044\u305F\u3093\u3060\u3002\u300E\u305F\u3060\u52DD\u3064\u3060\u3051\u3058\u3083\u3060\u3081\u306A\u3093\u3060\u300F\u3063\u3066\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u305D\u3046\u306A\u3093\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u52DD\u3063\u305F\u3068\u304D\u307B\u3069\u3001\u4FFA\u306F\u30C1\u30E3\u30EC\u30F3\u30B8\u30E3\u30FC\u3060\u3068\u601D\u3044\u8FBC\u3080\u3088\u3046\u306B\u3057\u3066\u3044\u308B\u3002\u753B\u9762\u7AEF\u3067\u4F53\u529B\u304C\u6B8B\u308A1\u306B\u306A\u3063\u3066\u304B\u3089\u2015\u2015\u80CC\u6C34\u306E\u9006\u8EE2\u3092\u72D9\u3046\u306E\u304C\u3001\u4E00\u756A\u9762\u767D\u3044\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u30A6\u30E1\u30D0\u30E9\u3001\u6731\u8272\u306E\u6728\u672D\u3092\u9759\u304B\u306B\u5353\u3078\u7F6E\u304F\u3002\u300E\u64EC\u97F3\u3057\u304B\u8A00\u308F\u306A\u3044\u683C\u30B2\u30FC\u30DE\u30FC\u300F\uFF09",
          showcaseCards: ["onomatopoeia_gamer"]
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u300E\u30C9\u30A9\u30F3\u300F\u3067\u89E6\u3063\u3066\u3001\u300E\u30D0\u30C1\u30A3\u30C3\u300F\u3067\u7DE0\u3081\u308B\u3002\u8A00\u8449\u306F\u8981\u3089\u306A\u3044\u300D",
          showcaseCards: ["onomatopoeia_gamer"]
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u3055\u3063\u304D\u307E\u3067\u305F\u304F\u3055\u3093\u558B\u3063\u3066\u3044\u305F\u306E\u306B\u3001\u6025\u306B\u64EC\u97F3\u306A\u3093\u3067\u3059\u306D\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u300E\u64EC\u97F3\u3057\u304B\u8A00\u308F\u306A\u3044\u683C\u30B2\u30FC\u30DE\u30FC\u300F\u306F\u8981\u6CE8\u610F\u672D\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u30DE\u30FC\u30AF\u304C\u4ED8\u3044\u305F\u304A\u76F8\u624B\u306B\u8FFD\u6483\u3044\u305F\u3057\u307E\u3059\u3068\u3001\u5C04\u7A0B2\u304B\u30894\u30C0\u30E1\u30FC\u30B8\u3092\u4E00\u6C17\u306B\u53E9\u304D\u8FBC\u3093\u3067\u307E\u3044\u308A\u307E\u3059\u300D",
          showcaseCards: ["onomatopoeia_gamer"]
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3053\u3053\u307E\u3067\u304A\u5B66\u3073\u306B\u306A\u3063\u305F\u300E\u683C\u30B2\u30FC\u306EBGM\u3060\u3051\u8074\u304F\u4EBA\u300F\u3067\u30DE\u30FC\u30AF\u3092\u6D88\u3059\u3082\u3088\u3057\u3001\u300E\u6607\u7ADC\u62F3\u3092\u51FA\u305D\u3046\u3068\u3057\u3066\u3057\u3083\u304C\u307F\u4E2DP\u300F\u3067\u53CD\u6483\u3092\u5F85\u3064\u3082\u3088\u3057\u3001\u300E\u30A2\u30B1\u30B3\u30F3\u306E\u30DC\u30BF\u30F3\u304C1\u500B\u6B7B\u3093\u3067\u308B\u300F\u3067\u5148\u306B\u72E9\u308B\u3082\u3088\u3057\u3067\u3054\u3056\u3044\u307E\u3059\u300D",
          showcaseCards: ["bgm_only_listener", "crouching_mp", "dead_button_stick"]
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u5BFE\u7B56\u306F\u3059\u3079\u3066\u898B\u3048\u3066\u3044\u308B\u3002\u305D\u306E\u3046\u3048\u3067\u3001\u4FFA\u306E\u9023\u7E4B\u3092\u901A\u3059\u3002\u2026\u2026\u3055\u3042\u3001\u4E00\u5C40\u9858\u304A\u3046\u304B\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u3002\u304A\u9858\u3044\u3057\u307E\u3059\u300D"
        }
      ],
      epilogue: [
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u304A\u898B\u4E8B\u3002\u30DE\u30FC\u30AF\u3092\u7DBA\u9E97\u306B\u634C\u304B\u308C\u305F\u306A\u300D"
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u3044\u3084\u3001\u4FFA\u304C\u3053\u308C\u3060\u3051\u30DC\u30B3\u3089\u308C\u308B\u306E\u306F\u672C\u5F53\u306B\u3084\u3070\u3044\u3002\u3053\u306E\u672D\u3001\u6226\u5F8C\u51FA\u305F\u672D\u3067\u4E00\u756A\u5F31\u3044\u3093\u3058\u3083\u306A\u3044\u304B\u2026\u2026\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3044\u3044\u3048\u3001\u304A\u5BA2\u69D8\u306E\u304A\u8155\u524D\u3067\u3054\u3056\u3044\u307E\u3059\u300D"
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u306F\u306F\u3001\u624B\u53B3\u3057\u3044\u306A\u5973\u5C06\u306F\u3002\u2026\u2026\u3068\u3053\u308D\u3067\u541B\u3001\u305D\u308D\u305D\u308D\u5BBF\u306E\u4ED6\u306E\u90E8\u5C4B\u3082\u56DE\u3063\u3066\u307F\u305F\u3089\u3069\u3046\u3060\u3002\u5FD8\u308C\u7269\u5BA4\u306E\u65B9\u306B\u3001\u305A\u3044\u3076\u3093\u5909\u306A\u540D\u524D\u306E\u672D\u304C\u6E9C\u307E\u3063\u3066\u3044\u308B\u3089\u3057\u3044\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u5FD8\u308C\u7269\u5BA4\u3067\u3059\u304B\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306F\u3044\u3002\u304A\u5BA2\u69D8\u304C\u7F6E\u3044\u3066\u3044\u304B\u308C\u305F\u672D\u3084\u3001\u3044\u3064\u306E\u9593\u306B\u304B\u7D1B\u308C\u8FBC\u3093\u3060\u672D\u3092\u4FDD\u7BA1\u3057\u3066\u304A\u308A\u307E\u3059\u306E\u3002\u304A\u75B2\u308C\u3067\u3057\u3087\u3046\u304B\u3089\u3001\u307E\u305A\u306F\u51B7\u305F\u3044\u9EA6\u8336\u3067\u3082\u3069\u3046\u305E\u300D"
        },
        {
          speaker: null,
          kind: "narration",
          text: "\uFF08\u5973\u5C06\u304C\u9EA6\u8336\u3092\u5DEE\u3057\u51FA\u3059\u3002\u30A6\u30E1\u30D0\u30E9\u304C\u9759\u304B\u306B\u7B50\u4F53\u306E\u30EC\u30D0\u30FC\u30921\u56DE\u3060\u3051\u56DE\u3057\u3001\u30AB\u30C1\u30C3\u3068\u5C0F\u6C17\u5473\u3088\u3044\u97F3\u304C\u97FF\u304F\uFF09"
        },
        {
          speaker: "\u30A6\u30E1\u30D0\u30E9",
          kind: "opponent",
          text: "\u300C\u2026\u2026\u307E\u305F\u3044\u3064\u3067\u3082\u3001100\u5186\u7389\u3092\u7A4D\u307F\u306B\u6765\u3066\u304F\u308C\u3002\u7121\u6599\u3060\u304C\u306D\u300D"
        },
        {
          speaker: "\u4E3B\u4EBA\u516C",
          kind: "protagonist",
          text: "\u300C\u306F\u3044\u3002\u307E\u305F\u6765\u307E\u3059\u300D"
        },
        {
          speaker: null,
          kind: "finale",
          text: "\u2015\u2015 \u7B2C3\u5F3E\u30B9\u30C8\u30FC\u30EA\u30FC\u300E\u9023\u7E4B\u306E\u7A3D\u53E4\u5834 \u2014 COMBO DOJO\u300F \u5B8C \u2015\u2015",
          mood: "finale"
        }
      ]
    }
  ];
  var EP2_EROSION_WARNING_TEXT = "\u300C\u6B21\u306E12\u30E9\u30A6\u30F3\u30C9\u76EE\u304B\u3089\u3001\u4E21\u7AEF\u306E\u6700\u5F8C\u5217\u3067\u300E\u4FB5\u98DF\u300F\u304C\u59CB\u307E\u308A\u6BCE\u5DE11\u30C0\u30E1\u30FC\u30B8\u304C\u5165\u308A\u307E\u3059\u3002\u4E0A\u306E\u30B2\u30FC\u30B8\u3068\u659C\u7DDA\u306E\u4E88\u544A\u3092\u3054\u89A7\u304F\u3060\u3055\u3044\u300D";
  function getStoryEpisode(id) {
    return STORY_EPISODES.find((ep) => ep.id === id);
  }
  function getStoryEpisodesByArc(arc) {
    return STORY_EPISODES.filter((ep) => ep.arc === arc);
  }
  function getStoryArcMeta(arc) {
    return STORY_ARCS.find((a) => a.id === arc) ?? STORY_ARCS[0];
  }
  function getEpisodeUnlockHint(ep) {
    if (ep.id <= 1) return "";
    const prev = getStoryEpisode(ep.id - 1);
    if (!prev) return `\u7B2C${ep.id - 1}\u8A71\u30AF\u30EA\u30A2\u3067\u89E3\u653E`;
    if (prev.arc !== ep.arc) {
      const prevArc = getStoryArcMeta(prev.arc);
      return `${prevArc.badge}${prev.numeral}\u30AF\u30EA\u30A2\u3067\u89E3\u653E`;
    }
    return `${prev.numeral}\u30AF\u30EA\u30A2\u3067\u89E3\u653E`;
  }
  function isEpisodeUnlocked(episodeId, clearedEpisodes) {
    if (episodeId <= 1) return true;
    return clearedEpisodes.includes(episodeId - 1);
  }

  // src/data/tutorialEp1.ts
  var EP1_TUTORIAL_POOL = [
    "ham",
    "wani",
    "sokudo",
    "kisei",
    "celebu",
    "dangan",
    "nafuda",
    "karaage",
    "neko"
  ];
  var EP1_TUTORIAL_DRAFT_STEPS = [
    {
      step: 1,
      side: "B",
      cardId: "ham",
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3048\u30FC\u3068\u3001\u6700\u521D\u306F\u300E\u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0\u300F\u3060\u306A\u3002\u9060\u304F\u304B\u30893\u30C0\u30E1\u3067\u7D42\u308F\u308A\u3060\u3001\u3068\u300D",
          focusCardId: "ham"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5B9F\u969B\u306E\u5BFE\u5C40\u3067\u3082\u3001\u304A\u76F8\u624B\u306E\u30D4\u30C3\u30AF\u306F\u3059\u3079\u3066\u898B\u3048\u3066\u304A\u308A\u307E\u3059\u3002\u6731\u8272\u306E\u300E\u8981\u6CE8\u610F\u300F\u672D\u304C\u9078\u3070\u308C\u307E\u3057\u305F\u306D\u300D",
          focusCardId: "ham"
        }
      ]
    },
    {
      step: 2,
      side: "A",
      cardId: "wani",
      actionHint: "\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u3092\u9078\u629E",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u751F\u30CF\u30FC\u30E0\u69D8\u306F\u9060\u304F\u304B\u30893\u30C0\u30E1\u30FC\u30B8\u3092\u653E\u3061\u307E\u3059\u304C\u3001\u8FD1\u304F\u304C\u6B7B\u89D2\u3067\u3059\u3002\u4ECA\u56DE\u306F\u578B\u3069\u304A\u308A\u3001\u5F15\u304D\u5BC4\u305B\u3089\u308C\u308B\u5BFE\u7B56\u672D\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u3092\u304A\u53D6\u308A\u304F\u3060\u3055\u3044\u300D",
          reply: { speaker: "\u4E3B\u4EBA\u516C", text: "\u300C\u30EF\u30CB\u3067\u3059\u306D\u300D" },
          focusCardId: "wani"
        }
      ]
    },
    {
      step: 3,
      side: "B",
      cardId: "sokudo",
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u6B21\u306F\u30EF\u30FC\u30D7\u306E\u300E\u79D2\u901F5\u30BF\u30FC\u30E0\u30E1\u30FC\u30C8\u30EB\u300F\u3002\u2026\u2026\u3053\u308C\u666E\u6BB5\u4F7F\u308F\u306D\u3048\u3093\u3060\u3088\u306A\u300D",
          focusCardId: "sokudo"
        }
      ]
    },
    {
      step: 4,
      side: "A",
      cardId: "celebu",
      actionHint: "\u300E\u30A2\u30A4\u30ED\u30DC\u30C3\u30C8\u3068\u30BB\u30EC\u30D6\u5A5A\u3057\u305F\u30BF\u30FC\u30DE\u30FC\u300F\u3092\u9078\u629E",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u8FD1\u5BC4\u3063\u3066\u304F\u308B\u76F8\u624B\u3092\u62BC\u3057\u8FD4\u305B\u308B\u3088\u3046\u3001\u6B21\u306F\u300E\u30A2\u30A4\u30ED\u30DC\u30C3\u30C8\u3068\u30BB\u30EC\u30D6\u5A5A\u3057\u305F\u30BF\u30FC\u30DE\u30FC\u300F\u3092\u9078\u3073\u307E\u3057\u3087\u3046\u300D",
          reply: { speaker: "\u4E3B\u4EBA\u516C", text: "\u300C\u2026\u2026\u9577\u3044\u540D\u524D\u3067\u3059\u306D\u300D" },
          focusCardId: "celebu"
        }
      ]
    },
    {
      step: 5,
      side: "B",
      cardId: "nafuda",
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u6700\u5F8C\u306F\u300E\u4F50\u3005\u6728\u306E\u540D\u672D\u300F\u3002\u3088\u3057\u3001\u53F0\u672C\u3069\u304A\u308A\u3060\u300D",
          focusCardId: "nafuda"
        }
      ]
    },
    {
      step: 6,
      side: "A",
      cardId: "dangan",
      actionHint: "\u300E\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38\u300F\u3092\u9078\u629E",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u4ED5\u4E0A\u3052\u306B\u30012\u30DE\u30B9\u8DF3\u8E8D\u304B\u30893\u30C0\u30E1\u30FC\u30B8\u3092\u51FA\u305B\u308B\u300E\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38\u300F\u3092\u63A7\u3048\u7528\u306B\u78BA\u4FDD\u3044\u305F\u3057\u307E\u3057\u3087\u3046\u300D",
          focusCardId: "dangan"
        }
      ]
    }
  ];
  var EP1_TUTORIAL_CPU_PLACEMENT = [
    "ham",
    "sokudo",
    null
  ];
  var EP1_TUTORIAL_PLACE_LINES = [
    {
      speaker: "\u5973\u5C06",
      kind: "okami",
      text: "\u300C\u914D\u7F6E\u3067\u304D\u308B\u306E\u306F\u3001\u624B\u524D\u306E\u81EA\u9663\u6700\u5F8C\u52173\u30DE\u30B9\u306E\u307F\u3067\u3054\u3056\u3044\u307E\u3059\u30023\u679A\u306E\u3046\u30612\u4F53\u3092\u76E4\u9762\u306B\u51FA\u3057\u30011\u4F53\u306F\u63A7\u3048\u306B\u7F6E\u304D\u307E\u3059\u300D"
    },
    {
      speaker: "\u5973\u5C06",
      kind: "okami",
      text: "\u300C\u30D0\u30C8\u30EB\u5148\u653B\u306E\u304A\u5BA2\u69D8\u306F\u3001\u304A\u76F8\u624B\u306E\u914D\u7F6E\u3092\u898B\u3066\u304B\u3089\u5F8C\u51FA\u3057\u3067\u304D\u307E\u3059\u3002\u672C\u756A\u3067\u306F\u304A\u597D\u304D\u306A\u30DE\u30B9\u306B\u7F6E\u3051\u307E\u3059\u304C\u3001\u4ECA\u56DE\u306F\u751F\u30CF\u30FC\u30E0\u69D8\u3068\u540C\u3058\u5DE6\u5217\u306B\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u3001\u4E2D\u592E\u306B\u300E\u30BF\u30FC\u30DE\u30FC\u300F\u3092\u304A\u7F6E\u304D\u304F\u3060\u3055\u3044\u300D",
      reply: { speaker: "\u4E3B\u4EBA\u516C", text: "\u300C\u308F\u304B\u308A\u307E\u3057\u305F\u300D" }
    }
  ];
  var EP1_TUTORIAL_BATTLE_STEPS = [
    // 手番1 (1表・自): ワニ 移動 A5(0,4) -> A4(0,3)
    {
      turn: 1,
      side: "A",
      kind: "MOVE",
      cardId: "wani",
      targetX: 0,
      targetY: 3,
      actionHint: "\u30EF\u30CB\u3092\u30BF\u30C3\u30D7 \u2192 1\u30DE\u30B9\u524D\u3078\u79FB\u52D5",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u624B\u756A\u3067\u306F1\u4F53\u3092\u9078\u3073\u3001\u79FB\u52D5\u304B\u6280\u306E\u3069\u3061\u3089\u304B1\u3064\u3060\u3051\u884C\u3044\u307E\u3059\u3002\u307E\u305A\u30EF\u30CB\u3092\u30BF\u30C3\u30D7\u3057\u3066\u7DD1\u306E\u79FB\u52D5\u7BC4\u56F2\u3092\u78BA\u8A8D\u3057\u30011\u30DE\u30B9\u524D\u3078\u304A\u9032\u307F\u304F\u3060\u3055\u3044\u300D"
        }
      ]
    },
    // 手番2 (1裏・敵): 生ハーム チャージ A1(0,0)
    {
      turn: 2,
      side: "B",
      kind: "ACTIVE",
      cardId: "ham",
      targetX: 0,
      targetY: 0,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3088\u3057\u3001\u5C04\u7A0B3\u3002\u578B\u3069\u304A\u308A\u30C1\u30E3\u30FC\u30B8\u5B8C\u4E86\u3060\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u751F\u30CF\u30FC\u30E0\u69D8\u304C\u30C1\u30E3\u30FC\u30B8\u306A\u3055\u3044\u307E\u3057\u305F\u3002\u6B21\u306E\u624B\u756A\u30013\u301C4\u30DE\u30B9\u5148\u306E\u6575\u306B3\u30C0\u30E1\u30FC\u30B8\u304C\u98DB\u3093\u3067\u307E\u3044\u308A\u307E\u3059\u300D"
        }
      ]
    },
    // 手番3 (2表・自): ワニ 移動 A4(0,3) -> A3(0,2)
    {
      turn: 3,
      side: "A",
      kind: "MOVE",
      cardId: "wani",
      targetX: 0,
      targetY: 2,
      actionHint: "\u30EF\u30CB\u3092\u4E2D\u592E\u5217\uFF08\u524D1\u30DE\u30B9\uFF09\u3078\u79FB\u52D5",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3044\u307E\u8DDD\u96E23\u306A\u306E\u3067\u5C04\u7A0B\u5185\u3067\u3059\u304C\u30011\u30DE\u30B9\u524D\u3078\u51FA\u3066\u8DDD\u96E22\u306B\u5165\u308C\u3070\u300E\u6B7B\u89D2\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u6050\u308C\u305A\u524D\u3078\u304A\u8A70\u3081\u304F\u3060\u3055\u3044\u300D"
        }
      ]
    },
    // 手番4 (2裏・敵): 秒速5タームメートル ワープ B1(1,0) -> B4(1,3)
    {
      turn: 4,
      side: "B",
      kind: "MOVE",
      cardId: "sokudo",
      targetX: 1,
      targetY: 3,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u30C1\u30C3\u3001\u8DDD\u96E22\u306B\u5165\u3089\u308C\u3066\u6483\u3066\u306D\u3048\uFF01 \u306A\u3089\u79D2\u901F\u3067\u305D\u3063\u3061\u306E\u76EE\u306E\u524D\u306B\u30EF\u30FC\u30D7\u3057\u3066\u3084\u308B\uFF01\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u6B7B\u89D2\u306B\u5165\u3063\u305F\u305F\u3081\u751F\u30CF\u30FC\u30E0\u69D8\u306F\u6483\u3066\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u76F8\u624B\u306F\u79FB\u52D5\u306B\u624B\u756A\u3092\u4F7F\u3044\u307E\u3057\u305F\u306E\u3067\u3001\u3053\u306E\u624B\u756A\u306F\u653B\u6483\u3057\u3066\u304D\u307E\u305B\u3093\u300D"
        }
      ]
    },
    // 手番5 (3表・自): ワニ 引き寄せ＋1ダメ -> 生ハーム A1(0,0)
    {
      turn: 5,
      side: "A",
      kind: "ACTIVE",
      cardId: "wani",
      targetX: 0,
      targetY: 0,
      actionHint: "\u30EF\u30CB\u306E\u6280\u3067\u751F\u30CF\u30FC\u30E0\u3092\u5F15\u304D\u5BC4\u305B",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u30EF\u30CB\u306E\u6280\u3067\u3001\u540C\u3058\u7E26\u5217\u306E\u751F\u30CF\u30FC\u30E0\u69D8\u3092\u5F15\u304D\u305A\u308A\u51FA\u3057\u307E\u3057\u3087\u3046\u3002\u4F4D\u7F6E\u304C\u52D5\u3051\u3070\u30C1\u30E3\u30FC\u30B8\u3082\u89E3\u3051\u3001\u3055\u3089\u306B\u76EE\u306E\u524D\u306E\u6B7B\u89D2\u306B\u9589\u3058\u8FBC\u3081\u3089\u308C\u307E\u3059\u300D",
          reply: { speaker: "\u4E3B\u4EBA\u516C", text: "\u300C\u30EF\u30CB\u304C\u30CF\u30E0\u3092\u5F15\u3063\u5F35\u308B\u3093\u3067\u3059\u306D\u300D" }
        }
      ]
    },
    // 手番6 (3裏・敵): 秒速5タームメートル 隣接1ダメ -> ターマー B5(1,4)
    {
      turn: 6,
      side: "B",
      kind: "ACTIVE",
      cardId: "sokudo",
      targetX: 1,
      targetY: 4,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u751F\u30CF\u30FC\u30E0\u3092\u5F15\u3063\u5F35\u308B\u306A\uFF01 \u304A\u8FD4\u3057\u306B\u30BF\u30FC\u30DE\u30FC\u3092\u524A\u3063\u3066\u3084\u308B\u305C\u300D"
        }
      ]
    },
    // 手番7 (4表・自): ターマー 前1マス1ダメ＋押し出し -> 秒速 B4(1,3)
    {
      turn: 7,
      side: "A",
      kind: "ACTIVE",
      cardId: "celebu",
      targetX: 1,
      targetY: 3,
      actionHint: "\u30BF\u30FC\u30DE\u30FC\u306E\u6280\u3067\u79D2\u901F\u3092\u62BC\u3057\u51FA\u3057",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u6B21\u306F\u4F4D\u7F6E\u5E72\u6E09\u306E\u300E\u62BC\u3057\u51FA\u3057\u300F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u30BF\u30FC\u30DE\u30FC\u306E\u6280\u3067\u3001\u76EE\u306E\u524D\u306E\u79D2\u901F\u69D8\u30921\u30DE\u30B9\u5965\u3078\u62BC\u3057\u51FA\u3057\u307E\u3057\u3087\u3046\u300D"
        }
      ]
    },
    // 手番8 (4裏・敵): 秒速5タームメートル 隣接1ダメ -> ワニ A3(0,2)
    {
      turn: 8,
      side: "B",
      kind: "ACTIVE",
      cardId: "sokudo",
      targetX: 0,
      targetY: 2,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3046\u308F\u3001\u30EF\u30CB\u306E\u6A2A\u306B\u98DB\u3070\u3055\u308C\u305F\uFF01 \u2026\u2026\u307E\u3042\u3044\u3044\u3001\u3068\u308A\u3042\u3048\u305A\u30EF\u30CB\u3092\u6BB4\u3063\u3068\u304F\u305C\u300D"
        }
      ]
    },
    // 手番9 (5表・自): ワニ 隣接2ダメ -> 秒速 B3(1,2)
    {
      turn: 9,
      side: "A",
      kind: "ACTIVE",
      cardId: "wani",
      targetX: 1,
      targetY: 2,
      actionHint: "\u30EF\u30CB\u306E\u96A3\u63A52\u30C0\u30E1\u3067\u79D2\u901F\u3092\u6483\u7834",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u62BC\u3057\u51FA\u3057\u305F\u3053\u3068\u3067\u3001\u30EF\u30CB\u306E\u96A3\u306B\u5C4A\u304D\u307E\u3057\u305F\u3002\u30EF\u30CB\u306F\u96A3\u63A5\u3059\u308B\u6575\u306B2\u30C0\u30E1\u30FC\u30B8\u3092\u51FA\u305B\u307E\u3059\u306E\u3067\u3001\u305D\u306E\u307E\u307E\u4ED5\u7559\u3081\u307E\u3057\u3087\u3046\u300D"
        }
      ]
    },
    // 手番10 (5裏・敵): 佐々木の名札 出撃 -> C1(2,0)
    {
      turn: 10,
      side: "B",
      kind: "DEPLOY",
      cardId: "nafuda",
      targetX: 2,
      targetY: 0,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3084\u3079\u3001\u6B8B\u308A1\u4F53\u3060\uFF01 \u63A7\u3048\u306E\u300E\u4F50\u3005\u6728\u306E\u540D\u672D\u300F\u3092\u51FA\u3059\u305C\uFF01\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u63A7\u3048\u3092\u6B8B\u3057\u305F\u307E\u307E\u76E4\u9762\u304C\u5168\u6EC5\u3057\u307E\u3059\u3068\u3001\u305D\u306E\u5834\u3067\u6557\u5317\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u304A\u76F8\u624B\u3082\u614C\u3066\u3066\u63A7\u3048\u3092\u304A\u51FA\u3057\u306B\u306A\u308A\u307E\u3057\u305F\u300D"
        }
      ]
    },
    // 手番11 (6表・自): レオンの弾丸 出撃 -> C5(2,4)
    {
      turn: 11,
      side: "A",
      kind: "DEPLOY",
      cardId: "dangan",
      targetX: 2,
      targetY: 4,
      actionHint: "\u81EA\u63A7\u3048\u300E\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38\u300F\u2192 \u53F3\u7AEF\u3078\u51FA\u6483",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u3053\u3061\u3089\u3082\u63A7\u3048\u306E\u300E\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38\u300F\u3092\u53F3\u7AEF\u3078\u51FA\u6483\u3055\u305B\u307E\u3057\u3087\u3046\u3002\u51FA\u6483\u306F1\u624B\u756A\u3092\u4F7F\u3044\u3001\u305D\u306E\u30BF\u30FC\u30F3\u306F\u884C\u52D5\u3067\u304D\u307E\u305B\u3093\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u306A\u304A\u300112\u30E9\u30A6\u30F3\u30C9\u76EE\u304B\u3089\u306F\u6700\u5F8C\u5217\u306B\u300E\u4FB5\u98DF\u300F\u30C0\u30E1\u30FC\u30B8\u304C\u59CB\u307E\u308A\u307E\u3059\u3002\u753B\u9762\u4E0A\u306E\u30B2\u30FC\u30B8\u3068\u4E88\u544A\u3082\u3001\u3068\u304D\u304A\u308A\u304A\u78BA\u304B\u3081\u304F\u3060\u3055\u3044\u300D",
          highlightErosion: true
        }
      ]
    },
    // 手番12 (6裏・敵): 佐々木の名札 移動 C1(2,0) -> C2(2,1)
    {
      turn: 12,
      side: "B",
      kind: "MOVE",
      cardId: "nafuda",
      targetX: 2,
      targetY: 1,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u540D\u672D\u3092\u524D\u3078\u51FA\u3059\u305E\u3002\u2026\u2026\u304A\u3044\u3001\u304A\u524D\u307E\u30601\u56DE\u3082\u30D1\u30B9\u3057\u3066\u306D\u3048\u306A\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u4F59\u8AC7\u3067\u3059\u304C\u3001\u3069\u3046\u3057\u3066\u3082\u52D5\u3051\u306A\u3044\u3068\u304D\u306F\u300E\u4EFB\u610F\u30D1\u30B9\u300F\u3082\u3054\u3056\u3044\u307E\u3059\u3002\u305F\u3060\u30571\u8A66\u5408\u306B2\u56DE\u307E\u3067\u3067\u3059\u306E\u3067\u3054\u6CE8\u610F\u304F\u3060\u3055\u3044\u300D"
        }
      ]
    },
    // 手番13 (7表・自): レオンの弾丸 2マス跳躍 C5(2,4) -> C3(2,2)
    {
      turn: 13,
      side: "A",
      kind: "MOVE",
      cardId: "dangan",
      targetX: 2,
      targetY: 2,
      actionHint: "\u30EC\u30AA\u30F3\u30922\u30DE\u30B9\u524D\u3078\u8DF3\u8E8D\u79FB\u52D5",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u30EC\u30AA\u30F3\u69D8\u306F\u524D\u5F8C\u5DE6\u53F3\u30782\u30DE\u30B9\u8DF3\u8E8D\u3067\u304D\u307E\u3059\u3002\u540D\u672D\u306E\u76EE\u306E\u524D\u307E\u3067\u4E00\u6C17\u306B\u8DF3\u3073\u307E\u3057\u3087\u3046\u300D"
        }
      ]
    },
    // 手番14 (7裏・敵): 生ハーム チャージ A2(0,1)
    {
      turn: 14,
      side: "B",
      kind: "ACTIVE",
      cardId: "ham",
      targetX: 0,
      targetY: 1,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u3078\u3063\u3001\u30BF\u30FC\u30DE\u30FC\u306F\u8DDD\u96E24\u3067\u5C04\u7A0B\u5185\u3060\u305C\uFF01 \u751F\u30CF\u30FC\u30E0\u3001\u3082\u3046\u4E00\u56DE\u30C1\u30E3\u30FC\u30B8\uFF01\u300D"
        }
      ]
    },
    // 手番15 (8表・自): レオンの弾丸 前1マス3ダメ -> 名札 C2(2,1)
    {
      turn: 15,
      side: "A",
      kind: "ACTIVE",
      cardId: "dangan",
      targetX: 2,
      targetY: 1,
      actionHint: "\u30EC\u30AA\u30F3\u306E\u6280\u3067\u540D\u672D\u3092\u4E00\u6483\u3067\u6483\u7834",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u30EC\u30AA\u30F3\u69D8\u306F\u524D1\u30DE\u30B9\u9650\u5B9A\u3067\u3059\u304C\u30013\u30C0\u30E1\u30FC\u30B8\u306E\u5927\u6280\u3092\u6301\u3061\u307E\u3059\u3002\u76EE\u306E\u524D\u306E\u540D\u672D\u3092\u4E00\u6483\u3067\u843D\u3068\u3057\u307E\u3057\u3087\u3046\u300D",
          reply: { speaker: "\u4E3B\u4EBA\u516C", text: "\u300C\u540D\u672D\u3092\u5F3E\u4E38\u3067\u6483\u3064\u3093\u3067\u3059\u306D\u300D" }
        }
      ]
    },
    // 手番16 (8裏・敵): 生ハーム 3〜4マス先3ダメ -> ターマー B5(1,4)
    {
      turn: 16,
      side: "B",
      kind: "ACTIVE",
      cardId: "ham",
      targetX: 1,
      targetY: 4,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u98DF\u3089\u3048\uFF01 \u5B9D\u77F3\u3092\u3061\u308A\u3070\u3081\u305F\u751F\u30CF\u30FC\u30E0\u306E3\u30C0\u30E1\u30FC\u30B8\u3060\uFF01\u300D"
        },
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u5C04\u7A0B\u304C\u5408\u3044\u307E\u3059\u3068\u3001\u3053\u306E\u3088\u3046\u306B\u624B\u75DB\u3044\u4E00\u6483\u3092\u53D7\u3051\u307E\u3059\u3002\u30BF\u30FC\u30DE\u30FC\u69D8\u306FHP5\u3067\u3059\u306E\u3067\u3001\u304E\u308A\u304E\u308A\u8010\u3048\u307E\u3057\u305F\u306D\u300D"
        }
      ]
    },
    // 手番17 (9表・自): ワニ 隣接2ダメ -> 生ハーム A2(0,1)
    {
      turn: 17,
      side: "A",
      kind: "ACTIVE",
      cardId: "wani",
      targetX: 0,
      targetY: 1,
      actionHint: "\u30EF\u30CB\u306E\u96A3\u63A52\u30C0\u30E1\u3067\u751F\u30CF\u30FC\u30E0\u3092\u653B\u6483",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u6B8B\u308B\u306F\u751F\u30CF\u30FC\u30E0\u69D8\u306E\u307F\u3067\u3054\u3056\u3044\u307E\u3059\u3002\u30EF\u30CB\u306E\u96A3\u63A52\u30C0\u30E1\u30FC\u30B8\u3067\u8FFD\u3044\u8A70\u3081\u307E\u3057\u3087\u3046\u300D"
        }
      ]
    },
    // 手番18 (9裏・敵): 生ハーム チャージ A2(0,1)
    {
      turn: 18,
      side: "B",
      kind: "ACTIVE",
      cardId: "ham",
      targetX: 0,
      targetY: 1,
      lines: [
        {
          speaker: "\u30BF\u30CA\u30AB",
          kind: "opponent",
          text: "\u300C\u304F\u305D\u3063\u3001\u3082\u3046\u4E00\u767A\u30C1\u30E3\u30FC\u30B8\u3059\u308C\u3070\u2026\u2026\uFF01\u300D"
        }
      ]
    },
    // 手番19 (10表・自): ワニ 隣接2ダメ -> 生ハーム A2(0,1) → 勝利
    {
      turn: 19,
      side: "A",
      kind: "ACTIVE",
      cardId: "wani",
      targetX: 0,
      targetY: 1,
      actionHint: "\u30EF\u30CB\u306E\u6700\u5F8C\u306E\u4E00\u6483\u3067\u751F\u30CF\u30FC\u30E0\u3092\u6483\u7834",
      lines: [
        {
          speaker: "\u5973\u5C06",
          kind: "okami",
          text: "\u300C\u9593\u306B\u5408\u3044\u307E\u305B\u3093\u3067\u3057\u305F\u306D\u3002\u6700\u5F8C\u306E\u4E00\u6483\u3092\u304A\u5165\u308C\u304F\u3060\u3055\u3044\u300D"
        }
      ],
      postLine: {
        speaker: "\u4E3B\u4EBA\u516C",
        kind: "protagonist",
        text: "\u300C\u52DD\u3061\u307E\u3057\u305F\u300D"
      }
    }
  ];
  function getTutorialDraftStep(state) {
    if (state.phase !== "draft") return null;
    const pickIndex = state.picks.A.length + state.picks.B.length;
    return EP1_TUTORIAL_DRAFT_STEPS[pickIndex] ?? null;
  }
  function getTutorialBattleStep(state) {
    if (state.phase !== "battle") return null;
    return EP1_TUTORIAL_BATTLE_STEPS[state.turnCount] ?? null;
  }
  function resolveTutorialBattleAction(state, step) {
    const all = getAllActions(state, step.side);
    if (step.kind === "DEPLOY") {
      return all.find(
        (a) => a.type === "DEPLOY" && a.cardId === step.cardId && a.x === step.targetX && a.y === step.targetY
      ) ?? null;
    }
    const actor = state.units.find(
      (u) => u.hp > 0 && u.side === step.side && u.cardId === step.cardId
    );
    if (!actor) return null;
    if (step.kind === "MOVE") {
      return all.find(
        (a) => a.type === "MOVE" && a.uid === actor.uid && a.x === step.targetX && a.y === step.targetY
      ) ?? null;
    }
    const targetUnit = unitAt(state, step.targetX, step.targetY);
    return all.find((a) => {
      if (a.type !== "ACTIVE" || a.uid !== actor.uid) return false;
      if (a.x !== step.targetX || a.y !== step.targetY) return false;
      if (step.cardId === "ham" && !actor.charged) {
        return !a.targetUid;
      }
      return targetUnit ? a.targetUid === targetUnit.uid : true;
    }) ?? null;
  }

  // src/storage/settings.ts
  var STORAGE_KEY = "turn_ta_settings_v1";
  var DEFAULT_ARCADE_BEST = {
    bestStreak: 0,
    bestStage: 0,
    bestDate: null,
    totalRuns: 0
  };
  var DEFAULT_SETTINGS = {
    muted: false,
    animSpeed: "normal",
    activeExpansions: ["exp01"],
    draftFirstPref: "random",
    onlineMatchFormat: "bo1",
    lottery: "competitive",
    killsToWin: 3,
    storyFirstClear: false,
    storyClearedEpisodes: [],
    battleSoftGuardSeen: false,
    arcadeBest: { ...DEFAULT_ARCADE_BEST }
  };
  function loadPersistedSettings() {
    try {
      if (typeof window === "undefined" || !window.localStorage) {
        return {
          ...DEFAULT_SETTINGS,
          activeExpansions: [...DEFAULT_SETTINGS.activeExpansions],
          storyClearedEpisodes: [],
          arcadeBest: { ...DEFAULT_ARCADE_BEST }
        };
      }
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          ...DEFAULT_SETTINGS,
          activeExpansions: [...DEFAULT_SETTINGS.activeExpansions],
          storyClearedEpisodes: [],
          arcadeBest: { ...DEFAULT_ARCADE_BEST }
        };
      }
      const parsed = JSON.parse(raw);
      const rawCleared = Array.isArray(parsed.storyClearedEpisodes) ? parsed.storyClearedEpisodes.filter(
        (n) => typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 12
      ) : [];
      const clearedSet = new Set(rawCleared);
      if (parsed.storyFirstClear) clearedSet.add(1);
      const storyClearedEpisodes = [...clearedSet].sort((a, b) => a - b);
      let activeExpansions;
      if (Array.isArray(parsed.activeExpansions) && parsed.activeExpansions.length > 0) {
        activeExpansions = normalizeExpansionIds(parsed.activeExpansions);
      } else if (parsed.expansionPreset === "exp01" || parsed.expansionPreset === "exp02" || parsed.expansionPreset === "mixed") {
        activeExpansions = expansionIdsForPreset(parsed.expansionPreset);
      } else {
        activeExpansions = ["exp01"];
      }
      const draftFirstPref = parsed.draftFirstPref === "host" || parsed.draftFirstPref === "guest" ? parsed.draftFirstPref : "random";
      const onlineMatchFormat = parsed.onlineMatchFormat === "bo3" ? "bo3" : "bo1";
      const rawArcade = parsed.arcadeBest;
      const bestStreak = rawArcade && typeof rawArcade.bestStreak === "number" && Number.isFinite(rawArcade.bestStreak) ? Math.max(0, Math.floor(rawArcade.bestStreak)) : 0;
      const bestStage = rawArcade && typeof rawArcade.bestStage === "number" && Number.isFinite(rawArcade.bestStage) ? Math.max(bestStreak > 0 ? bestStreak : 0, Math.floor(rawArcade.bestStage)) : bestStreak;
      const bestDate = rawArcade && typeof rawArcade.bestDate === "string" && rawArcade.bestDate.length <= 32 ? rawArcade.bestDate : null;
      const totalRuns = rawArcade && typeof rawArcade.totalRuns === "number" && Number.isFinite(rawArcade.totalRuns) ? Math.max(0, Math.floor(rawArcade.totalRuns)) : 0;
      return {
        muted: typeof parsed.muted === "boolean" ? parsed.muted : DEFAULT_SETTINGS.muted,
        animSpeed: parsed.animSpeed === "fast" ? "fast" : "normal",
        activeExpansions,
        draftFirstPref,
        onlineMatchFormat,
        lottery: parsed.lottery === "random" ? "random" : "competitive",
        killsToWin: parsed.killsToWin === 2 ? 2 : 3,
        storyFirstClear: storyClearedEpisodes.includes(1),
        storyClearedEpisodes,
        battleSoftGuardSeen: Boolean(parsed.battleSoftGuardSeen),
        arcadeBest: {
          bestStreak,
          bestStage,
          bestDate,
          totalRuns
        }
      };
    } catch {
      return {
        ...DEFAULT_SETTINGS,
        activeExpansions: [...DEFAULT_SETTINGS.activeExpansions],
        storyClearedEpisodes: [],
        arcadeBest: { ...DEFAULT_ARCADE_BEST }
      };
    }
  }
  function savePersistedSettings(settings) {
    try {
      if (typeof window === "undefined" || !window.localStorage) return;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
    }
  }

  // src/main.ts
  function createEmptyOnlineState() {
    return {
      active: false,
      role: null,
      localSide: "A",
      lobbyView: "guest-join",
      roomCode: "",
      joinInput: "",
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
      syncedConfig: null
    };
  }
  function isRushCard(cardId) {
    return cardId === "neko" || cardId === "empty_retort" || cardId === "misunderstood_okizeme";
  }
  function isLeverSwapCard(cardId) {
    return cardId === "lever_mash_time";
  }
  function isTrapCard(cardId) {
    return cardId === "ori" || cardId === "school_corridor";
  }
  function unitDisplayTitle(cardId, isCurry) {
    return isCurry ? "\u30AB\u30EC\u30FC" : getCard(cardId).name;
  }
  function unitArtPath(cardId, isCurry) {
    return isCurry ? CURRY_TRANSFORMED_ART : getCard(cardId).artPath;
  }
  var STORY_ENABLED = true;
  var rootEl = document.getElementById("app");
  var initialSettings = loadPersistedSettings();
  sfx.muted = initialSettings.muted;
  bgm.setMuted(initialSettings.muted);
  function getDesiredBgmTrack(screen) {
    if (screen === "game") return "battle";
    if (screen === "story-select" || screen === "story-adv") return "story";
    return null;
  }
  function pickTitleShowcaseCards() {
    const allCards = getCardsForExpansions([CURRENT_EXPANSION_ID]);
    const threats = allCards.filter((c) => c.threat);
    const nonThreats = allCards.filter((c) => !c.threat);
    const center = threats[Math.floor(Math.random() * threats.length)]?.id ?? "ham";
    const pool = [...nonThreats];
    const pickRandomNonThreat = () => {
      const idx = Math.floor(Math.random() * pool.length);
      const chosen = pool.splice(idx, 1)[0];
      return chosen?.id ?? "karaage";
    };
    const left = pickRandomNonThreat();
    const right = pickRandomNonThreat();
    return [left, center, right];
  }
  function flipTitleShowcaseSlot(slot) {
    const allCards = getCardsForExpansions([CURRENT_EXPANSION_ID]);
    const current = ui.titleShowcase[slot];
    if (slot === 1) {
      const candidates = allCards.filter((c) => c.threat && c.id !== current);
      if (candidates.length > 0) {
        ui.titleShowcase[1] = candidates[Math.floor(Math.random() * candidates.length)].id;
      }
    } else {
      const otherSideSlot = slot === 0 ? 2 : 0;
      const excluded = /* @__PURE__ */ new Set([current, ui.titleShowcase[otherSideSlot]]);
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
  function persistSettings() {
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
      arcadeBest: { ...ui.arcadeBest }
    });
  }
  function shouldShowStoryOnboarding() {
    return STORY_ENABLED && !ui.storyFirstClear;
  }
  function getActiveStoryEpisode() {
    if (ui.activeStoryEpisodeId === null) return null;
    return getStoryEpisode(ui.activeStoryEpisodeId) ?? null;
  }
  function markEpisodeCleared(epId) {
    if (!ui.storyClearedEpisodes.includes(epId)) {
      ui.storyClearedEpisodes = [...ui.storyClearedEpisodes, epId].sort((a, b) => a - b);
    }
    ui.storyFirstClear = ui.storyClearedEpisodes.includes(1);
    persistSettings();
  }
  var ui = {
    screen: "title",
    titleShowcase: pickTitleShowcaseCards(),
    titleFlippedSlot: null,
    dexTab: "cards",
    dexFilter: "all",
    dexExpansion: "exp01",
    settingsTab: "general",
    storyFirstClear: initialSettings.storyFirstClear,
    storyClearedEpisodes: [...initialSettings.storyClearedEpisodes],
    battleSoftGuardSeen: initialSettings.battleSoftGuardSeen,
    activeStoryEpisodeId: null,
    storyArcTab: "exp01",
    storyAdvPhase: "intro",
    storyAdvIndex: 0,
    tutorialLines: [],
    tutorialLineIndex: 0,
    tutorialActionHint: null,
    ep2ErosionWarningShown: false,
    ep2ErosionWarningVisible: false,
    game: createInitialState({
      mode: "cpu",
      expansionIds: initialSettings.activeExpansions,
      lottery: initialSettings.lottery,
      killsToWin: initialSettings.killsToWin
    }),
    draftFocusId: null,
    placeSlots: [null, null, null],
    placeSelectedCardId: null,
    selectedUnitUid: null,
    deployMode: false,
    inspectedUnitUid: null,
    inspectedCardId: null,
    inspectedReserveSide: null,
    actionSubMode: "move",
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
    arcadeShareBusy: false
  };
  var peerClient = null;
  var minWarnTimer = null;
  var copyToastTimer = null;
  function isOnlineMode() {
    return ui.online.active && ui.game.mode === "online";
  }
  function isArcadeMode() {
    return ui.arcadeRun !== null && ui.arcadeActiveMatchStage !== null && !isOnlineMode() && ui.activeStoryEpisodeId === null;
  }
  function commitArcadeBestIfNeeded(run) {
    if (ui.arcadeBestCommittedRunId === run.runId) return;
    ui.arcadeBestCommittedRunId = run.runId;
    ui.arcadeBest = updateArcadeBestRecord(ui.arcadeBest, run);
    persistSettings();
  }
  function openArcadeLobby(forceNew = false, seedOverride) {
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
    if (forceNew || !ui.arcadeRun || ui.arcadeRun.status === "ended") {
      ui.arcadeRun = createArcadeRun(ui.arcadeBest.bestStreak, seedOverride);
      ui.arcadeBestCommittedRunId = null;
    } else {
      ui.arcadeRun = {
        ...ui.arcadeRun,
        status: "prematch"
      };
    }
    ui.screen = "arcade-lobby";
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    render();
  }
  function startArcadeStageMatch() {
    if (!ui.arcadeRun || ui.arcadeRun.status === "ended") {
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
      status: "playing"
    };
    ui.arcadeActiveMatchStage = cfg;
    ui.arcadeMatchRecorded = false;
    ui.activeStoryEpisodeId = null;
    ui.tutorialLines = [];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = null;
    ui.ep2ErosionWarningShown = false;
    ui.ep2ErosionWarningVisible = false;
    ui.screen = "game";
    ui.game = createInitialState({
      mode: "cpu",
      expansionIds: cfg.expansionIds,
      lottery: cfg.lottery,
      killsToWin: cfg.killsToWin,
      seed: cfg.matchSeed
    });
    ui.draftFocusId = ui.game.initialPool[0] ?? null;
    ui.placeSlots = [null, null, null];
    ui.placeSelectedCardId = null;
    ui.selectedUnitUid = null;
    ui.deployMode = false;
    ui.inspectedUnitUid = null;
    ui.inspectedCardId = null;
    ui.inspectedReserveSide = null;
    ui.actionSubMode = "move";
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
  function finishArcadeToResult(retire = false) {
    if (!ui.arcadeRun) {
      navigateTo("title");
      return;
    }
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    if (retire && ui.arcadeRun.status !== "ended") {
      ui.arcadeRun = {
        ...ui.arcadeRun,
        status: "ended",
        endReason: "retire",
        isNewBest: ui.arcadeRun.streak > ui.arcadeRun.prevBestStreak
      };
    }
    commitArcadeBestIfNeeded(ui.arcadeRun);
    ui.arcadeActiveMatchStage = null;
    ui.arcadeShareStatus = null;
    ui.arcadeShareBusy = false;
    ui.screen = "arcade-result";
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    render();
  }
  async function triggerArcadeImageSave(preferDownload = false) {
    if (!ui.arcadeRun || ui.arcadeShareBusy) return;
    ui.arcadeShareBusy = true;
    ui.arcadeShareStatus = "\u756A\u4ED8\u753B\u50CF\u3092\u751F\u6210\u4E2D\u2026";
    render();
    try {
      const res = await shareOrDownloadArcadeRecord(
        ui.arcadeRun,
        ui.arcadeBest,
        preferDownload
      );
      if (res.cancelled) {
        ui.arcadeShareStatus = "\u5171\u6709\u3092\u30AD\u30E3\u30F3\u30BB\u30EB\u3057\u307E\u3057\u305F\uFF08\u518D\u5EA6\u4FDD\u5B58\u30FB\u5171\u6709\u3067\u304D\u307E\u3059\uFF09";
      } else if (res.method === "share") {
        ui.arcadeShareStatus = `\u5171\u6709\u30B7\u30FC\u30C8\u3092\u958B\u304D\u307E\u3057\u305F\uFF08${res.filename}\uFF09`;
      } else {
        ui.arcadeShareStatus = `PNG\u753B\u50CF\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08${res.filename}\uFF09`;
      }
      sfx.playWoodClack(620, 0.16);
    } catch {
      ui.arcadeShareStatus = "\u753B\u50CF\u751F\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";
    } finally {
      ui.arcadeShareBusy = false;
      render();
    }
  }
  function localSide() {
    return ui.online.active ? ui.online.localSide : "A";
  }
  function remoteSide() {
    return otherSide(localSide());
  }
  function visualSideClass(side) {
    return side === localSide() ? "side-A" : "side-B";
  }
  function opponentShortLabel() {
    if (ui.online.active) {
      return ui.online.role === "host" ? "\u30B2\u30B9\u30C8" : "\u30DB\u30B9\u30C8";
    }
    if (isArcadeMode() && ui.arcadeActiveMatchStage) {
      return `${ui.arcadeActiveMatchStage.stage}\u4EBA\u76EE\u30FB${ui.arcadeActiveMatchStage.persona.name}`;
    }
    const storyEp = getActiveStoryEpisode();
    return storyEp ? storyEp.opponentShort : "CPU";
  }
  function opponentFullLabel() {
    if (ui.online.active) {
      return ui.online.role === "host" ? "\u30D5\u30EC\u30F3\u30C9\uFF08\u30B2\u30B9\u30C8\uFF09" : "\u30D5\u30EC\u30F3\u30C9\uFF08\u30DB\u30B9\u30C8\uFF09";
    }
    if (isArcadeMode() && ui.arcadeActiveMatchStage) {
      return `${ui.arcadeActiveMatchStage.stage}\u4EBA\u76EE\uFF1A${ui.arcadeActiveMatchStage.persona.name}\uFF08${ui.arcadeActiveMatchStage.tier.rankName}\uFF09`;
    }
    const storyEp = getActiveStoryEpisode();
    return storyEp ? storyEp.opponentName : "CPU";
  }
  function getOnlineVersionInfo() {
    const ov = window.__TURN_TA_ONLINE_VERSION_OVERRIDE__;
    return {
      version: typeof ov?.version === "string" && ov.version.length > 0 ? ov.version : APP_VERSION,
      protocolVersion: typeof ov?.protocolVersion === "number" && Number.isFinite(ov.protocolVersion) ? ov.protocolVersion : ONLINE_PROTOCOL_VERSION
    };
  }
  function getImplementedExpansionEntries() {
    const list = [];
    const seen = /* @__PURE__ */ new Set();
    for (const slot of EXPANSION_SLOTS) {
      if (!slot.implemented) continue;
      seen.add(slot.id);
      list.push({
        id: slot.id,
        badge: slot.badge,
        shortName: slot.shortName,
        title: slot.title,
        cardCount: slot.cardCount
      });
    }
    let extraIdx = list.length + 1;
    for (const exp of getAllExpansions()) {
      if (seen.has(exp.id)) continue;
      seen.add(exp.id);
      list.push({
        id: exp.id,
        badge: `\u7B2C${extraIdx}\u5F3E`,
        shortName: exp.name,
        title: exp.name,
        cardCount: exp.cards.length
      });
      extraIdx++;
    }
    return list;
  }
  function draftFirstPrefLabel(pref) {
    if (pref === "host") return "\u30DB\u30B9\u30C8\u5148\u624B\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09";
    if (pref === "guest") return "\u30B2\u30B9\u30C8\u5148\u624B\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09";
    return "\u30E9\u30F3\u30C0\u30E0\uFF08\u81EA\u52D5\u62BD\u9078\uFF09";
  }
  function getCurrentOnlineConfig() {
    return normalizeOnlineMatchConfig({
      expansionIds: ui.activeExpansions,
      lottery: ui.lottery,
      killsToWin: ui.killsToWin,
      draftFirstPref: ui.draftFirstPref,
      matchFormat: ui.onlineMatchFormat
    });
  }
  function onHostOnlineConfigChanged() {
    if (ui.online.active && ui.online.role === "host" && ui.screen === "online-lobby") {
      ui.online.configRevision += 1;
      ui.online.guestAgreed = false;
      ui.online.syncedConfig = getCurrentOnlineConfig();
      if (ui.online.connected && !ui.online.versionMismatchError) {
        sendOnlineRoomConfig();
      }
    }
  }
  function toggleExpansionId(expId) {
    const entry = getImplementedExpansionEntries().find((s) => s.id === expId);
    if (!entry) return;
    const current = normalizeExpansionIds(ui.activeExpansions);
    if (current.includes(expId)) {
      if (current.length <= 1) {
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
  function cleanupOnlineSession(sendLeave = true) {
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
  function sendOnlineRoomConfig() {
    if (!peerClient || ui.online.role !== "host") return;
    const config = getCurrentOnlineConfig();
    const ver = getOnlineVersionInfo();
    ui.online.syncedConfig = config;
    peerClient.send({
      type: "ROOM_CONFIG",
      version: ver.version,
      protocolVersion: ver.protocolVersion,
      configRevision: ui.online.configRevision,
      config
    });
  }
  function sendOnlineStateSync(client) {
    if (!client || ui.online.role !== "host" || !ui.online.matchId) return;
    if (ui.game.phase === "end" && ui.game.winner && ui.online.series) {
      ui.online.series = recordSeriesGameResult(ui.online.series, ui.game.winner);
    }
    const ver = getOnlineVersionInfo();
    client.send({
      type: "STATE_SYNC",
      version: ver.version,
      protocolVersion: ver.protocolVersion,
      matchId: ui.online.matchId,
      seq: ui.online.actionSeq,
      state: ui.game,
      config: ui.online.syncedConfig ?? getCurrentOnlineConfig(),
      series: cloneOnlineSeries(ui.online.series)
    });
  }
  function abortGuestDueToVersionMismatch(reason, notifyHost = false) {
    const ver = getOnlineVersionInfo();
    if (notifyHost && peerClient && peerClient.isConnected()) {
      peerClient.send({
        type: "VERSION_MISMATCH",
        hostVersion: "unknown",
        hostProtocolVersion: 0,
        guestVersion: ver.version,
        guestProtocolVersion: ver.protocolVersion,
        message: reason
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
    if (ui.screen === "game") {
      ui.online.peerDisconnected = true;
      ui.online.disconnectMessage = reason;
    } else {
      ui.online.lobbyView = "error";
    }
    render();
  }
  function beginOnlineMatchFromInit(msg) {
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    ui.activeStoryEpisodeId = null;
    ui.arcadeActiveMatchStage = null;
    ui.arcadeMatchRecorded = false;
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
    ui.screen = "game";
    const derived = createInitialState({
      mode: "online",
      expansionIds: normConfig.expansionIds,
      lottery: normConfig.lottery,
      killsToWin: normConfig.killsToWin,
      seed: msg.seed,
      battleFirst: msg.battleFirst
    });
    const poolMatches = derived.initialPool.length === msg.initialPool.length && derived.initialPool.every((id, i) => id === msg.initialPool[i]);
    ui.game = poolMatches ? derived : createInitialState({
      mode: "online",
      expansionIds: normConfig.expansionIds,
      lottery: normConfig.lottery,
      killsToWin: normConfig.killsToWin,
      seed: msg.seed,
      battleFirst: msg.battleFirst,
      fixedPool: msg.initialPool
    });
    ui.draftFocusId = ui.game.initialPool[0] ?? null;
    ui.placeSlots = [null, null, null];
    ui.placeSelectedCardId = null;
    ui.selectedUnitUid = null;
    ui.deployMode = false;
    ui.inspectedUnitUid = null;
    ui.inspectedCardId = null;
    ui.inspectedReserveSide = null;
    ui.actionSubMode = "move";
    ui.nekoRushDest = null;
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    ui.resultOverlayReady = false;
    ui.resultOverlayDismissed = false;
    sfx.playWoodClack(460, 0.2);
    render();
  }
  function hostStartOnlineMatch(opts) {
    if (!peerClient || !ui.online.active || ui.online.role !== "host" || !ui.online.connected || ui.online.versionMismatchError) {
      return;
    }
    if (!opts?.isRematch && !ui.online.guestAgreed) {
      return;
    }
    const config = opts?.isRematch ? normalizeOnlineMatchConfig(ui.online.syncedConfig ?? getCurrentOnlineConfig()) : getCurrentOnlineConfig();
    const seed = makeSeed();
    const game1DraftFirst = resolveGame1DraftFirst(config.draftFirstPref, seed);
    const series = createOnlineSeries({
      seriesId: generateMatchId(),
      matchFormat: config.matchFormat,
      game1DraftFirst
    });
    const battleFirst = getBattleFirstForGame(series.game1DraftFirst, series.gameNumber);
    const initial = createInitialState({
      mode: "online",
      expansionIds: config.expansionIds,
      lottery: config.lottery,
      killsToWin: config.killsToWin,
      seed,
      battleFirst
    });
    const ver = getOnlineVersionInfo();
    const initMsg = {
      type: "MATCH_INIT",
      version: ver.version,
      protocolVersion: ver.protocolVersion,
      matchId: generateMatchId(),
      config,
      series,
      seed,
      battleFirst: initial.battleFirst,
      initialPool: [...initial.initialPool]
    };
    peerClient.send(initMsg);
    beginOnlineMatchFromInit(initMsg);
  }
  function hostStartNextSeriesGame() {
    if (!peerClient || !ui.online.active || ui.online.role !== "host" || !ui.online.connected || ui.online.versionMismatchError || ui.game.phase !== "end" || !ui.online.series) {
      return;
    }
    const recorded = ui.game.winner ? recordSeriesGameResult(ui.online.series, ui.game.winner) : ui.online.series;
    ui.online.series = recorded;
    if (recorded.seriesWinner !== null) {
      return;
    }
    const nextSeries = advanceSeriesToNextGame(recorded);
    const config = normalizeOnlineMatchConfig(ui.online.syncedConfig ?? getCurrentOnlineConfig());
    const seed = makeSeed();
    const battleFirst = getBattleFirstForGame(nextSeries.game1DraftFirst, nextSeries.gameNumber);
    const initial = createInitialState({
      mode: "online",
      expansionIds: config.expansionIds,
      lottery: config.lottery,
      killsToWin: config.killsToWin,
      seed,
      battleFirst
    });
    const ver = getOnlineVersionInfo();
    const initMsg = {
      type: "MATCH_INIT",
      version: ver.version,
      protocolVersion: ver.protocolVersion,
      matchId: generateMatchId(),
      config,
      series: nextSeries,
      seed,
      battleFirst: initial.battleFirst,
      initialPool: [...initial.initialPool]
    };
    peerClient.send(initMsg);
    beginOnlineMatchFromInit(initMsg);
  }
  function handleOnlineMessage(msg) {
    if (!ui.online.active) return;
    if (msg.type === "LEAVE") {
      ui.online.connected = false;
      ui.online.guestAgreed = false;
      ui.online.peerDisconnected = true;
      ui.online.opponentLeft = true;
      ui.online.disconnectMessage = "\u76F8\u624B\u304C\u30EB\u30FC\u30E0\u304B\u3089\u9000\u51FA\u3057\u307E\u3057\u305F\uFF08\u5BFE\u6226\u7D42\u4E86\uFF09\u3002";
      if (ui.screen === "online-lobby") {
        if (ui.online.role === "host") {
          ui.online.lobbyView = "host-waiting";
        } else {
          ui.online.lobbyView = "error";
          ui.online.errorMessage = "\u30DB\u30B9\u30C8\u304C\u30EB\u30FC\u30E0\u3092\u9589\u3058\u307E\u3057\u305F\u3002";
        }
      }
      render();
      return;
    }
    if (msg.type === "VERSION_MISMATCH") {
      const errMsg = msg.message || "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u5BFE\u6226\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002\u53CC\u65B9\u3068\u3082\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u6700\u65B0\u7248\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      if (ui.online.role === "guest") {
        abortGuestDueToVersionMismatch(errMsg, false);
      } else {
        ui.online.connected = false;
        ui.online.guestAgreed = false;
        ui.online.versionMismatchError = errMsg;
        render();
      }
      return;
    }
    if (msg.type === "HELLO") {
      if (ui.online.role === "host") {
        const ver = getOnlineVersionInfo();
        const compat = validateOnlineCompatibility({
          localVersion: ver.version,
          localProtocolVersion: ver.protocolVersion,
          remoteVersion: msg.version,
          remoteProtocolVersion: msg.protocolVersion,
          localRole: "host"
        });
        if (!compat.ok) {
          const errMsg = compat.reason || "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u5BFE\u6226\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002";
          const activeClient = peerClient;
          activeClient?.send({
            type: "VERSION_MISMATCH",
            hostVersion: ver.version,
            hostProtocolVersion: ver.protocolVersion,
            guestVersion: msg.version ?? "",
            guestProtocolVersion: msg.protocolVersion ?? null,
            message: errMsg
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
        if (ui.screen === "game" && ui.game.mode === "online" && ui.online.matchId && (msg.reconnectMatchId === ui.online.matchId || ui.game.phase !== "end" || ui.online.series !== null && ui.online.series.seriesWinner === null)) {
          sendOnlineStateSync(peerClient);
        } else {
          ui.online.guestAgreed = false;
          sendOnlineRoomConfig();
        }
        render();
      }
      return;
    }
    if (msg.type === "ROOM_CONFIG") {
      if (ui.online.role === "guest") {
        const ver = getOnlineVersionInfo();
        const compat = validateOnlineCompatibility({
          localVersion: ver.version,
          localProtocolVersion: ver.protocolVersion,
          remoteVersion: msg.version,
          remoteProtocolVersion: msg.protocolVersion,
          remoteExpansionIds: msg.config?.expansionIds,
          localRole: "guest"
        });
        if (!compat.ok) {
          abortGuestDueToVersionMismatch(
            compat.reason || "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u5BFE\u6226\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002",
            true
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
        if (ui.screen === "online-lobby") {
          ui.online.lobbyView = "guest-waiting";
        }
        render();
      }
      return;
    }
    if (msg.type === "GUEST_READY") {
      if (ui.online.role === "host" && ui.screen === "online-lobby" && ui.online.connected) {
        if (msg.configRevision === ui.online.configRevision) {
          ui.online.guestAgreed = Boolean(msg.ready);
          if (ui.online.guestAgreed) sfx.playWoodClack(640, 0.14);
          render();
        }
      }
      return;
    }
    if (msg.type === "MATCH_INIT") {
      if (ui.online.role === "guest") {
        const ver = getOnlineVersionInfo();
        const compat = validateOnlineCompatibility({
          localVersion: ver.version,
          localProtocolVersion: ver.protocolVersion,
          remoteVersion: msg.version,
          remoteProtocolVersion: msg.protocolVersion,
          remoteExpansionIds: msg.config?.expansionIds,
          localRole: "guest"
        });
        if (!compat.ok) {
          abortGuestDueToVersionMismatch(
            compat.reason || "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u5BFE\u6226\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002",
            true
          );
          return;
        }
        beginOnlineMatchFromInit(msg);
      }
      return;
    }
    if (msg.type === "STATE_SYNC") {
      if (ui.online.role === "guest") {
        const ver = getOnlineVersionInfo();
        const compat = validateOnlineCompatibility({
          localVersion: ver.version,
          localProtocolVersion: ver.protocolVersion,
          remoteVersion: msg.version,
          remoteProtocolVersion: msg.protocolVersion,
          remoteExpansionIds: msg.config?.expansionIds,
          localRole: "guest"
        });
        if (!compat.ok) {
          abortGuestDueToVersionMismatch(
            compat.reason || "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u9014\u4E2D\u5FA9\u5E30\u3067\u304D\u307E\u305B\u3093\u3002",
            true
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
        ui.screen = "game";
        ui.game = {
          ...msg.state,
          lastEvents: []
        };
        if (ui.game.phase === "end" && ui.game.winner && ui.online.series) {
          ui.online.series = recordSeriesGameResult(ui.online.series, ui.game.winner);
        }
        const me = localSide();
        ui.draftFocusId = ui.game.pool[0] ?? ui.game.initialPool[0] ?? null;
        ui.placeSlots = [null, null, null];
        ui.placeSelectedCardId = ui.game.phase === "place" ? ui.game.picks[me][0] ?? null : null;
        const firstOwn = aliveUnits(ui.game, me)[0];
        ui.inspectedUnitUid = firstOwn?.uid ?? null;
        ui.inspectedCardId = firstOwn?.cardId ?? (ui.game.phase === "place" ? ui.placeSelectedCardId : ui.draftFocusId);
        ui.inspectedReserveSide = null;
        ui.selectedUnitUid = null;
        ui.deployMode = false;
        ui.nekoRushDest = null;
        ui.destroyedGhosts = [];
        ui.resultOverlayReady = ui.game.phase === "end" && !!ui.game.winner;
        ui.resultOverlayDismissed = false;
        render();
      }
      return;
    }
    if (msg.type === "ACTION") {
      if (ui.screen !== "game" || ui.game.mode !== "online") return;
      if (ui.online.matchId && msg.matchId !== ui.online.matchId) return;
      if (msg.seq <= ui.online.actionSeq) return;
      ui.online.actionSeq = msg.seq;
      dispatch(msg.action, { fromRemote: true });
      return;
    }
    if (msg.type === "NEXT_GAME_READY") {
      if (ui.online.role === "host" && ui.game.phase === "end") {
        ui.online.nextGameReadyByPeer = true;
        render();
      }
      return;
    }
    if (msg.type === "REMATCH_REQUEST") {
      if (ui.online.role === "host" && ui.game.phase === "end") {
        ui.online.rematchRequestedByPeer = true;
        render();
      }
      return;
    }
  }
  async function openOnlineHostLobby() {
    cleanupOnlineSession(false);
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    const code = generateRoomCode(6);
    ui.screen = "online-lobby";
    ui.modal = null;
    ui.online = {
      ...createEmptyOnlineState(),
      active: true,
      role: "host",
      localSide: "A",
      lobbyView: "host-creating",
      roomCode: code,
      syncedConfig: getCurrentOnlineConfig()
    };
    render();
    const client = new PeerRoomClient("host", code, {
      onRoomReady: (readyCode) => {
        if (peerClient !== client) return;
        ui.online.roomCode = readyCode;
        ui.online.lobbyView = "host-waiting";
        render();
      },
      onPeerConnected: () => {
        if (peerClient !== client) return;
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
        if (ui.screen === "online-lobby" && ui.online.lobbyView === "host-creating") {
          ui.online.lobbyView = "error";
          ui.online.errorMessage = message;
        } else if (ui.screen === "game") {
          ui.online.peerDisconnected = true;
          ui.online.disconnectMessage = message;
        } else {
          ui.online.errorMessage = message;
        }
        render();
      }
    });
    peerClient = client;
    try {
      await client.startHost();
    } catch (err) {
      if (peerClient !== client) return;
      client.destroy();
      peerClient = null;
      ui.online.lobbyView = "error";
      ui.online.errorMessage = err instanceof Error ? err.message : "\u30EB\u30FC\u30E0\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002";
      render();
    }
  }
  function openOnlineGuestLobby() {
    cleanupOnlineSession(false);
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    ui.screen = "online-lobby";
    ui.modal = null;
    ui.online = {
      ...createEmptyOnlineState(),
      active: true,
      role: "guest",
      localSide: "B",
      lobbyView: "guest-join",
      joinInput: ""
    };
    render();
  }
  async function connectGuestToRoom(rawCode, reconnectMatchId) {
    const code = normalizeRoomCode(rawCode);
    ui.online.joinInput = code;
    if (code.length < 4) {
      ui.online.errorMessage = "6\u6587\u5B57\u306E\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002";
      render();
      return;
    }
    if (peerClient) {
      peerClient.destroy();
      peerClient = null;
    }
    const isReconnect = Boolean(reconnectMatchId && ui.screen === "game");
    ui.online.active = true;
    ui.online.role = "guest";
    ui.online.localSide = "B";
    ui.online.roomCode = code;
    ui.online.errorMessage = null;
    ui.online.versionMismatchError = null;
    if (!isReconnect) {
      ui.online.lobbyView = "guest-connecting";
      ui.online.syncedConfig = null;
      ui.online.guestAgreed = false;
      ui.online.configChangedNotice = false;
    } else {
      ui.online.disconnectMessage = "\u30DB\u30B9\u30C8\u3078\u518D\u63A5\u7D9A\u3057\u3066\u3044\u307E\u3059\u2026";
    }
    render();
    const client = new PeerRoomClient("guest", code, {
      onPeerConnected: () => {
        if (peerClient !== client) return;
        const ver = getOnlineVersionInfo();
        ui.online.connected = true;
        ui.online.peerDisconnected = false;
        ui.online.opponentLeft = false;
        ui.online.disconnectMessage = null;
        sfx.playWoodClack(620, 0.16);
        client.send({
          type: "HELLO",
          version: ver.version,
          protocolVersion: ver.protocolVersion,
          reconnectMatchId: reconnectMatchId ?? ui.online.matchId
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
        if (ui.screen === "online-lobby") {
          ui.online.lobbyView = "error";
          ui.online.errorMessage = ui.online.disconnectMessage || reason;
        }
        render();
      },
      onError: (message) => {
        if (peerClient !== client) return;
        if (ui.online.versionMismatchError) return;
        if (ui.screen === "game") {
          ui.online.peerDisconnected = true;
          ui.online.disconnectMessage = message;
        } else {
          ui.online.lobbyView = "error";
          ui.online.errorMessage = message;
        }
        render();
      }
    });
    peerClient = client;
    try {
      await client.startGuest();
    } catch (err) {
      if (peerClient !== client) return;
      client.destroy();
      peerClient = null;
      const msg = err instanceof Error ? err.message : "\u30EB\u30FC\u30E0\u3078\u306E\u53C2\u52A0\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002";
      if (isReconnect && ui.screen === "game") {
        ui.online.peerDisconnected = true;
        ui.online.disconnectMessage = msg;
      } else {
        ui.online.lobbyView = "error";
        ui.online.errorMessage = msg;
      }
      render();
    }
  }
  window.addEventListener("beforeunload", () => {
    if (peerClient) {
      peerClient.leaveAndDestroy();
      peerClient = null;
    }
  });
  var activeAnimations = [];
  var activeTimers = [];
  var resultOverlayTimer = null;
  var cutinSequenceId = 0;
  function speedMult() {
    return ui.animSpeed === "fast" ? 0.45 : 1;
  }
  function ms(base) {
    return Math.max(70, Math.round(base * speedMult()));
  }
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function clearCpuTimer() {
    if (ui.cpuTimer !== null) {
      window.clearTimeout(ui.cpuTimer);
      ui.cpuTimer = null;
    }
    ui.cpuAnimPending = false;
  }
  function clearResultOverlayTimer() {
    if (resultOverlayTimer !== null) {
      window.clearTimeout(resultOverlayTimer);
      resultOverlayTimer = null;
    }
  }
  function clearTransientAnimations() {
    cutinSequenceId++;
    for (const a of activeAnimations) {
      try {
        a.finish();
      } catch {
        try {
          a.cancel();
        } catch {
        }
      }
    }
    activeAnimations = [];
    for (const t of activeTimers) {
      window.clearTimeout(t);
    }
    activeTimers = [];
    const popLayer = document.getElementById("board-pop-layer");
    if (popLayer) popLayer.innerHTML = "";
    const comboHost = document.getElementById("combo-counter-host");
    if (comboHost) comboHost.innerHTML = "";
    const cutinHost = document.getElementById("cutin-host");
    if (cutinHost) cutinHost.classList.remove("cutin-top");
  }
  function scheduleAnimTimer(fn, delayMs) {
    const id = window.setTimeout(() => {
      activeTimers = activeTimers.filter((t) => t !== id);
      fn();
    }, delayMs);
    activeTimers.push(id);
    return id;
  }
  function skipCurrentPlayback() {
    clearTransientAnimations();
    ui.destroyedGhosts = [];
    if (ui.game.phase === "end" && ui.game.winner && !ui.resultOverlayReady) {
      clearResultOverlayTimer();
      ui.resultOverlayReady = true;
      playMatchEndSound(ui.game.winner);
      render();
      return;
    }
    if (ui.cpuTimer !== null) {
      window.clearTimeout(ui.cpuTimer);
      ui.cpuTimer = null;
      ui.cpuAnimPending = false;
      runPendingCpuStepNow();
      return;
    }
    const cutinHost = document.getElementById("cutin-host");
    if (cutinHost) {
      cutinHost.innerHTML = "";
      cutinHost.classList.remove("cutin-top");
    }
    const fxLayer = document.getElementById("board-fx-layer");
    if (fxLayer) fxLayer.innerHTML = "";
    const popLayer = document.getElementById("board-pop-layer");
    if (popLayer) popLayer.innerHTML = "";
  }
  function navigateTo(screen, opts) {
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    if (screen !== "online-lobby" && screen !== "game") {
      cleanupOnlineSession(true);
    }
    ui.screen = screen;
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    if (screen === "title" || screen === "match-select" || screen === "story-select") {
      ui.activeStoryEpisodeId = null;
      ui.tutorialLines = [];
      ui.tutorialLineIndex = 0;
      ui.tutorialActionHint = null;
      ui.ep2ErosionWarningShown = false;
      ui.ep2ErosionWarningVisible = false;
    }
    if (screen === "title" && opts?.reshuffleTitle !== false) {
      ui.titleShowcase = pickTitleShowcaseCards();
      ui.titleFlippedSlot = null;
    }
    render();
  }
  function startStoryEpisode(epId, phase = "intro", startIndex = 0) {
    const ep = getStoryEpisode(epId);
    if (!ep) return;
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    const lines = phase === "intro" ? ep.intro : ep.epilogue;
    ui.activeStoryEpisodeId = ep.id;
    ui.storyArcTab = ep.arc;
    ui.storyAdvPhase = phase;
    ui.storyAdvIndex = Math.max(0, Math.min(startIndex, lines.length - 1));
    ui.screen = "story-adv";
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    render();
  }
  function isEp1TutorialActive() {
    return ui.screen === "game" && getActiveStoryEpisode()?.isFixedTutorial === true;
  }
  function isTutorialReadingDialogue() {
    return isEp1TutorialActive() && ui.tutorialLines.length > 0 && ui.tutorialLineIndex < ui.tutorialLines.length - 1;
  }
  function getCurrentTutorialLine() {
    if (!isEp1TutorialActive() || ui.tutorialLines.length === 0) return null;
    return ui.tutorialLines[Math.min(ui.tutorialLineIndex, ui.tutorialLines.length - 1)] ?? null;
  }
  function setTutorialQueue(lines, actionHint) {
    ui.tutorialLines = [...lines];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = actionHint;
    const firstLine = ui.tutorialLines[0];
    if (firstLine?.focusCardId && ui.game.phase === "draft") {
      ui.draftFocusId = firstLine.focusCardId;
    }
  }
  function advanceTutorialDialogue() {
    if (!isTutorialReadingDialogue()) return false;
    ui.tutorialLineIndex++;
    const line = getCurrentTutorialLine();
    if (line?.focusCardId && ui.game.phase === "draft") {
      ui.draftFocusId = line.focusCardId;
    }
    if (!isTutorialReadingDialogue() && ui.game.phase === "place" && ui.game.placeTurn === "A") {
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
  function skipEp1Tutorial() {
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    ui.tutorialLines = [];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = null;
    markEpisodeCleared(1);
    sfx.playWoodClack(460, 0.16);
    startStoryEpisode(1, "epilogue", 0);
  }
  function getTutorialPlacementSubstep() {
    if (!isEp1TutorialActive() || ui.game.phase !== "place" || ui.game.placeTurn !== "A" || isTutorialReadingDialogue()) {
      return null;
    }
    if (ui.placeSlots[0] !== "wani") {
      return {
        stage: "place-wani",
        cardId: "wani",
        slot: 0,
        hint: "\u5DE6\u7AEF(A5)\u306B\u300E\u30EF\u30CB\uFF08\u672C\u7269\uFF09\u300F\u3092\u914D\u7F6E"
      };
    }
    if (ui.placeSlots[1] !== "celebu") {
      return {
        stage: "place-celebu",
        cardId: "celebu",
        slot: 1,
        hint: "\u4E2D\u592E(B5)\u306B\u300E\u30BF\u30FC\u30DE\u30FC\u300F\u3092\u914D\u7F6E"
      };
    }
    return {
      stage: "commit",
      cardId: null,
      slot: null,
      hint: "\u300C\u914D\u7F6E\u5B8C\u4E86\u300D\u3092\u62BC\u3057\u3066\u30D0\u30C8\u30EB\u958B\u59CB"
    };
  }
  function getTutorialPlayerBattleGuide(st) {
    if (!isEp1TutorialActive() || st.phase !== "battle" || st.turnSide !== "A" || isTutorialReadingDialogue()) {
      return null;
    }
    const step = getTutorialBattleStep(st);
    if (!step || step.side !== "A") return null;
    const action = resolveTutorialBattleAction(st, step);
    if (!action) return null;
    const actorUid = action.type === "MOVE" || action.type === "ACTIVE" ? action.uid : null;
    return { step, action, actorUid };
  }
  function startStoryBattle(epId) {
    const ep = getStoryEpisode(epId);
    if (!ep) return;
    clearCpuTimer();
    clearResultOverlayTimer();
    clearTransientAnimations();
    ui.arcadeActiveMatchStage = null;
    ui.arcadeMatchRecorded = false;
    ui.activeStoryEpisodeId = ep.id;
    ui.storyArcTab = ep.arc;
    ui.screen = "game";
    ui.tutorialLines = [];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = null;
    ui.ep2ErosionWarningShown = false;
    ui.ep2ErosionWarningVisible = false;
    if (ep.isFixedTutorial) {
      ui.game = createInitialState({
        mode: "cpu",
        expansionIds: [ep.arc],
        lottery: "competitive",
        killsToWin: 3,
        fixedPool: [...EP1_TUTORIAL_POOL],
        battleFirst: "A"
      });
      ui.draftFocusId = EP1_TUTORIAL_POOL[0] ?? null;
    } else {
      ui.game = createInitialState({
        mode: "cpu",
        expansionIds: [ep.arc],
        lottery: "competitive",
        killsToWin: 3,
        fixedPool: [...ep.playerDraftPool],
        fixedCpuPicks: [...ep.cpuPicks],
        battleFirst: ep.battleFirst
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
    ui.actionSubMode = "move";
    ui.nekoRushDest = null;
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    ui.resultOverlayReady = false;
    ui.resultOverlayDismissed = false;
    render();
    scheduleCpuIfNeeded(0);
  }
  function advanceStoryAdv() {
    const ep = getActiveStoryEpisode();
    if (!ep || ui.screen !== "story-adv") return;
    const lines = ui.storyAdvPhase === "intro" ? ep.intro : ep.epilogue;
    if (ui.storyAdvIndex + 1 < lines.length) {
      ui.storyAdvIndex++;
      sfx.playWoodClack(540, 0.1);
      render();
      return;
    }
    sfx.playWoodClack(460, 0.16);
    if (ui.storyAdvPhase === "intro") {
      startStoryBattle(ep.id);
    } else {
      markEpisodeCleared(ep.id);
      navigateTo("story-select");
    }
  }
  function stepBackStoryAdv() {
    if (ui.screen !== "story-adv" || ui.storyAdvIndex <= 0) return;
    ui.storyAdvIndex--;
    sfx.playWoodClack(440, 0.08);
    render();
  }
  function skipStoryAdv() {
    const ep = getActiveStoryEpisode();
    if (!ep || ui.screen !== "story-adv") return;
    sfx.playWoodClack(460, 0.16);
    if (ui.storyAdvPhase === "intro") {
      startStoryBattle(ep.id);
    } else {
      markEpisodeCleared(ep.id);
      navigateTo("story-select");
    }
  }
  function startNewGame(opts) {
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
    ui.tutorialLines = [];
    ui.tutorialLineIndex = 0;
    ui.tutorialActionHint = null;
    ui.ep2ErosionWarningShown = false;
    ui.ep2ErosionWarningVisible = false;
    ui.screen = "game";
    ui.game = createInitialState({
      mode: "cpu",
      expansionIds: ui.activeExpansions,
      lottery: ui.lottery,
      killsToWin: ui.killsToWin,
      seed: opts?.seed
    });
    ui.draftFocusId = ui.game.initialPool[0] ?? null;
    ui.placeSlots = [null, null, null];
    ui.placeSelectedCardId = null;
    ui.selectedUnitUid = null;
    ui.deployMode = false;
    ui.inspectedUnitUid = null;
    ui.inspectedCardId = null;
    ui.inspectedReserveSide = null;
    ui.actionSubMode = "move";
    ui.nekoRushDest = null;
    ui.modal = null;
    ui.animEvents = [];
    ui.destroyedGhosts = [];
    ui.resultOverlayReady = false;
    ui.resultOverlayDismissed = false;
    render();
    scheduleCpuIfNeeded(0);
  }
  function syncEp2ErosionWarning(st) {
    if (ui.activeStoryEpisodeId !== 2 || st.phase !== "battle" || st.winner) {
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
  function estimateActionAnimDuration(events) {
    let dur = 260;
    const hasActive = events.some((e) => e.type === "active_use");
    const hasMove = events.some((e) => e.type === "move");
    const hasDeploy = events.some((e) => e.type === "deploy");
    const hasPush = events.some((e) => e.type === "push");
    const hasSwap = events.some((e) => e.type === "swap");
    const hasDamage = events.some((e) => e.type === "damage");
    const hasHeal = events.some((e) => e.type === "heal");
    const hasExpand = events.some((e) => e.type === "erosion_expand");
    const hasPassive = events.some((e) => e.type === "passive_trigger");
    const hasTrapTrig = events.some((e) => e.type === "trap_trigger");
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
  function dispatch(action, opts) {
    const prevState = ui.game;
    const prevPhase = prevState.phase;
    const prevUnits = prevState.units.map((u) => ({ ...u }));
    let next;
    if (isOnlineMode()) {
      const expectedActor = opts?.fromRemote ? remoteSide() : localSide();
      next = reduceGameForSide(prevState, action, expectedActor);
      if (next === prevState) return;
      if (!opts?.fromRemote) {
        ui.online.actionSeq++;
        peerClient?.send({
          type: "ACTION",
          matchId: ui.online.matchId ?? "",
          seq: ui.online.actionSeq,
          action
        });
      }
    } else {
      next = reduceGame(prevState, action);
      if (next === prevState) return;
    }
    clearTransientAnimations();
    clearResultOverlayTimer();
    const ghosts = [];
    for (const ev of next.lastEvents) {
      if (ev.type === "damage" && ev.destroyed) {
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
              damage: ev.amount
            });
          }
        }
      }
    }
    ui.game = next;
    ui.animEvents = next.lastEvents;
    ui.destroyedGhosts = ghosts;
    ui.deployMode = false;
    playEventSounds(next.lastEvents);
    const me = localSide();
    if (prevPhase === "draft" && next.phase === "place") {
      ui.placeSlots = [null, null, null];
      ui.placeSelectedCardId = next.picks[me][0] ?? null;
      ui.inspectedCardId = next.picks[me][0] ?? null;
      ui.inspectedReserveSide = null;
    }
    if (prevPhase === "place" && next.phase === "battle") {
      ui.placeSelectedCardId = null;
      const firstOwn = aliveUnits(next, me)[0];
      ui.inspectedUnitUid = firstOwn?.uid ?? null;
      ui.inspectedCardId = firstOwn?.cardId ?? null;
      ui.inspectedReserveSide = null;
    }
    if (isEp1TutorialActive()) {
      if (next.phase === "draft") {
        if (next.pickTurn === "A") {
          const prevPickIdx = prevState.picks.A.length + prevState.picks.B.length;
          const enemyStep = EP1_TUTORIAL_DRAFT_STEPS[prevPickIdx];
          const playerStep = getTutorialDraftStep(next);
          setTutorialQueue(
            [...enemyStep?.lines ?? [], ...playerStep?.lines ?? []],
            playerStep?.actionHint ?? null
          );
        } else {
          ui.tutorialLines = [];
          ui.tutorialLineIndex = 0;
          ui.tutorialActionHint = null;
        }
      } else if (next.phase === "place") {
        if (next.placeTurn === "A") {
          ui.placeSlots = [null, null, null];
          ui.placeSelectedCardId = "wani";
          ui.inspectedCardId = "wani";
          ui.inspectedReserveSide = null;
          setTutorialQueue(
            [...EP1_TUTORIAL_PLACE_LINES],
            "\u5DE6\u7AEF(A5)\u306B\u30EF\u30CB\u3001\u4E2D\u592E(B5)\u306B\u30BF\u30FC\u30DE\u30FC\u3092\u914D\u7F6E"
          );
        } else {
          ui.tutorialLines = [];
          ui.tutorialLineIndex = 0;
          ui.tutorialActionHint = null;
        }
      } else if (next.phase === "battle") {
        if (prevPhase === "place" && next.turnSide === "A") {
          const step1 = getTutorialBattleStep(next);
          setTutorialQueue([...step1?.lines ?? []], step1?.actionHint ?? null);
        } else if (next.turnSide === "A") {
          const enemyStep = EP1_TUTORIAL_BATTLE_STEPS[prevState.turnCount];
          const playerStep = getTutorialBattleStep(next);
          setTutorialQueue(
            [...enemyStep?.lines ?? [], ...playerStep?.lines ?? []],
            playerStep?.actionHint ?? null
          );
        } else {
          ui.tutorialLines = [];
          ui.tutorialLineIndex = 0;
          ui.tutorialActionHint = null;
        }
      } else if (next.phase === "end") {
        const lastStep = EP1_TUTORIAL_BATTLE_STEPS[prevState.turnCount];
        if (lastStep?.postLine) {
          setTutorialQueue([lastStep.postLine], null);
        }
      }
    }
    syncEp2ErosionWarning(next);
    const animDuration = estimateActionAnimDuration(next.lastEvents);
    if (next.phase === "end" && next.winner) {
      if (isOnlineMode() && ui.online.series) {
        ui.online.series = recordSeriesGameResult(ui.online.series, next.winner);
      }
      if (next.winner === "A" && ui.activeStoryEpisodeId !== null) {
        markEpisodeCleared(ui.activeStoryEpisodeId);
      }
      if (isArcadeMode() && ui.arcadeRun && !ui.arcadeMatchRecorded) {
        ui.arcadeMatchRecorded = true;
        const updatedRun = recordArcadeMatchResult(ui.arcadeRun, next);
        ui.arcadeRun = updatedRun;
        if (updatedRun.status === "ended") {
          commitArcadeBestIfNeeded(updatedRun);
        } else if (updatedRun.streak > ui.arcadeBest.bestStreak) {
          ui.arcadeBest = {
            ...ui.arcadeBest,
            bestStreak: updatedRun.streak,
            bestStage: Math.max(ui.arcadeBest.bestStage, updatedRun.currentStage - 1),
            bestDate: updatedRun.dateStr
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
    if (ghosts.length > 0 && next.phase === "battle") {
      scheduleAnimTimer(() => {
        ui.destroyedGhosts = [];
        rootEl.querySelectorAll(".piece-wrap.is-defeated-ghost").forEach((el) => el.remove());
      }, ms(820));
    }
    scheduleCpuIfNeeded(animDuration);
  }
  function playMatchEndSound(winner) {
    if (winner === "draw") sfx.playMatchEnd("draw");
    else if (winner === localSide()) sfx.playMatchEnd("win");
    else sfx.playMatchEnd("lose");
  }
  function playEventSounds(events) {
    let playedDmg = false;
    let playedMove = false;
    let playedSlide = false;
    for (const ev of events) {
      if (ev.type === "draft_pick") {
        if (ev.isThreat) sfx.playThreatStamp();
        else sfx.playWoodClack(560, 0.16);
      } else if (ev.type === "place_commit") {
        sfx.playWoodClack(460, 0.2);
      } else if (ev.type === "deploy") {
        sfx.playWoodClack(470, 0.24);
      } else if (ev.type === "damage" && !playedDmg) {
        playedDmg = true;
        const delay = events.some((e) => e.type === "active_use" && e.kind === "rush") ? ms(350) : events.some((e) => e.type === "active_use") ? ms(190) : 0;
        if (delay > 0) scheduleAnimTimer(() => sfx.playDamage(), delay);
        else sfx.playDamage();
      } else if (ev.type === "heal") {
        scheduleAnimTimer(() => sfx.playHeal(), ms(180));
      } else if (ev.type === "move" && !playedMove) {
        playedMove = true;
        if (ev.moveType === "warp") sfx.playWarp();
        else sfx.playWoodClack(520, 0.16);
      } else if ((ev.type === "push" || ev.type === "swap") && !playedSlide) {
        playedSlide = true;
        scheduleAnimTimer(() => sfx.playSlide(), ev.type === "push" ? ms(260) : ms(100));
      } else if (ev.type === "combo_trigger") {
        scheduleAnimTimer(() => sfx.playThreatStamp(), ms(110));
        scheduleAnimTimer(() => sfx.playWoodClack(740, 0.22), ms(230));
      } else if (ev.type === "combo_reset" && ev.hadHistory) {
        scheduleAnimTimer(() => sfx.playSlide(), ms(140));
      } else if (ev.type === "erosion_expand" || ev.type === "erosion_tick") {
        scheduleAnimTimer(() => sfx.playErosion(), ms(120));
      }
    }
  }
  function getActiveCpuDifficulty() {
    return getActiveStoryEpisode()?.cpuDifficulty ?? "normal";
  }
  function runPendingCpuStepNow() {
    const st = ui.game;
    if (st.winner || st.mode !== "cpu") return;
    if (isEp1TutorialActive()) {
      if (st.phase === "draft" && st.pickTurn === "B") {
        const step = getTutorialDraftStep(st);
        if (step && step.side === "B") {
          ui.draftFocusId = step.cardId;
          dispatch({ type: "DRAFT_PICK", cardId: step.cardId });
        }
        return;
      }
      if (st.phase === "place" && st.placeTurn === "B") {
        dispatch({
          type: "COMMIT_PLACEMENT",
          side: "B",
          slots: [...EP1_TUTORIAL_CPU_PLACEMENT]
        });
        return;
      }
      if (st.phase === "battle" && st.turnSide === "B") {
        const step = getTutorialBattleStep(st);
        const act = step ? resolveTutorialBattleAction(st, step) : null;
        if (act) {
          dispatch(act);
        }
        return;
      }
      return;
    }
    if (isArcadeMode() && ui.arcadeActiveMatchStage) {
      const profile = {
        tier: ui.arcadeActiveMatchStage.tier.tier,
        persona: ui.arcadeActiveMatchStage.persona.id
      };
      if (st.phase === "draft" && st.pickTurn === "B") {
        const pick = chooseArcadeCpuDraftPick(ui.game, profile);
        ui.draftFocusId = pick;
        dispatch({ type: "DRAFT_PICK", cardId: pick });
      } else if (st.phase === "place" && st.placeTurn === "B") {
        const slots = chooseArcadeCpuPlacement(ui.game, "B", profile);
        dispatch({ type: "COMMIT_PLACEMENT", side: "B", slots });
      } else if (st.phase === "battle" && st.turnSide === "B") {
        const act = chooseArcadeCpuAction(ui.game, "B", profile);
        dispatch(act);
      }
      return;
    }
    const cpuDiff = getActiveCpuDifficulty();
    if (st.phase === "draft" && st.pickTurn === "B") {
      const pick = chooseCpuDraftPick(ui.game);
      ui.draftFocusId = pick;
      dispatch({ type: "DRAFT_PICK", cardId: pick });
    } else if (st.phase === "place" && st.placeTurn === "B") {
      const slots = chooseCpuPlacement(ui.game, "B", cpuDiff);
      dispatch({ type: "COMMIT_PLACEMENT", side: "B", slots });
    } else if (st.phase === "battle" && st.turnSide === "B") {
      const act = chooseCpuAction(ui.game, "B", cpuDiff);
      dispatch(act);
    }
  }
  function scheduleCpuIfNeeded(afterPrevAnimMs = 0) {
    clearCpuTimer();
    const st = ui.game;
    if (st.winner || st.mode !== "cpu") return;
    if (st.phase === "draft" && st.pickTurn === "B") {
      ui.cpuAnimPending = true;
      ui.cpuTimer = window.setTimeout(() => {
        ui.cpuTimer = null;
        ui.cpuAnimPending = false;
        runPendingCpuStepNow();
      }, ms(420));
    } else if (st.phase === "place" && st.placeTurn === "B") {
      ui.cpuAnimPending = true;
      ui.cpuTimer = window.setTimeout(() => {
        ui.cpuTimer = null;
        ui.cpuAnimPending = false;
        runPendingCpuStepNow();
      }, ms(420));
    } else if (st.phase === "battle" && st.turnSide === "B") {
      ui.cpuAnimPending = true;
      const delay = Math.max(ms(560), afterPrevAnimMs + ms(240));
      ui.cpuTimer = window.setTimeout(() => {
        ui.cpuTimer = null;
        ui.cpuAnimPending = false;
        runPendingCpuStepNow();
      }, delay);
    }
  }
  function getCellCenter(boardEl, x, y) {
    const cell = boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
    if (!cell) return null;
    const bRect = boardEl.getBoundingClientRect();
    const cRect = cell.getBoundingClientRect();
    return {
      cx: cRect.left - bRect.left + cRect.width / 2,
      cy: cRect.top - bRect.top + cRect.height / 2,
      w: cRect.width,
      h: cRect.height
    };
  }
  function getCellCenterInWrap(wrapEl, boardEl, x, y) {
    const cell = boardEl.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
    if (!cell) return null;
    const wRect = wrapEl.getBoundingClientRect();
    const cRect = cell.getBoundingClientRect();
    return {
      cx: cRect.left - wRect.left + cRect.width / 2,
      cy: cRect.top - wRect.top + cRect.height / 2,
      w: cRect.width,
      h: cRect.height
    };
  }
  function spawnCombatPop(popLayer, cx, cy, opts) {
    const el = document.createElement("div");
    const cls = [
      "combat-pop",
      opts.kind === "dmg" ? "is-dmg" : "is-heal",
      opts.heavy ? "is-heavy" : "",
      opts.isErosion ? "is-erosion" : "",
      opts.isDestroyed ? "is-destroyed" : ""
    ].filter(Boolean).join(" ");
    el.className = cls;
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty("--pop-delay", `${opts.delayMs}ms`);
    el.style.setProperty("--pop-dur", `${opts.durMs}ms`);
    const numText = opts.kind === "dmg" ? `-${opts.amount}` : `+${opts.amount}`;
    el.innerHTML = `
    <span class="combat-pop-num">${numText}</span>
    ${opts.tag ? `<span class="combat-pop-tag">${escapeHtml(opts.tag)}</span>` : ""}
  `;
    popLayer.appendChild(el);
    scheduleAnimTimer(() => el.remove(), opts.delayMs + opts.durMs + 80);
  }
  function spawnFxTag(fxLayer, x, y, text, kind) {
    const tag = document.createElement("div");
    tag.className = `fx-tag kind-${kind}`;
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    tag.textContent = text;
    fxLayer.appendChild(tag);
    scheduleAnimTimer(() => tag.remove(), ms(700));
  }
  function ensureFxSvg(fxLayer, boardEl) {
    let svg = fxLayer.querySelector("svg.fx-svg");
    if (!svg) {
      const rect = boardEl.getBoundingClientRect();
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "fx-svg");
      svg.setAttribute("viewBox", `0 0 ${Math.max(1, rect.width)} ${Math.max(1, rect.height)}`);
      fxLayer.appendChild(svg);
    }
    return svg;
  }
  function addSvgEl(svg, tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    svg.appendChild(el);
    return el;
  }
  function stampLabelForActive(kind, isThreat, chougou, combo, comboCount) {
    if (kind === "transform") return "\u5909\u8EAB";
    if (combo) return comboCount && comboCount >= 3 ? `${comboCount}\u9023\u7E4B` : "\u9023\u7E4B";
    if (chougou) return "\u8ABF\u5408";
    switch (kind) {
      case "rush":
        return "\u7A81\u9032";
      case "push":
        return "\u62BC\u51FA";
      case "pull":
        return "\u5F15\u5BC4";
      case "swap":
        return "\u5165\u66FF";
      case "seal":
        return "\u5C01\u3058";
      case "trap":
        return "\u7F60\u8A2D\u7F6E";
      case "heal":
        return "\u56DE\u5FA9";
      case "charge":
        return "\u6E9C\u3081";
      case "aoe":
        return "\u7BC4\u56F2";
      default:
        return isThreat ? "\u8981\u6CE8\u610F" : "\u767A\u52D5";
    }
  }
  function playCutinQueue(items) {
    if (!items.length) return;
    const seqId = ++cutinSequenceId;
    const stepMs = items.length > 1 ? ms(540) : ms(650);
    const showNext = (idx) => {
      if (seqId !== cutinSequenceId || idx >= items.length) return;
      const host = document.getElementById("cutin-host");
      if (!host) return;
      const item = items[idx];
      const card = getCard(item.cardId);
      sfx.playActiveCutin(item.isThreat);
      const cutinSideLabel = item.side === localSide() ? "\u81EA\u8ECD" : isOnlineMode() ? `\u6575\u8ECD ${opponentShortLabel()}` : "\u6575\u8ECD CPU";
      const vfxCls = item.vfxArchetype ? `vfx-${item.vfxArchetype}` : "";
      const artSrc = item.vfxArchetype === "transform" && item.cardId === "turmeric_rice" ? CURRY_TRANSFORMED_ART : card.artPath;
      host.innerHTML = `
      <div class="active-cutin ${visualSideClass(item.side)} ${item.isThreat ? "is-threat" : ""} ${item.isCombo ? "is-combo" : ""} kind-${item.kind} ${vfxCls}">
        <div class="cutin-motif" aria-hidden="true"></div>
        <div class="cutin-art"><img src="${artSrc}" alt="${escapeHtml(item.cardName)}"></div>
        <div class="cutin-text">
          <div class="cutin-meta">
            <span class="cutin-side-pill">${escapeHtml(cutinSideLabel)}</span>
            <span>${item.kind === "passive" ? "\u30D1\u30C3\u30B7\u30D6\u767A\u52D5" : item.vfxArchetype === "sasaki" ? "\u7279\u6B8A\u52DD\u5229\u9032\u884C" : "\u52B9\u679C\u767A\u52D5"}</span>
          </div>
          <div class="cutin-card-name">${escapeHtml(item.cardName)}</div>
          <div class="cutin-effect-name">${escapeHtml(item.effectName)}</div>
        </div>
        <div class="cutin-stamp">${escapeHtml(item.stampLabel)}</div>
      </div>
    `;
      scheduleAnimTimer(() => {
        if (seqId !== cutinSequenceId) return;
        const el = host.querySelector(".active-cutin");
        el?.classList.add("is-leaving");
        scheduleAnimTimer(() => {
          if (seqId !== cutinSequenceId) return;
          if (idx + 1 < items.length) {
            showNext(idx + 1);
          } else {
            host.innerHTML = "";
          }
        }, ms(170));
      }, stepMs);
    };
    showNext(0);
  }
  function showComboCounterStamp(comboCount, bonusText) {
    const host = document.getElementById("combo-counter-host");
    if (!host) return;
    const el = document.createElement("div");
    el.className = "combo-counter-stamp";
    el.setAttribute("data-combo-hits", String(comboCount));
    el.innerHTML = `
    <div class="combo-counter-top">
      <span class="combo-counter-seal">\u9023\u7E4B</span>
      <span class="combo-counter-num">${comboCount}</span>
      <span class="combo-counter-hit">HIT!</span>
    </div>
    <span class="combo-counter-bonus">${escapeHtml(bonusText)}</span>
  `;
    host.innerHTML = "";
    host.appendChild(el);
    scheduleAnimTimer(() => {
      el.classList.add("is-leaving");
      scheduleAnimTimer(() => el.remove(), ms(220));
    }, ms(1050));
  }
  function showRoundToast(badge, text, isExpand) {
    const host = document.getElementById("round-toast-host");
    if (!host) return;
    const toast = document.createElement("div");
    toast.className = `round-toast ${isExpand ? "is-expand" : ""}`;
    toast.innerHTML = `
    <span class="round-toast-badge">${escapeHtml(badge)}</span>
    <span>${escapeHtml(text)}</span>
  `;
    host.innerHTML = "";
    host.appendChild(toast);
    const hold = isExpand ? ms(1750) : ms(1300);
    scheduleAnimTimer(() => {
      toast.classList.add("is-leaving");
      scheduleAnimTimer(() => toast.remove(), ms(280));
    }, hold);
  }
  function runActionPresentation(events, prevUnits) {
    if (!events.length) return;
    const boardEl = document.getElementById("board-frame");
    const fxLayer = document.getElementById("board-fx-layer");
    const popLayer = document.getElementById("board-pop-layer");
    const wrapEl = popLayer?.parentElement ?? boardEl?.parentElement ?? null;
    const cutins = [];
    for (const ev of events) {
      if (ev.type === "active_use") {
        const vfxArchetype = classifyActiveVfx(
          ev.cardId,
          ev.kind,
          ev.fromX,
          ev.fromY,
          ev.toX,
          ev.toY
        );
        cutins.push({
          side: ev.side,
          cardId: ev.cardId,
          cardName: ev.cardName,
          effectName: ev.effectName,
          isThreat: !!ev.isThreat,
          isCombo: !!ev.combo,
          stampLabel: stampLabelForActive(ev.kind, !!ev.isThreat, ev.chougou, ev.combo, ev.comboCount),
          kind: ev.kind || "attack",
          vfxArchetype
        });
      } else if (ev.type === "combo_trigger") {
        showComboCounterStamp(ev.comboCount, ev.bonusText);
      } else if (ev.type === "combo_reset" && ev.hadHistory) {
        if (boardEl && fxLayer) {
          const actorU = ui.game.units.find((x) => x.uid === ev.uid) ?? prevUnits.find((x) => x.uid === ev.uid);
          if (actorU) {
            const c = getCellCenter(boardEl, actorU.x, actorU.y);
            if (c) spawnFxTag(fxLayer, c.cx, c.cy - c.h * 0.28, "\u9023\u7E4B\u30AB\u30C3\u30C8!", "seal");
          }
        }
      } else if (ev.type === "passive_trigger") {
        cutins.push({
          side: ev.side,
          cardId: ev.cardId,
          cardName: ev.cardName,
          effectName: ev.effectName,
          isThreat: false,
          stampLabel: "\u5E38\u6642",
          kind: "passive",
          vfxArchetype: ev.cardId === "taakaku" ? "aoe" : "passive"
        });
      } else if (ev.type === "deploy") {
        cutins.push({
          side: ev.side,
          cardId: ev.cardId,
          cardName: ev.cardName,
          effectName: "\u63A7\u3048\u304B\u3089\u6700\u5F8C\u5217\u3078\u51FA\u6483\uFF01",
          isThreat: !!ev.isThreat,
          stampLabel: "\u51FA\u6483",
          kind: "rush",
          vfxArchetype: "slash"
        });
      } else if (ev.type === "trap_trigger") {
        const victim = prevUnits.find((u) => u.uid === ev.uid);
        const trapSide = victim ? otherSide(victim.side) : "A";
        const isCorridor = ev.kind === "corridor";
        cutins.push({
          side: trapSide,
          cardId: isCorridor ? "school_corridor" : "ori",
          cardName: isCorridor ? "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B" : "\u3086\u8650\u306E\u6ABB",
          effectName: isCorridor ? "\u7F60\u767A\u52D5\uFF01\uFF082\u30C0\u30E1\uFF0B1\u30DE\u30B9\u62BC\u51FA\uFF09" : "\u7F60\u767A\u52D5\uFF01\uFF083\u30C0\u30E1\uFF0B\u79FB\u52D5\u4E0D\u53EF\uFF09",
          isThreat: false,
          stampLabel: "\u7F60\u767A\u52D5",
          kind: "trap",
          vfxArchetype: "trap"
        });
      } else if (ev.type === "sasaki_count") {
        const sasakiU = ui.game.units.find((u) => u.uid === ev.uid) ?? prevUnits.find((u) => u.uid === ev.uid);
        if (sasakiU) {
          const dots = "\u25CF".repeat(ev.count) + "\u25CB".repeat(Math.max(0, 3 - ev.count));
          cutins.push({
            side: sasakiU.side,
            cardId: "sasaki",
            cardName: "\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC",
            effectName: ev.count >= 3 ? `\u4E2D\u592E\u5217\u5236\u5727 ${dots}\uFF08\u7279\u6B8A\u52DD\u5229\u9054\u6210\uFF01\uFF09` : `\u4E2D\u592E\u5217\u30AB\u30A6\u30F3\u30C8\u9032\u884C ${dots}\uFF08${ev.count}/3\uFF09`,
            isThreat: true,
            stampLabel: `${ev.count}/3`,
            kind: "passive",
            vfxArchetype: "sasaki"
          });
        }
      }
    }
    if (cutins.length > 0) {
      const cutinHost = document.getElementById("cutin-host");
      if (cutinHost) {
        const targetYs = [];
        for (const ev of events) {
          if (ev.type === "damage" || ev.type === "heal" || ev.type === "deploy") {
            targetYs.push(ev.y);
          }
        }
        if (targetYs.length === 0) {
          const aEv = events.find((e) => e.type === "active_use");
          if (aEv && aEv.type === "active_use" && aEv.toY !== void 0) {
            targetYs.push(aEv.toY);
          }
        }
        const avgY = targetYs.length > 0 ? targetYs.reduce((sum, v) => sum + v, 0) / targetYs.length : 1;
        const visualAvgY = localSide() === "B" ? 4 - avgY : avgY;
        cutinHost.classList.toggle("cutin-top", visualAvgY >= 2.5);
      }
      playCutinQueue(cutins);
    }
    const expandEv = events.find((e) => e.type === "erosion_expand");
    const roundStartEv = events.find((e) => e.type === "round_start");
    if (expandEv && expandEv.type === "erosion_expand") {
      const expandMsgMap = {
        12: { badge: "\u7B2C12\u5DE1 \u4FB5\u98DF\u958B\u59CB", text: "\u6700\u5F8C\u5217\uFF08\u4E0A\u4E0B\u7AEF\uFF09\u304C\u4FB5\u98DF-1\u306B\uFF01\uFF08\u6BCE\u5DE1\u7D42\u4E861\u30C0\u30E1\uFF09" },
        14: { badge: "\u7B2C14\u5DE1 \u4FB5\u98DF\u62E1\u5927", text: "2\u5217\u76EE\u307E\u3067\u4FB5\u98DF-1\u304C\u62E1\u5927\uFF01\uFF08\u6BCE\u5DE1\u7D42\u4E861\u30C0\u30E1\uFF09" },
        16: { badge: "\u7B2C16\u5DE1 \u5168\u76E4\u4FB5\u98DF", text: "\u516815\u30DE\u30B9\u306B\u4FB5\u98DF-1\u304C\u62E1\u5927\uFF01\uFF08\u6BCE\u5DE1\u7D42\u4E861\u30C0\u30E1\uFF09" },
        18: { badge: "\u7B2C18\u5DE1 \u4FB5\u98DF\u52A0\u901F", text: "\u516815\u30DE\u30B9\u304C\u4FB5\u98DF-2\u306B\u5F37\u5316\uFF01\uFF08\u6BCE\u5DE1\u7D42\u4E862\u30C0\u30E1\uFF09" }
      };
      const info = expandMsgMap[expandEv.round] ?? {
        badge: `\u7B2C${expandEv.round}\u5DE1 \u4FB5\u98DF\u62E1\u5927`,
        text: "\u76E4\u9762\u306E\u4FB5\u98DF\u304C\u62E1\u5927\u3057\u305F\uFF01"
      };
      showRoundToast(info.badge, info.text, true);
    } else if (roundStartEv && roundStartEv.type === "round_start") {
      const cd = getErosionCountdown(roundStartEv.round);
      showRoundToast(`\u7B2C${roundStartEv.round}\u5DE1`, cd.shortText, false);
    }
    if (!boardEl || !fxLayer) return;
    const activeEv = events.find((e) => e.type === "active_use");
    const moveEv = events.find((e) => e.type === "move");
    const deployEv = events.find((e) => e.type === "deploy");
    const pushEvents = events.filter((e) => e.type === "push");
    const swapEv = events.find((e) => e.type === "swap");
    const dmgEvents = events.filter((e) => e.type === "damage");
    const healEvents = events.filter((e) => e.type === "heal");
    const isRush = activeEv?.type === "active_use" && activeEv.kind === "rush";
    const hasActiveAttack = activeEv?.type === "active_use" && activeEv.targetUid !== void 0 && activeEv.kind !== "swap" && activeEv.kind !== "heal" && activeEv.kind !== "charge" && activeEv.kind !== "trap";
    const svg = ensureFxSvg(fxLayer, boardEl);
    const trackAnim = (el, keyframes, options) => {
      if (typeof el.animate !== "function") return;
      const anim = el.animate(keyframes, options);
      activeAnimations.push(anim);
      anim.onfinish = () => {
        activeAnimations = activeAnimations.filter((a) => a !== anim);
      };
    };
    if (moveEv && moveEv.type === "move") {
      const from = getCellCenter(boardEl, moveEv.fromX, moveEv.fromY);
      const to = getCellCenter(boardEl, moveEv.toX, moveEv.toY);
      const el = boardEl.querySelector(`.piece-wrap[data-uid="${moveEv.uid}"]`);
      if (from && to && el) {
        const dx = from.cx - to.cx;
        const dy = from.cy - to.cy;
        el.classList.add("anim-moving");
        scheduleAnimTimer(() => el.classList.remove("anim-moving"), ms(520));
        if (moveEv.moveType === "warp") {
          addSvgEl(svg, "circle", {
            cx: from.cx,
            cy: from.cy,
            r: Math.min(from.w, from.h) * 0.34,
            stroke: "#f2b648",
            class: "fx-ring"
          });
          addSvgEl(svg, "circle", {
            cx: to.cx,
            cy: to.cy,
            r: Math.min(to.w, to.h) * 0.36,
            stroke: "#6cc8bd",
            class: "fx-ring"
          });
          addSvgEl(svg, "line", {
            x1: from.cx,
            y1: from.cy,
            x2: to.cx,
            y2: to.cy,
            stroke: "#f2b648",
            "stroke-width": 4,
            "stroke-dasharray": "8 6",
            class: "fx-trail-line"
          });
          spawnFxTag(fxLayer, (from.cx + to.cx) / 2, (from.cy + to.cy) / 2, "\u30EF\u30FC\u30D7", "warp");
          trackAnim(
            el,
            [
              { transform: "scale(0.45)", opacity: 0.1 },
              { transform: "scale(1.16)", opacity: 1, offset: 0.65 },
              { transform: "scale(1)", opacity: 1 }
            ],
            { duration: ms(420), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        } else if (moveEv.moveType === "jump") {
          const midX = (from.cx + to.cx) / 2;
          const midY = (from.cy + to.cy) / 2 - 28;
          addSvgEl(svg, "circle", {
            cx: from.cx,
            cy: from.cy,
            r: Math.min(from.w, from.h) * 0.25,
            stroke: "#f2b648",
            class: "fx-ring"
          });
          addSvgEl(svg, "path", {
            d: `M ${from.cx} ${from.cy} Q ${midX} ${midY} ${to.cx} ${to.cy}`,
            stroke: "#f2b648",
            "stroke-width": 4,
            "stroke-dasharray": "7 5",
            class: "fx-trail-line"
          });
          spawnFxTag(fxLayer, midX, midY + 6, "\u8DF3\u8E8D", "warp");
          trackAnim(
            el,
            [
              { transform: `translate(${dx}px, ${dy}px) scale(1)` },
              { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 26}px) scale(1.22)`, offset: 0.5 },
              { transform: "translate(0px, 2px) scale(0.92)", offset: 0.86 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            { duration: ms(440), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        } else if (isRush) {
          addSvgEl(svg, "line", {
            x1: from.cx,
            y1: from.cy,
            x2: to.cx,
            y2: to.cy,
            stroke: "#e2553f",
            "stroke-width": 6,
            class: "fx-trail-line"
          });
          spawnFxTag(fxLayer, (from.cx + to.cx) / 2, (from.cy + to.cy) / 2, "\u7A81\u9032", "push");
          trackAnim(
            el,
            [
              { transform: `translate(${dx}px, ${dy}px) scale(1.06)` },
              { transform: "translate(0px, 0px) scale(1.08)", offset: 0.82 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            { duration: ms(300), easing: "cubic-bezier(0.18, 0.9, 0.25, 1)" }
          );
        } else {
          const strokeColor = ui.game.units.find((u) => u.uid === moveEv.uid)?.side === localSide() ? "#6cc8bd" : "#e2553f";
          addSvgEl(svg, "circle", {
            cx: from.cx,
            cy: from.cy,
            r: Math.min(from.w, from.h) * 0.26,
            stroke: strokeColor,
            class: "fx-ring"
          });
          addSvgEl(svg, "line", {
            x1: from.cx,
            y1: from.cy,
            x2: to.cx,
            y2: to.cy,
            stroke: strokeColor,
            "stroke-width": 5,
            opacity: 0.72,
            class: "fx-trail-line"
          });
          trackAnim(
            el,
            [
              { transform: `translate(${dx}px, ${dy}px) scale(1)` },
              { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 9}px) scale(1.1)`, offset: 0.48 },
              { transform: "translate(0px, 2px) scale(0.94)", offset: 0.86 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            { duration: ms(390), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        }
      }
    }
    if (deployEv && deployEv.type === "deploy") {
      const dest = getCellCenter(boardEl, deployEv.x, deployEv.y);
      const el = boardEl.querySelector(`.piece-wrap[data-uid="${deployEv.uid}"]`);
      if (dest) {
        addSvgEl(svg, "circle", {
          cx: dest.cx,
          cy: dest.cy,
          r: Math.min(dest.w, dest.h) * 0.42,
          stroke: deployEv.side === localSide() ? "#6cc8bd" : "#e2553f",
          class: "fx-ring"
        });
        spawnFxTag(fxLayer, dest.cx, dest.cy - 12, "\u51FA\u6483", deployEv.side === localSide() ? "heal" : "push");
      }
      if (el) {
        el.classList.add("anim-moving");
        scheduleAnimTimer(() => el.classList.remove("anim-moving"), ms(480));
        trackAnim(
          el,
          [
            { transform: "translateY(-18px) scale(1.22)", opacity: 0.2 },
            { transform: "translateY(3px) scale(0.92)", opacity: 1, offset: 0.68 },
            { transform: "translateY(0px) scale(1)", opacity: 1 }
          ],
          { duration: ms(360), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      }
    }
    const activeVfx = activeEv && activeEv.type === "active_use" ? classifyActiveVfx(
      activeEv.cardId,
      activeEv.kind,
      activeEv.fromX,
      activeEv.fromY,
      activeEv.toX,
      activeEv.toY
    ) : null;
    const spawnSlashFx = (cx, cy, size, heavy) => {
      const r = size * (heavy ? 0.56 : 0.44);
      addSvgEl(svg, "path", {
        d: `M ${cx - r} ${cy - r * 0.72} Q ${cx + r * 0.14} ${cy - r * 0.12} ${cx + r} ${cy + r * 0.78}`,
        stroke: "#171a2e",
        "stroke-width": heavy ? 11 : 8,
        class: "fx-slash-arc"
      });
      addSvgEl(svg, "path", {
        d: `M ${cx - r} ${cy - r * 0.72} Q ${cx + r * 0.14} ${cy - r * 0.12} ${cx + r} ${cy + r * 0.78}`,
        stroke: "#e2553f",
        "stroke-width": heavy ? 7 : 5,
        class: "fx-slash-arc"
      });
      addSvgEl(svg, "path", {
        d: `M ${cx - r * 0.78} ${cy - r * 0.55} Q ${cx + r * 0.1} ${cy - r * 0.1} ${cx + r * 0.8} ${cy + r * 0.6}`,
        stroke: "#f2b648",
        "stroke-width": heavy ? 2.6 : 2,
        class: "fx-slash-arc"
      });
      if (heavy) {
        addSvgEl(svg, "path", {
          d: `M ${cx + r * 0.85} ${cy - r * 0.65} Q ${cx - r * 0.08} ${cy + r * 0.05} ${cx - r * 0.85} ${cy + r * 0.68}`,
          stroke: "#e2553f",
          "stroke-width": 4.5,
          class: "fx-slash-arc"
        });
      }
    };
    const spawnShotFx = (ax, ay, tx, ty, cellSize, isPull) => {
      addSvgEl(svg, "circle", {
        cx: ax,
        cy: ay,
        r: cellSize * 0.24,
        stroke: isPull ? "#f2b648" : "#e2553f",
        class: "fx-ring"
      });
      addSvgEl(svg, "line", {
        x1: ax,
        y1: ay,
        x2: tx,
        y2: ty,
        stroke: "#171a2e",
        "stroke-width": 8,
        "stroke-dasharray": isPull ? "8 5" : "none",
        class: "fx-trail-line"
      });
      addSvgEl(svg, "line", {
        x1: ax,
        y1: ay,
        x2: tx,
        y2: ty,
        stroke: isPull ? "#f2b648" : "#e2553f",
        "stroke-width": 4.5,
        "stroke-dasharray": isPull ? "8 5" : "none",
        class: "fx-trail-line"
      });
      const angle = Math.atan2(ty - ay, tx - ax) * 180 / Math.PI;
      const bolt = document.createElement("div");
      bolt.className = `fx-shot-bolt ${isPull ? "is-pull" : ""}`;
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
            offset: 0.85
          },
          {
            transform: `translate(${tx - ax}px, ${ty - ay}px) translate(-50%, -50%) rotate(${angle}deg) scale(0.4)`,
            opacity: 0
          }
        ],
        { duration: ms(220), easing: "cubic-bezier(0.2, 0.9, 0.3, 1)" }
      );
      scheduleAnimTimer(() => bolt.remove(), ms(260));
      const sr = cellSize * 0.34;
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const ang = i * Math.PI / 4;
        const rad = i % 2 === 0 ? sr : sr * 0.44;
        pts.push(`${(tx + Math.cos(ang) * rad).toFixed(1)},${(ty + Math.sin(ang) * rad).toFixed(1)}`);
      }
      addSvgEl(svg, "polygon", {
        points: pts.join(" "),
        fill: "#f2b648",
        stroke: "#e2553f",
        "stroke-width": 2.5,
        class: "fx-burst-poly"
      });
    };
    const spawnAoeBurstAt = (cx, cy, size) => {
      const r = size * 0.46;
      const pts = [];
      for (let i = 0; i < 12; i++) {
        const ang = i * Math.PI / 6;
        const rad = i % 2 === 0 ? r : r * 0.56;
        pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
      }
      addSvgEl(svg, "polygon", {
        points: pts.join(" "),
        fill: "rgba(226, 85, 63, 0.42)",
        stroke: "#f2b648",
        "stroke-width": 3,
        class: "fx-burst-poly"
      });
      addSvgEl(svg, "circle", {
        cx,
        cy,
        r: size * 0.44,
        stroke: "#e2553f",
        class: "fx-ring"
      });
    };
    if (hasActiveAttack && activeEv && activeEv.type === "active_use" && activeEv.toX !== void 0 && activeEv.toY !== void 0) {
      const attackerX = isRush && moveEv && moveEv.type === "move" ? moveEv.toX : activeEv.fromX;
      const attackerY = isRush && moveEv && moveEv.type === "move" ? moveEv.toY : activeEv.fromY;
      const aPos = getCellCenter(boardEl, attackerX, attackerY);
      const tPos = getCellCenter(boardEl, activeEv.toX, activeEv.toY);
      const aEl = boardEl.querySelector(`.piece-wrap[data-uid="${activeEv.uid}"]`);
      if (aPos && tPos) {
        const vx = tPos.cx - aPos.cx;
        const vy = tPos.cy - aPos.cy;
        const dist = Math.hypot(vx, vy) || 1;
        const lungeDist = activeVfx === "shot" ? Math.min(12, dist * 0.16) : Math.min(26, dist * 0.38);
        const lx = vx / dist * lungeDist;
        const ly = vy / dist * lungeDist;
        const lungeDelay = isRush ? ms(290) : ms(110);
        if (aEl) {
          aEl.classList.add("anim-acting");
          scheduleAnimTimer(() => aEl.classList.remove("anim-acting"), lungeDelay + ms(340));
          trackAnim(
            aEl,
            [
              { transform: "translate(0px, 0px) scale(1)" },
              { transform: `translate(${lx}px, ${ly}px) scale(1.11)`, offset: 0.42 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            {
              duration: ms(280),
              delay: lungeDelay,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)"
            }
          );
        }
        const cellSize = Math.min(tPos.w, tPos.h);
        const maxDmg = dmgEvents.reduce(
          (mx, d) => d.type === "damage" ? Math.max(mx, d.amount) : mx,
          0
        );
        scheduleAnimTimer(() => {
          if (activeVfx === "aoe") {
            const fy = activeEv.toY;
            for (let cxCell = 0; cxCell < BOARD_W; cxCell++) {
              const cPos = getCellCenter(boardEl, cxCell, fy);
              if (cPos) spawnAoeBurstAt(cPos.cx, cPos.cy, Math.min(cPos.w, cPos.h));
            }
            spawnFxTag(fxLayer, tPos.cx, tPos.cy - 12, "\u6A2A\u5217\u713C\u304D", "push");
          } else if (activeVfx === "shot" || activeVfx === "pull") {
            spawnShotFx(aPos.cx, aPos.cy, tPos.cx, tPos.cy, cellSize, activeVfx === "pull");
          } else {
            spawnSlashFx(tPos.cx, tPos.cy, cellSize, maxDmg >= 3);
            addSvgEl(svg, "circle", {
              cx: tPos.cx,
              cy: tPos.cy,
              r: cellSize * 0.36,
              stroke: "#e2553f",
              class: "fx-ring"
            });
          }
        }, lungeDelay + ms(70));
      }
    }
    const taakakuPassive = events.find(
      (e) => e.type === "passive_trigger" && e.cardId === "taakaku"
    );
    if (taakakuPassive) {
      scheduleAnimTimer(() => {
        for (let x = 0; x < BOARD_W; x++) {
          const cPos = getCellCenter(boardEl, x, CENTER_ROW);
          if (cPos) spawnAoeBurstAt(cPos.cx, cPos.cy, Math.min(cPos.w, cPos.h) * 0.85);
        }
      }, ms(140));
    }
    for (const ev of events) {
      if (ev.type === "curry_transform") {
        const uCur = ui.game.units.find((u) => u.uid === ev.uid);
        const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
        const el = boardEl.querySelector(`.piece-wrap[data-uid="${ev.uid}"]`);
        if (pos) {
          const size = Math.min(pos.w, pos.h);
          scheduleAnimTimer(() => {
            const pts = [];
            for (let i = 0; i < 16; i++) {
              const ang = i * Math.PI / 8;
              const rad = i % 2 === 0 ? size * 0.56 : size * 0.32;
              pts.push(`${(pos.cx + Math.cos(ang) * rad).toFixed(1)},${(pos.cy + Math.sin(ang) * rad).toFixed(1)}`);
            }
            addSvgEl(svg, "polygon", {
              points: pts.join(" "),
              fill: "rgba(242, 182, 72, 0.52)",
              stroke: "#e2553f",
              "stroke-width": 2.5,
              class: "fx-burst-poly"
            });
            addSvgEl(svg, "circle", {
              cx: pos.cx,
              cy: pos.cy,
              r: size * 0.48,
              stroke: "#f2b648",
              class: "fx-ring"
            });
            spawnFxTag(
              fxLayer,
              pos.cx,
              pos.cy - 14,
              ev.fullHeal ? "\u30AB\u30EC\u30FC\u5909\u8EAB\u30FB\u5168\u56DE\u5FA9\uFF01" : "\u30AB\u30EC\u30FC\u5909\u8EAB\uFF01",
              "transform"
            );
          }, ms(120));
        }
        if (el) {
          trackAnim(
            el,
            [
              { transform: "scale(0.82)", filter: "brightness(1.4) drop-shadow(0 0 12px #f2b648)" },
              { transform: "scale(1.22)", filter: "brightness(1.6) drop-shadow(0 0 14px #e2553f)", offset: 0.48 },
              { transform: "scale(1)", filter: "none" }
            ],
            { duration: ms(520), delay: ms(80), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
        }
      } else if (ev.type === "sasaki_count") {
        const uCur = ui.game.units.find((u) => u.uid === ev.uid) ?? prevUnits.find((u) => u.uid === ev.uid);
        const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
        if (pos) {
          const size = Math.min(pos.w, pos.h);
          scheduleAnimTimer(() => {
            addSvgEl(svg, "circle", {
              cx: pos.cx,
              cy: pos.cy,
              r: size * 0.44,
              stroke: "#f2b648",
              class: "fx-ring"
            });
            addSvgEl(svg, "circle", {
              cx: pos.cx,
              cy: pos.cy,
              r: size * 0.28,
              stroke: "#e2553f",
              class: "fx-ring"
            });
            const dots = "\u25CF".repeat(ev.count) + "\u25CB".repeat(Math.max(0, 3 - ev.count));
            spawnFxTag(
              fxLayer,
              pos.cx,
              pos.cy - 16,
              ev.count >= 3 ? `\u7279\u6B8A\u52DD\u5229 ${dots}` : `\u4E2D\u592E ${dots}`,
              "sasaki"
            );
          }, ms(140));
        }
      } else if (ev.type === "status") {
        const uCur = ui.game.units.find((u) => u.uid === ev.uid);
        const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
        if (pos) {
          const size = Math.min(pos.w, pos.h);
          scheduleAnimTimer(() => {
            if (ev.status === "charged") {
              addSvgEl(svg, "circle", {
                cx: pos.cx,
                cy: pos.cy,
                r: size * 0.42,
                stroke: "#f2b648",
                class: "fx-ring"
              });
              spawnFxTag(fxLayer, pos.cx, pos.cy - 10, "\u6E9C\u3081\u5B8C\u4E86", "warp");
            } else {
              const r = size * 0.34;
              const col = ev.status === "buffSealed" ? "#6cc8bd" : "#e2553f";
              addSvgEl(svg, "line", {
                x1: pos.cx - r,
                y1: pos.cy - r,
                x2: pos.cx + r,
                y2: pos.cy + r,
                stroke: "#171a2e",
                "stroke-width": 7,
                class: "fx-seal-bar"
              });
              addSvgEl(svg, "line", {
                x1: pos.cx + r,
                y1: pos.cy - r,
                x2: pos.cx - r,
                y2: pos.cy + r,
                stroke: col,
                "stroke-width": 4,
                class: "fx-seal-bar"
              });
              const label = ev.status === "sealed" ? "\u52B9\u679C\u5C01\u3058" : ev.status === "buffSealed" ? "\u5F37\u5316\u5C01\u3058" : "\u79FB\u52D5\u4E0D\u53EF";
              spawnFxTag(fxLayer, pos.cx, pos.cy + 14, label, "seal");
            }
          }, ms(180));
        }
      } else if (ev.type === "trap_set" || ev.type === "trap_trigger") {
        const pos = getCellCenter(boardEl, ev.x, ev.y);
        if (pos) {
          const r = Math.min(pos.w, pos.h) * 0.36;
          const isTrig = ev.type === "trap_trigger";
          scheduleAnimTimer(() => {
            for (const ox of [-r * 0.6, 0, r * 0.6]) {
              addSvgEl(svg, "line", {
                x1: pos.cx + ox,
                y1: pos.cy - r,
                x2: pos.cx + ox,
                y2: pos.cy + r,
                stroke: isTrig ? "#e2553f" : "#171a2e",
                "stroke-width": isTrig ? 4 : 3,
                class: "fx-seal-bar"
              });
            }
            addSvgEl(svg, "rect", {
              x: pos.cx - r,
              y: pos.cy - r,
              width: r * 2,
              height: r * 2,
              fill: "none",
              stroke: isTrig ? "#f2b648" : "#e2553f",
              "stroke-width": 3,
              class: "fx-seal-bar"
            });
            spawnFxTag(fxLayer, pos.cx, pos.cy - 12, isTrig ? "\u7F60\u767A\u52D5\uFF01" : "\u7F60\u8A2D\u7F6E", "trap");
          }, ms(isTrig ? 80 : 140));
        }
      } else if (ev.type === "kekkai_block") {
        const uCur = ui.game.units.find((u) => u.uid === ev.uid);
        const pos = uCur ? getCellCenter(boardEl, uCur.x, uCur.y) : null;
        if (pos) {
          const r = Math.min(pos.w, pos.h) * 0.42;
          scheduleAnimTimer(() => {
            addSvgEl(svg, "circle", {
              cx: pos.cx,
              cy: pos.cy,
              r,
              stroke: "#6cc8bd",
              class: "fx-ring"
            });
            spawnFxTag(fxLayer, pos.cx, pos.cy - 10, "\u7D50\u754C\u9632\u8B77", "swap");
          }, ms(140));
        }
      }
    }
    const pushedUids = /* @__PURE__ */ new Set();
    for (const pev of pushEvents) {
      if (pev.type !== "push") continue;
      pushedUids.add(pev.uid);
      const from = getCellCenter(boardEl, pev.fromX, pev.fromY);
      const to = getCellCenter(boardEl, pev.toX, pev.toY);
      const el = boardEl.querySelector(`.piece-wrap[data-uid="${pev.uid}"]`);
      if (from && to && el) {
        const dx = from.cx - to.cx;
        const dy = from.cy - to.cy;
        const isPull = pev.kind === "pull";
        el.classList.add("anim-moving");
        scheduleAnimTimer(() => el.classList.remove("anim-moving"), ms(720));
        trackAnim(
          el,
          [
            { transform: `translate(${dx}px, ${dy}px) scale(1)` },
            { transform: `translate(${dx}px, ${dy}px) scale(1)`, offset: 0.24 },
            { transform: `translate(${dx - 7}px, ${dy}px) scale(1.03)`, offset: 0.34 },
            { transform: `translate(${dx + 7}px, ${dy}px) scale(1.03)`, offset: 0.44 },
            { transform: `translate(${dx}px, ${dy}px) scale(1.06)`, offset: 0.52 },
            { transform: "translate(0px, 0px) scale(0.95)", offset: 0.9 },
            { transform: "translate(0px, 0px) scale(1)" }
          ],
          {
            duration: ms(660),
            easing: isPull ? "cubic-bezier(0.34, 1.32, 0.64, 1)" : "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards"
          }
        );
        scheduleAnimTimer(() => {
          addSvgEl(svg, "line", {
            x1: from.cx,
            y1: from.cy,
            x2: to.cx,
            y2: to.cy,
            stroke: isPull ? "#f2b648" : "#e2553f",
            "stroke-width": 5,
            class: "fx-trail-line"
          });
          spawnFxTag(
            fxLayer,
            (from.cx + to.cx) / 2,
            (from.cy + to.cy) / 2,
            isPull ? "\u5F15\u5BC4" : "\u62BC\u51FA",
            isPull ? "pull" : "push"
          );
        }, ms(260));
      }
    }
    if (swapEv && swapEv.type === "swap") {
      const posA = getCellCenter(boardEl, swapEv.ax, swapEv.ay);
      const posB = getCellCenter(boardEl, swapEv.bx, swapEv.by);
      const elA = boardEl.querySelector(`.piece-wrap[data-uid="${swapEv.uidA}"]`);
      const elB = boardEl.querySelector(`.piece-wrap[data-uid="${swapEv.uidB}"]`);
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
        addSvgEl(svg, "path", {
          d: `M ${posB.cx} ${posB.cy} Q ${ctrl1x} ${ctrl1y} ${posA.cx} ${posA.cy}`,
          stroke: "#6cc8bd",
          "stroke-width": 4,
          class: "fx-trail-line"
        });
        addSvgEl(svg, "path", {
          d: `M ${posA.cx} ${posA.cy} Q ${ctrl2x} ${ctrl2y} ${posB.cx} ${posB.cy}`,
          stroke: "#f2b648",
          "stroke-width": 4,
          class: "fx-trail-line"
        });
        spawnFxTag(fxLayer, (posA.cx + posB.cx) / 2, (posA.cy + posB.cy) / 2, "\u4F4D\u7F6E\u5165\u66FF", "swap");
        if (elA) {
          elA.classList.add("anim-moving");
          scheduleAnimTimer(() => elA.classList.remove("anim-moving"), ms(620));
          trackAnim(
            elA,
            [
              { transform: `translate(${vx}px, ${vy}px) scale(1)` },
              { transform: `translate(${vx * 0.5 + px * amp}px, ${vy * 0.5 + py * amp}px) scale(1.13)`, offset: 0.5 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            { duration: ms(500), delay: ms(80), easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
          );
        }
        if (elB) {
          elB.classList.add("anim-moving");
          scheduleAnimTimer(() => elB.classList.remove("anim-moving"), ms(620));
          trackAnim(
            elB,
            [
              { transform: `translate(${-vx}px, ${-vy}px) scale(1)` },
              { transform: `translate(${-vx * 0.5 - px * amp}px, ${-vy * 0.5 - py * amp}px) scale(1.13)`, offset: 0.5 },
              { transform: "translate(0px, 0px) scale(1)" }
            ],
            { duration: ms(500), delay: ms(80), easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
          );
        }
      }
    }
    const hitDelay = isRush ? ms(360) : hasActiveAttack ? ms(190) : 0;
    if (dmgEvents.length > 0) {
      const hasHeavyOrKill = dmgEvents.some(
        (d) => d.type === "damage" && (d.amount >= 3 || d.destroyed)
      );
      const amp = hasHeavyOrKill ? 4.2 : 2.6;
      trackAnim(
        boardEl,
        [
          { transform: "translate(0px, 0px)" },
          { transform: `translate(${-amp}px, ${amp * 0.45}px)`, offset: 0.22 },
          { transform: `translate(${amp}px, ${-amp * 0.45}px)`, offset: 0.46 },
          { transform: `translate(${-amp * 0.55}px, ${amp * 0.25}px)`, offset: 0.72 },
          { transform: "translate(0px, 0px)" }
        ],
        { duration: ms(hasHeavyOrKill ? 230 : 170), delay: hitDelay, easing: "ease-out" }
      );
    }
    for (const dev of dmgEvents) {
      if (dev.type !== "damage") continue;
      const pos = getCellCenter(boardEl, dev.x, dev.y);
      const el = boardEl.querySelector(`.piece-wrap[data-uid="${dev.uid}"]`);
      if (el && !dev.destroyed) {
        scheduleAnimTimer(() => {
          el.classList.add("piece-hit-flash");
          scheduleAnimTimer(() => el.classList.remove("piece-hit-flash"), ms(220));
        }, hitDelay);
      }
      if (!dev.destroyed && !pushedUids.has(dev.uid) && el) {
        trackAnim(
          el,
          [
            { transform: "translateX(0px)" },
            { transform: "translateX(-8px)", filter: "drop-shadow(0 0 9px #e2553f)", offset: 0.22 },
            { transform: "translateX(8px)", filter: "drop-shadow(0 0 9px #e2553f)", offset: 0.48 },
            { transform: "translateX(-5px)", offset: 0.74 },
            { transform: "translateX(0px)" }
          ],
          { duration: ms(340), delay: hitDelay, easing: "ease-out" }
        );
      }
      if (dev.destroyed && pos) {
        scheduleAnimTimer(() => {
          const shardSpecs = [
            { dx: -32, dy: -26, rot: -68, tone: "wood" },
            { dx: 30, dy: -28, rot: 74, tone: "vermilion" },
            { dx: -38, dy: 6, rot: -115, tone: "night" },
            { dx: 36, dy: 10, rot: 98, tone: "wood" },
            { dx: -22, dy: 30, rot: -52, tone: "amber" },
            { dx: 24, dy: 28, rot: 64, tone: "vermilion" },
            { dx: 0, dy: -36, rot: 35, tone: "wood" }
          ];
          for (const s of shardSpecs) {
            const shard = document.createElement("span");
            shard.className = `fx-splinter tone-${s.tone}`;
            shard.style.left = `${pos.cx}px`;
            shard.style.top = `${pos.cy}px`;
            fxLayer.appendChild(shard);
            trackAnim(
              shard,
              [
                { transform: "translate(-50%, -50%) scale(1.1) rotate(0deg)", opacity: 1 },
                {
                  transform: `translate(calc(-50% + ${s.dx}px), calc(-50% + ${s.dy}px)) scale(0.45) rotate(${s.rot}deg)`,
                  opacity: 0
                }
              ],
              { duration: ms(520), easing: "cubic-bezier(0.16, 0.85, 0.35, 1)" }
            );
            scheduleAnimTimer(() => shard.remove(), ms(560));
          }
        }, hitDelay + ms(90));
      }
    }
    for (const hev of healEvents) {
      if (hev.type !== "heal") continue;
      const pos = getCellCenter(boardEl, hev.x, hev.y);
      if (pos) {
        scheduleAnimTimer(() => {
          addSvgEl(svg, "circle", {
            cx: pos.cx,
            cy: pos.cy,
            r: Math.min(pos.w, pos.h) * 0.38,
            stroke: "#6cc8bd",
            class: "fx-ring"
          });
          addSvgEl(svg, "circle", {
            cx: pos.cx,
            cy: pos.cy,
            r: Math.min(pos.w, pos.h) * 0.24,
            stroke: "#f2b648",
            class: "fx-ring"
          });
          for (const [ox, oy, delay] of [
            [-16, 6, 0],
            [16, 2, 70],
            [0, -10, 120]
          ]) {
            const cross = document.createElement("span");
            cross.className = "fx-heal-plus";
            cross.textContent = "+";
            cross.style.left = `${pos.cx + ox}px`;
            cross.style.top = `${pos.cy + oy}px`;
            fxLayer.appendChild(cross);
            trackAnim(
              cross,
              [
                { transform: "translate(-50%, 0px) scale(0.7)", opacity: 0 },
                { transform: "translate(-50%, -14px) scale(1.15)", opacity: 1, offset: 0.35 },
                { transform: "translate(-50%, -32px) scale(0.85)", opacity: 0 }
              ],
              { duration: ms(520), delay: ms(delay), easing: "ease-out" }
            );
            scheduleAnimTimer(() => cross.remove(), ms(560 + delay));
          }
        }, ms(140));
      }
    }
    if (popLayer && wrapEl && (dmgEvents.length > 0 || healEvents.length > 0)) {
      popLayer.innerHTML = "";
      const aggDmg = /* @__PURE__ */ new Map();
      for (const dev of dmgEvents) {
        if (dev.type !== "damage") continue;
        const cur = aggDmg.get(dev.uid);
        const isTrapSource = dev.source === "\u3086\u8650\u306E\u6ABB" || dev.source === "\u7D66\u98DF\u306E\u30AB\u30EC\u30FC\u306E\u306B\u304A\u3044\u304C\u3059\u308B\u5ECA\u4E0B";
        if (cur) {
          cur.amount += dev.amount;
          cur.destroyed = cur.destroyed || dev.destroyed;
          cur.isErosion = cur.isErosion || dev.source === "\u4FB5\u98DF";
          cur.isTrap = cur.isTrap || isTrapSource;
        } else {
          aggDmg.set(dev.uid, {
            uid: dev.uid,
            x: dev.x,
            y: dev.y,
            amount: dev.amount,
            destroyed: dev.destroyed,
            isErosion: dev.source === "\u4FB5\u98DF",
            isTrap: isTrapSource
          });
        }
      }
      const aggHeal = /* @__PURE__ */ new Map();
      for (const hev of healEvents) {
        if (hev.type !== "heal") continue;
        const cur = aggHeal.get(hev.uid);
        if (cur) {
          cur.amount += hev.amount;
        } else {
          aggHeal.set(hev.uid, {
            uid: hev.uid,
            x: hev.x,
            y: hev.y,
            amount: hev.amount
          });
        }
      }
      const baseDmgDelay = isRush ? ms(240) : hasActiveAttack ? ms(110) : swapEv ? ms(160) : events.some((e) => e.type === "trap_trigger") ? ms(110) : ms(50);
      const baseHealDelay = swapEv ? ms(160) : activeEv?.type === "active_use" && activeEv.kind === "heal" ? ms(110) : ms(60);
      const popDur = ms(1180);
      for (const d of aggDmg.values()) {
        const pos = getCellCenterInWrap(wrapEl, boardEl, d.x, d.y);
        if (!pos) continue;
        const alsoHealed = aggHeal.has(d.uid);
        const topRowNudge = d.y === 0 ? 10 : 0;
        const yOffset = (alsoHealed ? 16 : -4) + topRowNudge;
        const tag = d.destroyed ? "\u6483\u7834" : d.isErosion ? "\u4FB5\u98DF" : d.isTrap ? "\u7F60" : d.amount >= 3 ? "\u5F37\u6483" : void 0;
        spawnCombatPop(popLayer, pos.cx, pos.cy + yOffset, {
          kind: "dmg",
          amount: d.amount,
          tag,
          heavy: d.amount >= 3 || d.destroyed,
          isErosion: d.isErosion,
          isDestroyed: d.destroyed,
          delayMs: baseDmgDelay,
          durMs: popDur
        });
      }
      for (const h of aggHeal.values()) {
        const pos = getCellCenterInWrap(wrapEl, boardEl, h.x, h.y);
        if (!pos) continue;
        const alsoDamaged = aggDmg.has(h.uid);
        const topRowNudge = h.y === 0 ? 10 : 0;
        const yOffset = (alsoDamaged ? -18 : -4) + topRowNudge;
        spawnCombatPop(popLayer, pos.cx, pos.cy + yOffset, {
          kind: "heal",
          amount: h.amount,
          tag: "\u56DE\u5FA9",
          heavy: h.amount >= 2,
          delayMs: baseHealDelay,
          durMs: popDur
        });
      }
    }
    scheduleAnimTimer(() => {
      if (svg.parentNode) svg.innerHTML = "";
    }, ms(920));
  }
  function sidePickedOwner(state, cardId) {
    if (state.picks.A.includes(cardId)) return "A";
    if (!state.pool.includes(cardId) && state.picks.B.includes(cardId)) return "B";
    return null;
  }
  function getInspectedUnit() {
    if (ui.selectedUnitUid) {
      const u = ui.game.units.find((x) => x.uid === ui.selectedUnitUid && x.hp > 0);
      if (u) return u;
    }
    if (ui.inspectedUnitUid) {
      return ui.game.units.find((x) => x.uid === ui.inspectedUnitUid);
    }
    return void 0;
  }
  function getWinReasonDescription(st) {
    const me = localSide();
    const detail = st.winDetail || st.winReason || "annihilation";
    if (st.winner === "draw") {
      if (detail === "erosion") {
        return { short: "\u4FB5\u98DF\u306B\u3088\u308B\u4E21\u8ECD\u5168\u6EC5", detail: "\u6C7A\u7740\u7406\u7531\uFF1A\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\u306B\u3088\u308B\u4E21\u8ECD\u540C\u6642\u5168\u6EC5" };
      }
      if (detail === "turn_limit") {
        return { short: "\u4E0A\u9650\u30BF\u30FC\u30F3\u5230\u9054", detail: "\u6C7A\u7740\u7406\u7531\uFF1A\u4E0A\u9650\u30BF\u30FC\u30F3\uFF08200\u624B\uFF09\u5230\u9054\u306B\u3088\u308B\u5F15\u304D\u5206\u3051" };
      }
      return { short: "\u4E21\u8ECD\u540C\u6642\u5168\u6EC5\uFF08\u76F8\u6253\u3061\uFF09", detail: "\u6C7A\u7740\u7406\u7531\uFF1A\u4E21\u8ECD\u306E\u6B8B\u308A\u30E6\u30CB\u30C3\u30C8\u304C\u540C\u6642\u306B\u5168\u6EC5" };
    }
    if (detail === "sasaki") {
      return {
        short: "\u7279\u6B8A\u52DD\u5229\uFF08\u4F50\u3005\u6728\u30AB\u30A6\u30F3\u30C83\uFF09",
        detail: "\u6C7A\u7740\u7406\u7531\uFF1A\u7279\u6B8A\u52DD\u5229\uFF08\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u304C\u4E2D\u592E\u5217\u30673\u56DE\u624B\u756A\u7D42\u4E86\uFF09"
      };
    }
    if (detail === "erosion") {
      return {
        short: "\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\u6C7A\u7740",
        detail: st.winner === me ? "\u6C7A\u7740\u7406\u7531\uFF1A\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\u306B\u3088\u308A\u6575\u8ECD\u30E6\u30CB\u30C3\u30C8\u304C\u5168\u6EC5" : "\u6C7A\u7740\u7406\u7531\uFF1A\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\u306B\u3088\u308A\u81EA\u8ECD\u30E6\u30CB\u30C3\u30C8\u304C\u5168\u6EC5"
      };
    }
    if (detail === "trap") {
      return {
        short: "\u7F60\u6483\u7834\u306B\u3088\u308B\u6C7A\u7740",
        detail: "\u6C7A\u7740\u7406\u7531\uFF1A\u7F60\u306E\u30C0\u30E1\u30FC\u30B8\u3067\u6700\u7D42\u30E6\u30CB\u30C3\u30C8\u6483\u7834"
      };
    }
    if (detail === "kills") {
      return {
        short: "\u898F\u5B9A\u4F53\u6570\u6483\u7834",
        detail: `\u6C7A\u7740\u7406\u7531\uFF1A\u898F\u5B9A\u6483\u7834\u6570\uFF08${st.killsToWin}\u4F53\u7834\u58CA\u6226\uFF09\u306B\u5230\u9054`
      };
    }
    const loser = st.winner === "A" ? "B" : st.winner === "B" ? "A" : null;
    const lostWithReserve = loser !== null && st.reserve[loser] !== null;
    return {
      short: st.winner === me ? lostWithReserve ? "\u76F8\u624B\u76E4\u9762\u5168\u6EC5\uFF08\u63A7\u3048\u6B8B\u3057\uFF09" : "\u76F8\u624B\u30E6\u30CB\u30C3\u30C8\u5168\u6EC5" : lostWithReserve ? "\u81EA\u8ECD\u76E4\u9762\u5168\u6EC5\uFF08\u63A7\u3048\u6B8B\u3057\uFF09" : "\u81EA\u8ECD\u30E6\u30CB\u30C3\u30C8\u5168\u6EC5",
      detail: st.winner === me ? lostWithReserve ? "\u6C7A\u7740\u7406\u7531\uFF1A\u76F8\u624B\u304C\u63A7\u3048\u672A\u51FA\u6483\u306E\u307E\u307E\u76E4\u9762\u306E2\u4F53\u3092\u5168\u6EC5\u3055\u305B\u305F" : "\u6C7A\u7740\u7406\u7531\uFF1A\u6575\u8ECD\u30E6\u30CB\u30C3\u30C8\u3092\u5168\u6EC5\u3055\u305B\u305F" : lostWithReserve ? "\u6C7A\u7740\u7406\u7531\uFF1A\u63A7\u3048\u672A\u51FA\u6483\u306E\u307E\u307E\u81EA\u8ECD\u76E4\u9762\u306E2\u4F53\u304C\u5168\u6EC5\u3057\u305F" : "\u6C7A\u7740\u7406\u7531\uFF1A\u81EA\u8ECD\u30E6\u30CB\u30C3\u30C8\u304C\u5168\u6EC5\u3057\u305F"
    };
  }
  function renderHeader(st) {
    const me = localSide();
    const opp = remoteSide();
    const storyEp = getActiveStoryEpisode();
    const oppLabel = opponentShortLabel();
    const myAlive = aliveUnits(st, me).length;
    const oppAlive = aliveUnits(st, opp).length;
    let phaseText = "";
    let erosionCls = "";
    if (st.phase === "draft") {
      phaseText = st.pickTurn === me ? "\u30C9\u30E9\u30D5\u30C8\uFF1A\u3042\u306A\u305F" : `\u30C9\u30E9\u30D5\u30C8\uFF1A${oppLabel}\u601D\u8003\u4E2D`;
    } else if (st.phase === "place") {
      phaseText = st.placeTurn === me ? `\u521D\u671F\u914D\u7F6E\uFF08${st.battleFirst === me ? "\u5F8C\u51FA\u3057" : "\u5148\u914D\u7F6E"}\uFF09` : `\u521D\u671F\u914D\u7F6E\uFF1A${oppLabel}`;
    } else if (st.phase === "battle") {
      const turnTag = st.turnSide === me ? "\u3042\u306A\u305F\u306E\u624B\u756A" : `${oppLabel}\u306E\u624B\u756A`;
      phaseText = `\u7B2C${st.round}\u5DE1\u30FB${turnTag}`;
      if (st.round >= 12) erosionCls = "erosion-active";
    } else {
      phaseText = st.winner === "draw" ? `\u6C7A\u7740\uFF1A\u5F15\u304D\u5206\u3051\uFF08${st.turnCount}\u624B\uFF09` : `\u6C7A\u7740\uFF1A${st.winner === me ? "\u3042\u306A\u305F\u52DD\u5229" : `${oppLabel}\u52DD\u5229`}\uFF08${st.turnCount}\u624B\uFF09`;
    }
    const renderSidePips = (side) => {
      const clsSide = side === opp ? "enemy" : "player";
      if (st.phase === "draft") {
        const picked = st.picks[side].length;
        return [0, 1, 2].map((i) => `<span class="pip ${clsSide} ${i < picked ? "alive" : "dead"}"></span>`).join("");
      }
      const alive = side === opp ? oppAlive : myAlive;
      const hasReserve = st.reserve[side] !== null ? 1 : 0;
      return [0, 1, 2].map((i) => {
        const stateCls = i < alive ? "alive" : i < alive + hasReserve ? "reserve" : "dead";
        return `<span class="pip ${clsSide} ${stateCls}"></span>`;
      }).join("");
    };
    const enemyPips = renderSidePips(opp);
    const playerPips = renderSidePips(me);
    const bo3Series = isOnlineMode() && ui.online.series && ui.online.series.matchFormat === "bo3" ? ui.online.series : null;
    const bo3Score = bo3Series ? formatSeriesScoreFromPerspective(bo3Series, me) : null;
    const bo3PillHtml = bo3Series && bo3Score ? `<span class="bo3-score-pill" data-bo3-score="1" title="BO3\uFF082\u672C\u5148\u53D6\uFF09\u73FE\u5728\u30B9\u30B3\u30A2">BO3 \u7B2C${bo3Series.gameNumber}\u6226 ${bo3Score.compact}${bo3Series.draws > 0 ? ` \u5F15${bo3Series.draws}` : ""}</span>` : "";
    const brandSub = isOnlineMode() ? `\u30AA\u30F3\u30E9\u30A4\u30F3\u30FB${ui.online.role === "host" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8"} [${ui.online.roomCode}]${bo3Series && bo3Score ? ` \u30FB BO3 \u7B2C${bo3Series.gameNumber}\u6226(${bo3Score.withDraws})` : ""}` : isArcadeMode() && ui.arcadeActiveMatchStage ? `\u9023\u6226${ui.arcadeActiveMatchStage.stage}\u6226\u76EE\u30FB${ui.arcadeActiveMatchStage.persona.name}\uFF08${ui.arcadeActiveMatchStage.expansionShortLabel}${ui.arcadeActiveMatchStage.killsToWin === 2 ? "\u30FB2\u4F53\u6226" : ""}\uFF09` : storyEp ? `${getStoryArcMeta(storyEp.arc).epPrefix ? `${getStoryArcMeta(storyEp.arc).epPrefix} ` : ""}${storyEp.numeral}\u30FB${storyEp.opponentShort}\u6226` : `\u5BBF\u5834\u756A\u4ED8\u5408\u6226 ${APP_VERSION}`;
    return `
    <header class="top-header">
      <div class="brand-block">
        <span class="brand-title">\u30BF\u30FC\u30F3\u30BF</span>
        <span class="brand-sub">${escapeHtml(brandSub)}</span>
      </div>
      <div class="header-status">
        <span class="phase-pill ${erosionCls}">${escapeHtml(phaseText)}</span>
        ${bo3PillHtml}
        <span class="pips-group" title="\u6575\u8ECD / \u81EA\u8ECD \u6B8B\u308A\u4F53\u6570">
          <span class="pip-row">\u6575${enemyPips}</span>
          <span class="pip-row">\u5DF1${playerPips}</span>
        </span>
      </div>
      <div class="header-actions">
        <button class="icon-btn ${ui.animSpeed === "fast" ? "active" : ""}" data-action="toggle-speed" title="\u6F14\u51FA\u901F\u5EA6\u5207\u66FF">${ui.animSpeed === "fast" ? "\u65E9\u9001" : "\u6A19\u6E96"}</button>
        <button class="icon-btn" data-action="open-roster" title="\u4E21\u8ECD\u306E\u53D6\u5F97\u30AB\u30FC\u30C9\u4E00\u89A7">\u672D\u4E00\u89A7</button>
        <button class="icon-btn" data-action="toggle-mute" title="BGM\u30FB\u52B9\u679C\u97F3\u5207\u66FF">${sfx.muted ? "\u97F3\u5207" : "\u97F3\u5165"}</button>
        <button class="icon-btn" data-action="open-settings" title="\u8A2D\u5B9A\u30FB\u65B0\u3057\u3044\u8A66\u5408">\u8A2D\u5B9A</button>
      </div>
    </header>
  `;
  }
  function renderErosionHud(st) {
    if (st.phase !== "battle" && st.phase !== "end") return "";
    const cd = getErosionCountdown(st.round);
    const pct = getErosionGaugePercent(st.round);
    const milestones = [
      { r: 12, label: "12R", pos: 52 },
      { r: 14, label: "14R", pos: 68 },
      { r: 16, label: "16R", pos: 84 },
      { r: 18, label: "18R", pos: 100 }
    ];
    const ticksHtml = milestones.map((m) => {
      const reached = st.round >= m.r;
      const isNext = !reached && cd.nextRound === m.r;
      const nextSoon = isNext && cd.roundsRemaining === 1;
      const cls = reached ? "reached" : nextSoon ? "next-soon" : isNext ? "is-next" : "";
      const edgeCls = m.pos === 100 ? "is-end" : "";
      return `<span class="erosion-gauge-tick ${cls} ${edgeCls}" style="left:${m.pos}%"></span>`;
    }).join("");
    const markersHtml = milestones.map((m) => {
      const reached = st.round >= m.r;
      const isNext = !reached && cd.nextRound === m.r;
      const nextSoon = isNext && cd.roundsRemaining === 1;
      const cls = reached ? "reached" : nextSoon ? "next-soon" : isNext ? "is-next" : "";
      const posStyle = m.pos === 100 ? "right:0" : `left:${m.pos}%`;
      const edgeCls = m.pos === 100 ? "is-end" : "";
      return `<span class="erosion-step erosion-gauge-marker ${cls} ${edgeCls}" data-milestone="${m.r}" style="${posStyle}">${m.label}</span>`;
    }).join("");
    const isImminent = cd.urgent && cd.nextRound !== null;
    const tutHighlightEro = Boolean(getCurrentTutorialLine()?.highlightErosion) || ui.ep2ErosionWarningVisible;
    const hudCls = [
      "erosion-hud",
      cd.currentLevel === 1 ? "lv-1" : cd.currentLevel === 2 ? "lv-2" : "",
      isImminent ? "is-imminent" : "",
      cd.urgent && cd.currentLevel === 0 ? "urgent" : "",
      tutHighlightEro ? "is-tut-highlight" : ""
    ].filter(Boolean).join(" ");
    const fillCls = cd.currentLevel === 2 ? "is-lv2" : cd.currentLevel === 1 ? "is-lv1" : isImminent ? "is-imminent" : "is-calm";
    const nextScopeMap = {
      12: "\u6700\u5F8C\u5217\u30FB\u4FB5\u98DF-1",
      14: "2\u5217\u76EE\u3078\u4FB5\u98DF-1",
      16: "\u516815\u30DE\u30B9\u4FB5\u98DF-1",
      18: "\u516815\u30DE\u30B9\u4FB5\u98DF-2"
    };
    const cdPillHtml = cd.nextRound !== null && cd.roundsRemaining !== null ? `<span class="erosion-cd-pill ${isImminent ? "is-imminent" : ""}">${isImminent ? `\u26A0 \u6B21\u5DE1 ${cd.nextRound}R!` : `\u3042\u3068${cd.roundsRemaining}\u5DE1\u2192${cd.nextRound}R`}</span>` : `<span class="erosion-cd-pill is-max">\u6BCE\u5DE1-2</span>`;
    const scopeIconHtml = renderErosionScopeIconSVG(cd.nextRound, cd.currentLevel);
    const descHtml = cd.nextRound !== null ? `${scopeIconHtml}<span>${escapeHtml(nextScopeMap[cd.nextRound] ?? cd.shortText)}</span>` : `${scopeIconHtml}<span>\u516815\u30DE\u30B9\u6BCE\u5DE12\u30C0\u30E1</span>`;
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
      <div class="erosion-gauge-wrap" role="progressbar" aria-label="\u4FB5\u98DF\u9032\u884C\u30B2\u30FC\u30B8" aria-valuemin="0" aria-valuemax="18" aria-valuenow="${Math.min(st.round, 18)}">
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
  function renderEp2ErosionWarningBar() {
    if (!ui.ep2ErosionWarningVisible || ui.activeStoryEpisodeId !== 2 || ui.game.phase !== "battle") {
      return "";
    }
    return `
    <div class="tut-guide-bar kind-okami ep2-erosion-tip" data-ep2-erosion-warning="1" role="status" aria-live="polite">
      <div class="tut-guide-head">
        <div class="tut-guide-head-left">
          <span class="tut-speaker-pill kind-okami">\u5973\u5C06</span>
          <span class="tut-step-pill ep2-erosion-tag">\u4FB5\u98DF\u4E88\u544A\u30FB12R\u958B\u59CB</span>
        </div>
        <div class="tut-guide-head-right">
          <button type="button" class="tut-skip-btn ep2-erosion-dismiss" data-action="dismiss-ep2-erosion-warning" title="\u5439\u304D\u51FA\u3057\u3092\u9589\u3058\u308B">\u4E86\u89E3 \u2715</button>
        </div>
      </div>
      <div class="tut-guide-body">${escapeHtml(EP2_EROSION_WARNING_TEXT)}</div>
    </div>
  `;
  }
  function renderTutorialGuideBar(st) {
    if (!isEp1TutorialActive()) return "";
    const line = getCurrentTutorialLine();
    const isReading = isTutorialReadingDialogue();
    const totalLines = ui.tutorialLines.length;
    let stepLabel = "\u5EA7\u5B66";
    if (st.phase === "draft") {
      const pickNum = Math.min(6, st.picks.A.length + st.picks.B.length + 1);
      stepLabel = `\u30C9\u30E9\u30D5\u30C8 ${pickNum}/6`;
    } else if (st.phase === "place") {
      stepLabel = "\u521D\u671F\u914D\u7F6E";
    } else if (st.phase === "battle") {
      stepLabel = `\u624B\u756A ${Math.min(19, st.turnCount + 1)}/19`;
    } else {
      stepLabel = "\u52DD\u5229\uFF01";
    }
    let goalHint = null;
    if (!isReading) {
      if (st.phase === "place") {
        goalHint = getTutorialPlacementSubstep()?.hint ?? ui.tutorialActionHint;
      } else if (st.phase === "battle" && st.turnSide === "A") {
        const guide = getTutorialPlayerBattleGuide(st);
        if (guide) {
          if (guide.step.kind === "DEPLOY") {
            goalHint = ui.deployMode ? "\u9752\u7DD1\u306B\u5149\u308B\u53F3\u7AEF(C5)\u3092\u30BF\u30C3\u30D7\u3067\u51FA\u6483" : guide.step.actionHint ?? "\u81EA\u63A7\u3048\u3092\u30BF\u30C3\u30D7";
          } else if (ui.selectedUnitUid === guide.actorUid) {
            goalHint = guide.step.kind === "MOVE" ? "\u5149\u308B\u79FB\u52D5\u5148\u30DE\u30B9\u3092\u30BF\u30C3\u30D7" : "\u5149\u308B\u5BFE\u8C61\u3092\u30BF\u30C3\u30D7\uFF08\u307E\u305F\u306F\u767A\u52D5\uFF09";
          } else {
            goalHint = guide.step.actionHint ?? ui.tutorialActionHint;
          }
        }
      } else {
        goalHint = ui.tutorialActionHint;
      }
    }
    const speaker = line ? line.speaker : "\u6848\u5185";
    const kindCls = line ? `kind-${line.kind}` : "kind-okami";
    const bodyText = line ? line.text : st.phase === "draft" ? "\u30BF\u30CA\u30AB\u304C\u672D\u3092\u9078\u3093\u3067\u3044\u307E\u3059\u2026" : st.phase === "place" ? "\u30BF\u30CA\u30AB\u304C\u521D\u671F\u914D\u7F6E\u3092\u884C\u3063\u3066\u3044\u307E\u3059\u2026" : "\u30BF\u30CA\u30AB\u306E\u624B\u756A\u3067\u3059\u2026";
    const statusCueHtml = isReading ? `<span class="tut-next-pill" data-action="tut-next-line">\u6B21\u3078 ${ui.tutorialLineIndex + 1}/${totalLines} \u25BE</span>` : goalHint ? `<span class="tut-goal-pill">\u25B6 ${escapeHtml(goalHint)}</span>` : "";
    const replyHtml = line?.reply ? `<div class="tut-guide-reply">
         <span class="tut-reply-speaker">${escapeHtml(line.reply.speaker)}</span>
         <span class="tut-reply-text">${escapeHtml(line.reply.text)}</span>
       </div>` : "";
    return `
    <div class="tut-guide-bar ${kindCls} ${isReading ? "is-reading" : "is-acting"}"
         data-tut-guide="1"
         data-tut-reading="${isReading ? "1" : "0"}"
         ${isReading ? 'data-action="tut-next-line"' : ""}>
      <div class="tut-guide-head">
        <div class="tut-guide-head-left">
          <span class="tut-speaker-pill ${kindCls}">${escapeHtml(speaker)}</span>
          <span class="tut-step-pill">${escapeHtml(stepLabel)}</span>
        </div>
        <div class="tut-guide-head-right">
          ${statusCueHtml}
          <button type="button" class="tut-skip-btn" data-action="skip-tutorial" title="\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB\u3092\u30B9\u30AD\u30C3\u30D7\u3057\u3066\u7D50\u672B\u4F1A\u8A71\u3078">\u30B9\u30AD\u30C3\u30D7 \u25B8\u25B8</button>
        </div>
      </div>
      <div class="tut-guide-body">${escapeHtml(bodyText)}</div>
      ${replyHtml}
    </div>
  `;
  }
  function renderDraftRibbon(st) {
    const me = localSide();
    const opp = remoteSide();
    const storyEp = getActiveStoryEpisode();
    const isFixedTut = Boolean(storyEp?.isFixedTutorial);
    const renderSlots = (side) => {
      const picks = st.picks[side];
      return [0, 1, 2].map((i) => {
        const cid = picks[i];
        if (!cid) {
          return `<div class="pick-slot">${i + 1}\u67A0</div>`;
        }
        const c = getCard(cid);
        const focused = ui.draftFocusId === cid ? "focused" : "";
        const enemyFixedCls = side === opp && storyEp && !isFixedTut ? "is-enemy-fixed" : "";
        const sideCls = side === opp ? "is-enemy-slot" : "is-player-slot";
        return `
          <div class="pick-slot filled ${sideCls} ${enemyFixedCls} ${c.threat ? "is-threat" : ""} ${focused}"
               data-action="inspect-pick" data-card-id="${cid}" title="${escapeHtml(c.name)}\u306E\u52B9\u679C\u3092\u898B\u308B">
            <img class="pick-slot-thumb" src="${c.artPath}" alt="${escapeHtml(c.name)}">
            <span class="pick-slot-name">${escapeHtml(c.name)}</span>
          </div>
        `;
      }).join("");
    };
    const oppShort = opponentShortLabel();
    const enemyLabel = storyEp ? isFixedTut ? `<span class="strip-hanko enemy">\u76F8\u624B</span><span>${escapeHtml(storyEp.opponentShort)} ${st.picks[opp].length}/3</span>` : `<span class="strip-hanko enemy">\u76F8\u624B</span><span>${escapeHtml(storyEp.opponentShort)} \u56FA\u5B9A ${st.picks[opp].length}/3</span>` : `<span class="strip-hanko enemy">\u76F8\u624B</span><span>${escapeHtml(oppShort)} ${st.picks[opp].length}/3</span>`;
    const selfTag = "\u3042\u306A\u305F";
    const playerLabel = `<span class="strip-hanko player">\u81EA\u5206</span><span>${escapeHtml(selfTag)} ${st.picks[me].length}/3</span>`;
    return `
    <div class="draft-ribbon">
      <div class="pick-strip enemy ${storyEp && !isFixedTut ? "is-story-fixed" : ""} ${st.pickTurn === opp ? "active-turn" : ""}">
        <div class="pick-strip-head">
          <span class="pick-strip-title">${enemyLabel}</span>
          <span>${st.battleFirst === opp ? "\u5148\u653B" : "\u5F8C\u653B"}</span>
        </div>
        <div class="pick-slots">${renderSlots(opp)}</div>
      </div>
      <div class="pick-strip player ${st.pickTurn === me ? "active-turn" : ""}">
        <div class="pick-strip-head">
          <span class="pick-strip-title">${playerLabel}</span>
          <span>${st.battleFirst === me ? "\u5148\u653B" : "\u5F8C\u653B"}</span>
        </div>
        <div class="pick-slots">${renderSlots(me)}</div>
      </div>
    </div>
  `;
  }
  function renderDraftPool(st) {
    const me = localSide();
    const opp = remoteSide();
    const justPicked = ui.animEvents.find((e) => e.type === "draft_pick");
    const storyEp = getActiveStoryEpisode();
    const isFixedTut = isEp1TutorialActive();
    const tutReading = isTutorialReadingDialogue();
    const tutDraftStep = isFixedTut && st.pickTurn === "A" && !tutReading ? getTutorialDraftStep(st) : null;
    const tutTargetCid = tutDraftStep?.side === "A" ? tutDraftStep.cardId : null;
    const cardsHtml = st.initialPool.map((cid) => {
      const c = getCard(cid);
      const owner = sidePickedOwner(st, cid);
      const isStoryEnemyFixed = !owner && Boolean(storyEp) && !isFixedTut && st.picks.B.includes(cid);
      const isFocused = ui.draftFocusId === cid;
      const isTutTarget = Boolean(tutTargetCid && cid === tutTargetCid && !owner);
      const isTutMasked = isFixedTut && !owner && (!tutTargetCid || cid !== tutTargetCid);
      const isRecommended = !isFixedTut && !owner && !!storyEp?.recommendedCards.includes(cid);
      const isJustStamped = justPicked && justPicked.type === "draft_pick" && justPicked.cardId === cid;
      const stampAnim = isJustStamped ? c.threat ? "threat-stamped" : "just-stamped" : "";
      const ownerCls = owner === me ? "picked picked-player" : owner === opp ? "picked picked-enemy" : isStoryEnemyFixed ? "is-story-enemy-fixed" : "";
      const stampHtml = owner ? `<div class="picked-stamp ${visualSideClass(owner)} ${stampAnim}">
             <span class="picked-stamp-mark">${owner === me ? "\u81EA\u5206" : "\u76F8\u624B"}</span>
           </div>` : isStoryEnemyFixed ? `<div class="picked-stamp side-B is-story-fixed-stamp">
               <span class="picked-stamp-mark">\u76F8\u624B</span>
             </div>` : "";
      const tutCls = isTutTarget ? "tut-target-card" : isTutMasked ? "tut-masked" : "";
      return `
        <div class="draft-card ${c.threat ? "is-threat" : ""} ${ownerCls} ${isFocused ? "focused" : ""} ${isRecommended ? "is-story-rec" : ""} ${tutCls}"
             data-action="focus-draft-card" data-card-id="${cid}">
          <div class="draft-card-top">
            <div class="draft-art-window">
              <img src="${c.artPath}" alt="${escapeHtml(c.name)}">
            </div>
            <div class="draft-card-meta">
              <div class="draft-card-stats">
                <span class="hp-badge"><span class="hp-heart">\u2665</span>${c.hp}</span>
                ${renderMoveDotsSVG(c.move, "move-dots")}
              </div>
              ${isTutTarget ? '<span class="tut-pick-badge">\u3053\u3053\u3092\u9078\u629E</span>' : c.threat ? '<span class="threat-stamp-mini">\u8981\u6CE8\u610F</span>' : isRecommended ? '<span class="story-rec-tag">\u63A8\u5968</span>' : ""}
            </div>
          </div>
          <div class="draft-card-name">${escapeHtml(c.name)}</div>
          <div class="draft-card-text">${escapeHtml(c.text)}</div>
          ${stampHtml}
        </div>
      `;
    }).join("");
    return `<div class="draft-pool ${isFixedTut && tutReading ? "tut-reading-lock" : ""}">${cardsHtml}</div>`;
  }
  function renderPieceHtml(cardId, side, opts) {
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
      let segCls = "hp-seg";
      if (predDmg > 0 && idx <= curHp && idx > hpAfterDmg) {
        segCls += " is-will-lose";
      } else if (predHeal > 0 && idx > curHp && idx <= hpAfterHeal) {
        segCls += " is-will-heal";
      } else if (idx <= curHp) {
        segCls += ` is-filled is-${hpState}`;
      } else {
        segCls += " is-empty";
      }
      return `<span class="${segCls}"></span>`;
    }).join("");
    const badges = [];
    if (opts.isCurry) badges.push('<span class="s-badge curry-badge">\u30AB\u30EC\u30FC</span>');
    if (opts.chougouReady && !opts.isCurry) badges.push('<span class="s-badge chougou-ready">\u8ABF</span>');
    if (opts.nextAtkBonus && opts.nextAtkBonus > 0) badges.push(`<span class="s-badge atk-buff">\u653B+${opts.nextAtkBonus}</span>`);
    if (opts.comboRole === "chance") badges.push('<span class="s-badge combo-target-chance">\u9023\u6A19\u7684</span>');
    else if (opts.comboRole === "danger") badges.push('<span class="s-badge combo-target-danger">\u9023\u8B66\u6212</span>');
    else if (opts.comboRole === "blocked") badges.push('<span class="s-badge combo-target-blocked">\u9023\u5C01</span>');
    if (opts.charged) badges.push('<span class="s-badge charged">\u6E9C</span>');
    if (opts.sealed && opts.sealed > 0) badges.push('<span class="s-badge sealed">\u5C01</span>');
    if (opts.buffSealed && opts.buffSealed > 0) badges.push('<span class="s-badge buff-sealed">\u7121</span>');
    if (opts.moveLock && opts.moveLock > 0) badges.push('<span class="s-badge locked">\u7E1B</span>');
    if (cardId === "sasaki" && opts.centerCount && opts.centerCount > 0) {
      const dots = "\u25CF".repeat(opts.centerCount) + "\u25CB".repeat(Math.max(0, 3 - opts.centerCount));
      badges.push(`<span class="s-badge sasaki-cnt">${dots}</span>`);
    }
    const dataAttrs = [
      opts.uid ? `data-uid="${opts.uid}"` : "",
      opts.draggableSlot !== void 0 ? `data-drag-slot="${opts.draggableSlot}" data-drag-card="${cardId}"` : ""
    ].filter(Boolean).join(" ");
    const sideCls = visualSideClass(side);
    return `
    <div class="piece-wrap ${sideCls} ${opts.selected ? "selected" : ""} ${opts.isThreatInspected ? "is-enemy-threat-focus" : ""} ${opts.animCls || ""} ${opts.isDefeatedGhost ? "is-defeated-ghost" : ""}" ${dataAttrs}>
      <div class="piece ${sideCls} ${c.threat ? "is-threat" : ""} ${opts.isCurry ? "is-curry" : ""} hp-state-${hpState}" data-shape="${shape}" data-card-id="${cardId}" aria-label="${escapeHtml(displayName)} HP ${curHp}/${maxHp}">
        <span class="piece-dir-tip" aria-hidden="true"></span>
        <div class="piece-art"><img src="${displayArt}" alt="${escapeHtml(displayName)}"></div>
        <div class="piece-hp-row">
          <span class="piece-hp is-${hpState}"><span class="piece-hp-heart">\u2665</span>${curHp}</span>
          <div class="piece-hp-bar is-${hpState} ${predDmg > 0 ? "has-pred-dmg" : ""}" aria-hidden="true">${hpSegmentsHtml}</div>
        </div>
      </div>
      ${badges.length ? `<div class="status-badges">${badges.join("")}</div>` : ""}
      ${opts.isDefeatedGhost ? '<div class="defeated-stamp"><span class="defeated-stamp-mark">\u7834</span></div>' : ""}
      ${opts.popHtml || ""}
    </div>
  `;
  }
  function getActiveButtonLabel(u, st) {
    const chougou = st ? isChougouActive(st, u) : false;
    const comboReady = st && isComboCard(u.cardId) ? aliveUnits(st, otherSide(u.side)).some((f) => isComboTriggered(st, u, f)) : false;
    switch (u.cardId) {
      case "ham":
        return u.charged ? "\u767A\u52D5(3)" : "\u30C1\u30E3\u30FC\u30B8\u767A\u52D5";
      case "ori":
      case "school_corridor":
        return "\u7F60\u8A2D\u7F6E";
      case "neko":
      case "empty_retort":
      case "misunderstood_okizeme":
        return "\u7A81\u9032";
      case "doctor":
      case "coin_stack_spectator":
        return "\u56DE\u5FA9";
      case "sweet_lassi":
        return chougou ? "\u652F\u63F4(\u8ABF\u5408)" : "\u652F\u63F4";
      case "nafuda":
      case "lever_mash_time":
        return "\u5165\u66FF";
      case "turmeric_rice":
        return u.isCurry ? "\u767A\u52D5" : chougou ? "\u5909\u8EAB(\u8ABF\u5408)" : "\u767A\u52D5";
      case "spicy_thali":
        return chougou ? "\u6A2A\u5217(\u8ABF\u5408)" : "\u767A\u52D5";
      default:
        if (comboReady) return "\u767A\u52D5(\u9023\u7E4B)";
        return isChougouCard(u.cardId) && chougou ? "\u767A\u52D5(\u8ABF\u5408)" : "\u767A\u52D5";
    }
  }
  function getActiveRangeAndReason(st, u, actives) {
    const rangeCells = /* @__PURE__ */ new Set();
    const addCell = (x, y) => {
      if (inBoard(x, y)) rangeCells.add(`${x},${y}`);
    };
    if (u.sealed > 0) {
      return { rangeCells, disabledReason: "\u52B9\u679C\u5C01\u3058\u4E2D\uFF08\u3053\u306E\u624B\u756A\u306F\u767A\u52D5\u4E0D\u53EF\uFF09" };
    }
    const foes = aliveUnits(st, otherSide(u.side));
    const allies = aliveUnits(st, u.side);
    const fc = frontCell(u);
    switch (u.cardId) {
      case "maap":
      case "soutou":
      case "kekkai":
      case "celebu":
      case "taakaku":
      case "dangan": {
        addCell(fc.x, fc.y);
        if (actives.length === 0) {
          if (!inBoard(fc.x, fc.y)) return { rangeCells, disabledReason: "\u76E4\u7AEF\u306E\u305F\u3081\u524D\u30DE\u30B9\u306A\u3057" };
          const frontU = unitAt(st, fc.x, fc.y);
          if (frontU && frontU.side === u.side) return { rangeCells, disabledReason: "\u524D\u306B\u5473\u65B9\u304C\u3044\u308B\uFF08\u6575\u306A\u3057\uFF09" };
          return { rangeCells, disabledReason: "\u524D1\u30DE\u30B9\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "turmeric_rice": {
        if (u.isCurry) {
          for (let y = 0; y < BOARD_H; y++) {
            for (let x = 0; x < BOARD_W; x++) {
              const d = manhattan(u, { x, y });
              if (d >= 1 && d <= 2) addCell(x, y);
            }
          }
          if (actives.length === 0) {
            return { rangeCells, disabledReason: "2\u30DE\u30B9\u4EE5\u5185\u306B\u6575\u306A\u3057" };
          }
          return { rangeCells, disabledReason: null };
        }
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ]) {
          addCell(u.x + dx, u.y + dy);
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u96A3\u63A5\u30DE\u30B9\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "sasaki":
      case "sokudo":
      case "karaage":
      case "hard_rice":
      case "turmeric":
      case "jab_spam_man": {
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1]
        ]) {
          addCell(u.x + dx, u.y + dy);
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u96A3\u63A5\u30DE\u30B9\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "ham": {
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
            disabledReason: hasCloseFoe ? "\u5C04\u7A0B\u5916\uFF08\u8DDD\u96E23\u301C4\u306B\u6575\u306A\u3057\u30FB\u81F3\u8FD1\u306F\u6B7B\u89D2\uFF09" : "\u8DDD\u96E23\u301C4\u306B\u6575\u306A\u3057"
          };
        }
        return { rangeCells, disabledReason: null };
      }
      case "wani":
      case "free_naan": {
        for (let y = 0; y < BOARD_H; y++) {
          if (y !== u.y) addCell(u.x, y);
        }
        for (const dx of [-1, 1]) {
          addCell(u.x + dx, u.y);
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u540C\u5217\u307E\u305F\u306F\u96A3\u63A5\u30DE\u30B9\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "corner_freeze": {
        for (const dy of [-2, -1, 1, 2]) {
          addCell(u.x, u.y + dy);
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u540C\u52172\u30DE\u30B9\u4EE5\u5185\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "kisei":
      case "spicy_thali":
      case "fukujinzuke":
      case "rakkyo":
      case "water_drinker":
      case "instant_coffee":
      case "big_naan":
      case "garam_masala":
      case "spice_100":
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
      case "chair_scrape_sound": {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            const d = manhattan(u, { x, y });
            if (d >= 1 && d <= 2) addCell(x, y);
          }
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "2\u30DE\u30B9\u4EE5\u5185\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "neko":
      case "empty_retort":
      case "misunderstood_okizeme": {
        for (const d of moveDestinations(st, u)) {
          addCell(d.x, d.y);
        }
        if (actives.length === 0) {
          if (u.moveLock > 0) return { rangeCells, disabledReason: "\u79FB\u52D5\u4E0D\u53EF\uFF08\u7E1B\uFF09\u306E\u305F\u3081\u7A81\u9032\u4E0D\u53EF" };
          if (moveDestinations(st, u).length === 0) {
            return { rangeCells, disabledReason: "\u79FB\u52D5\u5148\u304C\u306A\u304F\u7A81\u9032\u4E0D\u53EF" };
          }
          return { rangeCells, disabledReason: "\u79FB\u52D5\u5148\u306B\u96A3\u63A5\u3059\u308B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "uyu":
      case "bad_footsies": {
        for (const dx of [-2, 2]) {
          addCell(u.x + dx, u.y + 2 * frontDir(u.side));
        }
        if (actives.length === 0) {
          if (rangeCells.size === 0) return { rangeCells, disabledReason: "\u659C\u3081\u524D2\u30DE\u30B9\u304C\u76E4\u5916" };
          return { rangeCells, disabledReason: "\u659C\u3081\u524D2\u30DE\u30B9\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "nafuda": {
        for (const other of aliveUnits(st).filter((o) => o.uid !== u.uid)) {
          addCell(other.x, other.y);
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u5165\u308C\u66FF\u3048\u308B\u4ED6\u306E\u99D2\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "lever_mash_time": {
        const otherAllies = allies.filter((a) => a.uid !== u.uid);
        for (const a of otherAllies) addCell(a.x, a.y);
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u5165\u308C\u66FF\u3048\u308B\u5473\u65B9\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "ori":
      case "school_corridor": {
        for (let y = 0; y < BOARD_H; y++) {
          for (let x = 0; x < BOARD_W; x++) {
            if (!unitAt(st, x, y) && !st.traps.some((t) => t.x === x && t.y === y)) {
              addCell(x, y);
            }
          }
        }
        if (actives.length === 0) {
          return { rangeCells, disabledReason: "\u7F60\u3092\u7F6E\u3051\u308B\u7A7A\u304D\u30DE\u30B9\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "doctor":
      case "coin_stack_spectator": {
        const otherAllies = allies.filter((a) => a.uid !== u.uid);
        for (const a of otherAllies) addCell(a.x, a.y);
        if (actives.length === 0) {
          if (otherAllies.length === 0) return { rangeCells, disabledReason: "\u4ED6\u306B\u56DE\u5FA9\u3067\u304D\u308B\u5473\u65B9\u306A\u3057" };
          return { rangeCells, disabledReason: "\u5473\u65B9\u306F\u5168\u54E1HP\u6E80\u30BF\u30F3" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "sweet_lassi": {
        const otherAllies = allies.filter((a) => a.uid !== u.uid);
        for (const a of otherAllies) addCell(a.x, a.y);
        if (actives.length === 0) {
          if (otherAllies.length === 0) return { rangeCells, disabledReason: "\u4ED6\u306B\u652F\u63F4\u3067\u304D\u308B\u5473\u65B9\u306A\u3057" };
          return { rangeCells, disabledReason: "\u5473\u65B9\u306F\u5168\u54E1HP\u6E80\u30BF\u30F3\u30FB\u5F37\u5316\u6E08" };
        }
        return { rangeCells, disabledReason: null };
      }
      case "ishi":
      case "second_day_pot":
      case "wrong_ratio":
      case "burnt_onion":
      case "cabinet_ashtray": {
        for (const dist of [1, 2]) {
          addCell(u.x, u.y + dist * frontDir(u.side));
        }
        if (actives.length === 0) {
          if (rangeCells.size === 0) return { rangeCells, disabledReason: "\u524D\u65B9\u306B\u30DE\u30B9\u306A\u3057" };
          return { rangeCells, disabledReason: "\u540C\u52172\u30DE\u30B9\u524D\u307E\u3067\u306B\u6575\u306A\u3057" };
        }
        return { rangeCells, disabledReason: null };
      }
      default:
        return { rangeCells, disabledReason: actives.length === 0 ? "\u767A\u52D5\u5BFE\u8C61\u306A\u3057" : null };
    }
  }
  function getSelectedUnitHighlights(st) {
    const moveCells = /* @__PURE__ */ new Map();
    const activeCells = /* @__PURE__ */ new Map();
    const healCells = /* @__PURE__ */ new Map();
    const predictions = /* @__PURE__ */ new Map();
    const nekoMultiDestCells = /* @__PURE__ */ new Map();
    const nekoDirectEnemyCells = /* @__PURE__ */ new Map();
    const directActives = [];
    const empty = {
      unit: null,
      moveCells,
      rangeCells: /* @__PURE__ */ new Set(),
      blindSpotCells: /* @__PURE__ */ new Set(),
      passiveCells: /* @__PURE__ */ new Set(),
      rushStrikeCells: /* @__PURE__ */ new Set(),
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
      activeButtonLabel: "\u767A\u52D5",
      activeGuideText: null
    };
    const me = localSide();
    if (st.phase !== "battle" || st.turnSide !== me || !ui.selectedUnitUid) {
      return empty;
    }
    const u = st.units.find((x) => x.uid === ui.selectedUnitUid && x.hp > 0 && x.side === me);
    if (!u) {
      return empty;
    }
    if (isEp1TutorialActive()) {
      const guide = getTutorialPlayerBattleGuide(st);
      if (!guide || !guide.actorUid || guide.actorUid !== u.uid) {
        return empty;
      }
      const gAct = guide.action;
      if (gAct.type === "MOVE") {
        const key = `${gAct.x},${gAct.y}`;
        moveCells.set(key, gAct);
        return {
          unit: u,
          moveCells,
          rangeCells: /* @__PURE__ */ new Set(),
          blindSpotCells: /* @__PURE__ */ new Set(),
          passiveCells: /* @__PURE__ */ new Set(),
          rushStrikeCells: /* @__PURE__ */ new Set(),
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
          activeDisabledReason: "\u3053\u306E\u624B\u756A\u306F\u79FB\u52D5\u3092\u884C\u3044\u307E\u3059",
          activeButtonLabel: getActiveButtonLabel(u),
          activeGuideText: guide.step.actionHint ?? "\u5149\u308B\u30DE\u30B9\u3078\u79FB\u52D5"
        };
      }
      if (gAct.type === "ACTIVE") {
        const key = `${guide.step.targetX},${guide.step.targetY}`;
        activeCells.set(key, gAct);
        directActives.push(gAct);
        const pred = predictActionOnCell(st, u, gAct, guide.step.targetX, guide.step.targetY);
        if (pred) predictions.set(key, pred);
        return {
          unit: u,
          moveCells,
          rangeCells: /* @__PURE__ */ new Set([key]),
          blindSpotCells: /* @__PURE__ */ new Set(),
          passiveCells: /* @__PURE__ */ new Set(),
          rushStrikeCells: /* @__PURE__ */ new Set(),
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
          moveDisabledReason: "\u79FB\u52D5",
          canActivate: true,
          activeDisabledReason: null,
          activeButtonLabel: getActiveButtonLabel(u),
          activeGuideText: guide.step.actionHint ?? "\u5149\u308B\u5BFE\u8C61\u3092\u30BF\u30C3\u30D7\u3067\u767A\u52D5"
        };
      }
      return empty;
    }
    const card = getCard(u.cardId);
    const acts = getUnitActions(st, u);
    const moves = acts.filter((a) => a.type === "MOVE");
    const actives = acts.filter((a) => a.type === "ACTIVE");
    const canMove = moves.length > 0;
    const moveDisabledReason = card.move === "none" ? "\u79FB\u52D5\u306A\u3057" : u.moveLock > 0 ? "\u7E1B\u30FB\u79FB\u52D5\u4E0D\u53EF" : moves.length === 0 ? "\u79FB\u52D5\u5148\u306A\u3057" : null;
    const canActivate = actives.length > 0;
    const { rangeCells, disabledReason: activeDisabledReason } = getActiveRangeAndReason(st, u, actives);
    const geom = u.sealed > 0 ? {
      blindSpotCells: /* @__PURE__ */ new Set(),
      passiveCells: /* @__PURE__ */ new Set(),
      rushStrikeCells: /* @__PURE__ */ new Set(),
      shapeKind: null,
      shapeLabel: null
    } : getUnitRangeGeometry(st, u);
    const isDualModeCard = isTrapCard(u.cardId) || isRushCard(u.cardId);
    const hasMoveAndEmptyActive = isDualModeCard && canActivate;
    if (ui.actionSubMode === "move") {
      for (const m of moves) {
        if (m.type === "MOVE") moveCells.set(`${m.x},${m.y}`, m);
      }
    }
    let selfActive = null;
    if (isRushCard(u.cardId)) {
      if (ui.actionSubMode === "active" && canActivate) {
        if (ui.nekoRushDest) {
          const dest = ui.nekoRushDest;
          for (const a of actives) {
            if (a.type !== "ACTIVE" || a.x !== dest.x || a.y !== dest.y || !a.targetUid) continue;
            const targetUnit = st.units.find((t) => t.uid === a.targetUid && t.hp > 0);
            if (targetUnit) {
              activeCells.set(`${targetUnit.x},${targetUnit.y}`, a);
              directActives.push(a);
            }
          }
        } else {
          const byDest = /* @__PURE__ */ new Map();
          const byEnemy = /* @__PURE__ */ new Map();
          for (const a of actives) {
            if (a.type !== "ACTIVE" || a.x === void 0 || a.y === void 0) continue;
            directActives.push(a);
            const dk = `${a.x},${a.y}`;
            if (!byDest.has(dk)) byDest.set(dk, []);
            byDest.get(dk).push(a);
            if (a.targetUid) {
              const enemy = st.units.find((t) => t.uid === a.targetUid && t.hp > 0);
              if (enemy) {
                const ek = `${enemy.x},${enemy.y}`;
                if (!byEnemy.has(ek)) byEnemy.set(ek, []);
                byEnemy.get(ek).push(a);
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
            if (a.type !== "ACTIVE" || a.x !== dest.x || a.y !== dest.y || !a.secondaryTargetUid) continue;
            const foe = st.units.find((t) => t.uid === a.secondaryTargetUid && t.hp > 0);
            if (foe) {
              activeCells.set(`${foe.x},${foe.y}`, a);
              directActives.push(a);
            }
          }
        } else {
          const byAllyCell = /* @__PURE__ */ new Map();
          for (const a of actives) {
            if (a.type !== "ACTIVE" || a.x === void 0 || a.y === void 0) continue;
            directActives.push(a);
            const ak = `${a.x},${a.y}`;
            if (!byAllyCell.has(ak)) byAllyCell.set(ak, []);
            byAllyCell.get(ak).push(a);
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
        if (a.type !== "ACTIVE") continue;
        if (u.cardId === "ham" && !u.charged || u.cardId === "turmeric_rice" && !u.isCurry && !a.targetUid) {
          selfActive = a;
          directActives.push(a);
          continue;
        }
        if (isTrapCard(u.cardId)) {
          if (ui.actionSubMode === "active" && a.x !== void 0 && a.y !== void 0) {
            activeCells.set(`${a.x},${a.y}`, a);
          }
          continue;
        }
        if (a.x !== void 0 && a.y !== void 0) {
          const targetUnit = a.targetUid ? st.units.find((t) => t.uid === a.targetUid) : void 0;
          if (targetUnit && targetUnit.side === u.side) {
            healCells.set(`${a.x},${a.y}`, a);
          } else {
            activeCells.set(`${a.x},${a.y}`, a);
          }
        }
        directActives.push(a);
      }
    }
    let activeGuideText = null;
    if (!canActivate) {
      activeGuideText = activeDisabledReason;
    } else if (u.cardId === "ham" && !u.charged) {
      activeGuideText = "\u672A\u30C1\u30E3\u30FC\u30B8\uFF1A\u62BC\u3057\u3066\u6E9C\u3081\uFF08\u6B21\u624B\u756A3\u30C0\u30E1\uFF09";
    } else if (selfActive && u.cardId === "turmeric_rice") {
      activeGuideText = "\u8ABF\u5408\u53EF\u80FD\uFF1A\u62BC\u3057\u3066\u5373\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB\uFF08HP+2\u30FB2\u30DE\u30B92/\u96A3\u63A53\u30C0\u30E1\uFF09";
    } else if (ui.actionSubMode === "active") {
      if (isRushCard(u.cardId)) {
        activeGuideText = ui.nekoRushDest ? "\u653B\u6483\u3059\u308B\u6575\u3092\u30BF\u30C3\u30D7\u3067\u7A81\u9032\u767A\u52D5" : "\u5149\u308B\u7A81\u9032\u5148\uFF08\u307E\u305F\u306F\u6575\uFF09\u3092\u30BF\u30C3\u30D7";
      } else if (isTrapCard(u.cardId)) {
        activeGuideText = "\u7F60\u3092\u7F6E\u304F\u7A7A\u304D\u30DE\u30B9\u3092\u30BF\u30C3\u30D7";
      } else if (u.cardId === "sweet_lassi") {
        activeGuideText = "\u56DE\u5FA9\u30FB\u653B\u6483\u5F37\u5316\u3059\u308B\u5473\u65B9\u3092\u30BF\u30C3\u30D7";
      } else if (u.cardId === "doctor" || u.cardId === "coin_stack_spectator") {
        activeGuideText = "\u56DE\u5FA9\u3059\u308B\u5473\u65B9\u3092\u30BF\u30C3\u30D7";
      } else if (u.cardId === "nafuda") {
        activeGuideText = "\u5165\u308C\u66FF\u3048\u308B\u99D2\u3092\u30BF\u30C3\u30D7";
      } else if (u.cardId === "lever_mash_time") {
        activeGuideText = ui.nekoRushDest ? "\u5165\u66FF\u5F8C\u306B1\u30C0\u30E1\u3092\u4E0E\u3048\u308B\u6575\u3092\u30BF\u30C3\u30D7" : "\u4F4D\u7F6E\u3092\u5165\u308C\u66FF\u3048\u308B\u5473\u65B9\u3092\u30BF\u30C3\u30D7";
      } else if (u.cardId === "ham") {
        activeGuideText = "\u8DDD\u96E23\u301C4\u306E\u6575\u3092\u30BF\u30C3\u30D7\u30673\u30C0\u30E1";
      } else if (u.cardId === "spicy_thali" && isChougouActive(st, u)) {
        activeGuideText = "2\u30DE\u30B9\u4EE5\u5185\u306E\u6575\u3092\u30BF\u30C3\u30D7\u3067\u6A2A\u5217\u713C\u304D\u767A\u52D5";
      } else if (u.cardId === "turmeric_rice" && !u.isCurry && isChougouActive(st, u)) {
        activeGuideText = "\u96A3\u63A5\u3059\u308B\u6575\u3092\u30BF\u30C3\u30D7\u3067\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB";
      } else {
        activeGuideText = "\u5149\u308B\u5BFE\u8C61\u3092\u30BF\u30C3\u30D7\u3067\u767A\u52D5";
      }
    }
    for (const [k, act] of activeCells.entries()) {
      const [tx, ty] = k.split(",").map(Number);
      const pred = predictActionOnCell(st, u, act, tx, ty);
      if (pred) predictions.set(k, pred);
    }
    for (const [k, act] of healCells.entries()) {
      const [tx, ty] = k.split(",").map(Number);
      const pred = predictActionOnCell(st, u, act, tx, ty);
      if (pred) predictions.set(k, pred);
    }
    for (const [k, act] of nekoDirectEnemyCells.entries()) {
      const [tx, ty] = k.split(",").map(Number);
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
      activeGuideText
    };
  }
  function renderPieceActionDock(hl) {
    const u = hl.unit;
    if (!u) return "";
    const flipped = localSide() === "B";
    const vx = flipped ? BOARD_W - 1 - u.x : u.x;
    const vy = flipped ? BOARD_H - 1 - u.y : u.y;
    const aboveDy = flipped ? 1 : -1;
    const belowDy = flipped ? -1 : 1;
    const aboveKey = `${u.x},${u.y + aboveDy}`;
    const belowKey = `${u.x},${u.y + belowDy}`;
    const isTargetKey = (k) => hl.activeCells.has(k) || hl.healCells.has(k) || hl.nekoMultiDestCells.has(k) || hl.nekoDirectEnemyCells.has(k);
    const aboveIsTarget = vy > 0 && isTargetKey(aboveKey);
    const belowIsTarget = vy < BOARD_H - 1 && isTargetKey(belowKey);
    const aboveIsMove = vy > 0 && hl.moveCells.has(aboveKey);
    const belowIsMove = vy < BOARD_H - 1 && hl.moveCells.has(belowKey);
    let posClass = "pos-above";
    let posStyle = "";
    if (vy === 0) {
      if (!belowIsTarget && !belowIsMove) {
        posClass = "pos-below";
        posStyle = `top: calc(20% + 4px);`;
      } else {
        posClass = "pos-inset-top";
        posStyle = `top: 3px;`;
      }
    } else if (vy === BOARD_H - 1) {
      if (!aboveIsTarget && !aboveIsMove) {
        posClass = "pos-above";
        posStyle = `bottom: calc(20% + 4px);`;
      } else {
        posClass = "pos-inset-bottom";
        posStyle = `bottom: 3px;`;
      }
    } else if (aboveIsTarget && belowIsTarget) {
      posClass = "pos-inset-bottom";
      posStyle = `bottom: calc(${(4 - vy) * 20}% + 2px);`;
    } else {
      const aboveScore = (aboveIsTarget ? -100 : 0) + (aboveIsMove ? -20 : 0) + 2;
      const belowScore = (belowIsTarget ? -100 : 0) + (belowIsMove ? -20 : 0);
      if (aboveScore >= belowScore) {
        posClass = "pos-above";
        posStyle = `bottom: calc(${(5 - vy) * 20}% + 4px);`;
      } else {
        posClass = "pos-below";
        posStyle = `top: calc(${(vy + 1) * 20}% + 4px);`;
      }
    }
    const colClass = `dock-col-${vx}`;
    const isMoveActive = ui.actionSubMode === "move" && hl.canMove;
    const isActiveSelected = ui.actionSubMode === "active" && hl.canActivate;
    const isSelfReady = Boolean(hl.selfActive);
    const moveLabel = hl.canMove ? "\u79FB\u52D5" : hl.moveDisabledReason || "\u79FB\u52D5\u4E0D\u53EF";
    const activeBtnCls = [
      "piece-dock-btn",
      "btn-dock-active",
      isActiveSelected || isSelfReady ? "is-on" : "",
      !hl.canActivate ? "is-disabled" : "is-ready"
    ].filter(Boolean).join(" ");
    const moveBtnCls = [
      "piece-dock-btn",
      "btn-dock-move",
      isMoveActive ? "is-on" : "",
      !hl.canMove ? "is-disabled" : ""
    ].filter(Boolean).join(" ");
    const reasonHtml = hl.activeGuideText ? `<div class="piece-dock-reason ${!hl.canActivate ? "is-blocked" : isSelfReady ? "is-charge" : "is-guide"}">${escapeHtml(hl.activeGuideText)}</div>` : "";
    return `
    <div class="piece-action-dock ${posClass} ${colClass}" style="${posStyle}" data-stop-prop="1" role="toolbar" aria-label="\u99D2\u306E\u884C\u52D5\u5207\u66FF">
      <div class="piece-dock-btns">
        <button type="button" class="${moveBtnCls}" data-action="dock-mode-move" ${hl.canMove ? "" : "disabled"}>
          ${escapeHtml(moveLabel)}
        </button>
        <button type="button" class="${activeBtnCls}" data-action="dock-mode-active" ${hl.canActivate ? "" : "disabled"}>
          ${escapeHtml(hl.activeButtonLabel)}
        </button>
      </div>
      ${reasonHtml}
    </div>
  `;
  }
  function renderReserveBar(st, side) {
    const me = localSide();
    const isOpponent = side !== me;
    const isPlacePhase = st.phase === "place";
    const reserveId = st.reserve[side];
    const oppShort = opponentShortLabel();
    if (isOpponent) {
      if (isPlacePhase && !reserveId) {
        return `
        <div class="reserve-bar side-B is-place-wait">
          <span class="reserve-bar-note">\u6575\u9663\uFF08${escapeHtml(oppShort)}\uFF09\uFF1A\u521D\u671F\u914D\u7F6E2\u4F53\uFF0B\u63A7\u30481\u4F53</span>
        </div>
      `;
      }
      const aliveCount2 = aliveUnits(st, side).length;
      if (!reserveId) {
        return `
        <div class="reserve-bar side-B">
          <span class="reserve-bar-note">\u6575\u76E4\u9762 ${aliveCount2}\u4F53</span>
          <div class="reserve-slot side-B is-empty" data-reserve-side="${side}" data-reserve-state="deployed">
            <span class="reserve-slot-tag">\u6575\u63A7\u3048</span>
            <span class="reserve-empty-text">\u51FA\u6483\u6E08</span>
          </div>
        </div>
      `;
      }
      const c2 = getCard(reserveId);
      const isInspected2 = ui.inspectedReserveSide === side && ui.inspectedCardId === reserveId;
      return `
      <div class="reserve-bar side-B">
        <span class="reserve-bar-note">${isPlacePhase ? `${escapeHtml(oppShort)} \u914D\u7F6E\u6E08` : `\u6575\u76E4\u9762 ${aliveCount2}\u4F53`}</span>
        <button type="button"
                class="reserve-slot side-B ${c2.threat ? "is-threat" : ""} ${isInspected2 ? "is-inspected" : ""}"
                data-action="inspect-reserve"
                data-side="${side}"
                data-card-id="${c2.id}"
                data-reserve-side="${side}"
                data-reserve-state="ready"
                title="\u30BF\u30C3\u30D7\u3067\u6575\u306E\u63A7\u3048\u80FD\u529B\u3092\u78BA\u8A8D">
          <span class="reserve-slot-tag">\u6575\u63A7\u3048</span>
          <img class="reserve-slot-art" src="${c2.artPath}" alt="${escapeHtml(c2.name)}">
          <span class="reserve-slot-name">${escapeHtml(c2.name)}</span>
          <span class="reserve-slot-hp">\u2665${c2.hp}</span>
        </button>
      </div>
    `;
    }
    if (isPlacePhase) return "";
    const aliveCount = aliveUnits(st, me).length;
    if (!reserveId) {
      return `
      <div class="reserve-bar side-A">
        <div class="reserve-slot side-A is-empty" data-reserve-side="${me}" data-reserve-state="deployed">
          <span class="reserve-slot-tag">\u81EA\u63A7\u3048</span>
          <span class="reserve-empty-text">\u51FA\u6483\u6E08</span>
        </div>
        <span class="reserve-bar-note">\u81EA\u76E4\u9762 ${aliveCount}\u4F53</span>
      </div>
    `;
    }
    const c = getCard(reserveId);
    const isMyTurn = st.phase === "battle" && st.turnSide === me;
    const deployDests = isMyTurn ? getDeployDestinations(st, me) : [];
    const canDeployNow = isMyTurn && deployDests.length > 0;
    const isBlockedFull = isMyTurn && deployDests.length === 0;
    const isActiveDeploy = ui.deployMode && canDeployNow;
    const isInspected = ui.inspectedReserveSide === me && ui.inspectedCardId === reserveId;
    const isFixedTut = isEp1TutorialActive();
    const tutGuide = isFixedTut ? getTutorialPlayerBattleGuide(st) : null;
    const isTutReserveTarget = Boolean(
      isFixedTut && st.phase === "battle" && st.turnSide === "A" && !isTutorialReadingDialogue() && tutGuide?.step.kind === "DEPLOY" && !ui.deployMode
    );
    const isTutReserveMasked = Boolean(
      isFixedTut && st.phase === "battle" && st.turnSide === "A" && (isTutorialReadingDialogue() || tutGuide && tutGuide.step.kind !== "DEPLOY")
    );
    const statusPill = isActiveDeploy ? '<span class="reserve-state-pill is-deploying">\u51FA\u6483\u5148\u9078\u629E</span>' : canDeployNow ? '<span class="reserve-state-pill is-ready">\u51FA\u6483\u53EF</span>' : isBlockedFull ? '<span class="reserve-state-pill is-blocked">\u6700\u5F8C\u5217\u6E80\u54E1</span>' : '<span class="reserve-state-pill is-idle">\u63A7\u3048</span>';
    const noteText = aliveCount === 1 && st.phase === "battle" ? "\u26A0\u76E4\u97621\u4F53\u30FB\u5168\u6EC5\u3067\u6557\u5317\uFF01" : isActiveDeploy ? "\u9752\u7DD1\u30DE\u30B9\u3092\u30BF\u30C3\u30D7\u3067\u51FA\u6483" : `\u81EA\u76E4\u9762 ${aliveCount}\u4F53`;
    return `
    <div class="reserve-bar side-A">
      <button type="button"
              class="reserve-slot side-A ${c.threat ? "is-threat" : ""} ${canDeployNow ? "can-deploy" : ""} ${isActiveDeploy ? "is-deploy-mode" : ""} ${isBlockedFull ? "is-blocked" : ""} ${isInspected ? "is-inspected" : ""} ${isTutReserveTarget ? "tut-target-reserve" : ""} ${isTutReserveMasked ? "tut-masked" : ""}"
              data-action="tap-own-reserve"
              data-card-id="${c.id}"
              data-reserve-side="${me}"
              data-reserve-state="${canDeployNow ? "ready" : isBlockedFull ? "blocked" : "waiting"}"
              title="\u30BF\u30C3\u30D7\u3067\u80FD\u529B\u78BA\u8A8D\u30FB\u81EA\u624B\u756A\u306A\u3089\u51FA\u6483\u5148\u3092\u8868\u793A">
        <span class="reserve-slot-tag">\u81EA\u63A7\u3048</span>
        <img class="reserve-slot-art" src="${c.artPath}" alt="${escapeHtml(c.name)}">
        <span class="reserve-slot-name">${escapeHtml(c.name)}</span>
        <span class="reserve-slot-hp">\u2665${c.hp}</span>
        ${statusPill}
      </button>
      <span class="reserve-bar-note ${aliveCount === 1 && st.phase === "battle" ? "is-danger" : ""}">${escapeHtml(noteText)}</span>
    </div>
  `;
  }
  function renderBoard(st) {
    const me = localSide();
    const opp = remoteSide();
    const flipped = me === "B";
    const hl = getSelectedUnitHighlights(st);
    const erosionExpanded = ui.animEvents.some((e) => e.type === "erosion_expand");
    const isFixedTut = isEp1TutorialActive();
    const tutReading = isTutorialReadingDialogue();
    const tutPlaceSub = isFixedTut ? getTutorialPlacementSubstep() : null;
    const tutBattleGuide = isFixedTut ? getTutorialPlayerBattleGuide(st) : null;
    const inspectedEnemyUnit = st.phase === "battle" && !hl.unit && !isFixedTut && ui.inspectedUnitUid ? st.units.find((u) => u.uid === ui.inspectedUnitUid && u.hp > 0 && u.side === opp) : void 0;
    const enemyThreat = inspectedEnemyUnit ? getEnemyThreatOverlay(st, inspectedEnemyUnit) : null;
    const comboPressures = st.phase === "battle" && !isFixedTut ? getBoardComboPressures(st) : [];
    const comboTargetByUid = /* @__PURE__ */ new Map();
    const comboThreatZoneCells = /* @__PURE__ */ new Set();
    for (const p of comboPressures) {
      comboTargetByUid.set(p.target.uid, p);
      if (!p.blockedByCrow && p.target.side === me && p.immediateChasers.length > 0) {
        for (const ch of p.immediateChasers) {
          const g = getUnitRangeGeometry(st, ch.unit);
          for (const rk of g.rangeCells) comboThreatZoneCells.add(rk);
        }
      }
    }
    const selectedUnitComboDanger = hl.unit && comboTargetByUid.has(hl.unit.uid) ? (() => {
      const p = comboTargetByUid.get(hl.unit.uid);
      return !p.blockedByCrow && p.target.side === me && p.immediateChasers.length > 0 ? p : null;
    })() : null;
    const deployCells = /* @__PURE__ */ new Set();
    if (ui.deployMode && st.phase === "battle" && st.turnSide === me && st.reserve[me]) {
      if (isFixedTut) {
        if (tutBattleGuide && tutBattleGuide.step.kind === "DEPLOY") {
          deployCells.add(`${tutBattleGuide.step.targetX},${tutBattleGuide.step.targetY}`);
        }
      } else {
        for (const d of getDeployDestinations(st, me)) {
          deployCells.add(`${d.x},${d.y}`);
        }
      }
    }
    const placedCount = ui.placeSlots.filter((s) => s !== null).length;
    const rowOrder = flipped ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4];
    const colOrder = flipped ? [2, 1, 0] : [0, 1, 2];
    const renderPredBadgeHtml = (pred, fallbackTag, mode = "normal") => {
      const reasonText = pred.reasons.length > 0 ? pred.reasons.slice(0, 2).join("\u30FB") : pred.extraTag ?? "";
      if (pred.kind === "heal") {
        return `
        <div class="cell-pred-badge is-heal" data-pred-kind="heal" data-pred-amount="${pred.amount}">
          <span class="pred-main">+${pred.amount}</span>
          ${reasonText ? `<span class="pred-reason">${escapeHtml(reasonText)}</span>` : ""}
        </div>
      `;
      }
      const lethalHtml = pred.isLethal ? '<span class="pred-kill">\u6483\u7834</span>' : "";
      const comboPillHtml = mode === "combo-warn" ? '<span class="pred-combo-pill">\u88AB\u9023\u7E4B</span>' : pred.isCombo ? '<span class="pred-combo-pill">\u9023\u7E4B</span>' : "";
      const mainVal = pred.amount === 0 ? "\u7121\u52B9" : `-${pred.amount}`;
      const zeroCls = pred.amount === 0 ? "is-zero" : "";
      const lethalCls = pred.isLethal ? "is-lethal" : "";
      const comboCls = mode === "combo-warn" ? "is-combo-warn" : pred.isCombo ? "is-combo-hit" : "";
      return `
      <div class="cell-pred-badge is-dmg ${lethalCls} ${zeroCls} ${comboCls}" data-pred-kind="${mode === "combo-warn" ? "combo-warn" : "damage"}" data-pred-amount="${pred.amount}" data-pred-lethal="${pred.isLethal ? "1" : "0"}" data-pred-combo="${pred.isCombo ? "1" : "0"}">
        <span class="pred-top-row">${comboPillHtml}<span class="pred-main">${mainVal}</span>${lethalHtml}</span>
        ${reasonText ? `<span class="pred-reason">${escapeHtml(reasonText)}</span>` : fallbackTag && !pred.isLethal ? "" : ""}
      </div>
    `;
    };
    let cellsHtml = "";
    for (const y of rowOrder) {
      for (const x of colOrder) {
        const key = `${x},${y}`;
        const ero = st.phase === "battle" || st.phase === "end" ? erosionDamageAt(st.round, x, y) : 0;
        const preview = st.phase === "battle" ? getErosionPreviewAt(st.round, x, y) : null;
        const newlyScorched = erosionExpanded && isNewlyScorchedCell(st.round, x, y);
        const isCenter = y === CENTER_ROW;
        const classes = ["cell", `col-${x}`, `row-${y}`];
        if (isCenter) classes.push("is-center");
        if (ero === 1) classes.push("erosion-1");
        if (ero === 2) classes.push("erosion-2");
        if (newlyScorched) classes.push("erosion-newly-scorched");
        if (preview) {
          classes.push("erosion-preview");
          if (preview.imminent) classes.push("erosion-preview-imminent");
          if (preview.isEscalation) classes.push("erosion-preview-lv2");
        }
        const u = unitAt(st, x, y);
        const ghost = !u ? ui.destroyedGhosts.find((g) => g.x === x && g.y === y) : void 0;
        const trap = st.traps.find((t) => t.x === x && t.y === y);
        let cellAction = "";
        let innerContent = "";
        let targetTagHtml = "";
        let blindSpotTagHtml = "";
        let movePipHtml = "";
        if (st.phase === "place" && st.placeTurn === me && y === backRow(me)) {
          const isTutTargetPlaceSlot = Boolean(
            isFixedTut && tutPlaceSub && tutPlaceSub.slot === x
          );
          const isTutMaskedPlaceSlot = Boolean(
            isFixedTut && (!tutPlaceSub || tutPlaceSub.slot !== x)
          );
          if (!isTutMaskedPlaceSlot) {
            classes.push("hl-place-slot");
          }
          if (isTutTargetPlaceSlot) {
            classes.push("tut-target-cell");
          } else if (isFixedTut && !ui.placeSlots[x]) {
            classes.push("tut-masked-cell");
          }
          cellAction = `data-place-cell="${x}"`;
          const stagedCardId = ui.placeSlots[x];
          if (stagedCardId) {
            const c = getCard(stagedCardId);
            innerContent = renderPieceHtml(stagedCardId, me, {
              hp: c.hp,
              maxhp: c.hp,
              selected: !isFixedTut && ui.placeSelectedCardId === stagedCardId,
              draggableSlot: isFixedTut ? void 0 : x,
              animCls: "anim-slam"
            });
          } else {
            const visualCol = flipped ? BOARD_W - 1 - x : x;
            const colLabel = visualCol === 0 ? "\u5DE6" : visualCol === 1 ? "\u4E2D" : "\u53F3";
            if (isTutTargetPlaceSlot && tutPlaceSub?.cardId) {
              const targetCardName = tutPlaceSub.cardId === "wani" ? "\u30EF\u30CB" : "\u30BF\u30FC\u30DE\u30FC";
              innerContent = `<div class="place-slot-hint tut-place-hint">\u3053\u3053\u3092\u30BF\u30C3\u30D7<br>${targetCardName}</div>`;
            } else {
              innerContent = placedCount >= 2 ? `<div class="place-slot-hint is-spare">${colLabel}\u30FB\u7A7A\u304D<br>${isFixedTut ? "\u63A7\u3048\u51FA\u6483\u7528" : "\u79FB\u52D5\u5148"}</div>` : `<div class="place-slot-hint">2\u4F53\u914D\u7F6E<br>${colLabel}\u306B\u7F6E\u304F</div>`;
            }
          }
        } else {
          const isNekoOrigin = ui.nekoRushDest !== null && ui.nekoRushDest.x === x && ui.nekoRushDest.y === y;
          const isInOwnRange = hl.rangeCells.has(key) || hl.rushStrikeCells.has(key);
          const isInOwnBlindSpot = hl.blindSpotCells.has(key);
          const isInOwnPassive = hl.passiveCells.has(key);
          if (hl.rangeCells.has(key)) {
            classes.push("hl-range");
            if (ui.actionSubMode === "active") classes.push("hl-range-focus");
          } else if (hl.rushStrikeCells.has(key)) {
            classes.push("hl-range", "hl-rush-reach");
            if (ui.actionSubMode === "active") classes.push("hl-range-focus");
          }
          if (isInOwnBlindSpot) {
            classes.push("hl-blindspot");
            if (hl.unit?.cardId === "ham") {
              blindSpotTagHtml = '<span class="cell-blind-tag">\u6B7B\u89D2</span>';
            }
          }
          if (isInOwnPassive) {
            classes.push("hl-passive-zone");
          }
          if (isNekoOrigin) {
            classes.push("hl-rush-origin");
          }
          if (enemyThreat) {
            if (enemyThreat.attackCells.has(key)) {
              classes.push("hl-enemy-range");
            }
            if (enemyThreat.moveCells.has(key)) {
              classes.push("hl-enemy-move");
            }
            if (enemyThreat.blindSpotCells.has(key)) {
              classes.push("hl-blindspot");
              if (enemyThreat.unit.cardId === "ham") {
                blindSpotTagHtml = '<span class="cell-blind-tag">\u6B7B\u89D2</span>';
              }
            }
            if (enemyThreat.passiveCells.has(key)) {
              classes.push("hl-passive-zone");
            }
          } else if (comboThreatZoneCells.has(key)) {
            classes.push("hl-combo-threat-zone");
          }
          const unitComboPressure = u ? comboTargetByUid.get(u.uid) : void 0;
          let comboRoleForPiece;
          if (unitComboPressure) {
            if (unitComboPressure.blockedByCrow) {
              comboRoleForPiece = "blocked";
              classes.push("is-combo-target-blocked");
            } else if (unitComboPressure.target.side === me) {
              comboRoleForPiece = "danger";
              classes.push("is-combo-target-danger");
            } else {
              comboRoleForPiece = "chance";
              classes.push("is-combo-target-chance");
            }
          }
          const isTutTargetBattleCell = Boolean(
            isFixedTut && tutBattleGuide && (tutBattleGuide.step.kind === "DEPLOY" && ui.deployMode || tutBattleGuide.actorUid !== null && ui.selectedUnitUid === tutBattleGuide.actorUid) && tutBattleGuide.step.targetX === x && tutBattleGuide.step.targetY === y
          );
          const cellPred = hl.predictions.get(key);
          if (deployCells.has(key)) {
            classes.push("hl-deploy");
            if (isTutTargetBattleCell) classes.push("tut-target-cell");
            cellAction = `data-cell-deploy="${key}"`;
            targetTagHtml = `<span class="cell-target-tag is-deploy">\u51FA\u6483</span>`;
          } else if (hl.moveCells.has(key)) {
            classes.push("hl-move");
            if (isInOwnRange) {
              classes.push("hl-both");
            }
            const isComboSafeEscape = Boolean(selectedUnitComboDanger) && !comboThreatZoneCells.has(key);
            if (isComboSafeEscape) {
              classes.push("hl-combo-escape");
            }
            if (isTutTargetBattleCell) classes.push("tut-target-cell");
            cellAction = `data-cell-move="${key}"`;
            if (isTutTargetBattleCell) {
              targetTagHtml = `<span class="cell-target-tag is-deploy">\u3053\u3053\u3078\u79FB\u52D5</span>`;
            } else {
              movePipHtml = `<span class="cell-move-pip ${isInOwnRange ? "is-both" : ""}" aria-hidden="true"></span>`;
              if (isComboSafeEscape) {
                targetTagHtml = `<span class="cell-escape-tag">\u9023\u7E4B\u56DE\u907F</span>`;
              }
            }
          } else if (hl.activeCells.has(key)) {
            classes.push("hl-active");
            if (ui.actionSubMode === "active") classes.push("hl-active-focus");
            if (isTutTargetBattleCell) classes.push("tut-target-cell");
            cellAction = `data-cell-active="${key}"`;
            const tagText = hl.unit && isTrapCard(hl.unit.cardId) ? "\u7F60\u8A2D\u7F6E" : hl.unit && isRushCard(hl.unit.cardId) ? ui.nekoRushDest ? "\u7A81\u9032" : "\u7A81\u9032\u5148" : hl.unit?.cardId === "nafuda" || hl.unit?.cardId === "lever_mash_time" ? "\u5165\u66FF" : "\u767A\u52D5";
            targetTagHtml = cellPred && u ? renderPredBadgeHtml(cellPred, tagText) : `<span class="cell-target-tag is-active">${tagText}</span>`;
          } else if (hl.nekoMultiDestCells.has(key)) {
            classes.push("hl-active");
            if (ui.actionSubMode === "active") classes.push("hl-active-focus");
            cellAction = `data-cell-neko-dest="${key}"`;
            targetTagHtml = `<span class="cell-target-tag is-active">${hl.unit && isLeverSwapCard(hl.unit.cardId) ? "\u5165\u66FF\u5148" : "\u7A81\u9032\u5148"}</span>`;
          } else if (hl.nekoDirectEnemyCells.has(key)) {
            classes.push("hl-active");
            if (ui.actionSubMode === "active") classes.push("hl-active-focus");
            cellAction = `data-cell-neko-enemy="${key}"`;
            targetTagHtml = cellPred && u ? renderPredBadgeHtml(cellPred, "\u7A81\u9032") : `<span class="cell-target-tag is-active">\u7A81\u9032</span>`;
          } else if (hl.healCells.has(key)) {
            classes.push("hl-heal");
            if (ui.actionSubMode === "active") classes.push("hl-active-focus");
            cellAction = `data-cell-heal="${key}"`;
            const tagText = hl.unit?.cardId === "nafuda" || hl.unit?.cardId === "lever_mash_time" ? "\u5165\u66FF" : "\u56DE\u5FA9";
            targetTagHtml = cellPred && u && hl.unit?.cardId !== "lever_mash_time" ? renderPredBadgeHtml(cellPred, tagText) : `<span class="cell-target-tag is-heal">${tagText}</span>`;
          } else if (isFixedTut && tutBattleGuide && (tutBattleGuide.step.kind === "DEPLOY" && ui.deployMode || tutBattleGuide.actorUid !== null && ui.selectedUnitUid === tutBattleGuide.actorUid)) {
            const isActorCell = Boolean(u && u.uid === tutBattleGuide.actorUid);
            if (!isActorCell) {
              classes.push("tut-masked-cell");
            }
          }
          let comboWarnPred = null;
          if (!targetTagHtml && unitComboPressure && !unitComboPressure.blockedByCrow && unitComboPressure.target.side === me && unitComboPressure.primaryChaser) {
            comboWarnPred = unitComboPressure.primaryChaser.prediction;
            targetTagHtml = renderPredBadgeHtml(comboWarnPred, "\u88AB\u9023\u7E4B", "combo-warn");
          }
          if (u) {
            let tutPieceCls = "";
            if (isFixedTut && st.phase === "battle" && st.turnSide === "A" && !tutReading && tutBattleGuide) {
              if (tutBattleGuide.step.kind === "DEPLOY") {
                tutPieceCls = "tut-masked-piece";
              } else if (!ui.selectedUnitUid) {
                if (u.uid === tutBattleGuide.actorUid) {
                  tutPieceCls = "tut-target-unit";
                } else if (u.side === "A") {
                  tutPieceCls = "tut-masked-piece";
                }
              } else if (u.uid !== tutBattleGuide.actorUid && !isTutTargetBattleCell) {
                tutPieceCls = "tut-masked-piece";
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
              predictedDamage: cellPred?.kind === "damage" ? cellPred.amount : comboWarnPred?.kind === "damage" ? comboWarnPred.amount : void 0,
              predictedHeal: cellPred?.kind === "heal" ? cellPred.amount : void 0,
              isThreatInspected: Boolean(enemyThreat && enemyThreat.unit.uid === u.uid)
            });
          } else if (ghost) {
            innerContent = renderPieceHtml(ghost.unit.cardId, ghost.unit.side, {
              hp: 0,
              maxhp: ghost.unit.maxhp,
              uid: ghost.unit.uid,
              isCurry: ghost.unit.isCurry,
              isDefeatedGhost: true
            });
          }
        }
        const erosionLayerCls = newlyScorched ? "erosion-flash-new" : erosionExpanded ? "erosion-flash" : "";
        const flameSvg = ero === 2 ? `<svg class="erosion-flame-svg is-lv2" viewBox="0 0 64 40" preserveAspectRatio="none" aria-hidden="true">
               <path d="M0,40 L0,22 Q8,8 15,24 Q22,4 32,20 Q42,2 49,22 Q56,10 64,20 L64,40 Z" class="ef-back"/>
               <path d="M4,40 Q12,18 20,30 Q30,12 39,28 Q48,14 58,28 L64,40 Z" class="ef-front"/>
             </svg>` : ero === 1 ? `<svg class="erosion-flame-svg is-lv1" viewBox="0 0 64 32" preserveAspectRatio="none" aria-hidden="true">
                 <path d="M0,32 L0,22 Q10,12 18,24 Q30,10 40,24 Q52,13 64,22 L64,32 Z" class="ef-back"/>
               </svg>` : "";
        const erosionCornerBadge = ero > 0 ? `<span class="erosion-dmg-pill lv-${ero}">${ero === 2 ? "\u4FB5\u98DF-2" : "\u4FB5\u98DF-1"}</span>` : "";
        const watermark = ero > 0 ? `<div class="erosion-layer lv-${ero} ${erosionLayerCls}">${flameSvg}</div>
             <div class="erosion-watermark lv-${ero}">
               <span class="erosion-watermark-kanji">\u4FB5</span>
               <span class="erosion-watermark-sub">${ero === 2 ? "\u6BCE\u5DE1 -2" : "\u6BCE\u5DE1 -1"}</span>
             </div>
             ${erosionCornerBadge}` : "";
        let previewHtml = "";
        if (preview) {
          const pLayerCls = [
            "erosion-preview-layer",
            preview.imminent ? "is-imminent" : "",
            preview.isEscalation ? "is-lv2" : ""
          ].filter(Boolean).join(" ");
          const badgeText = preview.isEscalation ? preview.imminent ? "\u6B21\u4FB5\u98DF-2" : `${preview.nextRound}R\u4FB5\u98DF-2` : preview.imminent ? `\u6B21${preview.nextRound}R\u4FB5\u98DF` : `${preview.nextRound}R\u4FB5\u98DF`;
          const centerHint = ero === 0 && !u && !ghost ? `<div class="erosion-preview-watermark ${preview.imminent ? "is-imminent" : ""}">
                 <span class="erosion-preview-round">${preview.nextRound}R\u4E88\u544A</span>
                 <span class="erosion-preview-dmg">\u4FB5\u98DF-${preview.nextDamage}</span>
               </div>` : "";
          previewHtml = `
          <div class="${pLayerCls}"></div>
          ${centerHint}
          <span class="erosion-preview-badge ${preview.imminent ? "is-imminent" : ""} ${preview.isEscalation ? "is-lv2" : ""}">${badgeText}</span>
        `;
        }
        const trapBadge = trap ? `<span class="trap-badge ${trap.side === me ? "own-trap" : ""}">\u7F60</span>` : "";
        cellsHtml += `
        <div class="${classes.join(" ")}" data-x="${x}" data-y="${y}" ${cellAction}>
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
    let rangeOverlaySvg = "";
    if (hl.unit && (hl.rangeCells.size > 0 || hl.blindSpotCells.size > 0 || hl.rushStrikeCells.size > 0)) {
      const unionRange = /* @__PURE__ */ new Set([...hl.rangeCells, ...hl.rushStrikeCells]);
      rangeOverlaySvg = renderBoardRangeOverlaySVG({
        origin: { x: hl.unit.x, y: hl.unit.y },
        originSide: hl.unit.side,
        rangeCells: unionRange,
        blindSpotCells: hl.blindSpotCells,
        shapeKind: hl.shapeKind,
        isEnemy: false,
        flipped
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
        flipped
      });
    }
    const enemyThreatBannerHtml = enemyThreat ? `<div class="enemy-threat-banner" data-enemy-threat-uid="${enemyThreat.unit.uid}">
         <span class="enemy-threat-pill">\u6575\u8105\u5A01\u7BC4\u56F2</span>
         <span class="enemy-threat-text">${escapeHtml(unitDisplayTitle(enemyThreat.unit.cardId, enemyThreat.unit.isCurry))}\uFF1A${escapeHtml(enemyThreat.statusNote ?? enemyThreat.shapeLabel)}</span>
       </div>` : "";
    const comboOverlaySvg = comboPressures.length > 0 ? renderComboPressureOverlaySVG({
      pressures: comboPressures,
      viewerSide: me,
      flipped
    }) : "";
    let comboPressureBannerHtml = "";
    if (!enemyThreatBannerHtml && comboPressures.length > 0) {
      const dangerP = comboPressures.find(
        (p) => !p.blockedByCrow && p.target.side === me && p.primaryChaser !== null
      );
      const chanceP = comboPressures.find(
        (p) => !p.blockedByCrow && p.attackerSide === me && p.primaryChaser !== null
      );
      const blockedP = comboPressures.find((p) => p.blockedByCrow);
      if (dangerP && dangerP.primaryChaser) {
        const ch = dangerP.primaryChaser;
        const chName = unitDisplayTitle(ch.unit.cardId, ch.unit.isCurry);
        const pred = ch.prediction;
        const detail = `${pred.amount}\u30C0\u30E1${pred.isLethal ? "\u30FB\u6483\u7834" : ""}${pred.comboBonusLabel ? `\uFF08${pred.comboBonusLabel}\uFF09` : ""}`;
        comboPressureBannerHtml = `<div class="combo-pressure-banner is-danger" data-combo-banner="danger">
        <span class="combo-pressure-pill">\u9023\u7E4B\u8B66\u6212</span>
        <span class="combo-pressure-text">\u9003\u3052\u306A\u3044\u3068\u300C${escapeHtml(chName)}\u300D\u304C${escapeHtml(detail)}</span>
      </div>`;
      } else if (chanceP && chanceP.primaryChaser) {
        const ch = chanceP.primaryChaser;
        const chName = unitDisplayTitle(ch.unit.cardId, ch.unit.isCurry);
        const tgName = unitDisplayTitle(chanceP.target.cardId, chanceP.target.isCurry);
        const pred = ch.prediction;
        const detail = `${pred.amount}\u30C0\u30E1${pred.isLethal ? "\u30FB\u6483\u7834" : ""}${pred.comboBonusLabel ? `\u30FB${pred.comboBonusLabel}` : ""}`;
        comboPressureBannerHtml = `<div class="combo-pressure-banner is-chance" data-combo-banner="chance">
        <span class="combo-pressure-pill">\u9023\u7E4B\u597D\u6A5F</span>
        <span class="combo-pressure-text">\u300C${escapeHtml(chName)}\u300D\u2192\u300C${escapeHtml(tgName)}\u300D\uFF08${escapeHtml(detail)}\uFF09</span>
      </div>`;
      } else if (blockedP) {
        comboPressureBannerHtml = `<div class="combo-pressure-banner is-blocked" data-combo-banner="blocked">
        <span class="combo-pressure-pill">\u9023\u7E4B\u5C01\u3058</span>
        <span class="combo-pressure-text">\u30AB\u30E9\u30B9\u3068\u30CF\u30C8\u306E\u5272\u308A\u8FBC\u307F\u306B\u3088\u308A\u6B21\u624B\u756A\u306E\u300E\u9023\u7E4B\u300F\u306F\u767A\u52D5\u4E0D\u53EF</span>
      </div>`;
      }
    }
    const showSkipChip = !isOnlineMode() && st.phase === "battle" && st.turnSide === "B" || st.phase === "end" && !ui.resultOverlayReady;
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
          ${pieceDockHtml}
        </div>
        ${enemyThreatBannerHtml || comboPressureBannerHtml}
        <div class="round-toast-host" id="round-toast-host"></div>
        <div class="cutin-host" id="cutin-host"></div>
        <div class="combo-counter-host" id="combo-counter-host" aria-live="polite"></div>
        <div class="board-pop-layer" id="board-pop-layer" aria-live="polite"></div>
        ${showSkipChip ? `<button class="cpu-skip-chip" data-action="skip-anim">\u6F14\u51FA\u30B9\u30AD\u30C3\u30D7 \u25B8\u25B8</button>` : ""}
      </div>
      ${bottomReserveHtml}
    </div>
  `;
  }
  function renderCardInspector(st) {
    const me = localSide();
    const opp = remoteSide();
    let cardId = null;
    let unit;
    let ownerSide = null;
    if (st.phase === "draft") {
      cardId = ui.draftFocusId || st.initialPool[0] || null;
      if (cardId) ownerSide = sidePickedOwner(st, cardId);
    } else if (st.phase === "place") {
      unit = getInspectedUnit();
      cardId = unit?.cardId ?? ui.inspectedCardId ?? ui.placeSelectedCardId ?? st.picks[me][0] ?? null;
      ownerSide = unit?.side ?? ui.inspectedReserveSide ?? (cardId && st.picks[opp].includes(cardId) ? opp : me);
    } else {
      unit = getInspectedUnit();
      cardId = unit?.cardId ?? ui.inspectedCardId ?? aliveUnits(st, me)[0]?.cardId ?? st.picks[me][0] ?? null;
      ownerSide = unit?.side ?? ui.inspectedReserveSide ?? (cardId && st.picks[opp].includes(cardId) ? opp : me);
    }
    if (!cardId) return "";
    const c = getCard(cardId);
    const displayName = unitDisplayTitle(cardId, unit?.isCurry);
    const displayArt = unitArtPath(cardId, unit?.isCurry);
    const displayText = unit?.isCurry ? "\u300E\u30AB\u30EC\u30FC\u300F\u306B\u5909\u8EAB\u6E08\u307F\uFF08\u6700\u5927HP6\uFF0F2\u30DE\u30B9\u4EE5\u5185\u306E\u65751\u4F53\u306B2\u30C0\u30E1\u30FC\u30B8\u3001\u96A3\u63A5\u306A\u30893\u30C0\u30E1\u30FC\u30B8\uFF09" : c.text;
    const hpText = unit ? `${Math.max(unit.hp, 0)}/${unit.maxhp}` : `${c.hp}`;
    const statusNotes = [];
    if (!unit && ownerSide && st.reserve[ownerSide] === cardId) {
      statusNotes.push("\u63A7\u3048\uFF08\u672A\u51FA\u6483\uFF09");
    }
    if (unit?.isCurry) statusNotes.push("\u5909\u8EAB\u6E08");
    if (unit && (unit.nextAtkBonus ?? 0) > 0) statusNotes.push(`\u6B21\u306E\u653B\u6483 +${unit.nextAtkBonus}`);
    if (unit && isChougouCard(unit.cardId) && !unit.isCurry) {
      if (isChougouActive(st, unit)) statusNotes.push("\u8ABF\u5408\u53EF");
      else if (isChougouBlockedAt(st, unit.side, unit.x, unit.y)) statusNotes.push("\u8ABF\u5408\u5C01\u3058\u4E2D");
    }
    if (unit && st.phase === "battle") {
      const oppOfUnit = otherSide(unit.side);
      if (isComboMarkedTarget(st, oppOfUnit, unit.uid)) {
        statusNotes.push(
          isComboBlockedForSide(st, oppOfUnit) ? "\u9023\u7E4B\u5BFE\u8C61\uFF08\u5C01\u3058\u4E2D\uFF09" : "\u9023\u7E4B\u5BFE\u8C61"
        );
      }
      if (isComboCard(unit.cardId) && isComboBlockedForSide(st, unit.side)) {
        statusNotes.push("\u9023\u7E4B\u5C01\u3058\u4E2D");
      }
    }
    if (unit?.charged) statusNotes.push("\u30C1\u30E3\u30FC\u30B8\u4E2D");
    if (unit && unit.sealed > 0) statusNotes.push("\u52B9\u679C\u5C01\u3058\u4E2D");
    if (unit && (unit.buffSealed ?? 0) > 0) statusNotes.push("\u5F37\u5316\u30FB\u30D1\u30C3\u30B7\u30D6\u5C01\u3058\u4E2D");
    if (unit && unit.moveLock > 0) statusNotes.push("\u79FB\u52D5\u4E0D\u53EF");
    if (unit && unit.cardId === "sasaki" && unit.centerCount > 0) {
      statusNotes.push(`\u4E2D\u592E\u30AB\u30A6\u30F3\u30C8 ${unit.centerCount}/3`);
    }
    const storyEp = getActiveStoryEpisode();
    const isStoryFixedEnemyFocus = st.phase === "draft" && !ownerSide && Boolean(storyEp) && Boolean(cardId && st.picks.B.includes(cardId));
    const sideTag = ownerSide === me ? '<span class="inspector-tag tag-A">\u81EA\u5206</span>' : ownerSide === opp ? '<span class="inspector-tag tag-B">\u76F8\u624B</span>' : isStoryFixedEnemyFocus ? '<span class="inspector-tag tag-B">\u76F8\u624B\u56FA\u5B9A</span>' : "";
    const shape = getPieceShapeForCard(c.id);
    const moveMeta = MOVE_BADGE_META[c.move];
    const showLargeMoveBox = st.phase === "draft" || st.phase === "place";
    const hpState = unit ? getHpBarState(unit.hp, unit.maxhp) : "high";
    const liveHpBarHtml = unit ? `<span class="inspector-hp-bar is-${hpState}" aria-hidden="true">${Array.from(
      { length: Math.max(1, unit.maxhp) },
      (_, i) => `<span class="ihp-seg ${i < Math.max(0, unit.hp) ? `is-filled is-${hpState}` : "is-empty"}"></span>`
    ).join("")}</span>` : "";
    const unitRangeBadge = unit && st.phase === "battle" ? `<span class="inspector-range-chip">${escapeHtml(getUnitRangeGeometry(st, unit).shapeLabel)}</span>` : "";
    const headDetailBtn = st.phase !== "draft" ? `<button type="button" class="inspector-detail-btn" data-action="open-detail" data-card-id="${c.id}" ${unit ? `data-uid="${unit.uid}"` : ""}>\u8A73\u7D30</button>` : "";
    return `
    <div class="banzuke-card phase-${st.phase} ${c.threat ? "is-threat" : ""}">
      <div class="inspector-row">
        <div class="inspector-art" data-action="open-detail" data-card-id="${c.id}" ${unit ? `data-uid="${unit.uid}"` : ""} title="\u62E1\u5927\u3057\u3066\u78BA\u8A8D">
          <img src="${displayArt}" alt="${escapeHtml(displayName)}">
        </div>
        <div class="inspector-body">
          <div class="inspector-head">
            <span class="inspector-name">${escapeHtml(displayName)}</span>
            ${sideTag}
            ${c.threat ? '<span class="inspector-tag tag-threat">\u8981\u6CE8\u610F</span>' : ""}
            ${headDetailBtn}
          </div>
          <div class="inspector-stats">
            <span class="inspector-hp-wrap is-${hpState}">\u2665 HP ${hpText}${liveHpBarHtml}</span>
            ${!showLargeMoveBox ? `<span class="inspector-move-inline">
                     ${renderMoveDotsSVG(c.move, "move-dots")}
                     <span>${MOVE_LABEL[c.move]}</span>
                   </span>` : `<span class="move-tone-pill tone-${moveMeta.tone}">${escapeHtml(moveMeta.tag)}\u30FB${escapeHtml(moveMeta.short)}</span>`}
            ${unitRangeBadge}
            ${statusNotes.length ? `<span>\u3010${statusNotes.join("\u30FB")}\u3011</span>` : ""}
          </div>
          <div class="inspector-text">${escapeHtml(displayText)}</div>
        </div>
        ${showLargeMoveBox ? `<div class="inspector-move-box tone-${moveMeta.tone}" data-action="open-detail" data-card-id="${c.id}" title="\u79FB\u52D5\u7BC4\u56F2\uFF1A${escapeHtml(MOVE_DETAIL[c.move])}">
                 ${renderMoveDiagramLargeSVG(c.move, shape, { threat: !!c.threat, className: "inspector-move-svg" })}
                 <span class="inspector-move-cap">${escapeHtml(moveMeta.tag)}</span>
               </div>` : ""}
      </div>
      ${renderActionDeck(st)}
    </div>
  `;
  }
  function renderActionDeck(st) {
    const me = localSide();
    const opp = remoteSide();
    const oppShort = opponentShortLabel();
    const isFixedTut = isEp1TutorialActive();
    const tutReading = isTutorialReadingDialogue();
    if (st.phase === "draft") {
      if (isFixedTut) {
        if (tutReading) {
          return `
          <div class="action-deck">
            <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
              \u6B21\u3078\uFF08${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}\uFF09 \u25BE
            </button>
          </div>
        `;
        }
        const step = st.pickTurn === "A" ? getTutorialDraftStep(st) : null;
        const targetCid = step?.side === "A" ? step.cardId : null;
        const targetName = targetCid ? getCard(targetCid).name : "";
        const canConfirm = Boolean(targetCid && st.pool.includes(targetCid));
        return `
        <div class="action-deck">
          <button class="btn btn-primary ${canConfirm ? "tut-target-btn" : ""}" data-action="confirm-draft-pick" ${canConfirm ? "" : "disabled"}>
            ${canConfirm ? `\u3053\u306E\u672D\u3092\u53D6\u308B\uFF08${escapeHtml(targetName)}\uFF09` : "\u30BF\u30CA\u30AB\u304C\u672D\u3092\u9078\u3093\u3067\u3044\u307E\u3059\u2026"}
          </button>
          ${ui.draftFocusId ? `<button class="btn btn-compact" data-action="open-detail" data-card-id="${ui.draftFocusId}">\u8A73\u7D30</button>` : ""}
        </div>
      `;
      }
      const focusId = ui.draftFocusId;
      const isPickable = st.pickTurn === me && focusId !== null && st.pool.includes(focusId);
      const focusName = focusId ? getCard(focusId).name : "";
      const focusOwner = focusId ? sidePickedOwner(st, focusId) : null;
      const statusMsg = st.pickTurn === opp ? `${oppShort}\u304C\u672D\u3092\u9078\u3093\u3067\u3044\u307E\u3059\u2026` : isPickable ? `\u300C${focusName}\u300D\u3092\u9078\u629E\u4E2D` : focusOwner === opp ? `\u76F8\u624B\u53D6\u5F97\u6E08\u307F\uFF08${focusName}\uFF09` : focusOwner === me ? `\u81EA\u5206\u53D6\u5F97\u6E08\u307F\uFF08${focusName}\uFF09` : "\u672A\u53D6\u5F97\u306E\u672D\u3092\u30BF\u30C3\u30D7\u3057\u3066\u9078\u629E";
      return `
      <div class="action-deck">
        <button class="btn btn-primary" data-action="confirm-draft-pick" ${isPickable ? "" : "disabled"}>
          ${isPickable ? `\u3053\u306E\u672D\u3092\u53D6\u308B\uFF08${escapeHtml(focusName)}\uFF09` : escapeHtml(statusMsg)}
        </button>
        ${focusId ? `<button class="btn btn-compact" data-action="open-detail" data-card-id="${focusId}">\u8A73\u7D30</button>` : ""}
      </div>
    `;
    }
    if (st.phase === "place") {
      if (st.placeTurn !== me) {
        return `<div class="action-deck"><button class="btn" disabled>${isFixedTut ? "\u30BF\u30CA\u30AB\u304C\u914D\u7F6E\u4E2D\u2026" : `${escapeHtml(oppShort)}\u304C\u914D\u7F6E\u4E2D\u2026`}</button></div>`;
      }
      const tutSub = isFixedTut ? getTutorialPlacementSubstep() : null;
      const placedCount = ui.placeSlots.filter((s) => s !== null).length;
      const readyToCommit = isFixedTut ? tutSub?.stage === "commit" : placedCount === 2;
      const trayHtml = st.picks[me].map((cid) => {
        const c = getCard(cid);
        const isPlaced = ui.placeSlots.includes(cid);
        const isPendingReserve = placedCount === 2 && !isPlaced;
        const isSel = ui.placeSelectedCardId === cid;
        const isTutTarget = Boolean(isFixedTut && tutSub?.cardId === cid);
        const isTutMasked = Boolean(
          isFixedTut && !isPlaced && !isPendingReserve && tutSub?.cardId !== cid
        );
        const subText = isPlaced ? `\u2665${c.hp} \u914D\u7F6E\u6E08` : isPendingReserve ? `\u2665${c.hp} \u63A7\u3048` : isFixedTut ? `\u2665${c.hp} ${isTutTarget ? "\u914D\u7F6E\u4E2D" : "\u5F85\u6A5F"}` : `\u2665${c.hp} \u30C9\u30E9\u30C3\u30B0\u53EF`;
        return `
        <div class="tray-card ${c.threat ? "is-threat" : ""} ${isPlaced ? "placed" : ""} ${isPendingReserve ? "is-reserve-pending" : ""} ${isSel ? "selected-place" : ""} ${isTutTarget ? "tut-target-card" : ""} ${isTutMasked ? "tut-masked" : ""}"
             data-tray-card="${cid}">
          <img class="tray-card-art" src="${c.artPath}" alt="${escapeHtml(c.name)}">
          <div class="tray-card-info">
            <span class="tray-card-name">${escapeHtml(c.name)}</span>
            <span class="tray-card-sub">${subText}</span>
          </div>
          ${isPendingReserve ? '<span class="tray-reserve-badge">\u63A7\u3048</span>' : ""}
        </div>
      `;
      }).join("");
      if (isFixedTut && tutReading) {
        return `
        <div class="place-tray tut-reading-lock">${trayHtml}</div>
        <div class="action-deck">
          <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
            \u6B21\u3078\uFF08${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}\uFF09 \u25BE
          </button>
        </div>
      `;
      }
      return `
      <div class="place-tray">${trayHtml}</div>
      <div class="action-deck">
        ${isFixedTut ? "" : '<button class="btn btn-compact" data-action="auto-fill-place">\u304A\u307E\u304B\u305B</button>'}
        <button class="btn btn-primary ${isFixedTut && readyToCommit ? "tut-target-btn" : ""}" data-action="commit-placement" ${readyToCommit ? "" : "disabled"}>
          ${readyToCommit ? "\u914D\u7F6E\u5B8C\u4E86\uFF08\u6B8B\u308A1\u4F53\u306F\u63A7\u3048\uFF09" : isFixedTut && tutSub ? tutSub.hint : "\u307E\u305A2\u4F53\u3092\u914D\u7F6E\uFF08\u6B8B\u308A1\u4F53\u306F\u63A7\u3048\uFF09"}
        </button>
      </div>
    `;
    }
    if (st.phase === "battle") {
      if (st.turnSide !== me) {
        if (isOnlineMode()) {
          return `
          <div class="action-deck">
            <span class="deck-hint">${escapeHtml(oppShort)}\u306E\u624B\u756A\u3067\u3059\uFF08\u76F8\u624B\u306E\u64CD\u4F5C\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026\uFF09</span>
          </div>
        `;
        }
        return `
        <div class="action-deck">
          <button class="btn" data-action="skip-anim">${isFixedTut ? "\u30BF\u30CA\u30AB\u306E\u624B\u756A\u4E2D\u2026\uFF08\u30BF\u30C3\u30D7\u3067\u65E9\u9001\u308A\uFF09" : "CPU\u306E\u624B\u756A\u4E2D\u2026\uFF08\u30BF\u30C3\u30D7\u3067\u30B9\u30AD\u30C3\u30D7\uFF09"}</button>
        </div>
      `;
      }
      if (isFixedTut && tutReading) {
        return `
        <div class="action-deck">
          <button class="btn btn-primary tut-target-btn" data-action="tut-next-line">
            \u6B21\u3078\uFF08${ui.tutorialLineIndex + 1}/${ui.tutorialLines.length}\uFF09 \u25BE
          </button>
        </div>
      `;
      }
      if (ui.deployMode && st.reserve[me]) {
        const resCard = getCard(st.reserve[me]);
        const deployDests = getDeployDestinations(st, me);
        const hintHtml = deployDests.length > 0 ? `<span class="deck-hint is-deploy">\u9752\u7DD1\u30DE\u30B9\u3092\u30BF\u30C3\u30D7\u3067\u300C${escapeHtml(resCard.name)}\u300D\u3092\u51FA\u6483\uFF081\u624B\u756A\u6D88\u8CBB\u30FB\u51FA\u6483\u30BF\u30FC\u30F3\u884C\u52D5\u4E0D\u53EF\uFF09</span>` : `<span class="deck-hint is-warn">\u81EA\u9663\u6700\u5F8C\u5217\u304C\u3059\u3079\u3066\u57CB\u307E\u3063\u3066\u3044\u308B\u305F\u3081\u51FA\u6483\u4E0D\u53EF</span>`;
        return `
        <div class="action-deck">
          ${hintHtml}
          <button class="btn btn-compact" data-action="cancel-deploy">\u623B\u308B</button>
        </div>
      `;
      }
      const hl = getSelectedUnitHighlights(st);
      const u = hl.unit;
      const buttons = [];
      if (isFixedTut) {
        const guide = getTutorialPlayerBattleGuide(st);
        const guideText = guide ? guide.step.kind === "DEPLOY" ? "\u4E0B\u306E\u5149\u308B\u81EA\u63A7\u3048\u300E\u30EC\u30AA\u30F3\u306E\u5F3E\u4E38\u300F\u3092\u30BF\u30C3\u30D7\u3057\u3066\u53F3\u7AEF(C5)\u3078\u51FA\u6483" : !u ? `\u5149\u308B\u99D2\uFF08${getCard(guide.step.cardId).name}\uFF09\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304F\u3060\u3055\u3044` : guide.step.kind === "MOVE" ? "\u9752\u7DD1\u306B\u5149\u308B\u30DE\u30B9\u3092\u30BF\u30C3\u30D7\u3057\u3066\u79FB\u52D5" : "\u6731\u8272\u306B\u5149\u308B\u5BFE\u8C61\uFF08\u307E\u305F\u306F\u99D2\u4E0A\u306E\u767A\u52D5\u30DC\u30BF\u30F3\uFF09\u3092\u30BF\u30C3\u30D7" : "\u5973\u5C06\u306E\u6848\u5185\u306B\u5F93\u3063\u3066\u64CD\u4F5C\u3057\u3066\u304F\u3060\u3055\u3044";
        buttons.push(`<span class="deck-hint is-active">${escapeHtml(guideText)}</span>`);
        buttons.push(`<button class="btn btn-compact tut-masked" disabled>\u4F11\u6B62(\u6B8B${2 - st.passes.A})</button>`);
        return `<div class="action-deck">${buttons.join("")}</div>`;
      }
      if (!u) {
        const hasRes = Boolean(st.reserve[me]);
        buttons.push(
          `<span class="deck-hint">${hasRes ? "\u76E4\u9762\u306E\u99D2\u3092\u30BF\u30C3\u30D7\u3067\u79FB\u52D5\u30FB\u767A\u52D5\uFF0F\u4E0B\u306E\u63A7\u3048\u67A0\u3067\u51FA\u6483" : "\u81EA\u8ECD\u306E\u99D2\u3092\u30BF\u30C3\u30D7\u3067\u79FB\u52D5\u30FB\u767A\u52D5\uFF08\u6575\u306E\u99D2\u3067\u52B9\u679C\u78BA\u8A8D\uFF09"}</span>`
        );
      } else if (!hl.canActivate) {
        buttons.push(
          `<span class="deck-hint is-warn">${escapeHtml(hl.activeDisabledReason || "\u767A\u52D5\u4E0D\u53EF")}</span>`
        );
      } else if (hl.selfActive) {
        const selfHint = u.cardId === "turmeric_rice" ? `\u99D2\u4E0A\u306E\u300C${escapeHtml(hl.activeButtonLabel)}\u300D\u3067\u5373\u300E\u30AB\u30EC\u30FC\u300F\u5909\u8EAB` : `\u99D2\u4E0A\u306E\u300C${escapeHtml(hl.activeButtonLabel)}\u300D\u3067\u6E9C\u3081\uFF08\u6B21\u624B\u756A3\u30C0\u30E1\uFF09`;
        buttons.push(`<span class="deck-hint">${selfHint}</span>`);
      } else if (ui.actionSubMode === "active") {
        buttons.push(
          `<span class="deck-hint is-active">${escapeHtml(hl.activeGuideText || "\u5149\u308B\u5BFE\u8C61\u3092\u30BF\u30C3\u30D7\u3067\u767A\u52D5")}</span>`
        );
      } else {
        buttons.push(
          `<span class="deck-hint">\u9752\u7DD1\u30DE\u30B9\u3067\u79FB\u52D5\uFF0F\u99D2\u4E0A\u306E\u300C${escapeHtml(hl.activeButtonLabel)}\u300D\u307E\u305F\u306F\u6731\u67A0\u30BF\u30C3\u30D7\u3067\u767A\u52D5</span>`
        );
      }
      const canPass = st.passes[me] < 2;
      const allActs = getAllActions(st, me);
      const isForcedPass = allActs.length === 1 && allActs[0].type === "PASS" && allActs[0].forced;
      if (isForcedPass) {
        buttons.push(
          `<button class="btn btn-primary btn-compact" data-action="pass-turn" data-forced="1">\u5F37\u5236\u30D1\u30B9</button>`
        );
      } else {
        buttons.push(
          `<button class="btn btn-compact" data-action="pass-turn" ${canPass ? "" : "disabled"}>\u4F11\u6B62(\u6B8B${2 - st.passes[me]})</button>`
        );
      }
      return `<div class="action-deck">${buttons.join("")}</div>`;
    }
    const storyEp = getActiveStoryEpisode();
    const reason = getWinReasonDescription(st);
    const winText = st.winner === "draw" ? "\u5F15\u304D\u5206\u3051" : st.winner === me ? st.winReason === "sasaki" ? "\u7279\u6B8A\u52DD\u5229\uFF01" : "\u3042\u306A\u305F\u306E\u52DD\u5229\uFF01" : `${oppShort}\u306E\u52DD\u5229`;
    if (isOnlineMode()) {
      const canProceed = ui.online.connected && !ui.online.opponentLeft;
      const rawSeries = ui.online.series;
      const liveSeries = rawSeries && st.winner ? recordSeriesGameResult(rawSeries, st.winner) : rawSeries;
      const isBo3 = liveSeries?.matchFormat === "bo3";
      const isBo3Ongoing = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner === null);
      const bo3Score = isBo3 && liveSeries ? formatSeriesScoreFromPerspective(liveSeries, me) : null;
      const bannerTitle = isBo3 && liveSeries && bo3Score ? isBo3Ongoing ? `${winText}\uFF08BO3 ${bo3Score.withDraws}\uFF09` : `${liveSeries.seriesWinner === me ? "BO3\u52DD\u5229\uFF01" : "BO3\u6557\u5317"}\uFF08${bo3Score.withDraws}\uFF09` : winText;
      const primaryBtn = isBo3Ongoing && liveSeries ? ui.online.role === "host" ? `<button class="btn btn-primary btn-compact" data-action="online-next-game" ${canProceed ? "" : "disabled"}>\u7B2C${liveSeries.gameNumber + 1}\u6226\u3078</button>` : `<button class="btn btn-primary btn-compact" data-action="online-next-game-ready" ${canProceed && !ui.online.nextGameWaiting ? "" : "disabled"}>${ui.online.nextGameWaiting ? "\u6E96\u5099\u6E08" : "\u6B21\u6226\u6E96\u5099"}</button>` : ui.online.role === "host" ? `<button class="btn btn-primary btn-compact" data-action="online-rematch" ${canProceed ? "" : "disabled"}>${isBo3 ? "BO3\u518D\u6226" : "\u3082\u3046\u4E00\u6226"}</button>` : `<button class="btn btn-primary btn-compact" data-action="online-rematch" ${canProceed && !ui.online.rematchWaiting ? "" : "disabled"}>${ui.online.rematchWaiting ? "\u8981\u8ACB\u6E08" : "\u518D\u6226\u8981\u8ACB"}</button>`;
      return `
      <div class="result-banner">
        <div style="min-width:0;">
          <div class="result-title">${escapeHtml(bannerTitle)}</div>
          <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}\uFF08\u7B2C${st.round}\u5DE1\u30FB${st.turnCount}\u624B\uFF09</div>
        </div>
        <div class="result-banner-actions">
          <button class="btn btn-compact" data-action="show-result-overlay">\u7D50\u679C</button>
          <button class="btn btn-compact" data-action="online-leave">\u9000\u51FA</button>
          ${primaryBtn}
        </div>
      </div>
    `;
    }
    if (storyEp) {
      const won = st.winner === "A";
      return `
      <div class="result-banner">
        <div style="min-width:0;">
          <div class="result-title">${escapeHtml(winText)}</div>
          <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}\uFF08\u7B2C${st.round}\u5DE1\u30FB${st.turnCount}\u624B\uFF09</div>
        </div>
        <div class="result-banner-actions">
          <button class="btn btn-compact" data-action="show-result-overlay">\u7D50\u679C</button>
          <button class="btn btn-compact" data-action="open-story">\u8A71\u9078\u629E</button>
          ${won ? '<button class="btn btn-primary btn-compact" data-action="story-to-epilogue">\u7D50\u672B\u4F1A\u8A71\u3078</button>' : '<button class="btn btn-primary btn-compact" data-action="story-retry-battle">\u518D\u6311\u6226</button>'}
        </div>
      </div>
    `;
    }
    return `
    <div class="result-banner">
      <div style="min-width:0;">
        <div class="result-title">${escapeHtml(winText)}</div>
        <div style="font-size:10.5px;font-weight:700;">${escapeHtml(reason.short)}\uFF08\u7B2C${st.round}\u5DE1\u30FB${st.turnCount}\u624B\uFF09</div>
      </div>
      <div class="result-banner-actions">
        <button class="btn btn-compact" data-action="show-result-overlay">\u7D50\u679C</button>
        <button class="btn btn-compact" data-action="go-title">\u30BF\u30A4\u30C8\u30EB</button>
        <button class="btn btn-primary btn-compact" data-action="new-game">\u3082\u3046\u4E00\u6226</button>
      </div>
    </div>
  `;
  }
  function renderAndonSvg(mode) {
    const paperFill = mode === "lit" ? "#f2b648" : mode === "dim" ? "#efe6d0" : "#4a4e69";
    const paperOpacity = mode === "lit" ? "0.95" : mode === "dim" ? "0.55" : "0.35";
    const glowCls = mode === "lit" ? "andon-glow" : "";
    const flame = mode === "lit" ? `<path d="M16 14 C19 18, 19 22, 16 24 C13 22, 13 18, 16 14 Z" fill="#e2553f" />
         <circle cx="16" cy="21" r="2.2" fill="#efe6d0" />` : mode === "out" ? `<path class="andon-flame-out" d="M16 15 C18.5 18.5, 18.5 22, 16 23.5 C13.5 22, 13.5 18.5, 16 15 Z" fill="#f2b648" />` : `<circle cx="16" cy="20" r="2.2" fill="#f2b648" opacity="0.7" />`;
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
  function renderMatchResultOverlay(st) {
    if (st.phase !== "end" || !st.winner || !ui.resultOverlayReady || ui.resultOverlayDismissed) {
      return "";
    }
    const me = localSide();
    const opp = remoteSide();
    const storyEp = getActiveStoryEpisode();
    const arcadeStage = isArcadeMode() ? ui.arcadeActiveMatchStage : null;
    const arcadeRun = arcadeStage ? ui.arcadeRun : null;
    const gameOutcome = st.winner === me ? "win" : st.winner === opp ? "lose" : "draw";
    const rawSeries = isOnlineMode() ? ui.online.series : null;
    const liveSeries = rawSeries && st.winner ? recordSeriesGameResult(rawSeries, st.winner) : rawSeries;
    const isBo3 = Boolean(liveSeries && liveSeries.matchFormat === "bo3");
    const isBo3Decided = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner !== null);
    const isBo3Ongoing = Boolean(isBo3 && liveSeries && liveSeries.seriesWinner === null);
    const bo3Score = isBo3 && liveSeries ? formatSeriesScoreFromPerspective(liveSeries, me) : null;
    const outcome = isBo3Decided && liveSeries ? liveSeries.seriesWinner === me ? "win" : liveSeries.seriesWinner === opp ? "lose" : "draw" : gameOutcome;
    const reason = getWinReasonDescription(st);
    const myAlive = aliveUnits(st, me).length;
    const oppAlive = aliveUnits(st, opp).length;
    const roofLabel = isOnlineMode() ? isBo3 && liveSeries ? isBo3Decided ? `BO3 \u30B7\u30EA\u30FC\u30BA\u6C7A\u7740 [${ui.online.roomCode}]` : `BO3 \u7B2C${liveSeries.gameNumber}\u6226 [${ui.online.roomCode}]` : `\u756A\u4ED8 [${ui.online.roomCode}] \u30FB ${outcome === "win" ? "\u52DD \u8CA0 \u6C7A \u7740" : outcome === "lose" ? "\u5BFE \u5C40 \u7D42 \u4E86" : "\u5F15 \u304D \u5206 \u3051"}` : arcadeStage ? `\u30A2\u30FC\u30B1\u30FC\u30C9 \u7B2C${arcadeStage.stage}\u6226 \u30FB ${outcome === "win" ? "\u52DD \u8CA0 \u6C7A \u7740" : outcome === "lose" ? "\u9023 \u52DD \u7D42 \u4E86" : "\u5F15 \u5206 \u7D42 \u4E86"}` : storyEp ? `${getStoryArcMeta(storyEp.arc).epPrefix ? `${getStoryArcMeta(storyEp.arc).epPrefix} ` : ""}${storyEp.numeral} \u30FB ${outcome === "win" ? "\u52DD \u8CA0 \u6C7A \u7740" : outcome === "lose" ? "\u5BFE \u5C40 \u7D42 \u4E86" : "\u5F15 \u304D \u5206 \u3051"}` : outcome === "win" ? "\u5BBF \u5834 \u756A \u4ED8 \u30FB \u52DD \u8CA0 \u6C7A \u7740" : outcome === "lose" ? "\u5BBF \u5834 \u756A \u4ED8 \u30FB \u5BFE \u5C40 \u7D42 \u4E86" : "\u5BBF \u5834 \u756A \u4ED8 \u30FB \u5F15 \u304D \u5206 \u3051";
    const hankoMain = outcome === "win" ? "\u52DD" : outcome === "lose" ? "\u6557" : "\u5F15";
    const hankoSub = isBo3Decided ? outcome === "win" ? "\u5236\u8987" : "\u60DC\u6557" : outcome === "win" ? "\u767D\u661F" : outcome === "lose" ? "\u9ED2\u661F" : "\u5F15\u5206";
    const mainTitle = isBo3 && liveSeries ? isBo3Decided ? outcome === "win" ? "\u30B7\u30EA\u30FC\u30BA\u52DD\u5229\uFF01" : "\u30B7\u30EA\u30FC\u30BA\u6557\u5317" : gameOutcome === "win" ? `\u7B2C${liveSeries.gameNumber}\u6226 \u52DD\u5229\uFF01` : gameOutcome === "lose" ? `\u7B2C${liveSeries.gameNumber}\u6226 \u6557\u5317` : `\u7B2C${liveSeries.gameNumber}\u6226 \u5F15\u304D\u5206\u3051` : outcome === "win" ? st.winReason === "sasaki" ? "\u7279\u6B8A\u52DD\u5229\uFF01" : arcadeRun ? `${arcadeRun.streak}\u9023\u52DD\u9054\u6210\uFF01` : "\u3042\u306A\u305F\u306E\u52DD\u5229" : outcome === "lose" ? "\u6557\u5317" : "\u5F15\u304D\u5206\u3051";
    const subtitle = isOnlineMode() ? isBo3 && liveSeries && bo3Score ? isBo3Decided ? `\u5168${liveSeries.gameNumber}\u6226\u30FB\u30B9\u30B3\u30A2 ${bo3Score.withDraws} \u3067\u6C7A\u7740\uFF01\u540C\u4E00\u30EB\u30FC\u30E0\u30FB\u540C\u4E00\u8A2D\u5B9A\u3067\u518D\u6226\u3067\u304D\u307E\u3059\u3002` : gameOutcome === "draw" ? `\u5F15\u304D\u5206\u3051\u306F\u52DD\u3061\u6570\u306B\u6570\u3048\u307E\u305B\u3093\uFF08\u73FE\u5728 ${bo3Score.withDraws}\uFF09\u3002\u5148\u5F8C\u3092\u5165\u308C\u66FF\u3048\u3066\u7B2C${liveSeries.gameNumber + 1}\u6226\u3078\u3002` : `\u73FE\u5728\u30B9\u30B3\u30A2 ${bo3Score.withDraws}\uFF082\u672C\u5148\u53D6\uFF09\u3002\u5148\u5F8C\u3092\u5165\u308C\u66FF\u3048\u3066\u7B2C${liveSeries.gameNumber + 1}\u6226\u3078\u9032\u307F\u307E\u3059\u3002` : outcome === "win" ? `${opponentShortLabel()}\u306B\u52DD\u5229\uFF01\u540C\u3058\u30EB\u30FC\u30E0\u3067\u518D\u6226\u3067\u304D\u307E\u3059\u3002` : outcome === "lose" ? `${opponentShortLabel()}\u306E\u52DD\u5229\u3002\u540C\u3058\u30EB\u30FC\u30E0\u3067\u518D\u6226\u3067\u304D\u307E\u3059\u3002` : "\u4E92\u3044\u306B\u8B72\u3089\u306C\u5F15\u304D\u5206\u3051\u3068\u306A\u308A\u307E\u3057\u305F\u3002" : arcadeStage && arcadeRun ? outcome === "win" ? `${arcadeStage.stage}\u4EBA\u76EE\uFF1A${arcadeStage.persona.name}\u3092\u6483\u7834\uFF01\u6B21\u306F\u7B2C${arcadeRun.currentStage}\u6226\u3078\u3002` : outcome === "draw" ? `\u5F15\u304D\u5206\u3051\u306E\u305F\u3081\u9023\u52DD\u7D42\u4E86\uFF08\u52DD\u3061\u661F\u52A0\u7B97\u306A\u3057\uFF09\u3002\u9023\u52DD\u8A18\u9332\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002` : `${arcadeStage.stage}\u4EBA\u76EE\uFF1A${arcadeStage.persona.name}\uFF08${arcadeStage.tier.rankName}\uFF09\u306B\u6557\u5317\u3002\u9023\u52DD\u8A18\u9332\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002` : storyEp ? outcome === "win" ? `${storyEp.opponentName}\u306B\u52DD\u5229\uFF01\u7D50\u672B\u4F1A\u8A71\u3078\u9032\u3081\u307E\u3059\u3002` : "\u3053\u306E\u8A71\u306E\u5BFE\u6226\u304B\u3089\u305D\u306E\u307E\u307E\u518D\u6311\u6226\u3067\u304D\u307E\u3059\u3002" : outcome === "win" ? "\u898B\u4E8B\u306A\u91C7\u914D\u3002\u884C\u706F\u306B\u706F\u304C\u3068\u3082\u308A\u307E\u3057\u305F\u3002" : outcome === "lose" ? "\u884C\u706F\u306E\u706B\u304C\u843D\u3061\u307E\u3057\u305F\u3002\u6B21\u306E\u4E00\u6226\u3078\u3002" : "\u4E92\u3044\u306B\u8B72\u3089\u306C\u6C7A\u7740\u3068\u306A\u308A\u307E\u3057\u305F\u3002";
    const leftAndon = renderAndonSvg(outcome === "win" ? "lit" : outcome === "lose" ? "out" : "dim");
    const rightAndon = renderAndonSvg(outcome === "win" ? "lit" : outcome === "lose" ? "out" : "out");
    let bo3BoardHtml = "";
    if (isBo3 && liveSeries && bo3Score) {
      const renderWinDots = (wins, sideCls) => [0, 1].map((i) => `<span class="bo3-win-dot ${sideCls} ${i < wins ? "is-won" : ""}"></span>`).join("");
      const nextDraftSide = getDraftFirstForGame(liveSeries.game1DraftFirst, liveSeries.gameNumber + 1);
      const nextOrderNote = isBo3Ongoing ? `<div class="bo3-next-order">\u6B21\u6226\uFF08\u7B2C${liveSeries.gameNumber + 1}\u6226\uFF09\u306E\u30C9\u30E9\u30D5\u30C8\u5148\u624B\uFF1A${nextDraftSide === me ? "\u3042\u306A\u305F\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09" : `${escapeHtml(opponentShortLabel())}\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09`}</div>` : "";
      const drawNote = liveSeries.draws > 0 ? `<div class="bo3-draw-note">\u5F15\u304D\u5206\u3051\uFF1A${liveSeries.draws}\u6226\uFF08\u52DD\u6570\u52A0\u7B97\u306A\u3057${liveSeries.draws >= 2 && isBo3Ongoing ? "\u30FB2\u672C\u5148\u53D6\u307E\u3067\u4E0A\u9650\u306A\u3057\u3067\u7D99\u7D9A" : ""}\uFF09</div>` : "";
      bo3BoardHtml = `
      <div class="bo3-result-board" data-bo3-result-board="1">
        <div class="bo3-result-head">BO3\uFF082\u672C\u5148\u53D6\uFF09\u30FB\u7B2C${liveSeries.gameNumber}\u6226${isBo3Decided ? "\u3067\u6C7A\u7740" : "\u7D42\u4E86"}</div>
        <div class="bo3-result-score-row">
          <span class="bo3-side-name">\u3042\u306A\u305F</span>
          <span class="bo3-dots">${renderWinDots(bo3Score.myWins, "mine")}</span>
          <span class="bo3-score-num" data-bo3-result-score="${bo3Score.compact}">${bo3Score.myWins} - ${bo3Score.oppWins}</span>
          <span class="bo3-dots">${renderWinDots(bo3Score.oppWins, "opp")}</span>
          <span class="bo3-side-name">${escapeHtml(opponentShortLabel())}</span>
        </div>
        ${drawNote}
        ${nextOrderNote}
      </div>
    `;
    }
    let ctaHtml = "";
    if (isOnlineMode()) {
      const canProceed = ui.online.connected && !ui.online.opponentLeft;
      const isGuestDisconnected = ui.online.role === "guest" && ui.online.peerDisconnected && !ui.online.opponentLeft;
      const isHostWaitingReconnect = ui.online.role === "host" && ui.online.peerDisconnected && !ui.online.opponentLeft;
      const peerNote = ui.online.opponentLeft ? '<div class="online-rematch-note is-warn">\u76F8\u624B\u304C\u30EB\u30FC\u30E0\u3092\u9000\u51FA\u3057\u307E\u3057\u305F</div>' : isHostWaitingReconnect ? '<div class="online-rematch-note is-warn">\u30B2\u30B9\u30C8\u3068\u306E\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F\uFF08\u518D\u63A5\u7D9A\u5F85\u6A5F\u4E2D\u2026\uFF09</div>' : isGuestDisconnected ? '<div class="online-rematch-note is-warn">\u30DB\u30B9\u30C8\u3068\u306E\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u300C\u518D\u63A5\u7D9A\u3092\u8A66\u3059\u300D\u3067\u5FA9\u5E30\u3067\u304D\u307E\u3059\u3002</div>' : isBo3Ongoing ? ui.online.nextGameReadyByPeer ? '<div class="online-rematch-note is-ready">\u76F8\u624B\u304C\u6B21\u6226\u306E\u6E96\u5099\u3092\u5B8C\u4E86\u3057\u307E\u3057\u305F\uFF01</div>' : ui.online.nextGameWaiting ? '<div class="online-rematch-note">\u30DB\u30B9\u30C8\u306E\u6B21\u6226\u958B\u59CB\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026</div>' : "" : ui.online.rematchRequestedByPeer ? '<div class="online-rematch-note is-ready">\u76F8\u624B\u304C\u518D\u6226\u3092\u5E0C\u671B\u3057\u3066\u3044\u307E\u3059\uFF01</div>' : ui.online.rematchWaiting ? '<div class="online-rematch-note">\u30DB\u30B9\u30C8\u306E\u518D\u6226\u958B\u59CB\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026</div>' : "";
      const mainBtn = isGuestDisconnected ? '<button class="btn btn-primary result-cta-main" data-action="online-guest-reconnect">\u518D\u63A5\u7D9A\u3092\u8A66\u3059</button>' : isBo3Ongoing && liveSeries ? ui.online.role === "host" ? `<button class="btn btn-primary result-cta-main" data-action="online-next-game" ${canProceed ? "" : "disabled"}>\u6B21\u306E\u30B2\u30FC\u30E0\u3078\uFF08\u7B2C${liveSeries.gameNumber + 1}\u6226\u3092\u958B\u59CB\uFF09</button>` : `<button class="btn btn-primary result-cta-main" data-action="online-next-game-ready" ${canProceed && !ui.online.nextGameWaiting ? "" : "disabled"}>${ui.online.nextGameWaiting ? "\u6B21\u6226\u6E96\u5099\u5B8C\u4E86\u30FB\u958B\u59CB\u5F85\u3061\u2026" : `\u7B2C${liveSeries.gameNumber + 1}\u6226\u306E\u6E96\u5099\u5B8C\u4E86`}</button>` : ui.online.role === "host" ? `<button class="btn btn-primary result-cta-main" data-action="online-rematch" ${canProceed ? "" : "disabled"}>${isBo3 ? "\u540C\u4E00\u8A2D\u5B9A\u3067\u3082\u3046\u4E00\u5EA6BO3\uFF08\u518D\u6226\uFF09" : "\u3082\u3046\u4E00\u6226\uFF08\u518D\u6226\u3092\u958B\u59CB\uFF09"}</button>` : `<button class="btn btn-primary result-cta-main" data-action="online-rematch" ${canProceed && !ui.online.rematchWaiting ? "" : "disabled"}>${ui.online.rematchWaiting ? "\u518D\u6226\u30EA\u30AF\u30A8\u30B9\u30C8\u9001\u4FE1\u6E08\u307F\u2026" : "\u518D\u6226\u3092\u30EA\u30AF\u30A8\u30B9\u30C8"}</button>`;
      ctaHtml = `
      <div class="result-cta-stack">
        ${peerNote}
        ${mainBtn}
        <div class="result-cta-row">
          <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
          <button class="btn btn-secondary-result" data-action="online-leave">\u30EB\u30FC\u30E0\u3092\u9000\u51FA</button>
        </div>
      </div>
    `;
    } else if (arcadeStage && arcadeRun) {
      ctaHtml = outcome === "win" ? `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="arcade-next-stage">\u6B21\u306E\u76F8\u624B\u3078\uFF08\u7B2C${arcadeRun.currentStage}\u6226\uFF09 \u25B8</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
              <button class="btn btn-secondary-result" data-action="arcade-retire">\u8A18\u9332\u3092\u51FA\u3057\u3066\u7D42\u4E86</button>
            </div>
          </div>
        ` : `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="arcade-open-result">\u9023\u52DD\u8A18\u9332\u30FB\u753B\u50CF\u51FA\u529B\u3078 \u25B8</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
              <button class="btn btn-secondary-result" data-action="arcade-restart">\u3082\u3046\u4E00\u5EA6\u6311\u6226</button>
            </div>
          </div>
        `;
    } else if (storyEp) {
      ctaHtml = outcome === "win" ? `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="story-to-epilogue">\u7D50\u672B\u4F1A\u8A71\u3078\u9032\u3080 \u25B8</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
              <button class="btn btn-secondary-result" data-action="open-story">\u8A71\u9078\u629E\u3078</button>
            </div>
          </div>
        ` : `
          <div class="result-cta-stack">
            <button class="btn btn-primary result-cta-main" data-action="story-retry-battle">\u3053\u306E\u8A71\u306E\u5BFE\u6226\u304B\u3089\u518D\u6311\u6226</button>
            <div class="result-cta-row">
              <button class="btn btn-secondary-result" data-action="story-replay-intro">\u5192\u982D\u4F1A\u8A71\u3078</button>
              <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
              <button class="btn btn-secondary-result" data-action="open-story">\u8A71\u9078\u629E\u3078</button>
            </div>
          </div>
        `;
    } else {
      ctaHtml = `
      <div class="result-cta-stack">
        <button class="btn btn-primary result-cta-main" data-action="new-game">\u3082\u3046\u4E00\u6226\uFF08\u518D\u6226\uFF09</button>
        <div class="result-cta-row">
          <button class="btn btn-secondary-result" data-action="dismiss-result-overlay">\u76E4\u9762\u3092\u78BA\u8A8D</button>
          <button class="btn btn-secondary-result" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u3078</button>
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
              <span class="result-stat-label">\u7D4C\u904E\u5DE1</span>
              <span class="result-stat-val">\u7B2C${st.round}\u5DE1</span>
            </div>
            <div class="result-stat-chip">
              <span class="result-stat-label">\u7DCF\u624B\u6570</span>
              <span class="result-stat-val">${st.turnCount}\u624B</span>
            </div>
            <div class="result-stat-chip">
              <span class="result-stat-label">\u6B8B\u5B58\uFF08\u5DF1 / \u6575\uFF09</span>
              <span class="result-stat-val">${myAlive} / ${oppAlive}</span>
            </div>
          </div>

          ${ctaHtml}
        </div>
      </div>
    </div>
  `;
  }
  function renderOnlineDisconnectOverlay(st) {
    if (!isOnlineMode() || !ui.online.peerDisconnected || st.phase === "end") return "";
    const isLeft = ui.online.opponentLeft;
    const isHost = ui.online.role === "host";
    const title = isLeft ? "\u76F8\u624B\u304C\u9000\u51FA\u3057\u307E\u3057\u305F" : "\u76F8\u624B\u3068\u306E\u63A5\u7D9A\u304C\u5207\u308C\u307E\u3057\u305F";
    const body = isLeft ? "\u76F8\u624B\u304C\u30EB\u30FC\u30E0\u304B\u3089\u9000\u51FA\u3057\u305F\u305F\u3081\u3001\u3053\u306E\u5BFE\u5C40\u306F\u7D42\u4E86\u3068\u306A\u308A\u307E\u3059\u3002" : isHost ? `\u30B2\u30B9\u30C8\u304C\u540C\u3058\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\uFF08${ui.online.roomCode}\uFF09\u3067\u518D\u63A5\u7D9A\u3059\u308B\u3068\u3001\u73FE\u5728\u306E\u76E4\u9762\u304B\u3089\u9014\u4E2D\u5FA9\u5E30\u3067\u304D\u307E\u3059\u3002\u305D\u306E\u307E\u307E\u7D42\u4E86\u3059\u308B\u3053\u3068\u3082\u53EF\u80FD\u3067\u3059\u3002` : "\u30DB\u30B9\u30C8\u306E\u30EB\u30FC\u30E0\u304C\u958B\u3044\u3066\u3044\u308C\u3070\u300C\u518D\u63A5\u7D9A\u3092\u8A66\u3059\u300D\u3067\u73FE\u5728\u306E\u76E4\u9762\u3078\u9014\u4E2D\u5FA9\u5E30\u3067\u304D\u307E\u3059\u3002";
    return `
    <div class="modal-backdrop online-disconnect-backdrop" data-online-disconnect="1">
      <div class="modal-sheet online-disconnect-sheet" data-stop-prop="1">
        <div class="modal-head">
          <span class="modal-title">${escapeHtml(title)}</span>
        </div>
        <div class="modal-body">
          <div class="detail-effect-box">${escapeHtml(ui.online.disconnectMessage || body)}</div>
          ${!isLeft ? `<p class="online-disconnect-hint">${escapeHtml(body)}</p>` : ""}
          ${!isLeft && !isHost ? '<button class="btn btn-primary" data-action="online-guest-reconnect">\u518D\u63A5\u7D9A\u3092\u8A66\u3059</button>' : ""}
          <button class="btn ${isLeft || isHost ? "btn-primary" : ""}" data-action="online-leave">\u5BFE\u6226\u3092\u7D42\u4E86\u3057\u3066\u5BFE\u6226\u9078\u629E\u3078</button>
        </div>
      </div>
    </div>
  `;
  }
  function renderDesktopRoster(st) {
    const me = localSide();
    const opp = remoteSide();
    const renderMini = (side) => {
      const picks = st.picks[side];
      if (!picks.length) return `<div style="font-size:11px;color:var(--ink-muted);">\u672A\u30D4\u30C3\u30AF</div>`;
      return picks.map((cid) => {
        const c = getCard(cid);
        const unit = st.units.find((u) => u.side === side && u.cardId === cid);
        const isReserve = !unit && st.reserve[side] === cid;
        const dead = unit && unit.hp <= 0;
        const hpLabel = unit ? dead ? "\u7834\u58CA" : `\u2665${unit.hp}` : isReserve ? `\u63A7\u3048 \u2665${c.hp}` : `\u2665${c.hp}`;
        return `
          <div class="pick-slot filled ${c.threat ? "is-threat" : ""}" style="${dead ? "opacity:0.45;" : ""}"
               data-action="open-detail" data-card-id="${cid}" ${unit ? `data-uid="${unit.uid}"` : ""}>
            <img class="pick-slot-thumb" src="${c.artPath}" alt="${escapeHtml(c.name)}">
            <span class="pick-slot-name">${escapeHtml(c.name)} (${hpLabel})</span>
          </div>
        `;
      }).join("");
    };
    const enemyHeading = `\u6575\u8ECD(${escapeHtml(opponentShortLabel())})`;
    return `
    <div class="desktop-roster">
      <div class="desktop-roster-grid">
        <div>
          <div style="font-size:10px;font-weight:700;color:var(--accent-vermilion);margin-bottom:3px;">${enemyHeading}</div>
          <div style="display:flex;flex-direction:column;gap:3px;">${renderMini(opp)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:700;color:var(--bg-night);margin-bottom:3px;">\u81EA\u8ECD(\u3042\u306A\u305F)</div>
          <div style="display:flex;flex-direction:column;gap:3px;">${renderMini(me)}</div>
        </div>
      </div>
    </div>
  `;
  }
  function renderDesktopLog(st) {
    const lines = st.log.slice(-30).reverse().map((line) => `<div class="log-line">${escapeHtml(line)}</div>`).join("");
    return `
    <div class="desktop-log">
      <div class="desktop-log-head">\u5BFE\u5C40\u8A18\u9332\uFF08\u6700\u65B0\u9806\uFF09</div>
      <div class="desktop-log-body">${lines}</div>
    </div>
  `;
  }
  function renderModal(st) {
    if (!ui.modal) return "";
    if (ui.modal === "detail" && ui.modalCardId) {
      const c = getCard(ui.modalCardId);
      const unit = ui.modalUnitUid ? st.units.find((u) => u.uid === ui.modalUnitUid) : void 0;
      const displayName = unitDisplayTitle(c.id, unit?.isCurry);
      const displayArt = unitArtPath(c.id, unit?.isCurry);
      const hpText = unit ? `${Math.max(unit.hp, 0)} / ${unit.maxhp}` : `${c.hp}`;
      const shape = getPieceShapeForCard(c.id);
      const moveMeta = MOVE_BADGE_META[c.move];
      const expLabel = c.expansionId === "exp02" ? "\u7B2C2\u5F3E \u30AB\u30EC\u30FC\u7DE8\uFF08\u516D\u89D2\u99D2\uFF09" : "\u7B2C1\u5F3E \u57FA\u672C\u30BB\u30C3\u30C8\uFF08\u5C06\u68CB\u99D2\uFF09";
      const previewUnit = unit ?? {
        uid: "preview",
        cardId: c.id,
        side: "A",
        x: c.id === "uyu" ? 0 : 1,
        y: 3,
        hp: c.hp,
        maxhp: c.hp,
        charged: c.id === "ham",
        sealed: 0,
        moveLock: 0,
        centerCount: 0
      };
      const rangeGeom = getUnitRangeGeometry(st, previewUnit);
      const hasBlindSpot = c.id === "ham" || c.id === "uyu";
      return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet ${c.threat ? "is-threat" : ""}" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">${escapeHtml(displayName)}</span>
            <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
          </div>
          <div class="modal-body">
            <div class="detail-hero">
              <div class="detail-art-frame">
                <img src="${displayArt}" alt="${escapeHtml(displayName)}">
              </div>
              <div class="detail-meta">
                ${c.threat ? '<span class="inspector-tag tag-threat" style="width:max-content;">\u26A0 \u8981\u6CE8\u610F\u30AB\u30FC\u30C9</span>' : ""}
                <div style="font-size:11px;font-weight:700;opacity:0.85;">${expLabel}</div>
                ${c.role ? `<div style="font-size:12px;font-weight:700;">\u5F79\u5272\uFF1A${escapeHtml(c.role)}</div>` : ""}
                <div style="font-size:16px;font-weight:700;">\u2665 HP ${hpText}</div>
                <span class="move-tone-pill tone-${moveMeta.tone}" style="width:max-content;">${escapeHtml(moveMeta.tag)}\uFF1A${escapeHtml(MOVE_DETAIL[c.move])}</span>
              </div>
            </div>
            <div class="detail-diagrams-row">
              <div class="detail-diagram-card">
                <div class="detail-diagram-title">\u79FB\u52D5\u7BC4\u56F2\uFF083\xD73\u30FB\u99D2\u5F62\uFF09</div>
                <div class="detail-diagram-body">
                  ${renderMoveDiagramLargeSVG(c.move, shape, { threat: !!c.threat, className: "detail-move-svg" })}
                  <div class="detail-diagram-legend">
                    <strong>${escapeHtml(MOVE_LABEL[c.move])}</strong>
                    <span>${escapeHtml(MOVE_DETAIL[c.move])}</span>
                  </div>
                </div>
              </div>
              <div class="detail-diagram-card">
                <div class="detail-diagram-title">\u30A2\u30AF\u30C6\u30A3\u30D6\u5C04\u7A0B\u5F62\u72B6</div>
                <div class="detail-diagram-body">
                  ${renderCardRangePreviewSVG(c.id)}
                  <div class="detail-diagram-legend">
                    <strong>${escapeHtml(rangeGeom.shapeLabel)}</strong>
                    ${hasBlindSpot ? '<span class="detail-blind-note">\xD7\u5370\uFF1D\u5C4A\u304B\u306A\u3044\u6B7B\u89D2</span>' : "<span>\u76E4\u9762\u3067\u306E\u5C4A\u304F\u5F62</span>"}
                  </div>
                </div>
              </div>
            </div>
            <div class="detail-effect-box">${escapeHtml(unit?.isCurry ? "\u300E\u30AB\u30EC\u30FC\u300F\u306B\u5909\u8EAB\u6E08\u307F\uFF08\u6700\u5927HP6\uFF0F\u96A3\u63A5\u3059\u308B\u65751\u4F53\u306B3\u30C0\u30E1\u30FC\u30B8\uFF09" : c.text)}</div>
            ${c.keywords && c.keywords.length > 0 ? `<div class="detail-keywords-row">${c.keywords.map((kw) => `<span class="detail-kw-chip"># ${escapeHtml(kw)}</span>`).join("")}</div>` : ""}
          </div>
        </div>
      </div>
    `;
    }
    if (ui.modal === "roster") {
      const renderList = (side) => {
        const picks = st.picks[side];
        if (!picks.length) return `<div style="font-size:12px;color:var(--ink-muted);">\u307E\u3060\u30D4\u30C3\u30AF\u3055\u308C\u3066\u3044\u307E\u305B\u3093</div>`;
        return picks.map((cid) => {
          const c = getCard(cid);
          const u = st.units.find((x) => x.side === side && x.cardId === cid);
          const isReserve = !u && st.reserve[side] === cid;
          const dead = u && u.hp <= 0;
          const hp = u ? dead ? "\u7834\u58CA\u6E08" : `HP ${u.hp}/${u.maxhp}` : isReserve ? `\u63A7\u3048 (HP ${c.hp})` : `HP ${c.hp}`;
          return `
            <div class="roster-item ${c.threat ? "is-threat" : ""} ${dead ? "is-dead" : ""}"
                 data-action="open-detail" data-card-id="${cid}" ${u ? `data-uid="${u.uid}"` : ""}>
              <div class="draft-art-window"><img src="${c.artPath}" alt="${escapeHtml(c.name)}"></div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                  <strong class="font-display" style="font-size:12.5px;">${escapeHtml(c.name)}</strong>
                  <span style="font-size:11px;font-weight:700;">${hp}</span>
                </div>
                <div style="display:flex;align-items:center;gap:5px;margin-top:2px;">
                  ${renderMoveDotsSVG(c.move, "move-dots")}
                  <span style="font-size:11px;line-height:1.25;">${escapeHtml(c.text)}</span>
                </div>
              </div>
            </div>
          `;
        }).join("");
      };
      const me = localSide();
      const opp = remoteSide();
      const enemyTitle = `\u6575\u8ECD\uFF08${escapeHtml(opponentFullLabel())}\uFF09`;
      return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">\u4E21\u8ECD\u306E\u53D6\u5F97\u672D\uFF08\u30BF\u30C3\u30D7\u3067\u8A73\u7D30\uFF09</span>
            <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
          </div>
          <div class="modal-body">
            <div class="roster-section-title enemy">${enemyTitle} ${st.picks[opp].length}/3</div>
            <div class="roster-list">${renderList(opp)}</div>
            <div class="roster-section-title player">\u81EA\u8ECD\uFF08\u3042\u306A\u305F\uFF09 ${st.picks[me].length}/3</div>
            <div class="roster-list">${renderList(me)}</div>
          </div>
        </div>
      </div>
    `;
    }
    if (ui.modal === "log") {
      const lines = st.log.slice().reverse().map((l) => `<div class="log-line">${escapeHtml(l)}</div>`).join("");
      return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">\u5BFE\u5C40\u8A18\u9332\uFF08\u5168${st.log.length}\u4EF6\uFF09</span>
            <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
          </div>
          <div class="modal-body"><div class="log-list">${lines}</div></div>
        </div>
      </div>
    `;
    }
    if (ui.modal === "settings") {
      if (isOnlineMode()) {
        const cfg = ui.online.syncedConfig ?? getCurrentOnlineConfig();
        const s = ui.online.series;
        const bo3Line = s && s.matchFormat === "bo3" ? `<br>BO3\u9032\u884C\uFF1A\u7B2C${s.gameNumber}\u6226\uFF08\u30B9\u30B3\u30A2 ${formatSeriesScoreFromPerspective(s, localSide()).withDraws}\uFF09` : "";
        return `
        <div class="modal-backdrop" data-action="close-modal">
          <div class="modal-sheet" data-stop-prop="1">
            <div class="modal-head">
              <span class="modal-title">\u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u5C40\u30E1\u30CB\u30E5\u30FC</span>
              <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\uFF1A${escapeHtml(ui.online.roomCode)}</strong>\uFF08${ui.online.role === "host" ? "\u30DB\u30B9\u30C8" : "\u30B2\u30B9\u30C8"}\uFF09<br>
                \u4F7F\u7528\u5F3E\uFF1A${escapeHtml(formatActiveExpansionsSummary(cfg.expansionIds))}<br>
                \u62BD\u9078\u65B9\u5F0F\uFF1A${cfg.lottery === "competitive" ? "\u7AF6\u6280\u62BD\u9078" : "\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0"} \uFF0F \u52DD\u5229\u6761\u4EF6\uFF1A${cfg.killsToWin === 3 ? "3\u4F53\u5168\u6EC5" : "2\u4F53\u7834\u58CA\u6226"}<br>
                \u5BFE\u6226\u5F62\u5F0F\uFF1A${escapeHtml(onlineMatchFormatLabel(cfg.matchFormat))}${bo3Line}
              </div>
              <button class="btn btn-primary" data-action="online-leave">\u30EB\u30FC\u30E0\u3092\u9000\u51FA\u3057\u3066\u5BFE\u6226\u9078\u629E\u3078</button>
              <button class="btn" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u3078\u623B\u308B</button>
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
              <span class="modal-title">\u30A2\u30FC\u30B1\u30FC\u30C9\u5BFE\u5C40\u30E1\u30CB\u30E5\u30FC</span>
              <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>\u7B2C${arcadeStage.stage}\u6226\u30FB${escapeHtml(arcadeStage.persona.name)}\uFF08${escapeHtml(arcadeStage.tier.rankName)}\uFF09</strong><br>
                \u73FE\u5728\u9023\u52DD\uFF1A${ui.arcadeRun.streak}\u9023\u52DD \uFF0F \u4F7F\u7528\u5F3E\uFF1A${escapeHtml(arcadeStage.expansionLabel)}<br>
                \u30EB\u30FC\u30EB\uFF1A\u7AF6\u6280\u62BD\u9078\u30FB${arcadeStage.killsToWin === 2 ? "\u5909\u52472\u4F53\u7834\u58CA\u6226" : "3\u4F53\u5168\u6EC5"}\uFF08\u6557\u5317\u30FB\u5F15\u5206\u3067\u7D42\u4E86\uFF09
              </div>
              <button class="btn btn-primary" data-action="arcade-retire">\u9023\u6226\u3092\u9014\u4E2D\u7D42\u4E86\u3057\u3066\u8A18\u9332\u753B\u9762\u3078</button>
              <button class="btn" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u3078\u623B\u308B</button>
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
              <span class="modal-title">${escapeHtml(storyEp.numeral)}\u30FB\u5BFE\u5C40\u30E1\u30CB\u30E5\u30FC</span>
              <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
            </div>
            <div class="modal-body">
              <div class="detail-effect-box">
                <strong>${escapeHtml(storyEp.numeral)}\u300E${escapeHtml(storyEp.title)}\u300F</strong><br>
                \u76F8\u624B\uFF1A${escapeHtml(storyEp.opponentName)}\uFF08\u56FA\u5B9A3\u679A\u69CB\u6210\uFF09<br>
                ${escapeHtml(storyEp.draftHint)}
              </div>
              <button class="btn btn-primary" data-action="story-retry-battle">\u3053\u306E\u8A71\u306E\u5BFE\u6226\u3092\u6700\u521D\u304B\u3089\u3084\u308A\u76F4\u3059</button>
              ${storyEp.isFixedTutorial ? '<button class="btn" data-action="skip-tutorial">\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB\u3092\u30B9\u30AD\u30C3\u30D7\u3057\u3066\u7D50\u672B\u3078</button>' : ""}
              <button class="btn" data-action="story-replay-intro">\u5192\u982D\u4F1A\u8A71\u304B\u3089\u3084\u308A\u76F4\u3059</button>
              <button class="btn" data-action="open-story">\u8A71\u9078\u629E\u3078\u623B\u308B</button>
              <button class="btn" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u3078\u623B\u308B</button>
            </div>
          </div>
        </div>
      `;
      }
      const modalExpChips = EXPANSION_SLOTS.filter((s) => s.implemented).map((slot) => {
        const isOn = ui.activeExpansions.includes(slot.id);
        return `
          <button
            type="button"
            class="modal-exp-chip ${isOn ? "is-on" : "is-off"}"
            data-action="toggle-expansion"
            data-exp-id="${slot.id}"
            aria-pressed="${isOn}"
          >
            <span>${escapeHtml(slot.badge)} ${escapeHtml(slot.shortName)}</span>
            <span class="modal-exp-state">${isOn ? "ON" : "OFF"}</span>
          </button>
        `;
      }).join("");
      return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">\u5BFE\u5C40\u8A2D\u5B9A\u30FB\u65B0\u3057\u3044\u8A66\u5408</span>
            <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
          </div>
          <div class="modal-body">
            <div class="settings-group">
              <label>\u4F7F\u7528\u5F3E\uFF08${escapeHtml(formatActiveExpansionsSummary(ui.activeExpansions))}\uFF09</label>
              <div class="modal-exp-chip-row">${modalExpChips}</div>
              ${ui.expansionMinWarn ? '<div class="exp-min-warn">\u203B\u6700\u4F4E1\u5F3E\u306FON\u5FC5\u9808\u3067\u3059</div>' : ""}
            </div>
            <div class="settings-group">
              <label for="opt-lottery">\u62BD\u9078\u65B9\u5F0F</label>
              <select id="opt-lottery">
                <option value="competitive" ${ui.lottery === "competitive" ? "selected" : ""}>\u7AF6\u6280\u62BD\u9078\uFF08\u8981\u6CE8\u610F\u6700\u59272\u30FB\u5BFE\u7B56\u4FDD\u8A3C\uFF09</option>
                <option value="random" ${ui.lottery === "random" ? "selected" : ""}>\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0\u62BD\u9078\uFF08\u5168${getTotalCardsForExpansions(ui.activeExpansions)}\u679A\uFF09</option>
              </select>
            </div>
            <div class="settings-group">
              <label for="opt-kills">\u52DD\u5229\u6761\u4EF6</label>
              <select id="opt-kills">
                <option value="3" ${ui.killsToWin === 3 ? "selected" : ""}>\u6A19\u6E96\uFF08\u76E4\u9762\u5168\u6EC5\u30FB3\u4F53\u6483\u7834\uFF09</option>
                <option value="2" ${ui.killsToWin === 2 ? "selected" : ""}>2\u4F53\u7834\u58CA\u6226\uFF08\u7279\u6B8A\u30EB\u30FC\u30EB\uFF09</option>
              </select>
            </div>
            <div style="font-size:11.5px;line-height:1.45;color:var(--ink-muted);">
              \u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\uFF1A12R\u6700\u5F8C\u52171\u30C0\u30E1 \u2192 14R2\u5217\u76EE\u307E\u30671\u30C0\u30E1 \u2192 16R\u5168\u30DE\u30B91\u30C0\u30E1 \u2192 18R\u5168\u30DE\u30B92\u30C0\u30E1\uFF08\u30E9\u30A6\u30F3\u30C9\u7D42\u4E86\u6642\u30FB\u4E21\u8005\u540C\u6642\uFF09
            </div>
            <button class="btn btn-primary" data-action="apply-settings">\u3053\u306E\u8A2D\u5B9A\u3067\u65B0\u3057\u3044\u8A66\u5408\u3092\u59CB\u3081\u308B</button>
            <button class="btn" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u3078\u623B\u308B</button>
          </div>
        </div>
      </div>
    `;
    }
    if (ui.modal === "story-soft-guard") {
      return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet" data-stop-prop="1">
          <div class="modal-head">
            <span class="modal-title">\u5BBF\u306E\u5EA7\u5B66\u306E\u3054\u6848\u5185</span>
            <button class="icon-btn" data-action="close-modal">\u9589\u3058\u308B</button>
          </div>
          <div class="modal-body">
            <div class="detail-effect-box">\u307E\u305A\u306F3\u5206\u3067\u5206\u304B\u308B\u30B9\u30C8\u30FC\u30EA\u30FC\uFF08\u5EA7\u5B66\uFF09\u304B\u3089\u59CB\u3081\u307E\u3059\u304B\uFF1F</div>
            <div class="result-cta-row">
              <button class="btn" data-action="soft-guard-battle">\u3053\u306E\u307E\u307E\u5BFE\u6226\u3059\u308B</button>
              <button class="btn btn-primary" data-action="soft-guard-story">\u30B9\u30C8\u30FC\u30EA\u30FC\u3078</button>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    return "";
  }
  function renderTitleScreen() {
    const showOnboarding = shouldShowStoryOnboarding();
    const storyDisabled = !STORY_ENABLED;
    const best = ui.arcadeBest;
    const arcadeSub = best.bestStreak > 0 ? `CPU\u9023\u6226\u30FB\u6700\u9AD8 ${best.bestStreak}\u9023\u52DD\uFF08\u7B2C${best.bestStage}\u6226\u5230\u9054\uFF09` : "CPU\u9023\u6226\u30FB\u52DD\u3061\u629C\u304D\u756A\u4ED8";
    return `
    <div class="title-screen">
      <div class="title-inner">
        <header class="title-hero">
          <h1 class="title-logo-lockup" aria-label="\u30BF\u30FC\u30F3\u30BF\uFF08TURN-TA\uFF09">
            <img class="title-logo-img" src="assets/logo.png" alt="\u30BF\u30FC\u30F3\u30BF TURN-TA">
          </h1>
          <p class="title-catchcopy">\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u306E\u5BBF\u30FB\u756A\u4ED8\u5408\u6226</p>
          <div class="title-exp-badge">${CURRENT_EXPANSION_BADGE}</div>
        </header>

        <nav class="title-menu" aria-label="\u30E1\u30A4\u30F3\u30E1\u30CB\u30E5\u30FC">
          <button
            type="button"
            class="kifuda-btn ${storyDisabled ? "is-disabled" : ""} ${showOnboarding ? "is-onboarding" : ""}"
            data-action="open-story"
            ${storyDisabled ? 'disabled aria-disabled="true"' : ""}
          >
            <div class="kifuda-text">
              <span class="kifuda-main">\u30B9\u30C8\u30FC\u30EA\u30FC</span>
              <span class="kifuda-sub">\u5BBF\u306E\u5EA7\u5B66\u30FB\u30C1\u30E5\u30FC\u30C8\u30EA\u30A2\u30EB</span>
            </div>
            ${storyDisabled ? '<span class="shikomi-stamp">\u4ED5\u8FBC\u307F\u4E2D</span>' : '<span class="kifuda-arrow">\u25B8</span>'}
            ${showOnboarding ? '<span class="kifuda-onboarding-badge">\u307E\u305A\u306F\u3053\u3053\u304B\u3089</span>' : ""}
          </button>

          <button type="button" class="kifuda-btn is-arcade-entry" data-action="open-arcade">
            <div class="kifuda-text">
              <span class="kifuda-main">\u30A2\u30FC\u30B1\u30FC\u30C9</span>
              <span class="kifuda-sub">${escapeHtml(arcadeSub)}</span>
            </div>
            <div class="kifuda-right-pack">
              ${best.bestStreak > 0 ? `<span class="kifuda-best-chip">\u6700\u9AD8${best.bestStreak}\u9023\u52DD</span>` : '<span class="kifuda-new-chip">\u9023\u6226</span>'}
              <span class="kifuda-arrow">\u25B8</span>
            </div>
          </button>

          <button type="button" class="kifuda-btn" data-action="open-match-select">
            <div class="kifuda-text">
              <span class="kifuda-main">\u5BFE\u6226</span>
              <span class="kifuda-sub">CPU\u6226\u30FB\u30D5\u30EC\u30F3\u30C9\u6226</span>
            </div>
            <span class="kifuda-arrow">\u25B8</span>
          </button>

          <div class="title-menu-pair">
            <button type="button" class="kifuda-btn kifuda-btn-compact" data-action="open-dex">
              <div class="kifuda-text">
                <span class="kifuda-main">\u672D\u4E00\u89A7</span>
                <span class="kifuda-sub">\u30AB\u30FC\u30C9\u30FB\u7528\u8A9E</span>
              </div>
              <span class="kifuda-arrow">\u25B8</span>
            </button>

            <button type="button" class="kifuda-btn kifuda-btn-compact" data-action="open-settings-screen">
              <div class="kifuda-text">
                <span class="kifuda-main">\u8A2D\u5B9A</span>
                <span class="kifuda-sub">\u97F3\u30FB\u30EB\u30FC\u30EB</span>
              </div>
              <span class="kifuda-arrow">\u25B8</span>
            </button>
          </div>
        </nav>

        <footer class="title-footer">
          <button type="button" class="title-sound-toggle ${sfx.muted ? "is-muted" : ""}" data-action="toggle-mute">
            <span class="title-sound-dot"></span>
            <span>\u97F3 ${sfx.muted ? "OFF" : "ON"}</span>
          </button>
          <span class="title-version">${APP_VERSION}</span>
        </footer>
      </div>
    </div>
  `;
  }
  function renderSubScreenHeader(title, sub) {
    return `
    <header class="sub-header">
      <button type="button" class="sub-back-btn" data-action="go-title">\u2190 \u30BF\u30A4\u30C8\u30EB</button>
      <div class="sub-header-title-wrap">
        <h1 class="sub-header-title">${escapeHtml(title)}</h1>
        ${sub ? `<span class="sub-header-sub">${escapeHtml(sub)}</span>` : ""}
      </div>
      <span class="sub-header-spacer" aria-hidden="true"></span>
    </header>
  `;
  }
  function renderMatchExpansionGrid() {
    const activeSet = new Set(ui.activeExpansions);
    const poolTotal = getTotalCardsForExpansions(ui.activeExpansions);
    const slotsHtml = EXPANSION_SLOTS.map((slot) => {
      if (!slot.implemented) {
        return `
        <div class="exp-slot-tile is-future" data-exp-slot="${slot.id}" aria-disabled="true">
          <div class="exp-slot-top">
            <span class="exp-slot-badge">${escapeHtml(slot.badge)}</span>
            <span class="exp-slot-status is-future">\u4ED5\u8FBC\u307F\u4E2D</span>
          </div>
          <div class="exp-slot-name">\u672A\u958B\u653E</div>
        </div>
      `;
      }
      const isOn = activeSet.has(slot.id);
      const isLockedLast = isOn && activeSet.size === 1;
      return `
      <button
        type="button"
        class="exp-slot-tile ${isOn ? "is-on" : "is-off"} ${isLockedLast ? "is-last-on" : ""}"
        data-action="toggle-expansion"
        data-exp-id="${slot.id}"
        data-exp-slot="${slot.id}"
        aria-pressed="${isOn}"
        title="${escapeHtml(slot.title)}\uFF08${slot.cardCount}\u679A\uFF09"
      >
        <div class="exp-slot-top">
          <span class="exp-slot-badge">${escapeHtml(slot.badge)}</span>
          <span class="exp-slot-status ${isOn ? "is-on" : "is-off"}">${isOn ? "ON" : "OFF"}</span>
        </div>
        <div class="exp-slot-name">${escapeHtml(slot.shortName)}<span class="exp-slot-count">${slot.cardCount}</span></div>
      </button>
    `;
    }).join("");
    return `
    <section class="exp-board-card" aria-label="\u4F7F\u7528\u30A8\u30AD\u30B9\u30D1\u30F3\u30B7\u30E7\u30F3\u9078\u629E">
      <div class="exp-board-head">
        <span class="exp-board-title">\u53CE\u9332\u5F3E\uFF08\u30BF\u30C3\u30D7\u3067ON/OFF\uFF09</span>
        <span class="exp-board-pool-pill" data-pool-total="${poolTotal}">${ui.activeExpansions.length}\u5F3E\u30FB\u5168${poolTotal}\u679A</span>
      </div>
      <div class="exp-grid-9">${slotsHtml}</div>
      ${ui.expansionMinWarn ? '<div class="exp-min-warn" role="status">\u6700\u4F4E1\u5F3E\u306FON\u5FC5\u9808\u3067\u3059\uFF08\u3059\u3079\u3066OFF\u306B\u306F\u3067\u304D\u307E\u305B\u3093\uFF09</div>' : ""}
    </section>
  `;
  }
  function renderDexExpansionTabBar() {
    const registered = getAllExpansions();
    const totalAll = registered.reduce((sum, e) => sum + e.cards.length, 0);
    const expTabs = registered.map((exp) => {
      const slot = EXPANSION_SLOTS.find((s) => s.id === exp.id);
      const label = slot ? `${slot.badge}\uFF1A${slot.shortName}` : exp.name;
      const active = ui.dexExpansion === exp.id;
      return `<button type="button" class="exp-tab ${active ? "active" : ""}" role="tab" aria-selected="${active}" data-action="set-dex-expansion" data-value="${exp.id}">${escapeHtml(label)} (${exp.cards.length})</button>`;
    }).join("");
    return `
    <div class="exp-tab-bar" role="tablist" aria-label="\u53CE\u9332\u5F3E\u30D5\u30A3\u30EB\u30BF">
      ${expTabs}
      <button type="button" class="exp-tab ${ui.dexExpansion === "all" ? "active" : ""}" role="tab" aria-selected="${ui.dexExpansion === "all"}" data-action="set-dex-expansion" data-value="all">\u5168\u5F3E (${totalAll}\u679A)</button>
    </div>
  `;
  }
  function renderMatchSelectScreen() {
    const poolTotal = getTotalCardsForExpansions(ui.activeExpansions);
    const summaryLabel = formatActiveExpansionsSummary(ui.activeExpansions);
    return `
    <div class="sub-screen match-select-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader("\u5BFE\u6226", "CPU\u6226\u30FB\u30D5\u30EC\u30F3\u30C9\u6226")}
        ${renderMatchExpansionGrid()}

        <section class="mode-card mode-card-rules" aria-label="\u5171\u901A\u5BFE\u5C40\u30EB\u30FC\u30EB">
          <div class="mode-rules-grid">
            <div class="mode-option-group">
              <div class="mode-option-label">\u62BD\u9078\u65B9\u5F0F</div>
              <div class="seg-group" role="radiogroup" aria-label="\u62BD\u9078\u65B9\u5F0F">
                <button
                  type="button"
                  class="seg-btn ${ui.lottery === "competitive" ? "active" : ""}"
                  data-action="set-lottery"
                  data-value="competitive"
                >
                  <span class="seg-main">\u7AF6\u6280\u62BD\u9078</span>
                  <span class="seg-sub">\u8981\u6CE8\u610F\u6700\u59272\u30FB\u5BFE\u7B56\u4FDD\u8A3C</span>
                </button>
                <button
                  type="button"
                  class="seg-btn ${ui.lottery === "random" ? "active" : ""}"
                  data-action="set-lottery"
                  data-value="random"
                >
                  <span class="seg-main">\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0</span>
                  <span class="seg-sub">\u5168${poolTotal}\u679A\u304B\u3089\u7121\u4F5C\u70BA9\u679A</span>
                </button>
              </div>
            </div>

            <div class="mode-option-group">
              <div class="mode-option-label">\u52DD\u5229\u6761\u4EF6</div>
              <div class="seg-group" role="radiogroup" aria-label="\u52DD\u5229\u6761\u4EF6">
                <button
                  type="button"
                  class="seg-btn ${ui.killsToWin === 3 ? "active" : ""}"
                  data-action="set-kills"
                  data-value="3"
                >
                  <span class="seg-main">3\u4F53\u5168\u6EC5</span>
                  <span class="seg-sub">\u6A19\u6E96v0.9\u30EB\u30FC\u30EB</span>
                </button>
                <button
                  type="button"
                  class="seg-btn ${ui.killsToWin === 2 ? "active" : ""}"
                  data-action="set-kills"
                  data-value="2"
                >
                  <span class="seg-main">2\u4F53\u7834\u58CA\u6226</span>
                  <span class="seg-sub">\u77ED\u671F\u6C7A\u6226\u30EB\u30FC\u30EB</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div class="match-mode-stack">
          <section class="mode-card mode-card-cpu">
            <div class="mode-card-head">
              <div>
                <h2 class="mode-card-title">CPU\u5BFE\u6226</h2>
                <p class="mode-card-desc">${escapeHtml(summaryLabel)}\uFF0F\u5168${poolTotal}\u679A\u30D7\u30FC\u30EB</p>
              </div>
              <span class="mode-ready-tag">\u5BFE\u5C40\u53EF</span>
            </div>
            <button type="button" class="btn btn-primary mode-start-btn" data-action="start-cpu-match">
              CPU\u5BFE\u6226\u3092\u59CB\u3081\u308B
            </button>
          </section>

          <section class="mode-card mode-card-online">
            <div class="mode-card-head">
              <div>
                <h2 class="mode-card-title">\u30D5\u30EC\u30F3\u30C9\u5BFE\u6226</h2>
                <p class="mode-card-desc">\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9\u30671\u5BFE1\uFF08PeerJS P2P\u30FB\u767B\u9332\u4E0D\u8981\uFF09</p>
              </div>
              <span class="mode-ready-tag is-online">\u30AA\u30F3\u30E9\u30A4\u30F3</span>
            </div>
            <div class="online-entry-row">
              <button type="button" class="btn btn-primary online-entry-btn" data-action="open-online-host">
                \u30EB\u30FC\u30E0\u3092\u4F5C\u308B
              </button>
              <button type="button" class="btn online-entry-btn" data-action="open-online-guest">
                \u30B3\u30FC\u30C9\u3067\u53C2\u52A0
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
  }
  function renderOnlineLobbyScreen() {
    const on = ui.online;
    const cfg = normalizeOnlineMatchConfig(on.syncedConfig ?? getCurrentOnlineConfig());
    const poolTotal = getTotalCardsForExpansions(cfg.expansionIds);
    const expSummary = formatActiveExpansionsSummary(cfg.expansionIds);
    const lotteryLabel = cfg.lottery === "competitive" ? "\u7AF6\u6280\u62BD\u9078\uFF08\u5BFE\u7B56\u4FDD\u8A3C\uFF09" : `\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0\uFF08\u5168${poolTotal}\u679A\uFF09`;
    const killsLabel = cfg.killsToWin === 3 ? "3\u4F53\u5168\u6EC5\uFF08\u6A19\u6E96\uFF09" : "2\u4F53\u7834\u58CA\u6226";
    const formatLabel = onlineMatchFormatLabel(cfg.matchFormat);
    const orderLabel = cfg.matchFormat === "bo3" ? `${draftFirstPrefLabel(cfg.draftFirstPref)}\u30FB\u6BCE\u6226\u4EA4\u4EE3` : draftFirstPrefLabel(cfg.draftFirstPref);
    let bodyHtml = "";
    if (on.lobbyView === "host-creating") {
      bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="online-status-banner is-loading">PeerJS\u30B7\u30B0\u30CA\u30EA\u30F3\u30B0\u3078\u63A5\u7D9A\u3057\u3001\u30EB\u30FC\u30E0\u3092\u4F5C\u6210\u3057\u3066\u3044\u307E\u3059\u2026</div>
        <p class="online-lobby-note">\u521D\u56DE\u306FPeerJS\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u6570\u79D2\u304B\u304B\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002</p>
        <button type="button" class="btn" data-action="online-leave">\u30AD\u30E3\u30F3\u30BB\u30EB\u3057\u3066\u623B\u308B</button>
      </section>
    `;
    } else if (on.lobbyView === "host-waiting") {
      const activeExpSet = new Set(ui.activeExpansions);
      const hostPoolTotal = getTotalCardsForExpansions(ui.activeExpansions);
      const expEntries = getImplementedExpansionEntries();
      const expChipsHtml = expEntries.map((entry) => {
        const isOn = activeExpSet.has(entry.id);
        const isLockedLast = isOn && activeExpSet.size === 1;
        return `
          <button
            type="button"
            class="online-exp-chip ${isOn ? "is-on" : "is-off"} ${isLockedLast ? "is-last-on" : ""}"
            data-action="toggle-expansion"
            data-exp-id="${entry.id}"
            aria-pressed="${isOn}"
            title="${escapeHtml(entry.title)}\uFF08${entry.cardCount}\u679A\uFF09"
          >
            <span class="online-exp-chip-badge">${escapeHtml(entry.badge)}</span>
            <span class="online-exp-chip-name">${escapeHtml(entry.shortName)}</span>
            <span class="online-exp-chip-state">${isOn ? "ON" : "OFF"}</span>
          </button>
        `;
      }).join("");
      const canStart = on.connected && on.guestAgreed && !on.versionMismatchError;
      const statusCls = on.versionMismatchError ? "is-error" : canStart ? "is-connected" : on.connected ? "is-consent-wait" : "is-waiting";
      const statusAttr = on.versionMismatchError ? "version-mismatch" : canStart ? "ready" : on.connected ? "connected" : "waiting";
      const statusText = on.versionMismatchError ? "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\uFF1A\u958B\u59CB\u3067\u304D\u307E\u305B\u3093" : canStart ? "\u30B2\u30B9\u30C8\u304C\u8A2D\u5B9A\u306B\u540C\u610F\u3057\u307E\u3057\u305F\uFF01\u5BFE\u5C40\u3092\u958B\u59CB\u3067\u304D\u307E\u3059" : on.connected ? "\u30B2\u30B9\u30C8\u53C2\u52A0\u6E08\u30FB\u8A2D\u5B9A\u3078\u306E\u540C\u610F\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026" : "\u30B2\u30B9\u30C8\u306E\u53C2\u52A0\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026";
      const startBtnText = on.versionMismatchError ? "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408\u306E\u305F\u3081\u958B\u59CB\u4E0D\u53EF" : canStart ? "\u5BFE\u5C40\u3092\u958B\u59CB\u3059\u308B" : on.connected ? "\u30B2\u30B9\u30C8\u306E\u8A2D\u5B9A\u540C\u610F\u5F85\u3061\u2026" : "\u30B2\u30B9\u30C8\u53C2\u52A0\u5F85\u3061\u2026";
      bodyHtml = `
      <section class="mode-card online-lobby-card is-host-config-card">
        <div class="online-room-code-box is-compact">
          <div class="online-room-code-top">
            <span class="online-room-code-label">\u30EB\u30FC\u30E0\u30B3\u30FC\u30C9</span>
            <span class="online-room-code-val" data-room-code="${escapeHtml(on.roomCode)}">${escapeHtml(on.roomCode)}</span>
            <button type="button" class="btn btn-compact online-copy-btn" data-action="online-copy-code">
              ${on.copiedToast ? "\u30B3\u30D4\u30FC\u6E08 \u2713" : "\u30B3\u30D4\u30FC"}
            </button>
          </div>
          <div class="online-status-pill ${statusCls}" data-online-status="${statusAttr}">
            ${escapeHtml(statusText)}
          </div>
        </div>

        ${on.versionMismatchError ? `<div class="online-error-box" role="alert" data-online-version-error="1">${escapeHtml(on.versionMismatchError)}</div>` : ""}

        <div class="online-host-settings-panel" data-host-config-panel="1">
          <div class="online-exp-section">
            <div class="online-opt-head">
              <span class="mode-option-label">\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\uFF08ON/OFF\uFF09</span>
              <span class="exp-board-pool-pill" data-online-pool-total="${hostPoolTotal}">${ui.activeExpansions.length}\u5F3E\u30FB\u5168${hostPoolTotal}\u679A</span>
            </div>
            <div class="online-exp-grid">${expChipsHtml}</div>
            ${ui.expansionMinWarn ? '<div class="exp-min-warn" role="status">\u6700\u4F4E1\u5F3E\u306FON\u5FC5\u9808\u3067\u3059</div>' : ""}
          </div>

          <div class="online-rules-2col">
            <div class="mode-option-group">
              <div class="mode-option-label">\u62BD\u9078\u65B9\u5F0F</div>
              <div class="seg-group seg-compact" role="radiogroup" aria-label="\u62BD\u9078\u65B9\u5F0F">
                <button type="button" class="seg-btn ${ui.lottery === "competitive" ? "active" : ""}" data-action="set-lottery" data-value="competitive">
                  <span class="seg-main">\u7AF6\u6280\u62BD\u9078</span>
                </button>
                <button type="button" class="seg-btn ${ui.lottery === "random" ? "active" : ""}" data-action="set-lottery" data-value="random">
                  <span class="seg-main">\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0</span>
                </button>
              </div>
            </div>

            <div class="mode-option-group">
              <div class="mode-option-label">\u52DD\u5229\u6761\u4EF6</div>
              <div class="seg-group seg-compact" role="radiogroup" aria-label="\u52DD\u5229\u6761\u4EF6">
                <button type="button" class="seg-btn ${ui.killsToWin === 3 ? "active" : ""}" data-action="set-kills" data-value="3">
                  <span class="seg-main">3\u4F53\u5168\u6EC5</span>
                </button>
                <button type="button" class="seg-btn ${ui.killsToWin === 2 ? "active" : ""}" data-action="set-kills" data-value="2">
                  <span class="seg-main">2\u4F53\u7834\u58CA\u6226</span>
                </button>
              </div>
            </div>
          </div>

          <div class="mode-option-group">
            <div class="mode-option-label">\u5BFE\u6226\u5F62\u5F0F</div>
            <div class="seg-group seg-compact" role="radiogroup" aria-label="\u5BFE\u6226\u5F62\u5F0F">
              <button type="button" class="seg-btn ${ui.onlineMatchFormat === "bo1" ? "active" : ""}" data-action="set-online-match-format" data-value="bo1">
                <span class="seg-main">1\u672C\u52DD\u8CA0</span>
                <span class="seg-sub">BO1\u30FB\u5358\u767A\u5BFE\u5C40</span>
              </button>
              <button type="button" class="seg-btn ${ui.onlineMatchFormat === "bo3" ? "active" : ""}" data-action="set-online-match-format" data-value="bo3">
                <span class="seg-main">BO3\uFF082\u672C\u5148\u53D6\uFF09</span>
                <span class="seg-sub">\u6BCE\u6226\u30C9\u30E9\u30D5\u30C8\uFF06\u5148\u5F8C\u4EA4\u4EE3</span>
              </button>
            </div>
          </div>

          <div class="mode-option-group">
            <div class="mode-option-label">\u30C9\u30E9\u30D5\u30C8\u5148\u624B${ui.onlineMatchFormat === "bo3" ? "\uFF08\u7B2C1\u6226\uFF0F2\u6226\u76EE\u4EE5\u964D\u306F\u4EA4\u4EE3\uFF09" : "\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\uFF09"}</div>
            <div class="seg-group seg-group-3" role="radiogroup" aria-label="\u30C9\u30E9\u30D5\u30C8\u5148\u624B">
              <button type="button" class="seg-btn ${ui.draftFirstPref === "random" ? "active" : ""}" data-action="set-draft-first-pref" data-value="random">
                <span class="seg-main">\u30E9\u30F3\u30C0\u30E0</span>
              </button>
              <button type="button" class="seg-btn ${ui.draftFirstPref === "host" ? "active" : ""}" data-action="set-draft-first-pref" data-value="host">
                <span class="seg-main">\u30DB\u30B9\u30C8\u5148\u624B</span>
              </button>
              <button type="button" class="seg-btn ${ui.draftFirstPref === "guest" ? "active" : ""}" data-action="set-draft-first-pref" data-value="guest">
                <span class="seg-main">\u30B2\u30B9\u30C8\u5148\u624B</span>
              </button>
            </div>
          </div>
        </div>

        <div class="online-host-footer-actions">
          <button type="button" class="btn btn-primary mode-start-btn" data-action="online-host-start" ${canStart ? "" : "disabled"}>
            ${escapeHtml(startBtnText)}
          </button>
          <button type="button" class="btn online-leave-sub-btn" data-action="online-leave">\u30EB\u30FC\u30E0\u3092\u9589\u3058\u3066\u623B\u308B</button>
        </div>
      </section>
    `;
    } else if (on.lobbyView === "guest-join" || on.lobbyView === "guest-connecting") {
      const isConnecting = on.lobbyView === "guest-connecting";
      bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="mode-card-head">
          <div>
            <h2 class="mode-card-title">\u30EB\u30FC\u30E0\u306B\u53C2\u52A0</h2>
            <p class="mode-card-desc">\u30DB\u30B9\u30C8\u304B\u3089\u53D7\u3051\u53D6\u3063\u305F6\u6587\u5B57\u306E\u82F1\u6570\u5B57\u30B3\u30FC\u30C9\u3092\u5165\u529B</p>
          </div>
          <span class="mode-ready-tag is-online">\u30B2\u30B9\u30C8</span>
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
            placeholder="\u4F8B: K7M4XP"
            value="${escapeHtml(on.joinInput)}"
            ${isConnecting ? "disabled" : ""}
          >
          ${on.errorMessage ? `<div class="online-inline-error" role="alert">${escapeHtml(on.errorMessage)}</div>` : ""}
          <button
            type="button"
            class="btn btn-primary mode-start-btn"
            data-action="online-guest-connect"
            ${isConnecting ? "disabled" : ""}
          >
            ${isConnecting ? "\u63A5\u7D9A\u3057\u3066\u3044\u307E\u3059\u2026" : "\u3053\u306E\u30B3\u30FC\u30C9\u3067\u53C2\u52A0\u3059\u308B"}
          </button>
        </div>

        <p class="online-lobby-note">\u5165\u5BA4\u5F8C\u306B\u30DB\u30B9\u30C8\u306E\u5BFE\u6226\u8A2D\u5B9A\uFF08\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8\u30FB\u62BD\u9078\u30FB\u52DD\u5229\u6761\u4EF6\u30FB\u5BFE\u6226\u5F62\u5F0F\uFF09\u3092\u78BA\u8A8D\u3057\u3001\u540C\u610F\u3057\u3066\u304B\u3089\u958B\u59CB\u3067\u304D\u307E\u3059\u3002</p>
        <button type="button" class="btn" data-action="online-leave">\u5BFE\u6226\u9078\u629E\u3078\u623B\u308B</button>
      </section>
    `;
    } else if (on.lobbyView === "guest-waiting") {
      const hasConfig = Boolean(on.syncedConfig);
      bodyHtml = `
      <section class="mode-card online-lobby-card">
        <div class="online-status-pill is-connected" data-online-status="${on.guestAgreed ? "ready" : "connected"}">
          \u30EB\u30FC\u30E0 [${escapeHtml(on.roomCode)}] \u306B\u63A5\u7D9A\u3057\u307E\u3057\u305F\uFF01
        </div>

        <div class="online-config-summary" data-guest-synced-config="1">
          <div class="online-config-head">\u30DB\u30B9\u30C8\u306E\u5BFE\u6226\u8A2D\u5B9A\uFF08\u540C\u671F\u6E08\uFF09</div>
          <div class="online-config-row"><span class="online-cfg-key">\u30AB\u30FC\u30C9\u30BB\u30C3\u30C8</span><span class="online-cfg-val" data-guest-cfg="expansions">${escapeHtml(expSummary)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">\u62BD\u9078\u65B9\u5F0F</span><span class="online-cfg-val" data-guest-cfg="lottery">${escapeHtml(lotteryLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">\u52DD\u5229\u6761\u4EF6</span><span class="online-cfg-val" data-guest-cfg="kills">${escapeHtml(killsLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">\u5BFE\u6226\u5F62\u5F0F</span><span class="online-cfg-val" data-guest-cfg="format">${escapeHtml(formatLabel)}</span></div>
          <div class="online-config-row"><span class="online-cfg-key">\u30C9\u30E9\u30D5\u30C8\u5148\u624B</span><span class="online-cfg-val" data-guest-cfg="order">${escapeHtml(orderLabel)}</span></div>
        </div>

        ${on.configChangedNotice ? '<div class="online-config-changed-notice" role="status">\u30DB\u30B9\u30C8\u304C\u8A2D\u5B9A\u3092\u5909\u66F4\u3057\u307E\u3057\u305F\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u518D\u5EA6\u540C\u610F\u3057\u3066\u304F\u3060\u3055\u3044\u3002</div>' : ""}

        ${on.guestAgreed ? '<div class="online-status-banner is-agreed" data-guest-agreed="1">\u8A2D\u5B9A\u306B\u540C\u610F\u6E08\u307F \u2713 \u30DB\u30B9\u30C8\u304C\u300C\u5BFE\u5C40\u3092\u958B\u59CB\u3059\u308B\u300D\u3092\u62BC\u3059\u306E\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026</div>' : `<button type="button" class="btn btn-primary mode-start-btn" data-action="online-guest-agree" ${hasConfig ? "" : "disabled"}>\u3053\u306E\u8A2D\u5B9A\u306B\u540C\u610F\u3057\u3066\u6E96\u5099\u5B8C\u4E86</button>`}

        <button type="button" class="btn" data-action="online-leave">\u8A2D\u5B9A\u304C\u5408\u308F\u306A\u3044\u305F\u3081\u9000\u51FA</button>
      </section>
    `;
    } else {
      const isVersionErr = Boolean(on.versionMismatchError);
      bodyHtml = `
      <section class="mode-card online-lobby-card is-error-card" data-online-error="1" ${isVersionErr ? 'data-online-version-error="1"' : ""}>
        <div class="mode-card-head">
          <div>
            <h2 class="mode-card-title">${isVersionErr ? "\u30D0\u30FC\u30B8\u30E7\u30F3\u4E0D\u6574\u5408" : "\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F"}</h2>
            <p class="mode-card-desc">${isVersionErr ? "\u30DB\u30B9\u30C8\u3068\u30B2\u30B9\u30C8\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u7570\u306A\u308B\u305F\u3081\u958B\u59CB\u3067\u304D\u307E\u305B\u3093" : "\u30AA\u30D5\u30E9\u30A4\u30F3\u74B0\u5883\u307E\u305F\u306F\u901A\u4FE1\u969C\u5BB3\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059"}</p>
          </div>
          <span class="shikomi-stamp">${isVersionErr ? "Ver\u4E0D\u4E00\u81F4" : "\u901A\u4FE1\u30A8\u30E9\u30FC"}</span>
        </div>
        <div class="online-error-box" role="alert">${escapeHtml(on.errorMessage || "\u30AA\u30F3\u30E9\u30A4\u30F3\u63A5\u7D9A\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002")}</div>
        <div class="online-entry-row">
          <button type="button" class="btn online-entry-btn" data-action="online-retry">\u3082\u3046\u4E00\u5EA6\u8A66\u3059</button>
          <button type="button" class="btn btn-primary online-entry-btn" data-action="online-back-cpu">CPU\u5BFE\u6226\u3078\u623B\u308B</button>
        </div>
      </section>
    `;
    }
    return `
    <div class="sub-screen online-lobby-screen">
      <div class="sub-screen-inner">
        <header class="sub-header">
          <button type="button" class="sub-back-btn" data-action="online-leave">\u2190 \u5BFE\u6226\u9078\u629E</button>
          <div class="sub-header-title-wrap">
            <h1 class="sub-header-title">\u30D5\u30EC\u30F3\u30C9\u5BFE\u6226</h1>
            <span class="sub-header-sub">PeerJS P2P \u30AA\u30F3\u30E9\u30A4\u30F3\u5BFE\u5C40</span>
          </div>
          <span class="sub-header-spacer" aria-hidden="true"></span>
        </header>
        ${bodyHtml}
      </div>
    </div>
  `;
  }
  function renderArcadeLobbyScreen() {
    const run = ui.arcadeRun ?? createArcadeRun(ui.arcadeBest.bestStreak);
    const cfg = run.stageConfig;
    const best = ui.arcadeBest;
    const currentRank = getBanzukeRankForStreak(run.streak);
    const expKindTag = cfg.expansionKind === "all" ? "\u5168\u5F3E\u6DF7\u5408" : cfg.expansionKind === "mixed" ? "\u6DF7\u5408\u5F3E" : "\u5358\u5F3E";
    const trailHtml = run.history.length > 0 ? `
        <div class="arcade-trail-card" aria-label="\u3053\u3053\u307E\u3067\u306E\u52DD\u3061\u629C\u304D\u5C65\u6B74">
          <div class="arcade-trail-head">
            <span>\u6483\u7834\u5C65\u6B74\uFF08${run.streak}\u9023\u52DD\uFF09</span>
            <span>\u73FE\u5728\u79F0\u53F7\uFF1A${escapeHtml(currentRank)}</span>
          </div>
          <div class="arcade-trail-chips">
            ${run.history.slice(-6).map(
      (m) => `
                  <span class="arcade-trail-chip">
                    <strong>${m.stage}\u6226</strong> ${escapeHtml(m.personaName)}\u30FB${escapeHtml(m.expansionShortLabel)}
                  </span>
                `
    ).join("")}
          </div>
        </div>
      ` : `
        <div class="arcade-rule-note">
          1\u6226\u3054\u3068\u306B\u4F7F\u7528\u5F3E\u3068\u76F8\u624B\u306E\u50BE\u5411\u304C\u5909\u5316\u3002\u5168\u767B\u9332\u5F3E\u304C\u81EA\u52D5\u3067\u7D44\u307F\u8FBC\u307E\u308C\u307E\u3059\u3002\u6557\u5317\u30FB\u5F15\u304D\u5206\u3051\u3067\u9023\u52DD\u7D42\u4E86\u3002
        </div>
      `;
    return `
    <div class="sub-screen arcade-screen">
      <div class="sub-screen-inner arcade-inner">
        ${renderSubScreenHeader("\u30A2\u30FC\u30B1\u30FC\u30C9", "CPU\u9023\u6226\u30FB\u52DD\u3061\u629C\u304D\u756A\u4ED8")}

        <section class="arcade-score-strip" aria-label="\u9023\u52DD\u30B9\u30C6\u30FC\u30BF\u30B9">
          <div class="arcade-stat-tile is-current">
            <span class="arcade-stat-k">\u73FE\u5728\u306E\u9023\u52DD</span>
            <div class="arcade-stat-v-row">
              <strong class="arcade-stat-num">${run.streak}</strong>
              <span class="arcade-stat-unit">\u9023\u52DD</span>
              <span class="arcade-rank-tag">${escapeHtml(currentRank)}</span>
            </div>
          </div>
          <div class="arcade-stat-tile is-best">
            <span class="arcade-stat-k">\u81EA\u5DF1\u6700\u9AD8\u8A18\u9332</span>
            <div class="arcade-stat-v-row">
              <strong class="arcade-stat-num">${best.bestStreak}</strong>
              <span class="arcade-stat-unit">\u9023\u52DD</span>
              <span class="arcade-best-stage">${best.bestStage > 0 ? `\u7B2C${best.bestStage}\u6226\u5230\u9054` : "\u672A\u6311\u6226"}</span>
            </div>
          </div>
        </section>

        <section class="arcade-match-card" aria-label="\u6B21\u306E\u5BFE\u6226\u76F8\u624B\u3068\u4F7F\u7528\u5F3E">
          <div class="arcade-match-roof">
            <span class="arcade-stage-label">\u7B2C${cfg.stage}\u6226\uFF08${cfg.stage}\u4EBA\u76EE\uFF09</span>
            <span class="arcade-tier-pill tier-${cfg.tier.tier}">${escapeHtml(cfg.tier.rankName)}\u30FB${escapeHtml(cfg.tier.bandLabel)}</span>
          </div>

          <div class="arcade-match-body">
            <div class="arcade-persona-row">
              <div class="arcade-persona-stamp" aria-hidden="true">${escapeHtml(cfg.persona.badgeChar)}</div>
              <div class="arcade-persona-info">
                <div class="arcade-persona-title">${cfg.stage}\u4EBA\u76EE\uFF1A${escapeHtml(cfg.persona.name)}</div>
                <div class="arcade-persona-style">${escapeHtml(cfg.persona.styleTitle)}</div>
                <p class="arcade-persona-hint">${escapeHtml(cfg.persona.hint)}</p>
              </div>
            </div>

            <div class="arcade-exp-panel" data-arcade-expansions="${escapeHtml(cfg.expansionIds.join(","))}">
              <div class="arcade-exp-head">
                <span class="arcade-exp-k">\u3053\u306E\u8A66\u5408\u306E\u4F7F\u7528\u5F3E</span>
                <span class="arcade-exp-kind-badge kind-${cfg.expansionKind}">${expKindTag}</span>
              </div>
              <div class="arcade-exp-name">${escapeHtml(cfg.expansionLabel)}</div>
            </div>

            <div class="arcade-rules-row">
              <span class="arcade-rule-chip">\u7AF6\u6280\u62BD\u9078</span>
              <span class="arcade-rule-chip ${cfg.isVariantRule ? "is-variant" : ""}">
                ${cfg.killsToWin === 2 ? "\u5909\u5247\uFF1A2\u4F53\u7834\u58CA\u6226" : "3\u4F53\u5168\u6EC5"}
              </span>
              <span class="arcade-rule-chip">\u5B8C\u5168\u60C5\u5831</span>
            </div>
          </div>
        </section>

        ${trailHtml}

        <div class="arcade-cta-stack">
          <button type="button" class="btn btn-primary arcade-start-btn" data-action="arcade-start-match">
            \u7B2C${cfg.stage}\u6226\u306B\u6311\u3080\uFF08${escapeHtml(cfg.persona.name)}\uFF09
          </button>
          ${run.streak > 0 ? `
                <button type="button" class="btn arcade-retire-btn" data-action="arcade-retire">
                  \u3053\u3053\u3067\u9023\u6226\u3092\u7D42\u4E86\u3057\u3066\u756A\u4ED8\u8A18\u9332\u3092\u4F5C\u6210
                </button>
              ` : ""}
        </div>
      </div>
    </div>
  `;
  }
  function renderArcadeResultScreen() {
    const run = ui.arcadeRun;
    if (!run) {
      return renderArcadeLobbyScreen();
    }
    const best = ui.arcadeBest;
    const reachedStage = run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
    const rankName = getBanzukeRankForStreak(run.streak);
    const wins = run.history.filter((m) => m.result === "win");
    const finalMatch = run.history[run.history.length - 1] ?? null;
    const endSummary = run.endReason === "draw" ? `\u7B2C${reachedStage}\u6226 \u5F15\u5206\u7D42\u4E86\uFF08${finalMatch?.personaName ?? ""}\uFF09` : run.endReason === "retire" ? `\u7B2C${reachedStage}\u6226 \u9014\u4E2D\u7D42\u4E86` : finalMatch ? `\u7B2C${reachedStage}\u6226 ${finalMatch.personaName}\uFF08${finalMatch.tierName}\uFF09\u306B\u6557\u5317` : "\u5BFE\u5C40\u672A\u5B9F\u65BD";
    const expChipsHtml = run.history.slice(0, 8).map(
      (m) => `
        <span class="arc-rec-exp-chip kind-${m.expansionKind} res-${m.result}">
          ${m.stage}\u6226:${escapeHtml(m.expansionShortLabel)}
        </span>
      `
    ).join("");
    const extraExpCount = Math.max(0, run.history.length - 8);
    const shownMatches = run.history.length <= 8 ? run.history : [...run.history.slice(0, 7), run.history[run.history.length - 1]];
    const omittedMatches = Math.max(0, run.history.length - shownMatches.length);
    const matchListHtml = shownMatches.length > 0 ? shownMatches.map((m) => {
      const resMark = m.result === "win" ? "\u52DD" : m.result === "lose" ? "\u6557" : "\u5F15";
      return `
              <div class="arc-rec-row res-${m.result}">
                <span class="arc-rec-stage">${m.stage}\u4EBA\u76EE</span>
                <span class="arc-rec-res res-${m.result}">${resMark}</span>
                <span class="arc-rec-persona">${escapeHtml(m.personaName)}</span>
                <span class="arc-rec-meta">${escapeHtml(m.tierName)}${m.killsToWin === 2 ? "\u30FB2\u4F53" : ""}</span>
              </div>
            `;
    }).join("") : '<div class="arc-rec-empty">\u5BFE\u5C40\u5C65\u6B74\u306A\u3057</div>';
    return `
    <div class="sub-screen arcade-result-screen">
      <div class="sub-screen-inner arcade-result-inner">
        ${renderSubScreenHeader("\u30A2\u30FC\u30B1\u30FC\u30C9\u8A18\u9332", "\u5BBF\u5834\u756A\u4ED8\u30FB\u9023\u52DD\u8A18\u9332\u672D")}

        <article class="arcade-record-plaque" data-arcade-record-card="1" aria-label="\u756A\u4ED8\u98A8\u30A2\u30FC\u30B1\u30FC\u30C9\u8A18\u9332\u30AB\u30FC\u30C9">
          <div class="arc-plaque-roof">
            <img class="arc-plaque-logo" src="assets/logo.png" alt="\u30BF\u30FC\u30F3\u30BF">
            <div class="arc-plaque-roof-right">
              <span class="arc-plaque-title">\u5BBF\u5834\u756A\u4ED8\u30FB\u9023\u6226\u8A18\u9332</span>
              <span class="arc-plaque-date">${escapeHtml(run.dateStr)}</span>
            </div>
          </div>

          <div class="arc-plaque-hero">
            <div class="arc-rank-hanko">
              <span class="arc-rank-hanko-sub">\u756A\u4ED8</span>
              <span class="arc-rank-hanko-main">${escapeHtml(rankName)}</span>
              <span class="arc-rank-hanko-stage">\u7B2C${reachedStage}\u6226</span>
            </div>
            <div class="arc-hero-stats">
              <div class="arc-hero-streak-row">
                <strong class="arc-hero-streak-num">${run.streak}</strong>
                <span class="arc-hero-streak-unit">\u9023\u52DD</span>
                ${run.isNewBest && run.streak > 0 ? '<span class="arc-new-best-tag">\u81EA\u5DF1\u30D9\u30B9\u30C8\u66F4\u65B0\uFF01</span>' : ""}
              </div>
              <div class="arc-hero-stop">${escapeHtml(endSummary)}</div>
              <div class="arc-hero-best">\u81EA\u5DF1\u6700\u9AD8\uFF1A${best.bestStreak}\u9023\u52DD\uFF08\u7B2C${best.bestStage}\u6226\u5230\u9054\uFF09</div>
            </div>
          </div>

          <div class="arc-plaque-section">
            <div class="arc-sec-head">
              <span>\u4F7F\u7528\u5F3E\u306E\u7D44\u307F\u5408\u308F\u305B\u5C65\u6B74</span>
              <span>\u5168${run.history.length}\u6226</span>
            </div>
            <div class="arc-rec-exp-list">
              ${expChipsHtml}
              ${extraExpCount > 0 ? `<span class="arc-rec-more">+${extraExpCount}\u6226</span>` : ""}
            </div>
          </div>

          <div class="arc-plaque-section arc-plaque-section-list">
            <div class="arc-sec-head">
              <span>\u5012\u3057\u305FCPU\u306E\u65B9\u5411\u6027\u4E00\u89A7</span>
              <span>\u6483\u7834 ${wins.length}\u4EBA</span>
            </div>
            <div class="arc-rec-grid">
              ${matchListHtml}
            </div>
            ${omittedMatches > 0 ? `<div class="arc-rec-omitted">\u307B\u304B\u9014\u4E2D${omittedMatches}\u6226\uFF08PNG\u753B\u50CF\u306B\u5168\u8A73\u7D30\u51FA\u529B\uFF09</div>` : ""}
          </div>
        </article>

        <div class="arcade-result-actions">
          <button
            type="button"
            class="btn btn-primary arcade-share-btn"
            data-action="arcade-save-image"
            ${ui.arcadeShareBusy ? "disabled" : ""}
          >
            ${ui.arcadeShareBusy ? "PNG\u753B\u50CF\u3092\u751F\u6210\u4E2D\u2026" : "\u8A18\u9332\u753B\u50CF\u3092\u4FDD\u5B58\u30FB\u5171\u6709\uFF08PNG\uFF09"}
          </button>
          <div class="result-cta-row">
            <button type="button" class="btn" data-action="arcade-restart">\u3082\u3046\u4E00\u5EA6\u6311\u6226</button>
            <button type="button" class="btn" data-action="go-title">\u30BF\u30A4\u30C8\u30EB\u3078</button>
          </div>
          ${ui.arcadeShareStatus ? `<div class="arcade-share-status" role="status">${escapeHtml(ui.arcadeShareStatus)}</div>` : ""}
        </div>
      </div>
    </div>
  `;
  }
  function getCardCategory(c) {
    if (c.threat) return "threat";
    if (c.counters && c.counters.length > 0) return "counter";
    return "standard";
  }
  function renderDexCardItem(c) {
    const cat = getCardCategory(c);
    const catLabel = cat === "threat" ? "\u8981\u6CE8\u610F" : cat === "counter" ? "\u5BFE\u7B56" : "\u6A19\u6E96";
    const expTag = c.expansionId === "exp03" ? "\u683C\u30B2\u30FC\u7DE8\u30FB\u6728\u672D" : c.expansionId === "exp02" ? "\u30AB\u30EC\u30FC\u7DE8\u30FB\u516D\u89D2" : "\u7B2C1\u5F3E\u30FB\u5C06\u68CB";
    return `
    <button
      type="button"
      class="dex-card ${c.threat ? "is-threat" : ""} cat-${cat}"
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
          <span class="hp-badge"><span class="hp-heart">\u2665</span>${c.hp}</span>
          <span class="dex-move-pill">
            ${renderMoveDotsSVG(c.move, "move-dots dex-move-dots")}
            <span>${MOVE_LABEL[c.move]}</span>
          </span>
          <span class="dex-exp-tag">${expTag}</span>
          ${c.role && cat !== "threat" ? `<span class="dex-role-tag">${escapeHtml(c.role)}</span>` : ""}
        </div>
        <div class="dex-card-text">${escapeHtml(c.text)}</div>
      </div>
    </button>
  `;
  }
  function renderDexScreen() {
    const registeredIds = getAllExpansions().map((e) => e.id);
    const dexIds = ui.dexExpansion === "all" ? registeredIds : registeredIds.includes(ui.dexExpansion) ? [ui.dexExpansion] : ["exp01"];
    const allCards = getCardsForExpansions(dexIds);
    const threatCards = allCards.filter((c) => getCardCategory(c) === "threat");
    const counterCards = allCards.filter((c) => getCardCategory(c) === "counter");
    const standardCards = allCards.filter((c) => getCardCategory(c) === "standard");
    let bodyHtml = "";
    if (ui.dexTab === "cards") {
      const sections = [
        { key: "threat", title: `\u8981\u6CE8\u610F\u30AB\u30FC\u30C9\uFF08${threatCards.length}\u679A\uFF09`, badgeCls: "cat-threat", cards: threatCards },
        { key: "counter", title: `\u5BFE\u7B56\u30AB\u30FC\u30C9\uFF08${counterCards.length}\u679A\uFF09`, badgeCls: "cat-counter", cards: counterCards },
        { key: "standard", title: `\u6A19\u6E96\u30FB\u5F79\u5272\u30AB\u30FC\u30C9\uFF08${standardCards.length}\u679A\uFF09`, badgeCls: "cat-standard", cards: standardCards }
      ];
      const visibleSections = ui.dexFilter === "all" ? sections : sections.filter((s) => s.key === ui.dexFilter);
      bodyHtml = `
      <div class="dex-filter-bar" role="group" aria-label="\u533A\u5206\u30D5\u30A3\u30EB\u30BF">
        <button type="button" class="filter-chip ${ui.dexFilter === "all" ? "active" : ""}" data-action="set-dex-filter" data-value="all">\u3059\u3079\u3066(${allCards.length})</button>
        <button type="button" class="filter-chip ${ui.dexFilter === "threat" ? "active" : ""}" data-action="set-dex-filter" data-value="threat">\u8981\u6CE8\u610F(${threatCards.length})</button>
        <button type="button" class="filter-chip ${ui.dexFilter === "counter" ? "active" : ""}" data-action="set-dex-filter" data-value="counter">\u5BFE\u7B56(${counterCards.length})</button>
        <button type="button" class="filter-chip ${ui.dexFilter === "standard" ? "active" : ""}" data-action="set-dex-filter" data-value="standard">\u6A19\u6E96(${standardCards.length})</button>
      </div>
      <div class="dex-scroll-body">
        ${visibleSections.map(
        (sec) => `
              <section class="dex-section">
                <h2 class="dex-section-head ${sec.badgeCls}">${sec.title}</h2>
                <div class="dex-grid">
                  ${sec.cards.map((c) => renderDexCardItem(c)).join("")}
                </div>
              </section>
            `
      ).join("")}
      </div>
    `;
    } else {
      bodyHtml = `
      <div class="dex-scroll-body">
        <div class="glossary-list">
          ${GLOSSARY_ENTRIES.map(
        (g) => `
              <article class="glossary-item">
                <div class="glossary-head">
                  <h2 class="glossary-term">${escapeHtml(g.term)}</h2>
                  <span class="glossary-tag">${escapeHtml(g.tag)}</span>
                </div>
                <p class="glossary-desc">${escapeHtml(g.desc)}</p>
                ${g.cards && g.cards.length ? `<div class="glossary-cards">\u4E3B\u306A\u672D\uFF1A${g.cards.map(escapeHtml).join("\u30FB")}</div>` : ""}
              </article>
            `
      ).join("")}
        </div>
      </div>
    `;
    }
    return `
    <div class="sub-screen dex-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader("\u672D\u4E00\u89A7", "\u5168\u30AB\u30FC\u30C9\u30FB\u7528\u8A9E\u89E3\u8AAC")}
        <div class="dex-top-controls">
          ${renderDexExpansionTabBar()}
          <div class="sub-tabs" role="tablist">
            <button type="button" class="sub-tab-btn ${ui.dexTab === "cards" ? "active" : ""}" data-action="set-dex-tab" data-value="cards">\u5168${allCards.length}\u679A</button>
            <button type="button" class="sub-tab-btn ${ui.dexTab === "glossary" ? "active" : ""}" data-action="set-dex-tab" data-value="glossary">\u7528\u8A9E\u89E3\u8AAC</button>
          </div>
        </div>
        ${bodyHtml}
      </div>
    </div>
  `;
  }
  function renderSettingsScreen() {
    let contentHtml = "";
    if (ui.settingsTab === "general") {
      contentHtml = `
      <div class="settings-panel">
        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">\u97F3\uFF08BGM\u30FB\u52B9\u679C\u97F3\uFF09</div>
            <div class="setting-row-desc">\u5BFE\u5C40\u30FB\u30B9\u30C8\u30FC\u30EA\u30FCBGM\u304A\u3088\u3073\u6728\u6253\u97F3\u30FB\u767A\u52D5\u52B9\u679C\u97F3</div>
          </div>
          <div class="seg-group seg-compact">
            <button type="button" class="seg-btn ${!sfx.muted ? "active" : ""}" data-action="set-mute" data-value="on">ON</button>
            <button type="button" class="seg-btn ${sfx.muted ? "active" : ""}" data-action="set-mute" data-value="off">OFF</button>
          </div>
        </div>

        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">\u6F14\u51FA\u901F\u5EA6</div>
            <div class="setting-row-desc">\u79FB\u52D5\u30FB\u30AB\u30C3\u30C8\u30A4\u30F3\u30FBCPU\u624B\u756A\u306E\u30C6\u30F3\u30DD</div>
          </div>
          <div class="seg-group seg-compact">
            <button type="button" class="seg-btn ${ui.animSpeed === "normal" ? "active" : ""}" data-action="set-speed" data-value="normal">\u6A19\u6E96</button>
            <button type="button" class="seg-btn ${ui.animSpeed === "fast" ? "active" : ""}" data-action="set-speed" data-value="fast">\u65E9\u9001</button>
          </div>
        </div>

        <div class="setting-row-card">
          <div class="setting-row-info">
            <div class="setting-row-title">\u65E2\u5B9A\u306E\u5BFE\u5C40\u30EB\u30FC\u30EB</div>
            <div class="setting-row-desc">\u5BFE\u6226\u9078\u629E\u753B\u9762\u3068\u9023\u52D5\u3057\u3066\u4FDD\u5B58\u3055\u308C\u307E\u3059</div>
          </div>
          <div class="setting-summary-pills">
            <span class="summary-pill">${escapeHtml(formatActiveExpansionsSummary(ui.activeExpansions))}</span>
            <span class="summary-pill">${ui.lottery === "competitive" ? "\u7AF6\u6280\u62BD\u9078" : "\u5B8C\u5168\u30E9\u30F3\u30C0\u30E0"}</span>
            <span class="summary-pill">${ui.killsToWin === 3 ? "3\u4F53\u5168\u6EC5" : "2\u4F53\u7834\u58CA\u6226"}</span>
          </div>
        </div>

        <p class="settings-footnote">\u5909\u66F4\u3057\u305F\u8A2D\u5B9A\u306F\u3053\u306E\u7AEF\u672B\u306B\u81EA\u52D5\u4FDD\u5B58\u3055\u308C\u3001\u518D\u8D77\u52D5\u5F8C\u3082\u7DAD\u6301\u3055\u308C\u307E\u3059\u3002</p>
      </div>
    `;
    } else if (ui.settingsTab === "rules") {
      contentHtml = `
      <div class="settings-panel rules-panel">
        <div class="rule-block">
          <h2 class="rule-block-title">\u57FA\u672C\u306E\u6D41\u308C\uFF08\u51FA\u6483\u30EA\u30B6\u30FC\u30D6\u5236\uFF09</h2>
          <p class="rule-block-text">\u2460 3\xD73\u306E\u5171\u6709\u30D7\u30FC\u30EB\uFF089\u679A\uFF09\u304B\u3089\u4EA4\u4E92\u306B3\u679A\u305A\u3064\u30C9\u30E9\u30D5\u30C8\u3002<br>\u2461 \u521D\u671F\u914D\u7F6E\u306F<strong>3\u679A\u306E\u3046\u30612\u4F53\u306E\u307F</strong>\u3092\u6700\u5F8C\u5217\u3078\u914D\u7F6E\uFF08\u30D0\u30C8\u30EB\u5F8C\u653B\u304C\u5148\u914D\u7F6E\u2192\u5148\u653B\u304C\u5F8C\u51FA\u3057\uFF09\u3002\u6B8B\u308A1\u4F53\u306F\u5B8C\u5168\u516C\u958B\u306E<strong>\u300C\u63A7\u3048\u300D</strong>\u3068\u306A\u308B\u3002<br>\u2462 \u81EA\u624B\u756A\u306B1\u4F53\u306E\u300C\u79FB\u52D5\u300D\u300C\u30A2\u30AF\u30C6\u30A3\u30D6\u52B9\u679C\u300D\u307E\u305F\u306F\u300C\u63A7\u3048\u3092\u81EA\u9663\u6700\u5F8C\u5217\u306E\u7A7A\u304D\u30DE\u30B9\u3078\u51FA\u6483\u300D\uFF081\u624B\u756A\u6D88\u8CBB\u30FB\u51FA\u6483\u30BF\u30FC\u30F3\u884C\u52D5\u4E0D\u53EF\u30FB\u4FB5\u98DF\u4E2D\u3067\u3082\u51FA\u6483\u53EF\u30FB\u6700\u5F8C\u5217\u6E80\u54E1\u6642\u306F\u4E0D\u53EF\uFF09\u3092\u5B9F\u884C\u3002</p>
        </div>

        <div class="rule-block">
          <h2 class="rule-block-title">\u52DD\u5229\u6761\u4EF6</h2>
          <p class="rule-block-text">\u30FB<strong>\u6483\u7834\u52DD\u5229</strong>\uFF1A\u76F8\u624B\u76E4\u9762\u30E6\u30CB\u30C3\u30C8\u3092\u5168\u6EC5\u3055\u305B\u308B\uFF08<strong>\u63A7\u3048\u672A\u51FA\u6483\u306E\u307E\u307E\u76E4\u97622\u4F53\u304C\u5168\u6EC5\u3057\u3066\u3082\u6557\u5317</strong>\uFF09\u30022\u4F53\u7834\u58CA\u6226\u30EB\u30FC\u30EB\u6642\u306F2\u4F53\u6483\u7834\u3002<br>\u30FB<strong>\u7279\u6B8A\u52DD\u5229</strong>\uFF1A\u300C\u4F50\u3005\u6728\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC\u300D\u304C\u4E2D\u592E\u5217\uFF083\u884C\u76EE\uFF09\u3067\u81EA\u5206\u306E\u624B\u756A\u7D42\u4E86\u3092\u7D2F\u8A083\u56DE\u8FCE\u3048\u308B\u3002</p>
        </div>

        <div class="rule-block rule-block-erosion">
          <h2 class="rule-block-title">\u4FB5\u98DF\u30DA\u30CA\u30EB\u30C6\u30A3\uFF08\u6BCE\u5DE1\u7D42\u4E86\u6642\u30FB\u4E21\u8ECD\u540C\u6642\uFF09</h2>
          <div class="erosion-schedule-grid">
            <div class="ero-sched-cell"><strong>\u7B2C12\u5DE1\u301C</strong><span>\u6700\u5F8C\u5217\u306B1\u30C0\u30E1\uFF08\u4FB5\u98DF-1\uFF09</span></div>
            <div class="ero-sched-cell"><strong>\u7B2C14\u5DE1\u301C</strong><span>2\u5217\u76EE\u307E\u30671\u30C0\u30E1\uFF08\u4FB5\u98DF-1\uFF09</span></div>
            <div class="ero-sched-cell"><strong>\u7B2C16\u5DE1\u301C</strong><span>\u516815\u30DE\u30B91\u30C0\u30E1\uFF08\u4FB5\u98DF-1\uFF09</span></div>
            <div class="ero-sched-cell is-lv2"><strong>\u7B2C18\u5DE1\u301C</strong><span>\u516815\u30DE\u30B92\u30C0\u30E1\uFF08\u4FB5\u98DF-2\uFF09</span></div>
          </div>
        </div>
      </div>
    `;
    } else {
      contentHtml = `
      <div class="settings-panel credits-panel">
        <div class="credit-block">
          <div class="credit-title">\u30BF\u30FC\u30F3\u30BF\uFF08TURN-TA\uFF09 ${APP_VERSION}</div>
          <div class="credit-sub">\u5BBF\u5834\u756A\u4ED8\u5408\u6226 \uFF0F \u7B2C1\u5F3E\uFF0B\u7B2C2\u5F3E\u30AB\u30EC\u30FC\u7DE8\uFF08\u516836\u679A\uFF09</div>
        </div>

        <div class="credit-block">
          <div class="credit-label">\u4F01\u753B\u30FB\u30C7\u30B6\u30A4\u30F3\u30B3\u30F3\u30BB\u30D7\u30C8</div>
          <div class="credit-body">\u30BF\u30FC\u30E0\u30D0\u30FC\u30B9\u88FD\u4F5C \uFF0F C\u6848\u300C\u5BBF\u5C4B\u306E\u756A\u4ED8\u30FB\u5C06\u68CB\u76E4\u300D</div>
        </div>

        <div class="credit-block credit-ai-block">
          <div class="credit-label">AI\u4F7F\u7528\u8868\u8A18</div>
          <div class="credit-body">\u672C\u4F5C\u306E\u30AB\u30FC\u30C9\u30A4\u30E9\u30B9\u30C8\u751F\u6210\u3001\u5B9F\u88C5\u88DC\u52A9\u3001\u30D0\u30E9\u30F3\u30B9\u691C\u8A3C\u306E\u4E00\u90E8\u306B\u751F\u6210AI\uFF08Gemini / Antigravity\uFF09\u3092\u4F7F\u7528\u3057\u3066\u3044\u307E\u3059\u3002</div>
        </div>

        <div class="credit-block">
          <div class="credit-label">\u4F7F\u7528\u66F8\u4F53</div>
          <div class="credit-body">Dela Gothic One / Zen Kaku Gothic New\uFF08Google Fonts\uFF09</div>
        </div>
      </div>
    `;
    }
    return `
    <div class="sub-screen settings-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader("\u8A2D\u5B9A", "\u97F3\u30FB\u6F14\u51FA\u30FB\u30EB\u30FC\u30EB\u30FB\u30AF\u30EC\u30B8\u30C3\u30C8")}
        <div class="sub-tabs" role="tablist">
          <button type="button" class="sub-tab-btn ${ui.settingsTab === "general" ? "active" : ""}" data-action="set-settings-tab" data-value="general">\u57FA\u672C\u8A2D\u5B9A</button>
          <button type="button" class="sub-tab-btn ${ui.settingsTab === "rules" ? "active" : ""}" data-action="set-settings-tab" data-value="rules">\u30EB\u30FC\u30EB</button>
          <button type="button" class="sub-tab-btn ${ui.settingsTab === "credits" ? "active" : ""}" data-action="set-settings-tab" data-value="credits">\u30AF\u30EC\u30B8\u30C3\u30C8</button>
        </div>
        ${contentHtml}
      </div>
    </div>
  `;
  }
  function renderStorySelectScreen() {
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
      const isNewlyUnlocked = arc.id !== "exp01" && isArcUnlocked && clearedCnt === 0;
      const active = ui.storyArcTab === arc.id;
      const badgeHtml = isAllCleared ? '<span class="story-arc-pill is-cleared">\u6E08</span>' : isNewlyUnlocked ? '<span class="story-arc-pill is-new">\u89E3\u653E</span>' : !isArcUnlocked ? '<span class="story-arc-pill is-locked">\u672A</span>' : "";
      return `
      <button
        type="button"
        class="exp-tab story-arc-tab ${active ? "active" : ""} ${!isArcUnlocked ? "is-arc-locked" : ""}"
        role="tab"
        aria-selected="${active ? "true" : "false"}"
        data-action="set-story-arc"
        data-value="${arc.id}"
      >
        <span>${escapeHtml(arc.shortTitle)}</span>
        ${badgeHtml}
      </button>
    `;
    }).join("");
    const episodesHtml = arcEpisodes.map((ep) => {
      const cleared = ui.storyClearedEpisodes.includes(ep.id);
      const unlocked = isEpisodeUnlocked(ep.id, ui.storyClearedEpisodes);
      const isNext = unlocked && !cleared;
      const lockHint = getEpisodeUnlockHint(ep);
      const statusHtml = cleared ? `<div class="story-ep-status">
           <span class="story-stamp is-cleared">\u30AF\u30EA\u30A2\u6E08</span>
           <span class="story-action-hint">\u518D\u30D7\u30EC\u30A4 \u25B8</span>
         </div>` : unlocked ? `<div class="story-ep-status">
             <span class="story-stamp is-next">${ep.arcEpisodeNum === 1 ? "\u6311\u6226" : "\u89E3\u653E\u6E08"}</span>
             <span class="story-action-hint">\u958B\u59CB \u25B8</span>
           </div>` : `<div class="story-ep-status">
             <span class="story-stamp is-locked">\u672A\u5230\u9054</span>
             <span class="story-lock-hint">${escapeHtml(lockHint)}</span>
           </div>`;
      return `
      <button
        type="button"
        class="story-ep-card ${cleared ? "is-cleared" : ""} ${isNext ? "is-next" : ""} ${!unlocked ? "is-locked" : ""}"
        data-action="select-story-episode"
        data-ep-id="${ep.id}"
        ${unlocked ? "" : 'disabled aria-disabled="true"'}
      >
        <div class="story-ep-body">
          <div class="story-ep-meta">
            <span class="story-ep-num">${escapeHtml(ep.numeral)}</span>
            <span class="story-ep-opp">\u5BFE\uFF1A${escapeHtml(ep.opponentName)}</span>
          </div>
          <div class="story-ep-title">${escapeHtml(ep.title)}</div>
          <div class="story-ep-theme">${escapeHtml(unlocked ? ep.themeSummary : `${lockHint}\u3055\u308C\u307E\u3059`)}</div>
        </div>
        ${statusHtml}
      </button>
    `;
    }).join("");
    return `
    <div class="sub-screen story-select-screen">
      <div class="sub-screen-inner">
        ${renderSubScreenHeader("\u30B9\u30C8\u30FC\u30EA\u30FC", arcMeta.subtitle)}
        <div class="story-select-bar">
          <div class="exp-tab-bar story-arc-tabs" role="tablist" aria-label="\u30B9\u30C8\u30FC\u30EA\u30FC\u7DE8\u9078\u629E">
            ${arcTabsHtml}
          </div>
          <span class="story-progress-pill ${arcAllCleared ? "is-complete" : ""}">
            ${arcAllCleared ? `\u5168${arcEpisodes.length}\u8A71\u30AF\u30EA\u30A2\u6E08` : `\u9032\u884C ${arcClearedCount} / ${arcEpisodes.length}\u8A71`}
          </span>
        </div>
        <div class="story-ep-list" role="list">
          ${episodesHtml}
        </div>
      </div>
    </div>
  `;
  }
  function renderStoryStageVisual(ep, line) {
    if (line.kind === "finale") {
      const arcMeta = getStoryArcMeta(ep.arc);
      return `
      <div class="story-vn-finale-card">
        <div class="story-vn-finale-andon">${renderAndonSvg("lit")}</div>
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
    if (line.mood === "dark") {
      return `
      <div class="story-vn-dark-lantern">
        ${renderAndonSvg("dim")}
      </div>
    `;
    }
    if (line.showcaseCards && line.showcaseCards.length > 0) {
      const piecesHtml = line.showcaseCards.map((cid) => {
        const c = getCard(cid);
        const shape = getPieceShapeForCard(cid);
        return `
          <div class="story-vn-piece-card">
            <div class="piece side-A ${c.threat ? "is-threat" : ""} story-vn-piece" data-shape="${shape}">
              <div class="story-vn-piece-top">
                <div class="story-vn-piece-art"><img src="${c.artPath}" alt="${escapeHtml(c.name)}"></div>
                <div class="story-vn-piece-stat">
                  <span class="story-vn-piece-hp"><span class="piece-hp-heart">\u2665</span>${c.hp}</span>
                  ${renderMoveDotsSVG(c.move, "move-dots story-vn-piece-dots")}
                </div>
              </div>
              <div class="story-vn-piece-name">${escapeHtml(c.name)}</div>
              ${c.threat ? '<span class="title-piece-threat-tag">\u8981\u6CE8\u610F</span>' : ""}
            </div>
          </div>
        `;
      }).join("");
      return `<div class="story-vn-showcase">${piecesHtml}</div>`;
    }
    if (line.kind === "okami") {
      const arcMeta = getStoryArcMeta(ep.arc);
      return `
      <div class="story-vn-emblem kind-okami">
        <div class="story-vn-emblem-icon">${renderAndonSvg("lit")}</div>
        <div class="story-vn-emblem-name">\u5973\u5C06</div>
        <div class="story-vn-emblem-sub">${escapeHtml(arcMeta.okamiSub)}</div>
      </div>
    `;
    }
    if (line.kind === "opponent") {
      const isAncient = ep.id === 4 || ep.id === 8 || ep.id === 12;
      return `
      <div class="story-vn-emblem kind-opponent ${isAncient ? "is-glowing-guest" : ""}">
        <div class="story-vn-emblem-crest">${escapeHtml(ep.numeral)}</div>
        <div class="story-vn-emblem-name">${escapeHtml(ep.opponentName)}</div>
        <div class="story-vn-emblem-sub">${escapeHtml(ep.sceneLabel)}</div>
      </div>
    `;
    }
    if (line.kind === "voice") {
      return `
      <div class="story-vn-emblem kind-voice">
        <div class="story-vn-emblem-crest">\u5965\u5EA7\u6577\u306E\u58F0</div>
        <div class="story-vn-emblem-name">${escapeHtml(line.speaker || "")}</div>
        <div class="story-vn-emblem-sub">\u30BF\u30FC\u30E0\u5F37\u3055\u8B70\u8AD6\u30B9\u30EC</div>
      </div>
    `;
    }
    return "";
  }
  function renderStoryAdvScreen() {
    const ep = getActiveStoryEpisode() ?? STORY_EPISODES[0];
    const lines = ui.storyAdvPhase === "intro" ? ep.intro : ep.epilogue;
    const idx = Math.max(0, Math.min(ui.storyAdvIndex, lines.length - 1));
    const line = lines[idx];
    const isLast = idx === lines.length - 1;
    const phaseLabel = ui.storyAdvPhase === "intro" ? "\u5C0E\u5165" : "\u7D50\u672B";
    const hasEventArt = Boolean(line.eventArt);
    const nextCue = isLast ? ui.storyAdvPhase === "intro" ? "\u30BF\u30C3\u30D7\u3067\u5BFE\u6226\u3078 \u25B8" : ep.arcEpisodeNum === 4 ? "\u30BF\u30C3\u30D7\u3067\u5B8C\u4E86 \u25B8" : "\u30BF\u30C3\u30D7\u3067\u8A71\u9078\u629E\u3078 \u25B8" : "\u30BF\u30C3\u30D7\u3067\u6B21\u3078 \u25BE";
    const sceneDecor = ep.scene === "entrance" ? `<div class="story-vn-noren"><span class="story-vn-noren-panel">\u30BF</span><span class="story-vn-noren-panel">\u30FC</span><span class="story-vn-noren-panel">\u5BBF</span></div>` : ep.scene === "bath" ? `<div class="story-vn-noren is-bath"><span class="story-vn-noren-panel">\u3086</span><span class="story-vn-noren-panel">\u30BF</span><span class="story-vn-noren-panel">\u30FC</span></div><div class="story-vn-steam" aria-hidden="true"></div>` : ep.scene === "hall" ? `<div class="story-vn-pillars" aria-hidden="true"></div>` : ep.scene === "annex" ? `<div class="story-vn-annex-sky" aria-hidden="true"></div><div class="story-vn-annex-fusuma" aria-hidden="true"></div>` : ep.scene === "curry_corridor" ? `<div class="story-vn-noren is-curry"><span class="story-vn-noren-panel">\u307E</span><span class="story-vn-noren-panel">\u304B</span><span class="story-vn-noren-panel">\u306A</span><span class="story-vn-noren-panel">\u3044</span></div><div class="story-vn-steam is-curry" aria-hidden="true"></div>` : ep.scene === "curry_dining" ? `<div class="story-vn-pillars" aria-hidden="true"></div><div class="story-vn-steam is-spicy" aria-hidden="true"></div>` : ep.scene === "curry_counter" ? `<div class="story-vn-counter-beam" aria-hidden="true"></div><div class="story-vn-steam is-curry" aria-hidden="true"></div>` : ep.scene === "curry_kitchen" ? `<div class="story-vn-steam is-kitchen" aria-hidden="true"></div>` : ep.scene === "combo_entrance" ? `<div class="story-vn-noren is-combo"><span class="story-vn-noren-panel">\u7A3D</span><span class="story-vn-noren-panel">\u53E4</span><span class="story-vn-noren-panel">\u5834</span></div>` : ep.scene === "combo_ruler" ? `<div class="story-vn-pillars" aria-hidden="true"></div>` : ep.scene === "combo_fivegods" ? `<div class="story-vn-counter-beam" aria-hidden="true"></div>` : `<div class="story-vn-annex-fusuma" aria-hidden="true"></div>`;
    const arcMeta = getStoryArcMeta(ep.arc);
    const epPrefixLabel = arcMeta.epPrefix ? `${arcMeta.epPrefix}\u30FB` : "";
    const stageClasses = [
      "story-vn-stage",
      `scene-${ep.scene}`,
      hasEventArt ? "has-event-art" : "",
      line.mood === "dark" ? "mood-dark" : "",
      line.mood === "finale" ? "mood-finale" : ""
    ].filter(Boolean).join(" ");
    return `
    <div class="story-vn-screen">
      <div class="story-vn-inner">
        <header class="story-vn-topbar">
          <button type="button" class="sub-back-btn story-vn-back-btn" data-action="open-story">\u2190 \u8A71\u9078\u629E</button>
          <div class="story-vn-meta">
            <span class="story-vn-ep">${escapeHtml(epPrefixLabel)}${escapeHtml(ep.numeral)}\u30FB${phaseLabel}</span>
            <span class="story-vn-title">${escapeHtml(ep.title)}</span>
          </div>
          <button type="button" class="story-vn-skip-btn" data-action="story-adv-skip">\u30B9\u30AD\u30C3\u30D7 \u25B8\u25B8</button>
        </header>

        <section class="${stageClasses}" data-action="story-adv-next" role="button" tabindex="0" aria-label="\u4F1A\u8A71\u3092\u9032\u3081\u308B">
          ${line.mood || hasEventArt ? "" : sceneDecor}
          ${line.mood ? "" : `<div class="story-vn-scene-pill">${escapeHtml(ep.sceneLabel)}</div>`}
          <div class="story-vn-stage-center">
            ${renderStoryStageVisual(ep, line)}
          </div>
        </section>

        <section class="story-dlg-box kind-${line.kind}" data-action="story-adv-next">
          <div class="story-dlg-head">
            ${line.speaker ? `<span class="story-dlg-speaker kind-${line.kind}">${escapeHtml(line.speaker)}</span>` : `<span class="story-dlg-speaker kind-narration">${line.kind === "finale" ? "\u5B8C" : "\u60C5\u666F"}</span>`}
            <span class="story-dlg-progress">${idx + 1} / ${lines.length}</span>
          </div>
          <div class="story-dlg-body ${line.kind === "narration" || line.kind === "finale" ? "is-narration" : ""}">
            ${escapeHtml(line.text)}
          </div>
          <div class="story-dlg-foot">
            ${idx > 0 ? `<button type="button" class="story-dlg-prev-btn" data-action="story-adv-prev">\u2039 \u524D\u306E\u53F0\u8A5E</button>` : "<span></span>"}
            <span class="story-dlg-next-cue ${isLast ? "is-final" : ""}">${nextCue}</span>
          </div>
        </section>
      </div>
    </div>
  `;
  }
  function render() {
    rootEl.dataset.screen = ui.screen;
    bgm.setTrack(getDesiredBgmTrack(ui.screen));
    if (ui.screen === "title") {
      rootEl.innerHTML = `${renderTitleScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "story-select") {
      rootEl.innerHTML = `${renderStorySelectScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "story-adv") {
      rootEl.innerHTML = `${renderStoryAdvScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "match-select") {
      rootEl.innerHTML = `${renderMatchSelectScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "online-lobby") {
      rootEl.innerHTML = `${renderOnlineLobbyScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "arcade-lobby") {
      rootEl.innerHTML = `${renderArcadeLobbyScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "arcade-result") {
      rootEl.innerHTML = `${renderArcadeResultScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "dex") {
      rootEl.innerHTML = `${renderDexScreen()}${renderModal(ui.game)}`;
      return;
    }
    if (ui.screen === "settings") {
      rootEl.innerHTML = `${renderSettingsScreen()}${renderModal(ui.game)}`;
      return;
    }
    const st = ui.game;
    const latestLog = st.log[st.log.length - 1] || "";
    const isFixedTut = isEp1TutorialActive();
    const tutBarHtml = isFixedTut ? renderTutorialGuideBar(st) : "";
    const ep2WarnHtml = !isFixedTut ? renderEp2ErosionWarningBar() : "";
    const stageHtml = st.phase === "draft" ? `${renderDraftRibbon(st)}${tutBarHtml}${renderDraftPool(st)}` : `
        ${renderErosionHud(st)}
        ${isFixedTut ? tutBarHtml : ep2WarnHtml || `<div class="log-ticker" data-action="open-log">
                 <span class="log-ticker-text">${escapeHtml(latestLog)}</span>
                 <span class="log-ticker-btn">\u8A18\u9332 \u25B8</span>
               </div>`}
        ${renderBoard(st)}
      `;
    rootEl.innerHTML = `
    ${renderHeader(st)}
    <main class="main-workspace">
      <section class="stage-col">
        ${stageHtml}
      </section>
      <aside class="side-panel">
        <div class="banzuke-roof">\u756A \u4ED8</div>
        <div class="side-panel-inner">
          ${renderCardInspector(st)}
          ${st.phase !== "draft" ? renderDesktopRoster(st) : ""}
          ${renderDesktopLog(st)}
        </div>
      </aside>
    </main>
    ${renderMatchResultOverlay(st)}
    ${renderOnlineDisconnectOverlay(st)}
    ${renderModal(st)}
  `;
  }
  var drag = null;
  function placeCardInSlot(cardId, targetSlot) {
    const existingIdx = ui.placeSlots.indexOf(cardId);
    const occupant = ui.placeSlots[targetSlot];
    if (existingIdx === targetSlot) return;
    if (existingIdx >= 0) {
      ui.placeSlots[existingIdx] = occupant;
      ui.placeSlots[targetSlot] = cardId;
    } else {
      const placedCount = ui.placeSlots.filter((s) => s !== null).length;
      if (occupant !== null) {
        ui.placeSlots[targetSlot] = cardId;
      } else if (placedCount < 2) {
        ui.placeSlots[targetSlot] = cardId;
      } else {
        const fallbackIdx = ui.placeSlots.findIndex((s) => s !== null);
        if (fallbackIdx >= 0) ui.placeSlots[fallbackIdx] = null;
        ui.placeSlots[targetSlot] = cardId;
      }
    }
    ui.inspectedCardId = cardId;
    ui.inspectedReserveSide = null;
    const placedNow = ui.placeSlots.filter((s) => s !== null).length;
    const me = localSide();
    ui.placeSelectedCardId = placedNow < 2 ? ui.game.picks[me].find((id) => !ui.placeSlots.includes(id)) ?? cardId : cardId;
    sfx.playWoodClack(540, 0.16);
    render();
  }
  function getDropSlotAtPoint(clientX, clientY) {
    const els = document.elementsFromPoint(clientX, clientY);
    for (const el of els) {
      const cell = el.closest?.("[data-place-cell]");
      if (cell) {
        const idx = Number(cell.dataset.placeCell);
        if (!Number.isNaN(idx) && idx >= 0 && idx <= 2) return idx;
      }
    }
    return null;
  }
  function clearDropHighlights() {
    rootEl.querySelectorAll(".hl-drop-hover").forEach((el) => el.classList.remove("hl-drop-hover"));
  }
  rootEl.addEventListener("pointerdown", (e) => {
    if (ui.screen !== "game" || ui.game.phase !== "place" || ui.game.placeTurn !== localSide()) return;
    const target = e.target;
    if (isEp1TutorialActive()) {
      const sub = getTutorialPlacementSubstep();
      if (!sub || !sub.cardId) return;
      const trayItem2 = target.closest("[data-tray-card]");
      if (trayItem2 && trayItem2.dataset.trayCard === sub.cardId) {
        drag = {
          cardId: sub.cardId,
          fromSlot: null,
          startX: e.clientX,
          startY: e.clientY,
          active: false,
          ghostEl: null,
          hoverSlot: null
        };
      }
      return;
    }
    const boardPiece = target.closest("[data-drag-slot]");
    if (boardPiece) {
      drag = {
        cardId: boardPiece.dataset.dragCard,
        fromSlot: Number(boardPiece.dataset.dragSlot),
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        ghostEl: null,
        hoverSlot: null
      };
      return;
    }
    const trayItem = target.closest("[data-tray-card]");
    if (trayItem) {
      drag = {
        cardId: trayItem.dataset.trayCard,
        fromSlot: null,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        ghostEl: null,
        hoverSlot: null
      };
    }
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.active && Math.hypot(dx, dy) > 7) {
      drag.active = true;
      const c = getCard(drag.cardId);
      const ghost = document.createElement("div");
      ghost.className = "drag-ghost";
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
        cell?.classList.add("hl-drop-hover");
      }
    }
  });
  window.addEventListener("pointerup", (e) => {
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
  rootEl.addEventListener("click", (e) => {
    const target = e.target;
    if (target.closest('[data-action="close-modal"]')) {
      if (target.dataset.action === "close-modal" || target.closest('button[data-action="close-modal"]')) {
        ui.modal = null;
        ui.animEvents = [];
        render();
        return;
      }
    }
    const actionEl = target.closest("[data-action]");
    if (actionEl) {
      const act = actionEl.dataset.action;
      if (act === "go-title") {
        sfx.playWoodClack(460, 0.14);
        navigateTo("title");
        return;
      }
      if (act === "flip-showcase") {
        const slot = Number(actionEl.dataset.slot);
        if (!Number.isNaN(slot) && slot >= 0 && slot <= 2) {
          flipTitleShowcaseSlot(slot);
        }
        return;
      }
      if (act === "open-story") {
        if (!STORY_ENABLED) return;
        sfx.playWoodClack(520, 0.16);
        navigateTo("story-select");
        return;
      }
      if (act === "open-arcade") {
        sfx.playWoodClack(520, 0.16);
        openArcadeLobby(false);
        return;
      }
      if (act === "arcade-start-match") {
        sfx.playWoodClack(460, 0.2);
        startArcadeStageMatch();
        return;
      }
      if (act === "arcade-next-stage") {
        sfx.playWoodClack(520, 0.16);
        openArcadeLobby(false);
        return;
      }
      if (act === "arcade-open-result") {
        sfx.playWoodClack(520, 0.16);
        finishArcadeToResult(false);
        return;
      }
      if (act === "arcade-retire") {
        sfx.playWoodClack(480, 0.16);
        finishArcadeToResult(true);
        return;
      }
      if (act === "arcade-restart") {
        sfx.playWoodClack(520, 0.18);
        openArcadeLobby(true);
        return;
      }
      if (act === "arcade-save-image") {
        void triggerArcadeImageSave(false);
        return;
      }
      if (act === "set-story-arc") {
        const val = actionEl.dataset.value;
        if (val === "exp01" || val === "exp02" || val === "exp03") {
          ui.storyArcTab = val;
          sfx.playWoodClack(540, 0.12);
          render();
        }
        return;
      }
      if (act === "select-story-episode") {
        const epId = Number(actionEl.dataset.epId);
        if (!Number.isNaN(epId) && isEpisodeUnlocked(epId, ui.storyClearedEpisodes)) {
          sfx.playWoodClack(520, 0.16);
          startStoryEpisode(epId, "intro", 0);
        }
        return;
      }
      if (act === "story-adv-prev") {
        stepBackStoryAdv();
        return;
      }
      if (act === "story-adv-skip") {
        skipStoryAdv();
        return;
      }
      if (act === "story-adv-next") {
        advanceStoryAdv();
        return;
      }
      if (act === "story-to-epilogue") {
        const ep = getActiveStoryEpisode();
        if (ep) {
          sfx.playWoodClack(520, 0.16);
          markEpisodeCleared(ep.id);
          startStoryEpisode(ep.id, "epilogue", 0);
        }
        return;
      }
      if (act === "story-retry-battle") {
        const ep = getActiveStoryEpisode();
        if (ep) {
          sfx.playWoodClack(460, 0.18);
          startStoryBattle(ep.id);
        }
        return;
      }
      if (act === "story-replay-intro") {
        const ep = getActiveStoryEpisode();
        if (ep) {
          sfx.playWoodClack(460, 0.16);
          startStoryEpisode(ep.id, "intro", 0);
        }
        return;
      }
      if (act === "open-match-select") {
        sfx.playWoodClack(520, 0.16);
        if (STORY_ENABLED && !ui.storyFirstClear && !ui.battleSoftGuardSeen) {
          ui.modal = "story-soft-guard";
          render();
          return;
        }
        navigateTo("match-select");
        return;
      }
      if (act === "soft-guard-battle") {
        ui.battleSoftGuardSeen = true;
        persistSettings();
        navigateTo("match-select");
        return;
      }
      if (act === "soft-guard-story") {
        ui.battleSoftGuardSeen = true;
        persistSettings();
        navigateTo("story-select");
        return;
      }
      if (act === "open-dex") {
        sfx.playWoodClack(520, 0.16);
        navigateTo("dex");
        return;
      }
      if (act === "open-settings-screen") {
        sfx.playWoodClack(520, 0.16);
        ui.settingsTab = "general";
        navigateTo("settings");
        return;
      }
      if (act === "toggle-expansion") {
        const expId = actionEl.dataset.expId;
        if (expId) toggleExpansionId(expId);
        return;
      }
      if (act === "set-draft-first-pref") {
        const v = actionEl.dataset.value;
        if (v === "random" || v === "host" || v === "guest") {
          ui.draftFirstPref = v;
          persistSettings();
          sfx.playWoodClack(560, 0.14);
          onHostOnlineConfigChanged();
          render();
        }
        return;
      }
      if (act === "set-online-match-format") {
        const v = actionEl.dataset.value === "bo3" ? "bo3" : "bo1";
        ui.onlineMatchFormat = v;
        persistSettings();
        sfx.playWoodClack(560, 0.14);
        onHostOnlineConfigChanged();
        render();
        return;
      }
      if (act === "online-guest-agree") {
        if (ui.online.active && ui.online.role === "guest" && ui.online.connected && !ui.online.versionMismatchError && ui.online.syncedConfig) {
          ui.online.guestAgreed = true;
          ui.online.configChangedNotice = false;
          peerClient?.send({
            type: "GUEST_READY",
            ready: true,
            configRevision: ui.online.configRevision
          });
          sfx.playWoodClack(620, 0.15);
          render();
        }
        return;
      }
      if (act === "open-online-host") {
        sfx.playWoodClack(520, 0.18);
        void openOnlineHostLobby();
        return;
      }
      if (act === "open-online-guest") {
        sfx.playWoodClack(520, 0.18);
        openOnlineGuestLobby();
        return;
      }
      if (act === "online-copy-code") {
        const code = ui.online.roomCode;
        if (code) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {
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
      if (act === "online-host-start") {
        sfx.playWoodClack(460, 0.2);
        hostStartOnlineMatch();
        return;
      }
      if (act === "online-guest-connect") {
        const inputEl = document.getElementById("online-code-input");
        const raw = inputEl ? inputEl.value : ui.online.joinInput;
        sfx.playWoodClack(520, 0.18);
        void connectGuestToRoom(raw);
        return;
      }
      if (act === "online-guest-reconnect") {
        sfx.playWoodClack(520, 0.18);
        void connectGuestToRoom(ui.online.roomCode, ui.online.matchId);
        return;
      }
      if (act === "online-leave") {
        sfx.playWoodClack(460, 0.16);
        cleanupOnlineSession(true);
        navigateTo("match-select");
        return;
      }
      if (act === "online-retry") {
        sfx.playWoodClack(520, 0.16);
        if (ui.online.role === "host") {
          void openOnlineHostLobby();
        } else {
          openOnlineGuestLobby();
        }
        return;
      }
      if (act === "online-back-cpu") {
        sfx.playWoodClack(480, 0.16);
        cleanupOnlineSession(true);
        navigateTo("match-select");
        return;
      }
      if (act === "online-next-game") {
        if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
        if (ui.online.role === "host") {
          sfx.playWoodClack(460, 0.2);
          hostStartNextSeriesGame();
        }
        return;
      }
      if (act === "online-next-game-ready") {
        if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
        if (ui.online.role === "guest" && ui.online.series) {
          ui.online.nextGameWaiting = true;
          peerClient?.send({
            type: "NEXT_GAME_READY",
            matchId: ui.online.matchId ?? "",
            gameNumber: ui.online.series.gameNumber
          });
          sfx.playWoodClack(580, 0.14);
          render();
        }
        return;
      }
      if (act === "online-rematch") {
        if (!isOnlineMode() || !ui.online.connected || ui.online.opponentLeft) return;
        if (ui.online.role === "host") {
          hostStartOnlineMatch({ isRematch: true });
        } else {
          ui.online.rematchWaiting = true;
          peerClient?.send({
            type: "REMATCH_REQUEST",
            matchId: ui.online.matchId ?? ""
          });
          sfx.playWoodClack(560, 0.14);
          render();
        }
        return;
      }
      if (act === "set-dex-expansion") {
        const v = actionEl.dataset.value;
        const validIds = getAllExpansions().map((e2) => e2.id);
        if (v && (v === "all" || validIds.includes(v))) {
          ui.dexExpansion = v;
          sfx.playWoodClack(560, 0.12);
          render();
        }
        return;
      }
      if (act === "set-lottery") {
        const val = actionEl.dataset.value === "random" ? "random" : "competitive";
        ui.lottery = val;
        persistSettings();
        sfx.playWoodClack(560, 0.14);
        onHostOnlineConfigChanged();
        render();
        return;
      }
      if (act === "set-kills") {
        const val = actionEl.dataset.value === "2" ? 2 : 3;
        ui.killsToWin = val;
        persistSettings();
        sfx.playWoodClack(560, 0.14);
        onHostOnlineConfigChanged();
        render();
        return;
      }
      if (act === "start-cpu-match") {
        sfx.playWoodClack(440, 0.2);
        startNewGame();
        return;
      }
      if (act === "set-dex-tab") {
        ui.dexTab = actionEl.dataset.value === "glossary" ? "glossary" : "cards";
        sfx.playWoodClack(560, 0.12);
        render();
        return;
      }
      if (act === "set-dex-filter") {
        const v = actionEl.dataset.value;
        if (v === "threat" || v === "counter" || v === "standard" || v === "all") {
          ui.dexFilter = v;
          sfx.playWoodClack(580, 0.12);
          render();
        }
        return;
      }
      if (act === "set-settings-tab") {
        const v = actionEl.dataset.value;
        if (v === "general" || v === "rules" || v === "credits") {
          ui.settingsTab = v;
          sfx.playWoodClack(560, 0.12);
          render();
        }
        return;
      }
      if (act === "set-mute") {
        sfx.muted = actionEl.dataset.value === "off";
        bgm.setMuted(sfx.muted);
        persistSettings();
        if (!sfx.muted) sfx.playWoodClack(560, 0.16);
        render();
        return;
      }
      if (act === "set-speed") {
        ui.animSpeed = actionEl.dataset.value === "fast" ? "fast" : "normal";
        persistSettings();
        sfx.playWoodClack(560, 0.14);
        render();
        return;
      }
      if (act === "skip-anim") {
        skipCurrentPlayback();
        return;
      }
      if (act === "tut-next-line") {
        advanceTutorialDialogue();
        return;
      }
      if (act === "skip-tutorial") {
        skipEp1Tutorial();
        return;
      }
      if (act === "dismiss-ep2-erosion-warning") {
        ui.ep2ErosionWarningVisible = false;
        ui.animEvents = [];
        sfx.playWoodClack(500, 0.1);
        render();
        return;
      }
      if (act === "toggle-speed") {
        ui.animSpeed = ui.animSpeed === "normal" ? "fast" : "normal";
        persistSettings();
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "dismiss-result-overlay") {
        ui.resultOverlayDismissed = true;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "show-result-overlay") {
        ui.resultOverlayDismissed = false;
        ui.resultOverlayReady = true;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "open-roster") {
        ui.modal = "roster";
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "open-log") {
        ui.modal = "log";
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "open-settings") {
        ui.modal = "settings";
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "toggle-mute") {
        sfx.muted = !sfx.muted;
        bgm.setMuted(sfx.muted);
        persistSettings();
        if (!sfx.muted) sfx.playWoodClack(560, 0.16);
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "open-detail") {
        ui.modal = "detail";
        ui.modalCardId = actionEl.dataset.cardId || null;
        ui.modalUnitUid = actionEl.dataset.uid || null;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "apply-settings") {
        const lot = document.getElementById("opt-lottery")?.value;
        const kills = Number(document.getElementById("opt-kills")?.value);
        startNewGame({
          expansionIds: ui.activeExpansions,
          lottery: lot || "competitive",
          killsToWin: kills === 2 ? 2 : 3
        });
        return;
      }
      if (act === "new-game") {
        startNewGame();
        return;
      }
      if (act === "focus-draft-card") {
        if (isEp1TutorialActive()) {
          if (isTutorialReadingDialogue()) {
            advanceTutorialDialogue();
            return;
          }
          const step = getTutorialDraftStep(ui.game);
          const cid2 = actionEl.dataset.cardId;
          if (ui.game.pickTurn === "A" && step && step.side === "A" && step.cardId === cid2) {
            if (ui.draftFocusId === cid2) {
              dispatch({ type: "DRAFT_PICK", cardId: cid2 });
            } else {
              ui.draftFocusId = cid2;
              ui.animEvents = [];
              sfx.playWoodClack(560, 0.12);
              render();
            }
          }
          return;
        }
        const cid = actionEl.dataset.cardId;
        ui.draftFocusId = cid;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "inspect-pick") {
        const cid = actionEl.dataset.cardId;
        ui.draftFocusId = cid;
        ui.modal = "detail";
        ui.modalCardId = cid;
        ui.modalUnitUid = null;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "confirm-draft-pick") {
        if (isEp1TutorialActive()) {
          if (isTutorialReadingDialogue()) {
            advanceTutorialDialogue();
            return;
          }
          const step = getTutorialDraftStep(ui.game);
          if (ui.game.phase === "draft" && ui.game.pickTurn === "A" && step && step.side === "A") {
            dispatch({ type: "DRAFT_PICK", cardId: step.cardId });
          }
          return;
        }
        if (ui.game.phase === "draft" && ui.game.pickTurn === localSide() && ui.draftFocusId) {
          const cid = ui.draftFocusId;
          dispatch({ type: "DRAFT_PICK", cardId: cid });
        }
        return;
      }
      if (act === "auto-fill-place") {
        const me2 = localSide();
        if (ui.game.phase === "place" && ui.game.placeTurn === me2) {
          const placedCount = ui.placeSlots.filter((s) => s !== null).length;
          if (placedCount >= 2) {
            ui.placeSlots = [null, null, null];
          }
          const remaining = ui.game.picks[me2].filter((id) => !ui.placeSlots.includes(id));
          let curCount = ui.placeSlots.filter((s) => s !== null).length;
          for (let i = 0; i < 3 && curCount < 2; i++) {
            if (!ui.placeSlots[i] && remaining.length) {
              ui.placeSlots[i] = remaining.shift();
              curCount++;
            }
          }
          sfx.playWoodClack(500, 0.16);
          ui.animEvents = [];
          render();
        }
        return;
      }
      if (act === "commit-placement") {
        if (isEp1TutorialActive()) {
          const sub = getTutorialPlacementSubstep();
          if (sub?.stage === "commit") {
            dispatch({
              type: "COMMIT_PLACEMENT",
              side: "A",
              slots: [ui.placeSlots[0], ui.placeSlots[1], ui.placeSlots[2]]
            });
          }
          return;
        }
        const me2 = localSide();
        const placedCount = ui.placeSlots.filter((s) => s !== null).length;
        if (ui.game.phase === "place" && ui.game.placeTurn === me2 && placedCount === 2) {
          dispatch({
            type: "COMMIT_PLACEMENT",
            side: me2,
            slots: [ui.placeSlots[0], ui.placeSlots[1], ui.placeSlots[2]]
          });
        }
        return;
      }
      if (act === "inspect-reserve") {
        const cid = actionEl.dataset.cardId || null;
        const rSide = actionEl.dataset.side === "B" ? "B" : "A";
        if (cid) {
          const alreadyInspected = ui.inspectedReserveSide === rSide && ui.inspectedCardId === cid;
          ui.selectedUnitUid = null;
          ui.deployMode = false;
          ui.nekoRushDest = null;
          ui.inspectedUnitUid = null;
          ui.inspectedCardId = cid;
          ui.inspectedReserveSide = rSide;
          ui.animEvents = [];
          sfx.playWoodClack(560, 0.1);
          if (alreadyInspected) {
            ui.modal = "detail";
            ui.modalCardId = cid;
            ui.modalUnitUid = null;
          }
          render();
        }
        return;
      }
      if (act === "tap-own-reserve") {
        if (isEp1TutorialActive()) {
          if (isTutorialReadingDialogue()) {
            advanceTutorialDialogue();
            return;
          }
          const guide = getTutorialPlayerBattleGuide(ui.game);
          if (!guide || guide.step.kind !== "DEPLOY") return;
        }
        const me2 = localSide();
        const cid = actionEl.dataset.cardId || null;
        if (cid) {
          clearTransientAnimations();
          ui.animEvents = [];
          ui.destroyedGhosts = [];
          ui.inspectedUnitUid = null;
          ui.inspectedCardId = cid;
          ui.inspectedReserveSide = me2;
          if (ui.game.phase === "battle" && ui.game.turnSide === me2 && ui.game.reserve[me2] === cid) {
            ui.selectedUnitUid = null;
            ui.nekoRushDest = null;
            ui.deployMode = !ui.deployMode;
            sfx.playWoodClack(ui.deployMode ? 600 : 480, 0.14);
          } else {
            ui.deployMode = false;
            sfx.playWoodClack(540, 0.1);
          }
          render();
        }
        return;
      }
      if (act === "cancel-deploy") {
        ui.deployMode = false;
        ui.animEvents = [];
        sfx.playWoodClack(460, 0.1);
        render();
        return;
      }
      if (act === "set-submode") {
        ui.actionSubMode = actionEl.dataset.mode === "active" ? "active" : "move";
        ui.nekoRushDest = null;
        ui.animEvents = [];
        render();
        return;
      }
      if (act === "dock-mode-move") {
        const hl = getSelectedUnitHighlights(ui.game);
        if (hl.canMove) {
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          ui.animEvents = [];
          sfx.playWoodClack(520, 0.1);
          render();
        }
        return;
      }
      if (act === "dock-mode-active") {
        const hl = getSelectedUnitHighlights(ui.game);
        if (!hl.canActivate) return;
        if (hl.selfActive) {
          const battleAct = hl.selfActive;
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(battleAct);
          return;
        }
        if (ui.actionSubMode === "active" && hl.unit && !isTrapCard(hl.unit.cardId) && !isRushCard(hl.unit.cardId) && hl.directActives.length === 1) {
          const battleAct = hl.directActives[0];
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(battleAct);
          return;
        }
        ui.actionSubMode = "active";
        ui.nekoRushDest = null;
        ui.animEvents = [];
        sfx.playWoodClack(620, 0.12);
        render();
        return;
      }
      if (act === "run-direct-active") {
        const idx = Number(actionEl.dataset.idx);
        const hl = getSelectedUnitHighlights(ui.game);
        const battleAct = hl.directActives[idx];
        if (battleAct) {
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(battleAct);
        }
        return;
      }
      if (act === "pass-turn") {
        if (isEp1TutorialActive()) return;
        const forced = actionEl.dataset.forced === "1";
        ui.selectedUnitUid = null;
        ui.actionSubMode = "move";
        ui.nekoRushDest = null;
        dispatch({
          type: "PASS",
          forced,
          label: forced ? "\u5F37\u5236\u30D1\u30B9" : "\u4EFB\u610F\u30D1\u30B9"
        });
        return;
      }
    }
    if (ui.screen !== "game") return;
    if (isEp1TutorialActive() && isTutorialReadingDialogue()) {
      if (target.closest(".board-stage") || target.closest(".draft-pool") || target.closest(".place-tray")) {
        advanceTutorialDialogue();
        return;
      }
    }
    const me = localSide();
    if (ui.game.phase === "place" && ui.game.placeTurn === me) {
      if (isEp1TutorialActive()) {
        const sub = getTutorialPlacementSubstep();
        if (!sub || !sub.cardId || sub.slot === null) return;
        const trayItem2 = target.closest("[data-tray-card]");
        if (trayItem2 && trayItem2.dataset.trayCard === sub.cardId) {
          ui.placeSelectedCardId = sub.cardId;
          ui.inspectedCardId = sub.cardId;
          ui.inspectedUnitUid = null;
          ui.animEvents = [];
          sfx.playWoodClack(540, 0.12);
          render();
          return;
        }
        const placeCell2 = target.closest("[data-place-cell]");
        if (placeCell2 && Number(placeCell2.dataset.placeCell) === sub.slot) {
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
      const trayItem = target.closest("[data-tray-card]");
      if (trayItem) {
        const cid = trayItem.dataset.trayCard;
        ui.placeSelectedCardId = cid;
        ui.inspectedCardId = cid;
        ui.inspectedUnitUid = null;
        ui.animEvents = [];
        render();
        return;
      }
      const placeCell = target.closest("[data-place-cell]");
      if (placeCell) {
        const slot = Number(placeCell.dataset.placeCell);
        const occupant = ui.placeSlots[slot];
        if (ui.placeSelectedCardId && ui.placeSelectedCardId !== occupant) {
          placeCardInSlot(ui.placeSelectedCardId, slot);
        } else if (occupant) {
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
    if (target.closest(".piece-action-dock")) {
      return;
    }
    if (ui.game.phase === "battle" && ui.game.turnSide === me) {
      const deployCell = target.closest("[data-cell-deploy]");
      if (deployCell && ui.game.reserve[me]) {
        const [dx, dy] = deployCell.dataset.cellDeploy.split(",").map(Number);
        if (isEp1TutorialActive()) {
          const guide = getTutorialPlayerBattleGuide(ui.game);
          if (!guide || guide.step.kind !== "DEPLOY" || guide.step.targetX !== dx || guide.step.targetY !== dy) {
            return;
          }
        }
        const cid = ui.game.reserve[me];
        const card = getCard(cid);
        ui.deployMode = false;
        ui.selectedUnitUid = null;
        ui.nekoRushDest = null;
        ui.inspectedReserveSide = null;
        dispatch({
          type: "DEPLOY",
          cardId: cid,
          x: dx,
          y: dy,
          label: `\u63A7\u3048\u51FA\u6483: \u300C${card.name}\u300D\u2192 (${dx + 1},${dy + 1})`
        });
        return;
      }
      const moveCell = target.closest("[data-cell-move]");
      if (moveCell) {
        const hl = getSelectedUnitHighlights(ui.game);
        const act = hl.moveCells.get(moveCell.dataset.cellMove);
        if (act) {
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(act);
          return;
        }
      }
      const activeCell = target.closest("[data-cell-active]");
      if (activeCell) {
        const hl = getSelectedUnitHighlights(ui.game);
        const act = hl.activeCells.get(activeCell.dataset.cellActive);
        if (act) {
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(act);
          return;
        }
      }
      const nekoDestCell = target.closest("[data-cell-neko-dest]");
      if (nekoDestCell) {
        const [nx, ny] = nekoDestCell.dataset.cellNekoDest.split(",").map(Number);
        ui.nekoRushDest = { x: nx, y: ny };
        ui.animEvents = [];
        sfx.playWoodClack(580, 0.12);
        render();
        return;
      }
      const nekoEnemyCell = target.closest("[data-cell-neko-enemy]");
      if (nekoEnemyCell) {
        const hl = getSelectedUnitHighlights(ui.game);
        const act = hl.nekoDirectEnemyCells.get(nekoEnemyCell.dataset.cellNekoEnemy);
        if (act) {
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(act);
          return;
        }
      }
      const healCell = target.closest("[data-cell-heal]");
      if (healCell) {
        const hl = getSelectedUnitHighlights(ui.game);
        const act = hl.healCells.get(healCell.dataset.cellHeal);
        if (act) {
          ui.selectedUnitUid = null;
          ui.actionSubMode = "move";
          ui.nekoRushDest = null;
          dispatch(act);
          return;
        }
      }
    }
    const pieceEl = target.closest("[data-uid]");
    if (pieceEl) {
      const uid = pieceEl.dataset.uid;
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
          ui.actionSubMode = guide.step.kind === "ACTIVE" ? "active" : "move";
          sfx.playWoodClack(560, 0.12);
          render();
          return;
        }
        clearTransientAnimations();
        ui.animEvents = [];
        ui.destroyedGhosts = [];
        ui.inspectedReserveSide = null;
        ui.deployMode = false;
        if (ui.game.phase === "battle" && ui.game.turnSide === me && unit.side === me) {
          ui.inspectedUnitUid = unit.uid;
          ui.inspectedCardId = unit.cardId;
          if (ui.selectedUnitUid === unit.uid) {
            ui.selectedUnitUid = null;
            ui.nekoRushDest = null;
          } else {
            ui.selectedUnitUid = unit.uid;
            ui.nekoRushDest = null;
            const moves = moveDestinations(ui.game, unit);
            ui.actionSubMode = moves.length === 0 ? "active" : "move";
          }
        } else if (unit.side !== me) {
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
  rootEl.addEventListener("input", (e) => {
    const el = e.target;
    if (el && el.id === "online-code-input") {
      const input = el;
      const normalized = normalizeRoomCode(input.value);
      if (input.value !== normalized) {
        input.value = normalized;
      }
      ui.online.joinInput = normalized;
      if (ui.online.errorMessage) {
        ui.online.errorMessage = null;
        const errEl = rootEl.querySelector(".online-inline-error");
        errEl?.remove();
      }
    }
  });
  rootEl.addEventListener("keydown", (e) => {
    const el = e.target;
    if (el && el.id === "online-code-input" && e.key === "Enter") {
      e.preventDefault();
      const input = el;
      void connectGuestToRoom(input.value);
    }
  });
  window.addEventListener("keydown", (e) => {
    if (ui.modal !== null) return;
    if (e.key === "Enter" || e.key === " ") {
      if (ui.screen === "story-adv") {
        e.preventDefault();
        advanceStoryAdv();
      } else if (isEp1TutorialActive() && isTutorialReadingDialogue()) {
        e.preventDefault();
        advanceTutorialDialogue();
      }
    }
  });
  window.__TURN_TA__ = {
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
      arcadeBest: { ...ui.arcadeBest }
    }),
    getArcadeState: () => ({
      best: { ...ui.arcadeBest },
      run: ui.arcadeRun,
      activeMatchStage: ui.arcadeActiveMatchStage,
      shareStatus: ui.arcadeShareStatus
    }),
    openArcadeForTest: (forceNew = true, seed) => {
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
      errorMessage: ui.online.errorMessage
    }),
    forceDropPeerForTest: () => {
      if (peerClient) {
        peerClient.destroy();
        peerClient = null;
        ui.online.connected = false;
        ui.online.peerDisconnected = true;
        ui.online.disconnectMessage = "\u30C6\u30B9\u30C8\u5207\u65AD\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3";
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
      ep2ErosionWarningVisible: ui.ep2ErosionWarningVisible
    }),
    setStoryArc: (arc) => {
      if (arc === "exp01" || arc === "exp02" || arc === "exp03") {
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
      actionHint: ui.tutorialActionHint
    }),
    openStoryEpisode: (epId, phase = "intro", index = 0) => {
      startStoryEpisode(epId, phase, index);
    },
    startStoryBattle: (epId) => {
      startStoryBattle(epId);
    },
    setStoryProgressForTest: (cleared, softGuardSeen) => {
      ui.storyClearedEpisodes = [...new Set(cleared)].filter((n) => n >= 1 && n <= STORY_EPISODES.length).sort((a, b) => a - b);
      ui.storyFirstClear = ui.storyClearedEpisodes.includes(1);
      if (typeof softGuardSeen === "boolean") ui.battleSoftGuardSeen = softGuardSeen;
      persistSettings();
      render();
    },
    navigate: (screen) => navigateTo(screen),
    getState: () => ui.game,
    setStateForVisualCheck: (next, opts) => {
      clearCpuTimer();
      clearResultOverlayTimer();
      clearTransientAnimations();
      ui.screen = "game";
      if (opts && "storyEpisodeId" in opts) {
        ui.activeStoryEpisodeId = opts.storyEpisodeId ?? null;
        ui.ep2ErosionWarningShown = false;
        ui.ep2ErosionWarningVisible = false;
      }
      ui.game = {
        ...next,
        reserve: next.reserve ? { ...next.reserve } : { A: null, B: null }
      };
      syncEp2ErosionWarning(ui.game);
      ui.selectedUnitUid = null;
      ui.deployMode = false;
      ui.actionSubMode = "move";
      ui.nekoRushDest = null;
      ui.destroyedGhosts = [];
      ui.inspectedUnitUid = aliveUnits(next, "A")[0]?.uid ?? aliveUnits(next)[0]?.uid ?? null;
      ui.inspectedCardId = ui.inspectedUnitUid ? next.units.find((u) => u.uid === ui.inspectedUnitUid)?.cardId ?? null : next.initialPool[0] ?? null;
      ui.inspectedReserveSide = null;
      ui.animEvents = next.lastEvents;
      ui.resultOverlayDismissed = false;
      ui.resultOverlayReady = opts?.showResultOverlay ?? (next.phase === "end" && !!next.winner);
      render();
      if (next.lastEvents.length > 0) {
        runActionPresentation(next.lastEvents, opts?.prevUnits ?? next.units);
      }
    },
    dispatchForTest: (action) => {
      dispatch(action);
    },
    startNewGame
  };
  render();
})();
//# sourceMappingURL=app.js.map
