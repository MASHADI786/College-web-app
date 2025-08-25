
import { Availability } from './talent';

export interface SavedSearch {
  id: string;
  name: string;
  filters: {
    search: string;
    skills: string[];
    availability: 'All' | Availability;
    minRating: number;
    minExperience: number;
  };
}

export let savedSearchesData: SavedSearch[] = [
  {
    id: 'search1',
    name: 'Senior React Developers',
    filters: {
      search: 'React',
      skills: ['React', 'TypeScript'],
      availability: 'Available',
      minRating: 4,
      minExperience: 3,
    },
  },
  {
    id: 'search2',
    name: 'Available UI/UX Designers',
    filters: {
      search: 'Designer',
      skills: ['Figma', 'UI/UX Design'],
      availability: 'Available',
      minRating: 0,
      minExperience: 0,
    },
  },
];
