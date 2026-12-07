import { ArrowRight, MapPin } from 'lucide-react';
import { assets } from '../../config/assets';
import { useTranslation } from '../../i18n/useTranslation';
import { buildGeneralWhatsAppMessage } from '../../utils/whatsapp';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Reveal } from '../ui/Reveal';
import { WhatsAppAction } from '../ui/WhatsAppAction';

export function HeroSection() {
  const { locale, t } = useTranslation();
  const generalMessage = buildGeneralWhatsAppMessage(locale);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#F8F6F1] border-b border-[#DFE6E3]"
    >
      {/* Área principal Hero */}
      <div className="relative min-h-[540px] lg:min-h-[calc(100svh-80px)] flex items-center">
        {/* Fondo fotográfico en Desktop desplazado para encuadrar a la Dra. Eve sin superposición con el texto */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-[30%] xl:left-[33%] right-0 pointer-events-none"
        >
          <ImageWithFallback
            asset={assets.heroDoctor}
            locale={locale}
            priority
            className="w-full h-full"
          />
          <div className="absolute inset-y-0 left-0 w-[32%] bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#F8F6F1]/35 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Contenido Editorial Izquierdo */}
            <Reveal direction="left" immediate distance={18} className="lg:col-span-7 xl:col-span-6 space-y-6">
              <h1 id="hero-heading" className="heading-hero font-bold text-[#0D3442]">
                <span className="block">{t.hero.titleLine1}</span>
                <span className="block italic text-[#008B99] font-bold mt-1">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="border-l-2 border-[#008B99] pl-3.5 text-[16.5px] sm:text-[18.5px] font-semibold italic text-[#0D3442] leading-snug max-w-lg">
                {t.hero.slogan}
              </p>

              <p className="text-[15.5px] sm:text-[17px] leading-relaxed text-[#596C73] max-w-lg">
                {t.hero.description}
              </p>

              {/* CTA */}
              <div className="pt-1 flex flex-wrap items-center">
                <WhatsAppAction
                  message={generalMessage}
                  label={t.hero.primaryCta}
                  size="lg"
                  trailingIcon={<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
                />
              </div>

              {/* Ubicación */}
              <div className="pt-2">
                <p className="inline-flex items-center gap-2 text-sm text-[#596C73]">
                  <MapPin className="w-4 h-4 text-[#008B99] shrink-0" aria-hidden="true" />
                  <span>{t.hero.location}</span>
                </p>
              </div>
            </Reveal>

            {/* Imagen en Mobile / Tablet */}
            <Reveal direction="right" immediate delay={0.1} distance={18} className="lg:hidden">
              <div className="aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#DFE6E3] shadow-sm">
                <ImageWithFallback
                  asset={assets.heroDoctor}
                  locale={locale}
                  priority
                  className="w-full h-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

    </section>
  );
}
