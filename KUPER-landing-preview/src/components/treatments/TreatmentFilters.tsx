import { Layers, Leaf, Sparkles, SunMedium, User } from 'lucide-react';
import type { Locale } from '../../config/site';
import { treatmentCategories, type TreatmentCategory } from '../../data/treatments';

interface TreatmentFiltersProps {
  activeCategory: TreatmentCategory;
  onSelectCategory: (category: TreatmentCategory) => void;
  locale: Locale;
}

const categoryIcons: Record<TreatmentCategory, typeof Sparkles> = {
  all: Sparkles,
  facial: User,
  regeneracion: Layers,
  laser: SunMedium,
  bienestar: Leaf,
};

export function TreatmentFilters({
  activeCategory,
  onSelectCategory,
  locale,
}: TreatmentFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Categorías de tratamientos"
      className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
    >
      {treatmentCategories.map((category) => {
        const isActive = activeCategory === category.id;
        const Icon = categoryIcons[category.id];
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 min-h-[38px] text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] ${
              isActive
                ? 'bg-[#008B99] text-white shadow-sm shadow-[#008B99]/20 border border-transparent px-5'
                : 'bg-white/95 text-[#102F3D] border border-[#C6D6D3] hover:border-[#008B99] hover:text-[#006D79]'
            }`}
          >
            {category.id !== 'all' && (
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-white' : 'text-[#008B99]'
                }`}
                aria-hidden="true"
              />
            )}
            <span>{category.label[locale]}</span>
          </button>
        );
      })}
    </div>
  );
}
