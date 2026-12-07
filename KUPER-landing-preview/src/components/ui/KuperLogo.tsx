import { assets } from '../../config/assets';
import { siteConfig } from '../../config/site';

interface KuperLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Logotipo oficial de KUPER Medicina Estética.
 * Sin contenedor adicional en header ni footer.
 */
export function KuperLogo({ variant = 'light', className = '' }: KuperLogoProps) {
  const isDarkBg = variant === 'dark';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={assets.brandLogo}
        alt={siteConfig.brand}
        referrerPolicy="no-referrer"
        className={`w-auto object-contain ${
          isDarkBg
            ? 'h-14 sm:h-16 brightness-125 contrast-105'
            : 'h-11 sm:h-13 lg:h-[58px]'
        }`}
      />
    </span>
  );
}
