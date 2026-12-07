import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../../i18n/useTranslation';
import { getGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

/**
 * Botón flotante circular de WhatsApp con el verde oficial de la marca.
 * Se oculta automáticamente cuando la sección de contacto está visible en pantalla.
 */
export function WhatsAppFloatButton() {
  const { locale, t } = useTranslation();
  const [hideNearContact, setHideNearContact] = useState(false);

  useEffect(() => {
    const contactEl = document.getElementById('contacto');
    if (!contactEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideNearContact(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = getGeneralWhatsAppUrl(locale);

  return (
    <AnimatePresence>
      {!hideNearContact && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-30"
        >
          <a
            href={whatsappUrl ?? '#contacto'}
            target={whatsappUrl ? '_blank' : undefined}
            rel={whatsappUrl ? 'noopener noreferrer' : undefined}
            aria-label={t.whatsapp.floatingLabel}
            className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-[#25D366]/30 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon className="w-7 h-7 shrink-0" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
