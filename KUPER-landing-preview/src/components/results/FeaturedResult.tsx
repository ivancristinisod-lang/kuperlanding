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

  if (item.id === 'experiencia-eliminacion-arrugas' && item.placeholderImage) {
    return (
      <article className="relative isolate h-full min-h-[300px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-[#DFE6E3] bg-[#F8F6F1] flex items-center">
        <img src={item.placeholderImage.src} alt={item.placeholderImage.alt[locale]} className="absolute inset-0 -z-20 w-full h-full object-cover object-right" loading="lazy" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/95 to-[#F8F6F1]/15" />
        <div className="p-6 sm:p-8 w-[76%] sm:w-[62%] space-y-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#006D79]">{t.results.featuredLabel}</span>
          <h3 className="text-2xl sm:text-3xl font-bold leading-tight text-[#0D3442]">{item.name[locale]}</h3>
          <p className="text-sm leading-relaxed text-[#36515A]">{item.description[locale]}</p>
          <p className="text-xs text-[#596C73]">{locale === 'es' ? 'Imagen ilustrativa' : 'Illustrative image'}</p>
          <a href={instagramHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#006D79] underline underline-offset-4"><Instagram className="w-4 h-4" aria-hidden="true" />{t.results.viewDetail}<ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /></a>
        </div>
      </article>
    );
  }

  return (
    <article className="h-full rounded-2xl bg-white border border-[#DFE6E3] overflow-hidden grid grid-cols-1 sm:grid-cols-2 items-center">
      {/* Fotografía independiente, sin recortes forzados ni fundidos */}
      <div className="relative order-first sm:order-last p-4 sm:pl-0 sm:p-5">
        {hasRealCover && item.coverImage ? (
          <img
            src={item.coverImage}
            alt={item.name[locale]}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full aspect-square max-h-[280px] object-contain rounded-xl bg-[#F8F6F1]"
          />
        ) : item.placeholderImage ? (
          <ImageWithFallback
            asset={item.placeholderImage}
            locale={locale}
            className="w-full aspect-square max-h-[280px] rounded-xl overflow-hidden"
          />
        ) : (
          <ImagePlaceholder
            title={item.name[locale]}
            subtitle={t.results.pendingMaterialNote}
            categoryLabel={t.results.featuredLabel}
            className="w-full aspect-square max-h-[280px] rounded-xl overflow-hidden"
          />
        )}

      </div>

      {/* Contenido editorial izquierdo */}
      <div className="p-5 pt-1 sm:p-6 flex flex-col justify-center gap-5">
        <div className="space-y-3">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#006D79]">
            {t.results.featuredLabel}
          </span>

          <h3 className="text-[23px] sm:text-[26px] font-bold text-[#0D3442] leading-[1.12]">
            {item.name[locale]}
          </h3>

          <p className="text-[13.5px] text-[#596C73] leading-relaxed max-w-[28ch]">
            {item.description[locale]}
          </p>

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
