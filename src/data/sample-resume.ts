import { Resume } from '@/lib/types';

export const sampleResume: Resume = {
  id: 'sample',
  templateId: 'executive',
  colorId: 'blue',
  fontId: 'inter',
  personalInfo: {
    name: 'Maria Garcia Lopez',
    title: 'Senior Frontend Developer',
    email: 'maria.garcia@email.com',
    phone: '+34 612 345 678',
    location: 'Madrid, Espana',
    website: 'mariagarcia.dev',
    photo: '',
    summary:
      'Desarrolladora frontend con 6+ anos de experiencia construyendo aplicaciones web escalables. Apasionada por el diseno de interfaces intuitivas y el rendimiento web. Experiencia liderando equipos y mentorizando desarrolladores junior.',
  },
  experience: [
    {
      id: '1',
      company: 'TechCorp',
      position: 'Senior Frontend Developer',
      startDate: '2022-01',
      endDate: '',
      current: true,
      description:
        '- Lidere la migracion de la plataforma a Next.js, mejorando el rendimiento un 40%\n- Implemente sistema de design tokens y component library utilizada por 5 equipos',
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Frontend Developer',
      startDate: '2019-06',
      endDate: '2021-12',
      current: false,
      description:
        '- Desarrolle el dashboard principal del producto SaaS con React y TypeScript\n- Implemente tests E2E con Cypress logrando 90% de cobertura',
    },
  ],
  education: [
    {
      id: '1',
      institution: 'Universidad Politecnica de Madrid',
      degree: 'Grado',
      field: 'Ingenieria Informatica',
      startDate: '2014-09',
      endDate: '2018-06',
    },
  ],
  projects: [
    {
      id: '1',
      name: 'Design System OSS',
      description: 'Libreria de componentes React con 500+ estrellas en GitHub',
      url: 'github.com/maria/ds',
      technologies: 'React, TypeScript, Storybook',
    },
  ],
  certifications: [
    {
      id: '1',
      name: 'AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-03',
      url: '',
    },
  ],
  skills: [
    'React',
    'TypeScript',
    'Next.js',
    'Node.js',
    'Tailwind CSS',
    'GraphQL',
    'Git',
    'Figma',
  ],
  languages: [
    { id: '1', language: 'Espanol', level: 'native' },
    { id: '2', language: 'Ingles', level: 'fluent' },
    { id: '3', language: 'Frances', level: 'basic' },
  ],
  updatedAt: new Date().toISOString(),
};
