import React, { useState, useMemo } from 'react';
import { ArrowsRightLeftIcon } from '../../components/icons/ArrowsRightLeftIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { ArrowTrendingUpIcon } from '../../components/icons/ArrowTrendingUpIcon';
import { ArrowTrendingDownIcon } from '../../components/icons/ArrowTrendingDownIcon';

// --- Type Definitions ---
type TransactionType = 'Income' | 'Expense';

interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  category: string;
  date: string;
  amount: number;
}

// --- Initial Data ---
const initialTransactions: Transaction[] = [
  { id: '1', type: 'Income', description: 'Payment for Mobile App UI/UX Design', category: 'Client Project', date: '2024-08-15', amount: 15000 },
  { id: '2', type: 'Expense', description: 'Figma Pro Subscription', category: 'Software', date: '2024-08-14', amount: 1200 },
  { id: '3', type: 'Income', description: 'Initial payment for E-commerce Website', category: 'Client Project', date: '2024-08-10', amount: 35000 },
  { id: '4', type: 'Expense', description: 'Co-working Space Rent', category: 'Office', date: '2024-08-01', amount: 8000 },
];

// --- Mock Chart Data ---
const monthlyData = [
    { month: 'May', income: 45000, expense: 10000 },
    { month: 'Jun', income: 60000, expense: 12000 },
    { month: 'Jul', income: 55000, expense: 9500 },
    { month: 'Aug', income: 50000, expense: 9200 },
];


const IncomeAndExpensesPage: React.FC = () => {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTransaction, setNewTransaction] = useState({ type: 'Income' as TransactionType, description: '', category: '', date: new Date().toISOString().split('T')[0], amount: '' });

    const { totalIncome, totalExpenses, netProfit, profitMargin } = useMemo(() => {
        const income = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
        const profit = income - expenses;
        const margin = income > 0 ? ((profit / income) * 100).toFixed(1) : '0.0';
        return { totalIncome: income, totalExpenses: expenses, netProfit: profit, profitMargin: margin };
    }, [transactions]);

    const kpiData = [
        { title: "Total Income", value: `₹${totalIncome.toLocaleString()}` },
        { title: "Total Expenses", value: `₹${totalExpenses.toLocaleString()}` },
        { title: "Net Profit", value: `₹${netProfit.toLocaleString()}` },
        { title: "Profit Margin", value: `${profitMargin}%` },
    ];

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setNewTransaction({ type: 'Income', description: '', category: '', date: new Date().toISOString().split('T')[0], amount: '' });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewTransaction(prev => ({ ...prev, [name]: value }));
    };

    const handleAddTransaction = (e: React.FormEvent) => {
        e.preventDefault();
        const newEntry: Transaction = {
            id: Date.now().toString(),
            ...newTransaction,
            amount: parseFloat(newTransaction.amount) || 0
        };
        setTransactions(prev => [newEntry, ...prev]);
        handleCloseModal();
    };


  return (
    <>
        <div className="space-y-8">
        <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
                <ArrowsRightLeftIcon className="w-10 h-10 text-slate-500" />
                <div>
                <h1 className="text-3xl font-bold text-slate-800">Income & Expenses</h1>
                <p className="text-slate-500 mt-1">Track your freelance income and manage business expenses.</p>
                </div>
            </div>
            <button onClick={handleOpenModal} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                <PlusIcon className="w-5 h-5 mr-2" />
                Add Transaction
            </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiData.map(kpi => (
                <div key={kpi.title} className="bg-white p-6 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-2">{kpi.value}</p>
                </div>
            ))}
        </div>

        {/* Chart and Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-200">
                <h3 className="font-semibold text-slate-800 mb-4">Monthly Overview</h3>
                <div className="space-y-4">
                    {monthlyData.map(data => (
                        <div key={data.month} className="text-sm">
                            <p className="font-medium text-slate-600 mb-1">{data.month}</p>
                            <div className="flex items-center space-x-2">
                                <div className="bg-green-200 h-4 rounded" style={{width: `${(data.income / 70000) * 100}%`}}></div>
                                <div className="bg-red-200 h-4 rounded" style={{width: `${(data.expense / 70000) * 100}%`}}></div>
                            </div>
                        </div>
                    ))}
                     <div className="flex justify-end space-x-4 text-xs pt-2">
                        <span className="flex items-center"><span className="w-2 h-2 bg-green-200 rounded-full mr-1.5"></span>Income</span>
                        <span className="flex items-center"><span className="w-2 h-2 bg-red-200 rounded-full mr-1.5"></span>Expense</span>
                    </div>
                </div>
            </div>
            <div className="lg:col-span-3 bg-white rounded-lg border border-slate-200">
                 <h3 className="font-semibold text-slate-800 p-4 border-b border-slate-200">Recent Transactions</h3>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                            <tr>
                                <th className="px-6 py-3">Description</th>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map(t => (
                                <tr key={t.id} className="bg-white border-b hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">
                                        <div className="flex items-center">
                                            {t.type === 'Income' ? <ArrowTrendingUpIcon className="w-5 h-5 text-green-500 mr-3"/> : <ArrowTrendingDownIcon className="w-5 h-5 text-red-500 mr-3"/>}
                                            <div>
                                                {t.description}
                                                <p className="font-normal text-slate-500 text-xs mt-1">{t.category}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{t.date}</td>
                                    <td className={`px-6 py-4 text-right font-semibold ${t.type === 'Income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {t.type === 'Income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>
        </div>

        </div>

        {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                    <form onSubmit={handleAddTransaction}>
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-xl font-semibold text-slate-800">Add New Transaction</h2>
                        </div>
                        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Transaction Type</label>
                                <select name="type" value={newTransaction.type} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                                    <option>Income</option>
                                    <option>Expense</option>
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                <input type="text" name="description" value={newTransaction.description} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                                    <input type="date" name="date" value={newTransaction.date} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                                    <input type="text" name="category" value={newTransaction.category} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" placeholder="e.g., Client Project" required />
                                </div>
                                 <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                                    <input type="number" name="amount" value={newTransaction.amount} onChange={handleInputChange} className="w-full p-2 border border-slate-300 rounded-md text-sm" required />
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-slate-50 flex justify-end space-x-3 rounded-b-lg">
                            <button type="button" onClick={handleCloseModal} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                            <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Add Transaction</button>
                        </div>
                    </form>
                </div>
            </div>
        )}
    </>
  );
};

export default IncomeAndExpensesPage;
