/**
 * Interactive VS Code-inspired workspace tree and file previews matching the real Portfolio repository.
 */

export const workspaceFiles = {
  'src/App.jsx': {
    id: 'src/App.jsx',
    name: 'App.jsx',
    path: 'src > App.jsx',
    language: 'React JSX',
    badge: 'JSX',
    syntax: 'js',
    activeLine: 14,
    code: `import Hero from './components/Hero';
import Projects from './components/Projects';

const developer = {
  name: "Anshika Tiwari",
  role: "Full-Stack Developer",
  education: "B.Tech CSE",
  interests: [
    "Web Development",
    "Java",
    "AI & GenAI",
    "Cloud Computing"
  ],
  currentlyBuilding: "Creative Projects"
};

export default function App() {
  return <Portfolio profile={developer} />;
}`,
  },
  'src/components/Hero.jsx': {
    id: 'src/components/Hero.jsx',
    name: 'Hero.jsx',
    path: 'src > components > Hero.jsx',
    language: 'React JSX',
    badge: 'JSX',
    syntax: 'js',
    activeLine: 8,
    code: `import CodeWorkspace from './CodeWorkspace';
import ParticlePortrait from './ParticlePortrait';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <ParticlePortrait src={profile.profileImage} />
      <CodeWorkspace />
    </section>
  );
}`,
  },
  'src/components/Projects.jsx': {
    id: 'src/components/Projects.jsx',
    name: 'Projects.jsx',
    path: 'src > components > Projects.jsx',
    language: 'React JSX',
    badge: 'JSX',
    syntax: 'js',
    activeLine: 6,
    code: `import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </section>
  );
}`,
  },
  'src/data/projects.js': {
    id: 'src/data/projects.js',
    name: 'projects.js',
    path: 'src > data > projects.js',
    language: 'JavaScript',
    badge: 'JS',
    syntax: 'js',
    activeLine: 4,
    code: `export const projects = [
  {
    title: "CampusHire",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://campushire-omega.vercel.app/"
  },
  {
    title: "RogeX AI",
    stack: ["Python", "Streamlit", "Groq API"],
    liveUrl: "https://rogexai.streamlit.app/"
  }
];`,
  },
  'src/App.css': {
    id: 'src/App.css',
    name: 'App.css',
    path: 'src > App.css',
    language: 'CSS',
    badge: 'CSS',
    syntax: 'css',
    activeLine: 5,
    code: `:root {
  --bg-main: #171715;
  --text-primary: #F5F3EE;
  --accent-gold: #C6A978;
  --accent-coral: #E68B78;
  --accent-blue: #8EAFD0;
  --accent-lavender: #B3A0D0;
}

.hero__name-gradient {
  background: linear-gradient(
    95deg,
    #C6A978,
    #E68B78,
    #8EAFD0,
    #B3A0D0
  );
}`,
  },
  'src/main.jsx': {
    id: 'src/main.jsx',
    name: 'main.jsx',
    path: 'src > main.jsx',
    language: 'React JSX',
    badge: 'JSX',
    syntax: 'js',
    activeLine: 6,
    code: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
  },
  'public/profile.jpg': {
    id: 'public/profile.jpg',
    name: 'profile.jpg',
    path: 'public > profile.jpg',
    language: 'Image Asset',
    badge: 'IMG',
    syntax: 'js',
    activeLine: 4,
    code: `// Public portrait asset configuration
export const portraitAsset = {
  file: "/profile.jpg",
  subject: "Anshika Tiwari",
  frame: "3D Crystal & Particle Reveal",
  aspectRatio: "1:1"
};`,
  },
  'public/favicon.svg': {
    id: 'public/favicon.svg',
    name: 'favicon.svg',
    path: 'public > favicon.svg',
    language: 'SVG',
    badge: 'SVG',
    syntax: 'html',
    activeLine: 3,
    code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#171715" />
  <path d="M21 44.5L32 17.5L43 44.5" stroke="#F5F3EE" />
  <path d="M25.6 36.2H38.4" stroke="#C6A978" />
</svg>`,
  },
  'public/Anshika_Tiwari_Resume.pdf': {
    id: 'public/Anshika_Tiwari_Resume.pdf',
    name: 'Anshika_Tiwari_Resume.pdf',
    path: 'public > Anshika_Tiwari_Resume.pdf',
    language: 'Document',
    badge: 'PDF',
    syntax: 'json',
    activeLine: 3,
    code: `{
  "file": "Anshika_Tiwari_Resume.pdf",
  "path": "/Anshika_Tiwari_Resume.pdf",
  "downloadable": true,
  "owner": "Anshika Tiwari"
}`,
  },
  'public/projects/campushire.jpg': {
    id: 'public/projects/campushire.jpg',
    name: 'campushire.jpg',
    path: 'public > projects > campushire.jpg',
    language: 'Image Asset',
    badge: 'IMG',
    syntax: 'json',
    activeLine: 3,
    code: `{
  "project": "CampusHire",
  "asset": "/projects/campushire.jpg",
  "liveUrl": "https://campushire-omega.vercel.app/"
}`,
  },
  'public/projects/rogex-ai.png': {
    id: 'public/projects/rogex-ai.png',
    name: 'rogex-ai.png',
    path: 'public > projects > rogex-ai.png',
    language: 'Image Asset',
    badge: 'IMG',
    syntax: 'json',
    activeLine: 3,
    code: `{
  "project": "RogeX AI",
  "asset": "/projects/rogex-ai.png",
  "liveUrl": "https://rogexai.streamlit.app/"
}`,
  },
  'dist/index.html': {
    id: 'dist/index.html',
    name: 'index.html',
    path: 'dist > index.html',
    language: 'HTML',
    badge: 'HTML',
    syntax: 'html',
    activeLine: 4,
    code: `<!doctype html>
<html lang="en">
  <head>
    <title>Anshika Tiwari | Portfolio</title>
    <script type="module" src="/assets/index.js"></script>
  </head>
  <body><div id="root"></div></body>
</html>`,
  },
  '.gitignore': {
    id: '.gitignore',
    name: '.gitignore',
    path: '.gitignore',
    language: 'Git Config',
    badge: 'GIT',
    syntax: 'js',
    activeLine: 3,
    code: `// Ignored build & dependency directories
node_modules
dist
dist-ssr
*.local`,
  },
  '.oxlintrc.json': {
    id: '.oxlintrc.json',
    name: '.oxlintrc.json',
    path: '.oxlintrc.json',
    language: 'JSON',
    badge: 'JSON',
    syntax: 'json',
    activeLine: 3,
    code: `{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react"],
  "rules": {
    "no-unused-vars": "warn"
  }
}`,
  },
  'index.html': {
    id: 'index.html',
    name: 'index.html',
    path: 'index.html',
    language: 'HTML',
    badge: 'HTML',
    syntax: 'html',
    activeLine: 5,
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Anshika Tiwari | Full-Stack Developer</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
  },
  'package.json': {
    id: 'package.json',
    name: 'package.json',
    path: 'package.json',
    language: 'JSON',
    badge: 'JSON',
    syntax: 'json',
    activeLine: 6,
    code: `{
  "name": "portfolio",
  "private": true,
  "type": "module",
  "dependencies": {
    "lucide-react": "^1.9.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "oxlint": "^1.94.0",
    "vite": "^8.4.0"
  }
}`,
  },
  'README.md': {
    id: 'README.md',
    name: 'README.md',
    path: 'README.md',
    language: 'Markdown',
    badge: 'MD',
    syntax: 'js',
    activeLine: 2,
    code: `// Anshika Tiwari — Personal Developer Portfolio
// Built with React, Vite & CSS3

export const stack = [
  "React 19",
  "Vite 8",
  "Lucide Icons",
  "Custom Canvas Effects"
];`,
  },
  'vite.config.js': {
    id: 'vite.config.js',
    name: 'vite.config.js',
    path: 'vite.config.js',
    language: 'JavaScript',
    badge: 'JS',
    syntax: 'js',
    activeLine: 4,
    code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});`,
  },
};

export const explorerTree = [
  {
    id: 'dist',
    name: 'dist',
    type: 'folder',
    children: [
      {
        id: 'dist/assets',
        name: 'assets',
        type: 'folder',
        children: [
          { id: 'src/App.css', name: 'index.css', type: 'file', badge: 'CSS' },
          { id: 'src/main.jsx', name: 'index.js', type: 'file', badge: 'JS' },
        ],
      },
      {
        id: 'dist/projects',
        name: 'projects',
        type: 'folder',
        children: [
          { id: 'public/projects/campushire.jpg', name: 'campushire.jpg', type: 'file', badge: 'IMG' },
          { id: 'public/projects/rogex-ai.png', name: 'rogex-ai.png', type: 'file', badge: 'IMG' },
        ],
      },
      { id: 'public/favicon.svg', name: 'favicon.svg', type: 'file', badge: 'SVG' },
      { id: 'dist/index.html', name: 'index.html', type: 'file', badge: 'HTML' },
      { id: 'public/profile.jpg', name: 'profile.jpg', type: 'file', badge: 'IMG' },
      { id: 'public/Anshika_Tiwari_Resume.pdf', name: 'Anshika_Tiwari_Resume.pdf', type: 'file', badge: 'PDF' },
    ],
  },
  {
    id: 'node_modules',
    name: 'node_modules',
    type: 'folder',
    children: [
      { id: 'package.json', name: '.package-lock', type: 'file', badge: 'JSON' },
    ],
  },
  {
    id: 'public',
    name: 'public',
    type: 'folder',
    children: [
      {
        id: 'public/projects',
        name: 'projects',
        type: 'folder',
        children: [
          { id: 'public/projects/campushire.jpg', name: 'campushire.jpg', type: 'file', badge: 'IMG' },
          { id: 'public/projects/rogex-ai.png', name: 'rogex-ai.png', type: 'file', badge: 'IMG' },
        ],
      },
      { id: 'public/favicon.svg', name: 'favicon.svg', type: 'file', badge: 'SVG' },
      { id: 'public/profile.jpg', name: 'profile.jpg', type: 'file', badge: 'IMG' },
      { id: 'public/Anshika_Tiwari_Resume.pdf', name: 'Anshika_Tiwari_Resume.pdf', type: 'file', badge: 'PDF' },
    ],
  },
  {
    id: 'src',
    name: 'src',
    type: 'folder',
    children: [
      {
        id: 'src/components',
        name: 'components',
        type: 'folder',
        children: [
          { id: 'src/components/Hero.jsx', name: 'Hero.jsx', type: 'file', badge: 'JSX' },
          { id: 'src/components/Projects.jsx', name: 'Projects.jsx', type: 'file', badge: 'JSX' },
        ],
      },
      {
        id: 'src/data',
        name: 'data',
        type: 'folder',
        children: [
          { id: 'src/data/projects.js', name: 'projects.js', type: 'file', badge: 'JS' },
        ],
      },
      { id: 'src/App.jsx', name: 'App.jsx', type: 'file', badge: 'JSX' },
      { id: 'src/App.css', name: 'App.css', type: 'file', badge: 'CSS' },
      { id: 'src/main.jsx', name: 'main.jsx', type: 'file', badge: 'JSX' },
    ],
  },
  { id: '.gitignore', name: '.gitignore', type: 'file', badge: 'GIT' },
  { id: '.oxlintrc.json', name: '.oxlintrc.json', type: 'file', badge: 'JSON' },
  { id: 'index.html', name: 'index.html', type: 'file', badge: 'HTML' },
  { id: 'package.json', name: 'package.json', type: 'file', badge: 'JSON' },
  { id: 'README.md', name: 'README.md', type: 'file', badge: 'MD' },
  { id: 'vite.config.js', name: 'vite.config.js', type: 'file', badge: 'JS' },
];
