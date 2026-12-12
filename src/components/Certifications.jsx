import { useRef } from 'react';
import { ArrowUpRight, Award, Calendar, FileCheck2, ShieldCheck } from 'lucide-react';
import { certifications } from '../data/certifications';

const focusCategories = [
  'Technical Certifications',
  'Workshops',
  'Hackathons',
  'Academic Achievements',
  'Leadership Experiences',
  'Extracurricular Activities',
];

const TONES = ['gold', 'blue', 'coral', 'lavender'];

function CertificationCard({ item, index }) {
  const cardRef = useRef(null);
  const tone = item.tone || TONES[index % TONES.length];

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--cert-rx', `${(-ny * 6).toFixed(2)}deg`);
    el.style.setProperty('--cert-ry', `${(nx * 6).toFixed(2)}deg`);
    el.style.setProperty('--cx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--cy', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--cert-rx', '0deg');
    el.style.setProperty('--cert-ry', '0deg');
  };

  const highlightStream = item.highlights
    ? [...item.highlights, ...item.highlights, ...item.highlights]
    : [];

  return (
    <div
      className={`cert-card-3d cert-card-3d--${tone}`}
      data-reveal=""
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <article ref={cardRef} className="cert-card">
        <div className="cert-card__depth cert-card__depth--back" aria-hidden="true" />
        <div className="cert-card__depth cert-card__depth--mid" aria-hidden="true" />

        <div className="cert-card__inner">
          <div className="cert-card__sheen" aria-hidden="true" />

          <div className="cert-card__hud">
            <span className="cert-card__type">
              {`// ${item.number || String(index + 1).padStart(2, '0')} · ${item.type}`}
            </span>
            <span className="cert-card__date">
              <Calendar size={12} aria-hidden="true" />
              <span>{item.date}</span>
            </span>
          </div>

          <div className="cert-card__header">
            <div className="cert-card__seal" aria-hidden="true">
              <span className="cert-card__seal-ring" />
              <Award size={20} />
            </div>
            <div className="cert-card__heading">
              <h3 className="cert-card__title">{item.title}</h3>
              {item.subtitle && <p className="cert-card__subtitle">{item.subtitle}</p>}
            </div>
          </div>

          <p className="cert-card__issuer">{item.issuer}</p>

          {item.description && <p className="cert-card__description">{item.description}</p>}

          {highlightStream.length > 0 && (
            <div className="cert-card__marquee-wrap" aria-hidden="true">
              <span className="cert-card__marquee-label">EVENT</span>
              <div className="cert-card__marquee">
                <div className="cert-card__marquee-track">
                  {highlightStream.map((tag, idx) => (
                    <span
                      key={`${tag}-${idx}`}
                      className={`cert-card__pill cert-card__pill--${TONES[(index + idx) % TONES.length]}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="cert-card__footer">
            <span className="cert-card__verified">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{item.credentialType || 'Verified Certificate'}</span>
            </span>

            {item.credentialUrl && (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm cert-card__link"
                aria-label={`View certificate PDF for ${item.title}`}
              >
                <FileCheck2 size={14} aria-hidden="true" />
                <span>View Certificate</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">Certifications &amp; Achievements</span>
          <h2 id="certifications-heading" className="section-title">
            Milestones &amp; <span className="accent-text">recognition.</span>
          </h2>
          <p className="section-subtitle">
            Verified participation certificates from national-level hackathon rounds and university
            techfest competitions.
          </p>
        </header>

        {certifications.length > 0 ? (
          <div className="certifications__grid">
            {certifications.map((item, index) => (
              <CertificationCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          <div className="certifications__empty" data-reveal="">
            <span className="certifications__empty-icon" aria-hidden="true">
              <Award size={20} />
            </span>
            <h3 className="certifications__empty-title">
              Milestones will be updated here soon.
            </h3>
            <p className="certifications__empty-text">
              This section is ready to showcase verified credentials, workshops, and
              extracurricular milestones as they are added.
            </p>
            <ul className="certifications__categories" aria-label="Planned categories">
              {focusCategories.map((category) => (
                <li key={category} className="certifications__tag">
                  {category}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
