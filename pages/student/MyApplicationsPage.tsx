import React, { useState } from 'react';
import { DocumentTextIcon, PencilIcon, TrashIcon } from '../../components/icons/Icons';

type ApplicationStatus = 'Submitted' | 'In Review' | 'Accepted' | 'Rejected';

interface Application {
  id: number;
  projectTitle: string;
  client: string;
  appliedDate: string;
  bid: number;
  status: ApplicationStatus;
}

const initialApplications: Application[] = [
  { id: 1, projectTitle: 'Build a Responsive E-commerce Website', client: 'StyleHub', appliedDate: '2024-08-15', bid: 75000, status: 'In Review' },
  { id: 2, projectTitle: 'Mobile App UI/UX Design', client: 'ConnectApp', appliedDate: '2024-08-12', bid: 30000, status: 'Accepted' },
  { id: 3, projectTitle: 'Develop a REST API for a social media app', client: 'SocialSphere', appliedDate: '2024-08-10', bid: 60000, status: 'Submitted' },
  { id: 4, projectTitle: 'Content Writing for a Tech Blog', client: 'Innovatech', appliedDate: '2024-08-05', bid: 25000, status: 'Rejected' },
];

const StatusBadge: React.FC<{ status: ApplicationStatus }> = ({ status }) => {
  const baseClasses = 'px-2.5 py-1 text-xs font-semibold rounded-full inline-block';
  const statusClasses: Record<ApplicationStatus, string> = {
    Submitted: 'bg-blue-100 text-blue-800',
    'In Review': 'bg-yellow-100 text-yellow-800',
    Accepted: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800',
  };
  return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const MyApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [currentBid, setCurrentBid] = useState<number>(0);

  const handleWithdraw = (id: number) => {
    if (window.confirm('Are you sure you want to withdraw this application? This action cannot be undone.')) {
      setApplications(prev => prev.filter(app => app.id !== id));
    }
  };

  const handleEditClick = (app: Application) => {
    setEditingApp(app);
    setCurrentBid(app.bid);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingApp(null);
  };

  const handleSaveChanges = () => {
    if (editingApp) {
      setApplications(prev => 
        prev.map(app => 
          app.id === editingApp.id ? { ...app, bid: currentBid } : app
        )
      );
      handleModalClose();
    }
  };


  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <DocumentTextIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">My Applications</h1>
            <p className="text-slate-700 mt-1">Track the status of your applications for freelance projects.</p>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
          <div className="overflow-x-auto">
            {applications.length > 0 ? (
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">Project Title</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Date Applied</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Your Bid</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Status</th>
                    <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map(app => (
                    <tr key={app.id} className="bg-white border-b hover:bg-slate-50 transition-colors">
                      <td scope="row" className="px-6 py-4 font-medium text-slate-900">
                        {app.projectTitle}
                        <p className="font-normal text-slate-600 text-xs mt-1">by {app.client}</p>
                      </td>
                      <td className="px-6 py-4">{app.appliedDate}</td>
                      <td className="px-6 py-4 font-medium text-slate-700">₹{app.bid.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button 
                            onClick={() => handleEditClick(app)}
                            title="Edit Application"
                            className="p-2 text-slate-500 rounded-md hover:bg-slate-200 hover:text-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={app.status === 'Accepted' || app.status === 'Rejected'}
                          >
                            <PencilIcon className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleWithdraw(app.id)}
                            title="Withdraw Application"
                            className="p-2 text-slate-500 rounded-md hover:bg-red-100 hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={app.status === 'Accepted' || app.status === 'Rejected'}
                          >
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-16 px-6">
                <DocumentTextIcon className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="mt-2 text-lg font-semibold text-slate-800">No Applications Found</h3>
                <p className="mt-1 text-sm text-slate-700">You haven't applied for any projects yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && editingApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Edit Application</h2>
              <p className="text-sm text-slate-600 mt-1">{editingApp.projectTitle}</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="bidAmount" className="block text-sm font-medium text-slate-700 mb-1">Your Bid (₹)</label>
                <input
                  type="number"
                  id="bidAmount"
                  value={currentBid}
                  onChange={(e) => setCurrentBid(Number(e.target.value))}
                  className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 50000"
                />
              </div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
              <button
                onClick={handleModalClose}
                className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChanges}
                className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyApplicationsPage;