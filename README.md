# Anshika — Personal Developer Portfolio

A minimal, editorial-style personal portfolio built with **React**, **Vite**, and **CSS3** for Anshika, a third-year B.Tech Computer Science and Engineering student aspiring to become a Full-Stack Developer.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Guide

All personal details, skills, projects, and certifications are separated into clean data modules:

- **`src/data/profile.js`** — Update `email`, `github`, `linkedin`, `portraitCaption`, and `education`.
- **`src/data/skills.js`** — Add, edit, or reorder skill categories and technologies.
- **`src/data/projects.js`** — Update project descriptions, repository links, live deployment URLs, and preview image paths.
- **`src/data/certifications.js`** — Add verified certifications, workshops, hackathons, or achievements using the documented entry schema.

### Replaceable Public Assets

- **`public/profile.jpg`** — Replace with your actual portrait photograph.
- **`public/resume.pdf`** — Replace with your actual resume PDF.
- **`public/projects/`** — Replace the project preview assets (`campushire.jpg`, `rogex-ai.png`) as needed and update the corresponding `image` fields in `src/data/projects.js`.

## Deployment

Ready for static deployment on **Vercel** or **Netlify**:
- Build command: `npm run build`
- Output directory: `dist`
