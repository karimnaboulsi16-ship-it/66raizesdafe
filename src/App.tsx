import { Suspense, lazy, useEffect, useState } from 'react';
import { ReasonSection } from './components/ReasonSection';
import { SaleSection } from './components/SaleSection';
import { ensureMetaFbqReady } from './utils/metaPixel';
import { REASONS_DATA } from './utils/salesPageLogic';

const loadOfferSalesPage = () => import('./components/OfferSalesPage');
const OfferSalesPage = lazy(() =>
  loadOfferSalesPage().then((module) => ({ default: module.OfferSalesPage })),
);

type PageView = 'advertorial' | 'offer';

function getInitialView(): PageView {
  if (typeof window === 'undefined') return 'advertorial';
  const params = new URLSearchParams(window.location.search);
  return params.get('vista') === 'oferta' ? 'offer' : 'advertorial';
}

export default function App() {
  const [view, setView] = useState<PageView>(getInitialView);

  useEffect(() => {
    const onPopState = () => {
      setView(getInitialView());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      if (typeof (window as Window & { fbq?: unknown }).fbq !== 'function') {
        ensureMetaFbqReady(true);
      }
    }, 2500);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    document.title =
      view === 'offer'
        ? 'Raízes da Fé — A Jornada das 66 Raízes'
        : '5 razões para estudar a Bíblia com Raízes da Fé';
  }, [view]);

  useEffect(() => {
    if (view !== 'advertorial') return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(() => {
        void loadOfferSalesPage();
      }, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => {
      void loadOfferSalesPage();
    }, 900);
    return () => window.clearTimeout(timer);
  }, [view]);

  const navigateTo = (nextView: PageView) => {
    setView(nextView);
    const url = new URL(window.location.href);
    if (nextView === 'offer') {
      url.searchParams.set('vista', 'oferta');
    } else {
      url.searchParams.delete('vista');
    }
    window.history.pushState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (view === 'offer') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f4f7f5]" />}>
        <OfferSalesPage onBackToAdvertorial={() => navigateTo('advertorial')} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <main className="mx-auto max-w-[820px] px-5 pt-[48px] pb-[32px] md:px-0 md:pt-[86px]">
        <header className="mb-[54px] text-center md:mb-[78px]">
          <h1 className="mx-auto mb-[22px] text-balance text-[28px] font-semibold leading-[1.2] text-[#141414] md:text-[46px] md:leading-[1.19]">
            5 razões pelas quais este guia de 66 páginas está transformando a maneira como milhares
            de cristãos leem as Escrituras
          </h1>
          <p className="mx-auto max-w-[740px] text-[16px] font-medium leading-[1.6] text-[#141414] md:text-[17px]">
            Descubra as cinco razões pelas quais milhares de cristãos estão deixando a confusão para
            trás, compreendendo de verdade a Palavra de Deus e vivendo as Escrituras de uma forma
            totalmente nova com Raízes da Fé — A Jornada das 66 Raízes.
          </p>
        </header>

        {REASONS_DATA.map((reason) => (
          <ReasonSection key={reason.id} reason={reason} />
        ))}

        <SaleSection
          onOpenAccessModal={() => navigateTo('offer')}
          onPreloadOffer={() => void loadOfferSalesPage()}
        />
      </main>

      <footer className="px-5 pt-[16px] pb-[26px] text-center text-[12px] font-medium text-[#64748b]">
        Raízes da Fé — Todos os direitos reservados 2026
      </footer>
    </div>
  );
}
