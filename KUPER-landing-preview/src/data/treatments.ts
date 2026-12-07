import { assets, type ImageAsset } from '../config/assets';
import type { Locale } from '../config/site';

export type TreatmentCategory =
  | 'all'
  | 'facial'
  | 'regeneracion'
  | 'laser'
  | 'bienestar';

export interface TreatmentItem {
  id: string;
  order: number;
  category: Exclude<TreatmentCategory, 'all'>;
  isPublished: boolean;
  isProvisional: boolean;
  image?: ImageAsset;
  name: Record<Locale, string>;
  shortDescription: Record<Locale, string>;
  extendedDescription: Record<Locale, string>;
}

export const treatmentCategories: { id: TreatmentCategory; label: Record<Locale, string> }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'facial', label: { es: 'Facial', en: 'Facial' } },
  { id: 'regeneracion', label: { es: 'Regeneración', en: 'Regeneration' } },
  { id: 'laser', label: { es: 'Láser', en: 'Laser' } },
  { id: 'bienestar', label: { es: 'Bienestar', en: 'Wellness' } },
];

/**
 * CATÁLOGO DEFINITIVO DE 6 TRATAMIENTOS DE KUPER MEDICINA ESTÉTICA
 */
export const treatmentsData: TreatmentItem[] = [
  {
    id: 'relleno-de-labios',
    order: 1,
    category: 'facial',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.lipEnhancement,
    name: {
      es: 'Relleno de labios',
      en: 'Lip enhancement',
    },
    shortDescription: {
      es: 'Definición e hidratación labial con un resultado natural y armónico.',
      en: 'Lip definition and hydration with a natural, balanced finish.',
    },
    extendedDescription: {
      es: 'Procedimiento mínimamente invasivo con ácido hialurónico pensado para hidratar en profundidad, definir el contorno labial y aportar volumen sutil. Se planifica en consulta respetando siempre las proporciones y la expresión natural de tu rostro.',
      en: 'Minimally invasive hyaluronic acid procedure designed to deeply hydrate, define the lip contour, and add subtle volume while respecting your facial proportions and natural expression.',
    },
  },
  {
    id: 'rinomodelacion',
    order: 2,
    category: 'facial',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.noseContouring,
    name: {
      es: 'Rinomodelación',
      en: 'Non-surgical nose contouring',
    },
    shortDescription: {
      es: 'Armonización del perfil nasal sin cirugía, evaluada según tus facciones.',
      en: 'Non-surgical nasal profile balance tailored to your facial features.',
    },
    extendedDescription: {
      es: 'Técnica estética sin cirugía que permite suavizar irregularidades del dorso nasal o equilibrar la proyección de la punta mediante microaplicaciones precisas. Requiere evaluación anatómica previa con la Dra. Eve para confirmar su indicación.',
      en: 'Non-surgical aesthetic technique that softens subtle dorsal irregularities and balances nasal projection through precise micro-applications after an in-person anatomical assessment.',
    },
  },
  {
    id: 'plasma-capilar',
    order: 3,
    category: 'regeneracion',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.prpCapilar,
    name: {
      es: 'Plasma capilar',
      en: 'Hair PRP therapy',
    },
    shortDescription: {
      es: 'Bioestimulación del cuero cabelludo para fortalecer el folículo y el cabello.',
      en: 'Scalp biostimulation to nourish follicles and strengthen hair growth.',
    },
    extendedDescription: {
      es: 'Tratamiento autólogo de bioestimulación que emplea factores de crecimiento propios para nutrir el folículo piloso, mejorar la densidad capilar y acompañar la vitalidad del cuero cabelludo de manera progresiva y segura.',
      en: 'Autologous biostimulation treatment using your own growth factors to nourish hair follicles, support density, and progressively revitalize scalp health.',
    },
  },
  {
    id: 'depilacion-definitiva',
    order: 4,
    category: 'laser',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.laserDepilation,
    name: {
      es: 'Depilación definitiva',
      en: 'Laser hair removal',
    },
    shortDescription: {
      es: 'Tecnología láser aplicada para una piel suave y cuidada con seguimiento médico.',
      en: 'Applied laser technology for smooth skin with professional care.',
    },
    extendedDescription: {
      es: 'Protocolo de fotodepilación láser orientado a reducir progresivamente el vello y cuidar la textura de la piel. Los parámetros se regulan de forma personalizada según tu fototipo, zona a tratar y evolución en cada visita.',
      en: 'Laser hair removal protocol designed for progressive reduction while protecting skin texture, with parameters tailored to your skin phototype and target area.',
    },
  },
  {
    id: 'masajes-y-bienestar',
    order: 5,
    category: 'bienestar',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.wellnessCare,
    name: {
      es: 'Masajes y bienestar',
      en: 'Massage & wellness',
    },
    shortDescription: {
      es: 'Técnicas manuales orientadas a reducir tensiones y favorecer el equilibrio.',
      en: 'Manual techniques focused on relieving tension and supporting balance.',
    },
    extendedDescription: {
      es: 'Sesiones de bienestar corporal y relajación diseñadas para aliviar contracturas musculares, estimular la circulación y favorecer el descanso general en un ambiente sereno y cuidado.',
      en: 'Restorative body massage and relaxation sessions designed to ease muscle tension, support circulation, and promote overall calm in a serene clinical setting.',
    },
  },
  {
    id: 'limpieza-facial-profunda',
    order: 6,
    category: 'facial',
    isPublished: true,
    isProvisional: false,
    image: assets.treatments.deepFacialCleansing,
    name: {
      es: 'Limpieza facial profunda',
      en: 'Deep facial cleansing',
    },
    shortDescription: {
      es: 'Higiene, renovación e hidratación para una piel luminosa y equilibrada.',
      en: 'Deep cleansing, renewal, and hydration for radiant, balanced skin.',
    },
    extendedDescription: {
      es: 'Protocolo integral de cuidado cutáneo destinado a higienizar en profundidad, remover impurezas y células muertas, descongestionar los poros y devolver frescura, suavidad e hidratación según las necesidades de tu piel.',
      en: 'Comprehensive skin care protocol focused on deep purification, gentle exfoliation, pore decongestion, and restoring hydration and glow tailored to your skin type.',
    },
  },
];
