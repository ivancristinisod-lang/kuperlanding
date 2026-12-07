export interface ImageAsset {
  src: string;
  alt: {
    es: string;
    en: string;
  };
  aspectRatio: string;
  objectFit: 'cover' | 'contain';
  objectPosition: string;
  isProvisionalMock: boolean;
}

/**
 * RECURSOS GRÁFICOS CENTRALIZADOS
 * Reemplazar las rutas `src` y cambiar `isProvisionalMock` a `false` cuando se carguen
 * las fotografías definitivas autorizadas de la Dra. Eve y del centro KUPER.
 */
export const assets = {
  brandLogo: '/images/brand/kuper-logo.png',

  heroDoctor: {
    src: '/images/brand/hero-dra-eve.png',
    alt: {
      es: 'Dra. Eve en consultorio luminoso de KUPER Medicina Estética',
      en: 'Dra. Eve at KUPER Medicina Estética sunlit consultation studio',
    },
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    objectPosition: '46% 95%',
    isProvisionalMock: false,
  } satisfies ImageAsset,

  treatmentsBanner: {
    src: '/images/brand/treatments-banner.png',
    alt: {
      es: 'Cuidado estético facial con enfoque natural en KUPER Medicina Estética',
      en: 'Natural facial aesthetic care at KUPER Medicina Estética',
    },
    aspectRatio: '3 / 1',
    objectFit: 'cover',
    objectPosition: 'right 22%',
    isProvisionalMock: false,
  } satisfies ImageAsset,

  resultsBanner: {
    src: '/src/assets/images/treatments_banner_skin_1796653732258.jpg',
    alt: {
      es: 'Cuidado estético facial con enfoque natural en ambiente clínico cálido',
      en: 'Natural facial aesthetic care in a warm clinical setting',
    },
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    objectPosition: 'right 20%',
    isProvisionalMock: false,
  } satisfies ImageAsset,

  doctorPortrait: {
    src: '/images/brand/dra-eve-portrait.png',
    alt: {
      es: 'Dra. Eve con ambo KUPER Medicina Estética en consultorio',
      en: 'Dra. Eve wearing KUPER Medicina Estética coat in clinic studio',
    },
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    objectPosition: '46% 18%',
    isProvisionalMock: false,
  } satisfies ImageAsset,

  doctorConsultation: {
    src: '/src/assets/images/doctor_consultation_1796653731510.jpg',
    alt: {
      es: 'Instancia de evaluación y escucha personalizada en consultorio (imagen referencial provisional)',
      en: 'Personalized medical aesthetics evaluation consultation (provisional reference image)',
    },
    aspectRatio: '4 / 3',
    objectFit: 'cover',
    objectPosition: 'center center',
    isProvisionalMock: true,
  } satisfies ImageAsset,

  welcomeVideoCover: {
    src: '/src/assets/images/hero_kuper_clinic_1796653731070.jpg',
    alt: {
      es: 'Portada provisional del video institucional de bienvenida',
      en: 'Provisional cover for institutional welcome video',
    },
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    objectPosition: 'right top',
    isProvisionalMock: true,
  } satisfies ImageAsset,

  contactSidebar: {
    src: '/images/brand/dra-eve-contacto.png',
    alt: {
      es: 'Dra. Eve en consultorio de KUPER Medicina Estética lista para coordinar tu evaluación',
      en: 'Dra. Eve at KUPER Medicina Estética studio ready to schedule your evaluation',
    },
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    objectPosition: '10% 18%',
    isProvisionalMock: false,
  } satisfies ImageAsset,

  treatments: {
    lipEnhancement: {
      src: '/src/assets/images/treatment_lips_editorial_1796654752219.jpg',
      alt: {
        es: 'Relleno de labios con resultado natural en KUPER Medicina Estética',
        en: 'Natural lip enhancement at KUPER Medicina Estética',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: 'center 62%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    noseContouring: {
      src: '/src/assets/images/treatment_nose_profile_1796654752355.jpg',
      alt: {
        es: 'Rinomodelación y armonización del perfil nasal en KUPER Medicina Estética',
        en: 'Non-surgical nose contouring at KUPER Medicina Estética',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: '55% 42%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    prpCapilar: {
      src: '/images/brand/treatment-plasma-capilar.png',
      alt: {
        es: 'Aplicación de plasma capilar en KUPER Medicina Estética',
        en: 'Hair PRP treatment at KUPER Medicina Estética',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: 'center center',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    laserDepilation: {
      src: '/src/assets/images/treatment_laser_leg_1796654754436.jpg',
      alt: {
        es: 'Depilación definitiva con tecnología láser aplicada',
        en: 'Laser hair removal with applied clinical technology',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: '45% 58%',
      isProvisionalMock: true,
    } satisfies ImageAsset,
    wellnessCare: {
      src: '/src/assets/images/treatment_wellness_care_1796653732373.jpg',
      alt: {
        es: 'Masajes y bienestar en ambiente clínico sereno',
        en: 'Facial massage and wellness session',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: 'center 40%',
      isProvisionalMock: true,
    } satisfies ImageAsset,
    deepFacialCleansing: {
      src: '/src/assets/images/treatment_facial_aesthetic_1796653731628.jpg',
      alt: {
        es: 'Limpieza facial profunda para una piel luminosa y saludable',
        en: 'Deep facial cleansing for radiant and healthy skin',
      },
      aspectRatio: '4 / 3',
      objectFit: 'cover',
      objectPosition: 'center 25%',
      isProvisionalMock: true,
    } satisfies ImageAsset,
  },

  results: {
    lipsExperience: {
      src: '/images/brand/exp-labios.png',
      alt: {
        es: 'Experiencia de relleno de labios natural en KUPER Medicina Estética',
        en: 'Natural lip enhancement experience at KUPER Medicina Estética',
      },
      aspectRatio: '16 / 10',
      objectFit: 'cover',
      objectPosition: '48% 50%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    prpCapilarExperience: {
      src: '/images/brand/exp-plasma-capilar.png',
      alt: {
        es: 'Experiencia de plasma capilar en KUPER Medicina Estética',
        en: 'Hair PRP experience at KUPER Medicina Estética',
      },
      aspectRatio: '16 / 10',
      objectFit: 'cover',
      objectPosition: 'center 38%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    rhinoplastyExperience: {
      src: '/images/brand/exp-rinoplastia.png',
      alt: {
        es: 'Experiencia de rinoplastia en KUPER Medicina Estética',
        en: 'Rhinoplasty experience at KUPER Medicina Estética',
      },
      aspectRatio: '16 / 10',
      objectFit: 'cover',
      objectPosition: '50% 58%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    tattooRemovalExperience: {
      src: '/images/brand/exp-tatuajes.png',
      alt: {
        es: 'Experiencia de remoción de tatuajes con láser en KUPER Medicina Estética',
        en: 'Laser tattoo removal experience at KUPER Medicina Estética',
      },
      aspectRatio: '16 / 10',
      objectFit: 'cover',
      objectPosition: 'center 42%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
    wartRemovalExperience: {
      src: '/images/brand/exp-verrugas.png',
      alt: {
        es: 'Experiencia de eliminación de verrugas en KUPER Medicina Estética',
        en: 'Wart removal experience at KUPER Medicina Estética',
      },
      aspectRatio: '16 / 10',
      objectFit: 'cover',
      objectPosition: 'center 22%',
      isProvisionalMock: false,
    } satisfies ImageAsset,
  },
} as const;
