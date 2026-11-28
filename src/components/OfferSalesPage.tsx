import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Lock,
  Mail,
  Printer,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import {
  BONUSES,
  COMPARISON_ROWS,
  FAQ_ITEMS,
  HIGHLIGHT_CARDS,
  IDEAL_FOR_ITEMS,
  METHOD_STEPS,
  OFFER_BUNDLE_COMPLETE_IMAGE,
  OFFER_GUARANTEE_SEAL_IMAGE,
  OFFER_HERO_IMAGE,
  OFFER_PLANS,
  OFFER_SIMPLE_BOOK_IMAGE,
  SAMPLE_BOOKS,
  SIX_LAYERS,
  SampleBookPage,
  TESTIMONIALS,
} from '../utils/offerPageData';
import {
  buildExternalCheckoutUrl,
  formatCountdown,
  formatOfferDate,
} from '../utils/salesPageLogic';
import { trackMetaInitiateCheckout } from '../utils/metaPixel';
import { ModalMode, OfferCheckoutModal } from './OfferCheckoutModal';
import { ResilientImage } from './ResilientImage';
import { SampleBookCard } from './SampleBookCard';

interface OfferSalesPageProps {
  onBackToAdvertorial: () => void;
}

export function OfferSalesPage({ onBackToAdvertorial }: OfferSalesPageProps) {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<SampleBookPage | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode>({ type: 'closed' });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!selectedBook) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedBook(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedBook]);

  const todayFormatted = formatOfferDate(new Date());
  const timer = formatCountdown(secondsLeft);
  const searchString = typeof window !== 'undefined' ? window.location.search : '';
  const completeCheckoutUrl = buildExternalCheckoutUrl(
    'https://pay.wiapy.com/G-CKgJIMq2',
    searchString,
  );
  const simpleCheckoutUrl = buildExternalCheckoutUrl(
    'https://pay.wiapy.com/PrTLRe4hmr',
    searchString,
  );

  const handleCheckoutTrack = (plan: 'complete' | 'simple') => {
    const selectedPlan = OFFER_PLANS[plan];
    trackMetaInitiateCheckout({
      planId: plan,
      planName: selectedPlan.name,
      value: plan === 'complete' ? 37 : 27,
      currency: 'BRL',
    });
  };

  const renderHighlightIcon = (icon: string) => {
    switch (icon) {
      case 'book':
        return <BookOpen className="h-5 w-5 text-[#3f584a]" aria-hidden="true" />;
      case 'smartphone':
        return <Smartphone className="h-5 w-5 text-[#3f584a]" aria-hidden="true" />;
      case 'printer':
        return <Printer className="h-5 w-5 text-[#3f584a]" aria-hidden="true" />;
      default:
        return <Clock className="h-5 w-5 text-[#3f584a]" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="min-h-screen bg-[#f4f7f5] text-[#121f36]"
      style={{ fontFamily: '"DM Sans", ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* 1. Top Urgency Banner */}
      <div className="bg-[#3f584a] px-4 py-2.5 text-center text-[12px] font-semibold tracking-[0.06em] text-white">
        <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <span>
            OFERTA DISPONÍVEL SOMENTE HOJE{' '}
            <span className="font-bold text-[#e2b95b] tabular-nums">{todayFormatted}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>COMPRA 100% SEGURA</span>
          </span>
        </div>
      </div>

      {/* 2. Hero Section */}
      <section className="px-5 pt-12 pb-16 text-center md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[760px]">
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.14em] text-[#3f584a]">
            A JORNADA DAS 66 RAÍZES
          </p>

          <h1
            className="mx-auto max-w-[700px] text-balance text-[32px] font-bold leading-[1.15] text-[#121f36] md:text-[44px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            As raízes que faltavam para você{' '}
            <span className="text-[#c9983a]">realmente entender a Bíblia.</span>
          </h1>

          <div className="mx-auto my-8 max-w-[440px]">
            <ResilientImage
              src={OFFER_HERO_IMAGE.src}
              alt={OFFER_HERO_IMAGE.alt}
              loading="eager"
              fetchPriority="high"
              width={800}
              height={597}
              className="mx-auto block aspect-square w-full max-w-[420px] rounded-[12px] object-contain mix-blend-multiply"
            />
          </div>

          <p className="mx-auto max-w-[600px] text-[16px] leading-[1.65] text-[#535d6e] md:text-[18px]">
            O guia digital criado por um pastor com 18 anos de experiência para revelar o autor, a
            época, o contexto original, os temas e os símbolos de{' '}
            <strong className="font-bold text-[#121f36]">
              cada um dos 66 livros da Bíblia
            </strong>{' '}
            — o que a maioria dos cristãos nunca aprendeu a enxergar.
          </p>

          <div className="mt-7">
            <a
              href="#planos"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#e4ba5d] to-[#d09b38] px-8 py-4 text-[16px] font-bold text-[#121f36] shadow-md transition-transform duration-150 hover:scale-[1.01] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f584a]"
            >
              Quero garantir o acesso com desconto →
            </a>
          </div>

          <p className="mt-4 inline-flex items-center justify-center gap-2 text-[13px] font-medium text-[#535d6e]">
            <Mail className="h-4 w-4 text-[#535d6e]" aria-hidden="true" />
            <span>Você recebe tudo na hora, direto no seu e-mail</span>
          </p>

          <p className="mt-4 text-[14px] text-[#535d6e]">
            <strong className="font-bold text-[#121f36]">+1.000 leitores</strong> transformados
          </p>
        </div>
      </section>

      {/* 3. Inside the Material */}
      <section className="bg-white px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[1040px]">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            POR DENTRO DO MATERIAL
          </p>
          <h2
            className="mx-auto max-w-[740px] text-balance text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Cada página faz você descobrir a raiz por trás do texto que já leu mil vezes.
          </h2>
          <p className="mt-3 text-[15px] font-medium text-[#535d6e]">
            Veja alguns dos livros abordados (clique em qualquer página para ampliar)
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SAMPLE_BOOKS.map((book) => (
              <SampleBookCard key={book.id} book={book} onSelect={setSelectedBook} />
            ))}
          </div>

          <p className="mt-8 text-[14px] font-bold text-[#c9983a]">+ 61 livros, um por página</p>
        </div>
      </section>

      {/* 4. Material Benefits + Countdown Timer */}
      <section className="bg-[#f4f7f5] px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[920px]">
          <h2
            className="mx-auto max-w-[680px] text-balance text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Um material que vai muito além de uma leitura devocional comum.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHT_CARDS.map((card) => (
              <div
                key={card.id}
                className="flex flex-col items-start rounded-[12px] border border-[#e2e7e3] bg-white p-5 text-left shadow-xs"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#edf2ee]">
                  {renderHighlightIcon(card.icon)}
                </div>
                <h3 className="text-[15px] font-bold leading-snug text-[#121f36]">{card.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[14px] bg-[#3f584a] px-6 py-8 text-white shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e2b95b]">
              PREÇO PROMOCIONAL POR TEMPO LIMITADO
            </p>

            <div className="my-4 flex items-center justify-center gap-3">
              <div className="min-w-[82px] rounded-[8px] bg-white/10 px-4 py-2.5">
                <div className="text-[28px] font-bold leading-none tabular-nums">
                  {timer.minutes}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
                  Minutos
                </div>
              </div>
              <div className="min-w-[82px] rounded-[8px] bg-white/10 px-4 py-2.5">
                <div className="text-[28px] font-bold leading-none tabular-nums">
                  {timer.seconds}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
                  Segundos
                </div>
              </div>
            </div>

            <p className="text-[16px] text-white/95 md:text-[18px]">
              Aqui, você não aprende apenas <strong className="font-bold text-white">o que</strong>{' '}
              a Bíblia diz, mas <strong className="font-bold text-white">por que</strong> ela diz.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Ideal For Checklist */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[740px]">
          <h2
            className="mb-8 text-center text-balance text-[26px] font-bold leading-[1.2] text-[#121f36] md:text-[34px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Este material é ideal para você que deseja:
          </h2>

          <ul className="space-y-3">
            {IDEAL_FOR_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3.5 rounded-[10px] border border-[#e7ece8] bg-[#f9fbf9] px-5 py-4 text-[15px] font-medium text-[#121f36]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf2ee] text-[#3f584a]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Six Layers of Context */}
      <section className="bg-[#3f584a] px-5 py-16 text-white md:py-20">
        <div className="mx-auto max-w-[960px] text-center">
          <h2
            className="mx-auto max-w-[660px] text-balance text-[28px] font-bold leading-[1.2] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Seis camadas de contexto. Em cada uma das 66 páginas.
          </h2>
          <p className="mx-auto mt-3 max-w-[640px] text-[15px] leading-relaxed text-white/85 md:text-[16px]">
            A mesma estrutura comprovada em todas as páginas — os seis elementos que transformam
            textos antigos em verdades claras e conectadas.
          </p>
          <p className="mt-5 text-[17px] font-bold text-[#e2b95b] tabular-nums md:text-[18px]">
            66 Livros × 6 Camadas = 396 Descobertas
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
            {SIX_LAYERS.map((layer) => (
              <div
                key={layer.number}
                className="rounded-[12px] border border-white/15 bg-white/8 p-6"
              >
                <span className="text-[14px] font-bold text-[#e2b95b] tabular-nums">
                  {layer.number}
                </span>
                <h3
                  className="mt-2 text-[17px] font-bold text-white"
                  style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                >
                  {layer.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Method Steps */}
      <section className="bg-[#f4f7f5] px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[960px]">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            MÉTODO DE APLICAÇÃO
          </p>
          <h2
            className="text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Como aplicar o método no seu dia a dia
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {METHOD_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-[12px] border border-[#e2e7e3] bg-white p-6 shadow-xs"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c9983a] tabular-nums">
                  {step.step}
                </span>
                <h3 className="mt-2 text-[17px] font-bold text-[#121f36]">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#535d6e]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Comparison Table */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[920px]">
          <h2
            className="mx-auto mb-10 max-w-[700px] text-center text-balance text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Quatro formas de estudar a Bíblia. Só uma entrega as raízes.
          </h2>

          <div className="overflow-x-auto rounded-[12px] border border-[#e2e7e3] shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="bg-[#3f584a] text-white">
                  <th scope="col" className="px-5 py-4 font-semibold" />
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Planos de Leitura
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Bíblias de Estudo
                  </th>
                  <th
                    scope="col"
                    className="bg-[#d4a84f] px-5 py-4 font-bold text-[#121f36]"
                  >
                    Raízes da Fé
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7ece8]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="px-5 py-4 font-bold text-[#121f36]">
                      {row.criterion}
                    </th>
                    <td className="px-5 py-4 text-[#535d6e]">{row.readingPlans}</td>
                    <td className="px-5 py-4 text-[#535d6e]">{row.studyBibles}</td>
                    <td className="bg-[#fdf8ec] px-5 py-4 font-bold text-[#121f36]">
                      {row.raices}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. 3 Exclusive Bonuses */}
      <section className="bg-[#f4f7f5] px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[960px]">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            E NÃO PARA POR AÍ... TEM MAIS!
          </p>
          <h2
            className="text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Você também vai receber 3 bônus exclusivos
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 text-left md:grid-cols-3">
            {BONUSES.map((bonus) => (
              <div
                key={bonus.id}
                className="flex flex-col rounded-[14px] border border-[#e2e7e3] bg-white p-6 shadow-xs"
              >
                <div className="mx-auto mb-5 h-[220px] w-[165px]">
                  <ResilientImage
                    src={bonus.imageSrc}
                    alt={bonus.imageAlt}
                    width={440}
                    height={580}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#c9983a]">
                  {bonus.label}
                </span>
                <h3
                  className="mt-1.5 text-[18px] font-bold leading-snug text-[#121f36]"
                  style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                >
                  {bonus.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#535d6e]">
                  {bonus.description}
                </p>
                <p className="mt-4 text-[14px] font-bold text-[#121f36]">
                  <span className="mr-1.5 font-normal text-[#535d6e] line-through">
                    {bonus.originalPrice}
                  </span>
                  <span className="text-[#3f584a]">GRÁTIS</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Pricing Plans (#planos) */}
      <section id="planos" className="bg-white px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[920px]">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            ÚLTIMA OPORTUNIDADE — A OFERTA TERMINA HOJE
          </p>
          <h2
            className="text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Escolha a melhor oferta para você
          </h2>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 text-left md:grid-cols-2">
            {/* Oferta Completa */}
            <div className="relative flex flex-col rounded-[16px] border-2 border-[#3f584a] bg-white p-7 shadow-md">
              <span className="absolute -top-3.5 left-6 rounded-full bg-[#d4a84f] px-3.5 py-1 text-[12px] font-bold text-[#121f36] shadow-xs">
                ★ Mais vendido
              </span>

              <h3
                className="text-[20px] font-bold text-[#121f36]"
                style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
              >
                {OFFER_PLANS.complete.name}
              </h3>

              <div className="mx-auto my-6 h-[220px] w-full max-w-[360px]">
                <ResilientImage
                  src={OFFER_BUNDLE_COMPLETE_IMAGE.src}
                  alt={OFFER_BUNDLE_COMPLETE_IMAGE.alt}
                  width={720}
                  height={538}
                  className="h-full w-full object-contain brightness-[1.04] contrast-[1.04]"
                />
              </div>

              <ul className="mb-6 space-y-2.5 text-[14px]">
                <li className="flex items-start gap-2.5 font-medium text-[#121f36]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
                  <span>Raízes da Fé — A Jornada das 66 Raízes</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-[#121f36]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
                  <span>Bônus #1 — Guia de Estudo em Grupo</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-[#121f36]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
                  <span>Bônus #2 — Manual das Perguntas Difíceis da Fé</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-[#121f36]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
                  <span>Bônus #3 — Guia de Aplicação Diária</span>
                </li>
              </ul>

              <div className="mt-auto">
                <p className="text-[13px] text-[#535d6e] line-through tabular-nums">
                  de {OFFER_PLANS.complete.originalPriceLabel}
                </p>
                <p className="text-[36px] font-extrabold leading-tight text-[#121f36] tabular-nums">
                  {OFFER_PLANS.complete.priceLabel}
                </p>
                <p className="mb-5 text-[13px] font-semibold text-[#3f584a]">
                  {OFFER_PLANS.complete.savingsLabel}
                </p>

                <a
                  href={completeCheckoutUrl}
                  target="_blank"
                  rel="noopener"
                  onClick={() => handleCheckoutTrack('complete')}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-[#e4ba5d] to-[#d09b38] px-5 py-3.5 text-[15px] font-bold text-[#121f36] shadow-sm transition-transform duration-150 hover:scale-[1.01] hover:brightness-95"
                >
                  Quero a oferta completa →
                </a>
              </div>
            </div>

            {/* Oferta Simples */}
            <div className="flex flex-col rounded-[16px] border border-[#e2e7e3] bg-white p-7 shadow-sm">
              <h3
                className="text-[20px] font-bold text-[#121f36]"
                style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
              >
                {OFFER_PLANS.simple.name}
              </h3>

              <div className="mx-auto my-6 h-[220px] w-[200px]">
                <ResilientImage
                  src={OFFER_SIMPLE_BOOK_IMAGE.src}
                  alt={OFFER_SIMPLE_BOOK_IMAGE.alt}
                  width={720}
                  height={720}
                  className="h-full w-full object-contain brightness-[1.06] contrast-[1.06]"
                />
              </div>

              <ul className="mb-6 space-y-2.5 text-[14px]">
                <li className="flex items-start gap-2.5 font-medium text-[#121f36]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
                  <span>Raízes da Fé — A Jornada das 66 Raízes (e-book completo)</span>
                </li>
                <li className="flex items-start gap-2.5 text-[#9ca3af] line-through">
                  <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bônus #1 — Guia de Estudo em Grupo</span>
                </li>
                <li className="flex items-start gap-2.5 text-[#9ca3af] line-through">
                  <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bônus #2 — Manual das Perguntas Difíceis da Fé</span>
                </li>
                <li className="flex items-start gap-2.5 text-[#9ca3af] line-through">
                  <X className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Bônus #3 — Guia de Aplicação Diária</span>
                </li>
              </ul>

              <div className="mt-auto">
                <p className="text-[13px] text-[#535d6e] line-through tabular-nums">
                  de {OFFER_PLANS.simple.originalPriceLabel}
                </p>
                <p className="text-[36px] font-extrabold leading-tight text-[#121f36] tabular-nums">
                  {OFFER_PLANS.simple.priceLabel}
                </p>
                <p className="mb-5 text-[13px] font-semibold text-[#3f584a]">
                  {OFFER_PLANS.simple.savingsLabel}
                </p>

                <a
                  href={simpleCheckoutUrl}
                  target="_blank"
                  rel="noopener"
                  onClick={() => handleCheckoutTrack('simple')}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-[#3f584a] bg-white px-5 py-3.5 text-[15px] font-bold text-[#121f36] transition-colors hover:bg-[#f4f7f5]"
                >
                  Quero a oferta simples →
                </a>
              </div>
            </div>
          </div>

          <p className="mt-6 text-[13px] font-medium text-[#535d6e]">
            92% das pessoas escolhem a Oferta Completa
          </p>
        </div>
      </section>

      {/* 11. 30-Day Guarantee */}
      <section className="bg-[#f4f7f5] px-5 py-14">
        <div className="mx-auto flex max-w-[740px] flex-col items-center gap-6 rounded-[16px] border border-[#e2e7e3] bg-white p-7 text-center shadow-sm sm:flex-row sm:text-left md:p-9">
          <div className="h-[120px] w-[120px] shrink-0">
            <ResilientImage
              src={OFFER_GUARANTEE_SEAL_IMAGE.src}
              alt={OFFER_GUARANTEE_SEAL_IMAGE.alt}
              width={320}
              height={320}
              className="h-full w-full object-contain brightness-[1.04] contrast-[1.04]"
            />
          </div>
          <div>
            <h2
              className="text-[22px] font-bold text-[#121f36] md:text-[24px]"
              style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
            >
              Garantia incondicional de 30 dias
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#535d6e]">
              Você tem 30 dias para testar o método Raízes da Fé. Se por algum motivo perceber que
              não é para você, devolvemos integralmente o seu investimento, sem perguntas.
            </p>
          </div>
        </div>
      </section>

      {/* 12. Testimonials */}
      <section className="bg-white px-5 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[960px]">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            LEITORES QUE JÁ TRANSFORMARAM O ESTUDO
          </p>
          <h2
            className="text-[28px] font-bold leading-[1.2] text-[#121f36] md:text-[36px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Veja o que dizem nossos leitores
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 text-left md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col rounded-[14px] border border-[#e2e7e3] bg-[#f9fbf9] p-6"
              >
                <div className="mb-3 flex items-center gap-1 text-[#d4a84f]" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="flex-1 text-[14px] leading-relaxed text-[#121f36]">{t.quote}</p>
                <footer className="mt-5 border-t border-[#e2e7e3] pt-3">
                  <p className="text-[14px] font-bold text-[#121f36]">{t.name}</p>
                  <p className="text-[12px] text-[#535d6e]">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ Accordion */}
      <section className="bg-[#f4f7f5] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-[740px]">
          <h2
            className="mb-8 text-center text-[28px] font-bold text-[#121f36] md:text-[34px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Perguntas Frequentes
          </h2>

          <div className="divide-y divide-[#e2e7e3] rounded-[14px] border border-[#e2e7e3] bg-white px-6 shadow-xs">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-[15px] font-bold text-[#121f36] hover:text-[#3f584a] md:text-[16px]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#535d6e] transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen ? (
                    <div className="pb-5 text-[14px] leading-relaxed text-[#535d6e]">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Bottom CTA + Footer */}
      <section className="bg-[#3f584a] px-5 py-14 text-center text-white">
        <div className="mx-auto max-w-[680px]">
          <h2
            className="text-balance text-[26px] font-bold leading-snug md:text-[32px]"
            style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
          >
            Comece sua jornada pelas 66 Raízes hoje mesmo.
          </h2>
          <div className="mt-6">
            <a
              href="#planos"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#e4ba5d] to-[#d09b38] px-8 py-4 text-[16px] font-bold text-[#121f36] shadow-md transition-transform duration-150 hover:scale-[1.01] hover:brightness-95"
            >
              Quero garantir minha vaga agora →
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#2c3f34] px-5 py-6 text-center text-[13px] text-white/80">
        <p>Raízes da Fé · A Jornada das 66 Raízes</p>
        <button
          type="button"
          onClick={onBackToAdvertorial}
          className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Voltar para as 5 razões</span>
        </button>
      </footer>

      {/* Sample Book Zoom Lightbox */}
      {selectedBook ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedBook(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-book-title"
            className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[12px] border-2 border-[#dcd6c8] bg-[#fdfaf3] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedBook(null)}
              aria-label="Fechar prévia"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-neutral-600 shadow-xs hover:text-neutral-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="mb-2 flex items-center justify-between pr-10 text-[11px] font-bold uppercase tracking-wider text-[#535d6e]">
              <span>{selectedBook.bookNumber}</span>
              <span>{selectedBook.authorLine}</span>
            </div>

            <h3
              id="sample-book-title"
              className="text-[28px] font-extrabold text-[#121f36]"
              style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
            >
              {selectedBook.title}
            </h3>
            <p className="mt-1 text-[14px] font-medium text-[#535d6e]">
              {selectedBook.subtitle}
            </p>

            <div className="mt-4 space-y-3 text-[13px]">
              <div className="rounded-[8px] bg-white p-3.5 ring-1 ring-black/5">
                <p className="mb-1.5 text-[11px] font-bold uppercase text-[#121f36]">
                  Temas Centrais
                </p>
                <ul className="space-y-1 text-[#535d6e]">
                  {selectedBook.centralThemes.map((theme) => (
                    <li key={theme}>• {theme}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] bg-white p-3.5 ring-1 ring-black/5">
                <p className="mb-1.5 text-[11px] font-bold uppercase text-[#121f36]">
                  Personagens-Chave
                </p>
                <ul className="space-y-1 text-[#535d6e]">
                  {selectedBook.keyCharacters.map((char) => (
                    <li key={char.name}>
                      <strong className="text-[#121f36]">{char.name}:</strong> {char.role}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[8px] bg-white p-3.5 ring-1 ring-black/5">
                <p className="mb-1 text-[11px] font-bold uppercase text-[#121f36]">
                  Versículo-Chave ({selectedBook.keyVerseRef})
                </p>
                <p className="italic text-[#121f36]">{selectedBook.keyVerse}</p>
              </div>

              <div className="rounded-[8px] bg-white p-3.5 ring-1 ring-black/5">
                <p className="mb-1.5 text-[11px] font-bold uppercase text-[#121f36]">
                  Simbolismo e Imagens
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {selectedBook.symbolism.map((sym) => (
                    <div key={sym.title} className="rounded-[6px] bg-[#f4f7f5] p-2.5">
                      <p className="font-bold text-[#121f36]">{sym.title}</p>
                      <p className="mt-0.5 text-[12px] text-[#535d6e]">{sym.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[8px] bg-white p-3.5 ring-1 ring-black/5">
                <p className="mb-1 text-[11px] font-bold uppercase text-[#121f36]">
                  Público Original e Linha do Tempo
                </p>
                <p className="text-[#535d6e]">{selectedBook.originalAudience}</p>
                <p className="mt-1.5 text-[12px] font-semibold text-[#3f584a]">
                  {selectedBook.timeline.join(' · ')}
                </p>
              </div>

              <div
                className="rounded-[8px] p-3.5 text-white"
                style={{ backgroundColor: selectedBook.accentColor }}
              >
                <p className="text-[11px] font-bold uppercase tracking-wide">
                  Aplicação Prática
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/95">
                  {selectedBook.practicalApplication}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <OfferCheckoutModal
        mode={modalMode}
        onClose={() => setModalMode({ type: 'closed' })}
        onSelectPlan={(plan) => setModalMode({ type: 'checkout', plan })}
      />
    </div>
  );
}
