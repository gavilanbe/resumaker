'use client';

import { useRef } from 'react';
import { useResumeStore } from '@/lib/store';

export default function PersonalInfoForm() {
  const { resume, updatePersonalInfo, setPhoto } = useResumeStore();
  const info = resume.personalInfo;
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPhoto(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const fields = [
    { key: 'name', label: 'Nombre completo', placeholder: 'María García López' },
    { key: 'title', label: 'Título profesional', placeholder: 'Senior Frontend Developer' },
    { key: 'email', label: 'Email', placeholder: 'maria@email.com', type: 'email' },
    { key: 'phone', label: 'Teléfono', placeholder: '+34 612 345 678' },
    { key: 'location', label: 'Ubicación', placeholder: 'Madrid, España' },
    { key: 'website', label: 'Website', placeholder: 'mariagarcia.dev' },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
        Información Personal
      </h3>

      {/* Photo upload */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => fileRef.current?.click()}
          className="shrink-0 w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden hover:border-blue-400 transition-colors bg-gray-50"
        >
          {info.photo ? (
            <img src={info.photo} alt="Foto" className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400 text-xs text-center leading-tight">+ Foto</span>
          )}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="hidden"
        />
        <div className="flex-1">
          {info.photo && (
            <button
              onClick={() => setPhoto('')}
              className="text-xs text-red-400 hover:text-red-500"
            >
              Eliminar foto
            </button>
          )}
          <p className="text-[10px] text-gray-400 mt-0.5">JPG o PNG, máx 2MB</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {fields.map(({ key, label, placeholder, type }) => (
          <div key={key} className={key === 'name' || key === 'title' ? 'col-span-2' : ''}>
            <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
            <input
              type={type || 'text'}
              value={info[key as keyof typeof info]}
              onChange={(e) => updatePersonalInfo(key, e.target.value)}
              placeholder={placeholder}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors bg-white"
            />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Resumen profesional</label>
        <textarea
          value={info.summary}
          onChange={(e) => updatePersonalInfo('summary', e.target.value)}
          placeholder="Breve descripción de tu perfil profesional..."
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors bg-white resize-none"
        />
      </div>
    </div>
  );
}
