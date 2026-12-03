import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentHex?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'HydraPulse',
  accentHex = '#0B6B4F',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE4] text-[#111D19] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 border border-[#D8D4C8]"
          style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
        >
          <Droplets className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-display font-semibold text-base tracking-tight text-[#111D19]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#54635D] mt-1">Zero-Sugar Electrolyte Formula</span>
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
      loading="eager"
    />
  );
}
