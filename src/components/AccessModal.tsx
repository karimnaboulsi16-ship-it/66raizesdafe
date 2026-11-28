import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import {
  OFFER_BASE_URL,
  OFFER_COVER_IMAGE,
  buildOfferUrl,
  validateAccessForm,
} from '../utils/salesPageLogic';
import { ResilientImage } from './ResilientImage';

interface AccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AccessModal({ isOpen, onClose }: AccessModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const offerUrl = buildOfferUrl(
    OFFER_BASE_URL,
    typeof window !== 'undefined' ? window.location.search : '',
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateAccessForm({ fullName, email });
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-modal-title"
        className="relative w-full max-w-[480px] rounded-[6px] bg-white p-6 shadow-xl md:p-8"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar janela"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b36]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {isSubmitted ? (
          <div className="py-2 text-center">
            <CheckCircle2
              className="mx-auto mb-3 h-12 w-12 text-[#0f6b36]"
              aria-hidden="true"
            />
            <h3
              id="access-modal-title"
              className="mb-2 text-[22px] font-semibold leading-snug text-[#141414]"
            >
              Acesso reservado com sucesso
            </h3>
            <p className="mb-5 text-[15px] font-medium leading-[1.6] text-neutral-700">
              Obrigado, <span className="font-semibold text-[#141414]">{fullName.trim()}</span>.
              Preparamos o seu acesso a{' '}
              <span className="font-semibold">Raízes da Fé — A Jornada das 66 Raízes</span> para{' '}
              <span className="font-semibold">{email.trim()}</span>.
            </p>

            <a
              href={offerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#0f6b36] px-4 py-3.5 text-[15px] font-bold text-[#f8fafc] transition-colors hover:bg-[#0c562b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b36]"
            >
              <span>CONTINUAR PARA A PÁGINA DE ACESSO</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                handleClose();
              }}
              className="mt-3 w-full cursor-pointer py-2 text-[14px] font-medium text-neutral-600 hover:text-[#141414]"
            >
              Voltar para o guia
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-5 flex items-center gap-4 border-b border-neutral-200 pb-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden">
                <ResilientImage
                  src={OFFER_COVER_IMAGE.src}
                  alt={OFFER_COVER_IMAGE.alt}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="pr-6">
                <p className="text-[12px] font-bold uppercase tracking-wide text-[#c93b2b]">
                  Oferta especial disponível
                </p>
                <h3
                  id="access-modal-title"
                  className="text-[19px] font-semibold leading-tight text-[#141414]"
                >
                  Raízes da Fé — A Jornada das 66 Raízes
                </h3>
                <p className="mt-1 text-[13px] font-medium text-neutral-600">
                  66 páginas digitais · Acesso imediato
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="access-full-name"
                  className="mb-1.5 block text-[14px] font-semibold text-[#141414]"
                >
                  Nome completo
                </label>
                <input
                  id="access-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  placeholder="Ex.: Maria Silva"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full rounded-[4px] border border-neutral-300 px-3.5 py-2.5 text-[15px] text-[#141414] placeholder:text-neutral-400 focus:border-[#0f6b36] focus:outline-none"
                />
                {errors.fullName ? (
                  <p role="alert" className="mt-1 text-[13px] font-medium text-[#c93b2b]">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="access-email"
                  className="mb-1.5 block text-[14px] font-semibold text-[#141414]"
                >
                  E-mail
                </label>
                <input
                  id="access-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="seuemail@exemplo.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-[4px] border border-neutral-300 px-3.5 py-2.5 text-[15px] text-[#141414] placeholder:text-neutral-400 focus:border-[#0f6b36] focus:outline-none"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1 text-[13px] font-medium text-[#c93b2b]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-[4px] bg-[#0f6b36] px-4 py-3.5 text-[15px] font-bold text-[#f8fafc] transition-colors hover:bg-[#0c562b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b36]"
              >
                CONFIRMAR ACESSO ÀS 66 RAÍZES
              </button>
            </form>

            <div className="mt-4 border-t border-neutral-200 pt-3 text-center">
              <a
                href={offerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f6b36] underline-offset-4 hover:underline"
              >
                <span>Ir diretamente para a página oficial da oferta</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
