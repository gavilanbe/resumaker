'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useResumeStore } from '@/lib/store';
import { getResume } from '@/lib/storage';
import { getColor, getFont, getCompletenessScore } from '@/lib/types';
import ResumeForm from '@/components/editor/ResumeForm';
import ResumePreview from '@/components/preview/ResumePreview';
import TemplateSelector from '@/components/templates/TemplateSelector';
import { Suspense } from 'react';

function EditorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { resume, setResume, initNew } = useResumeStore();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const existing = getResume(id);
      if (existing) {
        setResume(existing);
        return;
      }
    }
    initNew();
  }, [searchParams, setResume, initNew]);

  // Auto-save indicator
  useEffect(() => {
    if (!resume.updatedAt) return;
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1500);
    return () => clearTimeout(t);
  }, [resume.updatedAt]);

  const handleDownloadPdf = async () => {
    const { generatePdf } = await import('@/lib/pdf');
    await generatePdf(resume, getColor(resume.colorId));
  };

  if (!resume.id) return null;

  const score = getCompletenessScore(resume);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            &larr; Volver
          </button>
          <div className="h-4 w-px bg-gray-200" />
          <h1 className="text-sm font-semibold text-gray-800 truncate max-w-[200px]">
            {resume.personalInfo.name || 'Nuevo CV'}
          </h1>
          {/* Completeness */}
          <div className="flex items-center gap-2 ml-2">
            <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${score}%`, backgroundColor: score >= 70 ? '#22c55e' : score >= 40 ? '#f59e0b' : '#ef4444' }}
              />
            </div>
            <span className="text-xs text-gray-400">{score}%</span>
          </div>
          {/* Auto-save indicator */}
          <span className={`text-xs transition-opacity duration-300 ${saved ? 'opacity-100 text-green-500' : 'opacity-0'}`}>
            Guardado
          </span>
        </div>
        <button
          onClick={handleDownloadPdf}
          className="px-5 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
        >
          Descargar PDF
        </button>
      </div>

      {/* Editor split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel */}
        <div className="w-[440px] border-r border-gray-200 bg-white flex flex-col overflow-hidden shrink-0">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <TemplateSelector />
          </div>
          <div className="flex-1 overflow-auto">
            <ResumeForm />
          </div>
        </div>
        {/* Right panel */}
        <div className="flex-1 overflow-hidden">
          <ResumePreview />
        </div>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center text-gray-400">Cargando...</div>}>
      <EditorContent />
    </Suspense>
  );
}
