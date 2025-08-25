
export interface Attendee {
  id: string;
  name: string;
  email: string;
  registeredAt: string;
}

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

export interface Event {
  id: string;
  title: string;
  category: 'Workshop' | 'Seminar' | 'Conference' | 'Webinar' | 'Cultural Fest';
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  location: string;
  status: EventStatus;
  attendees: Attendee[];
}

export const eventsData: Event[] = [
  {
    id: 'evt1',
    title: 'Annual Tech Fest 2024',
    category: 'Conference',
    date: '2024-10-25',
    startTime: '09:00',
    location: 'College Auditorium',
    status: 'Upcoming',
    attendees: Array.from({ length: 150 }, (_, i) => ({ id: `att${i}`, name: `Student ${i+1}`, email: `student${i+1}@college.edu`, registeredAt: '2024-08-10' })),
  },
  {
    id: 'evt2',
    title: 'Web Development Workshop',
    category: 'Workshop',
    date: '2024-09-10',
    startTime: '10:00',
    location: 'CS Department Lab 1',
    status: 'Upcoming',
    attendees: Array.from({ length: 45 }, (_, i) => ({ id: `att_w${i}`, name: `Participant ${i+1}`, email: `part${i+1}@email.com`, registeredAt: '2024-08-12' })),
  },
  {
    id: 'evt3',
    title: 'Alumni Meet & Greet',
    category: 'Cultural Fest',
    date: '2024-08-15',
    startTime: '18:00',
    location: 'College Grounds',
    status: 'Completed',
    attendees: Array.from({ length: 300 }, (_, i) => ({ id: `att_a${i}`, name: `Alumni ${i+1}`, email: `alumni${i+1}@email.com`, registeredAt: '2024-08-01' })),
  },
  {
    id: 'evt4',
    title: 'Guest Lecture on AI',
    category: 'Seminar',
    date: '2024-07-20',
    startTime: '11:00',
    location: 'Main Seminar Hall',
    status: 'Completed',
    attendees: Array.from({ length: 220 }, (_, i) => ({ id: `att_ai${i}`, name: `Attendee ${i+1}`, email: `attendee${i+1}@email.com`, registeredAt: '2024-07-15' })),
  },
   {
    id: 'evt5',
    title: 'Inter-College Sports Meet',
    category: 'Cultural Fest',
    date: '2024-09-05',
    startTime: '08:00',
    location: 'Sports Complex',
    status: 'Cancelled',
    attendees: [],
  },
];