<div align="center">

# 👩‍💻 Anshika Tiwari

### Aspiring Full-Stack Developer • B.Tech CSE Student • UI/UX Enthusiast

Building modern, interactive, and thoughtfully designed web applications with a focus on meaningful digital experiences.

<p align="center">
  <a href="https://github.com/AnshikaTiwari-29" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/GITHUB-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/anshika-tiwari-b32567322" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/LINKEDIN-0A66C2?style=for-the-badge" alt="LinkedIn" /></a>
  <a href="https://anshika-portfolio-bice.vercel.app/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:anshikatiwari29uk@gmail.com"><img src="https://img.shields.io/badge/EMAIL-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

</div>

---

An editorial, developer-workspace personal portfolio built with **React**, **Vite**, **ES6+ JavaScript**, and **CSS3** for **Anshika Tiwari** — a third-year B.Tech Computer Science and Engineering student aspiring to become a Full-Stack Developer.

<p align="left">
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19.3.1" />
  <img src="https://img.shields.io/badge/Vite-8.4.0-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8.4.0" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript ES6+" />
  <img src="https://img.shields.io/badge/CSS3-Design%20Tokens-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
</p>

**Live Portfolio:** [https://anshika-portfolio-bice.vercel.app/](https://anshika-portfolio-bice.vercel.app/)  
**Repository:** [https://github.com/AnshikaTiwari-29/Anshika-Portfolio](https://github.com/AnshikaTiwari-29/Anshika-Portfolio)

---

## 1. Project Overview

This portfolio combines minimal editorial typography (`Playfair Display`, `DM Sans`, and `JetBrains Mono`) with interactive developer-focused elements—including a particle-assembly and scroll-dispersing 3D portrait, a sticky VS Code-inspired file workspace with live typing, an interactive cursor-reactive HTML5 architectural canvas grid, 3D tilt depth boards, verified certificate PDF viewers, and a separated direct-contact experience.

All portfolio copy, skills, projects, education details, and credentials are cleanly isolated in modular JavaScript files under `src/data/`, allowing updates without altering UI component logic.

---

## 2. About the Developer

- **Name:** Anshika Tiwari
- **Degree:** Bachelor of Technology in Computer Science and Engineering (2024–2028)
- **Institution:** Shri Ramswaroop Memorial University (SRMU), India
- **Current Standing:** Third Year
- **Focus Areas:** Full-Stack Web Development (`React.js`, `Node.js`, `Express.js`, `MongoDB`, `MySQL`), Core Programming (`Java`, `Python`, `JavaScript`), and AI-powered applications (`Streamlit`, `Groq API`).
- **Contact:** [anshikatiwari29uk@gmail.com](mailto:anshikatiwari29uk@gmail.com) · [GitHub](https://github.com/AnshikaTiwari-29) · [LinkedIn](https://www.linkedin.com/in/anshika-tiwari-b32567322)

---

## 3. Features

- **Above-the-Fold 3D Crystal Portrait & Animated Name:** Renders `public/profile.jpg` through an initial canvas particle assembly reveal (`ParticlePortrait.jsx`) followed by a scroll-reactive crystal shard dispersion effect and staggered colorful gradient typography (`ANSHIKA TIWARI`).
- **VS Code-Inspired Interactive Developer Workspace (`CodeWorkspace.jsx`):** Includes collapsible repository folders matching the real project tree, selectable file tabs, syntax highlighting, status bar telemetry, and continuous live typing animation.
- **Architectural 3D Canvas Backdrop (`GridBackground.jsx`):** Sticky full-viewport grid that warps smoothly in 3D relief toward the pointer using exponential falloff and theme-aware lighting.
- **Sticky 3D Dock Navbar & Theme Switcher (`Navbar.jsx`):** Features the `AT` monogram (`BrandLogo.jsx`), individual rectangular section buttons synced via `IntersectionObserver`, dark/light theme persistence in `localStorage`, and an accessible mobile drawer.
- **Full-Width 3D Bento & Showcase Sections:**
  - **About Me (`About.jsx`):** Editorial story paired with a 3D tilting *At a Glance* developer card, cycling focus ticker, and running stack marquee.
  - **Technical Skills (`Skills.jsx`):** 6-column full-width bento grid (`3` cards on Row 1 + `2` split cards on Row 2) without arbitrary skill percentage bars.
  - **Featured Projects (`Projects.jsx`):** 3D blueprint cards for **CampusHire** ([Live](https://campushire-omega.vercel.app/) | [GitHub](https://github.com/AnshikaTiwari-29/Campushire)) and **RogeX AI** ([Live](https://rogexai.streamlit.app/) | [GitHub](https://github.com/AnshikaTiwari-29/RogeX)) with browser-chrome previews and running tech stack marquees.
  - **Education & Milestones (`Education.jsx`, `Certifications.jsx`):** Custom champagne-gold Academic Crest emblem and 4 verified participation certificates (`Smart India Hackathon 2026` & `VIVEKA 4.0`) with direct PDF viewing under `public/certificates/`.
  - **Resume & Separated Contact Boards (`Resume.jsx`, `Contact.jsx`):** Direct PDF download/view alongside side-by-side 3D **Send Me a Message** (`mailto:` composer) and **Profile & Direct Channels** cards.
- **Accessibility & Motion Safety:** Semantic HTML landmarks, keyboard navigation, `aria-*` attributes, and `@media (prefers-reduced-motion: reduce)` fallbacks across CSS transitions and Canvas loops.

---

## 4. Technology Stack

| Layer | Technologies Used |
| --- | --- |
| **UI Library** | React `19.3.1` |
| **Build Tool & Dev Server** | Vite `8.4.0` (`@vitejs/plugin-react` `6.3.0`) |
| **Language** | JavaScript (`ES6+` modules) |
| **Styling** | CSS3 Custom Properties (Light & Dark Design Tokens, 3D Transforms, Grid/Flexbox) |
| **Icons & Graphics** | `lucide-react` `1.87.0`, custom inline SVGs, HTML5 2D Canvas |
| **Code Quality** | `oxlint` `1.94.0` |
| **Deployment** | Vercel ([https://anshika-portfolio-bice.vercel.app/](https://anshika-portfolio-bice.vercel.app/)) |

---

## 5. Project Architecture

The codebase follows a **modular, data-driven frontend architecture**:

1. **Static Asset Layer (`public/`):** Serves raw binaries and documents (portrait photo, `AT` monogram mark, resume PDF, project previews, and milestone certificate PDFs) at root-relative URLs.
2. **Design System & Token Layer (`src/index.css` & `src/App.css`):** Centralizes color themes (`:root` light ivory & `[data-theme='dark']` warm charcoal with `#c6a978` champagne-gold, coral, blue, and lavender accents), typography scales, shadows, and responsive breakpoints.
3. **Model / Data Modules (`src/data/`):** Pure JavaScript exports holding structured content so editing links, skills, projects, or certificates never requires modifying JSX layout code.
4. **Presentation & Interaction Components (`src/components/` & `src/App.jsx`):** Single-responsibility React components consume `src/data/*` imports and bind local React state, observers, and pointer/scroll callbacks cleanly inside each feature boundary.

---

## 6. Folder Structure

```text
Portfolio/
├── docs/
│   └── screenshots/
│       ├── developer-workspace/
│       │   └── developer-vscode-workspace.png
│       ├── introduction/
│       │   ├── about-section-overview.jpg
│       │   └── hero-profile-intro.jpg
│       ├── projects/
│       │   └── project-showcase-campushire.jpg
│       └── technical-skills/
│           └── technical-skills-grid.jpg
├── public/
│   ├── certificates/
│   │   ├── sih-2026-internal-round.pdf
│   │   ├── viveka-buddhi-kshamta.pdf
│   │   ├── viveka-find-the-language.pdf
│   │   └── viveka-robo-daud.pdf
│   ├── projects/
│   │   ├── campushire.jpg
│   │   └── rogex-ai.png
│   ├── Anshika_Tiwari_Resume.docx
│   ├── Anshika_Tiwari_Resume.pdf
│   ├── favicon.svg
│   ├── logo-at.jpg
│   ├── profile.jpg
│   └── resume-preview.png
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── Certifications.jsx
│   │   ├── CodeWorkspace.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── GridBackground.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ParticlePortrait.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── certifications.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── workspaceFiles.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 7. MVC Conceptual Mapping

> **Architectural Clarification:** This portfolio is a **static client-side React + Vite single-page application** without a backend server, database, or separate `controllers/` directory. Rather than claiming a traditional backend MVC framework, the project maps cleanly to **conceptual MVC responsibilities** in React:

```mermaid
flowchart LR
  M["MODEL — Data Layer\nsrc/data/profile.js\nsrc/data/projects.js\nsrc/data/skills.js\nsrc/data/certifications.js\nsrc/data/workspaceFiles.js"]
  C["CONTROLLER — Interaction Layer\nReact State, Hooks & Handlers\nApp.jsx, Hero.jsx, Navbar.jsx,\nCodeWorkspace.jsx, Contact.jsx,\nPointer & Canvas Callbacks"]
  V["VIEW — Presentation Layer\nsrc/components/\nHero.jsx, Navbar.jsx, Projects.jsx,\nSkills.jsx, Resume.jsx,\nParticlePortrait.jsx, GridBackground.jsx"]

  M -->|"Supplies structured data"| C
  M -->|"Direct ES module imports"| V
  C -->|"Passes active state, theme & CSS vars"| V
  V -->|"User events: clicks, hovers, scroll, forms"| C
```

### Model — Data Layer (`src/data/`)

Centralized ES6+ modules act as the application's single source of truth, decoupling content and asset paths from presentation components:

- **`src/data/profile.js`** — Exports `profile` (name, role, bio, education summary, portrait/resume paths, Gmail, GitHub, and LinkedIn URLs) and `navLinks`.
- **`src/data/projects.js`** — Exports `projects` containing metadata, technology arrays, preview images, live deployment links, and GitHub repositories for **CampusHire** and **RogeX AI**.
- **`src/data/skills.js`** — Exports `skillCategories` across Programming Languages, Frontend, Backend, Databases, and Tools.
- **`src/data/certifications.js`** — Exports `certifications` for **Smart India Hackathon 2026 (Internal Round)** and **VIVEKA 4.0 (Techfest 2k25)** along with `/certificates/*.pdf` links.
- **`src/data/workspaceFiles.js`** — Exports `workspaceFiles` and `explorerTree` powering the interactive VS Code-style code preview panel.

### View — Presentation Layer (`src/components/`)

Declarative React components transform data into accessible semantic DOM structures, SVG emblems, and HTML5 canvas layers:

- **`Hero.jsx`** — Renders the initial-fold portrait + animated gradient `ANSHIKA TIWARI` typography, intro copy, action buttons, and `CodeWorkspace`.
- **`Navbar.jsx`** — Renders the sticky 3D navigation dock, `BrandLogo`, theme button, social icons, and responsive mobile menu.
- **`Projects.jsx`** — Renders browser-framed 3D blueprint cards (`ProjectCard`) with schematic SVG backdrops, running stack marquees, and external links.
- **`Skills.jsx`** — Renders the 6-column full-width bento skill grid (`SkillCard`) with tone-matched accents and icon badges.
- **`Resume.jsx`** — Renders the blueprint resume preview with `Download Resume` and `View Resume` links pointing to `/Anshika_Tiwari_Resume.pdf`.
- **`ParticlePortrait.jsx`** — Draws the canvas dot-matrix portrait reveal and triangulated crystal shard scroll dispersion over the unchanged portrait image.
- **`GridBackground.jsx`** — Draws the sticky architectural grid canvas with 3D depth shadows and cursor-driven vertex elevation.

### Controller — Interaction Layer (Component State, Hooks & Handlers)

Because there is no backend controller layer, **controller responsibilities live directly inside React components** through hooks, DOM observers, `requestAnimationFrame` loops, and event handlers:

- **`src/App.jsx`** — Manages `activeSection` and `theme` (`useState`), persists preferences to `localStorage` (`useEffect`), runs `toggleTheme`, and coordinates two `IntersectionObserver` instances for active navbar highlighting and scroll-triggered `[data-reveal]` visibility.
- **`src/components/Navbar.jsx`** — Tracks `menuOpen` and `scrolled` state, closes the mobile menu on `Escape` keydown, and handles `handleLinkClick`.
- **`src/components/Hero.jsx`** — Attaches a `requestAnimationFrame`-throttled `scroll` listener (`updateScroll`) computing normalized `scrollProgress` (`0` to `1`) passed down to `ParticlePortrait`.
- **`src/components/CodeWorkspace.jsx`** — Handles `activeFileId`, `openTabs`, `expandedFolders`, and `typingState`, executing `handleSelectFile`, `handleCloseTab`, `toggleFolder`, and `collapseAll`.
- **`src/components/Projects.jsx` & `src/components/Skills.jsx`** — Use `handlePointerMove` and `handlePointerLeave` callbacks to project cursor coordinates onto CSS custom properties (`--proj-rx`, `--proj-ry`, `--card-rx`, `--card-ry`, `--px`, `--py`, `--sx`, `--sy`).
- **`src/components/ParticlePortrait.jsx` & `src/components/GridBackground.jsx`** — Manage `<canvas>` animation frames (`startRender`, `tick`), pointer listeners (`onPointerMove`, `onPointerLeave`), `onResize`, and `prefers-reduced-motion` fallbacks.
- **`src/components/Contact.jsx` & `src/components/Footer.jsx`** — Handle controlled inputs (`formState`, `handleChange`), clipboard copying (`handleCopyEmail`), `mailto:` draft generation (`handleSubmit`), and smooth return scrolling (`scrollToTop`).

---

## 8. Detailed Component Explanation

| File | Role | Key Props / State / Logic |
| --- | --- | --- |
| `src/App.jsx` | Root layout shell | `activeSection`, `theme`, `toggleTheme`, section & reveal `IntersectionObserver`s |
| `src/components/Navbar.jsx` | Sticky header & mobile drawer | `activeSection`, `theme`, `onToggleTheme`, `menuOpen`, `scrolled` |
| `src/components/BrandLogo.jsx` | Monogram + brand identity | Renders `/logo-at.jpg` inside 3D mark frame (`showSubtitle`, `size`) |
| `src/components/BrandIcons.jsx` | Reusable inline SVG icons | `GitHubIcon`, `LinkedInIcon` |
| `src/components/GridBackground.jsx` | Cursor-reactive canvas grid | Sticky 2D canvas, exponential pointer bulge, dark/light palettes |
| `src/components/Hero.jsx` | First-fold & scroll-reveal hero | `scrollProgress` listener, portrait + name, intro CTA, `CodeWorkspace` |
| `src/components/ParticlePortrait.jsx` | Interactive portrait reveal | Particle pixel assembly canvas + `buildCrystalShards` scroll spread |
| `src/components/CodeWorkspace.jsx` | Mini interactive IDE | File tree, tabs, custom syntax tokenizer, typing loop |
| `src/components/About.jsx` | Editorial bio & At a Glance board | `phraseIdx` rotating status phrase, 3D tilt board, stack marquee |
| `src/components/Skills.jsx` | Technical skills showcase | 6-column grid mapping 5 categories from `skills.js` with 3D tilt |
| `src/components/Projects.jsx` | Featured builds showcase | `SchematicBackdrop`, 3D blueprint preview, stack marquee, live/repo links |
| `src/components/Education.jsx` | Academic journey board | Custom `AcademicCrestIcon`, 3D tilt card, SRMU timeline & focus marquee |
| `src/components/Certifications.jsx` | Verified milestones grid | 2×2 3D card layout with PDF links (`/certificates/*.pdf`) |
| `src/components/Resume.jsx` | Resume call-to-action | Download & new-tab open links for `public/Anshika_Tiwari_Resume.pdf` |
| `src/components/Contact.jsx` | Two-box contact workspace | Left `mailto:` composer + right profile card with copyable email |
| `src/components/Footer.jsx` | 3-column site footer | Identity bio, quick links, social pills, copyright, `scrollToTop` |

---

## 9. Screenshots

### 1. Introduction & About

![Hero Profile and Animated Name Introduction](docs/screenshots/introduction/hero-profile-intro.jpg)
*First-fold portrait card featuring the B.Tech CSE · Third Year · SRMU badge and staggered gradient identity (`ANSHIKA TIWARI`).*

![About Me and At a Glance 3D Card](docs/screenshots/introduction/about-section-overview.jpg)
*Editorial About Me narrative paired with the interactive 3D At a Glance developer card.*

---

### 2. Technical Skills

![Technical Skills 3+2 Full-Width Bento Grid](docs/screenshots/technical-skills/technical-skills-grid.jpg)
*Full-width 6-column bento layout displaying Programming Languages, Frontend, Backend, Databases, and Tools.*

---

### 3. Project Showcase

![Featured Projects CampusHire Card](docs/screenshots/projects/project-showcase-campushire.jpg)
*3D blueprint CampusHire showcase with live browser-chrome preview, running stack marquee, GitHub repository link, and Live Demo button.*

---

### 4. Architecture & Developer Workspace

![VS Code Inspired Developer Workspace Panel](docs/screenshots/developer-workspace/developer-vscode-workspace.png)
*Interactive VS Code-inspired explorer mirroring real repository folders alongside live syntax-highlighted code editing.*

---

## 10. Installation and Setup

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (bundled with Node.js)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/AnshikaTiwari-29/Anshika-Portfolio.git
cd Anshika-Portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Linting & Production Build

```bash
# Run oxlint across src/
npm run lint

# Build production bundle to dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## 11. Live Portfolio Link

- **Production Deployment:** [https://anshika-portfolio-bice.vercel.app/](https://anshika-portfolio-bice.vercel.app/)

---

## 12. GitHub Repository Information

- **Repository URL:** [https://github.com/AnshikaTiwari-29/Anshika-Portfolio](https://github.com/AnshikaTiwari-29/Anshika-Portfolio)
- **Featured Project Links:**
  - **CampusHire:** [Repository](https://github.com/AnshikaTiwari-29/Campushire) · [Live App](https://campushire-omega.vercel.app/)
  - **RogeX AI:** [Repository](https://github.com/AnshikaTiwari-29/RogeX) · [Live App](https://rogexai.streamlit.app/)

---

## 13. Future Improvements

- **Contact Form API Integration:** Connect `Contact.jsx` to a lightweight serverless endpoint or email delivery service while keeping `mailto:` fallback support.
- **Automated Visual & Accessibility Testing:** Add Playwright E2E and Lighthouse CI checks on pull requests to validate dark/light contrast, keyboard navigation, and responsive layouts.
- **Interactive Project Filtering:** Expand `src/data/projects.js` with category filters and case-study modals as new full-stack and cloud engineering projects are completed.
