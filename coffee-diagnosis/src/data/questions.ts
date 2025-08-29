import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: "味の好みはどれですか？",
    options: [
      {
        id: "bitter",
        text: "苦味が効いた力強い味",
        weight: { bitter: 5, sour: 1, sweet: 1, body: 5 },
        tags: ["bitter", "strong"]
      },
      {
        id: "sour",
        text: "酸味のあるフルーティーな味",
        weight: { bitter: 1, sour: 5, sweet: 2, body: 2 },
        tags: ["sour", "fruity"]
      },
      {
        id: "balanced",
        text: "バランスの取れたまろやかな味",
        weight: { bitter: 3, sour: 3, sweet: 3, body: 3 },
        tags: ["balanced", "mild"]
      },
      {
        id: "sweet",
        text: "甘みを感じる優しい味",
        weight: { bitter: 1, sour: 2, sweet: 5, body: 2 },
        tags: ["sweet", "gentle"]
      }
    ]
  },
  {
    id: 2,
    text: "コーヒーの濃さはどれがお好みですか？",
    options: [
      {
        id: "strong",
        text: "しっかりと濃い",
        weight: { bitter: 4, sour: 2, sweet: 1, body: 5 },
        tags: ["strong", "concentrated"]
      },
      {
        id: "medium",
        text: "程よい濃さ",
        weight: { bitter: 3, sour: 3, sweet: 3, body: 3 },
        tags: ["medium", "balanced"]
      },
      {
        id: "light",
        text: "あっさりと軽め",
        weight: { bitter: 1, sour: 4, sweet: 2, body: 1 },
        tags: ["light", "refreshing"]
      }
    ]
  },
  {
    id: 3,
    text: "ミルクの使用についてはいかがですか？",
    options: [
      {
        id: "black",
        text: "ブラックで飲む",
        weight: { bitter: 4, sour: 4, sweet: 1, body: 3 },
        tags: ["black", "pure"]
      },
      {
        id: "little_milk",
        text: "少しだけ入れる",
        weight: { bitter: 3, sour: 3, sweet: 3, body: 3 },
        tags: ["milk", "moderate"]
      },
      {
        id: "lots_milk",
        text: "たっぷり入れる",
        weight: { bitter: 1, sour: 1, sweet: 5, body: 2 },
        tags: ["milk", "creamy"]
      },
      {
        id: "depends",
        text: "気分によって変える",
        weight: { bitter: 3, sour: 3, sweet: 3, body: 3 },
        tags: ["flexible", "versatile"]
      }
    ]
  },
  {
    id: 4,
    text: "主にどのタイミングで飲みますか？",
    options: [
      {
        id: "morning",
        text: "朝の目覚めに",
        weight: { bitter: 3, sour: 4, sweet: 2, body: 3 },
        tags: ["morning", "awakening"]
      },
      {
        id: "work",
        text: "仕事中のリフレッシュに",
        weight: { bitter: 4, sour: 2, sweet: 2, body: 4 },
        tags: ["work", "focus"]
      },
      {
        id: "after_meal",
        text: "食後のひととき",
        weight: { bitter: 3, sour: 2, sweet: 3, body: 4 },
        tags: ["after_meal", "digestive"]
      },
      {
        id: "relax",
        text: "リラックスタイムに",
        weight: { bitter: 2, sour: 2, sweet: 4, body: 2 },
        tags: ["relax", "decaf"]
      }
    ]
  },
  {
    id: 5,
    text: "重視するポイントはどれですか？",
    options: [
      {
        id: "aroma",
        text: "香りの豊かさ",
        weight: { bitter: 2, sour: 4, sweet: 2, body: 3 },
        tags: ["aroma", "fragrant"]
      },
      {
        id: "aftertaste",
        text: "後味のすっきり感",
        weight: { bitter: 2, sour: 4, sweet: 1, body: 2 },
        tags: ["clean", "crisp"]
      },
      {
        id: "richness",
        text: "コクの深さ",
        weight: { bitter: 4, sour: 1, sweet: 2, body: 5 },
        tags: ["rich", "deep"]
      },
      {
        id: "drinkability",
        text: "飲みやすさ",
        weight: { bitter: 1, sour: 2, sweet: 4, body: 2 },
        tags: ["easy", "smooth"]
      }
    ]
  }
];