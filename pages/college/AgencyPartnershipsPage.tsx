import React, { useState, useMemo } from 'react';
import { BuildingOffice2Icon, PlusIcon, SearchIcon, PencilIcon, TrashIcon } from '../../components/icons/Icons';
import { initialAgencies, Agency, PartnershipStatus } from '../../data/agencies';

// --- Helper Components ---
const StatCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const StatusBadge: React.FC<{ status: PartnershipStatus }> = ({ status }) => {
  const statusClasses: Record<PartnershipStatus, string> = {
    Active: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    Inactive: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};


// --- Main Page Component ---
const AgencyPartnershipsPage: React.FC = () => {
  const [agencies, setAgencies] = useState<Agency[]>(initialAgencies);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | PartnershipStatus>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAgency, setEditingAgency] = useState<Agency | null>(null);

  const stats = useMemo(() => {
    const activePartners = agencies.filter(a => a.status === 'Active').length;
    const totalJobs = agencies.reduce((sum, a) => sum + a.jobPostings, 0);
    return {
      totalPartners: agencies.length,
      activePartners,
      totalJobs,
    };
  }, [agencies]);

  const filteredAgencies = useMemo(() => {
    return agencies
      .filter(agency => agency.name.toLowerCase().includes(searchQuery.toLowerCase()) || agency.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(agency => statusFilter === 'All' || agency.status === statusFilter);
  }, [agencies, searchQuery, statusFilter]);

  const handleOpenModal = (agency: Agency | null = null) => {
    setEditingAgency(agency);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAgency(null);
  };

  const handleSave = (data: Omit<Agency, 'id' | 'partnershipDate' | 'jobPostings'>) => {
    if (editingAgency) {
      const updatedAgency = { ...editingAgency, ...data };
      setAgencies(prev => prev.map(a => a.id === editingAgency.id ? updatedAgency : a));
    } else {
      const newAgency: Agency = {
        id: `agency${Date.now()}`,
        partnershipDate: new Date().toISOString().split('T')[0],
        jobPostings: 0,
        ...data,
      };
      setAgencies(prev => [newAgency, ...prev]);
    }
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this agency partner?')) {
      setAgencies(prev => prev.filter(a => a.id !== id));
    }
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <BuildingOffice2Icon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Agency Partnerships</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Manage relationships and collaborations with industry agencies.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Partners" value={stats.totalPartners} />
          <StatCard title="Active Partnerships" value={stats.activePartners} />
          <StatCard title="Jobs Posted by Partners" value={stats.totalJobs} />
        </div>

        {/* Partner Directory */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Partner Directory</h2>
            <div className="flex w-full md:w-auto items-center gap-4">
              <div className="relative flex-grow">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search agencies..." className="w-full p-2 pl-10 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" />
              </div>
              <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap">
                <PlusIcon className="w-5 h-5 mr-2" /> Add Partner
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
              <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                <tr>
                  <th className="px-6 py-3">Agency Name</th>
                  <th className="px-6 py-3">Contact Person</th>
                  <th className="px-6 py-3">Jobs Posted</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAgencies.map(agency => (
                  <tr key={agency.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{agency.name}</td>
                    <td className="px-6 py-4">{agency.contactPerson}<br/><span className="text-xs text-slate-400">{agency.email}</span></td>
                    <td className="px-6 py-4">{agency.jobPostings}</td>
                    <td className="px-6 py-4"><StatusBadge status={agency.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button onClick={() => handleOpenModal(agency)} title="Edit" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-800 dark:hover:text-slate-100"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(agency.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <AgencyForm
          agency={editingAgency}
          onSave={handleSave}
          onCancel={closeModal}
        />
      )}
    </>
  );
};


const AgencyForm: React.FC<{
    agency: Agency | null;
    onSave: (data: Omit<Agency, 'id' | 'partnershipDate' | 'jobPostings'>) => void;
    onCancel: () => void;
}> = ({ agency, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: agency?.name || '',
        contactPerson: agency?.contactPerson || '',
        email: agency?.email || '',
        phone: agency?.phone || '',
        status: agency?.status || 'Pending',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value as any }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{agency ? 'Edit' : 'Add'} Agency Partner</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Agency Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
                <div>
                    <label htmlFor="contactPerson" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contact Person</label>
                    <input type="text" id="contactPerson" name="contactPerson" value={formData.contactPerson} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                    </div>
                     <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" />
                    </div>
                </div>
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Partnership Status</label>
                    <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>Pending</option>
                    </select>
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Save Partner</button>
            </div>
        </form>
       </div>
    );
};


export default AgencyPartnershipsPage;
