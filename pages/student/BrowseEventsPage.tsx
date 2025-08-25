import React, { useState, useMemo } from 'react';
import { TicketIcon } from '../../components/icons/TicketIcon';
import { SearchIcon } from '../../components/icons/SearchIcon';
import { LocationMarkerIcon } from '../../components/icons/LocationMarkerIcon';
import { CalendarIcon } from '../../components/icons/CalendarIcon';
import { UsersIcon } from '../../components/icons/UsersIcon';

// --- Type Definitions ---
interface Speaker {
  name: string;
  title: string;
}

interface AgendaItem {
  time: string;
  topic: string;
}

interface Event {
  id: string;
  title: string;
  category: 'Webinar' | 'Workshop' | 'Conference' | 'Meetup';
  date: string; // YYYY-MM-DD
  location: string;
  attendees: number;
  image: string;
  isRegistered: boolean;
  description: string;
  speakers: Speaker[];
  agenda: AgendaItem[];
}

// --- Initial Data ---
const initialEvents: Event[] = [
  {
    id: 'evt1', title: 'React Ecosystem Conference 2024', category: 'Conference', date: '2024-09-15', location: 'Online', attendees: 1250,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500', isRegistered: false,
    description: 'A three-day online conference covering the latest trends in the React ecosystem, from state management to server components.',
    speakers: [{ name: 'Jane Doe', title: 'React Core Team' }, { name: 'John Smith', title: 'Lead Engineer, Vercel' }],
    agenda: [{ time: '10:00 AM', topic: 'Keynote: The Future of React' }, { time: '11:00 AM', topic: 'State of State Management' }]
  },
  {
    id: 'evt2', title: 'Advanced Tailwind CSS Workshop', category: 'Workshop', date: '2024-09-22', location: 'Virtual', attendees: 85,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500', isRegistered: true,
    description: 'A hands-on workshop focused on advanced Tailwind CSS techniques, including plugin development and performance optimization.',
    speakers: [{ name: 'Adam Wathan', title: 'Creator of Tailwind CSS' }],
    agenda: [{ time: '01:00 PM', topic: 'Introduction & Setup' }, { time: '02:00 PM', topic: 'Building Custom Plugins' }]
  },
  {
    id: 'evt3', title: 'Figma for Developers Meetup', category: 'Meetup', date: '2024-10-05', location: 'Bangalore, IN', attendees: 212,
    image: 'https://images.unsplash.com/photo-1611162617213-6d22e701c1d5?w=500', isRegistered: false,
    description: 'A local meetup for developers to learn how to better collaborate with designers using Figma.',
    speakers: [{ name: 'Priya Sharma', title: 'Design Advocate, Figma' }],
    agenda: [{ time: '06:00 PM', topic: 'Networking' }, { time: '07:00 PM', topic: 'Talk: From Design to Code' }]
  },
];

const BrowseEventsPage: React.FC = () => {
    const [events, setEvents] = useState<Event[]>(initialEvents);
    const [filters, setFilters] = useState({ search: '', category: 'All', date: '' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            const searchMatch = event.title.toLowerCase().includes(filters.search.toLowerCase());
            const categoryMatch = filters.category === 'All' || event.category === filters.category;
            const dateMatch = !filters.date || event.date === filters.date;
            return searchMatch && categoryMatch && dateMatch;
        });
    }, [events, filters]);
    
    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleRsvp = (eventId: string) => {
        setEvents(events.map(event => {
            if (event.id === eventId && !event.isRegistered) {
                return { ...event, isRegistered: true, attendees: event.attendees + 1 };
            }
            return event;
        }));
    };

    const handleViewDetails = (event: Event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <TicketIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Browse Events</h1>
            <p className="text-slate-700 mt-1">Discover and RSVP to community events, webinars, and workshops.</p>
          </div>
        </div>
        
        {/* Filters */}
        <div className="bg-white p-4 rounded-lg border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                    <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="text" name="search" value={filters.search} onChange={handleFilterChange} placeholder="Search events..." className="w-full p-2 pl-10 border rounded-md" />
                </div>
                <select name="category" value={filters.category} onChange={handleFilterChange} className="w-full p-2 border rounded-md bg-white">
                    <option>All</option>
                    <option>Webinar</option>
                    <option>Workshop</option>
                    <option>Conference</option>
                    <option>Meetup</option>
                </select>
                <div className="relative">
                    <CalendarIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="date" name="date" value={filters.date} onChange={handleFilterChange} className="w-full p-2 pl-10 border rounded-md" />
                </div>
            </div>
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
                <div key={event.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col">
                    <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                    <div className="p-4 flex flex-col flex-grow">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start ${ {Webinar: 'bg-blue-100 text-blue-800', Workshop: 'bg-purple-100 text-purple-800', Conference: 'bg-green-100 text-green-800', Meetup: 'bg-yellow-100 text-yellow-800'}[event.category]}`}>{event.category}</span>
                        <h3 className="font-bold text-slate-800 text-lg mt-2">{event.title}</h3>
                        <div className="mt-2 space-y-1 text-sm text-slate-600 flex-grow">
                            <p className="flex items-center"><CalendarIcon className="w-4 h-4 mr-2" />{new Date(event.date).toDateString()}</p>
                            <p className="flex items-center"><LocationMarkerIcon className="w-4 h-4 mr-2" />{event.location}</p>
                            <p className="flex items-center"><UsersIcon className="w-4 h-4 mr-2" />{event.attendees.toLocaleString()} attending</p>
                        </div>
                        <div className="mt-4 flex items-center space-x-2">
                            <button onClick={() => handleViewDetails(event)} className="flex-1 bg-white text-slate-700 font-semibold py-2 rounded-md border border-slate-300 hover:bg-slate-100 transition-colors text-sm">View Details</button>
                            <button onClick={() => handleRsvp(event.id)} disabled={event.isRegistered} className={`flex-1 font-semibold py-2 rounded-md transition-colors text-sm ${event.isRegistered ? 'bg-green-200 text-green-800 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                                {event.isRegistered ? 'Registered' : 'RSVP Now'}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        {filteredEvents.length === 0 && (
            <div className="text-center py-16 bg-white rounded-lg border border-slate-200">
                <TicketIcon className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="mt-2 text-lg font-semibold text-slate-800">No Events Found</h3>
                <p className="mt-1 text-sm text-slate-700">Try adjusting your filters to find more events.</p>
            </div>
        )}
      </div>

      {isModalOpen && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
                <div className="p-6 border-b border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800">{selectedEvent.title}</h2>
                </div>
                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                    <p className="text-sm text-slate-600">{selectedEvent.description}</p>
                    <div>
                        <h3 className="font-semibold text-slate-700 mb-2">Speakers</h3>
                        {selectedEvent.speakers.map(s => <p key={s.name} className="text-sm">{s.name} - <span className="text-slate-600">{s.title}</span></p>)}
                    </div>
                     <div>
                        <h3 className="font-semibold text-slate-700 mb-2">Agenda</h3>
                        {selectedEvent.agenda.map(a => <p key={a.time} className="text-sm"><span className="font-medium w-20 inline-block">{a.time}</span>{a.topic}</p>)}
                    </div>
                </div>
                <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                    <button onClick={closeModal} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Close</button>
                     <button onClick={() => handleRsvp(selectedEvent.id)} disabled={selectedEvent.isRegistered} className={`font-semibold py-2 px-4 rounded-md transition-colors text-sm ${selectedEvent.isRegistered ? 'bg-green-200 text-green-800 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                        {selectedEvent.isRegistered ? 'Registered' : 'RSVP Now'}
                    </button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default BrowseEventsPage;