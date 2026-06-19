'use client';

import { useState } from 'react';
import { useResumeStore } from '@/lib/store';

export default function SkillsForm() {
  const { resume, addSkill, removeSkill, addLanguage, updateLanguage, removeLanguage } =
    useResumeStore();
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    addSkill(newSkill);
    setNewSkill('');
  };

  return (
    <div className="space-y-4">
      {/* Skills */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Habilidades
        </h3>
        <div className="flex gap-2">
          <input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
            placeholder="Ej: React, TypeScript..."
            className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
          />
          <button
            onClick={handleAddSkill}
            className="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            +
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {resume.skills.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
            >
              {skill}
              <button
                onClick={() => removeSkill(i)}
                className="text-blue-400 hover:text-red-500 leading-none"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Idiomas</h3>
          <button
            onClick={addLanguage}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium"
          >
            + Agregar
          </button>
        </div>
        {resume.languages.map((lang) => (
          <div key={lang.id} className="flex items-center gap-2">
            <input
              value={lang.language}
              onChange={(e) => updateLanguage(lang.id, 'language', e.target.value)}
              placeholder="Idioma"
              className="flex-1 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <select
              value={lang.level}
              onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
              className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
            >
              <option value="native">Nativo</option>
              <option value="fluent">Fluido</option>
              <option value="advanced">Avanzado</option>
              <option value="intermediate">Intermedio</option>
              <option value="basic">Básico</option>
            </select>
            <button
              onClick={() => removeLanguage(lang.id)}
              className="text-gray-400 hover:text-red-500"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
