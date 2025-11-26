import { NextRequest, NextResponse } from 'next/server';

interface UltraFastAnswers {
  category: string;
  budget: string;
  occasion: string;
  style: string;
}

const categoryLabels: Record<string, string> = {
  'tecnologia': 'Tecnologia',
  'moda': 'Moda & Acessórios',
  'livros': 'Livros & Cultura',
  'casa': 'Casa & Decoração',
  'esportes': 'Esportes & Fitness',
  'beleza': 'Beleza & Cuidados'
};

const budgetLabels: Record<string, string> = {
  'ate-50': 'Até R$ 50',
  '50-100': 'R$ 50 - R$ 100',
  '100-200': 'R$ 100 - R$ 200',
  '200-500': 'R$ 200 - R$ 500',
  'acima-500': 'Acima de R$ 500'
};

const occasionLabels: Record<string, string> = {
  'aniversario': 'Aniversário',
  'natal': 'Natal',
  'dia-dos-namorados': 'Dia dos Namorados',
  'casamento': 'Casamento',
  'formatura': 'Formatura',
  'sem-ocasiao': 'Sem ocasião específica'
};

const styleLabels: Record<string, string> = {
  'moderno': 'Moderno & Tecnológico',
  'classico': 'Clássico & Elegante',
  'minimalista': 'Minimalista & Clean',
  'divertido': 'Divertido & Criativo',
  'luxuoso': 'Luxuoso & Premium'
};

// Base de conhecimento de recomendações inteligentes
const recommendationsDatabase: Record<string, any> = {
  tecnologia: {
    'ate-50': [
      { name: 'Fone de Ouvido Bluetooth JBL Tune 510BT', description: 'Fone wireless com som de qualidade, bateria de até 40h e design confortável. Perfeito para quem gosta de música e praticidade no dia a dia.', price: 'R$ 149 - R$ 199', link: 'https://www.amazon.com.br/s?k=JBL+Tune+510BT' },
      { name: 'Mouse Gamer Logitech G203', description: 'Mouse com sensor óptico de 8.000 DPI, iluminação RGB personalizável e design ergonômico. Ideal para gamers iniciantes e uso profissional.', price: 'R$ 89 - R$ 129', link: 'https://www.amazon.com.br/s?k=Logitech+G203' },
      { name: 'Cabo USB-C Premium Anker', description: 'Cabo de carregamento rápido ultra resistente com tecnologia PowerLine III. Suporta até 60W e vem com garantia vitalícia.', price: 'R$ 49 - R$ 79', link: 'https://www.amazon.com.br/s?k=Anker+USB-C' }
    ],
    '50-100': [
      { name: 'Carregador Portátil Anker PowerCore 10000mAh', description: 'Power bank compacto com tecnologia de carregamento rápido, capacidade para 2-3 cargas completas de smartphone. Essencial para quem está sempre em movimento.', price: 'R$ 129 - R$ 179', link: 'https://www.amazon.com.br/s?k=Anker+PowerCore+10000' },
      { name: 'Webcam Full HD Logitech C920', description: 'Webcam profissional com resolução 1080p, microfone estéreo e correção automática de luz. Perfeita para home office e streamers.', price: 'R$ 299 - R$ 399', link: 'https://www.amazon.com.br/s?k=Logitech+C920' },
      { name: 'Teclado Mecânico Redragon Kumara', description: 'Teclado compacto com switches mecânicos, iluminação RGB e layout TKL. Excelente custo-benefício para digitação e games.', price: 'R$ 199 - R$ 279', link: 'https://www.amazon.com.br/s?k=Redragon+Kumara' }
    ],
    '100-200': [
      { name: 'Smartwatch Xiaomi Mi Band 7', description: 'Smartwatch com tela AMOLED, monitoramento de saúde 24/7, GPS integrado e bateria de até 14 dias. Perfeito para quem busca tecnologia acessível.', price: 'R$ 249 - R$ 349', link: 'https://www.amazon.com.br/s?k=Xiaomi+Mi+Band+7' },
      { name: 'Fone de Ouvido Sony WH-CH510', description: 'Fone Bluetooth over-ear com até 35h de bateria, controles integrados e som premium Sony. Conforto garantido para longas sessões.', price: 'R$ 179 - R$ 249', link: 'https://www.amazon.com.br/s?k=Sony+WH-CH510' },
      { name: 'SSD Externo Samsung T7 500GB', description: 'SSD portátil ultra rápido com velocidades de até 1050MB/s, design compacto e resistente. Ideal para backup e transferência de arquivos.', price: 'R$ 399 - R$ 499', link: 'https://www.amazon.com.br/s?k=Samsung+T7+500GB' }
    ],
    '200-500': [
      { name: 'Tablet Samsung Galaxy Tab A8', description: 'Tablet com tela de 10.5" Full HD, processador octa-core e 4GB RAM. Perfeito para entretenimento, estudos e produtividade leve.', price: 'R$ 899 - R$ 1.199', link: 'https://www.amazon.com.br/s?k=Samsung+Galaxy+Tab+A8' },
      { name: 'Kindle Paperwhite 11ª Geração', description: 'E-reader com tela de 6.8" antirreflexo, luz ajustável e à prova d\'água. Armazena milhares de livros e bateria dura semanas.', price: 'R$ 549 - R$ 699', link: 'https://www.amazon.com.br/s?k=Kindle+Paperwhite' },
      { name: 'Caixa de Som JBL Flip 6', description: 'Speaker Bluetooth portátil com som potente 360°, à prova d\'água IP67 e até 12h de bateria. Ideal para festas e aventuras.', price: 'R$ 599 - R$ 799', link: 'https://www.amazon.com.br/s?k=JBL+Flip+6' }
    ],
    'acima-500': [
      { name: 'Apple AirPods Pro 2ª Geração', description: 'Fones true wireless premium com cancelamento ativo de ruído, áudio espacial e resistência à água. A melhor experiência sonora da Apple.', price: 'R$ 1.899 - R$ 2.299', link: 'https://www.amazon.com.br/s?k=AirPods+Pro+2' },
      { name: 'Console Nintendo Switch OLED', description: 'Console híbrido com tela OLED de 7", dock aprimorado e 64GB de armazenamento. Diversão garantida em casa ou em movimento.', price: 'R$ 2.299 - R$ 2.799', link: 'https://www.amazon.com.br/s?k=Nintendo+Switch+OLED' },
      { name: 'Drone DJI Mini 3 Pro', description: 'Drone compacto com câmera 4K, gimbal de 3 eixos e até 34min de voo. Perfeito para fotografia aérea profissional e hobbyistas.', price: 'R$ 3.999 - R$ 4.999', link: 'https://www.amazon.com.br/s?k=DJI+Mini+3+Pro' }
    ]
  },
  moda: {
    'ate-50': [
      { name: 'Carteira Slim Minimalista de Couro', description: 'Carteira compacta em couro legítimo com proteção RFID, design elegante e espaço para até 8 cartões. Perfeita para o dia a dia.', price: 'R$ 79 - R$ 129', link: 'https://www.amazon.com.br/s?k=carteira+slim+couro' },
      { name: 'Óculos de Sol Polarizado Unissex', description: 'Óculos com lentes polarizadas UV400, armação resistente e design moderno. Proteção e estilo em um só produto.', price: 'R$ 89 - R$ 149', link: 'https://www.amazon.com.br/s?k=oculos+sol+polarizado' },
      { name: 'Cinto de Couro Reversível', description: 'Cinto versátil 2 em 1 (preto e marrom) em couro genuíno com fivela elegante. Qualidade e praticidade para qualquer ocasião.', price: 'R$ 69 - R$ 119', link: 'https://www.amazon.com.br/s?k=cinto+couro+reversivel' }
    ],
    '50-100': [
      { name: 'Relógio Casio Vintage Digital', description: 'Relógio clássico retrô com design icônico dos anos 80, à prova d\'água e iluminação LED. Um clássico atemporal que nunca sai de moda.', price: 'R$ 149 - R$ 229', link: 'https://www.amazon.com.br/s?k=Casio+Vintage' },
      { name: 'Mochila Executiva Antifurto', description: 'Mochila moderna com compartimento para notebook 15.6", porta USB, design impermeável e bolsos organizadores. Ideal para trabalho e viagens.', price: 'R$ 159 - R$ 249', link: 'https://www.amazon.com.br/s?k=mochila+antifurto' },
      { name: 'Perfume Importado 100ml', description: 'Fragrância sofisticada de longa duração com notas amadeiradas e cítricas. Embalagem elegante perfeita para presente.', price: 'R$ 179 - R$ 299', link: 'https://www.amazon.com.br/s?k=perfume+importado' }
    ],
    '100-200': [
      { name: 'Tênis Adidas Ultraboost', description: 'Tênis de corrida premium com tecnologia Boost para máximo conforto, design moderno e durabilidade excepcional. Perfeito para esporte e casual.', price: 'R$ 499 - R$ 699', link: 'https://www.amazon.com.br/s?k=Adidas+Ultraboost' },
      { name: 'Bolsa Transversal de Couro Legítimo', description: 'Bolsa elegante em couro genuíno com múltiplos compartimentos, alça ajustável e acabamento premium. Sofisticação e funcionalidade.', price: 'R$ 299 - R$ 449', link: 'https://www.amazon.com.br/s?k=bolsa+couro+transversal' },
      { name: 'Jaqueta Jeans Premium', description: 'Jaqueta em denim de alta qualidade com corte moderno, lavagem especial e detalhes exclusivos. Peça coringa para qualquer guarda-roupa.', price: 'R$ 249 - R$ 399', link: 'https://www.amazon.com.br/s?k=jaqueta+jeans+premium' }
    ],
    '200-500': [
      { name: 'Relógio Fossil Automático', description: 'Relógio mecânico com movimento automático visível, pulseira de couro e design vintage-moderno. Elegância atemporal no pulso.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=Fossil+Automatico' },
      { name: 'Bota Chelsea de Couro Premium', description: 'Bota clássica em couro legítimo com elástico lateral, solado antiderrapante e acabamento artesanal. Versatilidade e sofisticação.', price: 'R$ 449 - R$ 699', link: 'https://www.amazon.com.br/s?k=bota+chelsea+couro' },
      { name: 'Blazer Slim Fit Alfaiataria', description: 'Blazer sob medida em tecido premium com forro de qualidade e corte moderno. Elegância profissional para ocasiões especiais.', price: 'R$ 399 - R$ 599', link: 'https://www.amazon.com.br/s?k=blazer+slim+fit' }
    ],
    'acima-500': [
      { name: 'Relógio Seiko Presage Automático', description: 'Relógio mecânico japonês com mostrador esmaltado, movimento automático de alta precisão e pulseira de couro. Luxo acessível e qualidade excepcional.', price: 'R$ 1.799 - R$ 2.499', link: 'https://www.amazon.com.br/s?k=Seiko+Presage' },
      { name: 'Mala de Viagem Samsonite', description: 'Mala rígida de alta resistência com rodas 360°, cadeado TSA e garantia de 10 anos. Durabilidade e design premium para viajantes exigentes.', price: 'R$ 899 - R$ 1.399', link: 'https://www.amazon.com.br/s?k=Samsonite+mala' },
      { name: 'Jaqueta de Couro Legítimo', description: 'Jaqueta em couro genuíno com forro térmico, zíperes YKK e design atemporal. Investimento em estilo que dura décadas.', price: 'R$ 1.299 - R$ 1.999', link: 'https://www.amazon.com.br/s?k=jaqueta+couro+legitimo' }
    ]
  },
  livros: {
    'ate-50': [
      { name: 'Box Harry Potter (7 livros)', description: 'Coleção completa da saga em capa dura com ilustrações exclusivas. Um clássico atemporal que encanta todas as idades.', price: 'R$ 149 - R$ 199', link: 'https://www.amazon.com.br/s?k=Box+Harry+Potter' },
      { name: 'O Hobbit - Edição Ilustrada', description: 'Edição especial com ilustrações de Alan Lee, capa dura e papel de alta qualidade. A aventura que deu origem ao Senhor dos Anéis.', price: 'R$ 79 - R$ 129', link: 'https://www.amazon.com.br/s?k=Hobbit+ilustrado' },
      { name: 'Atomic Habits (Hábitos Atômicos)', description: 'Best-seller sobre como pequenas mudanças geram grandes resultados. Guia prático e científico para transformar sua vida.', price: 'R$ 39 - R$ 59', link: 'https://www.amazon.com.br/s?k=Atomic+Habits' }
    ],
    '50-100': [
      { name: 'Box Senhor dos Anéis + Hobbit', description: 'Coleção completa da Terra Média em edição especial com mapas e apêndices. Obra-prima da fantasia épica.', price: 'R$ 199 - R$ 299', link: 'https://www.amazon.com.br/s?k=Box+Senhor+Aneis' },
      { name: 'Sapiens - Uma Breve História da Humanidade', description: 'Best-seller mundial que revoluciona nossa compreensão sobre a história humana. Leitura essencial e fascinante.', price: 'R$ 49 - R$ 79', link: 'https://www.amazon.com.br/s?k=Sapiens+Yuval' },
      { name: 'Box Agatha Christie (3 livros)', description: 'Coletânea com os melhores mistérios da rainha do crime: Assassinato no Expresso do Oriente, Morte no Nilo e mais. Suspense garantido.', price: 'R$ 89 - R$ 139', link: 'https://www.amazon.com.br/s?k=Box+Agatha+Christie' }
    ],
    '100-200': [
      { name: 'Box Game of Thrones (5 livros)', description: 'Coleção das Crônicas de Gelo e Fogo em edição de luxo com capas especiais. Épico de fantasia que inspirou a série.', price: 'R$ 249 - R$ 349', link: 'https://www.amazon.com.br/s?k=Box+Game+Thrones' },
      { name: 'Biblioteca Tolkien - Edição Deluxe', description: 'Box premium com obras completas de Tolkien em capa dura, ilustrações exclusivas e slipcase. Para verdadeiros fãs da Terra Média.', price: 'R$ 399 - R$ 549', link: 'https://www.amazon.com.br/s?k=Tolkien+Deluxe' },
      { name: 'Box Stephen King - Clássicos do Terror', description: 'Coletânea com 4 obras-primas: It, O Iluminado, Carrie e Cemitério Maldito. Essencial para fãs de terror psicológico.', price: 'R$ 179 - R$ 269', link: 'https://www.amazon.com.br/s?k=Box+Stephen+King' }
    ],
    '200-500': [
      { name: 'Kindle Paperwhite + Assinatura Kindle Unlimited', description: 'E-reader premium com tela antirreflexo + 1 ano de acesso ilimitado a milhares de livros. Biblioteca infinita no bolso.', price: 'R$ 699 - R$ 899', link: 'https://www.amazon.com.br/s?k=Kindle+Paperwhite+Unlimited' },
      { name: 'Coleção Completa Percy Jackson + Heróis do Olimpo', description: 'Box com 10 livros da saga em edição especial com pôster e marcadores exclusivos. Mitologia grega moderna e envolvente.', price: 'R$ 349 - R$ 499', link: 'https://www.amazon.com.br/s?k=Box+Percy+Jackson+completo' },
      { name: 'Biblioteca Histórica Premium (10 livros)', description: 'Coleção com obras fundamentais: Sapiens, 1984, A Arte da Guerra, O Príncipe e mais. Conhecimento essencial em edição luxo.', price: 'R$ 399 - R$ 599', link: 'https://www.amazon.com.br/s?k=box+classicos+historia' }
    ],
    'acima-500': [
      { name: 'Kindle Oasis + Capa de Couro + Unlimited', description: 'E-reader top de linha com tela de 7", botões físicos, resistente à água + capa premium + 2 anos Unlimited. O melhor da leitura digital.', price: 'R$ 1.499 - R$ 1.899', link: 'https://www.amazon.com.br/s?k=Kindle+Oasis' },
      { name: 'Biblioteca Completa Tolkien - Edição Colecionador', description: 'Box definitivo com todas as obras de Tolkien em capa dura, ilustrações originais, mapas e textos inéditos. Tesouro literário.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=Tolkien+Colecionador' },
      { name: 'Coleção Completa Marvel Comics - Fase 1', description: 'Box com graphic novels das origens dos heróis Marvel em edição deluxe com slipcase. Para verdadeiros colecionadores.', price: 'R$ 799 - R$ 1.199', link: 'https://www.amazon.com.br/s?k=Marvel+Comics+Deluxe' }
    ]
  },
  casa: {
    'ate-50': [
      { name: 'Kit 3 Velas Aromáticas Premium', description: 'Conjunto de velas artesanais com fragrâncias relaxantes (lavanda, baunilha e eucalipto), queima de 40h cada. Ambiente aconchegante garantido.', price: 'R$ 79 - R$ 129', link: 'https://www.amazon.com.br/s?k=velas+aromaticas+premium' },
      { name: 'Jogo de Xícaras de Porcelana (6 peças)', description: 'Conjunto elegante de xícaras com pires em porcelana de alta qualidade, design minimalista. Perfeito para café e chá.', price: 'R$ 89 - R$ 149', link: 'https://www.amazon.com.br/s?k=xicaras+porcelana' },
      { name: 'Quadro Decorativo Abstrato 40x60cm', description: 'Arte moderna em canvas de alta resolução com moldura em madeira. Adiciona personalidade e sofisticação a qualquer ambiente.', price: 'R$ 69 - R$ 119', link: 'https://www.amazon.com.br/s?k=quadro+decorativo+abstrato' }
    ],
    '50-100': [
      { name: 'Difusor Elétrico de Aromas com LED', description: 'Difusor ultrassônico com 7 cores de LED, timer programável e design moderno. Aromaterapia e decoração em um só produto.', price: 'R$ 129 - R$ 199', link: 'https://www.amazon.com.br/s?k=difusor+aromas+eletrico' },
      { name: 'Jogo de Facas Profissionais Tramontina (3 peças)', description: 'Kit com facas de chef, pão e utilitária em aço inox com cabo ergonômico. Qualidade profissional para sua cozinha.', price: 'R$ 149 - R$ 229', link: 'https://www.amazon.com.br/s?k=facas+Tramontina' },
      { name: 'Luminária de Mesa LED Touch Recarregável', description: 'Luminária moderna com 3 níveis de brilho, bateria recarregável e design minimalista. Funcional e decorativa.', price: 'R$ 99 - R$ 169', link: 'https://www.amazon.com.br/s?k=luminaria+led+touch' }
    ],
    '100-200': [
      { name: 'Cafeteira Expresso Nespresso Essenza Mini', description: 'Máquina compacta com sistema de cápsulas, 19 bars de pressão e aquecimento rápido. Café profissional em casa.', price: 'R$ 399 - R$ 549', link: 'https://www.amazon.com.br/s?k=Nespresso+Essenza' },
      { name: 'Jogo de Panelas Antiaderente Tramontina (5 peças)', description: 'Conjunto com revestimento antiaderente premium, cabos ergonômicos e compatível com indução. Durabilidade e praticidade.', price: 'R$ 299 - R$ 449', link: 'https://www.amazon.com.br/s?k=panelas+Tramontina' },
      { name: 'Purificador de Ar com Filtro HEPA', description: 'Remove 99.97% de partículas, pólen e odores. Ideal para alérgicos, com modo silencioso e design compacto.', price: 'R$ 349 - R$ 499', link: 'https://www.amazon.com.br/s?k=purificador+ar+HEPA' }
    ],
    '200-500': [
      { name: 'Aspirador Robô Xiaomi Mi Robot Vacuum', description: 'Robô inteligente com mapeamento laser, controle por app e até 150min de autonomia. Limpeza automática e eficiente.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=Xiaomi+Robot+Vacuum' },
      { name: 'Air Fryer Philips Walita 4.1L', description: 'Fritadeira elétrica premium com tecnologia Rapid Air, 7 programas automáticos e cesto antiaderente. Comida saudável e saborosa.', price: 'R$ 599 - R$ 799', link: 'https://www.amazon.com.br/s?k=Air+Fryer+Philips' },
      { name: 'Liquidificador Vitamix E310', description: 'Liquidificador profissional com motor de 2HP, lâminas de aço inoxidável e 10 velocidades. Potência e versatilidade extremas.', price: 'R$ 1.799 - R$ 2.299', link: 'https://www.amazon.com.br/s?k=Vitamix+E310' }
    ],
    'acima-500': [
      { name: 'Cafeteira Expresso Automática De\'Longhi', description: 'Máquina super automática com moedor integrado, painel touch e sistema de leite. Barista profissional em casa.', price: 'R$ 2.499 - R$ 3.499', link: 'https://www.amazon.com.br/s?k=DeLonghi+automatica' },
      { name: 'Purificador de Água Consul Bem Estar', description: 'Purificador refrigerado com 3 temperaturas, filtro bacteriológico e painel eletrônico. Água pura e gelada sempre disponível.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=Purificador+Consul' },
      { name: 'Sofá Retrátil e Reclinável 3 Lugares', description: 'Sofá premium em tecido suede com mecanismo elétrico, USB integrado e design moderno. Conforto máximo para a sala.', price: 'R$ 2.999 - R$ 4.499', link: 'https://www.magazineluiza.com.br/sofa-retratil' }
    ]
  },
  esportes: {
    'ate-50': [
      { name: 'Squeeze Térmica de Aço Inox 750ml', description: 'Garrafa térmica que mantém líquidos gelados por 24h ou quentes por 12h. Design ergonômico e à prova de vazamentos.', price: 'R$ 59 - R$ 99', link: 'https://www.amazon.com.br/s?k=squeeze+termica+inox' },
      { name: 'Kit Elásticos de Resistência (5 níveis)', description: 'Conjunto com 5 faixas elásticas de diferentes resistências, alças e bolsa. Treino completo em qualquer lugar.', price: 'R$ 49 - R$ 89', link: 'https://www.amazon.com.br/s?k=elasticos+resistencia' },
      { name: 'Luvas de Treino Academia Premium', description: 'Luvas com proteção de pulso, palma acolchoada e material respirável. Conforto e segurança nos treinos de musculação.', price: 'R$ 39 - R$ 69', link: 'https://www.amazon.com.br/s?k=luvas+treino+academia' }
    ],
    '50-100': [
      { name: 'Tênis de Corrida Nike Revolution 6', description: 'Tênis com amortecimento responsivo, mesh respirável e design moderno. Conforto para corridas e caminhadas.', price: 'R$ 249 - R$ 349', link: 'https://www.amazon.com.br/s?k=Nike+Revolution+6' },
      { name: 'Tapete de Yoga Premium 6mm', description: 'Tapete antiderrapante com alinhamento corporal, material ecológico e bolsa de transporte. Ideal para yoga e pilates.', price: 'R$ 89 - R$ 149', link: 'https://www.amazon.com.br/s?k=tapete+yoga+premium' },
      { name: 'Corda de Pular com Contador Digital', description: 'Corda profissional com rolamento de alta velocidade, contador de pulos e calorias. Treino cardio eficiente.', price: 'R$ 59 - R$ 99', link: 'https://www.amazon.com.br/s?k=corda+pular+digital' }
    ],
    '100-200': [
      { name: 'Bicicleta Ergométrica Horizontal Kikos', description: 'Bike com 8 níveis de resistência, monitor LCD e assento ajustável. Exercício cardiovascular confortável em casa.', price: 'R$ 699 - R$ 999', link: 'https://www.amazon.com.br/s?k=bicicleta+ergometrica+Kikos' },
      { name: 'Kit Halteres Ajustáveis 20kg', description: 'Par de halteres com peso ajustável de 2.5kg a 10kg cada, sistema de trava rápida. Musculação completa em casa.', price: 'R$ 299 - R$ 449', link: 'https://www.amazon.com.br/s?k=halteres+ajustaveis' },
      { name: 'Esteira Elétrica Dobrável Athletic', description: 'Esteira compacta com velocidade até 10km/h, monitor LCD e sistema de amortecimento. Corrida indoor eficiente.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=esteira+eletrica+Athletic' }
    ],
    '200-500': [
      { name: 'Smartwatch Garmin Forerunner 55', description: 'Relógio GPS para corrida com métricas avançadas, planos de treino e bateria de até 2 semanas. Essencial para corredores sérios.', price: 'R$ 1.299 - R$ 1.699', link: 'https://www.amazon.com.br/s?k=Garmin+Forerunner+55' },
      { name: 'Bicicleta Speed Caloi 10', description: 'Bike de estrada com quadro de alumínio, 14 velocidades Shimano e freios a disco. Performance e leveza para ciclistas.', price: 'R$ 1.999 - R$ 2.799', link: 'https://www.amazon.com.br/s?k=Caloi+10+Speed' },
      { name: 'Estação de Musculação Athletic Advanced', description: 'Aparelho multifuncional com 25 exercícios, carga de até 80kg e estrutura reforçada. Academia completa em casa.', price: 'R$ 1.499 - R$ 2.199', link: 'https://www.amazon.com.br/s?k=estacao+musculacao+Athletic' }
    ],
    'acima-500': [
      { name: 'Smartwatch Garmin Fenix 7', description: 'Relógio multiesporte premium com GPS, mapas, bateria de até 18 dias e métricas avançadas. O melhor para atletas profissionais.', price: 'R$ 3.999 - R$ 5.499', link: 'https://www.amazon.com.br/s?k=Garmin+Fenix+7' },
      { name: 'Bicicleta Mountain Bike Oggi Big Wheel 7.3', description: 'MTB profissional com suspensão full, 29", 20 velocidades Shimano e freios hidráulicos. Para trilhas extremas.', price: 'R$ 3.499 - R$ 4.999', link: 'https://www.decathlon.com.br/bicicleta-oggi' },
      { name: 'Esteira Profissional Movement LX 160', description: 'Esteira premium com velocidade até 16km/h, inclinação elétrica, amortecimento avançado e monitor touchscreen. Qualidade de academia.', price: 'R$ 2.999 - R$ 4.299', link: 'https://www.amazon.com.br/s?k=esteira+Movement+LX' }
    ]
  },
  beleza: {
    'ate-50': [
      { name: 'Kit Skincare Básico Neutrogena', description: 'Conjunto com sabonete facial, hidratante e protetor solar FPS 50. Cuidados essenciais para pele saudável.', price: 'R$ 89 - R$ 139', link: 'https://www.amazon.com.br/s?k=kit+Neutrogena' },
      { name: 'Paleta de Sombras Ruby Rose', description: 'Paleta com 18 cores matte e shimmer, alta pigmentação e longa duração. Versatilidade para qualquer look.', price: 'R$ 39 - R$ 69', link: 'https://www.amazon.com.br/s?k=paleta+Ruby+Rose' },
      { name: 'Esmaltes Risqué Kit 5 Cores', description: 'Conjunto com cores tendência, secagem rápida e acabamento profissional. Manicure perfeita em casa.', price: 'R$ 29 - R$ 49', link: 'https://www.amazon.com.br/s?k=kit+esmaltes+Risque' }
    ],
    '50-100': [
      { name: 'Sérum Facial Vitamina C The Ordinary', description: 'Sérum concentrado com 23% de vitamina C pura, combate manchas e sinais de idade. Pele luminosa e uniforme.', price: 'R$ 129 - R$ 189', link: 'https://www.amazon.com.br/s?k=The+Ordinary+Vitamina+C' },
      { name: 'Perfume Importado Feminino 50ml', description: 'Fragrância floral amadeirada de longa duração com notas de jasmim e sândalo. Elegância e sofisticação.', price: 'R$ 149 - R$ 249', link: 'https://www.amazon.com.br/s?k=perfume+feminino+importado' },
      { name: 'Kit Pincéis Maquiagem Profissional (12 peças)', description: 'Conjunto completo com cerdas sintéticas macias, cabo ergonômico e estojo. Aplicação perfeita de maquiagem.', price: 'R$ 79 - R$ 139', link: 'https://www.amazon.com.br/s?k=kit+pinceis+maquiagem' }
    ],
    '100-200': [
      { name: 'Secador de Cabelo Philips ThermoProtect', description: 'Secador profissional com tecnologia iônica, 2100W e 6 configurações. Secagem rápida sem danos ao fio.', price: 'R$ 199 - R$ 299', link: 'https://www.amazon.com.br/s?k=secador+Philips+ThermoProtect' },
      { name: 'Chapinha Babyliss Pro Titanium', description: 'Prancha profissional com placas de titânio, aquecimento até 230°C e tecnologia iônica. Alisamento perfeito e duradouro.', price: 'R$ 249 - R$ 399', link: 'https://www.amazon.com.br/s?k=Babyliss+Pro+Titanium' },
      { name: 'Kit Tratamento Capilar Kerastase', description: 'Conjunto com shampoo, condicionador e máscara reparadora para cabelos danificados. Resultado de salão em casa.', price: 'R$ 299 - R$ 449', link: 'https://www.amazon.com.br/s?k=kit+Kerastase' }
    ],
    '200-500': [
      { name: 'Escova Rotativa Philips StyleCare', description: 'Escova secadora com tecnologia iônica, 4 acessórios e controle de temperatura. Volume e brilho profissional.', price: 'R$ 399 - R$ 599', link: 'https://www.amazon.com.br/s?k=Philips+StyleCare' },
      { name: 'Depilador a Laser Philips Lumea', description: 'Depilação permanente em casa com tecnologia IPL, 5 configurações e sensor de pele. Resultados em 3 meses.', price: 'R$ 1.299 - R$ 1.799', link: 'https://www.amazon.com.br/s?k=Philips+Lumea' },
      { name: 'Kit Perfumes Importados Premium (3 frascos)', description: 'Trio de fragrâncias de luxo: floral, amadeirada e cítrica. Variedade para cada ocasião em embalagem elegante.', price: 'R$ 499 - R$ 799', link: 'https://www.amazon.com.br/s?k=kit+perfumes+premium' }
    ],
    'acima-500': [
      { name: 'Dyson Supersonic Secador de Cabelo', description: 'Secador premium com motor digital, controle inteligente de temperatura e 5 acessórios magnéticos. O melhor do mercado.', price: 'R$ 2.499 - R$ 3.299', link: 'https://www.amazon.com.br/s?k=Dyson+Supersonic' },
      { name: 'Dyson Airwrap Complete', description: 'Modelador multifuncional que seca, alisa e enrola sem calor extremo. 6 acessórios para todos os estilos.', price: 'R$ 3.499 - R$ 4.499', link: 'https://www.amazon.com.br/s?k=Dyson+Airwrap' },
      { name: 'Kit Skincare Completo La Roche-Posay', description: 'Rotina completa com limpeza, tônico, sérum, hidratante e protetor solar. Dermatologicamente testado para resultados visíveis.', price: 'R$ 899 - R$ 1.299', link: 'https://www.amazon.com.br/s?k=kit+La+Roche+Posay' }
    ]
  }
};

// Função para gerar recomendações inteligentes baseadas nas respostas
function generateSmartRecommendations(answers: UltraFastAnswers) {
  const { category, budget, occasion, style } = answers;
  
  // Buscar recomendações da base de dados
  const categoryData = recommendationsDatabase[category];
  if (!categoryData || !categoryData[budget]) {
    // Fallback para recomendações genéricas se não encontrar na base
    return generateFallbackRecommendations(answers);
  }

  let recommendations = [...categoryData[budget]];

  // Personalizar descrições baseadas na ocasião
  recommendations = recommendations.map(rec => {
    let enhancedDescription = rec.description;
    
    if (occasion === 'aniversario') {
      enhancedDescription += ' Presente perfeito para celebrar mais um ano de vida com estilo!';
    } else if (occasion === 'natal') {
      enhancedDescription += ' Ideal para surpreender neste Natal e criar momentos especiais!';
    } else if (occasion === 'dia-dos-namorados') {
      enhancedDescription += ' Demonstre seu amor com um presente que será lembrado para sempre!';
    } else if (occasion === 'casamento') {
      enhancedDescription += ' Presente sofisticado para celebrar a união de um casal especial!';
    } else if (occasion === 'formatura') {
      enhancedDescription += ' Celebre esta conquista importante com um presente memorável!';
    }

    // Adicionar contexto de estilo
    if (style === 'luxuoso') {
      enhancedDescription += ' Design premium que transmite sofisticação e exclusividade.';
    } else if (style === 'minimalista') {
      enhancedDescription += ' Design clean e funcional, perfeito para quem valoriza simplicidade.';
    } else if (style === 'moderno') {
      enhancedDescription += ' Tecnologia de ponta com design contemporâneo.';
    } else if (style === 'divertido') {
      enhancedDescription += ' Traz alegria e criatividade para o dia a dia!';
    }

    return {
      ...rec,
      description: enhancedDescription
    };
  });

  return recommendations;
}

// Função fallback para gerar recomendações quando não há na base
function generateFallbackRecommendations(answers: UltraFastAnswers) {
  const { category, budget } = answers;
  
  return [
    {
      name: `Presente ${categoryLabels[category]} Premium`,
      description: `Produto de alta qualidade na categoria ${categoryLabels[category]}, selecionado especialmente para ${budgetLabels[budget]}. Excelente custo-benefício e ótimas avaliações.`,
      price: budgetLabels[budget],
      link: `https://www.amazon.com.br/s?k=${category}`
    },
    {
      name: `${categoryLabels[category]} Exclusivo`,
      description: `Opção diferenciada e criativa que certamente vai impressionar. Produto com design moderno e funcionalidade excepcional.`,
      price: budgetLabels[budget],
      link: `https://www.mercadolivre.com.br/${category}`
    },
    {
      name: `Kit ${categoryLabels[category]} Completo`,
      description: `Conjunto completo com tudo que é necessário. Perfeito para quem busca praticidade e qualidade em um único presente.`,
      price: budgetLabels[budget],
      link: `https://www.magazineluiza.com.br/${category}`
    }
  ];
}

export async function POST(request: NextRequest) {
  try {
    const answers: UltraFastAnswers = await request.json();

    // Validar respostas
    if (!answers.category || !answers.budget || !answers.occasion || !answers.style) {
      return NextResponse.json(
        { 
          error: 'Respostas incompletas',
          details: 'Todas as perguntas devem ser respondidas antes de gerar recomendações'
        },
        { status: 400 }
      );
    }

    console.log('Gerando recomendações inteligentes com:', answers);

    // Gerar recomendações usando a base de conhecimento
    const recommendations = generateSmartRecommendations(answers);

    // Gerar ID único para os resultados
    const resultId = `ultra-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    console.log('Recomendações geradas com sucesso:', recommendations.length);

    return NextResponse.json({
      id: resultId,
      recommendations: recommendations,
      message: 'Recomendações geradas com sucesso pela inteligência da Lasy! 🎁'
    });

  } catch (error: any) {
    console.error('Erro ao gerar recomendações:', error);
    
    return NextResponse.json(
      { 
        error: 'Erro ao gerar recomendações',
        details: error?.message || 'Erro desconhecido ao processar sua solicitação'
      },
      { status: 500 }
    );
  }
}
