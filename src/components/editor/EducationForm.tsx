'use client';

import { useResumeStore } from '@/lib/store';

export default function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Educación
        </h3>
        <button
          onClick={addEducation}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          + Agregar
        </button>
      </div>
      {resume.education.length === 0 && (
        <p className="text-xs text-gray-400 italic">No hay educación agregada</p>
      )}
      {resume.education.map((edu) => (
        <div key={edu.id} className="p-3 border border-gray-200 rounded-lg space-y-2 bg-white">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-2 gap-2 flex-1">
              <input
                value={edu.institution}
                onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                placeholder="Institución"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                placeholder="Título"
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={edu.field}
                onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                placeholder="Campo de estudio"
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                type="month"
                value={edu.endDate}
                onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <button
              onClick={() => removeEducation(edu.id)}
              className="ml-2 text-gray-400 hover:text-red-500 text-lg leading-none"
            >
              &times;
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
