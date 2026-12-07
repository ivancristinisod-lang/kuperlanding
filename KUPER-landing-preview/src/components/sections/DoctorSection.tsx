import {
  ArrowRight,
  Award,
  GraduationCap,
  HeartHandshake,
} from 'lucide-react';
import { doctorData, type DoctorBlock } from '../../data/doctor';
import { useTranslation } from '../../i18n/useTranslation';
import { buildGeneralWhatsAppMessage } from '../../utils/whatsapp';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Reveal } from '../ui/Reveal';
import { WhatsAppAction } from '../ui/WhatsAppAction';

const blockIconMap: Record<DoctorBlock['id'], typeof GraduationCap> = {
  trajectory: GraduationCap,
  training: Award,
  philosophy: HeartHandshake,
};

export function DoctorSection() {
  const { locale, t } = useTranslation();
  const generalMessage = buildGeneralWhatsAppMessage(locale);

  return (
    <section
      id="dra-eve"
      aria-labelledby="doctor-heading"
      className="relative overflow-hidden bg-[#F8F6F1] border-b border-[#DFE6E3]"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
          {/* ÁREA IZQUIERDA + CENTRAL INTEGRADA (8 columnas) */}
          <div className="lg:col-span-8 relative lg:min-h-[calc(100svh-80px)] lg:py-16 lg:pr-10 flex flex-col justify-center">
            {/* Retrato editorial de fondo central en Desktop con fundido suave */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-[29%] right-6 pointer-events-none overflow-hidden"
            >
              <ImageWithFallback
                asset={doctorData.portraitImage}
                locale={locale}
                className="w-full h-full"
              />
              {/* Fundido izquierdo hacia marfil para legibilidad editorial */}
              <div className="absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-[#F8F6F1] via-[#F8F6F1]/75 to-transparent" />
              {/* Fundido inferior suave */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F8F6F1] via-[#F8F6F1]/55 to-transparent" />
              {/* Fundido derecho hacia la línea divisoria */}
              <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F8F6F1] via-[#F8F6F1]/60 to-transparent" />
            </div>

            {/* Contenido editorial izquierdo */}
            <Reveal direction="left" className="relative z-10 lg:max-w-[46%] space-y-5">
              <h2 id="doctor-heading" className="heading-section font-bold text-[#0D3442]">
                <span className="block">{t.doctor.titleLine1}</span>
                <span className="block italic text-[#008B99] font-bold mt-0.5">
                  {t.doctor.titleLine2}
                </span>
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#596C73]">
                {t.doctor.description}
              </p>

              <div className="pt-1">
                <WhatsAppAction
                  message={generalMessage}
                  label={t.doctor.cta}
                  size="lg"
                  trailingIcon={<ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
                />
              </div>
            </Reveal>

            {/* Retrato principal en Mobile / Tablet */}
            <Reveal direction="up" delay={0.08} className="lg:hidden mt-8">
              <div className="aspect-[16/10] max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#DFE6E3] shadow-sm">
                <ImageWithFallback
                  asset={doctorData.portraitImage}
                  locale={locale}
                  className="w-full h-full"
                />
              </div>
            </Reveal>
          </div>

          {/* COLUMNA DERECHA: Bloques centrados verticalmente con línea divisoria limpia */}
          <div className="lg:col-span-4 relative lg:py-16 lg:pl-10 flex flex-col justify-center">
            {/* Fondo cálido extendido hacia la derecha con línea divisoria sin superposiciones */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-[50vw] bg-[#F4F0E8]/65 border-l border-[#DFE6E3] pointer-events-none"
            />

            {/* Trayectoria / Formación / Filosofía profesional */}
            <Reveal direction="right" className="relative z-10 divide-y divide-[#DFE6E3]">
              {doctorData.blocks.map((block, index) => {
                const Icon = blockIconMap[block.id];
                return (
                  <div
                    key={block.id}
                    className={`flex items-start gap-4 ${
                      index === 0 ? 'pb-5' : index === doctorData.blocks.length - 1 ? 'pt-5' : 'py-5'
                    }`}
                  >
                    <span className="w-12 h-12 rounded-xl bg-[#E3F1EF] text-[#008B99] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-[17px] font-bold text-[#0D3442] leading-snug">
                        {block.title[locale]}
                      </h3>
                      <p className="text-[13.5px] text-[#596C73] leading-relaxed">
                        {block.description[locale]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
