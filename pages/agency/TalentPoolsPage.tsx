import React, { useState, useMemo } from 'react';
import { UsersIcon, PlusIcon, PencilIcon, TrashIcon, SearchIcon, XMarkIcon } from '../../components/icons/Icons';
import { talentPoolsData, TalentPool } from '../../data/talentPools';
import { talentData, Talent } from '../../data/talent';

// --- Main Page Component ---
const TalentPoolsPage: React.FC = () => {
    const [pools, setPools] = useState<TalentPool[]>(talentPoolsData);
    const [isCreateEditModalOpen, setIsCreateEditModalOpen] = useState(false);
    const [isManageModalOpen, setIsManageModalOpen] = useState(false);
    const [selectedPool, setSelectedPool] = useState<TalentPool | null>(null);

    const handleOpenCreateModal = () => {
        setSelectedPool(null);
        setIsCreateEditModalOpen(true);
    };

    const handleOpenEditModal = (pool: TalentPool) => {
        setSelectedPool(pool);
        setIsCreateEditModalOpen(true);
    };

    const handleOpenManageModal = (pool: TalentPool) => {
        setSelectedPool(pool);
        setIsManageModalOpen(true);
    };

    const closeModal = () => {
        setIsCreateEditModalOpen(false);
        setIsManageModalOpen(false);
        setSelectedPool(null);
    };

    const handleSavePoolDetails = (poolDetails: { name: string, description: string }) => {
        if (selectedPool) { // Editing
            const updatedPool = { ...selectedPool, ...poolDetails };
            setPools(pools.map(p => p.id === selectedPool.id ? updatedPool : p));
        } else { // Creating
            const newPool: TalentPool = {
                id: `pool${Date.now()}`,
                memberIds: [],
                ...poolDetails,
            };
            setPools([newPool, ...pools]);
        }
        closeModal();
    };

    const handleDeletePool = (id: string) => {
        if (window.confirm('Are you sure you want to delete this talent pool?')) {
            setPools(prev => prev.filter(p => p.id !== id));
        }
    };

    const handleUpdateMembers = (poolId: string, newMemberIds: string[]) => {
        setPools(pools.map(p => p.id === poolId ? {...p, memberIds: newMemberIds} : p));
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <UsersIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Talent Pools</h1>
                            <p className="text-slate-700 dark:text-slate-400 mt-1">Create and manage curated pools of your favorite freelancers.</p>
                        </div>
                    </div>
                    <button onClick={handleOpenCreateModal} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Create New Pool
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pools.map(pool => (
                        <PoolCard
                            key={pool.id}
                            pool={pool}
                            onManage={() => handleOpenManageModal(pool)}
                            onRename={() => handleOpenEditModal(pool)}
                            onDelete={() => handleDeletePool(pool.id)}
                        />
                    ))}
                </div>
                 {pools.length === 0 && (
                    <div className="col-span-full text-center py-16 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                        <UsersIcon className="w-12 h-12 text-slate-300 mx-auto" />
                        <h3 className="mt-2 text-lg font-semibold">No Talent Pools Created</h3>
                        <p className="mt-1 text-sm text-slate-700">Click "Create New Pool" to get started.</p>
                    </div>
                 )}
            </div>

            {isCreateEditModalOpen && (
                <CreateEditPoolModal
                    pool={selectedPool}
                    onSave={handleSavePoolDetails}
                    onCancel={closeModal}
                />
            )}
            
            {isManageModalOpen && selectedPool && (
                <ManagePoolModal
                    pool={selectedPool}
                    onUpdateMembers={handleUpdateMembers}
                    onCancel={closeModal}
                />
            )}
        </>
    );
};

// --- Child Components ---

const PoolCard: React.FC<{
    pool: TalentPool;
    onManage: () => void;
    onRename: () => void;
    onDelete: () => void;
}> = ({ pool, onManage, onRename, onDelete }) => {
    const members = useMemo(() => {
        return talentData.filter(t => pool.memberIds.includes(t.studentId));
    }, [pool.memberIds]);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between">
            <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-lg">{pool.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 h-16 overflow-hidden">{pool.description}</p>
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="flex -space-x-2 overflow-hidden">
                            {members.slice(0, 4).map(member => (
                                <div key={member.studentId} title={member.name} className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-slate-800 bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-bold">
                                    {member.avatarInitials}
                                </div>
                            ))}
                        </div>
                         {members.length > 4 && <span className="text-xs font-semibold text-slate-500 pl-3">+{members.length - 4} more</span>}
                    </div>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{members.length} Members</span>
                </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
                <button onClick={onManage} className="bg-blue-100 text-blue-800 font-semibold py-2 px-4 rounded-md hover:bg-blue-200 text-sm dark:bg-blue-900/50 dark:text-blue-300">Manage Pool</button>
                <div className="flex items-center space-x-1">
                    <button onClick={onRename} title="Rename" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600"><PencilIcon className="w-4 h-4"/></button>
                    <button onClick={onDelete} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50"><TrashIcon className="w-4 h-4"/></button>
                </div>
            </div>
        </div>
    );
};

const CreateEditPoolModal: React.FC<{
    pool: TalentPool | null;
    onSave: (data: { name: string, description: string }) => void;
    onCancel: () => void;
}> = ({ pool, onSave, onCancel }) => {
    const [name, setName] = useState(pool?.name || '');
    const [description, setDescription] = useState(pool?.description || '');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ name, description });
    };
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white">{pool ? 'Rename' : 'Create'} Talent Pool</h2>
            </div>
            <div className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Pool Name</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                    <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" required />
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3">
              <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
              <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save Pool</button>
            </div>
          </form>
        </div>
    );
};

const ManagePoolModal: React.FC<{
    pool: TalentPool;
    onUpdateMembers: (poolId: string, newMemberIds: string[]) => void;
    onCancel: () => void;
}> = ({ pool, onUpdateMembers, onCancel }) => {
    const [memberIds, setMemberIds] = useState(pool.memberIds);
    const [searchQuery, setSearchQuery] = useState('');
    
    const members = useMemo(() => talentData.filter(t => memberIds.includes(t.studentId)), [memberIds]);
    const availableTalent = useMemo(() => {
        return talentData.filter(t => !memberIds.includes(t.studentId) && t.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [memberIds, searchQuery]);

    const handleAdd = (id: string) => setMemberIds([...memberIds, id]);
    const handleRemove = (id: string) => setMemberIds(memberIds.filter(mid => mid !== id));
    
    const handleSave = () => {
        onUpdateMembers(pool.id, memberIds);
        onCancel();
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl h-[90vh] flex flex-col">
            <div className="p-6 border-b dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Manage Pool: {pool.name}</h2>
            </div>
            <div className="p-6 flex-grow grid grid-cols-2 gap-6 overflow-hidden">
                {/* Current Members */}
                <div className="flex flex-col overflow-hidden">
                    <h3 className="font-semibold mb-2 text-slate-800 dark:text-slate-100">Current Members ({members.length})</h3>
                    <div className="flex-grow overflow-y-auto pr-2 space-y-2">
                        {members.map(member => (
                            <div key={member.studentId} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700 rounded-md">
                                <div className="flex items-center space-x-2">
                                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold">{member.avatarInitials}</div>
                                     <div>
                                        <p className="font-medium text-sm dark:text-white">{member.name}</p>
                                        <p className="text-xs text-slate-500">{member.title}</p>
                                     </div>
                                </div>
                                <button onClick={() => handleRemove(member.studentId)} className="p-1 text-red-500 hover:text-red-700 text-xs font-semibold">Remove</button>
                            </div>
                        ))}
                         {members.length === 0 && <p className="text-sm text-center text-slate-500 pt-10">This pool is empty.</p>}
                    </div>
                </div>
                 {/* Add Talent */}
                <div className="flex flex-col overflow-hidden">
                    <h3 className="font-semibold mb-2 text-slate-800 dark:text-slate-100">Add Freelancers</h3>
                    <div className="relative mb-2">
                        <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search all talent..." className="w-full p-2 pl-10 border rounded-md dark:bg-slate-900 dark:border-slate-600" />
                    </div>
                    <div className="flex-grow overflow-y-auto pr-2 space-y-2">
                         {availableTalent.map(talent => (
                            <div key={talent.studentId} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-700 rounded-md">
                                <div className="flex items-center space-x-2">
                                     <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">{talent.avatarInitials}</div>
                                     <div>
                                        <p className="font-medium text-sm dark:text-white">{talent.name}</p>
                                        <p className="text-xs text-slate-500">{talent.title}</p>
                                     </div>
                                </div>
                                <button onClick={() => handleAdd(talent.studentId)} className="p-1 text-blue-600 hover:text-blue-800 text-xs font-semibold">Add</button>
                            </div>
                         ))}
                    </div>
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 border-t dark:border-slate-700">
              <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
              <button type="button" onClick={handleSave} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save Changes</button>
            </div>
          </div>
        </div>
    );
};


export default TalentPoolsPage;
