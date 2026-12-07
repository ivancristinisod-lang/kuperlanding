import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  resultCategories,
  resultsData,
  type ResultCategory,
} from '../../data/results';
import { useTranslation } from '../../i18n/useTranslation';
import { buildGeneralWhatsAppMessage } from '../../utils/whatsapp';
import { FeaturedResult } from '../results/FeaturedResult';
import { ResultCard } from '../results/ResultCard';
import { Reveal } from '../ui/Reveal';
import { WhatsAppAction } from '../ui/WhatsAppAction';

export function ResultsSection() {
  const { locale, t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<ResultCategory>('all');

  const filteredCases = useMemo(() => {
    const published = resultsData
      .filter((item) => item.isPublished)
      .sort((a, b) => a.order - b.order);

    if (activeCategory === 'all') {
      return published;
    }
    return published.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const featuredCase =
    filteredCases.find((item) => item.isFeatured) ?? filteredCases[0] ?? null;

  // En vista general mostramos los 4 casos secundarios en una grilla compacta 2x2
  const secondaryCases = useMemo(() => {
    const others = filteredCases.filter((item) => item.id !== featuredCase?.id);
    return activeCategory === 'all' ? others.slice(0, 4) : others;
  }, [filteredCases, featuredCase, activeCategory]);

  const generalMessage = buildGeneralWhatsAppMessage(locale);

  return (
    <section
      id="resultados"
      aria-labelledby="results-heading"
      className="relative overflow-hidden bg-[#F8F6F1] border-b border-[#DFE6E3] py-12 sm:py-14 lg:py-12 lg:min-h-[calc(100svh-80px)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Encabezado compacto */}
        <Reveal direction="left" className="max-w-3xl">
          <h2 id="results-heading" className="heading-section font-bold text-[#0D3442]">
            {t.results.titleLine1}{' '}
            <span className="italic text-[#008B99] font-bold">
              {t.results.titleLine2}
            </span>
          </h2>

          <p className="mt-2.5 text-[15px] sm:text-[16px] leading-relaxed text-[#596C73] max-w-xl">
            {t.results.description}
          </p>
        </Reveal>

        {/* Filtros funcionales */}
        <div
          role="tablist"
          aria-label="Categorías de experiencias"
          className="mt-5 flex flex-wrap items-center gap-2.5"
        >
          {resultCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center justify-center rounded-full px-5 py-2 min-h-[40px] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] ${
                  isActive
                    ? 'bg-[#008B99] text-white shadow-sm shadow-[#008B99]/20 border border-transparent px-6'
                    : 'bg-white/95 text-[#102F3D] border border-[#C6D6D3] hover:border-[#008B99] hover:text-[#006D79]'
                }`}
              >
                {category.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Grilla Bento compacta: 6 cols destacado + 6 cols grilla 2x2 */}
        <div className="mt-6">
          {filteredCases.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#DFE6E3] p-10 text-center text-sm text-[#596C73]">
              {t.results.emptyState}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {featuredCase && (
                <Reveal direction="left" className="lg:col-span-6">
                  <FeaturedResult item={featuredCase} />
                </Reveal>
              )}

              {secondaryCases.length > 0 && (
                <Reveal
                  direction="right"
                  delay={0.08}
                  className={`${
                    featuredCase ? 'lg:col-span-6' : 'lg:col-span-12'
                  } grid grid-cols-1 sm:grid-cols-2 gap-4`}
                >
                  {secondaryCases.map((item) => (
                    <ResultCard key={item.id} item={item} />
                  ))}
                </Reveal>
              )}
            </div>
          )}
        </div>

        {/* Barra CTA inferior de tres zonas */}
        <Reveal
          direction="up"
          delay={0.08}
          className="mt-6 rounded-2xl lg:rounded-full bg-white/95 border border-[#DFE6E3] shadow-xs px-6 sm:px-8 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-6"
        >
          <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0D3442] leading-snug lg:max-w-[300px]">
            {t.results.bottomCtaTitle}
          </h3>

          <span
            aria-hidden="true"
            className="hidden lg:block w-px h-9 bg-[#DFE6E3] shrink-0"
          />

          <p className="text-sm text-[#596C73] leading-relaxed flex-1 max-w-md">
            {t.results.bottomCtaDescription}
          </p>

          <WhatsAppAction
            message={generalMessage}
            label={t.results.bottomCtaButton}
            size="lg"
            trailingIcon={<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
          />
        </Reveal>
      </div>
    </section>
  );
}
