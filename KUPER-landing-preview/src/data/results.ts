import { assets, type ImageAsset } from '../config/assets';
import { siteConfig, type Locale } from '../config/site';

export type ResultCategory = 'all' | 'facial' | 'regeneracion' | 'laser';

export interface ResultCaseItem {
  id: string;
  order: number;
  category: Exclude<ResultCategory, 'all'>;
  isFeatured: boolean;
  isPublished: boolean;
  isProvisional: boolean;
  hasPatientConsent: boolean;
  beforeImage: string | null;
  afterImage: string | null;
  coverImage: string | null;
  placeholderImage?: ImageAsset;
  instagramUrl: string | null;
  date: string | null;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
}

export const resultCategories: { id: ResultCategory; label: Record<Locale, string> }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'facial', label: { es: 'Facial', en: 'Facial' } },
  { id: 'regeneracion', label: { es: 'Regeneración', en: 'Regeneration' } },
  { id: 'laser', label: { es: 'Láser', en: 'Laser' } },
];

export const resultsData: ResultCaseItem[] = [
  {
    id: 'experiencia-relleno-labios',
    order: 1,
    category: 'facial',
    isFeatured: true,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.lipsExperience,
    instagramUrl: siteConfig.instagramUrl,
    date: null,
    name: {
      es: 'Relleno de labios',
      en: 'Lip enhancement',
    },
    description: {
      es: 'Definición, hidratación y volumen sutil con ácido hialurónico, respetando la armonía y expresión natural de tu rostro.',
      en: 'Subtle definition, hydration, and volume with hyaluronic acid while preserving your natural facial harmony.',
    },
  },
  {
    id: 'experiencia-plasma-capilar',
    order: 2,
    category: 'regeneracion',
    isFeatured: false,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.prpCapilarExperience,
    instagramUrl: null,
    date: null,
    name: {
      es: 'Plasma capilar',
      en: 'Hair PRP therapy',
    },
    description: {
      es: 'Bioestimulación orientada a fortalecer el folículo y mejorar la densidad capilar.',
      en: 'Medical biostimulation focused on strengthening follicles and boosting hair density.',
    },
  },
  {
    id: 'experiencia-rinoplastia',
    order: 3,
    category: 'facial',
    isFeatured: false,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.rhinoplastyExperience,
    instagramUrl: null,
    date: null,
    name: {
      es: 'Rinoplastia',
      en: 'Rhinoplasty',
    },
    description: {
      es: 'Armonización nasal personalizada para equilibrar tus facciones con naturalidad.',
      en: 'Personalized nasal balancing tailored to harmonize with your natural features.',
    },
  },
  {
    id: 'experiencia-remocion-tatuajes',
    order: 4,
    category: 'laser',
    isFeatured: false,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.tattooRemovalExperience,
    instagramUrl: null,
    date: null,
    name: {
      es: 'Remoción de tatuajes',
      en: 'Laser tattoo removal',
    },
    description: {
      es: 'Sesiones láser progresivas para atenuar pigmentos cuidando la salud de tu piel.',
      en: 'Progressive laser sessions to safely fade pigments while protecting skin health.',
    },
  },
  {
    id: 'experiencia-eliminacion-verrugas',
    order: 5,
    category: 'laser',
    isFeatured: false,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.wartRemovalExperience,
    instagramUrl: null,
    date: null,
    name: {
      es: 'Eliminación de verrugas',
      en: 'Wart removal',
    },
    description: {
      es: 'Procedimiento preciso y ambulatorio para retirar lesiones cutáneas de forma segura.',
      en: 'Precise outpatient removal of skin lesions designed for gentle, safe healing.',
    },
  },
];
