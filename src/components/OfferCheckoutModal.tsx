import { FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, ExternalLink, Sparkles, X } from 'lucide-react';
import { OFFER_PLANS, OfferPlan } from '../utils/offerPageData';
import { buildHotmartCheckoutUrl, validateAccessForm } from '../utils/salesPageLogic';

export type ModalMode =
  | { type: 'closed' }
  | { type: 'upsell' }
  | { type: 'checkout'; plan: OfferPlan };

interface OfferCheckoutModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSelectPlan: (plan: OfferPlan) => void;
}

export function OfferCheckoutModal({
  mode,
  onClose,
  onSelectPlan,
}: OfferCheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setErrors({});
    setIsSubmitted(false);
  }, [mode]);

  useEffect(() => {
    if (mode.type === 'closed') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode.type, onClose]);

  if (mode.type === 'closed') {
    return null;
  }

  const search = typeof window !== 'undefined' ? window.location.search : '';

  if (mode.type === 'upsell') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        role="presentation"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upsell-modal-title"
          className="relative w-full max-w-[460px] rounded-[16px] border border-[#dcd6c8] bg-white p-6 text-center shadow-2xl md:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#c9983a]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            OFERTA EXCLUSIVA
          </span>

          <h3
            id="upsell-modal-title"
            className="mt-2 text-[22px] font-bold leading-tight text-[#121f36]"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Leve a oferta intermediária por apenas {OFFER_PLANS.medium.priceLabel}
          </h3>
          <p className="mt-1 text-[14px] text-[#535d6e] line-through">
            de {OFFER_PLANS.complete.priceLabel}
          </p>

          <ul className="my-5 space-y-2.5 rounded-[10px] bg-[#f4f7f5] p-4 text-left text-[14px] font-medium text-[#121f36]">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
              <span>Raízes da Fé — A Jornada das 66 Raízes</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
              <span>Bônus #1 — Guia de Estudo em Grupo</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
              <span>Bônus #2 — Manual das Perguntas Difíceis da Fé</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3f584a]" aria-hidden="true" />
              <span>Bônus #3 — Guia de Aplicação Diária</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => onSelectPlan(OFFER_PLANS.medium)}
            className="w-full cursor-pointer rounded-full bg-[#d4a84f] px-5 py-3.5 text-[15px] font-bold text-[#121f36] shadow-sm transition-colors hover:bg-[#c5973b]"
          >
            Quero a oferta intermediária por {OFFER_PLANS.medium.priceLabel} →
          </button>

          <button
            type="button"
            onClick={() => onSelectPlan(OFFER_PLANS.simple)}
            className="mt-3 w-full cursor-pointer py-2 text-[13px] font-medium text-[#535d6e] underline-offset-4 hover:text-[#121f36] hover:underline"
          >
            Prefiro a oferta simples por {OFFER_PLANS.simple.priceLabel}
          </button>
        </div>
      </div>
    );
  }

  const plan = mode.plan;
  const hotmartUrl = buildHotmartCheckoutUrl(plan.checkoutOffCode, search);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateAccessForm({ fullName, email });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        className="relative w-full max-w-[460px] rounded-[16px] bg-white p-6 shadow-2xl md:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {isSubmitted ? (
          <div className="py-2 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#3f584a]" aria-hidden="true" />
            <h3
              id="checkout-modal-title"
              className="mb-2 text-[22px] font-bold text-[#121f36]"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Pedido reservado com sucesso
            </h3>
            <p className="mb-5 text-[14px] leading-relaxed text-[#535d6e]">
              Obrigado, <strong className="text-[#121f36]">{fullName.trim()}</strong>. Sua escolha{' '}
              <strong className="text-[#121f36]">
                {plan.name} ({plan.priceLabel})
              </strong>{' '}
              foi registrada para <strong className="text-[#121f36]">{email.trim()}</strong>.
            </p>
            <a
              href={hotmartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4a84f] px-5 py-3.5 text-[15px] font-bold text-[#121f36] transition-colors hover:bg-[#c5973b]"
            >
              <span>Finalizar compra segura</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full cursor-pointer py-2 text-[13px] font-medium text-[#535d6e] hover:text-[#121f36]"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#c9983a]">
              COMPRA 100% SEGURA · ACESSO IMEDIATO
            </p>
            <h3
              id="checkout-modal-title"
              className="mt-1 text-[21px] font-bold text-[#121f36]"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {plan.name}
            </h3>
            <div className="mt-2 mb-5 flex items-baseline gap-2.5 border-b border-neutral-200 pb-4">
              <span className="text-[26px] font-extrabold text-[#121f36] tabular-nums">
                {plan.priceLabel}
              </span>
              <span className="text-[14px] text-[#535d6e] line-through tabular-nums">
                {plan.originalPriceLabel}
              </span>
              <span className="text-[13px] font-semibold text-[#3f584a]">{plan.savingsLabel}</span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-[13px] font-semibold text-[#121f36]"
                >
                  Nome completo
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="Ex.: Maria Silva"
                  className="w-full rounded-[8px] border border-neutral-300 px-3.5 py-2.5 text-[15px] text-[#121f36] focus:border-[#3f584a] focus:outline-none"
                />
                {errors.fullName ? (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-[#c93b2b]">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-[13px] font-semibold text-[#121f36]"
                >
                  E-mail para receber o acesso
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="seuemail@exemplo.com"
                  className="w-full rounded-[8px] border border-neutral-300 px-3.5 py-2.5 text-[15px] text-[#121f36] focus:border-[#3f584a] focus:outline-none"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-[#c93b2b]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#d4a84f] px-5 py-3.5 text-[15px] font-bold text-[#121f36] transition-colors hover:bg-[#c5973b]"
              >
                Confirmar e receber acesso →
              </button>
            </form>

            <div className="mt-4 text-center">
              <a
                href={hotmartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3f584a] underline-offset-4 hover:underline"
              >
                <span>Ir direto para o checkout da Hotmart</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
