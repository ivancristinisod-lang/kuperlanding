import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { KuperLogo } from '../ui/KuperLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { MobileMenu } from './MobileMenu';

export type SectionId = 'inicio' | 'tratamientos' | 'dra-eve' | 'resultados' | 'contacto';

const SECTION_IDS: SectionId[] = [
  'inicio',
  'tratamientos',
  'dra-eve',
  'resultados',
  'contacto',
];

export function Header() {
  const { locale, setLocale, t } = useTranslation();
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const manualNavLockUntil = useRef<number>(0);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'inicio', label: t.nav.inicio },
    { id: 'tratamientos', label: t.nav.tratamientos },
    { id: 'dra-eve', label: t.nav.draEve },
    { id: 'resultados', label: t.nav.resultados },
    { id: 'contacto', label: t.nav.contacto },
  ];

  useEffect(() => {
    let rafId = 0;

    const updateNavigationState = () => {
      const scrollY = window.scrollY;
      setHasScrolled(scrollY > 12);

      if (Date.now() < manualNavLockUntil.current) {
        return;
      }

      const headerOffset = window.innerWidth >= 1024 ? 80 : 68;
      const docHeight = document.documentElement.scrollHeight;
      const viewportBottom = scrollY + window.innerHeight;

      if (scrollY < 48) {
        setActiveSection('inicio');
        return;
      }

      if (viewportBottom >= docHeight - 48) {
        setActiveSection('contacto');
        return;
      }

      const probeY = scrollY + headerOffset + window.innerHeight * 0.25;
      let current: SectionId = 'inicio';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probeY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateNavigationState();
      });
    };

    updateNavigationState();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const handleNavClick = (id: SectionId) => {
    setActiveSection(id);
    manualNavLockUntil.current = Date.now() + 750;
  };

  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#008B99] focus:text-white focus:text-sm focus:font-medium"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-shadow duration-200 border-b border-[#DFE6E3]/80 bg-[#FFFFFF]/95 backdrop-blur-md ${
          hasScrolled ? 'shadow-sm shadow-[#0D3442]/5' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[80px] flex items-center justify-between gap-6">
          {/* Logo oficial KUPER */}
          <a
            href="#inicio"
            onClick={() => handleNavClick('inicio')}
            aria-label="KUPER Medicina Estética - Inicio"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B99] rounded-lg"
          >
            <KuperLogo variant="light" />
          </a>

          {/* Navegación Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008B99] rounded-sm ${
                    isActive
                      ? 'text-[#006D79]'
                      : 'text-[#102F3D]/85 hover:text-[#008B99]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#008B99] transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Selector de idioma + CTA WhatsApp */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#596C73]"
            >
              <button
                type="button"
                onClick={() => setLocale('es')}
                aria-pressed={locale === 'es'}
                className={`px-1.5 py-1 rounded cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] ${
                  locale === 'es'
                    ? 'text-[#006D79] font-bold'
                    : 'text-[#596C73] hover:text-[#102F3D]'
                }`}
              >
                ES
              </button>
              <span aria-hidden="true" className="text-[#DFE6E3]">
                /
              </span>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`px-1.5 py-1 rounded cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99] ${
                  locale === 'en'
                    ? 'text-[#006D79] font-bold'
                    : 'text-[#596C73] hover:text-[#102F3D]'
                }`}
              >
                EN
              </button>
            </div>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#008B99] hover:bg-[#006D79] text-white text-sm font-medium px-5 py-2.5 min-h-[42px] whitespace-nowrap shrink-0 shadow-sm shadow-[#008B99]/15 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.nav.whatsappCta}</span>
              </a>
            ) : (
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-full bg-[#008B99] hover:bg-[#006D79] text-white text-sm font-medium px-5 py-2.5 min-h-[42px] whitespace-nowrap shrink-0 shadow-sm shadow-[#008B99]/15 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.nav.whatsappCta}</span>
              </a>
            )}
          </div>

          {/* Controles Mobile */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={whatsappUrl ?? '#contacto'}
              target={whatsappUrl ? '_blank' : undefined}
              rel={whatsappUrl ? 'noopener noreferrer' : undefined}
              aria-label={t.nav.whatsappCta}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#008B99] text-white hover:bg-[#006D79] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="kuper-mobile-menu"
              aria-label={t.nav.openMenu}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DFE6E3] text-[#0D3442] hover:bg-[#F8F6F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavClick}
        activeSection={activeSection}
        navItems={navItems}
      />
    </>
  );
}
