import { useMemo, useState } from 'react';
import { assets } from '../../config/assets';
import {
  treatmentsData,
  type TreatmentCategory,
  type TreatmentItem,
} from '../../data/treatments';
import { useTranslation } from '../../i18n/useTranslation';
import { TreatmentCard } from '../treatments/TreatmentCard';
import { TreatmentFilters } from '../treatments/TreatmentFilters';
import { TreatmentModal } from '../treatments/TreatmentModal';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Reveal } from '../ui/Reveal';

export function TreatmentsSection() {
  const { locale, t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(null);

  const visibleTreatments = useMemo(() => {
    const published = treatmentsData
      .filter((item) => item.isPublished)
      .sort((a, b) => a.order - b.order);

    if (activeCategory === 'all') {
      return published;
    }
    return published.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="tratamientos"
      aria-labelledby="treatments-heading"
      className="relative bg-[#F8F6F1] border-b border-[#DFE6E3] lg:min-h-[calc(100svh-80px)]"
    >
      {/* Cabecera editorial con encuadre proporcionado 3:1 sin recortes ni zoom excesivo */}
      <div className="relative overflow-hidden bg-[#F8F6F1] lg:h-[295px] xl:h-[315px] lg:flex lg:items-center">
        {/* Fondo fotográfico proporcionado en Desktop anclado a la derecha */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-full lg:w-[960px] xl:w-[1120px] 2xl:w-[1220px] pointer-events-none"
        >
          <ImageWithFallback
            asset={assets.treatmentsBanner}
            locale={locale}
            className="w-full h-full"
          />
          <div className="absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/75 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#F8F6F1]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F8F6F1] via-[#F8F6F1]/70 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-8 lg:pt-6 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <h2
                id="treatments-heading"
                className="font-editorial text-[clamp(2rem,3.1vw,3.1rem)] leading-[1.06] tracking-[-0.015em] font-bold text-[#0D3442]"
              >
                <span className="block">{t.treatments.titleLine1}</span>
                <span className="block italic text-[#008B99] font-bold mt-0.5">
                  {t.treatments.titleLine2}
                </span>
              </h2>

              <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#596C73] max-w-lg">
                {t.treatments.description}
              </p>
            </Reveal>

            <div className="lg:hidden">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#DFE6E3]">
                <ImageWithFallback
                  asset={assets.treatmentsBanner}
                  locale={locale}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Filtros y grilla de tratamientos elevados más cerca de la cabecera */}
      <div className="relative z-20 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 -mt-3 lg:-mt-11 pb-8 lg:pb-12">
        <Reveal direction="up" delay={0.05} className="mb-4 lg:mb-5">
          <TreatmentFilters
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            locale={locale}
          />
        </Reveal>

        <div className="min-h-[200px]">
          {visibleTreatments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5 items-stretch">
              {visibleTreatments.map((treatment, index) => (
                <Reveal
                  key={treatment.id}
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  delay={Math.min(index * 0.05, 0.25)}
                  distance={16}
                  className="h-full"
                >
                  <TreatmentCard
                    treatment={treatment}
                    onSelect={setSelectedTreatment}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-[#DFE6E3] p-10 text-center text-sm text-[#596C73]">
              {t.treatments.emptyState}
            </div>
          )}
        </div>
      </div>

      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
      />
    </section>
  );
}
