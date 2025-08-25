export interface Project {
  id: string;
  title: string;
  status: 'Active' | 'Completed' | 'Pending';
  deadline: string; // YYYY-MM-DD
}

export interface Applicant {
  id: string;
  name: string;
  role: string;
  appliedDate: string;
  avatar: string; // initials
}

export interface ContractEndingSoon {
    id: string;
    title: string;
    freelancer: string;
    daysLeft: number;
}

export const agencyDashboardData = {
  stats: {
    activeProjects: 12,
    newApplicants: 45,
    pendingPayments: 85000,
    contractsEndingSoon: 3,
  },
  projects: [
    { id: 'p1', title: 'E-commerce Platform', status: 'Active', deadline: '2024-09-15' },
    { id: 'p2', title: 'Mobile App UI/UX', status: 'Active', deadline: '2024-10-01' },
    { id: 'p3', title: 'Marketing Campaign', status: 'Completed', deadline: '2024-08-20' },
    { id: 'p4', title: 'New Brand Identity', status: 'Pending', deadline: '2024-09-01' },
    { id: 'p5', title: 'SEO Strategy', status: 'Active', deadline: '2024-09-22' },
    { id: 'p6', title: 'Content Writing', status: 'Active', deadline: '2024-09-25' },
    { id: 'p7', title: 'Cloud Migration', status: 'Completed', deadline: '2024-07-30' },
  ],
  recentApplicants: [
    { id: 'a1', name: 'Aditya Sharma', role: 'Frontend Developer', appliedDate: '2024-08-20', avatar: 'AS' },
    { id: 'a2', name: 'Priya Patel', role: 'UI/UX Designer', appliedDate: '2024-08-19', avatar: 'PP' },
    { id: 'a3', name: 'Rohan Kumar', role: 'Backend Developer', appliedDate: '2024-08-19', avatar: 'RK' },
    { id: 'a4', name: 'Sneha Reddy', role: 'Project Manager', appliedDate: '2024-08-18', avatar: 'SR' },
  ],
  applicantFunnel: [
    { stage: 'New Applicants', count: 45 },
    { stage: 'Screening', count: 25 },
    { stage: 'Interview', count: 10 },
    { stage: 'Hired', count: 2 },
  ],
  contractsEndingSoon: [
    { id: 'p1', title: 'E-commerce Platform', freelancer: 'Alice J.', daysLeft: 12 },
    { id: 'p5', title: 'SEO Strategy', freelancer: 'Bob S.', daysLeft: 25 },
    { id: 'p6', title: 'Content Writing', freelancer: 'Charlie B.', daysLeft: 28 },
  ]
};
