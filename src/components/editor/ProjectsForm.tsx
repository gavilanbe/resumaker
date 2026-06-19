'use client';

import { useResumeStore } from '@/lib/store';

export default function ProjectsForm() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Proyectos</h3>
        <button onClick={addProject} className="text-xs text-blue-600 hover:text-blue-700 font-medium">+ Agregar</button>
      </div>
      {resume.projects.length === 0 && (
        <p className="text-xs text-gray-400 italic">No hay proyectos agregados</p>
      )}
      {resume.projects.map((proj) => (
        <div key={proj.id} className="p-3 border border-gray-200 rounded-lg space-y-2 bg-white">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-2 gap-2 flex-1">
              <input
                value={proj.name}
                onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                placeholder="Nombre del proyecto"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={proj.url}
                onChange={(e) => updateProject(proj.id, 'url', e.target.value)}
                placeholder="URL (opcional)"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={proj.technologies}
                onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                placeholder="Tecnologías: React, Node.js..."
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <button onClick={() => removeProject(proj.id)} className="ml-2 text-gray-400 hover:text-red-500 text-lg leading-none">&times;</button>
          </div>
          <textarea
            value={proj.description}
            onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
            placeholder="Descripción del proyecto..."
            rows={2}
            className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
          />
        </div>
      ))}
    </div>
  );
}
