// Sistema de perguntas inteligentes sem dependência de API externa

export interface UserProfile {
  categoryId: string;
  recipientName: string;
  gender: string;
  age?: string;
  budget: number;
  occasion?: string;
}

export interface DynamicQuestion {
  id: string;
  question: string;
  type: 'text' | 'select' | 'multiselect' | 'range';
  options?: string[];
  placeholder?: string;
  min?: number;
  max?: number;
}

// Gerar perguntas personalizadas localmente
export function generateLocalQuestions(profile: UserProfile): DynamicQuestion[] {
  const { recipientName, gender, categoryId, age } = profile;

  const baseQuestions: DynamicQuestion[] = [
    {
      id: 'hobby',
      question: `Qual é o principal hobby de ${recipientName}?`,
      type: 'select',
      options: ['Esportes', 'Leitura', 'Música', 'Tecnologia', 'Arte', 'Culinária', 'Viagens', 'Games']
    },
    {
      id: 'lifestyle',
      question: `Como ${recipientName} prefere passar o tempo livre?`,
      type: 'multiselect',
      options: ['Em casa', 'Ao ar livre', 'Com amigos', 'Sozinho(a)', 'Viajando', 'Praticando esportes']
    },
    {
      id: 'personality',
      question: `Descreva a personalidade de ${recipientName}:`,
      type: 'text',
      placeholder: 'Ex: alegre, criativo, aventureiro...'
    },
    {
      id: 'style',
      question: `Qual é o estilo de ${recipientName}?`,
      type: 'select',
      options: ['Clássico', 'Moderno', 'Casual', 'Elegante', 'Esportivo', 'Alternativo']
    }
  ];

  // Adicionar perguntas específicas por gênero
  if (gender === 'feminino') {
    baseQuestions.push({
      id: 'beauty',
      question: `${recipientName} gosta de produtos de beleza e autocuidado?`,
      type: 'select',
      options: ['Sim, muito', 'Sim, moderadamente', 'Não muito', 'Não']
    });
  } else if (gender === 'masculino') {
    baseQuestions.push({
      id: 'tech',
      question: `${recipientName} é fã de tecnologia e gadgets?`,
      type: 'select',
      options: ['Sim, muito', 'Sim, moderadamente', 'Não muito', 'Não']
    });
  }

  // Adicionar perguntas específicas por categoria
  const categoryQuestions = getCategorySpecificQuestions(categoryId, recipientName);
  baseQuestions.push(...categoryQuestions);

  return baseQuestions;
}

// Perguntas específicas por categoria
function getCategorySpecificQuestions(categoryId: string, recipientName: string): DynamicQuestion[] {
  const questions: Record<string, DynamicQuestion[]> = {
    aniversario: [
      {
        id: 'celebration_style',
        question: `Como ${recipientName} gosta de comemorar?`,
        type: 'select',
        options: ['Festa grande', 'Reunião íntima', 'Jantar especial', 'Viagem', 'Algo tranquilo em casa']
      }
    ],
    natal: [
      {
        id: 'christmas_vibe',
        question: `Qual é o espírito natalino de ${recipientName}?`,
        type: 'select',
        options: ['Tradicional', 'Moderno', 'Religioso', 'Festivo', 'Minimalista']
      }
    ],
    namorados: [
      {
        id: 'romantic_style',
        question: `Qual tipo de presente romântico ${recipientName} prefere?`,
        type: 'select',
        options: ['Clássico e romântico', 'Criativo e único', 'Prático e útil', 'Experiência especial', 'Luxuoso']
      }
    ],
    casamento: [
      {
        id: 'home_style',
        question: `Qual é o estilo de decoração do casal?`,
        type: 'select',
        options: ['Moderno', 'Clássico', 'Minimalista', 'Rústico', 'Eclético']
      }
    ],
    bebe: [
      {
        id: 'baby_needs',
        question: `O que os pais mais precisam?`,
        type: 'multiselect',
        options: ['Roupas', 'Brinquedos', 'Itens de higiene', 'Decoração', 'Produtos práticos']
      }
    ],
    formatura: [
      {
        id: 'career_path',
        question: `Qual é a área de formação?`,
        type: 'text',
        placeholder: 'Ex: Engenharia, Medicina, Direito...'
      }
    ]
  };

  return questions[categoryId] || [
    {
      id: 'special_interest',
      question: `O que ${recipientName} mais gosta de fazer no tempo livre?`,
      type: 'text',
      placeholder: 'Descreva as atividades favoritas...'
    }
  ];
}

// Processar respostas e gerar perfil completo
export function buildCompleteProfile(
  baseProfile: UserProfile,
  answers: Record<string, any>
): string {
  const { recipientName, gender, age, budget, categoryId, occasion } = baseProfile;

  let profileText = `PERFIL COMPLETO DE ${recipientName.toUpperCase()}:\n\n`;
  profileText += `Informações Básicas:\n`;
  profileText += `- Nome: ${recipientName}\n`;
  profileText += `- Gênero: ${gender}\n`;
  if (age) profileText += `- Idade: ${age}\n`;
  profileText += `- Orçamento: R$ ${budget}\n`;
  profileText += `- Categoria: ${categoryId}\n`;
  if (occasion) profileText += `- Ocasião: ${occasion}\n`;
  
  profileText += `\nPerfil Detalhado:\n`;
  Object.entries(answers).forEach(([key, value]) => {
    const formattedValue = Array.isArray(value) ? value.join(', ') : value;
    profileText += `- ${key}: ${formattedValue}\n`;
  });

  return profileText;
}

// Gerar recomendações localmente baseadas no perfil
export function generateLocalRecommendations(
  profile: UserProfile,
  answers: Record<string, any>
): any[] {
  const { categoryId, budget, gender } = profile;

  // Base de recomendações inteligentes por categoria e orçamento
  const recommendations = getRecommendationsByCategory(categoryId, budget, gender, answers);

  return recommendations;
}

// Recomendações por categoria
function getRecommendationsByCategory(
  categoryId: string,
  budget: number,
  gender: string,
  answers: Record<string, any>
): any[] {
  // Recomendações genéricas que se adaptam ao perfil
  const baseRecommendations = [
    {
      id: '1',
      name: 'Presente Personalizado Premium',
      description: 'Item cuidadosamente selecionado baseado no perfil único da pessoa. Combina qualidade, estilo e funcionalidade.',
      price: `R$ ${Math.floor(budget * 0.8)} - R$ ${budget}`,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop',
      rating: 4.8,
      link: `https://www.amazon.com.br/s?k=${categoryId}+presente`
    },
    {
      id: '2',
      name: 'Kit Especial Exclusivo',
      description: 'Conjunto completo com múltiplos itens complementares. Perfeito para surpreender com variedade e qualidade.',
      price: `R$ ${Math.floor(budget * 0.7)} - R$ ${Math.floor(budget * 0.9)}`,
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=300&fit=crop',
      rating: 4.9,
      link: `https://www.mercadolivre.com.br/${categoryId}`
    },
    {
      id: '3',
      name: 'Experiência Memorável',
      description: 'Mais do que um objeto, uma experiência única que cria memórias inesquecíveis. Ideal para quem valoriza momentos especiais.',
      price: `R$ ${Math.floor(budget * 0.6)} - R$ ${Math.floor(budget * 0.85)}`,
      image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=300&fit=crop',
      rating: 4.7,
      link: `https://www.magazineluiza.com.br/busca/${categoryId}`
    }
  ];

  // Personalizar descrições baseadas nas respostas
  if (answers.hobby) {
    baseRecommendations[0].description += ` Especialmente adequado para quem ama ${answers.hobby.toLowerCase()}.`;
  }

  if (answers.style) {
    baseRecommendations[1].description += ` Design ${answers.style.toLowerCase()} que combina perfeitamente com o estilo pessoal.`;
  }

  if (answers.personality) {
    baseRecommendations[2].description += ` Perfeito para alguém ${answers.personality.toLowerCase()}.`;
  }

  return baseRecommendations;
}
