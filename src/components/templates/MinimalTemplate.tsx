import { TemplateProps, formatDate, levelLabels } from '@/lib/types';

function RenderDescription({ text }: { text: string }) {
  const lines = text.split('\n').filter(Boolean);
  const hasBullets = lines.some((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));
  if (!hasBullets) return <p style={{ fontSize: 10, lineHeight: 1.7, color: '#6b7280', marginTop: 6, fontWeight: 300 }}>{text}</p>;
  return (
    <ul style={{ marginTop: 6, paddingLeft: 12 }}>
      {lines.map((line, i) => (
        <li key={i} style={{ fontSize: 10, lineHeight: 1.7, color: '#6b7280', fontWeight: 300, listStyleType: 'disc', marginLeft: 4 }}>
          {line.replace(/^[\s•\-]+/, '')}
        </li>
      ))}
    </ul>
  );
}

export default function MinimalTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  return (
    <div className="bg-white" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family, padding: '48px 44px' }}>
      {/* Header */}
      <div className="flex items-start gap-5" style={{ marginBottom: 40 }}>
        {p.photo && (
          <img src={p.photo} alt="" className="rounded-full object-cover shrink-0" style={{ width: 56, height: 56, opacity: 0.9 }} />
        )}
        <div>
          <h1 style={{ fontSize: 36, fontWeight: 300, color: color.dark, lineHeight: 1, letterSpacing: -1 }}>{p.name || 'Tu Nombre'}</h1>
          {p.title && <p style={{ fontSize: 13, fontWeight: 400, color: '#9ca3af', marginTop: 8, letterSpacing: 1 }}>{p.title}</p>}
          <div style={{ width: 48, height: 2, backgroundColor: color.primary, marginTop: 16 }} />
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1" style={{ marginTop: 14 }}>
            {[p.email, p.phone, p.location, p.website].filter(Boolean).map((item, i, arr) => (
              <span key={i} style={{ fontSize: 9.5, color: '#9ca3af', fontWeight: 300 }}>
                {item}{i < arr.length - 1 && <span style={{ margin: '0 4px', color: '#e5e7eb' }}>|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {p.summary && (
        <div style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 10.5, lineHeight: 1.8, color: '#9ca3af', fontWeight: 300 }}>{p.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 20 }}>Experiencia</h2>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 style={{ fontSize: 12, fontWeight: 500, color: '#1f2937' }}>{exp.position || 'Cargo'}</h3>
                  <span style={{ fontSize: 9, color: '#d1d5db', fontWeight: 300 }}>
                    {formatDate(exp.startDate)} — {exp.current ? 'Presente' : formatDate(exp.endDate)}
                  </span>
                </div>
                <p style={{ fontSize: 10, color: '#9ca3af', marginTop: 2 }}>{exp.company}</p>
                {exp.description && <RenderDescription text={exp.description} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 16 }}>Educacion</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h3 style={{ fontSize: 11, fontWeight: 500, color: '#1f2937' }}>{edu.degree} {edu.field && `en ${edu.field}`}</h3>
                  <p style={{ fontSize: 9.5, color: '#9ca3af', marginTop: 2 }}>{edu.institution}</p>
                </div>
                <span style={{ fontSize: 9, color: '#d1d5db', fontWeight: 300 }}>
                  {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 16 }}>Proyectos</h2>
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-baseline gap-2">
                  <h3 style={{ fontSize: 11, fontWeight: 500, color: '#1f2937' }}>{proj.name}</h3>
                  {proj.url && <span style={{ fontSize: 8.5, color: '#d1d5db', fontWeight: 300 }}>{proj.url}</span>}
                </div>
                {proj.technologies && <p style={{ fontSize: 9, color: color.primary, marginTop: 2, fontWeight: 400 }}>{proj.technologies}</p>}
                {proj.description && <p style={{ fontSize: 10, lineHeight: 1.7, color: '#6b7280', marginTop: 4, fontWeight: 300 }}>{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {certifications.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 16 }}>Certificaciones</h2>
          <div className="space-y-3">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <h3 style={{ fontSize: 11, fontWeight: 500, color: '#1f2937' }}>{c.name}</h3>
                  <p style={{ fontSize: 9.5, color: '#9ca3af', marginTop: 1 }}>{c.issuer}</p>
                </div>
                {c.date && <span style={{ fontSize: 9, color: '#d1d5db', fontWeight: 300 }}>{formatDate(c.date)}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-16">
        {skills.length > 0 && (
          <div className="flex-1">
            <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 12 }}>Habilidades</h2>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5">
              {skills.map((s, i) => (
                <span key={i} style={{ fontSize: 10, color: '#6b7280', fontWeight: 300 }}>{s}</span>
              ))}
            </div>
          </div>
        )}
        {languages.length > 0 && (
          <div style={{ minWidth: 140 }}>
            <h2 style={{ fontSize: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 4, color: color.primary, marginBottom: 12 }}>Idiomas</h2>
            <div className="space-y-1.5">
              {languages.map((l) => (
                <div key={l.id} style={{ fontSize: 10, color: '#6b7280', fontWeight: 300 }}>
                  {l.language} <span style={{ color: '#d1d5db' }}>— {levelLabels[l.level]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
