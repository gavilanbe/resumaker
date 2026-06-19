import { TemplateProps, formatDate, levelLabels } from '@/lib/types';

function RenderDescription({ text, color }: { text: string; color: string }) {
  const lines = text.split('\n').filter(Boolean);
  const hasBullets = lines.some((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));
  if (!hasBullets) return <p style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', marginTop: 6 }}>{text}</p>;
  return (
    <ul style={{ marginTop: 6, paddingLeft: 12 }}>
      {lines.map((line, i) => (
        <li key={i} style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', listStyleType: 'disc', marginLeft: 4 }}>
          {line.replace(/^[\s•\-]+/, '')}
        </li>
      ))}
    </ul>
  );
}

export default function ExecutiveTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  const initials = p.name
    ? p.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <div className="flex" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family }}>
      {/* Sidebar */}
      <div className="flex flex-col" style={{ width: '72mm', backgroundColor: color.dark, color: '#fff', padding: '32px 20px' }}>
        {p.photo ? (
          <img src={p.photo} alt="" className="mx-auto rounded-full object-cover" style={{ width: 88, height: 88, border: `3px solid ${color.primary}` }} />
        ) : (
          <div className="mx-auto rounded-full flex items-center justify-center font-bold" style={{ width: 88, height: 88, backgroundColor: color.primary, fontSize: 30, letterSpacing: 2, opacity: 0.9 }}>
            {initials}
          </div>
        )}

        <div className="mt-8">
          <h3 className="font-bold uppercase mb-3" style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5 }}>Contacto</h3>
          <div className="space-y-3">
            {p.email && <div><div style={{ fontSize: 8, opacity: 0.4, marginBottom: 2 }}>EMAIL</div><div style={{ fontSize: 10, wordBreak: 'break-all', lineHeight: 1.4 }}>{p.email}</div></div>}
            {p.phone && <div><div style={{ fontSize: 8, opacity: 0.4, marginBottom: 2 }}>TELEFONO</div><div style={{ fontSize: 10 }}>{p.phone}</div></div>}
            {p.location && <div><div style={{ fontSize: 8, opacity: 0.4, marginBottom: 2 }}>UBICACION</div><div style={{ fontSize: 10 }}>{p.location}</div></div>}
            {p.website && <div><div style={{ fontSize: 8, opacity: 0.4, marginBottom: 2 }}>WEB</div><div style={{ fontSize: 10, wordBreak: 'break-all' }}>{p.website}</div></div>}
          </div>
        </div>

        {skills.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold uppercase mb-3" style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5 }}>Habilidades</h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s, i) => (
                <span key={i} className="rounded-full" style={{ fontSize: 9, padding: '3px 10px', backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {languages.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold uppercase mb-3" style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5 }}>Idiomas</h3>
            <div className="space-y-2.5">
              {languages.map((l) => {
                const levels = { native: 100, fluent: 85, advanced: 70, intermediate: 50, basic: 30 };
                const pct = levels[l.level] || 50;
                return (
                  <div key={l.id}>
                    <div className="flex justify-between" style={{ fontSize: 10, marginBottom: 4 }}>
                      <span>{l.language}</span>
                      <span style={{ opacity: 0.5, fontSize: 9 }}>{levelLabels[l.level]}</span>
                    </div>
                    <div className="rounded-full" style={{ height: 3, backgroundColor: 'rgba(255,255,255,0.15)' }}>
                      <div className="rounded-full" style={{ height: 3, width: `${pct}%`, backgroundColor: color.primary }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {education.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold uppercase mb-3" style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5 }}>Educacion</h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div style={{ fontSize: 10, fontWeight: 600, lineHeight: 1.3 }}>{edu.degree} {edu.field && `en ${edu.field}`}</div>
                  <div style={{ fontSize: 9, opacity: 0.7, marginTop: 2 }}>{edu.institution}</div>
                  <div style={{ fontSize: 8, opacity: 0.4, marginTop: 2 }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {certifications.length > 0 && (
          <div className="mt-8">
            <h3 className="font-bold uppercase mb-3" style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5 }}>Certificaciones</h3>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c.id}>
                  <div style={{ fontSize: 10, fontWeight: 600, lineHeight: 1.3 }}>{c.name}</div>
                  <div style={{ fontSize: 9, opacity: 0.7, marginTop: 1 }}>{c.issuer}</div>
                  {c.date && <div style={{ fontSize: 8, opacity: 0.4, marginTop: 1 }}>{formatDate(c.date)}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 bg-white" style={{ padding: '36px 32px' }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 30, fontWeight: 700, color: '#111827', lineHeight: 1.1, letterSpacing: -0.5 }}>{p.name || 'Tu Nombre'}</h1>
          {p.title && <p style={{ fontSize: 14, fontWeight: 500, color: color.primary, marginTop: 6 }}>{p.title}</p>}
        </div>

        {p.summary && (
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 10.5, lineHeight: 1.7, color: '#6b7280' }}>{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div style={{ marginBottom: 28 }}>
            <h2 className="font-bold uppercase" style={{ fontSize: 9, letterSpacing: 3, color: color.primary, marginBottom: 16, paddingBottom: 8, borderBottom: `2px solid ${color.light}` }}>
              Experiencia Profesional
            </h2>
            <div className="space-y-5">
              {experience.map((exp, i) => (
                <div key={exp.id} className="relative" style={{ paddingLeft: 16 }}>
                  <div className="absolute" style={{ left: 0, top: 8, bottom: i === experience.length - 1 ? 'auto' : -20, width: 2, height: i === experience.length - 1 ? 2 : undefined, backgroundColor: color.light }} />
                  <div className="absolute rounded-full" style={{ left: -3, top: 5, width: 8, height: 8, backgroundColor: color.primary }} />
                  <div className="flex justify-between items-baseline">
                    <h3 style={{ fontSize: 12, fontWeight: 600, color: '#111827' }}>{exp.position || 'Cargo'}</h3>
                    <span style={{ fontSize: 9, color: '#9ca3af', whiteSpace: 'nowrap', marginLeft: 12 }}>
                      {formatDate(exp.startDate)} — {exp.current ? 'Presente' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p style={{ fontSize: 10, color: color.primary, fontWeight: 500, marginTop: 1 }}>{exp.company}</p>
                  {exp.description && <RenderDescription text={exp.description} color={color.primary} />}
                </div>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <h2 className="font-bold uppercase" style={{ fontSize: 9, letterSpacing: 3, color: color.primary, marginBottom: 16, paddingBottom: 8, borderBottom: `2px solid ${color.light}` }}>
              Proyectos
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-baseline gap-2">
                    <h3 style={{ fontSize: 11, fontWeight: 600, color: '#111827' }}>{proj.name}</h3>
                    {proj.url && <span style={{ fontSize: 8.5, color: '#9ca3af' }}>{proj.url}</span>}
                  </div>
                  {proj.technologies && <p style={{ fontSize: 9, color: color.primary, marginTop: 2 }}>{proj.technologies}</p>}
                  {proj.description && <p style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', marginTop: 4 }}>{proj.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
