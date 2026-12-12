import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { navLinks, profile } from '../data/profile';

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const renderThemeToggle = () => (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Anshika Tiwari Home">
          <BrandLogo showSubtitle />
        </a>

        <nav className="navbar__center" aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__right">
          <div className="navbar__socials" aria-label="Social profiles">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__icon-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
          </div>

          {renderThemeToggle()}

          <a href="#contact" className="navbar__cta">
            Let&apos;s Talk
          </a>
        </div>

        <div className="navbar__mobile-controls">
          {renderThemeToggle()}
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="navbar__mobile-links">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <div className="navbar__mobile-socials">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--sm"
            tabIndex={menuOpen ? 0 : -1}
            aria-label="GitHub profile"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--sm"
            tabIndex={menuOpen ? 0 : -1}
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={15} />
            <span>LinkedIn</span>
          </a>
        </div>
        <a
          href="#contact"
          className="btn btn--primary navbar__mobile-cta"
          tabIndex={menuOpen ? 0 : -1}
          onClick={handleLinkClick}
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}
