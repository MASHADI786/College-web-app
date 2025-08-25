import React, { useState } from 'react';
import { BanknotesIcon } from '../../components/icons/BanknotesIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';

// --- Type Definitions ---
interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string; // Will be masked for display
  accountHolder: string;
  isDefault: boolean;
}

// --- Initial Data ---
const initialBankAccounts: BankAccount[] = [
  { id: 'acc1', bankName: 'HDFC Bank', accountNumber: 'XXXX-XXXX-XXXX-1234', accountHolder: 'Aditya Sharma', isDefault: true },
  { id: 'acc2', bankName: 'ICICI Bank', accountNumber: 'XXXX-XXXX-XXXX-5678', accountHolder: 'Aditya Sharma', isDefault: false },
];

const PayoutSettingsPage: React.FC = () => {
    const [accounts, setAccounts] = useState<BankAccount[]>(initialBankAccounts);
    const [payoutFrequency, setPayoutFrequency] = useState('Monthly');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newAccount, setNewAccount] = useState({ accountHolder: '', accountNumber: '', ifsc: '', bankName: '' });

    const handleSetDefault = (id: string) => {
        setAccounts(prevAccounts =>
            prevAccounts.map(acc => ({
                ...acc,
                isDefault: acc.id === id,
            }))
        );
    };

    const handleDelete = (id: string) => {
        const accountToDelete = accounts.find(acc => acc.id === id);
        if (accountToDelete && accountToDelete.isDefault) {
            alert("You cannot delete your default payout account.");
            return;
        }
        if (window.confirm("Are you sure you want to remove this bank account?")) {
            setAccounts(prevAccounts => prevAccounts.filter(acc => acc.id !== id));
        }
    };
    
    const handleOpenModal = () => {
        setNewAccount({ accountHolder: '', accountNumber: '', ifsc: '', bankName: '' });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewAccount(prev => ({ ...prev, [name]: value }));
    };

    const handleAddAccount = (e: React.FormEvent) => {
        e.preventDefault();
        const newEntry: BankAccount = {
            id: `acc${Date.now()}`,
            bankName: newAccount.bankName,
            accountNumber: `XXXX-XXXX-XXXX-${newAccount.accountNumber.slice(-4)}`,
            accountHolder: newAccount.accountHolder,
            isDefault: accounts.length === 0, // Make default if it's the first one
        };
        setAccounts([...accounts, newEntry]);
        handleCloseModal();
    };

    const handleSavePreferences = () => {
        alert(`Payout frequency saved as: ${payoutFrequency}`);
    }

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <BanknotesIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Payout Settings</h1>
            <p className="text-slate-700 mt-1">Manage your bank accounts and payout preferences.</p>
          </div>
        </div>

        {/* Bank Accounts Section */}
        <div className="bg-white p-6 rounded-lg border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4 mb-6">
                <h3 className="text-xl font-semibold text-slate-800">Linked Bank Accounts</h3>
                <button onClick={handleOpenModal} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                    <PlusIcon className="w-4 h-4 mr-1" /> Add New Account
                </button>
            </div>
            <div className="space-y-4">
                {accounts.map(acc => (
                    <div key={acc.id} className="p-4 border border-slate-200 rounded-md flex justify-between items-center bg-slate-50">
                        <div>
                            <p className="font-semibold text-slate-800">{acc.bankName}</p>
                            <p className="text-sm text-slate-600">{acc.accountHolder} - {acc.accountNumber}</p>
                            {acc.isDefault && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-800 mt-2 inline-block">Default</span>}
                        </div>
                        <div className="flex items-center space-x-2">
                            {!acc.isDefault && (
                                <button onClick={() => handleSetDefault(acc.id)} className="text-sm font-semibold text-blue-600 hover:underline">
                                    Set as Default
                                </button>
                            )}
                            <button onClick={() => handleDelete(acc.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-slate-400" title={acc.isDefault ? "Cannot delete default account" : "Delete account"}>
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                        </div>
                    </div>
                ))}
                {accounts.length === 0 && (
                    <p className="text-center text-sm text-slate-600 py-8">No bank accounts linked yet. Add one to receive payouts.</p>
                )}
            </div>
        </div>
        
        {/* Payout Preferences Section */}
        <div className="bg-white p-6 rounded-lg border border-slate-200">
             <h3 className="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-4 mb-6">Payout Preferences</h3>
             <div className="max-w-md">
                <label htmlFor="payoutFrequency" className="block text-sm font-medium text-slate-700 mb-1">Payout Frequency</label>
                <select id="payoutFrequency" value={payoutFrequency} onChange={e => setPayoutFrequency(e.target.value)} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                    <option>Weekly</option>
                    <option>Bi-Weekly</option>
                    <option>Monthly</option>
                </select>
                <div className="flex justify-end mt-6">
                    <button onClick={handleSavePreferences} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
      </div>

      {isModalOpen && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <form onSubmit={handleAddAccount}>
                    <div className="p-6 border-b border-slate-200">
                        <h2 className="text-xl font-semibold text-slate-800">Add New Bank Account</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Account Holder Name</label>
                            <input type="text" name="accountHolder" value={newAccount.accountHolder} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Bank Name</label>
                            <input type="text" name="bankName" value={newAccount.bankName} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Account Number</label>
                                <input type="text" name="accountNumber" value={newAccount.accountNumber} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">IFSC Code</label>
                                <input type="text" name="ifsc" value={newAccount.ifsc} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                        <button type="button" onClick={handleCloseModal} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                        <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Add Account</button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </>
  );
};

export default PayoutSettingsPage;