import React, { useState } from 'react';
import { PlusCircleIcon } from '../../components/icons/PlusCircleIcon';
import { CalendarDaysIcon } from '../../components/icons/CalendarDaysIcon';
import { ClockIcon } from '../../components/icons/ClockIcon';
import { GlobeAltIcon } from '../../components/icons/GlobeAltIcon';
import { BuildingOffice2Icon } from '../../components/icons/BuildingOffice2Icon';
import { UserIcon } from '../../components/icons/UserIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { DocumentArrowUpIcon } from '../../components/icons/DocumentArrowUpIcon';

interface Speaker {
  id: number;
  name: string;
  title: string;
}

const initialFormState = {
  title: '',
  category: 'Workshop',
  description: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  mode: 'In-Person',
  venue: '',
  speakers: [{ id: 1, name: '', title: '' }],
  registrationDeadline: '',
  targetAudience: '',
  contactEmail: '',
};

const CreateNewEventPage: React.FC = () => {
  const [formState, setFormState] = useState(initialFormState);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBannerPreview(URL.createObjectURL(file));
    }
  };

  const handleSpeakerChange = (id: number, field: 'name' | 'title', value: string) => {
    setFormState(prev => ({
      ...prev,
      speakers: prev.speakers.map(speaker =>
        speaker.id === id ? { ...speaker, [field]: value } : speaker
      )
    }));
  };

  const addSpeaker = () => {
    setFormState(prev => ({
      ...prev,
      speakers: [...prev.speakers, { id: Date.now(), name: '', title: '' }]
    }));
  };

  const removeSpeaker = (id: number) => {
    if (formState.speakers.length > 1) {
      setFormState(prev => ({
        ...prev,
        speakers: prev.speakers.filter(speaker => speaker.id !== id)
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event Data:', { ...formState, banner: bannerPreview });
    alert('Event created successfully!');
    setFormState(initialFormState);
    setBannerPreview(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <PlusCircleIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Create New Event</h1>
          <p className="text-slate-600 mt-1">Organize and set up new events, workshops, or seminars for your college.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-slate-200 space-y-8">
        {/* Event Details Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Event Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField name="title" label="Event Title" value={formState.title} onChange={handleChange} placeholder="e.g., Annual Tech Fest 2024" required />
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">Event Category</label>
              <select name="category" id="category" value={formState.category} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-md text-sm bg-white" required>
                <option>Workshop</option>
                <option>Seminar</option>
                <option>Conference</option>
                <option>Webinar</option>
                <option>Cultural Fest</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Event Description</label>
            <textarea name="description" id="description" value={formState.description} onChange={handleChange} rows={4} className="w-full p-3 border border-slate-300 rounded-md text-sm" placeholder="Provide a detailed description of the event..." required></textarea>
          </div>
           <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Event Banner Image</label>
            <div className="mt-2 flex items-center gap-x-3">
                {bannerPreview ? (
                    <img src={bannerPreview} alt="Banner preview" className="h-24 w-40 object-cover rounded-md" />
                ) : (
                    <div className="h-24 w-40 flex items-center justify-center rounded-md bg-slate-100 text-slate-400">
                        <DocumentArrowUpIcon className="w-8 h-8"/>
                    </div>
                )}
                <label htmlFor="file-upload" className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 cursor-pointer">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*"/>
                </label>
            </div>
           </div>
        </div>

        {/* Date & Time Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Date & Time</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <InputField icon={CalendarDaysIcon} name="startDate" label="Start Date" type="date" value={formState.startDate} onChange={handleChange} required />
            <InputField icon={CalendarDaysIcon} name="endDate" label="End Date" type="date" value={formState.endDate} onChange={handleChange} required />
            <InputField icon={ClockIcon} name="startTime" label="Start Time" type="time" value={formState.startTime} onChange={handleChange} required />
            <InputField icon={ClockIcon} name="endTime" label="End Time" type="time" value={formState.endTime} onChange={handleChange} required />
          </div>
        </div>
        
        {/* Venue & Mode Section */}
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Venue & Mode</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="mode" className="block text-sm font-medium text-slate-700 mb-1">Event Mode</label>
                    <select name="mode" id="mode" value={formState.mode} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-md text-sm bg-white" required>
                        <option>In-Person</option>
                        <option>Online</option>
                    </select>
                </div>
                <InputField 
                    icon={formState.mode === 'Online' ? GlobeAltIcon : BuildingOffice2Icon}
                    name="venue" 
                    label="Venue / Platform" 
                    value={formState.venue} 
                    onChange={handleChange} 
                    placeholder={formState.mode === 'Online' ? "e.g., Zoom, Google Meet" : "e.g., College Auditorium"}
                    required 
                />
            </div>
        </div>

        {/* Speakers Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Speakers / Guests</h2>
          <div className="space-y-4">
            {formState.speakers.map((speaker, index) => (
              <div key={speaker.id} className="grid grid-cols-1 md:grid-cols-10 gap-4 items-end">
                <div className="md:col-span-4">
                  <InputField icon={UserIcon} name={`speakerName-${index}`} label={index === 0 ? "Speaker Name" : ""} value={speaker.name} onChange={(e) => handleSpeakerChange(speaker.id, 'name', e.target.value)} placeholder="e.g., Dr. Jane Doe" />
                </div>
                <div className="md:col-span-5">
                  <InputField name={`speakerTitle-${index}`} label={index === 0 ? "Title / Affiliation" : ""} value={speaker.title} onChange={(e) => handleSpeakerChange(speaker.id, 'title', e.target.value)} placeholder="e.g., Principal Scientist, ISRO" />
                </div>
                <div className="md:col-span-1">
                   <button type="button" onClick={() => removeSpeaker(speaker.id)} disabled={formState.speakers.length <= 1} className="w-full flex items-center justify-center p-3 border border-slate-300 rounded-md text-slate-500 hover:bg-red-50 hover:border-red-300 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed">
                     <TrashIcon className="w-5 h-5"/>
                   </button>
                </div>
              </div>
            ))}
          </div>
          <button type="button" onClick={addSpeaker} className="text-sm font-semibold text-blue-600 hover:text-blue-800">+ Add another speaker</button>
        </div>

        {/* Additional Information Section */}
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-3">Additional Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InputField icon={CalendarDaysIcon} name="registrationDeadline" label="Registration Deadline" type="date" value={formState.registrationDeadline} onChange={handleChange} />
                <InputField name="targetAudience" label="Target Audience" value={formState.targetAudience} onChange={handleChange} placeholder="e.g., CS & IT Students" />
                <InputField name="contactEmail" label="Contact Person (Email)" type="email" value={formState.contactEmail} onChange={handleChange} placeholder="e.g., events@college.edu" />
            </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end items-center pt-6 border-t border-slate-200 space-x-4">
          <button type="button" onClick={() => { setFormState(initialFormState); setBannerPreview(null); }} className="bg-slate-100 text-slate-700 font-semibold py-2 px-6 rounded-md hover:bg-slate-200 transition-colors">
            Cancel
          </button>
          <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors">
            Create Event
          </button>
        </div>
      </form>
    </div>
  );
};

// Helper component for form inputs to reduce repetition
const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string; icon?: React.FC<any> }> = ({ label, icon: Icon, ...props }) => (
  <div>
    {label && <label htmlFor={props.name} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
    <div className="relative">
      {Icon && <Icon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />}
      <input
        id={props.name}
        {...props}
        className={`w-full p-3 ${Icon ? 'pl-10' : ''} border border-slate-300 rounded-md text-sm`}
      />
    </div>
  </div>
);

export default CreateNewEventPage;