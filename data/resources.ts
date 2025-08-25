
import { eventsData } from './events';

export type ResourceType = 'Venue' | 'Equipment';

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  capacity?: number; // for venues
}

export interface Booking {
  id: string;
  resourceId: string;
  eventId: string; // Link to an event from data/events.ts
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
}

export const allResources: Resource[] = [
  { id: 'res1', name: 'Main Auditorium', type: 'Venue', capacity: 500 },
  { id: 'res2', name: 'Seminar Hall A', type: 'Venue', capacity: 100 },
  { id: 'res3', name: 'CS Department Lab 1', type: 'Venue', capacity: 60 },
  { id: 'res4', name: 'Projector A', type: 'Equipment' },
  { id: 'res5', name: 'Sound System', type: 'Equipment' },
  { id: 'res6', name: 'Conference Mics (Set of 4)', type: 'Equipment' },
];

export const initialBookings: Booking[] = [
  {
    id: 'book1',
    resourceId: 'res1', // Main Auditorium
    eventId: 'evt1', // Annual Tech Fest 2024
    date: '2024-10-25',
    startTime: '09:00',
    endTime: '17:00',
  },
  {
    id: 'book2',
    resourceId: 'res4', // Projector A
    eventId: 'evt1',
    date: '2024-10-25',
    startTime: '09:00',
    endTime: '17:00',
  },
  {
    id: 'book3',
    resourceId: 'res3', // CS Department Lab 1
    eventId: 'evt2', // Web Development Workshop
    date: '2024-09-10',
    startTime: '10:00',
    endTime: '16:00',
  },
  {
    id: 'book4',
    resourceId: 'res2', // Seminar Hall A
    eventId: 'evt4', // Guest Lecture on AI (completed)
    date: '2024-07-20',
    startTime: '11:00',
    endTime: '13:00',
  }
];

// Helper to get event title from eventId
export const getEventTitleById = (eventId: string): string => {
    const event = eventsData.find(e => e.id === eventId);
    return event ? event.title : 'Unknown Event';
};