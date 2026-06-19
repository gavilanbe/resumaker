'use client';

import { useState } from 'react';
import { useResumeStore } from '@/lib/store';
import { getColor, getFont, TemplateId, TemplateProps, samplePreviewResume, Resume } from '@/lib/types';
import ExecutiveTemplate from '@/components/templates/ExecutiveTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import MinimalTemplate from '@/components/templates/MinimalTemplate';
import CreativeTemplate from '@/components/templates/CreativeTemplate';
import ProfessionalTemplate from '@/components/templates/ProfessionalTemplate';
import DataEngTemplate from '@/components/templates/DataEngTemplate';
import { ComponentType } from 'react';

const templateMap: Record<TemplateId, ComponentType<TemplateProps>> = {
  executive: ExecutiveTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  professional: ProfessionalTemplate,
  dataeng: DataEngTemplate,
};

function isResumeEmpty(r: Resume): boolean {
  return !r.personalInfo.name && !r.personalInfo.title && r.experience.length === 0 && r.education.length === 0 && r.skills.length === 0;
}

export default function ResumePreview() {
  const { resume } = useResumeStore();
  const [scale, setScale] = useState(0.55);
  const empty = isResumeEmpty(resume);

  const displayResume = empty
    ? { ...resume, ...samplePreviewResume, id: resume.id, updatedAt: resume.updatedAt } as Resume
    : resume;

  const Template = templateMap[displayResume.templateId];
  const color = getColor(displayResume.colorId);
  const font = getFont(displayResume.fontId);

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Zoom controls */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-2">
          <button onClick={() => setScale((s) => Math.max(0.3, s - 0.1))} className="w-7 h-7 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-500 hover:bg-gray-100 text-sm font-medium">-</button>
          <span className="text-xs text-gray-500 w-12 text-center">{Math.round(scale * 100)}%</span>
          <button onClick={() => setScale((s) => Math.min(1, s + 0.1))} className="w-7 h-7 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-500 hover:bg-gray-100 text-sm font-medium">+</button>
          <button onClick={() => setScale(0.55)} className="text-xs text-gray-400 hover:text-gray-600 ml-1">Reset</button>
        </div>
        {empty && (
          <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">Vista previa con datos de ejemplo</span>
        )}
      </div>

      <div className="flex-1 flex items-start justify-center overflow-auto bg-gray-100 p-6">
        <div
          id="resume-print-target"
          className="shadow-2xl rounded-sm overflow-hidden flex-shrink-0"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
            width: '210mm',
            minHeight: '297mm',
          }}
        >
          <Template resume={displayResume} color={color} font={font} />
        </div>
      </div>
    </div>
  );
}
