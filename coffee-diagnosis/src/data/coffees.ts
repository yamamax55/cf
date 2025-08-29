import { CoffeeRecommendation } from '../types';

export const coffeeDatabase: CoffeeRecommendation[] = [
  {
    name: "ブラジル サントス No.2",
    brand: "深煎りスペシャル",
    origin: "ブラジル サンパウロ州",
    altitude: "800-1200m",
    process: "ナチュラル",
    roastLevel: "フルシティロースト",
    description: "チョコレートとナッツの風味が豊かな、しっかりとした苦味が特徴的なコーヒー。深いコクと力強い味わいで、朝の目覚めや集中したい時におすすめです。",
    profile: { bitter: 5, sour: 2, sweet: 3, body: 5, aroma: 4 },
    brewingMethods: [
      {
        method: "フレンチプレス",
        grind: "粗挽き",
        ratio: "1:12 (15g/200ml)",
        temperature: 93,
        time: "4分",
        tips: "30秒撹拌することで苦味とコクがより引き立ちます"
      },
      {
        method: "ネルドリップ",
        grind: "中細挽き",
        ratio: "1:15 (12g/180ml)",
        temperature: 90,
        time: "3-4分",
        tips: "じっくりと時間をかけて抽出することで甘みが増します"
      }
    ],
    pairings: ["チョコレート", "ナッツ系スイーツ", "チーズケーキ"],
    tags: ["bitter", "strong", "black", "work"]
  },
  {
    name: "マンデリン G1",
    brand: "インドネシア プレミアム",
    origin: "インドネシア スマトラ島",
    altitude: "1000-1500m",
    process: "スマトラ式",
    roastLevel: "フレンチロースト",
    description: "独特の土っぽい香りとハーブのような風味が特徴。深いコクと重厚な味わいで、個性的なコーヒーを好む方におすすめです。",
    profile: { bitter: 5, sour: 1, sweet: 2, body: 5, aroma: 5 },
    brewingMethods: [
      {
        method: "フレンチプレス",
        grind: "粗挽き",
        ratio: "1:13 (15g/200ml)",
        temperature: 94,
        time: "4分30秒",
        tips: "長めの抽出時間で独特の風味を引き出します"
      },
      {
        method: "エスプレッソ",
        grind: "極細挽き",
        ratio: "1:2 (18g/36ml)",
        temperature: 92,
        time: "25-30秒",
        tips: "高圧抽出でクレマと共に濃厚な味わいを楽しめます"
      }
    ],
    pairings: ["ダークチョコレート", "キャラメル", "スパイス系スイーツ"],
    tags: ["bitter", "strong", "unique", "herbal"]
  },
  {
    name: "コロンビア スプレモ",
    brand: "バランス セレクション",
    origin: "コロンビア ウイラ県",
    altitude: "1200-1800m",
    process: "ウォッシュド",
    roastLevel: "シティロースト",
    description: "苦味と酸味の絶妙なバランスが魅力。ナッツのような香ばしさとフルーティーな酸味が調和した、万人に愛される味わいです。",
    profile: { bitter: 3, sour: 3, sweet: 3, body: 3, aroma: 4 },
    brewingMethods: [
      {
        method: "ペーパードリップ（V60）",
        grind: "中細挽き",
        ratio: "1:16 (12g/200ml)",
        temperature: 92,
        time: "2分30秒",
        tips: "30秒蒸らし後、3回に分けてゆっくり注ぐことでバランスの良い抽出ができます"
      },
      {
        method: "サイフォン",
        grind: "中挽き",
        ratio: "1:15 (20g/300ml)",
        temperature: 90,
        time: "1分30秒",
        tips: "火力調整でクリアな味わいを引き出します"
      }
    ],
    pairings: ["ミルクチョコレート", "バニラクッキー", "フルーツタルト"],
    tags: ["balanced", "aroma", "versatile", "medium"]
  },
  {
    name: "エチオピア イルガチェフェ",
    brand: "フルーティー コレクション",
    origin: "エチオピア イルガチェフェ地区",
    altitude: "1800-2200m",
    process: "ウォッシュド",
    roastLevel: "ハイロースト",
    description: "華やかな花のような香りとベリー系の明るい酸味が特徴。紅茶のような軽やかさで、フルーティーなコーヒーを好む方におすすめです。",
    profile: { bitter: 1, sour: 5, sweet: 3, body: 2, aroma: 5 },
    brewingMethods: [
      {
        method: "ペーパードリップ（カリタ）",
        grind: "中細挽き",
        ratio: "1:17 (12g/200ml)",
        temperature: 88,
        time: "3分",
        tips: "低めの温度でゆっくり抽出することで花のような香りが引き立ちます"
      },
      {
        method: "エアロプレス",
        grind: "細挽き",
        ratio: "1:14 (15g/210ml)",
        temperature: 85,
        time: "2分",
        tips: "短時間抽出でクリアな酸味を楽しめます"
      }
    ],
    pairings: ["ベリー系スイーツ", "レモンケーキ", "フルーツタルト"],
    tags: ["sour", "fruity", "morning", "clean", "floral"]
  },
  {
    name: "ケニア AA",
    brand: "アフリカン プライド",
    origin: "ケニア ニエリ県",
    altitude: "1500-2100m",
    process: "ウォッシュド",
    roastLevel: "ハイロースト",
    description: "カシスのような濃厚な酸味とワインのような複雑な味わい。力強い酸味とフルボディが特徴的な個性派コーヒーです。",
    profile: { bitter: 2, sour: 5, sweet: 2, body: 4, aroma: 4 },
    brewingMethods: [
      {
        method: "ペーパードリップ（V60）",
        grind: "中細挽き",
        ratio: "1:15 (15g/225ml)",
        temperature: 90,
        time: "3分30秒",
        tips: "じっくりと時間をかけることで複雑な味わいが楽しめます"
      },
      {
        method: "フレンチプレス",
        grind: "粗挽き",
        ratio: "1:12 (20g/240ml)",
        temperature: 92,
        time: "4分",
        tips: "オイル成分も抽出されることでボディ感が増します"
      }
    ],
    pairings: ["ダークベリー", "チョコレートブラウニー", "赤ワイン"],
    tags: ["sour", "wine", "complex", "morning"]
  },
  {
    name: "ブラジル ブルボン",
    brand: "マイルド セレクション",
    origin: "ブラジル セラード地区",
    altitude: "900-1300m",
    process: "パルプドナチュラル",
    roastLevel: "ミディアムロースト",
    description: "まろやかで飲みやすく、ほんのりとした甘みが特徴。コーヒー初心者から上級者まで幅広く愛される優しい味わいです。",
    profile: { bitter: 2, sour: 2, sweet: 4, body: 3, aroma: 3 },
    brewingMethods: [
      {
        method: "コーヒーメーカー",
        grind: "中挽き",
        ratio: "1:18 (10g/180ml)",
        temperature: 90,
        time: "5分",
        tips: "自動抽出でも美味しく淹れられる扱いやすい豆です"
      },
      {
        method: "ペーパードリップ",
        grind: "中細挽き",
        ratio: "1:16 (12g/200ml)",
        temperature: 88,
        time: "3分",
        tips: "ミルクを加えても美味しく楽しめます"
      }
    ],
    pairings: ["ミルク", "砂糖", "バニラスイーツ", "クッキー"],
    tags: ["mild", "sweet", "easy", "milk", "beginner"]
  },
  {
    name: "グアテマラ SHB",
    brand: "高地栽培スペシャル",
    origin: "グアテマラ アンティグア地区",
    altitude: "1400-1800m",
    process: "ウォッシュド",
    roastLevel: "フルシティロースト",
    description: "スモーキーな香りとチョコレートのような甘み。火山灰土壌で育った独特の風味と深いコクが楽しめます。",
    profile: { bitter: 4, sour: 2, sweet: 4, body: 4, aroma: 4 },
    brewingMethods: [
      {
        method: "ペーパードリップ（メリタ）",
        grind: "中挽き",
        ratio: "1:15 (15g/225ml)",
        temperature: 92,
        time: "4分",
        tips: "メリタ式の1つ穴でじっくり抽出することで甘みが引き立ちます"
      },
      {
        method: "マキネッタ",
        grind: "細挽き",
        ratio: "1:8 (20g/160ml)",
        temperature: 100,
        time: "5分",
        tips: "直火式でエスプレッソ風の濃厚な味わいが楽しめます"
      }
    ],
    pairings: ["チョコレート", "シナモンロール", "カフェオレ"],
    tags: ["smoky", "chocolate", "rich", "after_meal"]
  },
  {
    name: "コスタリカ タラス",
    brand: "ハイランド セレクション",
    origin: "コスタリカ タラス地区",
    altitude: "1200-1700m",
    process: "ハニープロセス",
    roastLevel: "シティロースト",
    description: "はちみつのような自然な甘みとクリーンな後味。バランス良く上品な味わいで、どんな時間にも合う万能コーヒーです。",
    profile: { bitter: 3, sour: 3, sweet: 4, body: 3, aroma: 4 },
    brewingMethods: [
      {
        method: "ペーパードリップ（カリタ）",
        grind: "中細挽き",
        ratio: "1:16 (13g/210ml)",
        temperature: 90,
        time: "3分30秒",
        tips: "3つ穴でバランス良く抽出することで甘みが際立ちます"
      },
      {
        method: "フレンチプレス",
        grind: "粗挽き",
        ratio: "1:13 (18g/235ml)",
        temperature: 92,
        time: "4分",
        tips: "金属フィルターを通すことでオイル成分も楽しめます"
      }
    ],
    pairings: ["はちみつ", "フルーツケーキ", "アーモンド菓子"],
    tags: ["balanced", "honey", "clean", "versatile"]
  }
];

export const customizationSuggestions = {
  milkOptions: ["牛乳（全乳）", "低脂肪乳", "豆乳", "オーツミルク", "アーモンドミルク", "ココナッツミルク"],
  sweetenerOptions: ["グラニュー糖", "黒糖", "はちみつ", "メープルシロップ", "アガベシロップ", "ステビア"],
  arrangementRecipes: [
    "アイスコーヒー：濃いめに抽出して氷で冷やす",
    "カフェオレ：温めたミルクと1:1で混ぜる",
    "コーヒーフロート：アイスコーヒーにバニラアイスをのせる",
    "ベトナムコーヒー：練乳を入れて甘くしたアイスコーヒー",
    "カフェモカ：ココアパウダーとミルクを加える"
  ]
};