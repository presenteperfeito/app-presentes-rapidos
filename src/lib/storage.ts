// Sistema de armazenamento local para histórico e recomendações

import { RecommendationResult, HistoryItem, GiftRecommendation } from './types';

const HISTORY_KEY = 'gift_app_history';
const RECOMMENDATIONS_KEY = 'gift_app_recommendations';

// Salvar resultado de recomendação
export function saveRecommendation(result: RecommendationResult): void {
  if (typeof window === 'undefined') return;
  
  const recommendations = getRecommendations();
  recommendations.push(result);
  localStorage.setItem(RECOMMENDATIONS_KEY, JSON.stringify(recommendations));
}

// Obter todas as recomendações
export function getRecommendations(): RecommendationResult[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(RECOMMENDATIONS_KEY);
  return data ? JSON.parse(data) : [];
}

// Obter recomendações de um usuário
export function getUserRecommendations(userId: string): RecommendationResult[] {
  return getRecommendations().filter(r => r.userId === userId);
}

// Atualizar avaliação de um presente
export function updateGiftRating(recommendationId: string, giftId: string, rating: number): void {
  if (typeof window === 'undefined') return;
  
  const recommendations = getRecommendations();
  const recIndex = recommendations.findIndex(r => r.id === recommendationId);
  
  if (recIndex !== -1) {
    const giftIndex = recommendations[recIndex].recommendations.findIndex(g => g.id === giftId);
    if (giftIndex !== -1) {
      recommendations[recIndex].recommendations[giftIndex].rating = rating;
      localStorage.setItem(RECOMMENDATIONS_KEY, JSON.stringify(recommendations));
    }
  }
}

// Obter presentes bem avaliados (acima de 3 estrelas) para evitar repetição
export function getWellRatedGifts(userId: string, recipientName: string): string[] {
  const recommendations = getUserRecommendations(userId);
  const recipientRecs = recommendations.filter(
    r => r.quizData.recipientName.toLowerCase() === recipientName.toLowerCase()
  );
  
  const wellRatedGiftNames: string[] = [];
  recipientRecs.forEach(rec => {
    rec.recommendations.forEach(gift => {
      // Apenas adiciona presentes com avaliação > 3 estrelas
      if (gift.rating && gift.rating > 3) {
        wellRatedGiftNames.push(gift.name.toLowerCase());
      }
    });
  });
  
  return wellRatedGiftNames;
}

// Obter histórico formatado
export function getHistory(userId: string): HistoryItem[] {
  const recommendations = getUserRecommendations(userId);
  
  return recommendations.map(rec => ({
    id: rec.id,
    recipientName: rec.quizData.recipientName,
    categoryName: rec.categoryId,
    mainGift: {
      name: rec.recommendations[1]?.name || rec.recommendations[0]?.name || '',
      imageUrl: rec.recommendations[1]?.imageUrl || rec.recommendations[0]?.imageUrl || '',
      price: rec.recommendations[1]?.price || rec.recommendations[0]?.price || 0
    },
    createdAt: rec.createdAt
  }));
}

// Obter presentes já recomendados para uma pessoa (DEPRECATED - usar getWellRatedGifts)
export function getGiftsForRecipient(userId: string, recipientName: string): string[] {
  return getWellRatedGifts(userId, recipientName);
}

// Buscar no histórico
export function searchHistory(userId: string, query: string): HistoryItem[] {
  const history = getHistory(userId);
  const lowerQuery = query.toLowerCase();
  
  return history.filter(item => 
    item.recipientName.toLowerCase().includes(lowerQuery) ||
    item.categoryName.toLowerCase().includes(lowerQuery) ||
    item.mainGift.name.toLowerCase().includes(lowerQuery)
  );
}

// Obter recomendação por ID
export function getRecommendationById(id: string): RecommendationResult | null {
  const recommendations = getRecommendations();
  return recommendations.find(r => r.id === id) || null;
}

// Limpar histórico de um usuário específico
export function clearUserHistory(userId: string): void {
  if (typeof window === 'undefined') return;
  
  const allRecommendations = getRecommendations();
  const filteredRecommendations = allRecommendations.filter(r => r.userId !== userId);
  localStorage.setItem(RECOMMENDATIONS_KEY, JSON.stringify(filteredRecommendations));
}

// Limpar histórico completo (para testes)
export function clearHistory(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(RECOMMENDATIONS_KEY);
}
