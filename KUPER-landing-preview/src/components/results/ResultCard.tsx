import { resultCategories, type ResultCaseItem } from '../../data/results';
import { useTranslation } from '../../i18n/useTranslation';
import { ImagePlaceholder } from '../ui/ImagePlaceholder';
import { ImageWithFallback } from '../ui/ImageWithFallback';

interface ResultCardProps {
  item: ResultCaseItem;
}

export function ResultCard({ item }: ResultCardProps) {
  const { locale, t } = useTranslation();
  const categoryLabel =
    resultCategories.find((c) => c.id === item.category)?.label[locale] ?? item.category;
  const hasRealCover = Boolean(item.coverImage && item.hasPatientConsent);

  return (
    <article className="rounded-2xl bg-white border border-[#DFE6E3] shadow-xs overflow-hidden flex flex-col h-full">
      {hasRealCover && item.coverImage ? (
        <div className="h-[110px] w-full overflow-hidden bg-[#F8F6F1] shrink-0">
          <img
            src={item.coverImage}
            alt={item.name[locale]}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      ) : item.placeholderImage ? (
        <div className="h-[110px] w-full overflow-hidden bg-[#F8F6F1] shrink-0">
          <ImageWithFallback
            asset={item.placeholderImage}
            locale={locale}
            className="w-full h-full"
          />
        </div>
      ) : (
        <ImagePlaceholder
          title={item.name[locale]}
          subtitle={t.results.pendingMaterialNote}
          categoryLabel={categoryLabel}
          compact
          className="h-[110px] shrink-0"
        />
      )}

      <div className="px-4 py-3 flex-1 flex flex-col justify-start">
        <h3 className="text-[14.5px] font-bold text-[#0D3442] leading-snug">
          {item.name[locale]}
        </h3>
        <p className="mt-1 text-[12px] text-[#596C73] leading-[1.42]">
          {item.description[locale]}
        </p>
      </div>
    </article>
  );
}
