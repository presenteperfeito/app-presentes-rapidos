'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { getCategoryById } from '@/lib/categories';
import { Button } from '@/components/ui/button-custom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card-custom';
import { ArrowLeft, Sparkles, TrendingUp, Crown, Check, Star } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { QuizData, GiftRecommendation, RecommendationResult } from '@/lib/types';
import { generateRecommendations } from '@/lib/recommendations';
import { getGiftsForRecipient, saveRecommendation, updateGiftRating } from '@/lib/storage';

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = params.id as string;
  
  const [category, setCategory] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<GiftRecommendation[]>([]);
  const [selectedGift, setSelectedGift] = useState<GiftRecommendation | null>(null);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [recommendationId, setRecommendationId] = useState<string>('');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }
    setUser(currentUser);

    const cat = getCategoryById(categoryId);
    if (!cat) {
      router.push('/');
      return;
    }
    setCategory(cat);

    // Obter dados do quiz
    const dataParam = searchParams.get('data');
    if (!dataParam) {
      router.push(`/category/${categoryId}`);
      return;
    }

    const data = JSON.parse(decodeURIComponent(dataParam)) as QuizData;
    setQuizData(data);

    // Gerar recomendações
    generateGiftRecommendations(currentUser.id, data);
  }, [categoryId, searchParams, router]);

  const generateGiftRecommendations = async (userId: string, data: QuizData) => {
    setLoading(true);

    // Obter presentes já dados para essa pessoa
    const excludeGifts = getGiftsForRecipient(userId, data.recipientName);

    try {
      const recs = await generateRecommendations({
        quizData: data,
        userId,
        excludeGifts
      });

      setRecommendations(recs);

      // Salvar no histórico
      const recId = crypto.randomUUID();
      setRecommendationId(recId);
      
      const result: RecommendationResult = {
        id: recId,
        userId,
        categoryId: data.categoryId,
        recipientName: data.recipientName,
        quizData: data,
        recommendations: recs,
        createdAt: new Date()
      };

      saveRecommendation(result);
    } catch (error) {
      console.error('Erro ao gerar recomendações:', error);
    }

    setLoading(false);
  };

  const handleRatingChange = (giftId: string, rating: number) => {
    if (!recommendationId) return;
    
    updateGiftRating(recommendationId, giftId, rating);
    
    // Atualizar o estado local
    setRecommendations(prev => 
      prev.map(gift => 
        gift.id === giftId ? { ...gift, rating } : gift
      )
    );
    
    if (selectedGift && selectedGift.id === giftId) {
      setSelectedGift({ ...selectedGift, rating });
    }
  };

  const StarRating = ({ rating, onRate, giftId }: { rating?: number, onRate: (giftId: string, rating: number) => void, giftId: string }) => {
    const [hoverRating, setHoverRating] = useState(0);
    
    return (
      <div className="flex flex-col items-center gap-2">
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
        {rating && rating <= 3 && (
          <p className="text-xs text-orange-600 text-center">
            ⚠️ Não recomendaremos novamente
          </p>
        )}
        {rating && rating > 3 && (
          <p className="text-xs text-green-600 text-center">
            ✓ Ótima escolha! Vamos evitar repetir
          </p>
        )}
      </div>
    );
  };

  if (!category || loading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: category?.theme.background || '#f9fafb' }}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xl font-medium text-gray-700">
            Gerando suas recomendações perfeitas...
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Isso leva apenas alguns segundos
          </p>
        </div>
      </div>
    );
  }

  const priceRangeLabels = {
    barato: 'Econômico',
    medio: 'Recomendado',
    caro: 'Premium'
  };

  const priceRangeIcons = {
    barato: Sparkles,
    medio: TrendingUp,
    caro: Crown
  };

  const priceRangeColors = {
    barato: { bg: '#10B981', light: '#D1FAE5' },
    medio: { bg: '#F59E0B', light: '#FEF3C7' },
    caro: { bg: '#8B5CF6', light: '#EDE9FE' }
  };

  // Ordenar: médio, barato, caro
  const sortedRecommendations = [
    recommendations.find(r => r.priceRange === 'medio'),
    recommendations.find(r => r.priceRange === 'barato'),
    recommendations.find(r => r.priceRange === 'caro')
  ].filter(Boolean) as GiftRecommendation[];

  return (
    <div 
      className="min-h-screen transition-colors duration-500"
      style={{ backgroundColor: category.theme.background }}
    >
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
            <Button
              variant="outline"
              onClick={() => router.push('/history')}
            >
              Ver histórico
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Aqui estão as 3 melhores opções para {quizData?.recipientName}
          </h1>
          <p className="text-lg text-gray-600">
            Já filtramos tudo, você só recebe o que realmente combina
          </p>
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {sortedRecommendations.map((gift, index) => {
            const Icon = priceRangeIcons[gift.priceRange];
            const colors = priceRangeColors[gift.priceRange];
            const isRecommended = gift.priceRange === 'medio';

            return (
              <Card
                key={gift.id}
                className={`relative ${isRecommended ? 'ring-4 ring-orange-500 ring-offset-4' : ''}`}
              >
                {isRecommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                      ⭐ Recomendado
                    </div>
                  </div>
                )}

                <CardContent className="p-0">
                  {/* Image */}
                  <div className="relative h-64 rounded-t-2xl overflow-hidden">
                    <img
                      src={gift.imageUrl}
                      alt={gift.name}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-bold text-white shadow-lg"
                      style={{ backgroundColor: colors.bg }}
                    >
                      <Icon className="w-4 h-4 inline mr-1" />
                      {priceRangeLabels[gift.priceRange]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {gift.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {gift.description}
                    </p>

                    <div className="mb-4">
                      <div className="text-3xl font-bold text-gray-900 mb-1">
                        R$ {gift.price.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {gift.storeName}
                      </div>
                    </div>

                    <div 
                      className="p-4 rounded-xl mb-4"
                      style={{ backgroundColor: colors.light }}
                    >
                      <p className="text-sm font-medium text-gray-700">
                        {gift.justification}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-xl mb-4">
                      <p className="text-sm text-gray-600 italic">
                        "{gift.emotionalFeedback}"
                      </p>
                    </div>

                    {/* Sistema de avaliação por estrelas */}
                    <div className="mb-4 p-4 bg-white border-2 border-gray-200 rounded-xl">
                      <p className="text-sm font-medium text-gray-700 mb-3 text-center">
                        {gift.rating ? 'Sua avaliação:' : 'Avalie este presente:'}
                      </p>
                      <StarRating 
                        rating={gift.rating} 
                        onRate={handleRatingChange}
                        giftId={gift.id}
                      />
                    </div>

                    <Button
                      fullWidth
                      variant={isRecommended ? 'primary' : 'outline'}
                      onClick={() => setSelectedGift(gift)}
                    >
                      Ver detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => router.push('/')}
          >
            Buscar outro presente
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push('/history')}
          >
            Ver meu histórico
          </Button>
        </div>
      </div>

      {/* Modal de detalhes */}
      {selectedGift && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedGift(null)}
        >
          <Card
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader>
              <CardTitle className="text-2xl">{selectedGift.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <img
                src={selectedGift.imageUrl}
                alt={selectedGift.name}
                className="w-full h-64 object-cover rounded-xl mb-6"
              />

              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Descrição</h4>
                  <p className="text-gray-600">{selectedGift.description}</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Por que esse presente?</h4>
                  <p className="text-gray-600">{selectedGift.justification}</p>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Preço</h4>
                  <p className="text-3xl font-bold text-gray-900">
                    R$ {selectedGift.price.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">{selectedGift.storeName}</p>
                </div>

                {/* Sistema de avaliação no modal */}
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-3 text-center">
                    {selectedGift.rating ? 'Sua avaliação:' : 'Avalie este presente:'}
                  </h4>
                  <StarRating 
                    rating={selectedGift.rating} 
                    onRate={handleRatingChange}
                    giftId={selectedGift.id}
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    fullWidth
                    variant="outline"
                    onClick={() => setSelectedGift(null)}
                  >
                    Fechar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
