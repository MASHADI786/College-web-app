export type UserStatus = 'Active' | 'Inactive';
export type UserRole = 'Project Manager' | 'Hiring Manager' | 'Finance' | 'Admin';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export let teamMembersData: TeamMember[] = [
  { id: 'user1', name: 'John Doe', email: 'john.doe@partnerinc.com', role: 'Project Manager', status: 'Active' },
  { id: 'user2', name: 'Jane Smith', email: 'jane.smith@partnerinc.com', role: 'Hiring Manager', status: 'Active' },
  { id: 'user3', name: 'Sam Wilson', email: 'sam.wilson@partnerinc.com', role: 'Finance', status: 'Inactive' },
];
