import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { profile } from '../data/profile';

export default function Contact() {
  const formBoardRef = useRef(null);
  const profileBoardRef = useRef(null);
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [feedback, setFeedback] = useState('');

  const handleCopyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      setFeedback(`You can reach me directly at ${value}.`);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subjectText =
      formState.subject.trim() ||
      `Portfolio inquiry from ${formState.name.trim() || 'visitor'}`;
    const bodyLines = [
      formState.name.trim() ? `From: ${formState.name.trim()}` : '',
      formState.email.trim() ? `Reply-To: ${formState.email.trim()}` : '',
      '',
      formState.message.trim(),
    ]
      .filter((line, index, arr) => line !== '' || (index > 0 && index < arr.length - 1))
      .join('\n');

    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setFeedback(
      `Opening your default email application to send your note to ${profile.email}.`
    );
  };

  const handleBoardMove = (event, el) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--c-rx', `${(-ny * 4).toFixed(2)}deg`);
    el.style.setProperty('--c-ry', `${(nx * 4).toFixed(2)}deg`);
    el.style.setProperty('--cx', `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--cy', `${((ny + 0.5) * 100).toFixed(1)}%`);
  };

  const handleBoardLeave = (el) => {
    if (!el) return;
    el.style.setProperty('--c-rx', '0deg');
    el.style.setProperty('--c-ry', '0deg');
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container container--hero">
        <header className="section-header section-header--center" data-reveal="">
          <span className="eyebrow">Contact</span>
          <h2 id="contact-heading" className="section-title">
            Have an idea? <span className="accent-text">Let&apos;s connect.</span>
          </h2>
          <p className="section-subtitle">
            I&apos;m always interested in learning, collaborating and exploring meaningful
            opportunities.
          </p>
        </header>

        <div className="contact__grid">
          {/* Left Box: Standalone Message Composer */}
          <div
            className="contact-board-3d contact-board-3d--gold"
            data-reveal=""
            onPointerMove={(event) => handleBoardMove(event, formBoardRef.current)}
            onPointerLeave={() => handleBoardLeave(formBoardRef.current)}
          >
            <div ref={formBoardRef} className="contact-board">
              <div className="contact-board__depth contact-board__depth--back" aria-hidden="true" />
              <div className="contact-board__depth contact-board__depth--mid" aria-hidden="true" />

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-board__sheen" aria-hidden="true" />

                <div className="contact-form__header">
                  <span className="contact-board__kicker">{'// DIRECT_MESSAGE'}</span>
                  <h3 className="contact-form__title">Send Me a Message</h3>
                  <p className="contact-form__note">
                    Have an idea, project, or internship opportunity? Prepares a draft and opens your
                    default email client directly.
                  </p>
                </div>

                <div className="form-field__row">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-field__label">
                      <User size={13} aria-hidden="true" />
                      <span>Full Name</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="form-field__input"
                      placeholder="Jane Doe"
                      value={formState.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-field__label">
                      <Mail size={13} aria-hidden="true" />
                      <span>Email Address</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="form-field__input"
                      placeholder="jane@example.com"
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-field__label">
                    <FileText size={13} aria-hidden="true" />
                    <span>Subject</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-field__input"
                    placeholder="Project discussion or opportunity"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-field__label">
                    <MessageSquare size={13} aria-hidden="true" />
                    <span>Message</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-field__textarea"
                    placeholder="Tell me about your project or idea..."
                    value={formState.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {feedback && (
                  <p className="contact-form__feedback" role="status">
                    {feedback}
                  </p>
                )}

                <button type="submit" className="btn btn--primary contact-form__submit">
                  <Send size={15} aria-hidden="true" />
                  <span>Compose in Email App</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Box: Standalone Profile & Direct Channels Card */}
          <div
            className="contact-board-3d contact-board-3d--blue"
            data-reveal=""
            onPointerMove={(event) => handleBoardMove(event, profileBoardRef.current)}
            onPointerLeave={() => handleBoardLeave(profileBoardRef.current)}
          >
            <aside
              ref={profileBoardRef}
              className="contact-board"
              aria-label="Direct contact channels"
            >
              <div className="contact-board__depth contact-board__depth--back" aria-hidden="true" />
              <div className="contact-board__depth contact-board__depth--mid" aria-hidden="true" />

              <div className="contact-profile">
                <div className="contact-board__sheen" aria-hidden="true" />

                <div className="contact-profile__hero">
                  <div className="contact-profile__avatar-wrap">
                    <img
                      src={profile.profileImage}
                      alt={profile.profileImageAlt}
                      className="contact-profile__avatar"
                    />
                  </div>
                  <h3 className="contact-profile__name">{profile.name}</h3>
                  <p className="contact-profile__role">
                    {profile.role} · React · Node.js · Java · Python
                  </p>
                  <span className="contact-profile__badge">
                    <span className="contact-profile__dot" aria-hidden="true" />
                    <span>Available for Opportunities</span>
                  </span>
                  <p className="contact-profile__subnote">
                    Currently open for internships, collaborations, and developer roles.
                  </p>
                </div>

                <div className="contact__channels">
                  <div className="contact-card">
                    <a
                      href={`mailto:${profile.email}`}
                      className="contact-card__left contact-email-link"
                      aria-label={`Send an email to ${profile.email}`}
                    >
                      <span className="contact-card__icon" aria-hidden="true">
                        <Mail size={17} />
                      </span>
                      <div>
                        <div className="contact-card__label">Email</div>
                        <div className="contact-card__value contact-email-link__text">
                          {profile.email}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      className="contact-card__copy"
                      onClick={() => handleCopyValue('email', profile.email)}
                      aria-label={`Copy email address ${profile.email}`}
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-card">
                    <a
                      href={`tel:${profile.phone}`}
                      className="contact-card__left contact-email-link"
                      aria-label={`Call ${profile.phone}`}
                    >
                      <span className="contact-card__icon" aria-hidden="true">
                        <Phone size={17} />
                      </span>
                      <div>
                        <div className="contact-card__label">Contact No.</div>
                        <div className="contact-card__value contact-email-link__text">
                          {profile.phone}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      className="contact-card__copy"
                      onClick={() => handleCopyValue('phone', profile.phone)}
                      aria-label={`Copy contact number ${profile.phone}`}
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    <div className="contact-card__left">
                      <span className="contact-card__icon" aria-hidden="true">
                        <LinkedInIcon size={17} />
                      </span>
                      <div>
                        <div className="contact-card__label">LinkedIn</div>
                        <div className="contact-card__value">Connect on LinkedIn</div>
                      </div>
                    </div>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    <div className="contact-card__left">
                      <span className="contact-card__icon" aria-hidden="true">
                        <GitHubIcon size={17} />
                      </span>
                      <div>
                        <div className="contact-card__label">GitHub</div>
                        <div className="contact-card__value">View repositories &amp; code</div>
                      </div>
                    </div>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>

                  <div className="contact-card contact-card--static">
                    <div className="contact-card__left">
                      <span className="contact-card__icon" aria-hidden="true">
                        <MapPin size={17} />
                      </span>
                      <div>
                        <div className="contact-card__label">Location</div>
                        <div className="contact-card__value">{profile.location}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact__cta-row">
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn btn--primary contact__email-btn"
                    aria-label={`Email Anshika Tiwari at ${profile.email}`}
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Email Me</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
