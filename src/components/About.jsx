import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { profile } from '../data/profile';

const MOTION_PHRASES = [
  'Building Full-Stack Web Applications',
  'Crafting Clean & Responsive Interfaces',
  'Exploring AI-Powered Student Tools',
  'Turning Ideas into Functional Software',
];

const MARQUEE_TAGS = [
  { label: 'React.js', tone: 'blue' },
  { label: 'Node.js', tone: 'gold' },
  { label: 'Java', tone: 'coral' },
  { label: 'Python', tone: 'lavender' },
  { label: 'MongoDB', tone: 'gold' },
  { label: 'Express.js', tone: 'blue' },
  { label: 'UI Craft', tone: 'coral' },
  { label: 'AI & GenAI', tone: 'lavender' },
];

export default function About() {
  const boardRef = useRef(null);
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % MOTION_PHRASES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const handleBoardMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = boardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--board-rx', `${(-ny * 8).toFixed(2)}deg`);
    el.style.setProperty('--board-ry', `${(nx * 8).toFixed(2)}deg`);
    el.style.setProperty('--bx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--by', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handleBoardLeave = () => {
    const el = boardRef.current;
    if (!el) return;
    el.style.setProperty('--board-rx', '0deg');
    el.style.setProperty('--board-ry', '0deg');
  };

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">About Me</span>
          <h2 id="about-heading" className="section-title">
            Curious mind. Creative approach.{' '}
            <span className="accent-text">Developer mindset.</span>
          </h2>
        </header>

        <div className="about__grid">
          <div className="about__story" data-reveal="">
            <div className="about__lead-wrap">
              <span className="about__index" aria-hidden="true">
                01
              </span>
              <p className="about__paragraph about__paragraph--lead">
                I&apos;m <span className="about__highlight-name">{profile.name}</span>, a
                third-year B.Tech Computer Science student interested in{' '}
                <span className="about__dev-term">full-stack development</span>,{' '}
                <span className="about__dev-term">software engineering</span> and emerging
                technologies.
              </p>
            </div>

            <div className="about__item">
              <span className="about__index" aria-hidden="true">
                02
              </span>
              <p className="about__paragraph about__paragraph--muted">
                I enjoy transforming ideas into{' '}
                <span className="about__emphasis">functional applications</span>, learning
                new technologies and continuously improving my{' '}
                <span className="about__emphasis">problem-solving skills</span>.
              </p>
            </div>

            <div className="about__item">
              <span className="about__index" aria-hidden="true">
                03
              </span>
              <p className="about__paragraph about__paragraph--muted">
                My goal is to build technology that is{' '}
                <span className="about__emphasis">useful, accessible</span> and{' '}
                <span className="about__emphasis">thoughtfully designed</span>.
              </p>
            </div>
          </div>

          <div
            className="about__board-3d"
            data-reveal=""
            onPointerMove={handleBoardMove}
            onPointerLeave={handleBoardLeave}
          >
            <aside
              ref={boardRef}
              className="about__aside"
              aria-label="Quick profile overview"
            >
              <div className="about__board-depth about__board-depth--back" aria-hidden="true" />
              <div className="about__board-depth about__board-depth--mid" aria-hidden="true" />
              <div className="about__board-sheen" aria-hidden="true" />

              <div className="about__board-header">
                <div>
                  <span className="about__board-kicker">Developer Card</span>
                  <h3 className="about__aside-title">At a Glance</h3>
                </div>
                <span className="about__board-status">
                  <span className="about__board-dot" aria-hidden="true" />
                  <span>Active</span>
                </span>
              </div>

              <div className="about__motion-box" aria-live="polite">
                <span className="about__motion-prefix">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>NOW</span>
                </span>
                <span key={phraseIdx} className="about__motion-text">
                  {MOTION_PHRASES[phraseIdx]}
                </span>
              </div>

              <dl className="about__facts">
                <div className="about__fact about__fact--gold">
                  <dt className="about__fact-label">01 · Focus</dt>
                  <dd className="about__fact-value about__fact-value--serif">
                    Full-Stack Web Development
                  </dd>
                </div>
                <div className="about__fact about__fact--blue">
                  <dt className="about__fact-label">02 · Degree</dt>
                  <dd className="about__fact-value">
                    B.Tech in Computer Science &amp; Engineering
                  </dd>
                </div>
                <div className="about__fact about__fact--coral">
                  <dt className="about__fact-label">03 · Academic Year</dt>
                  <dd className="about__fact-value">
                    {profile.education.status} ({profile.education.duration}) ·{' '}
                    {profile.portraitInstitution}
                  </dd>
                </div>
                <div className="about__fact about__fact--lavender">
                  <dt className="about__fact-label">04 · Currently Exploring</dt>
                  <dd className="about__fact-value">
                    Full-Stack Architecture &amp; AI-Powered Applications
                  </dd>
                </div>
              </dl>

              <div className="about__marquee" aria-hidden="true">
                <div className="about__marquee-track">
                  {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
                    <span
                      key={`${tag.label}-${idx}`}
                      className={`about__marquee-pill about__marquee-pill--${tag.tone}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
