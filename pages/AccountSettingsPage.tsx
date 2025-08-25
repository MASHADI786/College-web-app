
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../App';
import { UserIcon, EnvelopeIcon } from '../components/icons/Icons';

interface AccountSettingsPageProps {
  user: UserProfile;
  onUpdate: (updatedProfile: Omit<UserProfile, 'initials' | 'id' | 'role'>) => void;
}

const AccountSettingsPage: React.FC<AccountSettingsPageProps> = ({ user, onUpdate }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ name, email });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000); // Hide message after 3 seconds
  };
  
  const isChanged = user.name !== name || user.email !== email;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-black dark:text-slate-100">Account Settings</h1>
        <p className="text-black dark:text-slate-400 mt-1">Manage your profile information and preferences.</p>
      </div>

      <div className="bg-white p-8 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-black dark:text-slate-100 border-b border-slate-200 dark:border-slate-700 pb-4">Profile Information</h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label htmlFor="fullName" className="text-sm font-medium text-black dark:text-slate-300">Full Name</label>
            <div className="md:col-span-2 relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <UserIcon className="w-5 h-5 text-slate-400"/>
                </span>
                <input
                    type="text"
                    id="fullName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 pl-10 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                    placeholder="Your full name"
                />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
            <label htmlFor="email" className="text-sm font-medium text-black dark:text-slate-300">Email Address</label>
            <div className="md:col-span-2 relative">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <EnvelopeIcon className="w-5 h-5 text-slate-400"/>
                </span>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 pl-10 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                    placeholder="you@example.com"
                />
            </div>
          </div>
          
          <div className="flex justify-end items-center pt-6 border-t border-slate-200 dark:border-slate-700">
            {isSaved && <p className="text-sm text-green-600 dark:text-green-400 mr-4">Changes saved successfully!</p>}
            <button 
                type="submit"
                disabled={!isChanged}
                className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountSettingsPage;
