export type Language = 'pt' | 'en';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  technologies: string[];
}

export interface TranslationContent {
  header: {
    nav: {
      home: string;
      experience: string;
      projects: string;
      contact: string;
    };
    actions: {
      switchToLightMode: string;
      switchToDarkMode: string;
      switchToPortuguese: string;
      switchToEnglish: string;
    };
  };
  presentation: {
    greeting: string;
    role: string;
    paragraphs: [string, string];
    stackLabel: string;
    cta: {
      whatsapp: string;
      linkedin: string;
      github: string;
    };
    card: {
      title: string;
      educationLabel: string;
      educationValue: string;
      platformsLabel: string;
      platformsValue: string;
      focusLabel: string;
      focusValue: string;
      infraLabel: string;
      infraValue: string;
    };
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    items: ExperienceItem[];
  };
}
