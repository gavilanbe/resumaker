'use client';

import { useResumeStore } from '@/lib/store';

export default function CertificationsForm() {
  const { resume, addCertification, updateCertification, removeCertification } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Certificaciones</h3>
        <button onClick={addCertification} className="text-xs text-blue-600 hover:text-blue-700 font-medium">+ Agregar</button>
      </div>
      {resume.certifications.length === 0 && (
        <p className="text-xs text-gray-400 italic">No hay certificaciones agregadas</p>
      )}
      {resume.certifications.map((cert) => (
        <div key={cert.id} className="p-3 border border-gray-200 rounded-lg space-y-2 bg-white">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-2 gap-2 flex-1">
              <input
                value={cert.name}
                onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                placeholder="Nombre de la certificación"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={cert.issuer}
                onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                placeholder="Emisor (ej: AWS, Google)"
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                type="month"
                value={cert.date}
                onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                className="px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <input
                value={cert.url}
                onChange={(e) => updateCertification(cert.id, 'url', e.target.value)}
                placeholder="URL de verificación (opcional)"
                className="col-span-2 px-2 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
            <button onClick={() => removeCertification(cert.id)} className="ml-2 text-gray-400 hover:text-red-500 text-lg leading-none">&times;</button>
          </div>
        </div>
      ))}
    </div>
  );
}
