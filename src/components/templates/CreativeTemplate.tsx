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

export default function CreativeTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  return (
    <div className="bg-white" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family }}>
      {/* Hero header */}
      <div style={{ background: `linear-gradient(135deg, ${color.dark} 0%, ${color.primary} 100%)`, padding: '40px 40px 36px 40px', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute rounded-full" style={{ width: 200, height: 200, top: -60, right: -40, backgroundColor: 'rgba(255,255,255,0.05)' }} />
        <div className="absolute rounded-full" style={{ width: 120, height: 120, bottom: -30, right: 80, backgroundColor: 'rgba(255,255,255,0.03)' }} />
        <div className="flex items-center gap-5" style={{ position: 'relative', zIndex: 1 }}>
          {p.photo && (
            <img src={p.photo} alt="" className="rounded-full object-cover shrink-0" style={{ width: 80, height: 80, border: '3px solid rgba(255,255,255,0.3)' }} />
          )}
          <div>
            <h1 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1, letterSpacing: -0.5 }}>{p.name || 'Tu Nombre'}</h1>
            {p.title && <p style={{ fontSize: 15, fontWeight: 400, marginTop: 8, opacity: 0.85, letterSpacing: 0.5 }}>{p.title}</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1" style={{ marginTop: 18, position: 'relative', zIndex: 1 }}>
          {p.email && <span style={{ fontSize: 9.5, opacity: 0.7 }}>{p.email}</span>}
          {p.phone && <span style={{ fontSize: 9.5, opacity: 0.7 }}>{p.phone}</span>}
          {p.location && <span style={{ fontSize: 9.5, opacity: 0.7 }}>{p.location}</span>}
          {p.website && <span style={{ fontSize: 9.5, opacity: 0.7 }}>{p.website}</span>}
        </div>
      </div>

      {/* Body */}
      <div className="flex" style={{ padding: '28px 40px 40px 40px', gap: 32 }}>
        <div className="flex-1" style={{ minWidth: 0 }}>
          {p.summary && (
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 10 }}>Perfil</h2>
              <p style={{ fontSize: 10.5, lineHeight: 1.7, color: '#4b5563' }}>{p.summary}</p>
            </div>
          )}

          {experience.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 16 }}>Experiencia</h2>
              <div className="space-y-5">
                {experience.map((exp) => (
                  <div key={exp.id} style={{ paddingLeft: 14, borderLeft: `3px solid ${color.light}` }}>
                    <div className="flex justify-between items-baseline">
                      <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{exp.position || 'Cargo'}</h3>
                      <span style={{ fontSize: 8.5, color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: 8 }}>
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
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 16 }}>Proyectos</h2>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} style={{ paddingLeft: 14, borderLeft: `3px solid ${color.light}` }}>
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

        <div style={{ width: '35%' }}>
          {education.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 12 }}>Educacion</h2>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="rounded-lg" style={{ padding: '10px 12px', backgroundColor: color.light }}>
                    <h3 style={{ fontSize: 10.5, fontWeight: 600, color: color.dark, lineHeight: 1.3 }}>{edu.degree} {edu.field && `en ${edu.field}`}</h3>
                    <p style={{ fontSize: 9, color: '#6b7280', marginTop: 3 }}>{edu.institution}</p>
                    <p style={{ fontSize: 8, color: '#9ca3af', marginTop: 2 }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 12 }}>Habilidades</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="rounded-md" style={{ fontSize: 9, padding: '4px 10px', backgroundColor: color.light, color: color.dark, fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 12 }}>Certificaciones</h2>
              <div className="space-y-3">
                {certifications.map((c) => (
                  <div key={c.id} className="rounded-lg" style={{ padding: '8px 12px', backgroundColor: color.light }}>
                    <h3 style={{ fontSize: 10, fontWeight: 600, color: color.dark }}>{c.name}</h3>
                    <p style={{ fontSize: 9, color: '#6b7280', marginTop: 1 }}>{c.issuer}{c.date ? ` — ${formatDate(c.date)}` : ''}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {languages.length > 0 && (
            <div>
              <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: color.primary, marginBottom: 12 }}>Idiomas</h2>
              <div className="space-y-2.5">
                {languages.map((l) => {
                  const levels = { native: 100, fluent: 85, advanced: 70, intermediate: 50, basic: 30 };
                  const pct = levels[l.level] || 50;
                  return (
                    <div key={l.id}>
                      <div className="flex justify-between" style={{ fontSize: 9.5, marginBottom: 3 }}>
                        <span style={{ color: '#374151', fontWeight: 500 }}>{l.language}</span>
                        <span style={{ color: '#9ca3af', fontSize: 8.5 }}>{levelLabels[l.level]}</span>
                      </div>
                      <div className="rounded-full" style={{ height: 4, backgroundColor: color.light }}>
                        <div className="rounded-full" style={{ height: 4, width: `${pct}%`, background: `linear-gradient(90deg, ${color.primary}, ${color.dark})` }} />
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
  );
}
