'use client';

import { Sparkles, Zap, Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AppPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        {/* Botão Voltar */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Voltar</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Bem-vindo ao App! 🎉
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Você está agora na página principal do aplicativo
          </p>
        </div>

        {/* Grid de Funcionalidades */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Funcionalidade 1 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Dashboard
            </h3>
            <p className="text-gray-600 text-center">
              Visualize todas as suas métricas e dados em tempo real
            </p>
          </div>

          {/* Funcionalidade 2 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Ferramentas
            </h3>
            <p className="text-gray-600 text-center">
              Acesse ferramentas poderosas para aumentar sua produtividade
            </p>
          </div>

          {/* Funcionalidade 3 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Configurações
            </h3>
            <p className="text-gray-600 text-center">
              Personalize sua experiência de acordo com suas preferências
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Explore todas as funcionalidades
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Descubra tudo o que você pode fazer com nossa plataforma
          </p>
          <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Começar Tutorial
          </button>
        </div>
      </div>
    </div>
  );
}
