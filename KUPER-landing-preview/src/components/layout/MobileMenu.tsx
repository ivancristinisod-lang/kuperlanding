import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { KuperLogo } from '../ui/KuperLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import type { SectionId } from './Header';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (id: SectionId) => void;
  activeSection: SectionId;
  navItems: { id: SectionId; label: string }[];
}

export function MobileMenu({
  isOpen,
  onClose,
  onNavigate,
  activeSection,
  navItems,
}: MobileMenuProps) {
  const { locale, setLocale, t } = useTranslation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  return (
    <div
      id="kuper-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.openMenu}
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#F8F6F1] text-[#102F3D] animate-fade-in-up"
    >
      {/* Cabecera */}
      <div className="h-[68px] px-4 sm:px-6 flex items-center justify-between border-b border-[#DFE6E3] bg-[#FFFFFF]">
        <a href="#inicio" onClick={onClose}>
          <KuperLogo variant="light" />
        </a>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t.nav.closeMenu}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#DFE6E3] text-[#0D3442] hover:bg-[#F8F6F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Enlaces */}
      <nav
        aria-label="Menú móvil"
        className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                onNavigate?.(item.id);
                onClose();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`py-3.5 px-4 rounded-xl text-xl font-editorial transition-colors flex items-center justify-between ${
                isActive
                  ? 'bg-[#E3F1EF]/70 text-[#006D79] font-medium'
                  : 'text-[#0D3442] hover:bg-white/70'
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#008B99]"
                />
              )}
            </a>
          );
        })}

        {/* Selector de idioma */}
        <div className="mt-6 pt-6 border-t border-[#DFE6E3] flex items-center justify-between px-2">
          <span className="text-sm font-medium text-[#596C73]">
            {t.nav.languageLabel}
          </span>
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#DFE6E3]">
            <button
              type="button"
              onClick={() => setLocale('es')}
              aria-pressed={locale === 'es'}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                locale === 'es'
                  ? 'bg-[#008B99] text-white'
                  : 'text-[#596C73] hover:text-[#102F3D]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                locale === 'en'
                  ? 'bg-[#008B99] text-white'
                  : 'text-[#596C73] hover:text-[#102F3D]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </nav>

      {/* CTA inferior */}
      <div className="p-6 border-t border-[#DFE6E3] bg-[#FFFFFF]">
        <a
          href={whatsappUrl ?? '#contacto'}
          target={whatsappUrl ? '_blank' : undefined}
          rel={whatsappUrl ? 'noopener noreferrer' : undefined}
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#008B99] hover:bg-[#006D79] text-white text-base font-medium py-3.5 px-6 min-h-[48px] transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>{t.nav.whatsappCta}</span>
        </a>
      </div>
    </div>
  );
}
