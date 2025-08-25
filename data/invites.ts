
import { eventsData } from './events';

export interface College {
  id: string;
  name: string;
}

export type InviteStatus = 'Pending' | 'Accepted' | 'Declined';

export interface Invitation {
  id: string;
  collegeId: string;
  eventId: string;
  sentDate: string; // YYYY-MM-DD
  status: InviteStatus;
  message: string;
}

export const colleges: College[] = [
  { id: 'col1', name: 'Global Institute of Technology' },
  { id: 'col2', name: 'National Engineering College' },
  { id: 'col3', name: 'City University for Arts & Science' },
  { id: 'col4', name: 'Metropolitan Business School' },
];

export const initialInvitations: Invitation[] = [
  {
    id: 'inv1',
    collegeId: 'col1',
    eventId: 'evt1', // Annual Tech Fest 2024
    sentDate: '2024-08-10',
    status: 'Accepted',
    message: 'We would be delighted to have your students participate in our Annual Tech Fest.'
  },
  {
    id: 'inv2',
    collegeId: 'col2',
    eventId: 'evt2', // Web Development Workshop
    sentDate: '2024-08-12',
    status: 'Pending',
    message: 'Inviting your computer science department to our hands-on Web Development workshop.'
  },
  {
    id: 'inv3',
    collegeId: 'col3',
    eventId: 'evt1',
    sentDate: '2024-08-11',
    status: 'Declined',
    message: 'We would be delighted to have your students participate in our Annual Tech Fest.'
  },
];

// Helpers
export const getCollegeNameById = (id: string): string => {
    return colleges.find(c => c.id === id)?.name || 'Unknown College';
}

export const getEventTitleById = (id: string): string => {
    return eventsData.find(e => e.id === id)?.title || 'Unknown Event';
}