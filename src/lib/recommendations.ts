// Motor de recomendação de presentes

import { QuizData, GiftRecommendation, PriceRange } from './types';
import { getCategoryById } from './categories';
import { getGiftsForRecipient } from './storage';

interface AIRecommendationRequest {
  quizData: QuizData;
  userId: string;
  excludeGifts: string[];
}

// Gerar recomendações (agora totalmente gratuito e sem dependências externas)
export async function generateRecommendations(
  request: AIRecommendationRequest
): Promise<GiftRecommendation[]> {
  const { quizData, userId, excludeGifts } = request;
  const category = getCategoryById(quizData.categoryId);

  // Construir prompt para referência (não usado em chamadas externas)
  const prompt = buildPrompt(quizData, category?.name || '', excludeGifts);

  try {
    const response = await fetch('/api/recommendations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, budget: quizData.budget }),
      signal: AbortSignal.timeout(30000), // 30 segundos timeout
    });

    if (!response.ok) {
      console.error('Erro HTTP:', response.status);
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.recommendations || !Array.isArray(data.recommendations)) {
      console.error('Resposta inválida:', data);
      throw new Error('Resposta inválida da API');
    }

    // Garantir que cada recomendação tem ID
    const recommendations = data.recommendations.map((rec: any) => ({
      id: rec.id || crypto.randomUUID(),
      name: rec.name || 'Presente Especial',
      description: rec.description || 'Presente selecionado',
      price: rec.price || 100,
      priceRange: rec.priceRange || 'medio',
      imageUrl: rec.imageUrl || 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
      storeLink: rec.storeLink || 'https://www.americanas.com.br',
      storeName: rec.storeName || 'Loja Online',
      justification: rec.justification || 'Presente selecionado especialmente',
      emotionalFeedback: rec.emotionalFeedback || 'Ótima escolha!'
    }));

    return recommendations;
  } catch (error) {
    console.error('Erro ao gerar recomendações:', error);
    // Fallback para recomendações mock
    return generateMockRecommendations(quizData);
  }
}

// Construir prompt para referência
function buildPrompt(quizData: QuizData, categoryName: string, excludeGifts: string[]): string {
  const { recipientName, gender, budget, answers } = quizData;

  let prompt = `Você é um especialista em presentes no mercado brasileiro. Gere 3 sugestões de presentes para:

DESTINATÁRIO: ${recipientName}
GÊNERO: ${gender}
CATEGORIA: ${categoryName}
ORÇAMENTO TOTAL: R$ ${budget}

RESPOSTAS DO QUIZ:
${Object.entries(answers).map(([key, value]) => `- ${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join('\n')}

IMPORTANTE:
- Gere exatamente 3 presentes: um BARATO (30-40% do orçamento), um MÉDIO (50-60% do orçamento) e um CARO (80-100% do orçamento)
- Use lojas brasileiras reais (Americanas, Magazine Luiza, Amazon Brasil, Mercado Livre, etc)
- Preços em reais (R$)
- Justificativa personalizada baseada no perfil
- Feedback emocional curto e impactante
- URLs de imagens reais de produtos (use Unsplash ou similar)
${excludeGifts.length > 0 ? `- NUNCA sugira estes presentes já dados: ${excludeGifts.join(', ')}` : ''}

Retorne no formato JSON:
{
  "recommendations": [
    {
      "name": "Nome do presente",
      "description": "Descrição breve",
      "price": 150.00,
      "priceRange": "barato",
      "imageUrl": "https://images.unsplash.com/...",
      "storeLink": "https://...",
      "storeName": "Nome da loja",
      "justification": "Por que esse presente é perfeito para o perfil",
      "emotionalFeedback": "Frase curta e impactante"
    }
  ]
}`;

  return prompt;
}

// Gerar recomendações mock (fallback) - TOTALMENTE GRATUITO
function generateMockRecommendations(quizData: QuizData): GiftRecommendation[] {
  const { budget, gender, recipientName } = quizData;

  const priceRanges = {
    barato: Math.round(budget * 0.35),
    medio: Math.round(budget * 0.55),
    caro: Math.round(budget * 0.90)
  };

  const mockGifts: Record<string, any[]> = {
    masculino: [
      {
        name: 'Kit Cerveja Artesanal Premium',
        description: 'Seleção especial de cervejas artesanais brasileiras',
        imageUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop',
        storeName: 'Empório da Cerveja',
        storeLink: 'https://www.emporiosdacerveja.com.br',
        justification: `Perfeito para ${recipientName} que aprecia boas bebidas e momentos especiais`,
        emotionalFeedback: 'Esse presente transmite sofisticação e bom gosto.'
      },
      {
        name: 'Smartwatch Fitness',
        description: 'Relógio inteligente com monitor de atividades',
        imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
        storeName: 'Magazine Luiza',
        storeLink: 'https://www.magazineluiza.com.br',
        justification: `Ideal para ${recipientName} que valoriza tecnologia e saúde`,
        emotionalFeedback: 'Escolha moderna que mostra cuidado com o bem-estar.'
      },
      {
        name: 'Kit Churrasco Profissional',
        description: 'Conjunto completo de utensílios para churrasco',
        imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=400&fit=crop',
        storeName: 'Tramontina',
        storeLink: 'https://www.tramontina.com.br',
        justification: `Para ${recipientName} que adora reunir amigos e família`,
        emotionalFeedback: 'Presente que cria momentos inesquecíveis.'
      }
    ],
    feminino: [
      {
        name: 'Kit Skincare Premium',
        description: 'Conjunto de produtos para cuidados com a pele',
        imageUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop',
        storeName: 'Sephora',
        storeLink: 'https://www.sephora.com.br',
        justification: `Perfeito para ${recipientName} que valoriza autocuidado e bem-estar`,
        emotionalFeedback: 'Esse presente transmite carinho e atenção.'
      },
      {
        name: 'Bolsa de Couro Legítimo',
        description: 'Bolsa elegante e versátil para o dia a dia',
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
        storeName: 'Arezzo',
        storeLink: 'https://www.arezzo.com.br',
        justification: `Ideal para ${recipientName} que aprecia moda e qualidade`,
        emotionalFeedback: 'Escolha sofisticada que valoriza o estilo pessoal.'
      },
      {
        name: 'Difusor de Aromas Premium',
        description: 'Difusor elétrico com óleos essenciais',
        imageUrl: 'https://images.unsplash.com/photo-1602874801006-e04b2d0fb0a8?w=400&h=400&fit=crop',
        storeName: 'Tok&Stok',
        storeLink: 'https://www.tokstok.com.br',
        justification: `Para ${recipientName} criar um ambiente acolhedor e relaxante`,
        emotionalFeedback: 'Presente que transforma a casa em um refúgio.'
      }
    ]
  };

  const giftOptions = mockGifts[gender] || mockGifts.masculino;
  
  return [
    {
      id: crypto.randomUUID(),
      ...giftOptions[0],
      price: priceRanges.barato,
      priceRange: 'barato' as PriceRange
    },
    {
      id: crypto.randomUUID(),
      ...giftOptions[1],
      price: priceRanges.medio,
      priceRange: 'medio' as PriceRange
    },
    {
      id: crypto.randomUUID(),
      ...giftOptions[2],
      price: priceRanges.caro,
      priceRange: 'caro' as PriceRange
    }
  ];
}

// Gerar avatar simbólico baseado nas respostas
export function generateAvatar(quizData: QuizData): string {
  const { gender, answers } = quizData;
  
  // Lógica simples para gerar avatar baseado em respostas
  const style = Object.values(answers).join('').toLowerCase();
  
  const colors = {
    masculino: ['#3B82F6', '#8B5CF6', '#10B981'],
    feminino: ['#EC4899', '#F59E0B', '#8B5CF6']
  };
  
  const colorSet = colors[gender] || colors.masculino;
  const colorIndex = style.length % colorSet.length;
  
  return colorSet[colorIndex];
}
