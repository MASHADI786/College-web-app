// data/contracts.ts

export type MilestoneStatus = 'Pending' | 'Approved' | 'In Progress';
export type ContractStatus = 'Active' | 'Completed' | 'On Hold';
export type PaymentStatus = 'Pending' | 'Paid';

export interface Milestone {
  id: string;
  description: string;
  dueDate: string;
  amount: number;
  status: MilestoneStatus;
  paymentStatus: PaymentStatus;
  paymentDate?: string; // YYYY-MM-DD
}

export interface Contract {
  id: string;
  projectTitle: string;
  freelancerName: string;
  freelancerAvatar: string;
  value: number;
  startDate: string;
  endDate: string;
  status: ContractStatus;
  milestones: Milestone[];
}

export const initialContracts: Contract[] = [
  {
    id: 'contract1',
    projectTitle: 'E-commerce Platform Development',
    freelancerName: 'Alice Johnson',
    freelancerAvatar: 'AJ',
    value: 250000,
    startDate: '2024-08-01',
    endDate: '2024-12-31',
    status: 'Active',
    milestones: [
      { id: 'm1-1', description: 'Phase 1: UI/UX Design & Wireframing', dueDate: '2024-08-31', amount: 50000, status: 'Approved', paymentStatus: 'Paid', paymentDate: '2024-09-01' },
      { id: 'm1-2', description: 'Phase 2: Frontend Development', dueDate: '2024-10-15', amount: 100000, status: 'In Progress', paymentStatus: 'Pending' },
      { id: 'm1-3', description: 'Phase 3: Backend & API Integration', dueDate: '2024-11-30', amount: 75000, status: 'Pending', paymentStatus: 'Pending' },
      { id: 'm1-4', description: 'Phase 4: Deployment & Testing', dueDate: '2024-12-31', amount: 25000, status: 'Pending', paymentStatus: 'Pending' },
    ],
  },
  {
    id: 'contract2',
    projectTitle: 'Mobile App Marketing Campaign',
    freelancerName: 'Bob Smith',
    freelancerAvatar: 'BS',
    value: 80000,
    startDate: '2024-07-15',
    endDate: '2024-09-15',
    status: 'Active',
    milestones: [
      { id: 'm2-1', description: 'Strategy & Planning', dueDate: '2024-07-31', amount: 20000, status: 'Approved', paymentStatus: 'Paid', paymentDate: '2024-08-05' },
      { id: 'm2-2', description: 'Social Media Campaign Launch', dueDate: '2024-08-31', amount: 40000, status: 'Approved', paymentStatus: 'Pending' },
      { id: 'm2-3', description: 'Final Report & Analytics', dueDate: '2024-09-15', amount: 20000, status: 'Pending', paymentStatus: 'Pending' },
    ],
  },
  {
    id: 'contract3',
    projectTitle: 'Brand Identity Redesign',
    freelancerName: 'Charlie Brown',
    freelancerAvatar: 'CB',
    value: 120000,
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    status: 'Completed',
    milestones: [
      { id: 'm3-1', description: 'Initial Concepts', dueDate: '2024-06-30', amount: 40000, status: 'Approved', paymentStatus: 'Paid', paymentDate: '2024-07-02' },
      { id: 'm3-2', description: 'Final Logo Suite', dueDate: '2024-07-31', amount: 50000, status: 'Approved', paymentStatus: 'Paid', paymentDate: '2024-08-03' },
      { id: 'm3-3', description: 'Brand Style Guide', dueDate: '2024-08-31', amount: 30000, status: 'Approved', paymentStatus: 'Paid', paymentDate: '2024-09-01' },
    ],
  },
  {
    id: 'contract4',
    projectTitle: 'SEO Audit and Implementation',
    freelancerName: 'Diana Prince',
    freelancerAvatar: 'DP',
    value: 65000,
    startDate: '2024-08-10',
    endDate: '2024-10-10',
    status: 'On Hold',
    milestones: [
      { id: 'm4-1', description: 'Technical SEO Audit', dueDate: '2024-08-31', amount: 25000, status: 'In Progress', paymentStatus: 'Pending' },
      { id: 'm4-2', description: 'On-Page SEO Implementation', dueDate: '2024-09-30', amount: 40000, status: 'Pending', paymentStatus: 'Pending' },
    ],
  },
];
