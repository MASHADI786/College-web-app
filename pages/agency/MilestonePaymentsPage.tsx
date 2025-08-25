import React, { useState, useMemo } from 'react';
import { CreditCardIcon, BanknotesIcon, CalendarIcon, CheckCircleIcon } from '../../components/icons/Icons';
import { initialContracts, Contract, Milestone } from '../../data/contracts';
import { savedPaymentMethods, PaymentMethod } from '../../data/payments';

// --- Helper Components ---
const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

type MilestoneInfo = {
    contractId: string;
    milestoneId: string;
    freelancerName: string;
    projectTitle: string;
    amount: number;
    description: string;
};

// --- Main Page Component ---
const MilestonePaymentsPage: React.FC = () => {
    const [contracts, setContracts] = useState<Contract[]>(initialContracts);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMilestone, setSelectedMilestone] = useState<MilestoneInfo | null>(null);

    const { paymentQueue, paymentHistory } = useMemo(() => {
        const queue: MilestoneInfo[] = [];
        const history: (MilestoneInfo & { paymentDate: string })[] = [];

        contracts.forEach(contract => {
            contract.milestones.forEach(milestone => {
                if (milestone.status === 'Approved') {
                    const info = {
                        contractId: contract.id,
                        milestoneId: milestone.id,
                        freelancerName: contract.freelancerName,
                        projectTitle: contract.projectTitle,
                        amount: milestone.amount,
                        description: milestone.description,
                    };
                    if (milestone.paymentStatus === 'Paid' && milestone.paymentDate) {
                        history.push({ ...info, paymentDate: milestone.paymentDate });
                    } else {
                        queue.push(info);
                    }
                }
            });
        });
        
        history.sort((a,b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime());
        return { paymentQueue: queue, paymentHistory: history };
    }, [contracts]);

    const stats = useMemo(() => {
        const totalPending = paymentQueue.reduce((sum, item) => sum + item.amount, 0);
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        const paidThisMonth = paymentHistory
            .filter(item => {
                const paymentDate = new Date(item.paymentDate);
                return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
            })
            .reduce((sum, item) => sum + item.amount, 0);

        return {
            totalPending: `₹${totalPending.toLocaleString()}`,
            milestonesAwaiting: paymentQueue.length,
            paidThisMonth: `₹${paidThisMonth.toLocaleString()}`,
        };
    }, [paymentQueue, paymentHistory]);
    
    const handlePayClick = (milestoneInfo: MilestoneInfo) => {
        setSelectedMilestone(milestoneInfo);
        setIsModalOpen(true);
    };

    const handleConfirmPayment = () => {
        if (!selectedMilestone) return;

        setContracts(prev => prev.map(contract => {
            if (contract.id === selectedMilestone.contractId) {
                return {
                    ...contract,
                    milestones: contract.milestones.map(m => 
                        m.id === selectedMilestone.milestoneId 
                        ? { ...m, paymentStatus: 'Paid', paymentDate: new Date().toISOString().split('T')[0] }
                        : m
                    )
                };
            }
            return contract;
        }));
        setIsModalOpen(false);
        setSelectedMilestone(null);
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex items-center space-x-4">
                    <CreditCardIcon className="w-10 h-10 text-slate-500" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Milestone Payments</h1>
                        <p className="text-slate-700 dark:text-slate-400 mt-1">Set up, approve, and track milestone-based payments for freelancers.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard title="Total Pending Payouts" value={stats.totalPending} />
                    <StatCard title="Milestones Awaiting Payment" value={stats.milestonesAwaiting} />
                    <StatCard title="Paid this Month" value={stats.paidThisMonth} />
                </div>

                {/* Payment Queue */}
                <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="p-4 text-lg font-semibold border-b border-slate-200 dark:border-slate-700">Payment Queue</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                             <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300"><tr><th className="px-6 py-3">Freelancer / Project</th><th className="px-6 py-3">Milestone</th><th className="px-6 py-3">Amount</th><th className="px-6 py-3"></th></tr></thead>
                             <tbody>
                                {paymentQueue.map(item => (
                                    <tr key={item.milestoneId} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                        <td className="px-6 py-4"><p className="font-medium text-slate-900 dark:text-white">{item.freelancerName}</p><p className="text-xs">{item.projectTitle}</p></td>
                                        <td className="px-6 py-4">{item.description}</td>
                                        <td className="px-6 py-4 font-semibold text-green-600">₹{item.amount.toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right"><button onClick={() => handlePayClick(item)} className="bg-blue-600 text-white font-semibold text-xs py-1 px-3 rounded-md hover:bg-blue-700">Pay Now</button></td>
                                    </tr>
                                ))}
                                {paymentQueue.length === 0 && <tr><td colSpan={4} className="p-16 text-center text-slate-500">No payments are currently due.</td></tr>}
                             </tbody>
                        </table>
                    </div>
                </div>

                {/* Payment History */}
                <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="p-4 text-lg font-semibold border-b border-slate-200 dark:border-slate-700">Payment History</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300"><tr><th className="px-6 py-3">Freelancer / Project</th><th className="px-6 py-3">Milestone</th><th className="px-6 py-3">Amount</th><th className="px-6 py-3">Payment Date</th></tr></thead>
                             <tbody>
                                {paymentHistory.map(item => (
                                    <tr key={item.milestoneId} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                        <td className="px-6 py-4"><p className="font-medium text-slate-900 dark:text-white">{item.freelancerName}</p><p className="text-xs">{item.projectTitle}</p></td>
                                        <td className="px-6 py-4">{item.description}</td>
                                        <td className="px-6 py-4 font-semibold">₹{item.amount.toLocaleString()}</td>
                                        <td className="px-6 py-4">{item.paymentDate}</td>
                                    </tr>
                                ))}
                                {paymentHistory.length === 0 && <tr><td colSpan={4} className="p-16 text-center text-slate-500">No payment history found.</td></tr>}
                             </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {isModalOpen && selectedMilestone && (
                <PaymentModal milestone={selectedMilestone} onConfirm={handleConfirmPayment} onCancel={() => setIsModalOpen(false)} />
            )}
        </>
    );
};

const PaymentModal: React.FC<{
    milestone: MilestoneInfo;
    onConfirm: () => void;
    onCancel: () => void;
}> = ({ milestone, onConfirm, onCancel }) => {
    const [selectedMethodId, setSelectedMethodId] = useState(savedPaymentMethods.find(m => m.isDefault)?.id || savedPaymentMethods[0].id);
    const [isProcessing, setIsProcessing] = useState(false);
    
    const handlePayment = () => {
        setIsProcessing(true);
        setTimeout(() => {
            onConfirm();
            setIsProcessing(false);
        }, 1500); // Simulate network delay
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b dark:border-slate-700">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Confirm Payment</h2>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">You are about to pay</p>
                        <p className="text-4xl font-bold text-slate-800 dark:text-white">₹{milestone.amount.toLocaleString()}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">to <span className="font-semibold">{milestone.freelancerName}</span> for milestone: "{milestone.description}"</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Payment Method</label>
                        <div className="space-y-2">
                            {savedPaymentMethods.map(method => (
                                <label key={method.id} className={`flex items-center p-3 border rounded-md cursor-pointer ${selectedMethodId === method.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50' : 'border-slate-300 dark:border-slate-600'}`}>
                                    <input type="radio" name="paymentMethod" value={method.id} checked={selectedMethodId === method.id} onChange={() => setSelectedMethodId(method.id)} className="form-radio h-4 w-4 text-blue-600"/>
                                    <span className="ml-3 flex items-center">
                                        {method.type === 'Bank Account' ? <BanknotesIcon className="w-5 h-5 mr-2"/> : <CreditCardIcon className="w-5 h-5 mr-2"/>}
                                        {method.details}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t dark:border-slate-700">
                    <button onClick={onCancel} disabled={isProcessing} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                    <button onClick={handlePayment} disabled={isProcessing} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md w-36">
                        {isProcessing ? 'Processing...' : `Pay ₹${milestone.amount.toLocaleString()}`}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default MilestonePaymentsPage;
