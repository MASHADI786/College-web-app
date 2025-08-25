import React, { useState, useMemo } from 'react';
import { UserGroupIcon } from '../../components/icons/UserGroupIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { SearchIcon } from '../../components/icons/SearchIcon';

// --- Type Definitions ---
interface StudyGroup {
  id: string;
  subject: 'Development' | 'Design' | 'Business' | 'Marketing';
  title: string;
  description: string;
  members: number;
  maxMembers: number;
  isMember: boolean;
}

// --- Initial Data ---
const initialGroups: StudyGroup[] = [
  { id: 'sg1', subject: 'Development', title: 'React Hooks Mastery', description: 'A group for deep-diving into advanced React Hooks patterns and performance.', members: 8, maxMembers: 15, isMember: true },
  { id: 'sg2', subject: 'Design', title: 'Figma Prototyping Club', description: 'Collaborate on weekly design challenges and share Figma tips.', members: 12, maxMembers: 20, isMember: false },
  { id: 'sg3', subject: 'Development', title: 'Node.js & Express APIs', description: 'Focus on building robust and scalable RESTful APIs with Node.js.', members: 5, maxMembers: 10, isMember: false },
  { id: 'sg4', subject: 'Business', title: 'Freelancer Growth Pod', description: 'Share strategies for client acquisition, pricing, and scaling a freelance business.', members: 18, maxMembers: 25, isMember: true },
  { id: 'sg5', subject: 'Marketing', title: 'Digital Marketing Trends 2024', description: 'Discuss the latest trends in SEO, content marketing, and social media advertising.', members: 22, maxMembers: 30, isMember: false },
];

const StudyGroupsPage: React.FC = () => {
  const [groups, setGroups] = useState<StudyGroup[]>(initialGroups);
  const [activeTab, setActiveTab] = useState<'find' | 'my-groups'>('find');
  const [filters, setFilters] = useState({ search: '', category: 'All' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGroupData, setNewGroupData] = useState({ title: '', subject: 'Development' as StudyGroup['subject'], description: '' });

  const myGroups = useMemo(() => groups.filter(g => g.isMember), [groups]);

  const filteredGroups = useMemo(() => {
    return groups.filter(group => {
      const searchMatch = group.title.toLowerCase().includes(filters.search.toLowerCase()) || group.description.toLowerCase().includes(filters.search.toLowerCase());
      const categoryMatch = filters.category === 'All' || group.subject === filters.category;
      return searchMatch && categoryMatch;
    });
  }, [groups, filters]);

  const handleJoinLeave = (id: string, shouldJoin: boolean) => {
    setGroups(prevGroups =>
      prevGroups.map(group =>
        group.id === id ? { ...group, isMember: shouldJoin, members: group.members + (shouldJoin ? 1 : -1) } : group
      )
    );
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupData.title || !newGroupData.description) return;

    const newGroup: StudyGroup = {
      id: `sg${Date.now()}`,
      ...newGroupData,
      members: 1,
      maxMembers: 15, // default
      isMember: true,
    };

    setGroups([newGroup, ...groups]);
    setIsModalOpen(false);
  };

  const handleOpenModal = () => {
    setNewGroupData({ title: '', subject: 'Development', description: '' });
    setIsModalOpen(true);
  };

  const GroupCard: React.FC<{ group: StudyGroup }> = ({ group }) => (
    <div className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-slate-800 text-lg">{group.title}</h3>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 self-start">{group.subject}</span>
      </div>
      <p className="text-sm text-slate-600 mt-2 flex-grow">{group.description}</p>
      <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
        <div className="flex items-center text-sm text-slate-600">
          <UserGroupIcon className="w-4 h-4 mr-2" />
          <span>{group.members} / {group.maxMembers} members</span>
        </div>
        {group.isMember ? (
          <button onClick={() => handleJoinLeave(group.id, false)} className="bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-md hover:bg-red-200 text-sm">Leave Group</button>
        ) : (
          <button onClick={() => handleJoinLeave(group.id, true)} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 text-sm">Join Group</button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-4">
            <UserGroupIcon className="w-10 h-10 text-slate-500" />
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Study Groups</h1>
              <p className="text-slate-700 mt-1">Find or create study groups to collaborate with other learners.</p>
            </div>
          </div>
          <button onClick={handleOpenModal} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
            <PlusIcon className="w-5 h-5 mr-2" />
            Create a Study Group
          </button>
        </div>
        
        {/* Tabs */}
        <div className="border-b border-slate-200">
          <nav className="-mb-px flex space-x-6">
            <button onClick={() => setActiveTab('find')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'find' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>Find Study Groups</button>
            <button onClick={() => setActiveTab('my-groups')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'my-groups' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>My Study Groups ({myGroups.length})</button>
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'find' && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={filters.search} onChange={e => setFilters({...filters, search: e.target.value})} placeholder="Search by title or description..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm" />
              </div>
              <select value={filters.category} onChange={e => setFilters({...filters, category: e.target.value})} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                <option>All</option>
                <option>Development</option>
                <option>Design</option>
                <option>Business</option>
                <option>Marketing</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGroups.map(group => <GroupCard key={group.id} group={group} />)}
               {filteredGroups.length === 0 && (
                 <div className="col-span-full text-center py-16 bg-white rounded-lg border">
                    <h3 className="text-lg font-semibold">No Groups Found</h3>
                    <p className="text-sm text-slate-700">Try adjusting your search or filters.</p>
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'my-groups' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myGroups.length > 0 ? (
              myGroups.map(group => <GroupCard key={group.id} group={group} />)
            ) : (
              <div className="col-span-full text-center py-16 bg-white rounded-lg border">
                <h3 className="text-lg font-semibold">You haven't joined any groups yet.</h3>
                <p className="text-sm text-slate-700">Find a group to join and start collaborating!</p>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Create Group Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleCreateGroup} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">Create a Study Group</h2></div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Group Title</label>
                <input type="text" value={newGroupData.title} onChange={e => setNewGroupData({...newGroupData, title: e.target.value})} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject / Category</label>
                <select value={newGroupData.subject} onChange={e => setNewGroupData({...newGroupData, subject: e.target.value as any})} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                  <option>Development</option><option>Design</option><option>Business</option><option>Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea value={newGroupData.description} onChange={e => setNewGroupData({...newGroupData, description: e.target.value})} rows={4} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
              </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3">
              <button type="button" onClick={() => setIsModalOpen(false)} className="bg-white font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
              <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Create Group</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default StudyGroupsPage;