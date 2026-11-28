import { ReasonItem } from '../utils/salesPageLogic';
import { ResilientImage } from './ResilientImage';

interface ReasonSectionProps {
  reason: ReasonItem;
}

export function ReasonSection({ reason }: ReasonSectionProps) {
  return (
    <section
      aria-labelledby={`reason-heading-${reason.id}`}
      className="mb-[54px] grid grid-cols-1 items-start gap-[24px] md:mb-[62px] md:grid-cols-[0.82fr_1fr] md:gap-[54px]"
    >
      <div className="w-full">
        <ResilientImage
          src={reason.imageSrc}
          alt={reason.imageAlt}
          loading={reason.id === 1 ? 'eager' : 'lazy'}
          fetchPriority={reason.id === 1 ? 'high' : 'auto'}
          width={700}
          height={700}
          className="block aspect-square w-full object-cover"
        />
      </div>

      <div>
        <h2
          id={`reason-heading-${reason.id}`}
          className="mb-[16px] text-[24px] font-semibold leading-[1.22] text-[#141414] md:mb-[18px] md:text-[29px]"
        >
          {reason.title}
        </h2>
        <p className="text-[16px] font-medium leading-[1.6] text-[#141414] md:text-[17px]">
          {reason.body}
        </p>
      </div>
    </section>
  );
}
