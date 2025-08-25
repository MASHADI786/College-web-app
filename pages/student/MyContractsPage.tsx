import React, { useState } from 'react';
import { DocumentCheckIcon, EyeIcon } from '../../components/icons/Icons';

// --- Type Definitions ---
type ContractStatus = 'Active' | 'Completed' | 'Pending' | 'Terminated';

interface Contract {
  id: number;
  projectTitle: string;
  client: string;
  startDate: string;
  endDate: string;
  value: number;
  status: ContractStatus;
  description: string;
  deliverables: string[];
  paymentTerms: string;
}

// --- Initial Data ---
const allContracts: Contract[] = [
  { id: 1, projectTitle: 'Mobile App UI/UX Design', client: 'ConnectApp', startDate: '2024-08-15', endDate: '2024-10-15', value: 30000, status: 'Active', description: 'Full redesign of the user interface and user experience for the flagship mobile application.', deliverables: ['Wireframes', 'High-fidelity mockups', 'Interactive prototype'], paymentTerms: '50% upfront, 50% on completion.' },
  { id: 2, projectTitle: 'Brand Identity & Logo Design', client: 'Innovate Co.', startDate: '2024-06-01', endDate: '2024-07-31', value: 45000, status: 'Completed', description: 'Develop a new brand identity including logo, color palette, and typography.', deliverables: ['Logo suite', 'Brand style guide'], paymentTerms: '100% on completion.' },
  { id: 3, projectTitle: 'E-commerce Platform Development', client: 'Shopify Plus Client', startDate: '2024-09-01', endDate: '2025-01-31', value: 250000, status: 'Pending', description: 'Build a custom Shopify Plus theme and integrate third-party APIs.', deliverables: ['Project plan', 'Technical specification'], paymentTerms: 'Milestone-based.' },
  { id: 4, projectTitle: 'SEO Content Strategy', client: 'Growthify', startDate: '2024-05-10', endDate: '2024-08-10', value: 60000, status: 'Terminated', description: 'Create and execute a content strategy to improve organic search rankings.', deliverables: ['Keyword research', 'Content calendar', '12 blog posts'], paymentTerms: 'Monthly retainer.' },
];

const filterCategories: ('All' | ContractStatus)[] = ['All', 'Active', 'Completed', 'Pending'];


// --- Helper Components ---
const StatusBadge: React.FC<{ status: ContractStatus }> = ({ status }) => {
  const statusClasses: Record<ContractStatus, string> = {
    Active: 'bg-blue-100 text-blue-800',
    Completed: 'bg-green-100 text-green-800',
    Pending: 'bg-yellow-100 text-yellow-800',
    Terminated: 'bg-red-100 text-red-800',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};


// --- Main Page Component ---
const MyContractsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | ContractStatus>('All');
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [isProposalModalOpen, setProposalModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  const filteredContracts = activeFilter === 'All'
    ? allContracts
    : allContracts.filter(c => c.status === activeFilter);

  const handleViewDetails = (contract: Contract) => {
    setSelectedContract(contract);
    setDetailsModalOpen(true);
  };

  const handleSubmitProposal = (contract: Contract) => {
    setSelectedContract(contract);
    setProposalModalOpen(true);
  };
  
  const closeModal = () => {
    setDetailsModalOpen(false);
    setProposalModalOpen(false);
    setSelectedContract(null);
  }

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <DocumentCheckIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Freelance Contracts</h1>
            <p className="text-slate-700 mt-1">View and manage your active and past freelance contracts.</p>
          </div>
        </div>

        {/* Filter buttons */}
        <div className="bg-white p-2 rounded-lg border border-slate-200 inline-flex space-x-1">
          {filterCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                activeFilter === cat 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Contracts Table */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Project Title</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Dates</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Value</th>
                  <th scope="col" className="px-6 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-6 py-3 text-center font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map(contract => (
                  <tr key={contract.id} className="bg-white border-b hover:bg-slate-50 transition-colors">
                    <td scope="row" className="px-6 py-4 font-medium text-slate-900">
                      {contract.projectTitle}
                      <p className="font-normal text-slate-600 text-xs mt-1">by {contract.client}</p>
                    </td>
                    <td className="px-6 py-4">{contract.startDate} to {contract.endDate}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">₹{contract.value.toLocaleString()}</td>
                    <td className="px-6 py-4"><StatusBadge status={contract.status} /></td>
                    <td className="px-6 py-4 text-center">
                       <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleViewDetails(contract)}
                          className="flex items-center text-sm font-medium text-slate-600 hover:text-blue-700 p-2 rounded-md hover:bg-blue-50"
                        >
                          <EyeIcon className="w-4 h-4 mr-1"/>
                          View Details
                        </button>
                        {contract.status === 'Pending' && (
                           <button
                             onClick={() => handleSubmitProposal(contract)}
                             className="flex items-center text-sm font-medium text-green-600 hover:text-green-800 p-2 rounded-md hover:bg-green-50"
                           >
                            Submit Proposal
                           </button>
                        )}
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredContracts.length === 0 && (
              <div className="text-center py-16 px-6">
                <DocumentCheckIcon className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="mt-2 text-lg font-semibold text-slate-800">No Contracts Found</h3>
                <p className="mt-1 text-sm text-slate-700">There are no contracts with the status "{activeFilter}".</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Details Modal */}
      {isDetailsModalOpen && selectedContract && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
             <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">{selectedContract.projectTitle}</h2>
              <p className="text-sm text-slate-600 mt-1">by {selectedContract.client}</p>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <h3 className="font-semibold text-slate-700 text-sm mb-1">Project Description</h3>
                <p className="text-sm text-slate-600">{selectedContract.description}</p>
              </div>
               <div>
                <h3 className="font-semibold text-slate-700 text-sm mb-2">Key Deliverables</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                  {selectedContract.deliverables.map(d => <li key={d}>{d}</li>)}
                </ul>
              </div>
               <div>
                <h3 className="font-semibold text-slate-700 text-sm mb-1">Payment Terms</h3>
                <p className="text-sm text-slate-600">{selectedContract.paymentTerms}</p>
              </div>
            </div>
             <div className="p-4 bg-slate-50 flex justify-end rounded-b-lg">
              <button onClick={closeModal} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Proposal Modal */}
      {isProposalModalOpen && selectedContract && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
             <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800">Submit Proposal</h2>
              <p className="text-sm text-slate-600 mt-1">For: {selectedContract.projectTitle}</p>
            </div>
             <div className="p-6 space-y-4">
              <textarea
                rows={12}
                className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your detailed proposal here. Cover your approach, timeline, and why you're a good fit for this project..."
              />
             </div>
             <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                <button onClick={closeModal} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                <button onClick={() => { alert('Proposal submitted!'); closeModal(); }} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Submit Proposal</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyContractsPage;