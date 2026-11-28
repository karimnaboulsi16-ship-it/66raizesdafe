import { OFFER_COVER_IMAGE, OFFER_FEATURES } from '../utils/salesPageLogic';
import { ResilientImage } from './ResilientImage';

interface SaleSectionProps {
  onOpenAccessModal: () => void;
  onPreloadOffer?: () => void;
}

export function SaleSection({ onOpenAccessModal, onPreloadOffer }: SaleSectionProps) {
  return (
    <section
      aria-labelledby="sale-heading"
      className="mt-[10px] border-t border-[#d4d4d4] pt-[46px] text-center"
    >
      <h2
        id="sale-heading"
        className="mx-auto mb-[18px] max-w-[740px] text-balance text-[26px] font-semibold leading-[1.22] text-[#141414] md:text-[29px]"
      >
        Tenha as 66 Raízes ao seu lado toda vez que abrir a Bíblia
      </h2>

      <p className="mx-auto mb-[18px] max-w-[720px] text-[16px] font-medium leading-[1.6] text-[#141414] md:text-[17px]">
        Raízes da Fé — A Jornada das 66 Raízes reúne, em um único recurso, o contexto essencial de
        cada livro da Bíblia para ajudar você a compreender melhor o que está lendo, antes mesmo de
        começar a leitura.
      </p>

      <p className="mx-auto mb-[28px] max-w-[720px] text-[16px] font-medium leading-[1.6] text-[#141414] md:text-[17px]">
        Uma página para cada livro. Tudo organizado de forma simples, clara e fácil de consultar.
      </p>

      <div className="mx-auto mb-[26px] w-full max-w-[400px]">
        <ResilientImage
          src={OFFER_COVER_IMAGE.src}
          alt={OFFER_COVER_IMAGE.alt}
          width={720}
          height={720}
          className="mx-auto block aspect-square w-full max-w-[400px] object-contain brightness-[1.06] contrast-[1.06]"
        />
      </div>

      <ul className="mx-auto mb-[28px] w-fit max-w-full list-none p-0 text-left">
        {OFFER_FEATURES.map((feature) => (
          <li
            key={feature.text}
            className="my-[10px] text-[16px] font-normal leading-[1.55] text-[#141414] md:text-[18px]"
          >
            <span aria-hidden="true" className="mr-1.5">
              {feature.icon}
            </span>
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>

      <p className="mb-[18px] text-[19px] font-bold leading-[1.35] text-[#c93b2b] md:text-[20px]">
        Oferta especial disponível nesta página
      </p>

      <p className="mx-auto mb-[26px] max-w-[780px] text-balance text-[16px] font-medium leading-[1.6] text-[#141414] md:text-[17px]">
        Junte-se a <span className="tabular-nums">9.846</span> cristãos que estão descobrindo o
        contexto por trás de cada livro da Bíblia e comece a reconhecer as revelações que Deus tem
        para a sua vida.
      </p>

      <button
        type="button"
        onClick={onOpenAccessModal}
        onMouseEnter={onPreloadOffer}
        onFocus={onPreloadOffer}
        onTouchStart={onPreloadOffer}
        className="block w-full cursor-pointer rounded-[4px] bg-[#0f6b36] px-[18px] py-[15px] text-center text-[16px] font-bold leading-[1.5] text-[#f8fafc] transition-colors duration-150 hover:bg-[#0c562b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6b36] md:text-[17px]"
      >
        QUERO ACESSAR AS 66 RAÍZES AGORA
      </button>

      <p className="mt-[13px] text-[15px] font-semibold leading-[1.4] text-[#141414]">
        Acesse Raízes da Fé — A Jornada das 66 Raízes
      </p>
    </section>
  );
}
