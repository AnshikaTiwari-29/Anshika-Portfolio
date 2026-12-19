import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { SchematicBackdrop } from './Projects';
import { profile } from '../data/profile';

const DESKTOP_PREVIEW_QUERY = '(min-width: 761px)';
const TONES = ['gold', 'blue', 'coral', 'lavender'];
const RESUME_HIGHLIGHTS = [
  'Full-Stack MERN',
  'Java · Python · JS',
  'B.Tech CSE · SRMU',
  'CampusHire & RogeX AI',
  'SIH 2026 & VIVEKA 4.0',
  'Clickable PDF Links',
];

export default function Resume() {
  const [viewMode, setViewMode] = useState('snapshot');
  const [previewLoaded, setPreviewLoaded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_PREVIEW_QUERY).matches : true
  );

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_PREVIEW_QUERY);
    const updateMatch = () => {
      setIsDesktop(media.matches);
      if (!media.matches) {
        setViewMode('snapshot');
        setPreviewLoaded(false);
      }
    };

    updateMatch();
    media.addEventListener('change', updateMatch);
    return () => media.removeEventListener('change', updateMatch);
  }, []);

  const marqueeSet = [
    ...RESUME_HIGHLIGHTS,
    ...RESUME_HIGHLIGHTS,
    ...RESUME_HIGHLIGHTS,
  ];

  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">Resume</span>
          <h2 id="resume-heading" className="section-title">
            Curriculum Vitae &amp; <span className="accent-text">resume.</span>
          </h2>
          <p className="section-subtitle">
            Explore my professional journey, technical skills, projects and academic background.
          </p>
        </header>

        <div className="resume-card-shell project-card-3d" data-reveal="">
          <article className="resume-card">
            <div className="project-card__depth project-card__depth--back" aria-hidden="true" />
            <div className="project-card__depth project-card__depth--mid" aria-hidden="true" />

            <div className="project-card__inner resume-card__inner">
              {/* Left Stage: Blueprint Media Frame with Live PDF Preview */}
              <div className="project-card__media resume-card__media">
                <SchematicBackdrop
                  patternId="schematic-resume"
                  className="project-media__schematic"
                />

                <div className="project-media__hud" aria-hidden="true">
                  <span className="project-media__hud-tag project-media__hud-tag--tl">
                    {'// RESUME_01'}
                  </span>
                  <span className="project-media__hud-tag project-media__hud-tag--tr">
                    PDF · 1 PAGE
                  </span>
                  <span className="project-media__hud-tag project-media__hud-tag--bl">
                    {'<Resume />'}
                  </span>
                  <span className="project-media__hud-tag project-media__hud-tag--br">
                    LINKS: ACTIVE
                  </span>
                </div>

                <div className="resume-preview-3d">
                  <div className="project-preview__depth-grid" aria-hidden="true" />
                  <div className="resume-preview__frame">
                    <span
                      className="project-preview__corner project-preview__corner--tl"
                      aria-hidden="true"
                    />
                    <span
                      className="project-preview__corner project-preview__corner--tr"
                      aria-hidden="true"
                    />
                    <span
                      className="project-preview__corner project-preview__corner--bl"
                      aria-hidden="true"
                    />
                    <span
                      className="project-preview__corner project-preview__corner--br"
                      aria-hidden="true"
                    />

                    <div className="project-preview__chrome resume-preview__chrome">
                      <span className="project-preview__dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <div className="resume-preview__chrome-right">
                        {isDesktop && (
                          <button
                            type="button"
                            className="resume-preview__mode-btn"
                            onClick={() => {
                              setPreviewLoaded(false);
                              setViewMode((prev) => (prev === 'snapshot' ? 'pdf' : 'snapshot'));
                            }}
                          >
                            {viewMode === 'snapshot' ? 'Interactive PDF' : 'Page Snapshot'}
                          </button>
                        )}
                        <span className="project-preview__host">{profile.resumeFileName}</span>
                      </div>
                    </div>

                    {isDesktop && viewMode === 'pdf' ? (
                      <div className="resume-preview__frame-wrap resume-preview__frame-wrap--pdf">
                        {!previewLoaded && (
                          <div className="resume-preview__loading" aria-live="polite">
                            Loading PDF preview...
                          </div>
                        )}
                        <iframe
                          src={`${profile.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                          title="Anshika Tiwari Resume PDF Preview"
                          className={`resume-preview__iframe ${previewLoaded ? 'is-loaded' : ''}`}
                          onLoad={() => setPreviewLoaded(true)}
                        />
                      </div>
                    ) : (
                      <div className="resume-preview__frame-wrap">
                        <a
                          href={profile.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="resume-preview__image-link"
                          aria-label="Open full Anshika Tiwari Resume PDF in a new browser tab"
                        >
                          <img
                            src={profile.resumePreviewUrl}
                            alt="Anshika Tiwari Resume — Full-Stack Developer, B.Tech CSE, Technical Skills, Development Experience, CampusHire, RogeX AI, Education, and Certifications"
                            className="resume-preview__img"
                            loading="lazy"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Details Panel Matching Project Card Body */}
              <div className="project-card__body resume-card__body">
                <SchematicBackdrop
                  patternId="schematic-body-resume"
                  className="project-media__schematic project-media__schematic--body"
                />

                <div className="project-card__content">
                  <div className="project-card__meta">
                    <span className="project-card__index">
                      Document 01 · PDF Format
                    </span>
                    <span className="project-card__status project-card__status--live">
                      <span className="project-card__status-dot" aria-hidden="true" />
                      <span>Clickable Links</span>
                    </span>
                  </div>

                  <h3 className="project-card__title">Anshika Tiwari — Resume</h3>

                  <p className="project-card__description">
                    Explore my professional journey, technical skills, projects and academic
                    background.
                  </p>

                  <p className="project-card__overview">
                    Includes live clickable hyperlinks inside the PDF for GitHub, LinkedIn,
                    Portfolio, Email, and live project demos &amp; repositories, formatted cleanly
                    on a single page.
                  </p>
                </div>

                <div className="project-stack-wrap" aria-label="Resume highlights">
                  <span className="project-stack-label">RESUME</span>
                  <div className="project-marquee">
                    <div className="project-marquee__track">
                      {marqueeSet.map((item, idx) => (
                        <span
                          key={`${item}-${idx}`}
                          className={`project-stack__pill project-stack__pill--${TONES[idx % TONES.length]}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="project-card__actions">
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="btn btn--ghost btn--sm"
                    aria-label={`Download ${profile.resumeFileName}`}
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                    aria-label="View Anshika Tiwari resume PDF in a new tab"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>View Resume</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
