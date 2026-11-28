import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex aspect-square w-full flex-col items-center justify-center bg-neutral-100 p-6 text-center text-neutral-600 ${className}`}
      >
        <BookOpen className="mb-3 h-10 w-10 text-amber-800/70" aria-hidden="true" />
        <p className="max-w-[24ch] text-sm font-medium leading-snug">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
