'use client';

import { useState, useEffect } from 'react';
import { categories } from '@/lib/categories';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card-custom';
import { Button } from '@/components/ui/button-custom';
import { useRouter } from 'next/navigation';
import { 
  Cake, PartyPopper, Heart, Gift, Award, Sparkles, 
  Baby, Briefcase, Crown, Users, GraduationCap, Star 
} from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';

const iconMap: Record<string, any> = {
  Cake, PartyPopper, Heart, Gift, Award, Sparkles,
  Baby, Briefcase, Crown, Users, GraduationCap, Star
};

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    if (!user) {
      router.push('/auth/login?redirect=/category/' + categoryId);
      return;
    }
    router.push('/category/' + categoryId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/14e53970-5284-4212-8e39-d77a8d3dd2aa.png" alt="Logo" className="h-8 w-auto" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                Presente Perfeito
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => router.push('/history')}
                  >
                    Histórico
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      localStorage.removeItem('gift_app_user');
                      setUser(null);
                      router.push('/');
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => router.push('/auth/login')}
                  >
                    Entrar
                  </Button>
                  <Button
                    onClick={() => router.push('/auth/register')}
                  >
                    Criar conta
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
          Encontre o presente perfeito
          <br />
          <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
            em poucos minutos
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Responda um quiz rápido e receba 3 sugestões personalizadas para qualquer ocasião
        </p>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Gift;
            
            return (
              <Card
                key={category.id}
                hover
                onClick={() => handleCategoryClick(category.id)}
                className="group"
              >
                <CardHeader>
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: category.theme.accent }}
                  >
                    <Icon
                      className="w-8 h-8"
                      style={{ color: category.theme.primary }}
                    />
                  </div>
                  <CardTitle>{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Personalizado</h3>
              <p className="text-gray-600">
                Recomendações baseadas no perfil único de cada pessoa
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Rápido</h3>
              <p className="text-gray-600">
                De 30 segundos a 3 minutos para ter suas sugestões
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Inteligente</h3>
              <p className="text-gray-600">
                Nunca repete presentes para a mesma pessoa
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Presente Perfeito. Encontre o presente ideal para qualquer ocasião.
          </p>
        </div>
      </footer>
    </div>
  );
}