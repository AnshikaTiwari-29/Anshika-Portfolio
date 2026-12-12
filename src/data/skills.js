/**
 * Centralized technical skills data.
 * Edit, add, or reorder categories and technologies here.
 */

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used for problem solving, algorithms, and application logic.',
    items: [
      { name: 'Java', badge: 'Jv' },
      { name: 'Python', badge: 'Py' },
      { name: 'JavaScript', badge: 'JS' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building accessible, responsive interfaces with semantic markup and modern UI.',
    items: [
      { name: 'HTML', badge: 'H5' },
      { name: 'CSS', badge: 'C3' },
      { name: 'React.js', badge: 'Re' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Designing RESTful APIs, server logic, and structured backend services.',
    items: [
      { name: 'Node.js', badge: 'Nd' },
      { name: 'Express.js', badge: 'Ex' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Modeling relational schemas and flexible document stores.',
    items: [
      { name: 'MongoDB', badge: 'Mg' },
      { name: 'MySQL', badge: 'My' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily workflow tools for version control, collaboration, and editing.',
    items: [
      { name: 'Git', badge: 'Gt' },
      { name: 'GitHub', badge: 'GH' },
      { name: 'VS Code', badge: 'VS' },
    ],
  },
];
