import { Answers, CoffeeProfile, CoffeeRecommendation } from '../types';
import { questions } from '../data/questions';
import { coffeeDatabase } from '../data/coffees';

export const calculateProfile = (answers: Answers): CoffeeProfile => {
  const profile: CoffeeProfile = { bitter: 0, sour: 0, sweet: 0, body: 0, aroma: 0 };
  let totalQuestions = 0;

  Object.entries(answers).forEach(([questionIdStr, optionId]) => {
    const questionId = parseInt(questionIdStr);
    const question = questions.find(q => q.id === questionId);
    const option = question?.options.find(opt => opt.id === optionId);
    
    if (option) {
      profile.bitter += option.weight.bitter;
      profile.sour += option.weight.sour;
      profile.sweet += option.weight.sweet;
      profile.body += option.weight.body;
      // アロマは酸味と相関させる
      profile.aroma += Math.max(option.weight.sour, option.weight.sweet);
      totalQuestions++;
    }
  });

  if (totalQuestions > 0) {
    profile.bitter = Math.round(profile.bitter / totalQuestions);
    profile.sour = Math.round(profile.sour / totalQuestions);
    profile.sweet = Math.round(profile.sweet / totalQuestions);
    profile.body = Math.round(profile.body / totalQuestions);
    profile.aroma = Math.round(profile.aroma / totalQuestions);
  }

  return profile;
};

export const getUserTags = (answers: Answers): string[] => {
  const tags: string[] = [];
  
  Object.entries(answers).forEach(([questionIdStr, optionId]) => {
    const questionId = parseInt(questionIdStr);
    const question = questions.find(q => q.id === questionId);
    const option = question?.options.find(opt => opt.id === optionId);
    
    if (option) {
      tags.push(...option.tags);
    }
  });

  return tags;
};

export const calculateSimilarity = (
  userProfile: CoffeeProfile,
  coffeeProfile: CoffeeProfile,
  userTags: string[],
  coffeeTags: string[]
): number => {
  const profileDiff = Math.sqrt(
    Math.pow(userProfile.bitter - coffeeProfile.bitter, 2) +
    Math.pow(userProfile.sour - coffeeProfile.sour, 2) +
    Math.pow(userProfile.sweet - coffeeProfile.sweet, 2) +
    Math.pow(userProfile.body - coffeeProfile.body, 2) +
    Math.pow(userProfile.aroma - coffeeProfile.aroma, 2)
  );

  const tagMatches = userTags.filter(tag => coffeeTags.includes(tag)).length;
  const tagBonus = tagMatches * 0.5;

  return Math.max(0, 15 - profileDiff + tagBonus);
};

export const recommendCoffee = (answers: Answers): CoffeeRecommendation => {
  const userProfile = calculateProfile(answers);
  const userTags = getUserTags(answers);
  
  const coffeeScores = coffeeDatabase.map(coffee => ({
    coffee,
    score: calculateSimilarity(userProfile, coffee.profile, userTags, coffee.tags)
  }));

  coffeeScores.sort((a, b) => b.score - a.score);
  
  return coffeeScores[0].coffee;
};

export const getMultipleRecommendations = (answers: Answers, count: number = 3): CoffeeRecommendation[] => {
  const userProfile = calculateProfile(answers);
  const userTags = getUserTags(answers);
  
  const coffeeScores = coffeeDatabase.map(coffee => ({
    coffee,
    score: calculateSimilarity(userProfile, coffee.profile, userTags, coffee.tags)
  }));

  coffeeScores.sort((a, b) => b.score - a.score);
  
  return coffeeScores.slice(0, count).map(item => item.coffee);
};