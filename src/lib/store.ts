import { create } from 'zustand';
import { Resume, emptyResume, Experience, Education, Language, Project, Certification, TemplateId, FontId } from './types';
import { v4 as uuid } from 'uuid';
import { saveResume } from './storage';

interface ResumeStore {
  resume: Resume;
  setResume: (resume: Resume) => void;
  initNew: () => void;
  updatePersonalInfo: (field: string, value: string) => void;
  setTemplateId: (id: TemplateId) => void;
  setColorId: (id: string) => void;
  setFontId: (id: FontId) => void;
  setPhoto: (photo: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, field: string, value: string | boolean) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, field: string, value: string) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;
  addLanguage: () => void;
  updateLanguage: (id: string, field: string, value: string) => void;
  removeLanguage: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, field: string, value: string) => void;
  removeProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, field: string, value: string) => void;
  removeCertification: (id: string) => void;
}

function persist(resume: Resume): Resume {
  const updated = { ...resume, updatedAt: new Date().toISOString() };
  saveResume(updated);
  return updated;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  resume: { id: '', ...emptyResume, updatedAt: '' },

  setResume: (resume) => set({ resume: { ...resume, projects: resume.projects || [], certifications: resume.certifications || [] } }),

  initNew: () =>
    set({
      resume: {
        id: uuid(),
        ...emptyResume,
        updatedAt: new Date().toISOString(),
      },
    }),

  updatePersonalInfo: (field, value) =>
    set((state) => {
      const resume = {
        ...state.resume,
        personalInfo: { ...state.resume.personalInfo, [field]: value },
      };
      return { resume: persist(resume) };
    }),

  setTemplateId: (templateId) =>
    set((state) => ({ resume: persist({ ...state.resume, templateId }) })),

  setColorId: (colorId) =>
    set((state) => ({ resume: persist({ ...state.resume, colorId }) })),

  setFontId: (fontId) =>
    set((state) => ({ resume: persist({ ...state.resume, fontId }) })),

  setPhoto: (photo) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        personalInfo: { ...state.resume.personalInfo, photo },
      }),
    })),

  addExperience: () =>
    set((state) => {
      const exp: Experience = { id: uuid(), company: '', position: '', startDate: '', endDate: '', current: false, description: '' };
      return { resume: persist({ ...state.resume, experience: [...state.resume.experience, exp] }) };
    }),

  updateExperience: (id, field, value) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        experience: state.resume.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
      }),
    })),

  removeExperience: (id) =>
    set((state) => ({
      resume: persist({ ...state.resume, experience: state.resume.experience.filter((e) => e.id !== id) }),
    })),

  addEducation: () =>
    set((state) => {
      const edu: Education = { id: uuid(), institution: '', degree: '', field: '', startDate: '', endDate: '' };
      return { resume: persist({ ...state.resume, education: [...state.resume.education, edu] }) };
    }),

  updateEducation: (id, field, value) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        education: state.resume.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
      }),
    })),

  removeEducation: (id) =>
    set((state) => ({
      resume: persist({ ...state.resume, education: state.resume.education.filter((e) => e.id !== id) }),
    })),

  addSkill: (skill) =>
    set((state) => {
      if (!skill.trim() || state.resume.skills.includes(skill.trim())) return state;
      return { resume: persist({ ...state.resume, skills: [...state.resume.skills, skill.trim()] }) };
    }),

  removeSkill: (index) =>
    set((state) => ({
      resume: persist({ ...state.resume, skills: state.resume.skills.filter((_, i) => i !== index) }),
    })),

  addLanguage: () =>
    set((state) => {
      const lang: Language = { id: uuid(), language: '', level: 'intermediate' };
      return { resume: persist({ ...state.resume, languages: [...state.resume.languages, lang] }) };
    }),

  updateLanguage: (id, field, value) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        languages: state.resume.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)),
      }),
    })),

  removeLanguage: (id) =>
    set((state) => ({
      resume: persist({ ...state.resume, languages: state.resume.languages.filter((l) => l.id !== id) }),
    })),

  addProject: () =>
    set((state) => {
      const proj: Project = { id: uuid(), name: '', description: '', url: '', technologies: '' };
      return { resume: persist({ ...state.resume, projects: [...state.resume.projects, proj] }) };
    }),

  updateProject: (id, field, value) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        projects: state.resume.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
      }),
    })),

  removeProject: (id) =>
    set((state) => ({
      resume: persist({ ...state.resume, projects: state.resume.projects.filter((p) => p.id !== id) }),
    })),

  addCertification: () =>
    set((state) => {
      const cert: Certification = { id: uuid(), name: '', issuer: '', date: '', url: '' };
      return { resume: persist({ ...state.resume, certifications: [...state.resume.certifications, cert] }) };
    }),

  updateCertification: (id, field, value) =>
    set((state) => ({
      resume: persist({
        ...state.resume,
        certifications: state.resume.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
      }),
    })),

  removeCertification: (id) =>
    set((state) => ({
      resume: persist({ ...state.resume, certifications: state.resume.certifications.filter((c) => c.id !== id) }),
    })),
}));
