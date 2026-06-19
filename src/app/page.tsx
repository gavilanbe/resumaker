'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Resume, getCompletenessScore, colorPresets } from '@/lib/types';
import { loadResumes, deleteResume } from '@/lib/storage';

const templateNames: Record<string, string> = {
  executive: 'Ejecutivo',
  modern: 'Moderno',
  creative: 'Creativo',
  professional: 'Profesional',
  minimal: 'Minimal',
  dataeng: 'Data Eng',
};

export default function Home() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const router = useRouter();

  useEffect(() => {
    setResumes(loadResumes());
  }, []);

  const handleDelete = (id: string) => {
    deleteResume(id);
    setResumes(loadResumes());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto py-20 px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight">Resumaker</h1>
          <p className="text-lg text-gray-500 mt-4 max-w-lg mx-auto">
            Crea CVs profesionales y bonitos en minutos. Elige entre 5 templates, personaliza colores y fuentes, y descarga en PDF.
          </p>
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => router.push('/editor')}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold shadow-lg shadow-blue-600/20"
            >
              Crear nuevo CV
            </button>
          </div>
          {/* Template thumbnails */}
          <div className="flex justify-center gap-3 mt-10">
            {['executive', 'modern', 'creative', 'professional', 'minimal', 'dataeng'].map((t) => (
              <div key={t} className="text-center">
                <div
                  className="w-16 h-20 rounded-lg border-2 border-gray-200 bg-gray-50 flex items-center justify-center text-[8px] text-gray-400 font-medium uppercase tracking-wider hover:border-blue-400 transition-colors cursor-default"
                >
                  {t.slice(0, 3)}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 block">{templateNames[t]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Saved CVs */}
      <div className="max-w-3xl mx-auto py-12 px-4">
        {resumes.length > 0 && (
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
              Tus CVs guardados ({resumes.length})
            </h2>
            <div className="space-y-3">
              {resumes.map((r) => {
                const score = getCompletenessScore(r);
                const preset = colorPresets.find((c) => c.id === r.colorId);
                return (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <button
                      onClick={() => router.push(`/editor?id=${r.id}`)}
                      className="flex-1 text-left flex items-center gap-4"
                    >
                      {/* Color dot */}
                      <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: preset?.primary || '#2563eb' }} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 text-sm truncate">
                          {r.personalInfo.name || 'Sin nombre'}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {r.personalInfo.title || 'Sin titulo'} &middot; {templateNames[r.templateId] || r.templateId} &middot;{' '}
                          {new Date(r.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      {/* Completeness */}
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${score}%`, backgroundColor: score >= 70 ? '#22c55e' : score >= 40 ? '#f59e0b' : '#ef4444' }}
                          />
                        </div>
                        <span className="text-xs text-gray-400 w-8">{score}%</span>
                      </div>
                    </button>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-xs text-gray-400 hover:text-red-500 ml-4 px-2 py-1"
                    >
                      Eliminar
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {resumes.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">
            No tienes CVs guardados. Crea tu primero arriba.
          </div>
        )}
      </div>
    </div>
  );
}
