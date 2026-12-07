import type { TranslationDictionary } from './types';

export const es: TranslationDictionary = {
  nav: {
    inicio: 'Inicio',
    tratamientos: 'Tratamientos',
    draEve: 'Dra. Eve',
    resultados: 'Experiencias',
    contacto: 'Contacto',
    whatsappCta: 'Consultar por WhatsApp',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    languageLabel: 'Idioma',
    skipToContent: 'Ir al contenido principal',
  },
  hero: {
    kicker: 'MEDICINA ESTÉTICA · CÓRDOBA',
    titleLine1: 'Cuidamos tu estética,',
    titleLine2: 'pero sobre todo tu salud.',
    slogan: 'Cuidamos tu estética, pero sobre todo tu salud.',
    description:
      'En KUPER Medicina Estética brindamos tratamientos personalizados, criterio médico y una atención de confianza.',
    primaryCta: 'Coordiná tu evaluación',
    secondaryCta: 'Conocé nuestros tratamientos',
    location: 'Nueva Córdoba, Argentina',
    provisionalBadge: 'Imagen referencial provisional · Pendiente de fotografía definitiva',
    values: {
      medicalCriteria: 'Criterio médico',
      personalizedCare: 'Atención personalizada',
      naturalApproach: 'Enfoque natural',
    },
  },
  treatments: {
    kicker: 'ENCONTRÁ TU TRATAMIENTO',
    titleLine1: 'Cada persona es única.',
    titleLine2: 'Su tratamiento también.',
    description:
      'Tratamientos personalizados y adaptados a tus objetivos, priorizando tu salud, el criterio médico y la naturalidad.',
    exploreButton: 'Conocer tratamiento',
    emptyState: 'No hay tratamientos publicados en esta categoría por el momento.',
    provisionalNote: 'Catálogo inicial provisional sujeto a validación profesional de KUPER.',
    modal: {
      generalInfoTitle: 'Información general',
      faqTitle: 'Preguntas frecuentes',
      noFaqFallback:
        'Las pautas particulares, la duración y el plan adecuado se evalúan de forma individual durante la consulta médica presencial.',
      evaluationNoticeTitle: 'Evaluación médica previa',
      evaluationNoticeBody:
        'Cada tratamiento requiere una valoración profesional personalizada para confirmar su indicación y adaptarlo a tus necesidades.',
      whatsappButton: 'Consultar por WhatsApp',
      closeLabel: 'Cerrar detalle del tratamiento',
    },
  },
  doctor: {
    kicker: 'CONFIANZA',
    titleLine1: 'Conocé a la',
    titleLine2: 'Dra. Eve.',
    description:
      'Una mirada integral de la medicina estética, donde el conocimiento, la experiencia y el cuidado de tu salud se combinan para acompañarte con confianza.',
    quote: 'Medicina estética que respeta',
    quoteAccent: 'tu esencia.',
    cta: 'Coordiná tu evaluación',
    videoPendingBadge: 'Espacio preparado para video institucional',
    videoPendingNote:
      'El reproductor se habilitará al incorporar el video oficial autorizado de la Dra. Eve.',
    values: {
      personalizedCare: 'Atención personalizada',
      naturalHarmony: 'Enfoque natural y armónico',
      closeSupport: 'Acompañamiento cercano',
    },
  },
  results: {
    kicker: 'KUPER · MEDICINA ESTÉTICA',
    titleLine1: 'Experiencias de pacientes',
    titleLine2: 'que eligieron Kuper.',
    description:
      'Conocé las experiencias de quienes eligen KUPER, con atención de confianza, criterio médico y resultados naturales.',
    featuredLabel: 'Experiencia destacada',
    viewOriginalPost: 'Ver publicación original',
    viewDetail: 'Ver experiencia',
    pendingMaterialLabel: '',
    pendingMaterialNote:
      'Cada experiencia refleja un abordaje médico personalizado adaptado a las necesidades de cada paciente.',
    instagramUnavailable:
      'Consultá más sobre esta experiencia directamente con nuestro equipo por WhatsApp.',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    sliderAriaLabel: 'Control deslizante para comparar antes y después',
    emptyState: 'No hay experiencias disponibles en esta categoría por el momento.',
    bottomCtaTitle: '¿Querés saber qué tratamiento puede ser para vos?',
    bottomCtaDescription:
      'Contanos tu objetivo y te asesoramos de forma personalizada con criterio médico.',
    bottomCtaButton: 'Consultá por WhatsApp',
    modal: {
      consentNotice: 'Experiencia compartida por pacientes de KUPER Medicina Estética.',
      provisionalNotice:
        'Cada tratamiento comienza con una evaluación médica presencial para adaptarlo a tus facciones, objetivos y naturalidad.',
      whatsappButton: 'Consultá por WhatsApp',
      closeLabel: 'Cerrar detalle de la experiencia',
    },
  },
  contact: {
    kicker: 'CONTACTO Y EVALUACIÓN',
    titleLine1: 'Coordiná tu',
    titleLine2: 'evaluación.',
    description:
      'Demos el primer paso. Contanos qué tratamiento te interesa y nuestro equipo te brindará información clara para coordinar tu evaluación médica personalizada.',
    form: {
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu nombre',
      phoneLabel: 'WhatsApp o teléfono de contacto (opcional)',
      phonePlaceholder: 'Ej. +54 9 351 ...',
      treatmentLabel: 'Tratamiento de interés',
      treatmentPlaceholder: 'Elegí una opción',
      undecidedOption: 'Todavía no sé qué tratamiento elegir',
      messageLabel: 'Mensaje opcional',
      messagePlaceholder: 'Contanos brevemente tu consulta o disponibilidad horaria...',
      submitButton: 'Continuar por WhatsApp',
      privacyNote:
        'La información ingresada se utilizará para preparar tu consulta por WhatsApp. Evitá incluir información médica sensible.',
      reviewNotice:
        'Al continuar se abrirá WhatsApp con este texto prearmado para que puedas revisarlo antes de enviarlo.',
      copyMessageButton: 'Copiar mensaje',
      copiedFeedback: 'Mensaje copiado',
      devConfigWarning:
        'El número oficial de WhatsApp aún no está configurado en src/config/site.ts. Podés revisar o copiar el mensaje generado.',
      errors: {
        nameRequired: 'Por favor, ingresá tu nombre.',
        nameTooShort: 'El nombre debe tener al menos 2 caracteres.',
        phoneInvalid: 'Ingresá un número de teléfono válido (entre 7 y 20 caracteres).',
        treatmentRequired: 'Elegí un tratamiento de interés o la opción de orientación.',
      },
    },
    firstVisit: {
      title: 'Tu primera consulta',
      steps: [
        {
          number: '01.',
          title: 'Nos escribís.',
          description: 'Contanos qué tratamiento te interesa.',
        },
        {
          number: '02.',
          title: 'Te escuchamos.',
          description: 'Nuestro equipo te brinda la información disponible.',
        },
        {
          number: '03.',
          title: 'Coordinamos tu evaluación.',
          description: 'Acordamos los próximos pasos según tus necesidades.',
        },
      ],
    },
    preview: {
      title: 'Vista previa del mensaje',
      subtitle: 'Revisalo antes de enviarlo por WhatsApp',
    },
    info: {
      whatsappUnconfigured: 'WhatsApp oficial pendiente de configuración',
      instagramUnconfigured: 'Instagram oficial pendiente de configuración',
    },
  },
  footer: {
    tagline: 'Cuidamos tu estética, pero sobre todo tu salud.',
    subtitle:
      'En KUPER Medicina Estética brindamos tratamientos personalizados, criterio médico y una atención de confianza en Nueva Córdoba, Argentina.',
    navigationTitle: 'Navegación',
    followTitle: 'Seguinos en redes',
    contactTitle: 'Contacto',
    privacyLink: 'Política de privacidad',
    copyrightPrefix: 'KUPER Medicina Estética',
    rightsReserved: 'Todos los derechos reservados.',
    developedBy: 'Desarrollo digital por',
    privacyModal: {
      title: 'Política de privacidad',
      paragraphs: [
        'Este sitio web institucional de KUPER Medicina Estética tiene fines exclusivamente informativos y facilita el contacto directo con nuestro equipo a través de WhatsApp.',
        'Los datos que ingreses en el formulario de consulta no se almacenan en el navegador ni se envían a bases de datos externas o servicios de terceros: únicamente se utilizan en el momento para preparar el mensaje que vos elegís revisar y enviar por WhatsApp.',
        'Por tu privacidad, te pedimos no incluir información médica sensible ni historias clínicas en los mensajes iniciales.',
      ],
      close: 'Cerrar',
    },
  },
  whatsapp: {
    unconfiguredNotice:
      'Canal de WhatsApp pendiente de configuración oficial en src/config/site.ts.',
    floatingLabel: 'Consultar por WhatsApp',
    copyPromptLabel: 'Copiar mensaje sugerido',
  },
};
