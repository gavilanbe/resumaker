'use client';

import { useResumeStore } from '@/lib/store';

export default function ExperienceForm() {
  const { resume, addExperience, updateExperience, removeExperience } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Experiencia
        </h3>
        <button
          onClick={addExperience}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          + Agregar
        </button>
      </div>
      {resume.experience.length === 0 && (
        <p className="text-xs text-gray-400 italic">No hay experiencia agregada</p>
      )}
      {resume.experience.map((exp) => (
        <div key={exp.id} className="p-3 border border-gray-200 rounded-lg space-y-2 bg-white">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-2 gap-2 flex-1">
              <input
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                placeholder="Cargo"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                placeholder="Empresa"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                disabled={exp.current}
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:opacity-50"
              />
            </div>
            <button
              onClick={() => removeExperience(exp.id)}
              className="ml-2 text-gray-400 hover:text-red-500 text-lg leading-none"
            >
              &times;
            </button>
          </div>
          <label className="flex items-center gap-2 text-xs text-gray-600">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
              className="rounded"
            />
            Trabajo actual
          </label>
          <textarea
            value={exp.description}
            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
            placeholder="Describe tus logros y responsabilidades..."
            rows={2}
            className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
          />
        </div>
      ))}
    </div>
  );
}
