export type AnnouncementStatus = 'Published' | 'Draft';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  audience: 'All' | 'Students' | 'Faculty';
  date: string; // YYYY-MM-DD
  status: AnnouncementStatus;
}

export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann1',
    title: 'Mid-term Examination Schedule',
    content: 'The schedule for the upcoming mid-term examinations has been released. Please check the notice board for details.',
    audience: 'Students',
    date: '2024-08-20',
    status: 'Published',
  },
  {
    id: 'ann2',
    title: 'Annual Sports Day Postponed',
    content: 'Due to inclement weather, the Annual Sports Day scheduled for this weekend has been postponed. A new date will be announced soon.',
    audience: 'All',
    date: '2024-08-18',
    status: 'Published',
  },
  {
    id: 'ann3',
    title: 'Faculty Meeting',
    content: 'A mandatory meeting for all faculty members will be held on Friday at 3:00 PM in the main conference hall to discuss the new curriculum.',
    audience: 'Faculty',
    date: '2024-08-22',
    status: 'Draft',
  },
];
