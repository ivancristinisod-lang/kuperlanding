import { ExternalLink, Instagram } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { type ResultCaseItem } from '../../data/results';
import { useTranslation } from '../../i18n/useTranslation';
import { ImagePlaceholder } from '../ui/ImagePlaceholder';
import { ImageWithFallback } from '../ui/ImageWithFallback';

interface FeaturedResultProps {
  item: ResultCaseItem;
}

export function FeaturedResult({ item }: FeaturedResultProps) {
  const { locale, t } = useTranslation();
  const hasRealCover = Boolean(item.coverImage && item.hasPatientConsent);
  const instagramHref = item.instagramUrl || siteConfig.instagramUrl;

  return (
    <article className="relative h-full min-h-[296px] sm:min-h-[340px] rounded-2xl bg-[#F0ECE3] border border-[#DFE6E3] shadow-xs overflow-hidden flex flex-col justify-between">
      {/* Fotografía derecha con fundido suave hacia el bloque editorial */}
      <div className="sm:absolute sm:inset-y-0 sm:right-0 sm:w-[58%] h-[200px] sm:h-auto relative">
        {hasRealCover && item.coverImage ? (
          <img
            src={item.coverImage}
            alt={item.name[locale]}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        ) : item.placeholderImage ? (
          <ImageWithFallback
            asset={item.placeholderImage}
            locale={locale}
            className="w-full h-full"
          />
        ) : (
          <ImagePlaceholder
            title={item.name[locale]}
            subtitle={t.results.pendingMaterialNote}
            categoryLabel={t.results.featuredLabel}
            className="w-full h-full"
          />
        )}

        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-[#F0ECE3] via-[#F0ECE3]/75 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="sm:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F0ECE3] to-transparent pointer-events-none"
        />
      </div>

      {/* Contenido editorial izquierdo */}
      <div className="relative z-10 sm:max-w-[52%] p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <span className="inline-block rounded-md bg-white/90 border border-[#DFE6E3]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#006D79]">
            {t.results.featuredLabel}
          </span>

          <h3 className="text-[24px] sm:text-[26px] font-bold text-[#0D3442] leading-[1.12]">
            {item.name[locale]}
          </h3>

          <p className="text-[13.5px] text-[#596C73] leading-relaxed max-w-[28ch]">
            {item.description[locale]}
          </p>

          <div className="w-8 h-[2px] bg-[#008B99]/80" aria-hidden="true" />
        </div>

        <div className="pt-1 flex flex-wrap items-center gap-3">
          <a
            href={instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D3442] hover:text-[#006D79] underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] rounded-md"
          >
            <Instagram className="w-4 h-4 text-[#008B99]" aria-hidden="true" />
            <span>{t.results.viewDetail}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
