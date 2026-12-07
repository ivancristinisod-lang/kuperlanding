import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Button } from './Button';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppActionProps {
  message: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  trailingIcon?: React.ReactNode;
  onBeforeNavigate?: () => void;
}

/**
 * Botón centralizado de WhatsApp.
 * Si el número oficial está configurado en `siteConfig.whatsappNumber`, abre `wa.me` con el mensaje codificado.
 * Si aún no está configurado en desarrollo, evita enlaces rotos o falsos y permite copiar el mensaje
 * y dirigirse a la sección de contacto.
 */
export function WhatsAppAction({
  message,
  label,
  variant = 'primary',
  size = 'md',
  className = '',
  trailingIcon,
  onBeforeNavigate,
}: WhatsAppActionProps) {
  const { t } = useTranslation();
  const [showNotice, setShowNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(message);

  if (whatsappUrl) {
    return (
      <Button
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        size={size}
        className={className}
        onClick={() => onBeforeNavigate?.()}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>{label}</span>
        {trailingIcon}
      </Button>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <Button
        type="button"
        variant={variant}
        size={size}
        className={className}
        onClick={() => {
          onBeforeNavigate?.();
          setShowNotice((prev) => !prev);
        }}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>{label}</span>
        {trailingIcon}
      </Button>

      {showNotice && (
        <div
          role="status"
          className="rounded-xl bg-[#FFFFFF] border border-[#DFE6E3] px-3.5 py-2.5 text-xs text-[#596C73] shadow-sm max-w-xs"
        >
          <p className="leading-relaxed">{t.whatsapp.unconfiguredNotice}</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 font-medium text-[#006D79] hover:text-[#0D3442] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.contact.form.copiedFeedback}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.whatsapp.copyPromptLabel}</span>
                </>
              )}
            </button>
            <a
              href="#contacto"
              onClick={() => setShowNotice(false)}
              className="font-medium text-[#102F3D] underline underline-offset-2"
            >
              {t.nav.contacto}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
