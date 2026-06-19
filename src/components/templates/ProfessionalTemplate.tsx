import { TemplateProps, formatDate, levelLabels } from '@/lib/types';

function RenderDescription({ text }: { text: string }) {
  const lines = text.split('\n').filter(Boolean);
  const hasBullets = lines.some((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));
  if (!hasBullets) return <p style={{ fontSize: 10, lineHeight: 1.65, color: '#6b7280', marginTop: 4 }}>{text}</p>;
  return (
    <ul style={{ marginTop: 4, paddingLeft: 12 }}>
      {lines.map((line, i) => (
        <li key={i} style={{ fontSize: 10, lineHeight: 1.65, color: '#6b7280', listStyleType: 'disc', marginLeft: 4 }}>
          {line.replace(/^[\s•\-]+/, '')}
        </li>
      ))}
    </ul>
  );
}

export default function ProfessionalTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  return (
    <div className="bg-white" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family, padding: '44px 40px' }}>
      {/* Header */}
      <div className="text-center" style={{ marginBottom: 28 }}>
        {p.photo && (
          <img src={p.photo} alt="" className="rounded-full object-cover mx-auto" style={{ width: 72, height: 72, marginBottom: 12, border: `2px solid ${color.light}` }} />
        )}
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#111827', letterSpacing: 3, textTransform: 'uppercase' }}>{p.name || 'Tu Nombre'}</h1>
        {p.title && <p style={{ fontSize: 12, color: color.primary, marginTop: 6, fontStyle: 'italic', letterSpacing: 1 }}>{p.title}</p>}
        <div style={{ marginTop: 14 }}>
          <div style={{ height: 2, backgroundColor: color.primary }} />
          <div style={{ height: 1, backgroundColor: color.light, marginTop: 3 }} />
        </div>
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1" style={{ marginTop: 12 }}>
          {[p.email, p.phone, p.location, p.website].filter(Boolean).map((item, i, arr) => (
            <span key={i} style={{ fontSize: 9, color: '#6b7280' }}>
              {item}{i < arr.length - 1 && <span style={{ margin: '0 2px', color: '#d1d5db' }}>&bull;</span>}
            </span>
          ))}
        </div>
      </div>

      {p.summary && (
        <div style={{ marginBottom: 28 }}>
          <p className="text-center" style={{ fontSize: 10.5, lineHeight: 1.8, color: '#4b5563', fontStyle: 'italic', maxWidth: '85%', margin: '0 auto' }}>
            &ldquo;{p.summary}&rdquo;
          </p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>
            Experiencia Profesional
          </h2>
          <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 16, opacity: 0.3 }} />
          <div className="space-y-5">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline" style={{ marginBottom: 2 }}>
                  <div>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: '#111827' }}>{exp.position || 'Cargo'}</span>
                    <span style={{ fontSize: 10, color: '#6b7280', margin: '0 6px' }}>|</span>
                    <span style={{ fontSize: 10.5, color: color.primary, fontWeight: 600 }}>{exp.company}</span>
                  </div>
                  <span style={{ fontSize: 9, color: '#9ca3af', whiteSpace: 'nowrap' }}>
                    {formatDate(exp.startDate)} — {exp.current ? 'Presente' : formatDate(exp.endDate)}
                  </span>
                </div>
                {exp.description && <RenderDescription text={exp.description} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>Educacion</h2>
          <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 14, opacity: 0.3 }} />
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#111827' }}>{edu.degree} {edu.field && `en ${edu.field}`}</span>
                  <span style={{ fontSize: 10, color: '#6b7280', margin: '0 6px' }}>|</span>
                  <span style={{ fontSize: 10, color: '#6b7280' }}>{edu.institution}</span>
                </div>
                <span style={{ fontSize: 9, color: '#9ca3af', whiteSpace: 'nowrap' }}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {projects.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>Proyectos</h2>
          <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 14, opacity: 0.3 }} />
          <div className="space-y-4">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-baseline gap-2">
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#111827' }}>{proj.name}</span>
                  {proj.url && <span style={{ fontSize: 9, color: '#9ca3af' }}>{proj.url}</span>}
                </div>
                {proj.technologies && <p style={{ fontSize: 9.5, color: color.primary, marginTop: 2, fontStyle: 'italic' }}>{proj.technologies}</p>}
                {proj.description && <p style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', marginTop: 3 }}>{proj.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {certifications.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>Certificaciones</h2>
          <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 14, opacity: 0.3 }} />
          <div className="space-y-3">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between items-baseline">
                <div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#111827' }}>{c.name}</span>
                  <span style={{ fontSize: 10, color: '#6b7280', margin: '0 6px' }}>|</span>
                  <span style={{ fontSize: 10, color: '#6b7280' }}>{c.issuer}</span>
                </div>
                {c.date && <span style={{ fontSize: 9, color: '#9ca3af' }}>{formatDate(c.date)}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-12">
        {skills.length > 0 && (
          <div className="flex-1">
            <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>Habilidades</h2>
            <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 12, opacity: 0.3 }} />
            <div className="flex flex-wrap justify-center gap-2">
              {skills.map((s, i) => (
                <span key={i} style={{ fontSize: 9.5, padding: '3px 12px', border: `1px solid ${color.primary}30`, borderRadius: 20, color: color.dark, fontWeight: 500 }}>{s}</span>
              ))}
            </div>
          </div>
        )}
        {languages.length > 0 && (
          <div style={{ minWidth: 160 }}>
            <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color: '#111827', marginBottom: 6, textAlign: 'center' }}>Idiomas</h2>
            <div style={{ height: 1, backgroundColor: color.primary, marginBottom: 12, opacity: 0.3 }} />
            <div className="space-y-2 text-center">
              {languages.map((l) => (
                <div key={l.id} style={{ fontSize: 10, color: '#4b5563' }}>
                  <span style={{ fontWeight: 600 }}>{l.language}</span>
                  <span style={{ color: '#9ca3af', marginLeft: 6, fontStyle: 'italic' }}>{levelLabels[l.level]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
