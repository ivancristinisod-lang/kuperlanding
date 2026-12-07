import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { assets } from '../../config/assets';
import { treatmentsData } from '../../data/treatments';
import { useTranslation } from '../../i18n/useTranslation';
import {
  buildContactFormMessage,
  buildWhatsAppUrl,
} from '../../utils/whatsapp';
import { Button } from '../ui/Button';
import { ImageWithFallback } from '../ui/ImageWithFallback';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface FormErrors {
  name?: string;
  phone?: string;
  treatment?: string;
}

export function ContactSection() {
  const { locale, t } = useTranslation();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTreatmentId, setSelectedTreatmentId] = useState('');
  const [messageNotes, setMessageNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyWhatsappUrl, setReadyWhatsappUrl] = useState<string | null>(null);

  const publishedTreatments = useMemo(
    () =>
      treatmentsData
        .filter((item) => item.isPublished)
        .sort((a, b) => a.order - b.order),
    [],
  );

  const selectedTreatmentLabel = useMemo(() => {
    if (!selectedTreatmentId || selectedTreatmentId === 'undecided') {
      return '';
    }
    const found = publishedTreatments.find((item) => item.id === selectedTreatmentId);
    return found ? found.name[locale] : '';
  }, [selectedTreatmentId, publishedTreatments, locale]);

  const liveWhatsAppMessage = useMemo(
    () =>
      buildContactFormMessage(
        {
          name,
          phone,
          treatmentLabel: selectedTreatmentLabel,
          message: messageNotes,
        },
        locale,
      ),
    [name, phone, selectedTreatmentLabel, messageNotes, locale],
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.name = t.contact.form.errors.nameRequired;
    } else if (trimmedName.length < 2) {
      nextErrors.name = t.contact.form.errors.nameTooShort;
    }

    if (trimmedPhone.length > 0) {
      const digitsOnly = trimmedPhone.replace(/\D/g, '');
      const validChars = /^[+\d\s()-]+$/.test(trimmedPhone);
      if (!validChars || digitsOnly.length < 7 || trimmedPhone.length > 25) {
        nextErrors.phone = t.contact.form.errors.phoneInvalid;
      }
    }

    if (!selectedTreatmentId) {
      nextErrors.treatment = t.contact.form.errors.treatmentRequired;
    }

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReadyWhatsappUrl(null);

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const url = buildWhatsAppUrl(liveWhatsAppMessage);

    if (url) {
      setReadyWhatsappUrl(url);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#F8F6F1] py-14 sm:py-16 lg:py-14 lg:min-h-[calc(100svh-80px)] lg:flex lg:items-center"
    >
      {/* Imagen real de la Dra. Eve a la izquierda en Desktop desplazada cerca del formulario */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[55%] xl:w-[54%] pointer-events-none"
      >
        <ImageWithFallback
          asset={assets.contactSidebar}
          locale={locale}
          className="w-full h-full"
        />
        <div className="absolute inset-y-0 right-0 w-[24%] bg-gradient-to-l from-[#F8F6F1] via-[#F8F6F1]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F8F6F1]/45 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Columna izquierda: Espacio reservado en Desktop para el retrato de la Dra. Eve */}
          <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

          {/* Imagen móvil/tablet */}
          <div className="lg:hidden">
            <div className="aspect-[16/10] max-w-lg mx-auto rounded-2xl overflow-hidden border border-[#DFE6E3] shadow-xs bg-white">
              <ImageWithFallback
                asset={assets.contactSidebar}
                locale={locale}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Columna derecha: Encabezado + Formulario de WhatsApp */}
          <Reveal direction="right" className="lg:col-span-6 xl:col-span-5 xl:col-start-7 space-y-5">
            <div>
              <h2 id="contact-heading" className="heading-section font-bold text-[#0D3442]">
                <span className="block">{t.contact.titleLine1}</span>
                <span className="block italic text-[#008B99] font-bold mt-0.5">
                  {t.contact.titleLine2}
                </span>
              </h2>

              <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#596C73]">
                {t.contact.description}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white/95 backdrop-blur-xs border border-[#DFE6E3] shadow-md p-5 sm:p-6 space-y-3"
            >
              {/* Nombre */}
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  {t.contact.form.nameLabel}
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-[#596C73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={80}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder={t.contact.form.nameLabel}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-white pl-10 pr-4 py-2.5 min-h-[44px] text-sm text-[#102F3D] placeholder:text-[#596C73]/80 focus:outline-none focus:ring-2 focus:ring-[#008B99]/25 focus:border-[#008B99] transition-colors ${
                      errors.name ? 'border-rose-500' : 'border-[#DFE6E3]'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-rose-700">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Teléfono / WhatsApp opcional */}
              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  {t.contact.form.phoneLabel}
                </label>
                <div className="relative">
                  <WhatsAppIcon className="w-4 h-4 text-[#596C73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="contact-phone"
                    type="tel"
                    maxLength={25}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={t.contact.form.phoneLabel}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className={`w-full rounded-xl border bg-white pl-10 pr-4 py-2.5 min-h-[44px] text-sm text-[#102F3D] placeholder:text-[#596C73]/80 focus:outline-none focus:ring-2 focus:ring-[#008B99]/25 focus:border-[#008B99] transition-colors ${
                      errors.phone ? 'border-rose-500' : 'border-[#DFE6E3]'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p id="contact-phone-error" className="mt-1 text-xs text-rose-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Tratamiento de interés */}
              <div>
                <label htmlFor="contact-treatment" className="sr-only">
                  {t.contact.form.treatmentLabel}
                </label>
                <div className="relative">
                  <Sparkles
                    className="w-4 h-4 text-[#596C73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="contact-treatment"
                    value={selectedTreatmentId}
                    onChange={(e) => {
                      setSelectedTreatmentId(e.target.value);
                      if (errors.treatment) {
                        setErrors((prev) => ({ ...prev, treatment: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.treatment)}
                    aria-describedby={
                      errors.treatment ? 'contact-treatment-error' : undefined
                    }
                    className={`w-full appearance-none rounded-xl border bg-white pl-10 pr-9 py-2.5 min-h-[44px] text-sm text-[#102F3D] focus:outline-none focus:ring-2 focus:ring-[#008B99]/25 focus:border-[#008B99] transition-colors ${
                      errors.treatment ? 'border-rose-500' : 'border-[#DFE6E3]'
                    }`}
                  >
                    <option value="">{t.contact.form.treatmentPlaceholder}</option>
                    {publishedTreatments.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name[locale]}
                      </option>
                    ))}
                    <option value="undecided">{t.contact.form.undecidedOption}</option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#596C73] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
                {errors.treatment && (
                  <p id="contact-treatment-error" className="mt-1 text-xs text-rose-700">
                    {errors.treatment}
                  </p>
                )}
              </div>

              {/* Mensaje opcional */}
              <div>
                <label htmlFor="contact-message" className="sr-only">
                  {t.contact.form.messageLabel}
                </label>
                <div className="relative">
                  <MessageSquareText
                    className="w-4 h-4 text-[#596C73] absolute left-3.5 top-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <textarea
                    id="contact-message"
                    rows={3}
                    maxLength={400}
                    value={messageNotes}
                    onChange={(e) => setMessageNotes(e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="w-full rounded-xl border border-[#DFE6E3] bg-white pl-10 pr-4 py-2.5 text-sm text-[#102F3D] placeholder:text-[#596C73]/80 focus:outline-none focus:ring-2 focus:ring-[#008B99]/25 focus:border-[#008B99] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-1">
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.contact.form.submitButton}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>
              </div>

              {readyWhatsappUrl && (
                <div
                  role="status"
                  className="rounded-xl bg-[#E3F1EF]/75 border border-[#C8E2DF] p-3 text-xs text-[#0D3442] flex items-center justify-between gap-3"
                >
                  <span>{t.contact.form.reviewNotice}</span>
                  <a
                    href={readyWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#006D79] underline underline-offset-2 whitespace-nowrap shrink-0"
                  >
                    WhatsApp
                  </a>
                </div>
              )}

              <div className="pt-1 flex items-start gap-2 text-[11px] text-[#596C73] leading-relaxed">
                <ShieldCheck
                  className="w-4 h-4 text-[#008B99] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  {t.contact.form.privacyNote} {t.contact.form.reviewNotice}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
