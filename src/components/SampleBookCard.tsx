import { SampleBookPage } from '../utils/offerPageData';

interface SampleBookCardProps {
  book: SampleBookPage;
  onSelect: (book: SampleBookPage) => void;
}

export function SampleBookCard({ book, onSelect }: SampleBookCardProps) {
  return (
    <figure className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => onSelect(book)}
        aria-label={`Ver página de exemplo de ${book.sectionLabel}`}
        className="group w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#dcd6c8] bg-[#fdfaf3] p-2.5 text-left shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f584a]"
      >
        <div
          className="border p-2"
          style={{ borderColor: `${book.accentColor}55` }}
        >
          <div className="mb-1.5 flex items-center justify-between gap-1 text-[7px] font-bold uppercase tracking-wider text-[#535d6e]">
            <span className="truncate">{book.bookNumber}</span>
            <span className="shrink-0">{book.authorLine}</span>
          </div>

          <div className="mb-1.5 border-y border-[#121f36]/15 py-1 text-center">
            <div
              className="text-[15px] font-extrabold tracking-tight"
              style={{ color: '#121f36', fontFamily: 'Poppins, sans-serif' }}
            >
              {book.title}
            </div>
            <p className="mt-0.5 line-clamp-2 text-[7px] font-medium leading-tight text-[#535d6e]">
              {book.subtitle}
            </p>
          </div>

          <div className="mb-1.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-[2px] bg-white p-1.5 ring-1 ring-black/5">
              <p className="mb-0.5 text-[6px] font-bold uppercase text-[#121f36]">
                Temas Centrais
              </p>
              <p className="line-clamp-3 text-[6px] leading-[1.3] text-[#535d6e]">
                {book.centralThemes[0]}
              </p>
            </div>
            <div className="rounded-[2px] bg-white p-1.5 ring-1 ring-black/5">
              <p className="mb-0.5 text-[6px] font-bold uppercase text-[#121f36]">
                Versículo-Chave
              </p>
              <p className="line-clamp-3 text-[6px] italic leading-[1.3] text-[#535d6e]">
                {book.keyVerse}
              </p>
            </div>
          </div>

          <div className="mb-1.5 rounded-[2px] bg-white p-1.5 ring-1 ring-black/5">
            <p className="mb-1 text-[6px] font-bold uppercase text-[#121f36]">
              Simbolismo e Imagens
            </p>
            <div className="grid grid-cols-3 gap-1">
              {book.symbolism.map((item) => (
                <div key={item.title} className="rounded-[2px] bg-[#f4f7f5] p-1">
                  <p className="truncate text-[5.5px] font-bold text-[#121f36]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-[2px] px-2 py-1 text-white"
            style={{ backgroundColor: book.accentColor }}
          >
            <p className="text-[6px] font-bold uppercase tracking-wide">
              Aplicação Prática
            </p>
            <p className="line-clamp-2 text-[6px] leading-tight text-white/95">
              {book.practicalApplication}
            </p>
          </div>
        </div>
      </button>

      <figcaption className="mt-2.5 text-[14px] font-bold text-[#121f36]">
        {book.sectionLabel}
      </figcaption>
    </figure>
  );
}
