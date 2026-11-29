import { Language, TranslationContent } from '../interfaces/translation.interface';

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  pt: {
    header: {
      nav: {
        home: 'Início',
        experience: 'Experiência',
        projects: 'Projetos',
        contact: 'Contato',
      },
      actions: {
        switchToLightMode: 'Ativar modo claro',
        switchToDarkMode: 'Ativar modo escuro',
        switchToPortuguese: 'Mudar idioma para Português',
        switchToEnglish: 'Mudar idioma para Inglês',
      },
    },
  },
  en: {
    header: {
      nav: {
        home: 'Home',
        experience: 'Experience',
        projects: 'Projects',
        contact: 'Contact',
      },
      actions: {
        switchToLightMode: 'Switch to light mode',
        switchToDarkMode: 'Switch to dark mode',
        switchToPortuguese: 'Switch language to Portuguese',
        switchToEnglish: 'Switch language to English',
      },
    },
  },
};
