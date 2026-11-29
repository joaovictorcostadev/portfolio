import { SocialLink } from '../interfaces/profile.interface';

export const PROFILE_DATA = {
  name: 'João Victor Costa',
  email: 'joaovictorcosta.dev@gmail.com',
  whatsappDisplay: '+55 (62) 99254-3166',
  linkedinHandle: 'in/jvcostadev',
  techStack: [
    'Laravel',
    'Angular',
    'Node.js',
    'Flutter',
    'PostgreSQL',
    'Docker',
    'AWS',
    'CI/CD',
  ],
  socialLinks: [
    {
      id: 'whatsapp',
      url: 'https://wa.me/5562992543166',
      iconClass: 'fa-brands fa-whatsapp',
      labelKey: 'whatsapp',
    },
    {
      id: 'linkedin',
      url: 'https://www.linkedin.com/in/jvcostadev/',
      iconClass: 'fa-brands fa-linkedin-in',
      labelKey: 'linkedin',
    },
    {
      id: 'github',
      url: 'https://github.com/joaovictorcostadev',
      iconClass: 'fa-brands fa-github',
      labelKey: 'github',
    },
  ] satisfies SocialLink[],
} as const;
