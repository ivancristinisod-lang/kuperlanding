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
    id: 'experiencia-eliminacion-arrugas',
    order: 1,
    category: 'facial',
    isFeatured: true,
    isPublished: true,
    isProvisional: true,
    hasPatientConsent: false,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: { ...assets.treatments.deepFacialCleansing, src: '/images/brand/treatments-banner.png', alt: { es: 'Imagen ilustrativa de cuidado facial', en: 'Illustrative facial care image' } },
    instagramUrl: siteConfig.instagramUrl,
    date: null,
    name: {
      es: 'Eliminación de arrugas',
      en: 'Wrinkle reduction',
    },
    description: {
      es: 'Tratamiento orientado a suavizar líneas de expresión y arrugas, preservando la naturalidad del rostro.',
      en: 'Treatment focused on softening expression lines and wrinkles while preserving facial naturalness.',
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
    id: 'experiencia-relleno-labios',
    order: 5,
    category: 'facial',
    isFeatured: false,
    isPublished: true,
    isProvisional: false,
    hasPatientConsent: true,
    beforeImage: null,
    afterImage: null,
    coverImage: null,
    placeholderImage: assets.results.lipsExperience,
    instagramUrl: null,
    date: null,
    name: {
      es: 'Relleno de labios',
      en: 'Lip enhancement',
    },
    description: {
      es: 'Definición, hidratación y volumen sutil con ácido hialurónico, respetando la armonía natural del rostro.',
      en: 'Subtle definition, hydration and volume with hyaluronic acid, respecting natural facial harmony.',
    },
  },
];
