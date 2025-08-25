import React, { useState } from 'react';
import { CreditCardIcon, BanknotesIcon, PlusIcon, TrashIcon, CheckCircleIcon } from '../../components/icons/Icons';
import { savedPaymentMethods, PaymentMethod } from '../../data/payments';

// --- Main Page Component ---
const PaymentMethodsPage: React.FC = () => {
    const [methods, setMethods] = useState<PaymentMethod[]>(savedPaymentMethods);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSetDefault = (id: string) => {
        const updatedMethods = methods.map(m => ({ ...m, isDefault: m.id === id }));
        setMethods(updatedMethods);
        // In a real app, you'd also update the shared data source:
        savedPaymentMethods.forEach((m, i) => { savedPaymentMethods[i].isDefault = m.id === id; });
    };

    const handleDelete = (id: string) => {
        const methodToDelete = methods.find(m => m.id === id);
        if (methodToDelete?.isDefault) {
            alert("You cannot delete your default payment method. Please set another method as default first.");
            return;
        }
        if (window.confirm("Are you sure you want to remove this payment method?")) {
            const updatedMethods = methods.filter(m => m.id !== id);
            setMethods(updatedMethods);
            // In a real app, update shared data source
            const index = savedPaymentMethods.findIndex(m => m.id === id);
            if (index > -1) savedPaymentMethods.splice(index, 1);
        }
    };

    const handleAddMethod = (newMethodData: Omit<PaymentMethod, 'id' | 'isDefault'>) => {
        const newMethod: PaymentMethod = {
            id: `pm${Date.now()}`,
            isDefault: methods.length === 0,
            ...newMethodData
        };
        const updatedMethods = [...methods, newMethod];
        setMethods(updatedMethods);
        savedPaymentMethods.push(newMethod);
        setIsModalOpen(false);
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <CreditCardIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Payment Methods</h1>
                            <p className="text-slate-700 dark:text-slate-400 mt-1">Add and manage your payment methods for freelancer payouts.</p>
                        </div>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Add New Method
                    </button>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                        <h2 className="font-semibold text-slate-800 dark:text-slate-100">Saved Payment Methods</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        {methods.map(method => (
                            <div key={method.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                                <div className="flex items-center space-x-4">
                                    {method.type === 'Credit Card' ? <CreditCardIcon className="w-8 h-8 text-slate-500" /> : <BanknotesIcon className="w-8 h-8 text-slate-500" />}
                                    <div>
                                        <p className="font-semibold text-slate-800 dark:text-white">{method.details}</p>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">{method.accountHolder}</p>
                                    </div>
                                    {method.isDefault && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">Default</span>}
                                </div>
                                <div className="flex items-center space-x-2">
                                    {!method.isDefault && (
                                        <button onClick={() => handleSetDefault(method.id)} className="text-sm font-semibold text-blue-600 hover:underline">
                                            Set as Default
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(method.id)} title="Delete" className="p-2 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-900/50 disabled:opacity-50 disabled:cursor-not-allowed" disabled={method.isDefault}>
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {methods.length === 0 && (
                            <div className="text-center py-12 text-slate-500">
                                <p>No payment methods saved. Add one to get started.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {isModalOpen && <AddMethodModal onSave={handleAddMethod} onCancel={() => setIsModalOpen(false)} />}
        </>
    );
};

// --- Add Method Modal ---
const AddMethodModal: React.FC<{
    onSave: (data: Omit<PaymentMethod, 'id' | 'isDefault'>) => void;
    onCancel: () => void;
}> = ({ onSave, onCancel }) => {
    const [methodType, setMethodType] = useState<'Credit Card' | 'Bank Account'>('Credit Card');
    
    const [cardData, setCardData] = useState({ cardholder: '', number: '', expiry: '', cvc: '' });
    const [bankData, setBankData] = useState({ holder: '', accNumber: '', ifsc: '', bankName: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (methodType === 'Credit Card') {
            onSave({
                type: 'Credit Card',
                details: `Visa **** ${cardData.number.slice(-4)}`,
                accountHolder: cardData.cardholder,
            });
        } else {
             onSave({
                type: 'Bank Account',
                details: `${bankData.bankName} **** ${bankData.accNumber.slice(-4)}`,
                accountHolder: bankData.holder,
            });
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b dark:border-slate-700">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Add New Payment Method</h2>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-md">
                        <button type="button" onClick={() => setMethodType('Credit Card')} className={`flex-1 text-sm py-2 rounded-md font-semibold transition-colors ${methodType === 'Credit Card' ? 'bg-white shadow text-blue-600' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200'}`}>Credit Card</button>
                        <button type="button" onClick={() => setMethodType('Bank Account')} className={`flex-1 text-sm py-2 rounded-md font-semibold transition-colors ${methodType === 'Bank Account' ? 'bg-white shadow text-blue-600' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200'}`}>Bank Account</button>
                    </div>

                    {methodType === 'Credit Card' ? (
                        <div className="space-y-4 pt-4">
                            <InputField label="Cardholder Name" value={cardData.cardholder} onChange={e => setCardData({...cardData, cardholder: e.target.value})} required/>
                            <InputField label="Card Number" value={cardData.number} onChange={e => setCardData({...cardData, number: e.target.value})} placeholder="•••• •••• •••• ••••" required/>
                            <div className="grid grid-cols-2 gap-4">
                                <InputField label="Expiry Date" value={cardData.expiry} onChange={e => setCardData({...cardData, expiry: e.target.value})} placeholder="MM / YY" required/>
                                <InputField label="CVC" value={cardData.cvc} onChange={e => setCardData({...cardData, cvc: e.target.value})} placeholder="123" required/>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 pt-4">
                            <InputField label="Account Holder Name" value={bankData.holder} onChange={e => setBankData({...bankData, holder: e.target.value})} required/>
                            <InputField label="Bank Name" value={bankData.bankName} onChange={e => setBankData({...bankData, bankName: e.target.value})} required/>
                             <div className="grid grid-cols-2 gap-4">
                                <InputField label="Account Number" value={bankData.accNumber} onChange={e => setBankData({...bankData, accNumber: e.target.value})} required/>
                                <InputField label="IFSC Code" value={bankData.ifsc} onChange={e => setBankData({...bankData, ifsc: e.target.value})} required/>
                            </div>
                        </div>
                    )}
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t dark:border-slate-700">
                    <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save Method</button>
                </div>
            </form>
        </div>
    );
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
    <input
        {...props}
        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200"
    />
  </div>
);


export default PaymentMethodsPage;