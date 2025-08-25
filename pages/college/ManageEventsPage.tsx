import React, { useState, useMemo } from 'react';
import { WrenchScrewdriverIcon } from '../../components/icons/WrenchScrewdriverIcon';
import { eventsData, Event, EventStatus } from '../../data/events';
import { SearchIcon } from '../../components/icons/SearchIcon';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { UsersIcon } from '../../components/icons/UsersIcon';

// Helper component for status badges
const StatusBadge: React.FC<{ status: EventStatus }> = ({ status }) => {
  const statusClasses: Record<EventStatus, string> = {
    Upcoming: 'bg-blue-100 text-blue-800',
    Ongoing: 'bg-yellow-100 text-yellow-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};

const ManageEventsPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>(eventsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EventStatus>('All');
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAttendeesModalOpen, setIsAttendeesModalOpen] = useState(false);
  
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [viewingEvent, setViewingEvent] = useState<Event | null>(null);

  const filteredEvents = useMemo(() => {
    return events
      .filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(event =>
        statusFilter === 'All' || event.status === statusFilter
      );
  }, [events, searchQuery, statusFilter]);
  
  const handleEditClick = (event: Event) => {
    setEditingEvent(event);
    setIsEditModalOpen(true);
  };
  
  const handleViewAttendeesClick = (event: Event) => {
    setViewingEvent(event);
    setIsAttendeesModalOpen(true);
  };

  const handleCancelEvent = (eventId: string) => {
    if (window.confirm('Are you sure you want to cancel this event? This action will change its status to "Cancelled".')) {
      setEvents(prev =>
        prev.map(event =>
          event.id === eventId ? { ...event, status: 'Cancelled' } : event
        )
      );
    }
  };
  
  const handleUpdateEvent = (updatedEvent: Event) => {
      setEvents(prev => prev.map(event => event.id === updatedEvent.id ? updatedEvent : event));
      setIsEditModalOpen(false);
  };
  
  const closeModal = () => {
      setIsEditModalOpen(false);
      setIsAttendeesModalOpen(false);
      setEditingEvent(null);
      setViewingEvent(null);
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <WrenchScrewdriverIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Manage Events</h1>
            <p className="text-slate-600 mt-1">Edit, update, and manage all ongoing and past college events.</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white p-4 rounded-lg border border-slate-200 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by event title..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm" />
            </div>
            <div className="flex items-center space-x-2">
                <label htmlFor="status-filter" className="text-sm font-medium text-slate-600">Status:</label>
                <select id="status-filter" value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)} className="p-2 border border-slate-300 rounded-md text-sm bg-white">
                    <option>All</option>
                    <option>Upcoming</option>
                    <option>Ongoing</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                </select>
            </div>
        </div>
        
        {/* Events Table */}
        <div className="bg-white rounded-lg border border-slate-200">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                        <tr>
                            <th className="px-6 py-3">Event Title</th>
                            <th className="px-6 py-3">Date & Time</th>
                            <th className="px-6 py-3">Attendees</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEvents.map(event => (
                            <tr key={event.id} className="bg-white border-b hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{event.title}</td>
                                <td className="px-6 py-4">{event.date} at {event.startTime}</td>
                                <td className="px-6 py-4">{event.attendees.length}</td>
                                <td className="px-6 py-4"><StatusBadge status={event.status} /></td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                        <button onClick={() => handleViewAttendeesClick(event)} title="View Attendees" className="p-2 text-slate-500 rounded-md hover:bg-blue-100 hover:text-blue-600"><UsersIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleEditClick(event)} title="Edit Event" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 hover:text-slate-800"><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleCancelEvent(event.id)} title="Cancel Event" className="p-2 text-slate-500 rounded-md hover:bg-red-100 hover:text-red-600"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredEvents.length === 0 && (
                    <div className="text-center p-16 text-slate-500">
                        <p>No events match your current filters.</p>
                    </div>
                 )}
            </div>
        </div>
      </div>
      
      {/* Edit Event Modal */}
      {isEditModalOpen && editingEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <EditEventForm event={editingEvent} onSave={handleUpdateEvent} onCancel={closeModal} />
        </div>
      )}
      
      {/* View Attendees Modal */}
      {isAttendeesModalOpen && viewingEvent && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
                <div className="p-6 border-b border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800">Attendees for {viewingEvent.title}</h2>
                    <p className="text-sm text-slate-600 mt-1">{viewingEvent.attendees.length} registered</p>
                </div>
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                     <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-600 uppercase bg-slate-50">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {viewingEvent.attendees.map(attendee => (
                                <tr key={attendee.id} className="border-b border-slate-100">
                                    <td className="p-3 font-medium">{attendee.name}</td>
                                    <td className="p-3 text-slate-600">{attendee.email}</td>
                                </tr>
                            ))}
                        </tbody>
                     </table>
                     {viewingEvent.attendees.length === 0 && <p className="text-center p-8 text-slate-500">No attendees have registered for this event yet.</p>}
                </div>
                <div className="p-4 bg-slate-50 flex justify-end rounded-b-lg">
                    <button onClick={closeModal} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Close</button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};


// Form component for editing an event - similar to CreateNewEventPage but simplified for a modal
const EditEventForm: React.FC<{ event: Event; onSave: (event: Event) => void; onCancel: () => void; }> = ({ event, onSave, onCancel }) => {
    const [formData, setFormData] = useState(event);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-800">Edit Event</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                 <div>
                    <label className="block text-sm font-medium mb-1">Event Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date</label>
                        <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Start Time</label>
                        <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md" required />
                    </div>
                </div>
                 <div>
                    <label className="block text-sm font-medium mb-1">Location / Venue</label>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md" required />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white">
                        <option>Upcoming</option>
                        <option>Ongoing</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                    </select>
                </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                <button type="button" onClick={onCancel} className="bg-white font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Save Changes</button>
            </div>
        </form>
    );
};


export default ManageEventsPage;