import { useRef } from 'react';
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';

const categoryIcons = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

const categoryTones = {
  languages: 'gold',
  frontend: 'blue',
  backend: 'coral',
  databases: 'lavender',
  tools: 'gold',
};

function SkillCard({ category, index }) {
  const cardRef = useRef(null);
  const Icon = categoryIcons[category.id] || Code2;
  const tone = categoryTones[category.id] || 'gold';

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--card-rx', `${(-ny * 9).toFixed(2)}deg`);
    el.style.setProperty('--card-ry', `${(nx * 9).toFixed(2)}deg`);
    el.style.setProperty('--sx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--sy', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--card-rx', '0deg');
    el.style.setProperty('--card-ry', '0deg');
  };

  return (
    <div
      className={`skill-card-3d skill-card-3d--${tone}`}
      data-reveal=""
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <article ref={cardRef} className="skill-card">
        <div className="skill-card__depth skill-card__depth--back" aria-hidden="true" />
        <div className="skill-card__depth skill-card__depth--mid" aria-hidden="true" />
        <div className="skill-card__sheen" aria-hidden="true" />

        <div className="skill-card__head">
          <div>
            <span className="skill-card__kicker">
              {String(index + 1).padStart(2, '0')} · Stack
            </span>
            <h3 className="skill-card__title">{category.title}</h3>
          </div>
          <span className="skill-card__icon" aria-hidden="true">
            <Icon size={17} />
          </span>
        </div>

        <p className="skill-card__description">{category.description}</p>

        <ul className="skill-card__list" aria-label={category.title}>
          {category.items.map((skill) => (
            <li key={skill.name} className="skill-pill">
              <span className="skill-pill__badge" aria-hidden="true">
                {skill.badge}
              </span>
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container container--hero">
        <header className="section-header" data-reveal="">
          <span className="eyebrow">Technical Skills</span>
          <h2 id="skills-heading" className="section-title">
            Technologies I <span className="accent-text">work with.</span>
          </h2>
          <p className="section-subtitle">
            Core languages, frameworks, databases, and tools I use to design and build
            applications.
          </p>
        </header>

        <div className="skills__grid">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
