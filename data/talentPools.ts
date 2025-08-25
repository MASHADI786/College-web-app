import { talentData } from './talent';

export interface TalentPool {
  id: string;
  name: string;
  description: string;
  memberIds: string[]; // Corresponds to studentId in talentData
}

export let talentPoolsData: TalentPool[] = [
  {
    id: 'pool1',
    name: 'Top Frontend Devs',
    description: 'A curated list of the best React and TypeScript developers available for projects.',
    memberIds: ['S001', 'S004'], // Alice Johnson, Diana Prince
  },
  {
    id: 'pool2',
    name: 'Go-To Designers',
    description: 'Our favorite UI/UX designers for quick turnarounds and high-quality work. Alice has strong design skills.',
    memberIds: ['S001'], // Alice Johnson
  },
  {
    id: 'pool3',
    name: 'Cloud & DevOps Experts',
    description: 'Specialists for AWS, Docker, and Kubernetes infrastructure projects.',
    memberIds: ['S006'], // Fiona Glenanne
  },
];
