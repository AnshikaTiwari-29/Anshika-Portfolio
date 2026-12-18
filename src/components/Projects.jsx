import { useRef } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { projects } from '../data/projects';

const TONES = ['gold', 'blue', 'coral', 'lavender'];

function getHostLabel(url) {
  if (!url) return 'local-build';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function SchematicBackdrop({ patternId, className }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 36 0 V 72 M 0 36 H 72"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.065"
            strokeWidth="1"
          />
          <path
            d="M 0 18 H 18 L 36 36 H 54 L 72 54"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          <path
            d="M 33 36 H 39 M 36 33 V 39"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const isInProgress = project.status === 'In Progress';
  const cardTone = index % 2 === 0 ? 'gold' : 'blue';
  const hostLabel = getHostLabel(project.liveUrl);

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--proj-rx', `${(-ny * 5.5).toFixed(2)}deg`);
    el.style.setProperty('--proj-ry', `${(nx * 5.5).toFixed(2)}deg`);
    el.style.setProperty('--px', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--py', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--proj-rx', '0deg');
    el.style.setProperty('--proj-ry', '0deg');
  };

  const marqueeSet = [
    ...project.technologies,
    ...project.technologies,
    ...project.technologies,
    ...project.technologies,
  ];

  return (
    <div
      className={`project-card-3d project-card-3d--${cardTone}`}
      data-reveal=""
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <article ref={cardRef} className="project-card">
        <div className="project-card__depth project-card__depth--back" aria-hidden="true" />
        <div className="project-card__depth project-card__depth--mid" aria-hidden="true" />

        <div className="project-card__inner">
          <div className="project-card__sheen" aria-hidden="true" />
          <div className="project-card__media">
            <SchematicBackdrop
              patternId={`schematic-${project.id}`}
              className="project-media__schematic"
            />

            <div className="project-media__hud" aria-hidden="true">
              <span className="project-media__hud-tag project-media__hud-tag--tl">
                {`// BUILD_${project.number}`}
              </span>
              <span className="project-media__hud-tag project-media__hud-tag--tr">
                {isInProgress ? 'STATE: DEV' : 'HTTP 200 OK'}
              </span>
              <span className="project-media__hud-tag project-media__hud-tag--bl">
                {`<${project.title.replace(/\s+/g, '')} />`}
              </span>
              <span className="project-media__hud-tag project-media__hud-tag--br">
                {project.technologies[0]}
              </span>
            </div>

            <div className="project-preview-3d">
              <div className="project-preview__depth-grid" aria-hidden="true" />
              <div className="project-preview__frame">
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

                <div className="project-preview__chrome" aria-hidden="true">
                  <span className="project-preview__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project-preview__host">{hostLabel}</span>
                </div>

                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-card__image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="project-card__body">
            <SchematicBackdrop
              patternId={`schematic-body-${project.id}`}
              className="project-media__schematic project-media__schematic--body"
            />
            <div className="project-card__content">
              <div className="project-card__meta">
                <span className="project-card__index">
                  Project {project.number} · {project.category}
                </span>
                <span
                  className={`project-card__status ${
                    isInProgress ? 'project-card__status--progress' : 'project-card__status--live'
                  }`}
                >
                  {isInProgress ? (
                    <Clock size={12} aria-hidden="true" />
                  ) : (
                    <span className="project-card__status-dot" aria-hidden="true" />
                  )}
                  <span>{project.status}</span>
                </span>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
              <p className="project-card__overview">{project.overview}</p>
            </div>

            <div className="project-stack-wrap" aria-label={`${project.title} tech stack`}>
              <span className="project-stack-label">STACK</span>
              <div className="project-marquee">
                <div className="project-marquee__track">
                  {marqueeSet.map((tech, idx) => {
                    const isDuplicate = idx >= project.technologies.length;
                    const tone = TONES[idx % TONES.length];
                    return (
                      <span
                        key={`${tech}-${idx}`}
                        aria-hidden={isDuplicate ? 'true' : undefined}
                        className={`about__marquee-pill about__marquee-pill--${tone}`}
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="project-card__actions">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
                aria-label={`View ${project.title} GitHub repository`}
              >
                <GitHubIcon size={15} />
                <span>GitHub</span>
              </a>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                  aria-label={`Open ${project.title} live demo`}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="btn btn--disabled btn--sm"
                  aria-label="Deployment in progress"
                >
                  <Clock size={14} aria-hidden="true" />
                  <span>Deployment Pending</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">Featured Projects</span>
          <h2 id="projects-heading" className="section-title">
            Things I&apos;ve <span className="accent-text">built.</span>
          </h2>
          <p className="section-subtitle">
            Selected academic and personal builds across full-stack web development and
            AI-powered student tooling.
          </p>
        </header>

        <div className="projects__list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
