export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  photo: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  technologies: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface Language {
  id: string;
  language: string;
  level: 'native' | 'fluent' | 'advanced' | 'intermediate' | 'basic';
}

export type TemplateId = 'executive' | 'creative' | 'minimal' | 'professional' | 'modern' | 'dataeng';

export interface ColorPreset {
  id: string;
  name: string;
  primary: string;
  light: string;
  dark: string;
}

export const colorPresets: ColorPreset[] = [
  { id: 'blue', name: 'Azul', primary: '#2563eb', light: '#eff6ff', dark: '#1e40af' },
  { id: 'slate', name: 'Grafito', primary: '#475569', light: '#f1f5f9', dark: '#1e293b' },
  { id: 'emerald', name: 'Esmeralda', primary: '#059669', light: '#ecfdf5', dark: '#065f46' },
  { id: 'rose', name: 'Rosa', primary: '#e11d48', light: '#fff1f2', dark: '#9f1239' },
  { id: 'violet', name: 'Violeta', primary: '#7c3aed', light: '#f5f3ff', dark: '#5b21b6' },
  { id: 'teal', name: 'Turquesa', primary: '#0d9488', light: '#f0fdfa', dark: '#134e4a' },
  { id: 'amber', name: 'Ámbar', primary: '#d97706', light: '#fffbeb', dark: '#92400e' },
  { id: 'red', name: 'Carmesí', primary: '#dc2626', light: '#fef2f2', dark: '#991b1b' },
];

export type FontId = 'inter' | 'merriweather' | 'playfair' | 'roboto' | 'lora' | 'raleway';

export interface FontPreset {
  id: FontId;
  name: string;
  family: string;
  className: string;
  category: string;
}

export const fontPresets: FontPreset[] = [
  { id: 'inter', name: 'Inter', family: "'Inter', system-ui, sans-serif", className: 'font-inter', category: 'Sans-serif' },
  { id: 'roboto', name: 'Roboto', family: "'Roboto', sans-serif", className: 'font-roboto', category: 'Sans-serif' },
  { id: 'raleway', name: 'Raleway', family: "'Raleway', sans-serif", className: 'font-raleway', category: 'Sans-serif' },
  { id: 'merriweather', name: 'Merriweather', family: "'Merriweather', serif", className: 'font-merriweather', category: 'Serif' },
  { id: 'playfair', name: 'Playfair', family: "'Playfair Display', serif", className: 'font-playfair', category: 'Serif' },
  { id: 'lora', name: 'Lora', family: "'Lora', serif", className: 'font-lora', category: 'Serif' },
];

export interface Resume {
  id: string;
  templateId: TemplateId;
  colorId: string;
  fontId: FontId;
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  skills: string[];
  languages: Language[];
  updatedAt: string;
}

export interface TemplateProps {
  resume: Resume;
  color: ColorPreset;
  font: FontPreset;
}

export const emptyResume: Omit<Resume, 'id' | 'updatedAt'> = {
  templateId: 'executive',
  colorId: 'blue',
  fontId: 'inter',
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
    photo: '',
  },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  skills: [],
  languages: [],
};

export const samplePreviewResume: Omit<Resume, 'id' | 'updatedAt'> = {
  templateId: 'executive',
  colorId: 'blue',
  fontId: 'inter',
  personalInfo: {
    name: 'María García López',
    title: 'Senior Frontend Developer',
    email: 'maria@email.com',
    phone: '+34 612 345 678',
    location: 'Madrid, España',
    website: 'mariagarcia.dev',
    summary: 'Desarrolladora frontend con 6+ años de experiencia construyendo aplicaciones web escalables y de alto rendimiento.',
    photo: '',
  },
  experience: [
    { id: '1', company: 'TechCorp', position: 'Senior Frontend Developer', startDate: '2022-01', endDate: '', current: true, description: '• Lideré la migración a Next.js, mejorando rendimiento un 40%\n• Implementé design system utilizado por 5 equipos' },
    { id: '2', company: 'StartupXYZ', position: 'Frontend Developer', startDate: '2019-06', endDate: '2021-12', current: false, description: '• Desarrollé dashboard SaaS con React y TypeScript\n• Implementé tests E2E con 90% de cobertura' },
  ],
  education: [
    { id: '1', institution: 'Universidad Politécnica de Madrid', degree: 'Grado', field: 'Ingeniería Informática', startDate: '2014-09', endDate: '2018-06' },
  ],
  projects: [
    { id: '1', name: 'Design System OSS', description: 'Librería de componentes React con 500+ estrellas en GitHub', url: 'github.com/maria/ds', technologies: 'React, TypeScript, Storybook' },
  ],
  certifications: [
    { id: '1', name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '2023-03', url: '' },
  ],
  skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind CSS', 'GraphQL', 'Git', 'Figma'],
  languages: [
    { id: '1', language: 'Español', level: 'native' },
    { id: '2', language: 'Inglés', level: 'fluent' },
  ],
};

export function getColor(id: string): ColorPreset {
  return colorPresets.find((c) => c.id === id) || colorPresets[0];
}

export function getFont(id: string): FontPreset {
  return fontPresets.find((f) => f.id === id) || fontPresets[0];
}

export function formatDate(d: string): string {
  if (!d) return '';
  const [y, m] = d.split('-');
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${months[parseInt(m) - 1]} ${y}`;
}

export const levelLabels: Record<string, string> = {
  native: 'Nativo',
  fluent: 'Fluido',
  advanced: 'Avanzado',
  intermediate: 'Intermedio',
  basic: 'Básico',
};

export function getCompletenessScore(resume: Resume): number {
  let score = 0;
  const p = resume.personalInfo;
  if (p.name) score += 15;
  if (p.title) score += 10;
  if (p.email) score += 5;
  if (p.phone) score += 5;
  if (p.summary && p.summary.length > 30) score += 15;
  if (resume.experience.length > 0) score += 20;
  if (resume.education.length > 0) score += 10;
  if (resume.skills.length >= 3) score += 10;
  if (resume.languages.length > 0) score += 5;
  if ((resume.projects || []).length > 0) score += 5;
  return Math.min(score, 100);
}
