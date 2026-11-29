export type Language = 'pt' | 'en';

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
}
