
export type PlacementStatus = 'Placed' | 'Internship' | 'Higher Studies';

export interface PlacementRecord {
  id: string;
  studentName: string;
  studentId: string;
  department: 'Computer Science' | 'Mechanical' | 'Electronics' | 'Civil';
  company: string;
  jobTitle: string;
  salaryLPA: number;
  placementDate: string; // YYYY-MM-DD
  status: PlacementStatus;
}

export interface DepartmentPlacement {
    name: 'CS' | 'ME' | 'EC' | 'CE';
    placements: number;
}

export interface TopRecruiter {
    name: string;
    hires: number;
}

export const placementRecords: PlacementRecord[] = [
  { id: 'p1', studentName: 'Alice Johnson', studentId: 'S001', department: 'Computer Science', company: 'Google', jobTitle: 'Software Engineer', salaryLPA: 25, placementDate: '2024-05-10', status: 'Placed' },
  { id: 'p2', studentName: 'Bob Smith', studentId: 'S002', department: 'Mechanical', company: 'Tata Motors', jobTitle: 'Mechanical Engineer', salaryLPA: 8, placementDate: '2024-04-22', status: 'Placed' },
  { id: 'p3', studentName: 'Charlie Brown', studentId: 'S003', department: 'Electronics', company: 'Samsung', jobTitle: 'VLSI Design Intern', salaryLPA: 6, placementDate: '2024-05-15', status: 'Internship' },
  { id: 'p4', studentName: 'Diana Prince', studentId: 'S004', department: 'Computer Science', company: 'Microsoft', jobTitle: 'Product Manager', salaryLPA: 28, placementDate: '2024-05-12', status: 'Placed' },
  { id: 'p5', studentName: 'Eve Adams', studentId: 'S005', department: 'Civil', company: 'L&T Construction', jobTitle: 'Civil Engineer Trainee', salaryLPA: 7.5, placementDate: '2024-04-30', status: 'Placed' },
  { id: 'p6', studentName: 'Frank Miller', studentId: 'S006', department: 'Computer Science', company: 'Amazon', jobTitle: 'SDE-1', salaryLPA: 22, placementDate: '2024-05-18', status: 'Placed' },
  { id: 'p7', studentName: 'Grace Lee', studentId: 'S007', department: 'Electronics', company: 'Intel', jobTitle: 'Hardware Engineer', salaryLPA: 15, placementDate: '2024-05-20', status: 'Placed' },
  { id: 'p8', studentName: 'Henry Wilson', studentId: 'S008', department: 'Mechanical', company: 'Mahindra & Mahindra', jobTitle: 'Graduate Engineer Trainee', salaryLPA: 8.5, placementDate: '2024-05-01', status: 'Placed' },
  { id: 'p9', studentName: 'Ivy Green', studentId: 'S009', department: 'Computer Science', company: 'N/A', jobTitle: 'Pursuing M.S. at Stanford', salaryLPA: 0, placementDate: '2024-06-01', status: 'Higher Studies' },
  { id: 'p10', studentName: 'Jack King', studentId: 'S010', department: 'Computer Science', company: 'Google', jobTitle: 'Software Development Engineer', salaryLPA: 25, placementDate: '2024-05-10', status: 'Placed' },
];

export const departmentPlacements: DepartmentPlacement[] = [
    { name: 'CS', placements: 85 },
    { name: 'EC', placements: 60 },
    { name: 'ME', placements: 55 },
    { name: 'CE', placements: 40 },
];

export const topRecruiters: TopRecruiter[] = [
    { name: 'Google', hires: 8 },
    { name: 'Microsoft', hires: 6 },
    { name: 'Amazon', hires: 5 },
    { name: 'Tata Motors', hires: 4 },
    { name: 'Samsung', hires: 4 },
];
