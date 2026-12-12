import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { navLinks, profile } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container container--hero footer__shell">
        <div className="footer__grid">
          <div className="footer__identity">
            <a href="#home" className="footer__logo" aria-label="Back to Anshika Tiwari home">
              <BrandLogo showSubtitle size="sm" />
            </a>
            <p className="footer__tagline">
              {profile.role} · B.Tech {profile.education.specialization} student at{' '}
              {profile.portraitInstitution}.
            </p>
          </div>

          <nav className="footer__column" aria-label="Footer navigation">
            <span className="footer__heading">Navigation</span>
            <ul className="footer__nav-list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__column">
            <span className="footer__heading">Connect</span>
            <div className="footer__connect-list">
              <a
                href={`mailto:${profile.email}`}
                className="footer__link footer__link--icon footer__link--email"
                aria-label={`Send email to ${profile.email}`}
              >
                <Mail size={14} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <div className="footer__social-row">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-pill"
                  aria-label="Open GitHub profile in a new tab"
                >
                  <GitHubIcon size={14} />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-pill"
                  aria-label="Open LinkedIn profile in a new tab"
                >
                  <LinkedInIcon size={14} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__copy">
            &copy; {CURRENT_YEAR} {profile.name}. All rights reserved.
          </span>

          <div className="footer__bottom-right">
            <span className="footer__meta-note">{profile.location} · Open to Opportunities</span>
            <button type="button" onClick={scrollToTop} className="footer__top-btn">
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
