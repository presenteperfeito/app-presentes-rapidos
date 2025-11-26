'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getCategoryById } from '@/lib/categories';
import { Button } from '@/components/ui/button-custom';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card-custom';
import { ArrowLeft, Gift } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';

export default function CategoryPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params.id as string;
  
  const [category, setCategory] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login?redirect=/category/' + categoryId);
      return;
    }
    setUser(currentUser);

    const cat = getCategoryById(categoryId);
    if (!cat) {
      router.push('/');
      return;
    }
    setCategory(cat);
  }, [categoryId, router]);

  if (!category) {
    return null;
  }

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
              Voltar
            </button>
            <div className="flex items-center gap-3">
              <Gift className="w-6 h-6 text-orange-500" />
              <span className="font-bold text-gray-900">Presente Perfeito</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div 
            className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl"
            style={{ backgroundColor: category.theme.accent }}
          >
            <Gift 
              className="w-12 h-12"
              style={{ color: category.theme.primary }}
            />
          </div>
          <h1 
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: category.theme.text }}
          >
            {category.name}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {category.description}
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl mb-2">Vamos começar!</CardTitle>
            <CardDescription className="text-base">
              Responda algumas perguntas rápidas e receba 3 sugestões personalizadas
            </CardDescription>
          </CardHeader>
          <div className="p-6">
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: category.theme.primary }}
                >
                  1
                </div>
                <p className="text-gray-700">Informações básicas sobre quem vai receber</p>
              </div>
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: category.theme.primary }}
                >
                  2
                </div>
                <p className="text-gray-700">8 perguntas rápidas sobre o perfil</p>
              </div>
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: category.theme.primary }}
                >
                  3
                </div>
                <p className="text-gray-700">Receba 3 sugestões perfeitas em segundos</p>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={() => router.push(`/quiz/${categoryId}`)}
              style={{
                background: `linear-gradient(to right, ${category.theme.primary}, ${category.theme.secondary})`
              }}
            >
              Iniciar Quiz
            </Button>

            <div className="mt-4 text-center">
              <button
                onClick={() => router.push(`/quiz/${categoryId}?mode=fast`)}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Modo ultra-rápido (apenas 4 perguntas)
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
