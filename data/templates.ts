// data/templates.ts

export interface Attachment {
  name: string;
  size: string; // e.g., "256 KB"
  type: string; // MIME type
}

export interface MilestoneTemplate {
  id: string;
  description: string;
  amount: number;
}

export interface ProjectTemplate {
  id: string;
  title: string;
  description: string;
  skills: string[];
  milestones: MilestoneTemplate[];
  attachments: Attachment[];
}

export let initialTemplates: ProjectTemplate[] = [
  {
    id: 'tmpl1',
    title: 'Frontend Web Project (React)',
    description: 'A standard template for a React-based frontend project, including design handoff, component development, and testing.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    milestones: [
      { id: 'm1', description: 'Milestone 1: Project Setup & UI Kit Implementation', amount: 25000 },
      { id: 'm2', description: 'Milestone 2: Development of Core Pages (Home, About, Contact)', amount: 50000 },
      { id: 'm3', description: 'Milestone 3: Final Revisions & Testing', amount: 25000 },
    ],
    attachments: [
        { name: 'project-brief.pdf', size: '256 KB', type: 'application/pdf' },
        { name: 'design-mockups.fig', size: '12.3 MB', type: 'application/figma' },
    ],
  },
  {
    id: 'tmpl2',
    title: 'UI/UX Design Sprint',
    description: 'A two-week design sprint template covering research, wireframing, high-fidelity mockups, and prototyping.',
    skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping'],
    milestones: [
      { id: 'm1', description: 'Week 1: Research, Wireframing, and User Flows', amount: 40000 },
      { id: 'm2', description: 'Week 2: High-Fidelity Mockups & Interactive Prototype', amount: 60000 },
    ],
    attachments: [
        { name: 'design-requirements.docx', size: '1.2 MB', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
    ],
  },
  {
    id: 'tmpl3',
    title: 'Backend API (Node.js)',
    description: 'Template for building a standard RESTful API with Node.js, Express, and MongoDB, including authentication.',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT'],
    milestones: [
      { id: 'm1', description: 'Database Schema and API Scaffolding', amount: 30000 },
      { id: 'm2', description: 'Implementation of Core Endpoints & Authentication', amount: 60000 },
      { id: 'm3', description: 'Testing and Documentation', amount: 30000 },
    ],
    attachments: [],
  },
];