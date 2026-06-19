import { TemplateProps, formatDate, levelLabels } from '@/lib/types';

/* ── Inline SVG Icons (16×16) ── */
const iconProps = { width: 14, height: 14, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function DatabaseIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  );
}

function BriefcaseIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" /><path d="M2 13h20" />
    </svg>
  );
}

function GraduationIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <path d="M22 10l-10-5L2 10l10 5 10-5z" /><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" /><path d="M22 10v6" />
    </svg>
  );
}

function CodeIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function ChartBarIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <rect x="3" y="12" width="4" height="9" rx="1" /><rect x="10" y="7" width="4" height="14" rx="1" /><rect x="17" y="3" width="4" height="18" rx="1" />
    </svg>
  );
}

function GlobeIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  );
}

function AwardIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="6" /><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
    </svg>
  );
}

function TerminalIcon({ color }: { color: string }) {
  return (
    <svg {...iconProps} style={{ color }} viewBox="0 0 24 24">
      <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

/* ── Section Header ── */
function SectionTitle({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) {
  return (
    <div className="flex items-center gap-2" style={{ marginBottom: 14 }}>
      {icon}
      <h2 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 3, color }}>{title}</h2>
      <div className="flex-1" style={{ height: 1, backgroundColor: color, opacity: 0.15, marginLeft: 4 }} />
    </div>
  );
}

/* ── Description with bullets ── */
function RenderDescription({ text }: { text: string }) {
  const lines = text.split('\n').filter(Boolean);
  const hasBullets = lines.some((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));
  if (!hasBullets) return <p style={{ fontSize: 10, lineHeight: 1.65, color: '#9ca3af', marginTop: 6 }}>{text}</p>;
  return (
    <ul style={{ marginTop: 6, paddingLeft: 14 }}>
      {lines.map((line, i) => (
        <li key={i} style={{ fontSize: 10, lineHeight: 1.65, color: '#9ca3af', listStyleType: 'disc', marginLeft: 2 }}>
          {line.replace(/^[\s•\-]+/, '')}
        </li>
      ))}
    </ul>
  );
}

/* ── Main Template ── */
export default function DataEngTemplate({ resume, color, font }: TemplateProps) {
  const { personalInfo: p, experience, education, skills, languages, projects, certifications } = resume;

  return (
    <div className="bg-white" style={{ width: '210mm', minHeight: '297mm', fontFamily: font.family }}>
      {/* ══ HEADER — terminal style ══ */}
      <div style={{ backgroundColor: color.dark, padding: '32px 40px 28px', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative grid dots */}
        <div className="absolute" style={{ top: 0, right: 0, width: 200, height: '100%', opacity: 0.04, backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />

        <div className="flex items-center gap-6" style={{ position: 'relative', zIndex: 1 }}>
          {p.photo ? (
            <img src={p.photo} alt="" className="rounded-lg object-cover shrink-0" style={{ width: 76, height: 76, border: `3px solid ${color.primary}`, boxShadow: `0 0 20px ${color.primary}30` }} />
          ) : (
            <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 76, height: 76, backgroundColor: color.primary, opacity: 0.9 }}>
              <TerminalIcon color="#fff" />
            </div>
          )}
          <div className="flex-1">
            {/* Terminal prompt name */}
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 11, color: color.primary, fontFamily: 'monospace', fontWeight: 700 }}>{'>'}</span>
              <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1 }}>
                {p.name || 'Tu Nombre'}
                <span style={{ color: color.primary, fontWeight: 300, animation: 'blink 1s infinite' }}>_</span>
              </h1>
            </div>
            {p.title && (
              <p style={{ fontSize: 13, color: color.primary, fontWeight: 500, marginTop: 6, letterSpacing: 0.5 }}>{p.title}</p>
            )}
            {/* Contact as inline badges */}
            <div className="flex flex-wrap gap-2" style={{ marginTop: 12 }}>
              {p.email && (
                <span className="rounded" style={{ fontSize: 8.5, padding: '3px 8px', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: '#d1d5db' }}>{p.email}</span>
              )}
              {p.phone && (
                <span className="rounded" style={{ fontSize: 8.5, padding: '3px 8px', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: '#d1d5db' }}>{p.phone}</span>
              )}
              {p.location && (
                <span className="rounded" style={{ fontSize: 8.5, padding: '3px 8px', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: '#d1d5db' }}>{p.location}</span>
              )}
              {p.website && (
                <span className="rounded" style={{ fontSize: 8.5, padding: '3px 8px', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: '#d1d5db' }}>{p.website}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ══ SUMMARY BAR ══ */}
      {p.summary && (
        <div style={{ backgroundColor: color.light, padding: '14px 40px', borderBottom: `2px solid ${color.primary}20` }}>
          <p style={{ fontSize: 10.5, lineHeight: 1.7, color: '#4b5563' }}>{p.summary}</p>
        </div>
      )}

      {/* ══ BODY — two columns ══ */}
      <div className="flex" style={{ padding: '28px 40px 40px', gap: 32 }}>
        {/* Left column — 62% */}
        <div className="flex-1" style={{ minWidth: 0 }}>
          {/* Experience — pipeline style */}
          {experience.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <SectionTitle icon={<BriefcaseIcon color={color.primary} />} title="Experiencia" color={color.primary} />
              <div style={{ position: 'relative' }}>
                {/* Pipeline line */}
                <div className="absolute" style={{ left: 5, top: 4, bottom: 4, width: 2, background: `repeating-linear-gradient(to bottom, ${color.primary}30 0, ${color.primary}30 4px, transparent 4px, transparent 8px)` }} />
                <div className="space-y-5">
                  {experience.map((exp) => (
                    <div key={exp.id} style={{ paddingLeft: 22, position: 'relative' }}>
                      {/* Pipeline node */}
                      <div className="absolute rounded-full" style={{ left: 0, top: 5, width: 12, height: 12, backgroundColor: color.dark, border: `2.5px solid ${color.primary}` }} />
                      <div className="flex justify-between items-baseline">
                        <h3 style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{exp.position || 'Cargo'}</h3>
                        <span className="rounded" style={{ fontSize: 8, padding: '2px 8px', backgroundColor: color.light, color: color.primary, fontWeight: 600, fontFamily: 'monospace', whiteSpace: 'nowrap', marginLeft: 8 }}>
                          {formatDate(exp.startDate)} — {exp.current ? 'Presente' : formatDate(exp.endDate)}
                        </span>
                      </div>
                      <p style={{ fontSize: 10, fontWeight: 600, color: color.primary, marginTop: 2 }}>{exp.company}</p>
                      {exp.description && <RenderDescription text={exp.description} />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Projects — repo cards */}
          {projects.length > 0 && (
            <div>
              <SectionTitle icon={<CodeIcon color={color.primary} />} title="Proyectos" color={color.primary} />
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="rounded-lg" style={{ padding: '12px 14px', border: `1px solid ${color.primary}15`, backgroundColor: '#fafafa' }}>
                    <div className="flex items-center gap-2">
                      <DatabaseIcon color={color.primary} />
                      <h3 style={{ fontSize: 11, fontWeight: 700, color: '#111827' }}>{proj.name}</h3>
                      {proj.url && <span style={{ fontSize: 8, color: '#9ca3af', fontFamily: 'monospace', marginLeft: 'auto' }}>{proj.url}</span>}
                    </div>
                    {proj.description && <p style={{ fontSize: 10, lineHeight: 1.6, color: '#6b7280', marginTop: 6 }}>{proj.description}</p>}
                    {proj.technologies && (
                      <div className="flex flex-wrap gap-1.5" style={{ marginTop: 8 }}>
                        {proj.technologies.split(',').map((t, i) => (
                          <span key={i} className="rounded" style={{ fontSize: 8, padding: '2px 7px', backgroundColor: color.light, color: color.dark, fontWeight: 600, fontFamily: 'monospace' }}>
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column — 38% */}
        <div style={{ width: '36%' }}>
          {/* Skills — tech stack dashboard */}
          {skills.length > 0 && (
            <div style={{ marginBottom: 26 }}>
              <SectionTitle icon={<ChartBarIcon color={color.primary} />} title="Tech Stack" color={color.primary} />
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="rounded" style={{ fontSize: 9, padding: '4px 10px', backgroundColor: color.dark, color: color.primary, fontWeight: 600, fontFamily: 'monospace', border: `1px solid ${color.primary}30` }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div style={{ marginBottom: 26 }}>
              <SectionTitle icon={<GraduationIcon color={color.primary} />} title="Educacion" color={color.primary} />
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="rounded-lg" style={{ padding: '10px 12px', backgroundColor: color.light, borderLeft: `3px solid ${color.primary}` }}>
                    <h3 style={{ fontSize: 10.5, fontWeight: 700, color: color.dark, lineHeight: 1.3 }}>
                      {edu.degree} {edu.field && `en ${edu.field}`}
                    </h3>
                    <p style={{ fontSize: 9, color: '#6b7280', marginTop: 3 }}>{edu.institution}</p>
                    <p style={{ fontSize: 8, color: '#9ca3af', marginTop: 2, fontFamily: 'monospace' }}>
                      {formatDate(edu.startDate)} — {formatDate(edu.endDate)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div style={{ marginBottom: 26 }}>
              <SectionTitle icon={<AwardIcon color={color.primary} />} title="Certificaciones" color={color.primary} />
              <div className="space-y-3">
                {certifications.map((c) => (
                  <div key={c.id} className="flex items-start gap-2">
                    <div className="rounded shrink-0 flex items-center justify-center" style={{ width: 24, height: 24, backgroundColor: color.light, marginTop: 1 }}>
                      <AwardIcon color={color.primary} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 10.5, fontWeight: 600, color: '#111827', lineHeight: 1.3 }}>{c.name}</h3>
                      <p style={{ fontSize: 9, color: '#6b7280', marginTop: 1 }}>
                        {c.issuer}{c.date ? ` — ${formatDate(c.date)}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages — gauge bars */}
          {languages.length > 0 && (
            <div>
              <SectionTitle icon={<GlobeIcon color={color.primary} />} title="Idiomas" color={color.primary} />
              <div className="space-y-3">
                {languages.map((l) => {
                  const levels = { native: 100, fluent: 85, advanced: 70, intermediate: 50, basic: 30 };
                  const pct = levels[l.level] || 50;
                  return (
                    <div key={l.id}>
                      <div className="flex justify-between items-center" style={{ marginBottom: 4 }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: '#374151' }}>{l.language}</span>
                        <span style={{ fontSize: 8, color: '#9ca3af', fontFamily: 'monospace' }}>{levelLabels[l.level]}</span>
                      </div>
                      <div className="rounded-full" style={{ height: 6, backgroundColor: '#f3f4f6' }}>
                        <div className="rounded-full" style={{ height: 6, width: `${pct}%`, background: `linear-gradient(90deg, ${color.primary}, ${color.dark})`, boxShadow: `0 0 8px ${color.primary}40` }} />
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
