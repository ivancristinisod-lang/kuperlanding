import { useState } from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { useTranslation } from '../../i18n/useTranslation';
import { Button } from '../ui/Button';
import { KuperLogo } from '../ui/KuperLogo';
import { Modal } from '../ui/Modal';
import { Reveal } from '../ui/Reveal';
import { TikTokIcon } from '../ui/TikTokIcon';

export function Footer() {
  const { locale, t } = useTranslation();
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: '#inicio', label: t.nav.inicio },
    { href: '#tratamientos', label: t.nav.tratamientos },
    { href: '#dra-eve', label: t.nav.draEve },
    { href: '#resultados', label: t.nav.resultados },
    { href: '#contacto', label: t.nav.contacto },
  ];

  return (
    <>
      <footer className="bg-[#FFFFFF] text-[#102F3D] border-t border-[#DFE6E3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 pb-9">
          <Reveal
            direction="up"
            distance={16}
            className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Columna izquierda: Logo sin contenedor + esencia + ubicación */}
            <div className="md:col-span-5 space-y-3.5">
              <a
                href="#inicio"
                aria-label={`${siteConfig.brand} - ${t.nav.inicio}`}
                className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B99] rounded-sm"
              >
                <KuperLogo variant="light" />
              </a>

              <p className="text-[15px] font-medium text-[#102F3D] leading-snug">
                {t.footer.tagline}
              </p>

              <p className="text-[14px] text-[#596C73] leading-relaxed max-w-sm">
                {t.footer.subtitle}
              </p>

              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#596C73] pt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#008B99] shrink-0" aria-hidden="true" />
                <span>{siteConfig.location[locale]}</span>
              </p>
            </div>

            {/* Columna central: Navegación en 2 columnas con tipografía de la barra superior */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#006D79] mb-5">
                {t.footer.navigationTitle}
              </h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-[14px] font-medium">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#102F3D]/85 hover:text-[#008B99] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] rounded-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna derecha: Seguinos en redes (Instagram, TikTok y WhatsApp) */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#006D79] mb-5">
                {t.footer.followTitle}
              </h3>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${siteConfig.instagramHandle}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#DFE6E3] bg-[#F8F6F1]/70 text-[#102F3D] hover:text-[#006D79] hover:border-[#008B99] hover:bg-[#E3F1EF]/60 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`TikTok ${siteConfig.tiktokHandle}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#DFE6E3] bg-[#F8F6F1]/70 text-[#102F3D] hover:text-[#006D79] hover:border-[#008B99] hover:bg-[#E3F1EF]/60 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
                >
                  <TikTokIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Línea divisoria e información legal centrada */}
          <div className="mt-10 pt-6 border-t border-[#DFE6E3] text-center space-y-2 text-xs text-[#596C73]">
            <p>
              © {currentYear} {t.footer.copyrightPrefix}. {t.footer.rightsReserved}
            </p>
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="font-medium text-[#102F3D]/85 hover:text-[#008B99] underline underline-offset-4 cursor-pointer transition-colors"
              >
                {t.footer.privacyLink}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <Modal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        title={t.footer.privacyModal.title}
        closeLabel={t.footer.privacyModal.close}
      >
        <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#596C73]">
          {t.footer.privacyModal.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="pt-3 flex justify-end">
            <Button variant="secondary" size="sm" onClick={() => setPrivacyOpen(false)}>
              {t.footer.privacyModal.close}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
