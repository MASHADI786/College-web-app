import React, { useState, useMemo } from 'react';
import { CalendarIcon } from '../../components/icons/CalendarIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { ChevronLeftIcon } from '../../components/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../../components/icons/ChevronRightIcon';
import { allResources, initialBookings, getEventTitleById, Resource, Booking, ResourceType } from '../../data/resources';
import { eventsData } from '../../data/events';

// --- Main Page Component ---
const ResourceBookingPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [bookings, setBookings] = useState<Booking[]>(initialBookings);
    const [selectedResources, setSelectedResources] = useState<string[]>(allResources.map(r => r.id));
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newBookingData, setNewBookingData] = useState({
        resourceId: '',
        eventId: '',
        date: new Date().toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '17:00',
    });

    const handleFilterChange = (resourceId: string) => {
        setSelectedResources(prev =>
            prev.includes(resourceId)
                ? prev.filter(id => id !== resourceId)
                : [...prev, resourceId]
        );
    };

    const handleMonthChange = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + offset);
            return newDate;
        });
    };
    
    const handleAddBooking = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newBookingData.resourceId || !newBookingData.eventId) {
            alert("Please select a resource and an event.");
            return;
        }
        
        const newBooking: Booking = {
            id: `book${Date.now()}`,
            ...newBookingData
        };
        setBookings(prev => [...prev, newBooking]);
        setIsModalOpen(false);
    };
    
    const handleNewBookingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewBookingData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <CalendarIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800">Resource Booking</h1>
                            <p className="text-slate-600 mt-1">Book venues, equipment, and other resources for your events.</p>
                        </div>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Book a Resource
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    {/* Filter Sidebar */}
                    <ResourceFilterSidebar
                        resources={allResources}
                        selected={selectedResources}
                        onChange={handleFilterChange}
                    />

                    {/* Calendar View */}
                    <div className="lg:col-span-3 bg-white p-6 rounded-lg border border-slate-200">
                        <CalendarHeader
                            currentDate={currentDate}
                            onMonthChange={handleMonthChange}
                        />
                        <CalendarGrid
                            currentDate={currentDate}
                            bookings={bookings}
                            selectedResourceIds={selectedResources}
                        />
                    </div>
                </div>
            </div>
            
            {/* Booking Modal */}
            {isModalOpen && (
                <BookingModal 
                    onClose={() => setIsModalOpen(false)} 
                    onSave={handleAddBooking}
                    data={newBookingData}
                    onChange={handleNewBookingChange}
                />
            )}
        </>
    );
};

// --- Child Components ---

const ResourceFilterSidebar: React.FC<{
    resources: Resource[];
    selected: string[];
    onChange: (id: string) => void;
}> = ({ resources, selected, onChange }) => {
    const groupedResources = resources.reduce((acc, resource) => {
        (acc[resource.type] = acc[resource.type] || []).push(resource);
        return acc;
    }, {} as Record<ResourceType, Resource[]>);

    return (
        <div className="lg:col-span-1 bg-white p-6 rounded-lg border border-slate-200 sticky top-8">
            <h3 className="font-semibold text-lg text-slate-800 mb-4">Filter Resources</h3>
            {Object.entries(groupedResources).map(([type, resList]) => (
                <div key={type} className="mb-4">
                    <h4 className="font-semibold text-sm text-slate-600 mb-2">{type}s</h4>
                    <div className="space-y-2">
                        {resList.map(resource => (
                            <label key={resource.id} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(resource.id)}
                                    onChange={() => onChange(resource.id)}
                                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-sm text-slate-700">{resource.name}</span>
                            </label>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const CalendarHeader: React.FC<{
    currentDate: Date;
    onMonthChange: (offset: number) => void;
}> = ({ currentDate, onMonthChange }) => {
    const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    return (
        <div className="flex justify-between items-center mb-4">
            <button onClick={() => onMonthChange(-1)} className="p-2 rounded-full hover:bg-slate-100">
                <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-semibold text-slate-800">{monthName}</h3>
            <button onClick={() => onMonthChange(1)} className="p-2 rounded-full hover:bg-slate-100">
                <ChevronRightIcon className="w-5 h-5" />
            </button>
        </div>
    );
};

const CalendarGrid: React.FC<{
    currentDate: Date;
    bookings: Booking[];
    selectedResourceIds: string[];
}> = ({ currentDate, bookings, selectedResourceIds }) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    const bookingsByDate = useMemo(() => {
        const map: { [key: number]: Booking[] } = {};
        bookings.forEach(booking => {
            const bookingDate = new Date(booking.date + 'T00:00:00');
            if (bookingDate.getFullYear() === year && bookingDate.getMonth() === month && selectedResourceIds.includes(booking.resourceId)) {
                const day = bookingDate.getDate();
                if (!map[day]) map[day] = [];
                map[day].push(booking);
            }
        });
        return map;
    }, [bookings, year, month, selectedResourceIds]);

    const resourceColors: { [key: string]: string } = {
        Venue: 'bg-blue-100 text-blue-800',
        Equipment: 'bg-green-100 text-green-800'
    };

    return (
        <>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day} className="py-2">{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} className="border border-slate-100 min-h-[110px]"></div>)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    return (
                        <div key={day} className="border border-slate-100 min-h-[110px] p-1.5 text-left">
                            <span className="text-sm font-semibold text-slate-700">{day}</span>
                            <div className="mt-1 space-y-1 overflow-y-auto max-h-20">
                                {bookingsByDate[day]?.map(booking => {
                                    const resource = allResources.find(r => r.id === booking.resourceId);
                                    return (
                                        <div key={booking.id} title={`${getEventTitleById(booking.eventId)} - ${resource?.name}`} className={`text-[10px] p-1 rounded truncate font-medium ${resource ? resourceColors[resource.type] : 'bg-slate-100'}`}>
                                            {booking.startTime} {resource?.name}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    );
};

const BookingModal: React.FC<{
    onClose: () => void;
    onSave: (e: React.FormEvent) => void;
    data: any;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}> = ({ onClose, onSave, data, onChange }) => {
    const upcomingEvents = eventsData.filter(e => e.status === 'Upcoming' || e.status === 'Ongoing');
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <form onSubmit={onSave} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b"><h2 className="text-xl font-semibold">Book a Resource</h2></div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Resource</label>
                        <select name="resourceId" value={data.resourceId} onChange={onChange} className="w-full p-2 border rounded bg-white" required>
                            <option value="" disabled>Select a resource</option>
                            {allResources.map(r => <option key={r.id} value={r.id}>{r.name} ({r.type})</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Link to Event</label>
                        <select name="eventId" value={data.eventId} onChange={onChange} className="w-full p-2 border rounded bg-white" required>
                             <option value="" disabled>Select an event</option>
                             {upcomingEvents.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div><label className="block text-sm font-medium mb-1">Date</label><input type="date" name="date" value={data.date} onChange={onChange} className="w-full p-2 border rounded" required /></div>
                        <div><label className="block text-sm font-medium mb-1">Start Time</label><input type="time" name="startTime" value={data.startTime} onChange={onChange} className="w-full p-2 border rounded" required /></div>
                        <div><label className="block text-sm font-medium mb-1">End Time</label><input type="time" name="endTime" value={data.endTime} onChange={onChange} className="w-full p-2 border rounded" required /></div>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                    <button type="button" onClick={onClose} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Confirm Booking</button>
                </div>
            </form>
        </div>
    );
};

export default ResourceBookingPage;