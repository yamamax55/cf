export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  id: string;
  text: string;
  weight: {
    bitter: number;
    sour: number;
    sweet: number;
    body: number;
  };
  tags: string[];
}

export interface Answers {
  [questionId: number]: string;
}

export interface CoffeeProfile {
  bitter: number;
  sour: number;
  sweet: number;
  body: number;
  aroma: number;
}

export interface BrewingMethod {
  method: string;
  grind: string;
  ratio: string;
  temperature: number;
  time: string;
  tips: string;
}

export interface CoffeeRecommendation {
  name: string;
  brand: string;
  origin: string;
  altitude?: string;
  process?: string;
  roastLevel: string;
  description: string;
  profile: CoffeeProfile;
  brewingMethods: BrewingMethod[];
  pairings: string[];
  tags: string[];
}

export interface CustomizationSuggestion {
  milkOptions: string[];
  sweetenerOptions: string[];
  arrangementRecipes: string[];
}

export interface AppState {
  currentStep: number;
  answers: Answers;
  recommendation: CoffeeRecommendation | null;
  subRecommendations?: CoffeeRecommendation[];
  isCompleted: boolean;
}