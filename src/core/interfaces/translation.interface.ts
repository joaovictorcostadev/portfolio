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

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  badge?: string;
  tags: string[];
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
      openMenu: string;
      closeMenu: string;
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
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitLabel: string;
    items: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    email: {
      label: string;
      hint: string;
      action: string;
      copy: string;
      copied: string;
    };
    whatsapp: {
      label: string;
      hint: string;
      action: string;
    };
    linkedin: {
      label: string;
      hint: string;
      action: string;
    };
  };
  footer: {
    rights: string;
  };
}
