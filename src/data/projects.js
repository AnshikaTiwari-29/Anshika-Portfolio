/**
 * Centralized featured projects data.
 * Replace image paths, GitHub URLs, and deployment URLs as your projects evolve.
 */

export const projects = [
  {
    id: 'campushire',
    number: '01',
    title: 'CampusHire',
    category: 'Full-Stack Web Application',
    status: 'Live',
    description:
      'A placement preparation platform designed to help college students explore opportunities, prepare for interviews and manage their career journey.',
    overview:
      'Built as an end-to-end full-stack web application connecting student preparation workflows with structured career tracking and interview readiness resources.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/projects/campushire.jpg',
    imageAlt: 'CampusHire placement preparation platform preview',
    githubUrl: 'https://github.com/AnshikaTiwari-29/Campushire',
    liveUrl: 'https://campushire-omega.vercel.app/',
  },
  {
    id: 'rogex-ai',
    number: '02',
    title: 'RogeX AI',
    category: 'AI-powered Student Assistant',
    status: 'Deployed',
    description:
      'An AI-powered student assistant built to make learning and accessing academic support easier.',
    overview:
      'Combines a clean conversational Python interface with fast LLM inference via the Groq API so students can navigate study topics and academic queries smoothly.',
    technologies: ['Python', 'Streamlit', 'Groq API'],
    image: '/projects/rogex-ai.png',
    imageAlt: 'RogeX AI student assistant interface preview',
    githubUrl: 'https://github.com/your-github-username/rogex-ai',
    liveUrl: 'https://rogexai.streamlit.app/',
  },
];
