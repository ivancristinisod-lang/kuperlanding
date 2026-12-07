import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { ImageAsset } from '../../config/assets';
import type { Locale } from '../../config/site';

interface ImageWithFallbackProps {
  asset: ImageAsset;
  locale: Locale;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  asset,
  locale,
  className = '',
  imgClassName = '',
  priority = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !asset.src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#E3F1EF] via-[#F8F6F1] to-[#E4D9CB]/60 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={asset.alt[locale]}
      >
        <Sparkles className="w-6 h-6 text-[#008B99]/70 mb-2" aria-hidden="true" />
        <span className="text-xs text-[#596C73] max-w-[22ch] leading-relaxed">
          {asset.alt[locale]}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        asset.objectFit === 'contain' ? 'bg-[#FBF9F6]' : 'bg-[#E4D9CB]/30'
      } ${className}`}
    >
      <img
        src={asset.src}
        alt={asset.alt[locale]}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          objectFit: asset.objectFit,
          objectPosition: asset.objectPosition,
        }}
        className={`w-full h-full ${imgClassName}`}
      />
    </div>
  );
}
