import { Camera } from 'lucide-react';

interface ImagePlaceholderProps {
  title: string;
  subtitle: string;
  categoryLabel: string;
  compact?: boolean;
  className?: string;
}

/**
 * Placeholder editorial para la galería de resultados mientras se incorporan
 * fotografías reales autorizadas por pacientes de KUPER.
 * Nunca simula resultados médicos reales.
 */
export function ImagePlaceholder({
  title,
  subtitle,
  categoryLabel,
  compact = false,
  className = '',
}: ImagePlaceholderProps) {
  if (compact) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#F6F2EA] via-[#E8F3F1]/70 to-[#E4D9CB]/50 border-b border-[#DFE6E3] flex items-center justify-center px-4 py-3 text-center ${className}`}
      >
        <svg
          viewBox="0 0 240 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        >
          <path
            d="M-10 74C50 42 120 84 190 50C220 36 245 40 260 46"
            stroke="#008B99"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#006D79]">
            <Camera className="w-3.5 h-3.5 text-[#008B99]" aria-hidden="true" />
            <span>{categoryLabel}</span>
          </div>
          <p className="text-[11.5px] text-[#596C73] leading-snug">{subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F6F2EA] via-[#E8F3F1]/65 to-[#E4D9CB]/50 flex flex-col items-center justify-center text-center px-6 py-8 ${className}`}
    >
      <svg
        viewBox="0 0 240 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
      >
        <path
          d="M-20 96C40 58 110 112 180 72C215 52 245 54 265 64"
          stroke="#008B99"
          strokeWidth="1"
          strokeOpacity="0.35"
        />
        <path
          d="M0 32C65 10 140 48 240 16"
          stroke="#928279"
          strokeWidth="0.9"
          strokeOpacity="0.3"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-9 h-9 rounded-full bg-white/90 border border-[#DFE6E3] flex items-center justify-center text-[#008B99] mb-2.5 shadow-2xs">
          <Camera className="w-4 h-4" aria-hidden="true" />
        </div>
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#006D79]">
          {categoryLabel}
        </span>
        <p className="mt-1.5 font-editorial text-lg text-[#0D3442] leading-snug max-w-[22ch]">
          {title}
        </p>
        <p className="mt-1 text-xs text-[#596C73] max-w-[26ch] leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
