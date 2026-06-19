'use client';

import { useResumeStore } from '@/lib/store';
import { TemplateId, colorPresets, fontPresets } from '@/lib/types';

const templates: { id: TemplateId; name: string; desc: string }[] = [
  { id: 'executive', name: 'Executive', desc: 'Sidebar elegante' },
  { id: 'modern', name: 'Modern', desc: 'Dos columnas' },
  { id: 'creative', name: 'Creative', desc: 'Header con color' },
  { id: 'professional', name: 'Professional', desc: 'Clásico centrado' },
  { id: 'minimal', name: 'Minimal', desc: 'Ultra limpio' },
  { id: 'dataeng', name: 'Data Eng', desc: 'Tech + iconos' },
];

export default function TemplateSelector() {
  const { resume, setTemplateId, setColorId, setFontId } = useResumeStore();

  return (
    <div className="space-y-3">
      {/* Templates */}
      <div>
        <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Template</label>
        <div className="flex gap-1.5">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplateId(t.id)}
              className={`flex-1 py-2 px-1 rounded-lg border-2 transition-all text-center ${
                resume.templateId === t.id
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-100 hover:border-gray-200 bg-white'
              }`}
            >
              <span className="text-[10px] font-semibold text-gray-700 block leading-tight">{t.name}</span>
              <span className="text-[8px] text-gray-400 block mt-0.5">{t.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        {/* Colors */}
        <div>
          <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Color</label>
          <div className="flex gap-1.5">
            {colorPresets.map((c) => (
              <button
                key={c.id}
                onClick={() => setColorId(c.id)}
                className={`rounded-full transition-all duration-200 ${
                  resume.colorId === c.id
                    ? 'ring-2 ring-offset-2 scale-110'
                    : 'hover:scale-110 opacity-70 hover:opacity-100'
                }`}
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: c.primary,
                  '--tw-ring-color': c.primary,
                } as React.CSSProperties}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Fonts */}
        <div className="flex-1">
          <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Fuente</label>
          <select
            value={resume.fontId}
            onChange={(e) => setFontId(e.target.value as typeof resume.fontId)}
            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
          >
            {fontPresets.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.category})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
