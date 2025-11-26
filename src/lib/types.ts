// Tipos principais do aplicativo

export type Gender = 'masculino' | 'feminino';

export type PriceRange = 'barato' | 'medio' | 'caro';

export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  theme: CategoryTheme;
}

export interface CategoryTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  type: 'single' | 'multiple';
}

export interface QuizData {
  recipientName: string;
  gender: Gender;
  budget: number;
  categoryId: string;
  answers: Record<string, string | string[]>;
}

export interface GiftRecommendation {
  id: string;
  name: string;
  description: string;
  price: number;
  priceRange: PriceRange;
  imageUrl: string;
  storeLink: string;
  storeName: string;
  justification: string;
  emotionalFeedback: string;
  rating?: number; // Avaliação de 1 a 5 estrelas
}

export interface RecommendationResult {
  id: string;
  userId: string;
  categoryId: string;
  recipientName: string;
  quizData: QuizData;
  recommendations: GiftRecommendation[];
  createdAt: Date;
}

export interface HistoryItem {
  id: string;
  recipientName: string;
  categoryName: string;
  mainGift: {
    name: string;
    imageUrl: string;
    price: number;
  };
  createdAt: Date;
}
