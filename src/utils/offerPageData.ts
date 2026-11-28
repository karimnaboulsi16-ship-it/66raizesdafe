export interface SampleBookPage {
  id: string;
  bookNumber: string;
  sectionLabel: string;
  title: string;
  authorLine: string;
  subtitle: string;
  centralThemes: string[];
  keyCharacters: { name: string; role: string }[];
  keyVerse: string;
  keyVerseRef: string;
  symbolism: { title: string; detail: string }[];
  originalAudience: string;
  timeline: string[];
  practicalApplication: string;
  accentColor: string;
}

export interface SixLayerItem {
  number: string;
  title: string;
  description: string;
}

export interface MethodStepItem {
  step: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  readingPlans: string;
  studyBibles: string;
  raices: string;
}

export interface BonusItem {
  id: string;
  label: string;
  title: string;
  description: string;
  originalPrice: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfferPlan {
  id: 'simple' | 'medium' | 'complete';
  name: string;
  priceLabel: string;
  originalPriceLabel: string;
  savingsLabel: string;
  checkoutOffCode: string;
}

export const OFFER_HERO_IMAGE = {
  src: '/src/assets/images/offer_hero_bundle_pt_v2_1795751736920.jpg',
  alt: 'Mockup do e-book Raízes da Fé — A Jornada das 66 Raízes',
};

export const OFFER_BUNDLE_COMPLETE_IMAGE = {
  src: '/src/assets/images/offer_bundle_complete_pt_v3_1795751755723.jpg',
  alt: 'Oferta Completa: e-book Raízes da Fé com os 3 bônus',
};

export const OFFER_SIMPLE_BOOK_IMAGE = {
  src: '/src/assets/images/book_cover_isolated_pt_1795751681252.jpg',
  alt: 'Oferta Simples: e-book Raízes da Fé',
};

export const OFFER_GUARANTEE_SEAL_IMAGE = {
  src: '/src/assets/images/offer_guarantee_seal_1795750602237.jpg',
  alt: 'Selo de garantia incondicional de 30 dias',
};

export const SAMPLE_BOOKS: SampleBookPage[] = [
  {
    id: 'genesis',
    bookNumber: 'Livro 01 · Pentateuco',
    sectionLabel: 'Gênesis',
    title: 'GÊNESIS',
    authorLine: 'ESCRITO POR MOISÉS',
    subtitle: 'O princípio de tudo: a criação, a queda e a primeira promessa de redenção',
    centralThemes: [
      'Criação: Deus fala e a existência responde com ordem e bondade.',
      'Queda e consequência: O pecado rompe a harmonia com Deus.',
      'Aliança: Pacto fiel de graça com Abraão e sua descendência.',
    ],
    keyCharacters: [
      { name: 'Adão e Eva', role: 'Os primeiros pais e a escolha no Éden.' },
      { name: 'Noé', role: 'Obediência fiel em meio a um mundo corrompido.' },
      { name: 'Abraão', role: 'Chamado pela fé para ser pai de muitas nações.' },
      { name: 'José', role: 'Deus transforma o mal humano em preservação.' },
    ],
    keyVerse:
      '«Porei inimizade entre você e a mulher, entre a sua descendência e o descendente dela; este lhe ferirá a cabeça...»',
    keyVerseRef: 'Gênesis 3:15',
    symbolism: [
      { title: 'O arco-íris', detail: 'Sinal da aliança fiel de Deus após o dilúvio.' },
      { title: 'A árvore da vida', detail: 'Comunhão plena e vida eterna com o Criador.' },
      { title: 'A arca', detail: 'Salvação e refúgio providos pela graça divina.' },
    ],
    originalAudience:
      'Israelitas recém-saídos do Egito, preparando-se para entrar na terra prometida e conhecer sua identidade.',
    timeline: ['Gn 1–11: História primordial', 'Gn 12–25: Abraão', 'Gn 37–50: José no Egito'],
    practicalApplication:
      'Confie na providência de Deus mesmo quando o caminho parecer incerto; Ele tece propósito em cada etapa.',
    accentColor: '#9c7838',
  },
  {
    id: 'exodo',
    bookNumber: 'Livro 02 · Pentateuco',
    sectionLabel: 'Êxodo',
    title: 'ÊXODO',
    authorLine: 'ESCRITO POR MOISÉS',
    subtitle: 'A libertação de Israel e o estabelecimento da aliança no Sinai',
    centralThemes: [
      'Libertação: Deus ouve o clamor do oprimido e age com poder.',
      'Aliança: A lei como guia de vida para um povo redimido.',
      'A presença de Deus: O tabernáculo no meio do acampamento.',
    ],
    keyCharacters: [
      { name: 'Moisés', role: 'Libertador chamado na sarça ardente.' },
      { name: 'Faraó', role: 'Coração endurecido diante do poder soberano de Deus.' },
      { name: 'Arão', role: 'Porta-voz de Moisés e primeiro sumo sacerdote.' },
    ],
    keyVerse: '«Eu sou o Senhor, o teu Deus, que te tirei do Egito, da terra da escravidão.»',
    keyVerseRef: 'Êxodo 20:2',
    symbolism: [
      { title: 'O cordeiro pascal', detail: 'Sangue protetor que aponta para a redenção em Cristo.' },
      { title: 'As pragas', detail: 'Juízo direto sobre os ídolos do Egito.' },
      { title: 'O tabernáculo', detail: 'Deus habitando no centro do seu povo.' },
    ],
    originalAudience:
      'Geração do deserto aprendendo a viver como nação livre sob a direção e santidade de Deus.',
    timeline: ['Êx 1–12: Escravidão e Páscoa', 'Êx 13–18: Mar Vermelho', 'Êx 19–40: Sinai e Tabernáculo'],
    practicalApplication:
      'Lembre-se de que a obediência nasce da gratidão por ter sido resgatado, nunca para conquistar favor do zero.',
    accentColor: '#3f584a',
  },
  {
    id: 'salmos',
    bookNumber: 'Livro 19 · Poéticos e Sabedoria',
    sectionLabel: 'Salmos',
    title: 'SALMOS',
    authorLine: 'DAVI, ASAFE, OS FILHOS DE CORÁ E OUTROS',
    subtitle: 'O hinário de oração onde toda emoção humana encontra resposta diante de Deus',
    centralThemes: [
      'Oração sincera: Lamento, confissão, gratidão e adoração sem filtros.',
      'Lamento com esperança: A dor levada diretamente ao trono divino.',
      'Messianismo: Profecias claras sobre o Rei Ungido e sofredor.',
    ],
    keyCharacters: [
      { name: 'Davi', role: 'Pastor e rei autor de quase metade dos salmos.' },
      { name: 'Asafe', role: 'Levita músico que reflete sobre a justiça de Deus.' },
      { name: 'Filhos de Corá', role: 'Cantores do templo com profunda sede de Deus.' },
    ],
    keyVerse: '«O Senhor é o meu pastor; de nada terei falta. Em verdes pastagens me faz repousar.»',
    keyVerseRef: 'Salmo 23:1-2',
    symbolism: [
      { title: 'O pastor (Sl 23)', detail: 'Cuidado terno, direção e provisão diária.' },
      { title: 'A rocha e o refúgio', detail: 'Estabilidade inabalável em tempos de tempestade.' },
      { title: 'O servo sofredor (Sl 22)', detail: 'Prefiguração direta da cruz.' },
    ],
    originalAudience:
      'O povo de Israel reunido em adoração comunitária e peregrinação rumo a Jerusalém.',
    timeline: ['Sl 1–41: Livro I', 'Sl 42–72: Livro II', 'Sl 90–150: Louvor final'],
    practicalApplication:
      'Ore com total sinceridade: leve tanto suas vitórias quanto suas dúvidas diante de Deus usando os salmos.',
    accentColor: '#9c7838',
  },
  {
    id: 'isaias',
    bookNumber: 'Livro 23 · Profetas Maiores',
    sectionLabel: 'Isaías',
    title: 'ISAÍAS',
    authorLine: 'ESCRITO POR ISAÍAS',
    subtitle: 'O evangelho anunciado sete séculos antes: juízo, consolo e o Servo Sofredor',
    centralThemes: [
      'Santidade de Deus: «Santo, santo, santo» como eixo de toda a visão.',
      'O Messias: Promessa do Príncipe da Paz nascido de uma virgem.',
      'Salvação universal: Luz para as nações até os confins da terra.',
    ],
    keyCharacters: [
      { name: 'Isaías', role: 'Profeta na corte de Judá durante quatro reinados.' },
      { name: 'Ezequias', role: 'Rei fiel que confiou em Deus diante do cerco assírio.' },
      { name: 'O Servo Sofredor', role: 'Retrato profético de Jesus carregando o nosso pecado.' },
    ],
    keyVerse:
      '«Mas ele foi traspassado por causa das nossas transgressões, esmagado por causa de nossas iniquidades; o castigo que nos trouxe paz estava sobre ele.»',
    keyVerseRef: 'Isaías 53:5',
    symbolism: [
      { title: 'A raiz de Jessé', detail: 'Broto novo de vida a partir de um tronco aparentemente cortado.' },
      { title: 'A brasa viva', detail: 'Purificação do pecado para servir com coragem.' },
      { title: 'O Cordeiro levado ao matadouro', detail: 'Entrega voluntária e redentora de Cristo.' },
    ],
    originalAudience:
      'Moradores de Judá tentados a confiar em alianças políticas em vez de descansar na fidelidade do Senhor.',
    timeline: ['Is 1–39: Juízo e chamado', 'Is 40–55: Consolo e Servo', 'Is 56–66: Novos céus'],
    practicalApplication:
      'Descanse no caráter santo e fiel de Deus em vez de buscar segurança em soluções passageiras.',
    accentColor: '#3f584a',
  },
  {
    id: 'mateus',
    bookNumber: 'Livro 40 · Evangelhos',
    sectionLabel: 'Mateus',
    title: 'MATEUS',
    authorLine: 'ESCRITO POR MATEUS (LEVI)',
    subtitle: 'O Evangelho que demonstra que Jesus é o Rei prometido e o cumprimento da Escritura',
    centralThemes: [
      'Cumprimento profético: «Para que se cumprisse» une todo o Antigo Testamento.',
      'Reino dos Céus: O tema central dos ensinamentos de Jesus.',
      'Discipulado: Seguir o Rei e fazer discípulos de todas as nações.',
    ],
    keyCharacters: [
      { name: 'Jesus', role: 'O Messias prometido, Filho de Davi e Salvador.' },
      { name: 'Os discípulos', role: 'Homens comuns transformados em testemunhas do Reino.' },
      { name: 'João Batista', role: 'O precursor que prepara o caminho do Senhor.' },
    ],
    keyVerse:
      '«Eis que a virgem conceberá e dará à luz um filho, e o chamarão Emanuel, que significa: Deus conosco.»',
    keyVerseRef: 'Mateus 1:23',
    symbolism: [
      { title: 'O monte', detail: 'Jesus ensina do monte como o novo Moisés.' },
      { title: 'A videira e a figueira', detail: 'Fruto espiritual verdadeiro diante da aparência vazia.' },
      { title: 'A genealogia inicial', detail: 'Inclui gentios e pecadores na linhagem da graça.' },
    ],
    originalAudience:
      'Crentes de origem judaica que precisavam ver como Jesus cumpria cada promessa feita a Abraão e Davi.',
    timeline: ['Mt 1–4: Nascimento e batismo', 'Mt 5–25: Cinco discursos do Reino', 'Mt 26–28: Cruz e Grande Comissão'],
    practicalApplication:
      'Viva os valores do Sermão do Monte no cotidiano e compartilhe a presença de «Deus conosco».',
    accentColor: '#9c7838',
  },
];

export const HIGHLIGHT_CARDS = [
  {
    id: 'pages',
    title: '66 páginas digitais — uma por livro',
    icon: 'book',
  },
  {
    id: 'devices',
    title: 'Celular, tablet ou computador',
    icon: 'smartphone',
  },
  {
    id: 'print',
    title: 'Pode ser impresso',
    icon: 'printer',
  },
  {
    id: 'pace',
    title: 'Ritmo livre, sem cronograma',
    icon: 'clock',
  },
] as const;

export const IDEAL_FOR_ITEMS: string[] = [
  'Parar de ler a Bíblia "por cima" e começar a entender o que há por trás do texto',
  'Ter respostas reais para as dúvidas difíceis da sua própria fé',
  'Liderar um grupo, célula ou Escola Bíblica com mais profundidade',
  'Enxergar as conexões entre o Antigo e o Novo Testamento',
  'Estudar no seu próprio ritmo, sem depender de curso ou seminário',
];

export const SIX_LAYERS: SixLayerItem[] = [
  {
    number: '01',
    title: 'Autor e Linha do Tempo',
    description: 'Quem escreveu, quando e o que estava acontecendo no mundo naquele momento.',
  },
  {
    number: '02',
    title: 'Contexto do Público Original',
    description: 'Para quem o livro foi escrito e por que isso muda o peso de cada linha.',
  },
  {
    number: '03',
    title: 'Resumo Capítulo a Capítulo',
    description: 'Um panorama claro para que você nunca se perca durante a leitura.',
  },
  {
    number: '04',
    title: 'Temas Centrais',
    description: 'Os fios condutores que conectam cada livro ao restante das Escrituras.',
  },
  {
    number: '05',
    title: 'Simbolismo e Imagens',
    description: 'Aquilo que a maioria dos leitores deixa passar despercebido.',
  },
  {
    number: '06',
    title: 'Aplicação Prática',
    description: 'Como cada livro antigo se conecta com a sua vida hoje.',
  },
];

export const METHOD_STEPS: MethodStepItem[] = [
  {
    step: 'PASSO 01',
    title: 'Leitura guiada',
    description: 'Você lê no seu próprio ritmo, com páginas curtas e diretas.',
  },
  {
    step: 'PASSO 02',
    title: 'Contexto antes do texto',
    description: 'Antes de abrir cada livro, você já sabe o que precisa saber.',
  },
  {
    step: 'PASSO 03',
    title: 'Conexões reais',
    description: 'Você vê como cada livro se conecta ao restante da Bíblia.',
  },
  {
    step: 'PASSO 04',
    title: 'Fé mais profunda',
    description: 'A Palavra deixa de ser repetição e passa a ser descoberta.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Tempo por sessão',
    readingPlans: '20–45 min, cronograma fixo',
    studyBibles: '30+ min cruzando notas de rodapé',
    raices: '5 min por página, no seu ritmo',
  },
  {
    criterion: 'Onde você começa',
    readingPlans: 'Gênesis 1, e segue em frente',
    studyBibles: 'Onde a Bíblia abrir',
    raices: 'Qualquer livro, sem ordem obrigatória',
  },
  {
    criterion: 'O que você leva',
    readingPlans: 'Páginas lidas, pouca retenção',
    studyBibles: 'Notas acadêmicas distantes da vida real',
    raices: 'Entendimento real: autor, temas, símbolos',
  },
  {
    criterion: 'Quando você atrasa',
    readingPlans: 'O cronograma se quebra',
    studyBibles: 'Fácil de abandonar por semanas',
    raices: 'Sem cronograma. Retome quando quiser',
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bono-1',
    label: 'Bônus #1',
    title: 'Guia de Estudo em Grupo',
    description:
      'Passo a passo para líderes de célula, EBD e grupos usarem as 66 Raízes em encontros semanais, com perguntas prontas para gerar discussão.',
    originalPrice: 'R$ 47',
    imageSrc: '/src/assets/images/offer_bonus_grupo_pt_1795751682743.jpg',
    imageAlt: 'Capa do Bônus #1: Guia de Estudo em Grupo',
  },
  {
    id: 'bono-2',
    label: 'Bônus #2',
    title: 'Manual das Perguntas Difíceis da Fé',
    description:
      'Respostas claras e diretas para as perguntas que mais geram dúvidas entre cristãos, sem jargão teológico.',
    originalPrice: 'R$ 47',
    imageSrc: '/src/assets/images/offer_bonus_preguntas_pt_1795751683552.jpg',
    imageAlt: 'Capa do Bônus #2: Manual das Perguntas Difíceis da Fé',
  },
  {
    id: 'bono-3',
    label: 'Bônus #3',
    title: 'Guia de Aplicação Diária das Escrituras',
    description:
      'Um método simples para transformar cada "raiz" aprendida em uma prática concreta para o seu dia a dia.',
    originalPrice: 'R$ 47',
    imageSrc: '/src/assets/images/book_cover_isolated_pt_1795751681252.jpg',
    imageAlt: 'Capa do Bônus #3: Guia de Aplicação Diária das Escrituras',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      '“Eu lia a Bíblia todos os dias, mas no piloto automático. Com as páginas de contexto, voltei a sentir o que sentia quando conheci Jesus pela primeira vez.”',
    name: 'Cristiane A.',
    role: 'Professora de Escola Bíblica',
  },
  {
    quote:
      '“Eu uso com o meu grupo de célula. As pessoas chegam com perguntas melhores e participam muito mais, ninguém fica só esperando que eu explique tudo.”',
    name: 'Paulo R.',
    role: 'Líder de célula',
  },
  {
    quote:
      '“Sou cristã há mais de trinta anos e achava que já sabia tudo o que precisava. Este material me mostrou o quanto eu lia por cima do texto.”',
    name: 'Marta S.',
    role: 'Líder de estudo bíblico',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Este guia é indicado para iniciantes?',
    answer:
      'Sim. Cada página explica o contexto, os temas centrais e o significado de cada livro da Bíblia em linguagem simples, sem termos teológicos complicados.',
  },
  {
    id: 'faq-2',
    question: 'Funciona para qualquer denominação?',
    answer:
      'Sim. O material é construído sobre o contexto histórico, cultural e literário das Escrituras — a base que toda tradição cristã compartilha.',
  },
  {
    id: 'faq-3',
    question: 'Já tentei estudar a Bíblia várias vezes e sempre parei. É diferente?',
    answer:
      'Sem cronogramas nem sequência obrigatória, você lê uma página sempre que tiver 5 minutos livres. Comece por qualquer livro e retome quando quiser, sem perder o ritmo.',
  },
  {
    id: 'faq-4',
    question: 'O conteúdo é todo digital?',
    answer:
      'Sim, acessível no celular, tablet ou computador, e você também pode imprimir se preferir.',
  },
  {
    id: 'faq-5',
    question: 'É bom para estudo em grupo?',
    answer:
      'Sim. Muitos leitores utilizam o material em células, grupos de estudo e turmas de Escola Bíblica.',
  },
  {
    id: 'faq-6',
    question: 'Por quanto tempo tenho acesso?',
    answer:
      'O acesso é vitalício. Você pode consultar as 66 páginas quando e quantas vezes quiser.',
  },
  {
    id: 'faq-7',
    question: 'E se eu não gostar do material?',
    answer:
      'Você tem 30 dias de garantia. Se sentir que o material não ajudou você, devolvemos 100% do valor investido.',
  },
];

export const OFFER_PLANS: Record<OfferPlan['id'], OfferPlan> = {
  simple: {
    id: 'simple',
    name: 'Oferta Simples',
    priceLabel: 'R$ 27,00',
    originalPriceLabel: 'R$ 67,00',
    savingsLabel: 'Você economiza R$ 40,00',
    checkoutOffCode: 'simple27',
  },
  medium: {
    id: 'medium',
    name: 'Oferta Intermediária com Bônus',
    priceLabel: 'R$ 32,00',
    originalPriceLabel: 'R$ 37,00',
    savingsLabel: 'Você economiza mais R$ 5,00',
    checkoutOffCode: 'medium32',
  },
  complete: {
    id: 'complete',
    name: 'Oferta Completa com Bônus',
    priceLabel: 'R$ 37,00',
    originalPriceLabel: 'R$ 97,00',
    savingsLabel: 'Você economiza R$ 60,00',
    checkoutOffCode: '9hwbgtr5',
  },
};
