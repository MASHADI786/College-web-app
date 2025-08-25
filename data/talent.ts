// data/talent.ts
import { Portfolio, portfoliosData } from './portfolios';

export type Availability = 'Available' | 'Available Soon' | 'Not Available';

export interface Talent extends Portfolio {
  rating: number; // 1 to 5
  experienceYears: number;
  availability: Availability;
}

// Enriching portfolio data with talent-specific fields
export const talentData: Talent[] = [
  {
    ...portfoliosData[0], // Alice Johnson
    rating: 4.8,
    experienceYears: 2,
    availability: 'Available Soon',
  },
  {
    ...portfoliosData[1], // Bob Smith
    rating: 4.5,
    experienceYears: 1,
    availability: 'Available',
  },
  {
    ...portfoliosData[2], // Charlie Brown
    rating: 4.9,
    experienceYears: 2,
    availability: 'Available',
  },
  {
    ...portfoliosData[3], // Diana Prince
    rating: 4.7,
    experienceYears: 1,
    availability: 'Not Available',
  },
  // Add some more to make the search more interesting
  {
    studentId: 'S005',
    name: 'Ethan Hunt',
    title: 'Mobile Developer (React Native)',
    avatarInitials: 'EH',
    bio: 'Focused on creating smooth and performant cross-platform mobile applications. I love bringing ideas to life on both iOS and Android.',
    skills: ['React Native', 'TypeScript', 'Firebase', 'GraphQL', 'JavaScript'],
    experience: [],
    education: [
      { id: 'edu1', institution: 'Tech University', degree: 'B.Eng in Software Engineering', startDate: '2021', endDate: '2025' },
    ],
    projects: [
      { id: 'proj1', title: 'ChatApp', description: 'A real-time chat application built with React Native and Firebase.', url: 'https://github.com/ethan/chatapp' },
    ],
    rating: 4.6,
    experienceYears: 1,
    availability: 'Available Soon',
  },
  {
    studentId: 'S006',
    name: 'Fiona Glenanne',
    title: 'DevOps & Cloud Engineer',
    avatarInitials: 'FG',
    bio: 'Specializing in cloud infrastructure, CI/CD pipelines, and automation. Proficient with AWS, Docker, and Kubernetes.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Python'],
    experience: [
      { id: 'exp1', role: 'DevOps Intern', company: 'Cloudify', startDate: 'Jun 2023', endDate: 'Aug 2023', description: 'Helped maintain and improve CI/CD pipelines for various microservices. Wrote automation scripts in Python.' },
    ],
    education: [
      { id: 'edu1', institution: 'State Engineering College', degree: 'B.Tech in Computer Engineering', startDate: '2021', endDate: '2025' },
    ],
    projects: [],
    rating: 5.0,
    experienceYears: 2,
    availability: 'Available',
  },
];
