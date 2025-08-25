export type JobType = 'Full-time' | 'Internship' | 'Part-time';
export type JobStatus = 'Open' | 'Closed';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  salary: string;
  description: string;
  postedDate: string; // YYYY-MM-DD
  status: JobStatus;
  skills: string[];
}

export const initialJobs: Job[] = [
  {
    id: 'job1',
    title: 'Frontend Developer Intern',
    company: 'Innovatech Solutions',
    location: 'Remote',
    type: 'Internship',
    salary: '₹25,000 / month',
    description: 'Work with our frontend team to build and maintain user interfaces for our flagship products using React and TypeScript.',
    postedDate: '2024-08-20',
    status: 'Open',
    skills: ['React', 'TypeScript', 'CSS'],
  },
  {
    id: 'job2',
    title: 'Jr. Backend Engineer',
    company: 'DigitalCrafters',
    location: 'Bangalore, IN',
    type: 'Full-time',
    salary: '₹8,00,000 - ₹10,00,000 LPA',
    description: 'Join our backend team to develop and scale our RESTful APIs. Experience with Node.js and MongoDB is a plus.',
    postedDate: '2024-08-18',
    status: 'Open',
    skills: ['Node.js', 'MongoDB', 'Express.js', 'API Design'],
  },
  {
    id: 'job3',
    title: 'UI/UX Designer',
    company: 'Creative Minds Agency',
    location: 'Mumbai, IN',
    type: 'Full-time',
    salary: '₹7,00,000 - ₹9,00,000 LPA',
    description: 'Create engaging and user-friendly designs for mobile and web applications. Proficiency in Figma is required.',
    postedDate: '2024-08-15',
    status: 'Closed',
    skills: ['Figma', 'UI/UX', 'Prototyping'],
  },
  {
    id: 'job4',
    title: 'Part-time Content Writer',
    company: 'Tech Gigs Inc.',
    location: 'Remote',
    type: 'Part-time',
    salary: '₹15,000 / month',
    description: 'Write technical articles and blog posts for our company blog. Strong writing skills and a passion for technology are a must.',
    postedDate: '2024-08-12',
    status: 'Open',
    skills: ['Content Writing', 'SEO', 'Technical Writing'],
  },
];
