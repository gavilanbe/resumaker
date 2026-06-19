import { Resume } from './types';

const STORAGE_KEY = 'resumaker_resumes';

export function loadResumes(): Resume[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  const parsed: Resume[] = raw ? JSON.parse(raw) : [];
  return parsed.map((r) => ({ ...r, projects: r.projects || [], certifications: r.certifications || [] }));
}

export function saveResume(resume: Resume): void {
  const resumes = loadResumes();
  const idx = resumes.findIndex((r) => r.id === resume.id);
  if (idx >= 0) {
    resumes[idx] = resume;
  } else {
    resumes.push(resume);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function deleteResume(id: string): void {
  const resumes = loadResumes().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function getResume(id: string): Resume | undefined {
  return loadResumes().find((r) => r.id === id);
}
