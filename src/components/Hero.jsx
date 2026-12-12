import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import CodeWorkspace from './CodeWorkspace';
import ParticlePortrait from './ParticlePortrait';
import { profile } from '../data/profile';

const FULL_NAME = 'ANSHIKA TIWARI';
const NAME_CHARS = Array.from(FULL_NAME);

export default function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const next = Math.min(Math.max(window.scrollY / 420, 0), 1);
      setScrollProgress((prev) => (Math.abs(prev - next) < 0.004 ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const portraitStyle = {
    transform: `translate3d(0, ${(-scrollProgress * 32).toFixed(1)}px, 0)`,
  };

  return (
    <section id="home" className="section section--hero" aria-labelledby="hero-name-heading">
      <div className="container container--hero">
        {/* 1. Centered Expanded 3D Portrait with Crystal Scroll Dispersion + 2. Animated Name */}
        <div className="hero__showcase">
          <div className="hero__portrait-stage" style={portraitStyle}>
            <div className="hero__portrait-glow" aria-hidden="true" />
            <ParticlePortrait
              src={profile.profileImage}
              alt={profile.profileImageAlt}
              name={profile.name}
              caption={profile.portraitCaption}
              institution={profile.portraitInstitution}
              scrollProgress={scrollProgress}
            />
          </div>

          <h1 id="hero-name-heading" className="hero-name" aria-label={profile.name}>
            <span className="hero-name__letters" aria-hidden="true">
              {NAME_CHARS.map((char, index) =>
                char === ' ' ? (
                  <span key={`space-${index}`} className="hero-name__space">
                    &nbsp;
                  </span>
                ) : (
                  <span
                    key={`${char}-${index}`}
                    className="hero-name__char"
                    style={{ '--char-index': index }}
                  >
                    {char}
                  </span>
                )
              )}
            </span>
          </h1>
        </div>

        {/* 3. Intro Details, Buttons, Social Links & VS Code Workspace (pop up on scroll) */}
        <div className="hero__stage">
          <div className="hero__intro-col" data-reveal="">
            <div className="hero__intro-copy">
              <span className="hero__label">
                <span className="hero__label-dot" aria-hidden="true" />
                {profile.heroLabel}
              </span>

              <h2 className="hero__greeting">
                Hello, I&apos;m <span>{profile.name}.</span>
              </h2>

              <p className="hero__subtitle">
                Computer Science Student &amp; Aspiring Full-Stack Developer
              </p>

              <p className="hero__description">
                I am a Computer Science student and aspiring Full-Stack Developer passionate
                about building meaningful digital experiences through technology.
              </p>
            </div>

            <div className="hero__actions-group">
              <div className="hero__actions">
                <a href="#projects" className="btn btn--primary">
                  <span>Explore My Work</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              </div>

              <div className="hero__socials" aria-label="Social links">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${profile.email}`} className="hero__social-link">
                  <Mail size={16} aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero__workspace" data-reveal="">
            <CodeWorkspace />
          </div>
        </div>

        <div className="hero__scroll">
          <a href="#about" className="hero__scroll-link">
            <span>Scroll to explore</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
