import { useRef } from 'react';
import { BookOpen, Building2, Calendar } from 'lucide-react';
import { profile } from '../data/profile';

function AcademicCrestIcon() {
  return (
    <svg
      className="education__crest-svg"
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle architectural orbital ring */}
      <circle
        cx="18"
        cy="18"
        r="14.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      {/* Top diamond cap with delicate fill facet */}
      <path
        d="M18 9.25L28.25 14.5L18 19.75L7.75 14.5L18 9.25Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Center crest pinpoint */}
      <circle cx="18" cy="14.5" r="1.1" fill="currentColor" />
      {/* Crown / band beneath cap */}
      <path
        d="M11.75 16.9V21.75C11.75 23.4 14.55 24.85 18 24.85C21.45 24.85 24.25 23.4 24.25 21.75V16.9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Refined gold tassel with terminal knot */}
      <path
        d="M27.2 15.1V21.6"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="27.2" cy="22.8" r="1.15" fill="currentColor" />
      {/* Base academic plinth line */}
      <path
        d="M13.5 27.6H22.5"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const LEARNING_STREAM = [
  { label: 'B.Tech CSE', tone: 'gold' },
  { label: 'SRMU · 2024–2028', tone: 'blue' },
  { label: 'Third Year', tone: 'coral' },
  { label: 'Java & Python', tone: 'lavender' },
  { label: 'Full-Stack Web', tone: 'gold' },
  { label: 'React & Node.js', tone: 'blue' },
  { label: 'Databases & APIs', tone: 'coral' },
  { label: 'AI-Powered Tools', tone: 'lavender' },
];

export default function Education() {
  const cardRef = useRef(null);
  const { education, portraitInstitution } = profile;

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--edu-rx', `${(-ny * 5).toFixed(2)}deg`);
    el.style.setProperty('--edu-ry', `${(nx * 5).toFixed(2)}deg`);
    el.style.setProperty('--ex', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--ey', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--edu-rx', '0deg');
    el.style.setProperty('--edu-ry', '0deg');
  };

  const streamItems = [...LEARNING_STREAM, ...LEARNING_STREAM];

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">Education</span>
          <h2 id="education-heading" className="section-title">
            My learning <span className="accent-text">journey.</span>
          </h2>
          <p className="section-subtitle">
            Academic foundation in Computer Science and continuous hands-on engineering practice.
          </p>
        </header>

        <div
          className="education-card-3d"
          data-reveal=""
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <article ref={cardRef} className="education__card">
            <div className="education__depth education__depth--back" aria-hidden="true" />
            <div className="education__depth education__depth--mid" aria-hidden="true" />

            <div className="education__inner">
              <div className="education__sheen" aria-hidden="true" />

              <div className="education__hud" aria-hidden="true">
                <span className="education__hud-code">
                  {`// DEGREE_TRACK · ${portraitInstitution}`}
                </span>
                <span className="education__hud-badge">
                  <span className="education__status-dot" />
                  <span>Current Status: {education.status}</span>
                </span>
              </div>

              <div className="education__header">
                <div className="education__title-group">
                  <div className="education__marker" aria-hidden="true">
                    <span className="education__marker-ring" />
                    <AcademicCrestIcon />
                  </div>
                  <div>
                    <span className="education__kicker">01 · Undergraduate Program</span>
                    <h3 className="education__degree">{education.degree}</h3>
                  </div>
                </div>

                <div className="education__meta">
                  <span className="education__duration">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{education.duration}</span>
                  </span>
                </div>
              </div>

              <dl className="education__grid">
                <div className="education__tile education__tile--blue">
                  <dt className="education__tile-label">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>Specialization</span>
                  </dt>
                  <dd className="education__tile-value education__spec">
                    {education.specialization}
                  </dd>
                </div>

                <div className="education__tile education__tile--gold">
                  <dt className="education__tile-label">
                    <Building2 size={13} aria-hidden="true" />
                    <span>Institution</span>
                  </dt>
                  <dd className="education__tile-value education__institution">
                    {education.institution}
                  </dd>
                </div>

                <div className="education__tile education__tile--coral">
                  <dt className="education__tile-label">
                    <span>Standing</span>
                  </dt>
                  <dd className="education__tile-value">
                    {education.status} ({education.duration})
                  </dd>
                </div>
              </dl>

              <div className="education__marquee-wrap" aria-hidden="true">
                <span className="education__marquee-label">FOCUS</span>
                <div className="education__marquee">
                  <div className="education__marquee-track">
                    {streamItems.map((item, idx) => (
                      <span
                        key={`${item.label}-${idx}`}
                        className={`about__marquee-pill about__marquee-pill--${item.tone}`}
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
