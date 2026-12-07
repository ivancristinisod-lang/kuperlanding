export interface TranslationDictionary {
  nav: {
    inicio: string;
    tratamientos: string;
    draEve: string;
    resultados: string;
    contacto: string;
    whatsappCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    skipToContent: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    slogan: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    location: string;
    provisionalBadge: string;
    values: {
      medicalCriteria: string;
      personalizedCare: string;
      naturalApproach: string;
    };
  };
  treatments: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    exploreButton: string;
    emptyState: string;
    provisionalNote: string;
    modal: {
      generalInfoTitle: string;
      faqTitle: string;
      noFaqFallback: string;
      evaluationNoticeTitle: string;
      evaluationNoticeBody: string;
      whatsappButton: string;
      closeLabel: string;
    };
  };
  doctor: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    quote: string;
    quoteAccent: string;
    cta: string;
    videoPendingBadge: string;
    videoPendingNote: string;
    values: {
      personalizedCare: string;
      naturalHarmony: string;
      closeSupport: string;
    };
  };
  results: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    featuredLabel: string;
    viewOriginalPost: string;
    viewDetail: string;
    pendingMaterialLabel: string;
    pendingMaterialNote: string;
    instagramUnavailable: string;
    beforeLabel: string;
    afterLabel: string;
    sliderAriaLabel: string;
    emptyState: string;
    bottomCtaTitle: string;
    bottomCtaDescription: string;
    bottomCtaButton: string;
    modal: {
      consentNotice: string;
      provisionalNotice: string;
      whatsappButton: string;
      closeLabel: string;
    };
  };
  contact: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      treatmentLabel: string;
      treatmentPlaceholder: string;
      undecidedOption: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      privacyNote: string;
      reviewNotice: string;
      copyMessageButton: string;
      copiedFeedback: string;
      devConfigWarning: string;
      errors: {
        nameRequired: string;
        nameTooShort: string;
        phoneInvalid: string;
        treatmentRequired: string;
      };
    };
    firstVisit: {
      title: string;
      steps: {
        number: string;
        title: string;
        description: string;
      }[];
    };
    preview: {
      title: string;
      subtitle: string;
    };
    info: {
      whatsappUnconfigured: string;
      instagramUnconfigured: string;
    };
  };
  footer: {
    tagline: string;
    subtitle: string;
    navigationTitle: string;
    followTitle: string;
    contactTitle: string;
    privacyLink: string;
    copyrightPrefix: string;
    rightsReserved: string;
    developedBy: string;
    privacyModal: {
      title: string;
      paragraphs: string[];
      close: string;
    };
  };
  whatsapp: {
    unconfiguredNotice: string;
    floatingLabel: string;
    copyPromptLabel: string;
  };
}
