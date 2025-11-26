'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { getCategoryById, getQuizQuestions } from '@/lib/categories';
import { Button } from '@/components/ui/button-custom';
import { Input } from '@/components/ui/input-custom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card-custom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { QuizData, Gender } from '@/lib/types';

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = params.id as string;
  const isFastMode = searchParams.get('mode') === 'fast';
  
  const [category, setCategory] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [quizData, setQuizData] = useState<Partial<QuizData>>({
    categoryId,
    answers: {}
  });
  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login?redirect=/quiz/' + categoryId);
      return;
    }
    setUser(currentUser);

    const cat = getCategoryById(categoryId);
    if (!cat) {
      router.push('/');
      return;
    }
    setCategory(cat);

    const allQuestions = getQuizQuestions(categoryId);
    setQuestions(isFastMode ? allQuestions.slice(0, 4) : allQuestions);
  }, [categoryId, isFastMode, router]);

  const totalSteps = 3 + questions.length; // 3 básicas + perguntas
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finalizar quiz e gerar recomendações
      router.push(`/results/${categoryId}?data=${encodeURIComponent(JSON.stringify(quizData))}`);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleNameChange = (value: string) => {
    // Remove números do input - permite apenas letras, espaços e caracteres especiais comuns em nomes
    const nameWithoutNumbers = value.replace(/[0-9]/g, '');
    setQuizData({ ...quizData, recipientName: nameWithoutNumbers });
  };

  const canProceed = () => {
    if (currentStep === 0) return quizData.recipientName && quizData.recipientName.length > 0;
    if (currentStep === 1) return quizData.gender;
    if (currentStep === 2) return quizData.budget && quizData.budget > 0;
    
    const questionIndex = currentStep - 3;
    const question = questions[questionIndex];
    return question && quizData.answers?.[question.id];
  };

  if (!category) {
    return null;
  }

  const renderStep = () => {
    // Passo 0: Nome do destinatário
    if (currentStep === 0) {
      return (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              Quem vai receber o presente?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              label="Nome da pessoa"
              placeholder="Digite o nome"
              value={quizData.recipientName || ''}
              onChange={(e) => handleNameChange(e.target.value)}
              autoFocus
            />
            <p className="text-sm text-gray-600 mt-2">
              Usamos o nome para personalizar as sugestões e evitar repetir presentes
            </p>
          </CardContent>
        </Card>
      );
    }

    // Passo 1: Gênero
    if (currentStep === 1) {
      return (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              Qual é o gênero de {quizData.recipientName}?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setQuizData({ ...quizData, gender: 'masculino' as Gender })}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                  quizData.gender === 'masculino'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-4xl mb-2">👨</div>
                <div className="font-medium">Masculino</div>
              </button>
              <button
                onClick={() => setQuizData({ ...quizData, gender: 'feminino' as Gender })}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                  quizData.gender === 'feminino'
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-4xl mb-2">👩</div>
                <div className="font-medium">Feminino</div>
              </button>
            </div>
          </CardContent>
        </Card>
      );
    }

    // Passo 2: Orçamento
    if (currentStep === 2) {
      return (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl text-center">
              Qual é o seu orçamento?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              label="Valor disponível (R$)"
              type="number"
              placeholder="0,00"
              value={quizData.budget || ''}
              onChange={(e) => setQuizData({ ...quizData, budget: parseFloat(e.target.value) || 0 })}
              autoFocus
            />
            <p className="text-sm text-gray-600 mt-2">
              Vamos sugerir 3 opções: uma econômica, uma intermediária e uma premium
            </p>
          </CardContent>
        </Card>
      );
    }

    // Passos 3+: Perguntas do quiz
    const questionIndex = currentStep - 3;
    const question = questions[questionIndex];

    if (!question) return null;

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="text-center mb-2">
            <span className="text-sm text-gray-500">
              Pergunta {questionIndex + 1} de {questions.length}
            </span>
          </div>
          <CardTitle className="text-2xl text-center">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3">
            {question.options.map((option: string, index: number) => (
              <button
                key={index}
                onClick={() => {
                  setQuizData({
                    ...quizData,
                    answers: {
                      ...quizData.answers,
                      [question.id]: option
                    }
                  });
                }}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                  quizData.answers?.[question.id] === option
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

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
              onClick={() => router.push(`/category/${categoryId}`)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5" />
              Voltar
            </button>
            <div className="text-sm font-medium text-gray-600">
              {currentStep + 1} de {totalSteps}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-gray-200 h-2">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${progress}%`,
            backgroundColor: category.theme.primary
          }}
        />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            style={{
              background: canProceed() 
                ? `linear-gradient(to right, ${category.theme.primary}, ${category.theme.secondary})`
                : undefined
            }}
          >
            {currentStep === totalSteps - 1 ? 'Gerar presentes perfeitos' : 'Próximo'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
