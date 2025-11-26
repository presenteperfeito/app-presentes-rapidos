import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { prompt, budget } = await request.json();

    // Validar entrada
    if (!prompt || !budget) {
      return NextResponse.json(
        { error: 'Prompt e budget são obrigatórios' },
        { status: 400 }
      );
    }

    // Gerar recomendações mock diretamente (sem cobrar nada do usuário)
    const recommendations = generateFallbackRecommendations(budget);
    
    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Erro ao gerar recomendações:', error);
    
    // Retornar recomendações mock em caso de erro
    const fallbackRecommendations = generateFallbackRecommendations(100);
    
    return NextResponse.json(
      { 
        recommendations: fallbackRecommendations,
        fallback: true 
      },
      { status: 200 }
    );
  }
}

function generateFallbackRecommendations(budget: number = 100) {
  const priceRanges = {
    barato: Math.round(budget * 0.35),
    medio: Math.round(budget * 0.55),
    caro: Math.round(budget * 0.90)
  };

  return [
    {
      id: crypto.randomUUID(),
      name: 'Kit Presente Especial',
      description: 'Presente cuidadosamente selecionado para agradar',
      price: priceRanges.barato,
      priceRange: 'barato',
      imageUrl: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
      storeLink: 'https://www.americanas.com.br',
      storeName: 'Americanas',
      justification: 'Uma escolha versátil e bem pensada que demonstra cuidado',
      emotionalFeedback: 'Presente que demonstra cuidado e atenção.'
    },
    {
      id: crypto.randomUUID(),
      name: 'Presente Premium',
      description: 'Opção sofisticada e marcante',
      price: priceRanges.medio,
      priceRange: 'medio',
      imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=400&fit=crop',
      storeLink: 'https://www.magazineluiza.com.br',
      storeName: 'Magazine Luiza',
      justification: 'Equilibra perfeitamente qualidade e valor',
      emotionalFeedback: 'Escolha sólida que certamente vai agradar.'
    },
    {
      id: crypto.randomUUID(),
      name: 'Presente Exclusivo',
      description: 'Para impressionar e surpreender',
      price: priceRanges.caro,
      priceRange: 'caro',
      imageUrl: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
      storeLink: 'https://www.amazon.com.br',
      storeName: 'Amazon',
      justification: 'Presente que causa impacto e mostra apreço genuíno',
      emotionalFeedback: 'Opção premium que transmite valor e importância.'
    }
  ];
}
