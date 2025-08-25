import React, { useState, useMemo } from 'react';
import { DocumentCheckIcon, SearchIcon, EyeIcon, CheckCircleIcon } from '../../components/icons/Icons';
import { initialContracts, Contract, Milestone, ContractStatus } from '../../data/contracts';

// --- Helper Components ---
const StatCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const StatusBadge: React.FC<{ status: ContractStatus }> = ({ status }) => {
  const statusClasses: Record<ContractStatus, string> = {
    Active: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'On Hold': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    Completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};

// --- Main Page Component ---
const ActiveContractsPage: React.FC = () => {
  const [contracts, setContracts] = useState<Contract[]>(initialContracts);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ContractStatus>('All');
  
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [isMilestonesModalOpen, setMilestonesModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  const stats = useMemo(() => {
    const activeContracts = contracts.filter(c => c.status === 'Active');
    const totalValue = activeContracts.reduce((sum, c) => sum + c.value, 0);
    const approvedMilestones = contracts.flatMap(c => c.milestones).filter(m => m.status === 'Approved').length;
    return {
      activeCount: activeContracts.length,
      totalValue: `₹${(totalValue / 100000).toFixed(1)}L`,
      approvedMilestones,
    };
  }, [contracts]);

  const filteredContracts = useMemo(() => {
    return contracts
      .filter(c => 
        c.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.freelancerName.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(c => statusFilter === 'All' || c.status === statusFilter);
  }, [contracts, searchQuery, statusFilter]);

  const openDetailsModal = (contract: Contract) => {
    setSelectedContract(contract);
    setDetailsModalOpen(true);
  };
  
  const openMilestonesModal = (contract: Contract) => {
    setSelectedContract(contract);
    setMilestonesModalOpen(true);
  };

  const closeModal = () => {
    setDetailsModalOpen(false);
    setMilestonesModalOpen(false);
    setSelectedContract(null);
  };
  
  const handleApproveMilestone = (contractId: string, milestoneId: string) => {
    setContracts(prevContracts => prevContracts.map(contract => {
        if (contract.id === contractId) {
            const updatedMilestones = contract.milestones.map(milestone => 
                milestone.id === milestoneId ? { ...milestone, status: 'Approved' as const } : milestone
            );
            // Also update the selected contract in the modal to reflect the change immediately
            if (selectedContract && selectedContract.id === contractId) {
                setSelectedContract({ ...contract, milestones: updatedMilestones });
            }
            return { ...contract, milestones: updatedMilestones };
        }
        return contract;
    }));
  };

  const getProgress = (contract: Contract) => {
    const approved = contract.milestones.filter(m => m.status === 'Approved').length;
    return (approved / contract.milestones.length) * 100;
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <DocumentCheckIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Active Contracts</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Monitor and manage all your ongoing freelance contracts.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Active Contracts" value={stats.activeCount} />
          <StatCard title="Total Active Value" value={stats.totalValue} />
          <StatCard title="Milestones Approved" value={stats.approvedMilestones} />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by project or freelancer..." className="w-full p-2 pl-10 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)} className="p-2 border rounded-md bg-white dark:bg-slate-700 dark:border-slate-600">
              <option>All</option><option>Active</option><option>On Hold</option><option>Completed</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-6 py-3">Project / Freelancer</th>
                  <th className="px-6 py-3">Value</th>
                  <th className="px-6 py-3">Progress</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredContracts.map(contract => (
                  <tr key={contract.id} className="hover:bg-slate-50 dark:hover:bg-slate-600/50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-900 dark:text-white">{contract.projectTitle}</p>
                      <p className="text-slate-500">{contract.freelancerName}</p>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">₹{contract.value.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${getProgress(contract)}%` }}></div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><StatusBadge status={contract.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button onClick={() => openDetailsModal(contract)} className="font-medium text-blue-600 hover:underline">View</button>
                        <button onClick={() => openMilestonesModal(contract)} className="font-medium text-blue-600 hover:underline">Manage</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isDetailsModalOpen && selectedContract && (
        <DetailsModal contract={selectedContract} onClose={closeModal} />
      )}
       {isMilestonesModalOpen && selectedContract && (
        <MilestonesModal contract={selectedContract} onClose={closeModal} onApprove={handleApproveMilestone} />
      )}
    </>
  );
};

const DetailsModal: React.FC<{ contract: Contract; onClose: () => void; }> = ({ contract, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white">{contract.projectTitle}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">with {contract.freelancerName}</p>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                <div><p className="font-medium text-slate-500">Start Date</p><p className="dark:text-slate-200">{contract.startDate}</p></div>
                <div><p className="font-medium text-slate-500">End Date</p><p className="dark:text-slate-200">{contract.endDate}</p></div>
                <div><p className="font-medium text-slate-500">Contract Value</p><p className="dark:text-slate-200">₹{contract.value.toLocaleString()}</p></div>
                <div><p className="font-medium text-slate-500">Status</p><StatusBadge status={contract.status} /></div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end rounded-b-lg border-t dark:border-slate-700">
                <button onClick={onClose} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Close</button>
            </div>
        </div>
    </div>
);

const MilestonesModal: React.FC<{ contract: Contract; onClose: () => void; onApprove: (contractId: string, milestoneId: string) => void; }> = ({ contract, onClose, onApprove }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Manage Milestones</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">{contract.projectTitle}</p>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
                <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                    {contract.milestones.map(milestone => (
                        <li key={milestone.id} className="py-3 flex justify-between items-center">
                            <div>
                                <p className="font-medium text-slate-800 dark:text-white">{milestone.description}</p>
                                <p className="text-xs text-slate-500">Due: {milestone.dueDate} - ₹{milestone.amount.toLocaleString()}</p>
                            </div>
                            <div>
                                {milestone.status === 'Approved' && <span className="flex items-center text-green-600 text-sm font-semibold"><CheckCircleIcon className="w-5 h-5 mr-1"/>Approved</span>}
                                {milestone.status === 'Pending' && <button onClick={() => onApprove(contract.id, milestone.id)} className="bg-blue-600 text-white font-semibold text-xs py-1 px-3 rounded-md hover:bg-blue-700">Approve</button>}
                                {milestone.status === 'In Progress' && <span className="text-yellow-600 text-sm font-semibold">In Progress</span>}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end rounded-b-lg border-t dark:border-slate-700">
                <button onClick={onClose} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Done</button>
            </div>
        </div>
    </div>
);

export default ActiveContractsPage;
