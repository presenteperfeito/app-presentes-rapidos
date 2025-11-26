'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button-custom';
import { Input } from '@/components/ui/input-custom';
import { Card, CardContent } from '@/components/ui/card-custom';
import { ArrowLeft, Search, Gift, Calendar, Trash2, Star } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { getHistory, searchHistory, getRecommendationById, clearUserHistory, updateGiftRating } from '@/lib/storage';
import { HistoryItem, RecommendationResult } from '@/lib/types';
import { getCategoryById } from '@/lib/categories';

export default function HistoryPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<HistoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<RecommendationResult | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login?redirect=/history');
      return;
    }
    setUser(currentUser);

    const userHistory = getHistory(currentUser.id);
    setHistory(userHistory);
    setFilteredHistory(userHistory);
  }, [router]);

  useEffect(() => {
    if (!user) return;

    if (searchQuery.trim() === '') {
      setFilteredHistory(history);
    } else {
      const results = searchHistory(user.id, searchQuery);
      setFilteredHistory(results);
    }
  }, [searchQuery, history, user]);

  const handleViewDetails = (historyItem: HistoryItem) => {
    const recommendation = getRecommendationById(historyItem.id);
    if (recommendation) {
      setSelectedItem(recommendation);
    }
  };

  const handleClearHistory = () => {
    if (!user) return;
    clearUserHistory(user.id);
    setHistory([]);
    setFilteredHistory([]);
    setShowClearConfirm(false);
  };

  const handleRatingChange = (giftId: string, rating: number) => {
    if (!selectedItem) return;
    
    updateGiftRating(selectedItem.id, giftId, rating);
    
    // Atualizar o estado local
    const updatedItem = { ...selectedItem };
    const giftIndex = updatedItem.recommendations.findIndex(g => g.id === giftId);
    if (giftIndex !== -1) {
      updatedItem.recommendations[giftIndex].rating = rating;
      setSelectedItem(updatedItem);
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const StarRating = ({ rating, onRate, giftId }: { rating?: number, onRate: (giftId: string, rating: number) => void, giftId: string }) => {
    const [hoverRating, setHoverRating] = useState(0);
    
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onRate(giftId, star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-6 h-6 ${
                star <= (hoverRating || rating || 0)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              Início
            </button>
            <div className="flex items-center gap-3">
              <Gift className="w-6 h-6 text-orange-500" />
              <span className="font-bold text-gray-900">Meu Histórico</span>
            </div>
            {history.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowClearConfirm(true)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Limpar histórico
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        {history.length > 0 && (
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Buscar por nome, evento ou data..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12"
              />
            </div>
          </div>
        )}

        {/* History Grid */}
        {filteredHistory.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Gift className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {searchQuery ? 'Nenhum resultado encontrado' : 'Nenhum presente ainda'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? 'Tente buscar por outro termo' 
                : 'Comece a buscar presentes perfeitos agora'}
            </p>
            {!searchQuery && (
              <Button onClick={() => router.push('/')}>
                Buscar presente
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHistory.map((item) => {
              const category = getCategoryById(item.categoryName);
              
              return (
                <Card
                  key={item.id}
                  hover
                  onClick={() => handleViewDetails(item)}
                  className="group"
                >
                  <CardContent className="p-0">
                    {/* Image */}
                    <div className="relative h-48 rounded-t-2xl overflow-hidden">
                      <img
                        src={item.mainGift.imageUrl}
                        alt={item.mainGift.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-lg mb-1">
                          {item.recipientName}
                        </h3>
                        <p className="text-white/90 text-sm">
                          {category?.name || item.categoryName}
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          {item.mainGift.name}
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          R$ {item.mainGift.price.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(item.createdAt)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de confirmação de limpeza */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowClearConfirm(false)}
        >
          <Card
            className="max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-4">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Limpar histórico?
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Todos os seus presentes salvos serão removidos permanentemente. Esta ação não pode ser desfeita.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowClearConfirm(false)}
                >
                  Cancelar
                </Button>
                <Button
                  fullWidth
                  onClick={handleClearHistory}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Limpar tudo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal de detalhes */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedItem(null)}
        >
          <Card
            className="max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Presentes para {selectedItem.recipientName}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {formatDate(selectedItem.createdAt)}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedItem(null)}
                >
                  Fechar
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {selectedItem.recommendations.map((gift) => (
                  <div key={gift.id} className="border-2 border-gray-200 rounded-xl p-4">
                    <img
                      src={gift.imageUrl}
                      alt={gift.name}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-bold text-gray-900 mb-2">{gift.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{gift.description}</p>
                    <div className="text-xl font-bold text-gray-900 mb-2">
                      R$ {gift.price.toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500 mb-3">
                      {gift.storeName}
                    </div>
                    
                    {/* Sistema de avaliação por estrelas */}
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        {gift.rating ? 'Sua avaliação:' : 'Avalie este presente:'}
                      </p>
                      <StarRating 
                        rating={gift.rating} 
                        onRate={handleRatingChange}
                        giftId={gift.id}
                      />
                      {gift.rating && gift.rating <= 3 && (
                        <p className="text-xs text-orange-600 mt-2">
                          ⚠️ Este presente não será recomendado novamente
                        </p>
                      )}
                      {gift.rating && gift.rating > 3 && (
                        <p className="text-xs text-green-600 mt-2">
                          ✓ Ótima escolha! Vamos evitar repetir
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
