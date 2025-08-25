import React, { useState, useMemo } from 'react';
import { UserPlusIcon } from '../../components/icons/UserPlusIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { SearchIcon } from '../../components/icons/SearchIcon';
import { ChatBubbleLeftRightIcon } from '../../components/icons/ChatBubbleLeftRightIcon';
import { CalendarIcon } from '../../components/icons/CalendarIcon';

// --- Type Definitions ---
type MentorshipStatus = 'Pending' | 'Active' | 'Declined' | 'Requested';
type ExpertiseArea = 'Web Development' | 'UI/UX Design' | 'Product Management' | 'Marketing' | 'Career Growth' | 'Business';

interface Mentor {
  id: string;
  name: string;
  title: string;
  expertise: ExpertiseArea[];
  bio: string;
  isMentor: boolean;
}

interface MentorshipConnection {
  id: string;
  personId: string;
  personName: string;
  personTitle: string;
  role: 'Mentor' | 'Mentee';
  status: MentorshipStatus;
}

// --- Initial Data ---
const initialMentors: Mentor[] = [
  { id: 'mentor1', name: 'Jane Doe', title: 'Senior Engineer at Google', expertise: ['Web Development', 'Career Growth'], bio: '10+ years in software engineering, specializing in React and system design. Passionate about helping new developers navigate their careers.', isMentor: true },
  { id: 'mentor2', name: 'John Smith', title: 'Lead Product Designer at Figma', expertise: ['UI/UX Design'], bio: 'I lead a team of designers creating intuitive user experiences. Happy to help with portfolio reviews and design thinking.', isMentor: true },
  { id: 'mentor3', name: 'Sarah Adams', title: 'Product Manager at Shopify', expertise: ['Product Management', 'Business'], bio: 'I can help you with product roadmapping, user stories, and breaking into the PM field.', isMentor: true },
];

const initialConnections: MentorshipConnection[] = [
    { id: 'conn1', personId: 'mentor1', personName: 'Jane Doe', personTitle: 'Senior Engineer at Google', role: 'Mentor', status: 'Active' },
    { id: 'conn2', personId: 'mentee1', personName: 'Mike P.', personTitle: 'Aspiring Frontend Developer', role: 'Mentee', status: 'Pending' },
];


const MentorshipPage: React.FC = () => {
    const [mentors, setMentors] = useState<Mentor[]>(initialMentors);
    const [connections, setConnections] = useState<MentorshipConnection[]>(initialConnections);
    const [isCurrentUserMentor, setIsCurrentUserMentor] = useState(false);
    const [activeTab, setActiveTab] = useState<'find' | 'my-mentorships'>('find');
    const [filters, setFilters] = useState({ search: '', expertise: 'All' });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mentorProfile, setMentorProfile] = useState({ expertise: [] as ExpertiseArea[], bio: '' });

    const filteredMentors = useMemo(() => {
        return mentors.filter(mentor => {
            const searchMatch = mentor.name.toLowerCase().includes(filters.search.toLowerCase()) || mentor.bio.toLowerCase().includes(filters.search.toLowerCase());
            const expertiseMatch = filters.expertise === 'All' || mentor.expertise.includes(filters.expertise as ExpertiseArea);
            return searchMatch && expertiseMatch;
        });
    }, [mentors, filters]);

    const handleBecomeMentor = (e: React.FormEvent) => {
        e.preventDefault();
        setIsCurrentUserMentor(true);
        // In a real app, you'd add the current user to the mentors list
        alert('You are now listed as a mentor!');
        setIsModalOpen(false);
    }

    const handleRequestMentorship = (mentorId: string) => {
        const mentor = mentors.find(m => m.id === mentorId);
        if (!mentor) return;
        
        const newConnection: MentorshipConnection = {
            id: `conn${Date.now()}`,
            personId: mentor.id,
            personName: mentor.name,
            personTitle: mentor.title,
            role: 'Mentor',
            status: 'Requested',
        };
        setConnections([...connections, newConnection]);
    }

    const handleAcceptRequest = (connectionId: string) => {
        setConnections(connections.map(c => c.id === connectionId ? { ...c, status: 'Active' } : c));
    };

    const isRequested = (mentorId: string) => !!connections.find(c => c.personId === mentorId && (c.status === 'Requested' || c.status === 'Active'));

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
                <UserPlusIcon className="w-10 h-10 text-slate-500" />
                <div>
                <h1 className="text-3xl font-bold text-slate-800">Mentorship</h1>
                <p className="text-slate-700 mt-1">Connect with experienced mentors or offer your guidance to others.</p>
                </div>
            </div>
             {!isCurrentUserMentor && (
                <button onClick={() => setIsModalOpen(true)} className="flex items-center bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                    Become a Mentor
                </button>
             )}
        </div>
        
        {/* Tabs */}
        <div className="border-b border-slate-200">
            <nav className="-mb-px flex space-x-6">
                <button onClick={() => setActiveTab('find')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'find' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500'}`}>Find a Mentor</button>
                <button onClick={() => setActiveTab('my-mentorships')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'my-mentorships' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500'}`}>My Mentorships</button>
            </nav>
        </div>

        {/* Content */}
        {activeTab === 'find' && (
            <div className="space-y-6">
                {/* Filters */}
                <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 relative">
                        <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input type="text" value={filters.search} onChange={e => setFilters({...filters, search: e.target.value})} placeholder="Search by name or keyword..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm" />
                    </div>
                    <select value={filters.expertise} onChange={e => setFilters({...filters, expertise: e.target.value})} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                        <option>All</option>
                        <option>Web Development</option>
                        <option>UI/UX Design</option>
                        <option>Product Management</option>
                        <option>Business</option>
                        <option>Marketing</option>
                        <option>Career Growth</option>
                    </select>
                </div>
                {/* Mentor List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredMentors.map(mentor => (
                        <div key={mentor.id} className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col">
                            <h3 className="font-bold text-slate-800 text-lg">{mentor.name}</h3>
                            <p className="text-sm text-blue-600 font-medium">{mentor.title}</p>
                            <div className="my-2 flex flex-wrap gap-1">
                                {mentor.expertise.map(exp => <span key={exp} className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{exp}</span>)}
                            </div>
                            <p className="text-sm text-slate-600 mt-2 flex-grow">{mentor.bio}</p>
                            <div className="mt-4 pt-4 border-t border-slate-200">
                                <button onClick={() => handleRequestMentorship(mentor.id)} disabled={isRequested(mentor.id)} className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 text-sm disabled:bg-slate-400 disabled:cursor-not-allowed">
                                    {isRequested(mentor.id) ? 'Request Sent' : 'Request Mentorship'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}
        
        {activeTab === 'my-mentorships' && (
            <div className="space-y-6">
                {/* My Mentors */}
                <div className="bg-white p-6 rounded-lg border border-slate-200">
                    <h3 className="font-semibold text-lg mb-4">My Mentors ({connections.filter(c => c.role === 'Mentor').length})</h3>
                     <ul className="divide-y divide-slate-200">
                        {connections.filter(c => c.role === 'Mentor').map(conn => (
                           <li key={conn.id} className="py-3 flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-slate-800">{conn.personName}</p>
                                    <p className="text-sm text-slate-600">{conn.personTitle}</p>
                                </div>
                                {conn.status === 'Active' && <div className="flex items-center space-x-2"><button className="flex items-center text-xs font-semibold text-blue-600 hover:underline"><CalendarIcon className="w-4 h-4 mr-1"/>Schedule a Session</button><button className="flex items-center text-xs font-semibold text-blue-600 hover:underline"><ChatBubbleLeftRightIcon className="w-4 h-4 mr-1"/>Message</button></div>}
                                {conn.status === 'Requested' && <span className="text-sm font-medium text-yellow-600">Request Sent</span>}
                           </li> 
                        ))}
                    </ul>
                </div>
                 {/* My Mentees */}
                <div className="bg-white p-6 rounded-lg border border-slate-200">
                    <h3 className="font-semibold text-lg mb-4">My Mentees ({connections.filter(c => c.role === 'Mentee').length})</h3>
                     <ul className="divide-y divide-slate-200">
                        {connections.filter(c => c.role === 'Mentee').map(conn => (
                           <li key={conn.id} className="py-3 flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-slate-800">{conn.personName}</p>
                                    <p className="text-sm text-slate-600">{conn.personTitle}</p>
                                </div>
                                {conn.status === 'Pending' && <div className="flex items-center space-x-2"><button onClick={() => handleAcceptRequest(conn.id)} className="text-sm font-semibold text-green-600 hover:underline">Accept</button><button className="text-sm font-semibold text-red-600 hover:underline">Decline</button></div>}
                                {conn.status === 'Active' && <div className="flex items-center space-x-2"><button className="flex items-center text-xs font-semibold text-blue-600 hover:underline"><CalendarIcon className="w-4 h-4 mr-1"/>Schedule a Session</button><button className="flex items-center text-xs font-semibold text-blue-600 hover:underline"><ChatBubbleLeftRightIcon className="w-4 h-4 mr-1"/>Message</button></div>}
                           </li> 
                        ))}
                    </ul>
                </div>
            </div>
        )}

      </div>
       {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleBecomeMentor} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">Become a Mentor</h2></div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Area of Expertise</label>
                <select multiple className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white h-32">
                  <option>Web Development</option><option>UI/UX Design</option><option>Product Management</option><option>Business</option><option>Marketing</option><option>Career Growth</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Short Bio</label>
                <textarea rows={4} className="w-full p-2 border border-slate-300 rounded-md text-sm" placeholder="Tell us about your experience and how you can help." required />
              </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3">
              <button type="button" onClick={() => setIsModalOpen(false)} className="bg-white font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
              <button type="submit" className="bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700">Submit Application</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default MentorshipPage;