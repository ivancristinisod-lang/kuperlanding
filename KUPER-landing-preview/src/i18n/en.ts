import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  nav: {
    inicio: 'Home',
    tratamientos: 'Treatments',
    draEve: 'Dra. Eve',
    resultados: 'Experiences',
    contacto: 'Contact',
    whatsappCta: 'Message on WhatsApp',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
    skipToContent: 'Skip to main content',
  },
  hero: {
    kicker: 'AESTHETIC MEDICINE · CÓRDOBA',
    titleLine1: 'We care for your aesthetics,',
    titleLine2: 'but above all your health.',
    slogan: 'We care for your aesthetics, but above all your health.',
    description:
      'At KUPER Medicina Estética we provide personalized treatments, medical judgment, and trustworthy care.',
    primaryCta: 'Schedule your evaluation',
    secondaryCta: 'Explore our treatments',
    location: 'Nueva Córdoba, Argentina',
    provisionalBadge: 'Provisional reference image · Pending official clinic photography',
    values: {
      medicalCriteria: 'Medical criteria',
      personalizedCare: 'Personalized care',
      naturalApproach: 'Natural approach',
    },
  },
  treatments: {
    kicker: 'FIND YOUR TREATMENT',
    titleLine1: 'Every person is unique.',
    titleLine2: 'Their treatment is too.',
    description:
      'Personalized treatments tailored to your goals, prioritizing your health, medical judgment, and natural harmony.',
    exploreButton: 'View treatment',
    emptyState: 'There are currently no published treatments in this category.',
    provisionalNote: 'Provisional initial catalog pending professional validation by KUPER.',
    modal: {
      generalInfoTitle: 'General information',
      faqTitle: 'Frequently asked questions',
      noFaqFallback:
        'Specific guidelines, duration, and the appropriate plan are assessed individually during an in-person medical consultation.',
      evaluationNoticeTitle: 'Prior medical evaluation',
      evaluationNoticeBody:
        'Every treatment requires a personalized professional assessment to confirm suitability and tailor it to your needs.',
      whatsappButton: 'Message on WhatsApp',
      closeLabel: 'Close treatment details',
    },
  },
  doctor: {
    kicker: 'TRUST',
    titleLine1: 'Meet',
    titleLine2: 'Dra. Eve.',
    description:
      'A comprehensive vision of aesthetic medicine, where knowledge, experience, and care for your health come together to support you with confidence.',
    quote: 'Aesthetic medicine that respects',
    quoteAccent: 'your essence.',
    cta: 'Schedule your evaluation',
    videoPendingBadge: 'Slot prepared for institutional video',
    videoPendingNote:
      'The player will become active once Dra. Eve’s authorized video is uploaded.',
    values: {
      personalizedCare: 'Personalized care',
      naturalHarmony: 'Natural & harmonious approach',
      closeSupport: 'Close guidance',
    },
  },
  results: {
    kicker: 'KUPER · AESTHETIC MEDICINE',
    titleLine1: 'Experiences from patients',
    titleLine2: 'who chose Kuper.',
    description:
      'Discover the experiences of patients who choose KUPER for trustworthy care, medical judgment, and natural-looking results.',
    featuredLabel: 'Featured experience',
    viewOriginalPost: 'View original post',
    viewDetail: 'View experience',
    pendingMaterialLabel: '',
    pendingMaterialNote:
      'Each experience reflects an individualized medical approach tailored to each patient.',
    instagramUnavailable:
      'Ask our medical team directly on WhatsApp for more information about this treatment.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    sliderAriaLabel: 'Slider to compare before and after images',
    emptyState: 'No experiences are available in this category right now.',
    bottomCtaTitle: 'Want to know which treatment may suit you?',
    bottomCtaDescription:
      'Share your goals with us and receive personalized guidance backed by medical judgment.',
    bottomCtaButton: 'Message on WhatsApp',
    modal: {
      consentNotice: 'Experience shared by patients of KUPER Medicina Estética.',
      provisionalNotice:
        'Every treatment begins with an in-person medical evaluation tailored to your features, goals, and natural expression.',
      whatsappButton: 'Message on WhatsApp',
      closeLabel: 'Close experience details',
    },
  },
  contact: {
    kicker: 'CONTACT & EVALUATION',
    titleLine1: 'Coordinate your',
    titleLine2: 'evaluation.',
    description:
      'Take the first step. Tell us which treatment interests you and our team will share clear information to coordinate your personalized medical evaluation.',
    form: {
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'WhatsApp or contact phone (optional)',
      phonePlaceholder: 'e.g. +54 9 351 ...',
      treatmentLabel: 'Treatment of interest',
      treatmentPlaceholder: 'Choose an option',
      undecidedOption: 'I am not sure which treatment to choose yet',
      messageLabel: 'Optional message',
      messagePlaceholder: 'Briefly share your question or preferred schedule...',
      submitButton: 'Continue on WhatsApp',
      privacyNote:
        'The information entered will only be used to prepare your WhatsApp inquiry. Please avoid sharing sensitive medical details.',
      reviewNotice:
        'Continuing will open WhatsApp with this pre-filled message so you can review it before sending.',
      copyMessageButton: 'Copy message',
      copiedFeedback: 'Message copied',
      devConfigWarning:
        'The official WhatsApp number is not yet configured in src/config/site.ts. You can review or copy the generated message.',
      errors: {
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Name must be at least 2 characters long.',
        phoneInvalid: 'Please enter a valid phone number (7 to 20 characters).',
        treatmentRequired: 'Please select a treatment or choose guidance.',
      },
    },
    firstVisit: {
      title: 'Your first consultation',
      steps: [
        {
          number: '01.',
          title: 'You message us.',
          description: 'Tell us which treatment you are interested in.',
        },
        {
          number: '02.',
          title: 'We listen to you.',
          description: 'Our team shares all available information with you.',
        },
        {
          number: '03.',
          title: 'We coordinate your evaluation.',
          description: 'We agree on next steps tailored to your needs.',
        },
      ],
    },
    preview: {
      title: 'Message preview',
      subtitle: 'Review it before sending on WhatsApp',
    },
    info: {
      whatsappUnconfigured: 'Official WhatsApp pending setup',
      instagramUnconfigured: 'Official Instagram pending setup',
    },
  },
  footer: {
    tagline: 'We care for your aesthetics, but above all your health.',
    subtitle:
      'At KUPER Medicina Estética we provide personalized treatments, medical judgment, and trustworthy care in Nueva Córdoba, Argentina.',
    navigationTitle: 'Navigation',
    followTitle: 'Follow us',
    contactTitle: 'Contact',
    privacyLink: 'Privacy policy',
    copyrightPrefix: 'KUPER Medicina Estética',
    rightsReserved: 'All rights reserved.',
    developedBy: 'Digital development by',
    privacyModal: {
      title: 'Privacy policy',
      paragraphs: [
        'This institutional website for KUPER Medicina Estética is strictly informational and facilitates direct contact with our team via WhatsApp.',
        'Details entered in the inquiry form are not stored in the browser or sent to external databases or third parties: they are solely used to format the message you choose to review and send on WhatsApp.',
        'For your privacy, please refrain from including sensitive medical information or clinical records in initial messages.',
      ],
      close: 'Close',
    },
  },
  whatsapp: {
    unconfiguredNotice:
      'Official WhatsApp channel pending configuration in src/config/site.ts.',
    floatingLabel: 'Message on WhatsApp',
    copyPromptLabel: 'Copy suggested message',
  },
};
