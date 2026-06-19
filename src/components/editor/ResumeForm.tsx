'use client';

import { useState, ReactNode } from 'react';
import PersonalInfoForm from './PersonalInfoForm';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';
import ProjectsForm from './ProjectsForm';
import CertificationsForm from './CertificationsForm';

function CollapsibleSection({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider hover:text-gray-600 transition-colors"
      >
        {title}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-200"
        style={{ maxHeight: open ? '2000px' : '0px', opacity: open ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}

export default function ResumeForm() {
  return (
    <div className="space-y-1 p-5 overflow-auto h-full">
      <CollapsibleSection title="Información Personal">
        <PersonalInfoForm />
      </CollapsibleSection>
      <div className="border-t border-gray-100" />
      <CollapsibleSection title="Experiencia">
        <ExperienceForm />
      </CollapsibleSection>
      <div className="border-t border-gray-100" />
      <CollapsibleSection title="Educación">
        <EducationForm />
      </CollapsibleSection>
      <div className="border-t border-gray-100" />
      <CollapsibleSection title="Habilidades e Idiomas">
        <SkillsForm />
      </CollapsibleSection>
      <div className="border-t border-gray-100" />
      <CollapsibleSection title="Proyectos" defaultOpen={false}>
        <ProjectsForm />
      </CollapsibleSection>
      <div className="border-t border-gray-100" />
      <CollapsibleSection title="Certificaciones" defaultOpen={false}>
        <CertificationsForm />
      </CollapsibleSection>
    </div>
  );
}
