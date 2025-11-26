import { Category, QuizQuestion } from './types';

export const categories: Category[] = [
  {
    id: 'aniversario-adulto',
    name: 'Aniversário Adulto',
    description: 'Presentes especiais para celebrar mais um ano de vida',
    icon: 'Cake',
    theme: {
      primary: '#8B5CF6',
      secondary: '#A78BFA',
      accent: '#DDD6FE',
      background: '#F5F3FF',
      text: '#5B21B6'
    }
  },
  {
    id: 'aniversario-infantil',
    name: 'Aniversário Infantil',
    description: 'Presentes divertidos para os pequenos',
    icon: 'PartyPopper',
    theme: {
      primary: '#F59E0B',
      secondary: '#FBBF24',
      accent: '#FEF3C7',
      background: '#FFFBEB',
      text: '#92400E'
    }
  },
  {
    id: 'namoro',
    name: 'Namoro',
    description: 'Presentes românticos para seu amor',
    icon: 'Heart',
    theme: {
      primary: '#EC4899',
      secondary: '#F472B6',
      accent: '#FCE7F3',
      background: '#FDF2F8',
      text: '#9F1239'
    }
  },
  {
    id: 'natal',
    name: 'Natal',
    description: 'Presentes mágicos para o Natal',
    icon: 'Gift',
    theme: {
      primary: '#DC2626',
      secondary: '#059669',
      accent: '#FCD34D',
      background: '#FEF2F2',
      text: '#7F1D1D'
    }
  },
  {
    id: 'dia-das-maes',
    name: 'Dia das Mães',
    description: 'Presentes especiais para a pessoa mais importante',
    icon: 'Heart',
    theme: {
      primary: '#DB2777',
      secondary: '#F472B6',
      accent: '#FBCFE8',
      background: '#FDF2F8',
      text: '#831843'
    }
  },
  {
    id: 'dia-dos-pais',
    name: 'Dia dos Pais',
    description: 'Presentes marcantes para o seu herói',
    icon: 'Award',
    theme: {
      primary: '#1E40AF',
      secondary: '#3B82F6',
      accent: '#DBEAFE',
      background: '#EFF6FF',
      text: '#1E3A8A'
    }
  },
  {
    id: 'casamento',
    name: 'Casamento',
    description: 'Presentes elegantes para o grande dia',
    icon: 'Sparkles',
    theme: {
      primary: '#D4AF37',
      secondary: '#F5F5F5',
      accent: '#FEF3C7',
      background: '#FFFBEB',
      text: '#78350F'
    }
  },
  {
    id: 'bebe-recem-nascido',
    name: 'Bebê Recém-nascido',
    description: 'Presentes delicados para os primeiros dias',
    icon: 'Baby',
    theme: {
      primary: '#93C5FD',
      secondary: '#FBCFE8',
      accent: '#E0E7FF',
      background: '#F0F9FF',
      text: '#1E3A8A'
    }
  },
  {
    id: 'amigo-secreto',
    name: 'Amigo Secreto',
    description: 'Presentes criativos para surpreender',
    icon: 'Gift',
    theme: {
      primary: '#10B981',
      secondary: '#34D399',
      accent: '#D1FAE5',
      background: '#ECFDF5',
      text: '#065F46'
    }
  },
  {
    id: 'corporativo',
    name: 'Presente Corporativo',
    description: 'Presentes profissionais e elegantes',
    icon: 'Briefcase',
    theme: {
      primary: '#374151',
      secondary: '#6B7280',
      accent: '#E5E7EB',
      background: '#F9FAFB',
      text: '#111827'
    }
  },
  {
    id: 'chefe',
    name: 'Presente para Chefe',
    description: 'Presentes sofisticados e respeitosos',
    icon: 'Crown',
    theme: {
      primary: '#1F2937',
      secondary: '#4B5563',
      accent: '#D1D5DB',
      background: '#F3F4F6',
      text: '#030712'
    }
  },
  {
    id: 'melhor-amigo',
    name: 'Melhor Amigo',
    description: 'Presentes especiais para quem é família',
    icon: 'Users',
    theme: {
      primary: '#F59E0B',
      secondary: '#FBBF24',
      accent: '#FEF3C7',
      background: '#FFFBEB',
      text: '#92400E'
    }
  },
  {
    id: 'formatura',
    name: 'Formatura',
    description: 'Presentes memoráveis para essa conquista',
    icon: 'GraduationCap',
    theme: {
      primary: '#7C3AED',
      secondary: '#A78BFA',
      accent: '#EDE9FE',
      background: '#F5F3FF',
      text: '#5B21B6'
    }
  },
  {
    id: 'impressionar',
    name: 'Presentes para Impressionar',
    description: 'Presentes premium que causam impacto',
    icon: 'Star',
    theme: {
      primary: '#000000',
      secondary: '#D4AF37',
      accent: '#FEF3C7',
      background: '#FAFAF9',
      text: '#0C0A09'
    }
  }
];

export const quizQuestions: Record<string, QuizQuestion[]> = {
  'aniversario-adulto': [
    {
      id: 'q1',
      question: 'Qual é o estilo de vida dessa pessoa?',
      options: ['Aventureiro', 'Caseiro', 'Sofisticado', 'Descolado'],
      type: 'single'
    },
    {
      id: 'q2',
      question: 'O que ela mais gosta de fazer no tempo livre?',
      options: ['Esportes', 'Ler', 'Cozinhar', 'Viajar', 'Tecnologia'],
      type: 'single'
    },
    {
      id: 'q3',
      question: 'Qual é a personalidade dela?',
      options: ['Extrovertida', 'Introvertida', 'Criativa', 'Prática'],
      type: 'single'
    },
    {
      id: 'q4',
      question: 'Ela prefere presentes:',
      options: ['Úteis no dia a dia', 'Decorativos', 'Experiências', 'Tecnológicos'],
      type: 'single'
    },
    {
      id: 'q5',
      question: 'Qual é o nível de intimidade com essa pessoa?',
      options: ['Muito próximo', 'Próximo', 'Conhecido', 'Formal'],
      type: 'single'
    },
    {
      id: 'q6',
      question: 'Ela tem algum hobby específico?',
      options: ['Sim, bem definido', 'Vários interesses', 'Nada específico'],
      type: 'single'
    },
    {
      id: 'q7',
      question: 'Qual é a faixa etária?',
      options: ['18-25 anos', '26-35 anos', '36-50 anos', '51+ anos'],
      type: 'single'
    },
    {
      id: 'q8',
      question: 'O presente é para:',
      options: ['Surpreender', 'Ser útil', 'Fazer rir', 'Emocionar'],
      type: 'single'
    }
  ],
  'natal': [
    {
      id: 'q1',
      question: 'Como essa pessoa celebra o Natal?',
      options: ['Em família', 'Com amigos', 'De forma simples', 'Com muita festa'],
      type: 'single'
    },
    {
      id: 'q2',
      question: 'Qual é o estilo dela?',
      options: ['Tradicional', 'Moderno', 'Minimalista', 'Festivo'],
      type: 'single'
    },
    {
      id: 'q3',
      question: 'Ela prefere presentes:',
      options: ['Práticos', 'Simbólicos', 'Luxuosos', 'Divertidos'],
      type: 'single'
    },
    {
      id: 'q4',
      question: 'O que ela mais valoriza?',
      options: ['Qualidade', 'Criatividade', 'Utilidade', 'Exclusividade'],
      type: 'single'
    },
    {
      id: 'q5',
      question: 'Qual é a idade aproximada?',
      options: ['Criança', 'Adolescente', 'Adulto jovem', 'Adulto', 'Idoso'],
      type: 'single'
    },
    {
      id: 'q6',
      question: 'Ela gosta de decoração natalina?',
      options: ['Adora', 'Gosta moderadamente', 'Prefere algo discreto', 'Não é fã'],
      type: 'single'
    },
    {
      id: 'q7',
      question: 'Qual é o interesse principal?',
      options: ['Casa e decoração', 'Moda', 'Tecnologia', 'Gastronomia', 'Bem-estar'],
      type: 'single'
    },
    {
      id: 'q8',
      question: 'O presente deve transmitir:',
      options: ['Carinho', 'Gratidão', 'Alegria', 'Sofisticação'],
      type: 'single'
    }
  ],
  'casamento': [
    {
      id: 'q1',
      question: 'Qual é o estilo de vida do casal?',
      options: ['Moderno', 'Clássico', 'Minimalista', 'Sofisticado'],
      type: 'single'
    },
    {
      id: 'q2',
      question: 'Eles já moram juntos?',
      options: ['Sim, há tempo', 'Sim, recentemente', 'Não, vão começar agora'],
      type: 'single'
    },
    {
      id: 'q3',
      question: 'Qual é o estilo da casa deles?',
      options: ['Contemporâneo', 'Rústico', 'Industrial', 'Clássico', 'Não sei'],
      type: 'single'
    },
    {
      id: 'q4',
      question: 'O que eles mais valorizam?',
      options: ['Funcionalidade', 'Estética', 'Qualidade', 'Exclusividade'],
      type: 'single'
    },
    {
      id: 'q5',
      question: 'Eles gostam de cozinhar?',
      options: ['Adoram', 'Gostam', 'Fazem por necessidade', 'Preferem pedir'],
      type: 'single'
    },
    {
      id: 'q6',
      question: 'Eles recebem visitas com frequência?',
      options: ['Sempre', 'Às vezes', 'Raramente'],
      type: 'single'
    },
    {
      id: 'q7',
      question: 'Qual é a prioridade deles?',
      options: ['Conforto', 'Praticidade', 'Beleza', 'Tecnologia'],
      type: 'single'
    },
    {
      id: 'q8',
      question: 'O presente deve ser:',
      options: ['Para uso imediato', 'Para decorar', 'Para ocasiões especiais', 'Atemporal'],
      type: 'single'
    }
  ],
  'bebe-recem-nascido': [
    {
      id: 'q1',
      question: 'Qual é a prioridade dos pais?',
      options: ['Praticidade', 'Segurança', 'Conforto', 'Estética'],
      type: 'single'
    },
    {
      id: 'q2',
      question: 'Qual é o estilo da família?',
      options: ['Moderno', 'Tradicional', 'Minimalista', 'Colorido'],
      type: 'single'
    },
    {
      id: 'q3',
      question: 'Os pais preferem presentes:',
      options: ['Úteis no dia a dia', 'Decorativos', 'Para o futuro', 'Personalizados'],
      type: 'single'
    },
    {
      id: 'q4',
      question: 'É o primeiro filho?',
      options: ['Sim', 'Não'],
      type: 'single'
    },
    {
      id: 'q5',
      question: 'Qual é a necessidade mais importante?',
      options: ['Alimentação', 'Sono', 'Higiene', 'Passeio'],
      type: 'single'
    },
    {
      id: 'q6',
      question: 'Os pais valorizam:',
      options: ['Marcas conhecidas', 'Qualidade', 'Preço', 'Sustentabilidade'],
      type: 'single'
    },
    {
      id: 'q7',
      question: 'O presente deve ser:',
      options: ['Para uso imediato', 'Para os primeiros meses', 'Para quando crescer'],
      type: 'single'
    },
    {
      id: 'q8',
      question: 'Qual é a preferência de cor?',
      options: ['Neutro', 'Azul', 'Rosa', 'Colorido', 'Não sei'],
      type: 'single'
    }
  ],
  'corporativo': [
    {
      id: 'q1',
      question: 'Qual é o nível hierárquico?',
      options: ['Colega', 'Gerente', 'Diretor', 'Executivo'],
      type: 'single'
    },
    {
      id: 'q2',
      question: 'Qual é o nível de formalidade?',
      options: ['Muito formal', 'Formal', 'Casual', 'Descontraído'],
      type: 'single'
    },
    {
      id: 'q3',
      question: 'Qual é o setor de atuação?',
      options: ['Tecnologia', 'Financeiro', 'Criativo', 'Saúde', 'Outro'],
      type: 'single'
    },
    {
      id: 'q4',
      question: 'O presente é para:',
      options: ['Agradecer', 'Celebrar conquista', 'Despedida', 'Reconhecimento'],
      type: 'single'
    },
    {
      id: 'q5',
      question: 'Qual é o estilo profissional?',
      options: ['Clássico', 'Moderno', 'Inovador', 'Conservador'],
      type: 'single'
    },
    {
      id: 'q6',
      question: 'A pessoa trabalha:',
      options: ['No escritório', 'Home office', 'Híbrido', 'Viajando'],
      type: 'single'
    },
    {
      id: 'q7',
      question: 'O presente deve ser:',
      options: ['Discreto', 'Marcante', 'Útil', 'Simbólico'],
      type: 'single'
    },
    {
      id: 'q8',
      question: 'Qual é a cultura da empresa?',
      options: ['Tradicional', 'Startup', 'Corporativa', 'Familiar'],
      type: 'single'
    }
  ]
};

// Função para obter perguntas de uma categoria
export function getQuizQuestions(categoryId: string): QuizQuestion[] {
  return quizQuestions[categoryId] || quizQuestions['aniversario-adulto'];
}

// Função para obter categoria por ID
export function getCategoryById(id: string): Category | undefined {
  return categories.find(cat => cat.id === id);
}
