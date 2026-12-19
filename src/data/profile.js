/**
 * Centralized profile, contact, and navigation configuration.
 * Update personal links and contact details here without modifying components.
 */

const resumeVersion = import.meta.env.VITE_RESUME_VERSION || '2026-12-19';
const resumePreviewVersion = import.meta.env.VITE_RESUME_PREVIEW_VERSION || resumeVersion;

export const profile = {
  brandName: 'ANSHIKA TIWARI',
  name: 'Anshika Tiwari',
  role: 'Aspiring Full-Stack Developer',
  heroLabel: 'OPEN TO LEARNING & OPPORTUNITIES',
  heroDescription:
    "I'm a Computer Science student and aspiring Full-Stack Developer passionate about building meaningful digital experiences through technology.",
  profileImage: '/profile.jpg',
  profileImageAlt: 'Portrait of Anshika Tiwari',
  portraitCaption: 'B.Tech CSE · Third Year',
  portraitInstitution: 'SRMU',
  resumeVersion,
  resumeUrl: `/Anshika_Tiwari_Resume.pdf?v=${resumeVersion}`,
  resumePreviewUrl: `/resume-preview.png?v=${resumePreviewVersion}`,
  resumeFileName: 'Anshika_Tiwari_Resume.pdf',
  email: 'anshikatiwari29uk@gmail.com',
  phone: '6392584206',
  github: 'https://github.com/AnshikaTiwari-29',
  linkedin: 'https://www.linkedin.com/in/anshika-tiwari-b32567322',
  location: 'India',
  education: {
    degree: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering',
    institution: 'Shri Ramswaroop Memorial University',
    duration: '2024–2028',
    status: 'Third Year',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];
