import { talentData, Talent } from './talent';

export type InterviewStatus = 'Scheduled' | 'Completed' | 'Cancelled';
export type InterviewType = 'Technical' | 'HR' | 'Managerial';

export interface Interviewer {
  id: string;
  name: string;
  role: string;
}

export interface Interview {
  id: string;
  candidateId: string; // Corresponds to studentId in talentData
  interviewerId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: InterviewType;
  location: string; // Could be a physical address or a meeting link
  status: InterviewStatus;
}

export const initialInterviewers: Interviewer[] = [
  { id: 'interviewer1', name: 'John Doe', role: 'Project Manager' },
  { id: 'interviewer2', name: 'Jane Smith', role: 'Hiring Manager' },
  { id: 'interviewer3', name: 'Sam Wilson', role: 'Lead Engineer' },
];

export const initialInterviews: Interview[] = [
  {
    id: 'int1',
    candidateId: 'S001', // Alice Johnson
    interviewerId: 'interviewer3',
    date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0],
    time: '11:00',
    type: 'Technical',
    location: 'Google Meet Link',
    status: 'Scheduled',
  },
  {
    id: 'int2',
    candidateId: 'S002', // Bob Smith
    interviewerId: 'interviewer2',
    date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().split('T')[0],
    time: '14:30',
    type: 'HR',
    location: 'Office - Room 301',
    status: 'Scheduled',
  },
  {
    id: 'int3',
    candidateId: 'S006', // Fiona Glenanne
    interviewerId: 'interviewer3',
    date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString().split('T')[0],
    time: '10:00',
    type: 'Technical',
    location: 'Google Meet Link',
    status: 'Completed',
  },
  {
    id: 'int4',
    candidateId: 'S003', // Charlie Brown
    interviewerId: 'interviewer1',
    date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
    time: '16:00',
    type: 'Managerial',
    location: 'Office - Room 205',
    status: 'Scheduled',
  },
];

// Helper functions to get names from IDs
export const getCandidateNameById = (id: string): string => {
  return talentData.find(t => t.studentId === id)?.name || 'Unknown Candidate';
};

export const getInterviewerNameById = (id: string): string => {
  return initialInterviewers.find(i => i.id === id)?.name || 'Unknown Interviewer';
};
