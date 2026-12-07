import { siteConfig, type Locale } from '../config/site';

export interface ContactFormPayload {
  name: string;
  phone?: string;
  treatmentLabel: string;
  message?: string;
}

export function isWhatsAppConfigured(): boolean {
  return siteConfig.whatsappNumber.replace(/\D/g, '').length >= 8;
}

export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (digits.length < 8) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppMessage(locale: Locale): string {
  if (locale === 'en') {
    return 'Hello, I visited the KUPER Medicina Estética website and I would like to receive information to coordinate a personalized evaluation.';
  }
  return 'Hola, estuve viendo la página de KUPER Medicina Estética y me gustaría recibir información para coordinar una evaluación personalizada.';
}

export function buildTreatmentWhatsAppMessage(treatmentName: string, locale: Locale): string {
  if (locale === 'en') {
    return `Hello, I visited the KUPER website and I would like to receive information about ${treatmentName.toLowerCase()}.`;
  }
  return `Hola, estuve viendo la página de KUPER y me gustaría recibir información sobre ${treatmentName.toLowerCase()}.`;
}

export function buildContactFormMessage(payload: ContactFormPayload, locale: Locale): string {
  const cleanName = payload.name.trim();
  const cleanPhone = payload.phone?.trim();
  const cleanNotes = payload.message?.trim();
  const treatment = payload.treatmentLabel.trim();

  if (locale === 'en') {
    const lines = [
      `Hello, my name is ${cleanName || '...'}.`,
      '',
      treatment
        ? `I was visiting the KUPER Medicina Estética website and I would like to receive information about ${treatment.toLowerCase()}.`
        : 'I was visiting the KUPER Medicina Estética website and I would like guidance to choose a treatment.',
    ];
    if (cleanPhone) {
      lines.push(`Contact phone: ${cleanPhone}`);
    }
    if (cleanNotes) {
      lines.push(`Comment: ${cleanNotes}`);
    }
    lines.push('', 'I am interested in coordinating an evaluation.', '', 'Thank you very much.');
    return lines.join('\n');
  }

  const lines = [
    `Hola, mi nombre es ${cleanName || '...'}.`,
    '',
    treatment
      ? `Estuve visitando la página de KUPER Medicina Estética y me gustaría recibir información sobre ${treatment.toLowerCase()}.`
      : 'Estuve visitando la página de KUPER Medicina Estética y me gustaría recibir orientación para elegir un tratamiento.',
  ];
  if (cleanPhone) {
    lines.push(`Teléfono de contacto: ${cleanPhone}`);
  }
  if (cleanNotes) {
    lines.push(`Consulta: ${cleanNotes}`);
  }
  lines.push('', 'Me interesa coordinar una evaluación.', '', 'Muchas gracias.');
  return lines.join('\n');
}

export function getGeneralWhatsAppUrl(locale: Locale): string | null {
  return buildWhatsAppUrl(buildGeneralWhatsAppMessage(locale));
}

export function getTreatmentWhatsAppUrl(treatmentName: string, locale: Locale): string | null {
  return buildWhatsAppUrl(buildTreatmentWhatsAppMessage(treatmentName, locale));
}
