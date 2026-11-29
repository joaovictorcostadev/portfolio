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
    presentation: {
      greeting: 'Olá, eu sou',
      role: 'Desenvolvedor Full-Stack',
      paragraphs: [
        'Sou desenvolvedor full-stack com formação em Ciência da Computação e experiência no desenvolvimento de aplicações web e mobile. Atuo desde a concepção até o deploy de sistemas, com foco em performance, escalabilidade e boas práticas de engenharia de software.',
        'Trabalho com tecnologias como Laravel, Angular, Node.js, Flutter e PostgreSQL. Tenho experiência com CI/CD, Docker, ambientes AWS e otimização de queries. Busco sempre evoluir tecnicamente e contribuir para soluções eficientes e bem estruturadas.',
      ],
      stackLabel: 'Stack principal',
      cta: {
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      card: {
        title: 'Resumo Técnico',
        educationLabel: 'Formação',
        educationValue: 'Ciência da Computação',
        platformsLabel: 'Plataformas',
        platformsValue: 'Web & Mobile',
        focusLabel: 'Foco',
        focusValue: 'Performance & Escalabilidade',
        infraLabel: 'Infra & DevOps',
        infraValue: 'CI/CD, Docker & AWS',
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
    presentation: {
      greeting: "Hi, I'm",
      role: 'Full-Stack Developer',
      paragraphs: [
        "I'm a full-stack developer with a background in Computer Science and experience building web and mobile applications. I work across the full development lifecycle, with a focus on performance, scalability, and software engineering best practices.",
        "I work with technologies like Laravel, Angular, Node.js, Flutter, and PostgreSQL. I have hands-on experience with CI/CD, Docker, AWS environments, and query optimization. I'm always looking to grow technically and contribute to efficient, well-structured solutions.",
      ],
      stackLabel: 'Core stack',
      cta: {
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      card: {
        title: 'Tech Overview',
        educationLabel: 'Background',
        educationValue: 'Computer Science',
        platformsLabel: 'Platforms',
        platformsValue: 'Web & Mobile',
        focusLabel: 'Focus',
        focusValue: 'Performance & Scalability',
        infraLabel: 'Infra & DevOps',
        infraValue: 'CI/CD, Docker & AWS',
      },
    },
  },
};
