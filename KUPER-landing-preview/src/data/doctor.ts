import { assets, type ImageAsset } from '../config/assets';
import type { Locale } from '../config/site';

export interface DoctorBlock {
  id: 'trajectory' | 'training' | 'philosophy';
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  isProvisional: boolean;
}

export interface WelcomeVideoConfig {
  isPublished: boolean;
  isProvisional: boolean;
  coverImage: ImageAsset;
  localVideoSrc: string;
  externalVideoUrl: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

/**
 * INFORMACIÓN INSTITUCIONAL DE LA DRA. EVE
 * Textos provisionales sin credenciales, matrículas ni universidades inventadas.
 * Completar y validar con la Dra. Eve antes de la publicación definitiva.
 */
export const doctorData = {
  portraitImage: assets.doctorPortrait,
  consultationImage: assets.doctorConsultation,
  blocks: [
    {
      id: 'trajectory',
      title: {
        es: 'Trayectoria',
        en: 'Background',
      },
      description: {
        es: 'Práctica dedicada a la medicina estética con foco en resultados armónicos, criterio clínico y atención personalizada.',
        en: 'Practice dedicated to aesthetic medicine focused on harmonious outcomes, clinical judgment, and personalized care.',
      },
      isProvisional: true,
    },
    {
      id: 'training',
      title: {
        es: 'Formación',
        en: 'Medical Training',
      },
      description: {
        es: 'Actualización continua en medicina estética y tecnologías aplicadas, priorizando la seguridad y el acompañamiento responsable.',
        en: 'Ongoing medical education in aesthetic medicine and applied technologies, prioritizing safety and responsible care.',
      },
      isProvisional: true,
    },
    {
      id: 'philosophy',
      title: {
        es: 'Filosofía profesional',
        en: 'Professional Philosophy',
      },
      description: {
        es: 'Escuchar antes de indicar. Acompañar a cada persona con un abordaje ético, cercano y realista que respete su esencia.',
        en: 'Listen before recommending. Guide each patient with an ethical, warm, and realistic approach that respects their individuality.',
      },
      isProvisional: true,
    },
  ] satisfies DoctorBlock[],
  welcomeVideo: {
    isPublished: false, // Cambiar a `true` únicamente cuando se cargue el archivo de video real o URL autorizada.
    isProvisional: true,
    coverImage: assets.welcomeVideoCover,
    localVideoSrc: '',
    externalVideoUrl: '',
    title: {
      es: 'Video de bienvenida',
      en: 'Welcome video',
    },
    description: {
      es: 'Un mensaje de la Dra. Eve sobre su mirada y forma de trabajar.',
      en: 'A message from Dra. Eve about her vision and approach to patient care.',
    },
  } satisfies WelcomeVideoConfig,
};
