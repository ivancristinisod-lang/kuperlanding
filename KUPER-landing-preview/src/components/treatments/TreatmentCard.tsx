import { ChevronRight, Layers, Leaf, Sparkles, SunMedium } from 'lucide-react';
import { treatmentCategories, type TreatmentItem } from '../../data/treatments';
import { useTranslation } from '../../i18n/useTranslation';
import { ImageWithFallback } from '../ui/ImageWithFallback';

interface TreatmentCardProps {
  treatment: TreatmentItem;
  onSelect: (treatment: TreatmentItem) => void;
}

const categoryIconMap: Record<TreatmentItem['category'], typeof Sparkles> = {
  facial: Sparkles,
  regeneracion: Layers,
  laser: SunMedium,
  bienestar: Leaf,
};

export function TreatmentCard({ treatment, onSelect }: TreatmentCardProps) {
  const { locale, t } = useTranslation();
  const CategoryIcon = categoryIconMap[treatment.category];
  const categoryLabel =
    treatmentCategories.find((cat) => cat.id === treatment.category)?.label[locale] ??
    treatment.category;

  return (
    <article className="group h-full sm:h-[158px] bg-white rounded-2xl border border-[#DFE6E3] shadow-xs hover:shadow-md hover:border-[#008B99]/35 transition-all duration-250 overflow-hidden flex flex-col sm:flex-row items-stretch">
      {/* Imagen izquierda compacta y uniforme */}
      <div className="sm:w-[41%] shrink-0 aspect-[16/10] sm:aspect-auto sm:h-full p-2 sm:pr-0">
        {treatment.image ? (
          <ImageWithFallback
            asset={treatment.image}
            locale={locale}
            className="w-full h-full rounded-xl"
            imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-[#E3F1EF]/50 flex items-center justify-center text-[#008B99]">
            <CategoryIcon className="w-6 h-6" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Contenido editorial derecho */}
      <div className="flex-1 min-w-0 px-4 py-3.5 sm:px-4 sm:py-3.5 flex flex-col justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#006D79]">
            <CategoryIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{categoryLabel}</span>
          </div>

          <h3 className="mt-1 text-[16px] xl:text-[17px] font-bold text-[#0D3442] leading-tight line-clamp-1">
            {treatment.name[locale]}
          </h3>

          <p className="mt-1 text-[12.5px] text-[#596C73] leading-[1.42] line-clamp-3">
            {treatment.shortDescription[locale]}
          </p>
        </div>

        <div className="pt-0.5">
          <button
            type="button"
            onClick={() => onSelect(treatment)}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#006D79] hover:text-[#0D3442] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] rounded-md"
          >
            <span>{t.treatments.exploreButton}</span>
            <ChevronRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
