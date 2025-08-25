import React, { useState, useMemo } from 'react';
import { MegaphoneIcon, PlusIcon, PencilIcon, TrashIcon } from '../../components/icons/Icons';
import { initialAnnouncements, Announcement, AnnouncementStatus } from '../../data/announcements';

// Helper component for status badges
const StatusBadge: React.FC<{ status: AnnouncementStatus }> = ({ status }) => {
  const statusClasses: Record<AnnouncementStatus, string> = {
    Published: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    Draft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};

const AnnouncementsPage: React.FC = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
    const [statusFilter, setStatusFilter] = useState<'All' | AnnouncementStatus>('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);

    const filteredAnnouncements = useMemo(() => {
        return announcements
            .filter(ann => statusFilter === 'All' || ann.status === statusFilter)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [announcements, statusFilter]);

    const handleOpenModal = (announcement: Announcement | null = null) => {
        setEditingAnnouncement(announcement);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingAnnouncement(null);
    };

    const handleSave = (data: Omit<Announcement, 'id' | 'date'>) => {
        if (editingAnnouncement) {
            // Edit
            const updatedAnnouncement = { ...editingAnnouncement, ...data };
            setAnnouncements(prev => prev.map(a => a.id === editingAnnouncement.id ? updatedAnnouncement : a));
        } else {
            // Create
            const newAnnouncement: Announcement = { 
                id: `ann${Date.now()}`, 
                date: new Date().toISOString().split('T')[0],
                ...data 
            };
            setAnnouncements(prev => [newAnnouncement, ...prev]);
        }
        closeModal();
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this announcement?')) {
            setAnnouncements(prev => prev.filter(a => a.id !== id));
        }
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <MegaphoneIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Announcements</h1>
                            <p className="text-slate-600 dark:text-slate-400 mt-1">Post and manage announcements for students and faculty.</p>
                        </div>
                    </div>
                    <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Create New Announcement
                    </button>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex space-x-1">
                        {(['All', 'Published', 'Draft'] as const).map(status => (
                            <button key={status} onClick={() => setStatusFilter(status)} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${statusFilter === status ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                            <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                                <tr>
                                    <th className="px-6 py-3">Title</th>
                                    <th className="px-6 py-3">Audience</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAnnouncements.map(ann => (
                                    <tr key={ann.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{ann.title}</td>
                                        <td className="px-6 py-4">{ann.audience}</td>
                                        <td className="px-6 py-4">{ann.date}</td>
                                        <td className="px-6 py-4"><StatusBadge status={ann.status} /></td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button onClick={() => handleOpenModal(ann)} title="Edit" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 hover:text-slate-800"><PencilIcon className="w-4 h-4" /></button>
                                                <button onClick={() => handleDelete(ann.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 hover:text-red-600"><TrashIcon className="w-4 h-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredAnnouncements.length === 0 && (
                            <div className="text-center p-16 text-slate-500">
                                <p>No announcements match your current filters.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <AnnouncementForm
                    announcement={editingAnnouncement}
                    onSave={handleSave}
                    onCancel={closeModal}
                />
            )}
        </>
    );
};

// Form component for creating/editing announcements
const AnnouncementForm: React.FC<{
    announcement: Announcement | null;
    onSave: (data: Omit<Announcement, 'id' | 'date'>) => void;
    onCancel: () => void;
}> = ({ announcement, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: announcement?.title || '',
        content: announcement?.content || '',
        audience: announcement?.audience || 'All',
        status: announcement?.status || 'Draft',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value as any }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{announcement ? 'Edit' : 'Create'} Announcement</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title</label>
                    <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Content</label>
                    <textarea id="content" name="content" value={formData.content} onChange={handleChange} rows={6} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="audience" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Audience</label>
                        <select id="audience" name="audience" value={formData.audience} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">
                            <option>All</option>
                            <option>Students</option>
                            <option>Faculty</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                        <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">
                            <option>Draft</option>
                            <option>Published</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Save Announcement</button>
            </div>
        </form>
    );
};

export default AnnouncementsPage;
