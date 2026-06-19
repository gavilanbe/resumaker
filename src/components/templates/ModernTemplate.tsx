import { TemplateProps, formatDate, levelLabels } from '@/lib/types';

function RenderDescription({ text }: { text: string }) {
  const lines = text.split('\n').filter(Boolean);
  const hasBullets = lines.some((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));
  if (!hasBullets) return <p style={{ fontSize: 10, lineHeight: 1.65, color: '#6b7280', marginTop: 6 }}>{text}</p>;
  return (
    <ul style={{ marginTop: 6, paddingLeft: 12 }}>
      {lines.map((line, i) => (
        <li key={i} style={{ fontSize: 10, lineHeight: 1.65, color: '#6b7280', listStyleType: 'disc', marginLeft: 4 }}>
          {line.replace(/^[\s•\-]+/, '')}
        </li>
      ))}
    </ul>
  );
}

export default function ModernTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  return (
    <div className="bg-white" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family }}>
      {/* Header */}
      <div style={{ padding: '36px 36px 0 36px' }}>
        <div className="flex items-end gap-6" style={{ paddingBottom: 24, borderBottom: `3px solid ${color.primary}` }}>
          <div className="flex items-center gap-5 flex-1">
            {p.photo && (
              <img src={p.photo} alt="" className="rounded-full object-cover shrink-0" style={{ width: 64, height: 64, border: `2px solid ${color.light}` }} />
            )}
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 800, color: '#111827', lineHeight: 1, letterSpacing: -1 }}>{p.name || 'Tu Nombre'}</h1>
              {p.title && <p style={{ fontSize: 14, color: color.primary, fontWeight: 600, marginTop: 6, letterSpacing: 0.5 }}>{p.title}</p>}
            </div>
          </div>
          <div className="text-right" style={{ fontSize: 9, color: '#6b7280', lineHeight: 1.8 }}>
            {p.email && <div>{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.location && <div>{p.location}</div>}
            {p.website && <div>{p.website}</div>}
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 36px 36px 36px' }}>
        {p.summary && (
          <div className="rounded-lg" style={{ padding: '14px 18px', backgroundColor: color.light, marginBottom: 28, borderLeft: `4px solid ${color.primary}` }}>
            <p style={{ fontSize: 10.5, lineHeight: 1.7, color: '#4b5563' }}>{p.summary}</p>
          </div>
        )}

        <div className="flex gap-8">
          <div className="flex-1" style={{ minWidth: 0 }}>
            {experience.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 18 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Experiencia
                </h2>
                <div className="space-y-5">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline">
                        <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{exp.position || 'Cargo'}</h3>
                        <span className="rounded-full" style={{ fontSize: 8, color: color.primary, backgroundColor: color.light, padding: '2px 10px', fontWeight: 600, whiteSpace: 'nowrap', marginLeft: 8 }}>
                          {formatDate(exp.startDate)} — {exp.current ? 'Presente' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      <p style={{ fontSize: 10, fontWeight: 600, color: color.primary, marginTop: 2 }}>{exp.company}</p>
                      {exp.description && <RenderDescription text={exp.description} />}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects.length > 0 && (
              <div>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 18 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Proyectos
                </h2>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-baseline gap-2">
                        <h3 style={{ fontSize: 11, fontWeight: 700, color: '#111827' }}>{proj.name}</h3>
                        {proj.url && <span style={{ fontSize: 8.5, color: '#9ca3af' }}>{proj.url}</span>}
                      </div>
                      {proj.technologies && <p style={{ fontSize: 9, color: color.primary, fontWeight: 500, marginTop: 2 }}>{proj.technologies}</p>}
                      {proj.description && <p style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', marginTop: 4 }}>{proj.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ width: '38%' }}>
            {education.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 14 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Educacion
                </h2>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h3 style={{ fontSize: 11, fontWeight: 600, color: '#111827', lineHeight: 1.3 }}>{edu.degree} {edu.field && `en ${edu.field}`}</h3>
                      <p style={{ fontSize: 9.5, color: '#6b7280', marginTop: 2 }}>{edu.institution}</p>
                      <p style={{ fontSize: 8, color: '#9ca3af', marginTop: 2 }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {skills.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 14 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Habilidades
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s, i) => (
                    <span key={i} className="rounded-full" style={{ fontSize: 9, padding: '3px 10px', backgroundColor: color.light, color: color.dark, fontWeight: 500 }}>{s}</span>
                  ))}
                </div>
              </div>
            )}

            {certifications.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 14 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Certificaciones
                </h2>
                <div className="space-y-3">
                  {certifications.map((c) => (
                    <div key={c.id}>
                      <h3 style={{ fontSize: 10.5, fontWeight: 600, color: '#111827' }}>{c.name}</h3>
                      <p style={{ fontSize: 9, color: '#6b7280', marginTop: 1 }}>{c.issuer}{c.date ? ` — ${formatDate(c.date)}` : ''}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {languages.length > 0 && (
              <div>
                <h2 className="flex items-center gap-2 font-bold uppercase" style={{ fontSize: 10, letterSpacing: 2.5, color: color.primary, marginBottom: 14 }}>
                  <span className="inline-block rounded-sm" style={{ width: 14, height: 14, backgroundColor: color.primary, opacity: 0.15 }} />
                  Idiomas
                </h2>
                <div className="space-y-2">
                  {languages.map((l) => {
                    const levels = { native: 5, fluent: 4, advanced: 3, intermediate: 2, basic: 1 };
                    const filled = levels[l.level] || 2;
                    return (
                      <div key={l.id} className="flex items-center justify-between">
                        <span style={{ fontSize: 10, color: '#374151' }}>{l.language}</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <div key={n} className="rounded-full" style={{ width: 7, height: 7, backgroundColor: n <= filled ? color.primary : '#e5e7eb' }} />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
