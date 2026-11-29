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
}
