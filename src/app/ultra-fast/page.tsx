'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button-custom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card-custom';
import { ArrowLeft, Gift, Sparkles, AlertCircle, Star } from 'lucide-react';

interface UltraFastAnswers {
  category: string;
  budget: string;
  occasion: string;
  style: string;
}

interface Recommendation {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  rating: number;
  link: string;
}

export default function UltraFastMode() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<UltraFastAnswers>({
    category: '',
    budget: '',
    occasion: '',
    style: ''
  });
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const questions = [
    {
      id: 'category',
      question: 'Qual tipo de presente você está procurando?',
      options: [
        { value: 'tecnologia', label: 'Tecnologia', emoji: '💻' },
        { value: 'moda', label: 'Moda & Acessórios', emoji: '👗' },
        { value: 'livros', label: 'Livros & Cultura', emoji: '📚' },
        { value: 'casa', label: 'Casa & Decoração', emoji: '🏠' },
        { value: 'esportes', label: 'Esportes & Fitness', emoji: '⚽' },
        { value: 'beleza', label: 'Beleza & Cuidados', emoji: '💄' }
      ]
    },
    {
      id: 'budget',
      question: 'Qual é o seu orçamento para este presente?',
      options: [
        { value: 'ate-50', label: 'Até R$ 50', emoji: '💵' },
        { value: '50-100', label: 'R$ 50 - R$ 100', emoji: '💰' },
        { value: '100-200', label: 'R$ 100 - R$ 200', emoji: '💳' },
        { value: '200-500', label: 'R$ 200 - R$ 500', emoji: '💎' },
        { value: 'acima-500', label: 'Acima de R$ 500', emoji: '👑' }
      ]
    },
    {
      id: 'occasion',
      question: 'Para qual ocasião é o presente?',
      options: [
        { value: 'aniversario', label: 'Aniversário', emoji: '🎂' },
        { value: 'natal', label: 'Natal', emoji: '🎄' },
        { value: 'dia-dos-namorados', label: 'Dia dos Namorados', emoji: '❤️' },
        { value: 'casamento', label: 'Casamento', emoji: '💍' },
        { value: 'formatura', label: 'Formatura', emoji: '🎓' },
        { value: 'sem-ocasiao', label: 'Sem ocasião específica', emoji: '🎁' }
      ]
    },
    {
      id: 'style',
      question: 'Qual estilo você prefere?',
      options: [
        { value: 'moderno', label: 'Moderno & Tecnológico', emoji: '🚀' },
        { value: 'classico', label: 'Clássico & Elegante', emoji: '✨' },
        { value: 'minimalista', label: 'Minimalista & Clean', emoji: '⚪' },
        { value: 'divertido', label: 'Divertido & Criativo', emoji: '🎨' },
        { value: 'luxuoso', label: 'Luxuoso & Premium', emoji: '💎' }
      ]
    }
  ];

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
      }, 300);
    }
  };

  const generateRecommendations = () => {
    setIsGenerating(true);
    
    // Simular geração de recomendações baseadas nas respostas
    setTimeout(() => {
      const mockRecommendations: Recommendation[] = [
        {
          id: '1',
          name: 'Kit Presente Surpresa Premium',
          description: 'Uma coleção especial de itens cuidadosamente selecionados para surpreender em qualquer ocasião. Perfeito para quem busca algo único e memorável.',
          price: 'R$ 149,90',
          image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop',
          rating: 4.8,
          link: '#'
        },
        {
          id: '2',
          name: 'Cesta Gourmet Especial',
          description: 'Seleção premium de produtos gourmet incluindo vinhos, queijos, chocolates e delícias artesanais. Ideal para celebrações especiais.',
          price: 'R$ 189,90',
          image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=300&fit=crop',
          rating: 4.9,
          link: '#'
        }
      ];
      
      setRecommendations(mockRecommendations);
      setShowResults(true);
      setIsGenerating(false);
    }, 2000);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => router.push('/')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar ao início
              </button>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <span className="text-sm font-medium text-gray-700">
                  Suas Recomendações
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Results */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Encontramos os presentes perfeitos para você! 🎁
            </h1>
            <p className="text-xl text-gray-600">
              Baseado nas suas preferências, selecionamos estas opções especiais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 shadow-lg">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-bold text-gray-900">{rec.rating}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{rec.name}</h3>
                  <p className="text-gray-600 mb-4">{rec.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                      {rec.price}
                    </span>
                    <Button
                      onClick={() => window.open(rec.link, '_blank')}
                      className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
                    >
                      Ver Detalhes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={() => {
                setShowResults(false);
                setCurrentQuestion(0);
                setAnswers({
                  category: '',
                  budget: '',
                  occasion: '',
                  style: ''
                });
              }}
              variant="outline"
              className="mr-4"
            >
              Fazer Novo Quiz
            </Button>
            <Button
              onClick={() => router.push('/')}
              className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
            >
              Explorar Mais Categorias
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-700">
                Modo Ultra Rápido
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Pergunta {currentQuestion + 1} de {questions.length}
            </span>
            <span className="text-sm font-medium text-orange-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-pink-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="border-2 border-gray-100 shadow-2xl">
          <CardHeader className="text-center pb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl mb-2">
              {currentQ.question}
            </CardTitle>
            <CardDescription className="text-base">
              Escolha a opção que melhor se encaixa
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQ.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(currentQ.id, option.value)}
                  className={`p-6 rounded-xl border-2 transition-all duration-300 text-left hover:shadow-lg hover:-translate-y-1 ${
                    answers[currentQ.id as keyof UltraFastAnswers] === option.value
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{option.emoji}</span>
                    <span className="font-medium text-gray-900">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
              >
                Anterior
              </Button>

              {currentQuestion === questions.length - 1 && answers.style ? (
                <Button
                  onClick={generateRecommendations}
                  disabled={isGenerating}
                  className="inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-white hover:shadow-2xl hover:scale-105 px-6 py-3 text-base bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Gerando recomendações...
                    </>
                  ) : (
                    <>
                      Ver Recomendações
                      <Gift className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
                  disabled={!answers[currentQ.id as keyof UltraFastAnswers]}
                >
                  Próxima
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
