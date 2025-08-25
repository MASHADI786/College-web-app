import React, { useState } from 'react';
import { UserCircleIcon, PlusIcon, PencilIcon, TrashIcon } from '../../components/icons/Icons';
import { teamMembersData, TeamMember, UserStatus, UserRole } from '../../data/users';

const StatusBadge: React.FC<{ status: UserStatus }> = ({ status }) => {
  const statusClasses: Record<UserStatus, string> = {
    Active: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    Inactive: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  };
  return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>{status}</span>;
};


const UserManagementPage: React.FC = () => {
    const [users, setUsers] = useState<TeamMember[]>(teamMembersData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<TeamMember | null>(null);

    const handleOpenModal = (user: TeamMember | null = null) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSaveUser = (data: Omit<TeamMember, 'id'>) => {
        if (editingUser) {
            // Edit existing user
            const updatedUser = { ...editingUser, ...data };
            const updatedUsers = users.map(u => u.id === editingUser.id ? updatedUser : u);
            setUsers(updatedUsers);
            // Update shared data source
            const index = teamMembersData.findIndex(u => u.id === editingUser.id);
            if (index > -1) teamMembersData[index] = updatedUser;
        } else {
            // Create new user
            const newUser: TeamMember = {
                id: `user${Date.now()}`,
                ...data,
            };
            const updatedUsers = [newUser, ...users];
            setUsers(updatedUsers);
            // Update shared data source
            teamMembersData.unshift(newUser);
        }
        closeModal();
    };

    const handleDeleteUser = (id: string) => {
        if (window.confirm('Are you sure you want to remove this team member?')) {
            const updatedUsers = users.filter(u => u.id !== id);
            setUsers(updatedUsers);
            // Update shared data source
            const index = teamMembersData.findIndex(u => u.id === id);
            if (index > -1) teamMembersData.splice(index, 1);
        }
    };

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
              <UserCircleIcon className="w-10 h-10 text-slate-500" />
              <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">User Management</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Add, edit, or remove team members from your agency account.</p>
              </div>
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              <PlusIcon className="w-5 h-5 mr-2" />
              Invite User
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left text-slate-600 dark:text-slate-400">
                      <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                          <tr>
                              <th scope="col" className="px-6 py-3">Name</th>
                              <th scope="col" className="px-6 py-3">Email</th>
                              <th scope="col" className="px-6 py-3">Role</th>
                              <th scope="col" className="px-6 py-3">Status</th>
                              <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                          </tr>
                      </thead>
                      <tbody>
                          {users.map(user => (
                              <tr key={user.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                  <th scope="row" className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{user.name}</th>
                                  <td className="px-6 py-4">{user.email}</td>
                                  <td className="px-6 py-4">{user.role}</td>
                                  <td className="px-6 py-4">
                                      <StatusBadge status={user.status} />
                                  </td>
                                  <td className="px-6 py-4 text-right">
                                      <div className="flex items-center justify-end space-x-4">
                                          <button onClick={() => handleOpenModal(user)} className="text-blue-600 hover:text-blue-800"><PencilIcon className="w-5 h-5" /></button>
                                          <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-800"><TrashIcon className="w-5 h-5" /></button>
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
        <UserFormModal
            user={editingUser}
            onSave={handleSaveUser}
            onCancel={closeModal}
        />
      )}
    </>
  );
};

const UserFormModal: React.FC<{
    user: TeamMember | null;
    onSave: (data: Omit<TeamMember, 'id'>) => void;
    onCancel: () => void;
}> = ({ user, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        role: user?.role || ('Project Manager' as UserRole),
        status: user?.status || ('Active' as UserStatus),
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{user ? 'Edit' : 'Invite'} User</h2>
                </div>
                <div className="p-6 space-y-4">
                    <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                    <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required />
                    <div className="grid grid-cols-2 gap-4">
                        <SelectField label="Role" name="role" value={formData.role} onChange={handleChange}>
                            <option>Project Manager</option>
                            <option>Hiring Manager</option>
                            <option>Finance</option>
                            <option>Admin</option>
                        </SelectField>
                        <SelectField label="Status" name="status" value={formData.status} onChange={handleChange}>
                            <option>Active</option>
                            <option>Inactive</option>
                        </SelectField>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                    <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button>
                </div>
            </form>
        </div>
    );
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
    <input {...props} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" />
  </div>
);
const SelectField: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }> = ({ label, children, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
        <select {...props} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">{children}</select>
    </div>
);


export default UserManagementPage;
