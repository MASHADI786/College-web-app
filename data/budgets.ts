import { initialContracts } from './contracts';

export interface ProjectBudget {
  projectId: string; // Corresponds to contract id
  projectName: string;
  budget: number;
}

export const projectBudgets: ProjectBudget[] = [
  { projectId: 'contract1', projectName: 'E-commerce Platform Development', budget: 275000 },
  { projectId: 'contract2', projectName: 'Mobile App Marketing Campaign', budget: 80000 },
  { projectId: 'contract3', projectName: 'Brand Identity Redesign', budget: 100000 },
  { projectId: 'contract4', projectName: 'SEO Audit and Implementation', budget: 75000 },
];

// Helper function to calculate spending for a project
export const getProjectSpending = (projectId: string): number => {
  const contract = initialContracts.find(c => c.id === projectId);
  if (!contract) return 0;

  return contract.milestones
    .filter(m => m.paymentStatus === 'Paid')
    .reduce((sum, m) => sum + m.amount, 0);
};
