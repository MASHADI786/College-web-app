import React, { useState } from 'react';
import { GlobeAltIcon } from '../../components/icons/GlobeAltIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { PaperAirplaneIcon } from '../../components/icons/PaperAirplaneIcon';
import { initialInvitations, colleges, getCollegeNameById, getEventTitleById, Invitation, InviteStatus } from '../../data/invites';
import { eventsData } from '../../data/events';

// --- Helper Components ---
const StatusBadge: React.FC<{ status: InviteStatus }> = ({ status }) => {
  const statusClasses: Record<InviteStatus, string> = {
    Pending: 'bg-yellow-100 text-yellow-800',
    Accepted: 'bg-green-100 text-green-800',
    Declined: 'bg-red-100 text-red-800',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};

// --- Main Page Component ---
const InterCollegeInvitesPage: React.FC = () => {
    const [invitations, setInvitations] = useState<Invitation[]>(initialInvitations);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newInviteData, setNewInviteData] = useState({ eventId: '', collegeId: '', message: '' });

    const upcomingEvents = eventsData.filter(e => e.status === 'Upcoming' || e.status === 'Ongoing');

    const handleWithdraw = (id: string) => {
        if (window.confirm("Are you sure you want to withdraw this invitation? This action cannot be undone.")) {
            setInvitations(invitations.filter(inv => inv.id !== id));
        }
    };
    
    const handleSendInvite = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newInviteData.eventId || !newInviteData.collegeId) {
            alert("Please select an event and a college.");
            return;
        }

        const newInvite: Invitation = {
            id: `inv${Date.now()}`,
            eventId: newInviteData.eventId,
            collegeId: newInviteData.collegeId,
            sentDate: new Date().toISOString().split('T')[0],
            status: 'Pending',
            message: newInviteData.message,
        };

        setInvitations([newInvite, ...invitations]);
        setIsModalOpen(false);
    };

    const handleOpenModal = () => {
        setNewInviteData({ eventId: upcomingEvents[0]?.id || '', collegeId: colleges[0]?.id || '', message: '' });
        setIsModalOpen(true);
    };

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
                <GlobeAltIcon className="w-10 h-10 text-slate-500" />
                <div>
                <h1 className="text-3xl font-bold text-slate-800">Inter-College Invites</h1>
                <p className="text-slate-600 mt-1">Send and manage event invitations to other colleges.</p>
                </div>
            </div>
            <button onClick={handleOpenModal} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5 mr-2" />
                Send New Invite
            </button>
        </div>
        
        {/* Invites Table */}
        <div className="bg-white rounded-lg border border-slate-200">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                        <tr>
                            <th className="px-6 py-3">Invited College</th>
                            <th className="px-6 py-3">Event</th>
                            <th className="px-6 py-3">Date Sent</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invitations.map(inv => (
                            <tr key={inv.id} className="bg-white border-b hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{getCollegeNameById(inv.collegeId)}</td>
                                <td className="px-6 py-4">{getEventTitleById(inv.eventId)}</td>
                                <td className="px-6 py-4">{inv.sentDate}</td>
                                <td className="px-6 py-4"><StatusBadge status={inv.status} /></td>
                                <td className="px-6 py-4 text-right">
                                    {inv.status === 'Pending' && (
                                        <button onClick={() => handleWithdraw(inv.id)} className="font-semibold text-red-600 hover:underline text-xs">Withdraw Invite</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {invitations.length === 0 && (
                    <div className="text-center p-16 text-slate-500">
                        <p>No invitations sent yet.</p>
                    </div>
                 )}
            </div>
        </div>
      </div>
      
      {/* Send Invite Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSendInvite} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800">Send New Invitation</h2>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Select Event</label>
                        <select value={newInviteData.eventId} onChange={e => setNewInviteData({...newInviteData, eventId: e.target.value})} className="w-full p-2 border rounded bg-white" required>
                            {upcomingEvents.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Select College to Invite</label>
                        <select value={newInviteData.collegeId} onChange={e => setNewInviteData({...newInviteData, collegeId: e.target.value})} className="w-full p-2 border rounded bg-white" required>
                             {colleges.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Personalized Message (Optional)</label>
                        <textarea value={newInviteData.message} onChange={e => setNewInviteData({...newInviteData, message: e.target.value})} rows={4} className="w-full p-2 border rounded" placeholder="Add a personal touch to your invitation..."></textarea>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button>
                    <button type="submit" className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">
                        <PaperAirplaneIcon className="w-5 h-5 mr-2" />
                        Send Invite
                    </button>
                </div>
            </form>
        </div>
      )}
    </>
  );
};

export default InterCollegeInvitesPage;