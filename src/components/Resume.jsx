import { Download, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

export default function Resume() {
  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container">
        <div className="resume-banner" data-reveal="">
          <div className="resume-banner__content">
            <span className="eyebrow">Resume</span>
            <h2 id="resume-heading" className="resume-banner__title">
              Want to know more about my <span className="accent-text">journey?</span>
            </h2>
            <p className="resume-banner__text">
              Download a PDF copy of my resume for an overview of my education, technical
              stack, and project work.
            </p>
          </div>

          <div className="resume-banner__actions">
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="btn btn--primary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Open PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
