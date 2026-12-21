import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#ECEAE4] ${containerClassName}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E6E3DC] to-[#DCD8CE] p-6 text-center"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            fill="none"
            className="mb-3 h-6 w-6 text-[#71717A]"
          >
            <rect
              x="3"
              y="5"
              width="26"
              height="22"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <path
              d="M3 21L10.5 13.5L16.5 19.5L21 15L29 23"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <circle cx="21.5" cy="10.5" r="2" fill="currentColor" />
          </svg>
          <span className="font-display text-sm font-medium tracking-tight text-[#27272A]">
            {fallbackTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
}
