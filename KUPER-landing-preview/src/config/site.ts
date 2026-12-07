export type Locale = 'es' | 'en';

export interface SiteConfig {
  brand: string;
  brandShort: string;
  brandSubline: string;
  domain: string;
  developer: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramUrl: string;
  instagramHandle: string;
  tiktokUrl: string;
  tiktokHandle: string;
  location: {
    es: string;
    en: string;
  };
  defaultLocale: Locale;
  isProductionDataReady: boolean;
}

/**
 * CONFIGURACIÓN CENTRALIZADA DE KUPER MEDICINA ESTÉTICA
 */
export const siteConfig: SiteConfig = {
  brand: 'KUPER Medicina Estética',
  brandShort: 'KUPER',
  brandSubline: 'medicina estética',
  domain: 'kupermedicinaestetica.com.ar',
  developer: 'KadmonTech',
  whatsappNumber: '5493512692711',
  whatsappDisplay: '+54 9 351 269-2711',
  instagramUrl: 'https://www.instagram.com/kuper_medicina_estetica/',
  instagramHandle: '@kuper_medicina_estetica',
  tiktokUrl: 'https://www.tiktok.com/@kuper_medicina_estetica',
  tiktokHandle: '@kuper_medicina_estetica',
  location: {
    es: 'Nueva Córdoba, Córdoba, Argentina',
    en: 'Nueva Córdoba, Córdoba, Argentina',
  },
  defaultLocale: 'es',
  isProductionDataReady: false,
};
