export interface ReasonItem {
  id: number;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FeatureBullet {
  icon: string;
  text: string;
}

export interface AccessFormInput {
  fullName: string;
  email: string;
}

export interface AccessFormValidationResult {
  isValid: boolean;
  errors: {
    fullName?: string;
    email?: string;
  };
}

export const REASONS_DATA: ReasonItem[] = [
  {
    id: 1,
    title: '1. Cada livro da Bíblia tem a sua própria página dedicada',
    body: 'Esqueça ter que revisar anotações intermináveis ou se perder em tantos comentários. Este guia traz uma página cuidadosamente organizada para cada um dos 66 livros da Bíblia. Você encontrará exatamente o que precisa: quem escreveu, quando foi escrito e por que isso importa, tudo em um formato claro e fácil de ler. Seja estudando Gênesis ou Apocalipse, você nunca mais se sentirá perdido.',
    imageSrc: '/src/assets/images/book_hand_closed_pt.webp',
    imageAlt:
      'Mão segurando o guia Raízes da Fé fechado, com capa marrom caramelo e uma cruz gravada',
  },
  {
    id: 2,
    title:
      '2. Mostra quem escreveu, os temas principais e o que estava acontecendo no mundo',
    body: 'O contexto muda tudo. Cada página revela quem escreveu cada livro e o propósito específico que Deus tinha para aquela mensagem. Você também descobrirá os temas principais e o contexto histórico, entendendo o que realmente estava acontecendo no mundo quando aquelas palavras foram escritas. Compreender o «porquê» e o «quando» por trás das Escrituras transforma a leitura em revelação. Finalmente você poderá conectar o texto antigo à verdade eterna, descobrindo um novo significado e propósito em cada passagem.',
    imageSrc: '/src/assets/images/book_hand_mateus_pt.webp',
    imageAlt:
      'Mão segurando o guia Raízes da Fé aberto na página dedicada ao Evangelho de Mateus',
  },
  {
    id: 3,
    title: '3. Aplicação prática para a sua vida hoje',
    body: 'É aqui que acontece a transformação. No final de cada página, você encontrará maneiras práticas de aplicar a Palavra de Deus na sua vida a partir de hoje. Nada de conselhos espirituais vagos. São passos reais e concretos que você pode colocar em prática hoje mesmo. Este guia não ajuda apenas a ler a Bíblia. Ele ajuda você a vivê-la. A fé se transforma em ação. O conhecimento se transforma em sabedoria. As Escrituras se tornam uma fonte de transformação.',
    imageSrc: '/src/assets/images/book_desk_eclesiastes_pt.webp',
    imageAlt:
      'Guia Raízes da Fé aberto na página de Eclesiastes sobre uma mesa de madeira, ao lado de uma Bíblia e um marca-texto',
  },
  {
    id: 4,
    title: '4. Criado para oferecer clareza e consistência em cada página',
    body: 'Cada página segue a mesma estrutura clara e cuidadosamente planejada. Sem formatos confusos. Sem excesso de informações. Apenas um design limpo e consistente que conduz você pelas Escrituras com confiança. Seja dando os primeiros passos na fé ou caminhando com Deus há décadas, este guia acompanha você de onde está e ajuda no seu crescimento: um capítulo, um livro e uma verdade de cada vez. É, sem dúvida, o caderno de estudo bíblico mais claro que você vai usar.',
    imageSrc: '/src/assets/images/book_cover_blanket_pt.webp',
    imageAlt: 'Capa do guia Raízes da Fé apoiada sobre uma manta branca',
  },
  {
    id: 5,
    title: '5. A ferramenta que todo cristão comprometido precisa',
    body: 'Pare de apenas passar os olhos e comece a compreender de verdade. Este não é mais um caderno que vai acabar juntando poeira na estante. É o guia que acompanha você e revela sabedoria, clareza e aplicações para a vida em cada livro da Bíblia. Milhares de cristãos já o utilizam para aprofundar seu relacionamento com Deus e o consideram o recurso de estudo bíblico mais claro e útil que já encontraram. Ele transformou completamente a maneira como leem as Escrituras.',
    imageSrc: '/src/assets/images/book_detail_symbolism_pt.webp',
    imageAlt:
      'Detalhe de uma página interna de Raízes da Fé com a seção Simbolismo e Imagens',
  },
];

export const OFFER_COVER_IMAGE = {
  src: '/src/assets/images/book_cover_isolated_pt.webp',
  alt: 'Guia Raízes da Fé, com capa marrom e o título A Jornada das 66 Raízes, sobre fundo branco',
};

export const OFFER_FEATURES: FeatureBullet[] = [
  { icon: '✝️', text: '66 páginas — uma para cada livro da Bíblia' },
  { icon: '📖', text: 'Autor, época, contexto histórico e temas principais' },
  { icon: '🔎', text: 'Simbolismos e elementos importantes para observar durante a leitura' },
  { icon: '🙏', text: 'Aplicações práticas para levar a mensagem bíblica ao seu dia a dia' },
  { icon: '📱', text: 'Acesso digital para consultar no celular, tablet ou computador' },
];

export const OFFER_BASE_URL = 'https://lasraicesdelafe.lovable.app/';
export const HOTMART_BASE_URL = 'https://pay.hotmart.com/B107669812C';

const TRACKING_KEYS = [
  'utm_source',
  'utm_campaign',
  'utm_medium',
  'utm_content',
  'utm_term',
  'xcod',
  'sck',
] as const;

export function buildOfferUrl(baseUrl: string, searchString: string): string {
  const target = new URL(baseUrl);
  const incoming = new URLSearchParams(
    searchString.startsWith('?') ? searchString.slice(1) : searchString,
  );

  for (const key of TRACKING_KEYS) {
    const value = incoming.get(key);
    if (key === 'utm_source') {
      target.searchParams.set(key, value && value.trim().length > 0 ? value.trim() : 'organic');
    } else {
      target.searchParams.set(key, value ? value.trim() : '');
    }
  }

  return target.toString();
}

export function buildHotmartCheckoutUrl(offCode: string, searchString: string): string {
  const target = new URL(HOTMART_BASE_URL);
  target.searchParams.set('off', offCode);
  target.searchParams.set('checkoutMode', '10');
  const incoming = new URLSearchParams(
    searchString.startsWith('?') ? searchString.slice(1) : searchString,
  );

  for (const key of TRACKING_KEYS) {
    const value = incoming.get(key);
    if (key === 'utm_source') {
      target.searchParams.set(key, value && value.trim().length > 0 ? value.trim() : 'organic');
    } else {
      target.searchParams.set(key, value ? value.trim() : '');
    }
  }

  return target.toString();
}

export function buildExternalCheckoutUrl(baseUrl: string, searchString: string): string {
  const target = new URL(baseUrl);
  const incoming = new URLSearchParams(
    searchString.startsWith('?') ? searchString.slice(1) : searchString,
  );

  incoming.forEach((value, key) => {
    if (key === 'vista') return;
    if (value && value !== 'null' && value !== 'undefined' && !target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  });

  return target.toString();
}

export function formatOfferDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function formatCountdown(totalSeconds: number): { minutes: string; seconds: string } {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return {
    minutes: String(mins).padStart(2, '0'),
    seconds: String(secs).padStart(2, '0'),
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAccessForm(input: AccessFormInput): AccessFormValidationResult {
  const errors: AccessFormValidationResult['errors'] = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Por favor, informe seu nome completo.';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Por favor, informe um e-mail válido.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
