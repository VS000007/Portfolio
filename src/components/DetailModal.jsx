import React, { useEffect } from 'react';
import {
  X,
  Github,
  ExternalLink,
  GraduationCap,
  Code2,
  Briefcase,
  User,
  Mail,
  Linkedin,
  FileText,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

/**
 * Interactive Cascading Card Deck Modal
 * Opens when clicking any chapter card, signpost, or top tab action button.
 * For Projects, GitHub repo cards physically drop in from above with
 * staggered spring physics ("card girne wala effect")!
 */
export function DetailModal({ chapter, onClose, onNavigateChapter, chapters }) {
  useEffect(() => {
    if (!chapter) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chapter, onClose]);

  if (!chapter || !chapter.details) return null;

  const { details } = chapter;

  const getHeaderIcon = () => {
    switch (details.kind) {
      case 'projects':
        return <Github size={22} strokeWidth={2.6} />;
      case 'education':
        return <GraduationCap size={22} strokeWidth={2.6} />;
      case 'skills':
        return <Code2 size={22} strokeWidth={2.6} />;
      case 'experience':
        return <Briefcase size={22} strokeWidth={2.6} />;
      case 'connect':
        return <Mail size={22} strokeWidth={2.6} />;
      default:
        return <User size={22} strokeWidth={2.6} />;
    }
  };

  const getConnectIcon = (label) => {
    const l = label.toLowerCase();
    if (l.includes('github')) return <Github size={20} strokeWidth={2.6} />;
    if (l.includes('linkedin')) return <Linkedin size={20} strokeWidth={2.6} />;
    if (l.includes('resume')) return <FileText size={20} strokeWidth={2.6} />;
    return <Mail size={20} strokeWidth={2.6} />;
  };

  return (
    <div className="deck-backdrop" onClick={onClose}>
      <div className="deck-shell" onClick={(e) => e.stopPropagation()}>
        {/* Header Bar */}
        <header className="deck-header" style={{ '--chapter-accent': chapter.color }}>
          <div className="deck-header-left">
            <div className="deck-icon-badge" style={{ backgroundColor: chapter.color }}>
              {getHeaderIcon()}
            </div>
            <div>
              <div className="deck-kicker">
                {chapter.badge} • {chapter.label.toUpperCase()} • {chapter.hindi}
              </div>
              <h2 className="deck-title">{details.subtitle}</h2>
            </div>
          </div>

          <button className="deck-close-btn" onClick={onClose} aria-label="Close cards">
            <X size={20} strokeWidth={3} />
          </button>
        </header>

        {/* Scrollable Card Arena */}
        <div className="deck-body">
          {/* ABOUT ME */}
          {details.kind === 'about' && (
            <>
              <div className="deck-bio-banner drop-card" style={{ '--drop-delay': '0s' }}>
                <Sparkles size={18} strokeWidth={2.6} style={{ flexShrink: 0, color: '#d85537' }} />
                <p>{details.bio}</p>
              </div>
              <div className="deck-grid-2">
                {details.cards.map((c, i) => (
                  <article
                    key={c.title}
                    className="deck-card drop-card"
                    style={{ '--drop-delay': `${0.08 + i * 0.08}s` }}
                  >
                    <span className="deck-card-pill" style={{ backgroundColor: c.accent }}>
                      {c.tag}
                    </span>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* INSTITUTION & ACADEMICS */}
          {details.kind === 'education' && (
            <div className="deck-stack">
              {details.cards.map((c, i) => (
                <article
                  key={c.institution + i}
                  className="deck-card drop-card deck-edu-card"
                  style={{ '--drop-delay': `${i * 0.12}s` }}
                >
                  <div className="deck-card-top">
                    <span className="deck-card-pill" style={{ backgroundColor: c.accent }}>
                      {c.period}
                    </span>
                    <span className="deck-score-chip">{c.score}</span>
                  </div>
                  <h3>{c.institution}</h3>
                  <div className="deck-degree">{c.degree}</div>
                  <ul className="deck-bullets">
                    {c.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {/* PROJECTS — CASCADING FALLING GITHUB CARDS + ACTIVITY HEATMAP */}
          {details.kind === 'projects' && (
            <>
              <div className="deck-github-bar drop-card" style={{ '--drop-delay': '0s' }}>
                <div className="deck-gh-info">
                  <Github size={20} strokeWidth={2.5} />
                  <span>
                    <strong>git branch:</strong> <code>main</code> • {details.cards.length} Featured Repos
                    (editable in <code>portfolioData.js</code>)
                  </span>
                </div>
                <a
                  href={details.githubProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="deck-link-btn primary"
                >
                  GitHub Profile <ArrowUpRight size={15} strokeWidth={2.8} />
                </a>
              </div>

              {/* GitHub-Style Contribution Heatmap Card */}
              <div className="gh-contrib-card drop-card" style={{ '--drop-delay': '0.05s' }}>
                <div className="gh-contrib-head">
                  <span className="gh-branch-pill">⑂ main</span>
                  <span className="gh-contrib-title">Coding &amp; Commit Activity (Sample Preview)</span>
                  <span className="gh-legend">
                    Less <i className="gh-cell lvl-0" /><i className="gh-cell lvl-1" /><i className="gh-cell lvl-2" /><i className="gh-cell lvl-3" /><i className="gh-cell lvl-4" /> More
                  </span>
                </div>
                <div className="gh-contrib-grid" aria-hidden="true">
                  {[
                    0,1,2,3,1,0,2,4,3,2,1,3,4,2,0,1,3,2,4,3,1,2,4,3,2,1,0,2,
                    1,2,4,2,3,1,3,2,4,1,2,4,3,1,2,3,4,2,1,3,4,2,3,1,2,4,3,2,
                    2,0,3,4,2,2,1,3,2,4,3,2,4,0,3,2,1,4,3,2,2,4,3,2,4,3,1,3,
                  ].map((lvl, idx) => (
                    <span
                      key={idx}
                      className={`gh-cell lvl-${lvl}`}
                      style={{ animationDelay: `${0.12 + (idx % 14) * 0.03}s` }}
                    />
                  ))}
                </div>
              </div>

              <div className="deck-grid-2">
                {details.cards.map((proj, i) => {
                  const langColors = {
                    Python: '#3572A5',
                    PyTorch: '#ee4c2c',
                    FastAPI: '#009688',
                    React: '#61dafb',
                    'Three.js': '#231c18',
                    JavaScript: '#f1e05a',
                    'Node.js': '#43853d',
                    OpenCV: '#5c3ee8',
                    NumPy: '#4dabcf',
                    Streamlit: '#ff4b4b',
                    MongoDB: '#47a248',
                    Git: '#f05032',
                    Vite: '#646cff',
                    'CSS Animation': '#264de4',
                  };
                  return (
                  <article
                    key={proj.title}
                    className="deck-card deck-project-card drop-card-heavy"
                    style={{
                      '--drop-delay': `${0.12 + i * 0.12}s`,
                      '--tilt': i % 2 === 0 ? '-1.4deg' : '1.4deg',
                    }}
                  >
                    <div className="deck-card-top">
                      <span className="deck-card-pill" style={{ backgroundColor: proj.accent }}>
                        {proj.status}
                      </span>
                      <span className="deck-repo-meta">⑂ main • {proj.stars}</span>
                    </div>

                    <h3>{proj.title}</h3>
                    <p>{proj.description}</p>

                    <div className="deck-tech-row">
                      {proj.tech.map((t) => (
                        <span key={t} className="deck-tech-chip">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: langColors[t] || '#3c99d4' }}
                          />
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="deck-card-actions">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="deck-link-btn"
                      >
                        <Github size={15} strokeWidth={2.6} /> Source Code
                      </a>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="deck-link-btn primary"
                        >
                          <ExternalLink size={15} strokeWidth={2.6} /> Live Demo
                        </a>
                      )}
                    </div>
                  </article>
                  );
                })}
              </div>
            </>
          )}

          {/* SKILLS */}
          {details.kind === 'skills' && (
            <div className="deck-grid-3">
              {details.cards.map((group, i) => (
                <article
                  key={group.group}
                  className="deck-card drop-card"
                  style={{ '--drop-delay': `${i * 0.1}s` }}
                >
                  <span className="deck-card-pill" style={{ backgroundColor: group.accent }}>
                    {group.group}
                  </span>
                  <div className="deck-skill-list">
                    {group.skills.map((sk) => (
                      <div key={sk.name} className="deck-skill-item">
                        <div className="deck-skill-label">
                          <span>{sk.name}</span>
                          <span>{sk.level}%</span>
                        </div>
                        <div className="deck-skill-track">
                          <div
                            className="deck-skill-fill"
                            style={{
                              '--target-w': `${sk.level}%`,
                              backgroundColor: group.accent,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* EXPERIENCE */}
          {details.kind === 'experience' && (
            <div className="deck-stack">
              {details.cards.map((exp, i) => (
                <article
                  key={exp.role}
                  className="deck-card drop-card"
                  style={{ '--drop-delay': `${i * 0.11}s` }}
                >
                  <div className="deck-card-top">
                    <span className="deck-card-pill" style={{ backgroundColor: exp.accent }}>
                      {exp.period}
                    </span>
                    <span className="deck-repo-meta">{exp.org}</span>
                  </div>
                  <h3>{exp.role}</h3>
                  <ul className="deck-bullets">
                    {exp.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {/* CONNECT */}
          {details.kind === 'connect' && (
            <div className="deck-grid-2">
              {details.cards.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="deck-card deck-connect-card drop-card"
                  style={{ '--drop-delay': `${i * 0.09}s` }}
                >
                  <div className="deck-connect-top">
                    <span className="deck-connect-icon" style={{ backgroundColor: item.accent }}>
                      {getConnectIcon(item.label)}
                    </span>
                    <ArrowUpRight size={18} strokeWidth={2.8} />
                  </div>
                  <h3>{item.label}</h3>
                  <div className="deck-connect-handle">{item.handle}</div>
                  <p>{item.desc}</p>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Footer Quick-Jump Between Card Decks */}
        <footer className="deck-footer">
          <div className="deck-jump-pills">
            {chapters.map((c) => (
              <button
                key={c.id}
                className={`deck-jump-btn ${c.id === chapter.id ? 'active' : ''}`}
                onClick={() => onNavigateChapter(c.id)}
              >
                <span className="chapter-dot" style={{ backgroundColor: c.color }} />
                {c.label}
              </button>
            ))}
          </div>
          <button className="deck-link-btn primary" onClick={onClose}>
            Return to Road
          </button>
        </footer>
      </div>
    </div>
  );
}
