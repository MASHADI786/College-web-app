import React, { useState } from 'react';
import { CalendarIcon } from '../../components/icons/CalendarIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { LocationMarkerIcon } from '../../components/icons/LocationMarkerIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { ViewColumnsIcon } from '../../components/icons/ViewColumnsIcon';
import { Squares2X2Icon } from '../../components/icons/Squares2X2Icon';

// --- Type Definitions ---
interface Event {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  location: string;
  role: 'Attendee' | 'Host';
}

// --- Initial Data ---
const initialAttendingEvents: Event[] = [
  { id: 'att1', title: 'Advanced Tailwind CSS Workshop', date: '2024-09-22', location: 'Virtual', role: 'Attendee' },
  { id: 'att2', title: 'React Ecosystem Conference 2024', date: '2024-09-15', location: 'Online', role: 'Attendee' },
];

const initialHostedEvents: Event[] = [
  { id: 'host1', title: 'Local React Developers Meetup', date: '2024-10-12', location: 'Community Hall, Koramangala', role: 'Host' },
  { id: 'host2', title: 'Introduction to GraphQL Webinar', date: '2024-11-05', location: 'Online', role: 'Host' },
];

const MyEventsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'attending' | 'hosted'>('attending');
    const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
    
    const [attendingEvents, setAttendingEvents] = useState<Event[]>(initialAttendingEvents);
    const [hostedEvents, setHostedEvents] = useState<Event[]>(initialHostedEvents);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', location: '' });

    const handleCancelRsvp = (id: string) => {
        if (window.confirm("Are you sure you want to cancel your RSVP for this event?")) {
            setAttendingEvents(attendingEvents.filter(e => e.id !== id));
        }
    };
    
    const handleDeleteHostedEvent = (id: string) => {
        if (window.confirm("Are you sure you want to delete your event? This action cannot be undone.")) {
            setHostedEvents(hostedEvents.filter(e => e.id !== id));
        }
    };
    
    const handleCreateEvent = (e: React.FormEvent) => {
        e.preventDefault();
        const newEventEntry: Event = {
            id: `host${Date.now()}`,
            ...newEvent,
            role: 'Host',
        };
        setHostedEvents([newEventEntry, ...hostedEvents]);
        setIsModalOpen(false);
    };

    const allEvents = [...attendingEvents, ...hostedEvents];

    const CalendarView = () => {
        const today = new Date();
        const [currentMonth, setCurrentMonth] = useState(today.getMonth());
        const [currentYear, setCurrentYear] = useState(today.getFullYear());

        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
        const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });

        const eventsByDate: { [key: string]: Event[] } = {};
        allEvents.forEach(event => {
            const eventDate = new Date(event.date + 'T00:00:00'); // To handle timezone issues
            if (eventDate.getFullYear() === currentYear && eventDate.getMonth() === currentMonth) {
                const day = eventDate.getDate();
                if (!eventsByDate[day]) eventsByDate[day] = [];
                eventsByDate[day].push(event);
            }
        });

        const changeMonth = (delta: number) => {
            let newMonth = currentMonth + delta;
            let newYear = currentYear;
            if (newMonth > 11) { newMonth = 0; newYear++; } 
            else if (newMonth < 0) { newMonth = 11; newYear--; }
            setCurrentMonth(newMonth);
            setCurrentYear(newYear);
        };
        
        return (
            <div className="bg-white p-6 rounded-lg border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-100">&lt;</button>
                    <h3 className="text-xl font-semibold">{monthName} {currentYear}</h3>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-100">&gt;</button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="py-2">{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} className="border border-slate-100 min-h-[100px]"></div>)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                        return (
                            <div key={day} className={`border border-slate-100 min-h-[100px] p-1 text-left ${isToday ? 'bg-blue-50' : ''}`}>
                                <span className={`text-sm font-semibold ${isToday ? 'text-blue-600' : 'text-slate-700'}`}>{day}</span>
                                <div className="mt-1 space-y-1 overflow-y-auto max-h-20">
                                {eventsByDate[day]?.map(event => (
                                    <div key={event.id} title={event.title} className={`text-xs p-1 rounded truncate ${event.role === 'Host' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>
                                        {event.title}
                                    </div>
                                ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        );
    };

    const ListView = () => {
        const eventsToList = activeTab === 'attending' ? attendingEvents : hostedEvents;
        return (
             <div className="bg-white rounded-lg border border-slate-200">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                            <tr>
                                <th className="px-6 py-3">Event Title</th>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Location</th>
                                <th className="px-6 py-3">Role</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                           {eventsToList.map(event => (
                            <tr key={event.id} className="bg-white border-b hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{event.title}</td>
                                <td className="px-6 py-4">{event.date}</td>
                                <td className="px-6 py-4">{event.location}</td>
                                <td className="px-6 py-4"><span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${event.role === 'Host' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'}`}>{event.role}</span></td>
                                <td className="px-6 py-4 text-right">
                                    {event.role === 'Attendee' ? (
                                        <button onClick={() => handleCancelRsvp(event.id)} className="font-semibold text-red-600 hover:underline text-xs">Cancel RSVP</button>
                                    ) : (
                                        <div className="flex items-center justify-end space-x-2">
                                            <button className="p-2 text-slate-500 rounded-md hover:bg-slate-200 hover:text-slate-800"><PencilIcon className="w-4 h-4" /></button>
                                            <button onClick={() => handleDeleteHostedEvent(event.id)} className="p-2 text-slate-500 rounded-md hover:bg-red-100 hover:text-red-600"><TrashIcon className="w-4 h-4" /></button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                           ))}
                        </tbody>
                    </table>
                 </div>
             </div>
        )
    }

    return (
        <>
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div className="flex items-center space-x-4">
                    <CalendarIcon className="w-10 h-10 text-slate-500" />
                    <div>
                    <h1 className="text-3xl font-bold text-slate-800">My Events</h1>
                    <p className="text-slate-700 mt-1">Keep track of the events you are hosting or attending.</p>
                    </div>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Create New Event
                </button>
            </div>

            <div className="flex justify-between items-center">
                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6">
                    <button onClick={() => setActiveTab('attending')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${ activeTab === 'attending' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700' }`}>Attending</button>
                    <button onClick={() => setActiveTab('hosted')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${ activeTab === 'hosted' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700' }`}>Hosted by Me</button>
                    </nav>
                </div>
                <div className="flex items-center space-x-1 bg-slate-200 p-1 rounded-md">
                    <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : 'text-slate-500 hover:bg-slate-100'}`}><ViewColumnsIcon className="w-5 h-5"/></button>
                    <button onClick={() => setViewMode('calendar')} className={`p-2 rounded ${viewMode === 'calendar' ? 'bg-white shadow' : 'text-slate-500 hover:bg-slate-100'}`}><Squares2X2Icon className="w-5 h-5"/></button>
                </div>
            </div>

            {viewMode === 'list' ? <ListView /> : <CalendarView />}

        </div>

         {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <form onSubmit={handleCreateEvent} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                    <div className="p-6 border-b"><h2 className="text-xl font-semibold">Create New Event</h2></div>
                    <div className="p-6 space-y-4">
                        <div><label className="block text-sm font-medium mb-1">Event Title</label><input type="text" value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full p-2 border rounded" required /></div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-sm font-medium mb-1">Date</label><input type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} className="w-full p-2 border rounded" required /></div>
                            <div><label className="block text-sm font-medium mb-1">Location</label><input type="text" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full p-2 border rounded" placeholder="e.g., Online" required /></div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={() => setIsModalOpen(false)} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button>
                        <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Create Event</button>
                    </div>
                </form>
            </div>
        )}
        </>
    );
};

export default MyEventsPage;