import React, { useState, useMemo, useRef } from 'react';
import { ClockIcon, SearchIcon, DownloadIcon, BanknotesIcon } from '../../components/icons/Icons';
import { initialContracts } from '../../data/contracts';
import { invoicesData } from '../../data/invoices';

declare var jspdf: any;
declare var html2canvas: any;

type Transaction = {
    id: string;
    date: string;
    description: string;
    freelancer: string;
    project: string;
    amount: number;
    type: 'Milestone' | 'Invoice';
};

const PaymentHistoryPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
    const reportRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const allTransactions: Transaction[] = useMemo(() => {
        const milestonePayments = initialContracts
            .flatMap(c => c.milestones.map(m => ({ ...m, contract: c })))
            .filter(m => m.paymentStatus === 'Paid' && m.paymentDate)
            .map(m => ({
                id: `m-${m.id}`,
                date: m.paymentDate!,
                description: m.description,
                freelancer: m.contract.freelancerName,
                project: m.contract.projectTitle,
                amount: m.amount,
                type: 'Milestone' as const,
            }));

        const invoicePayments = invoicesData
            .filter(i => i.status === 'Paid')
            .map(i => ({
                id: `inv-${i.id}`,
                date: i.dueDate, // Assume payment date is due date for simplicity
                description: `Invoice #${i.invoiceNumber}`,
                freelancer: i.clientName, // Assuming freelancer is the client here
                project: i.items[0]?.description || 'Invoice Payment',
                amount: i.items.reduce((sum, item) => sum + item.quantity * item.rate, 0),
                type: 'Invoice' as const,
            }));

        return [...milestonePayments, ...invoicePayments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [initialContracts, invoicesData]);

    const filteredTransactions = useMemo(() => {
        return allTransactions.filter(t => {
            const searchMatch = t.freelancer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                t.project.toLowerCase().includes(searchQuery.toLowerCase());
            const startDateMatch = !dateFilter.start || t.date >= dateFilter.start;
            const endDateMatch = !dateFilter.end || t.date <= dateFilter.end;
            return searchMatch && startDateMatch && endDateMatch;
        });
    }, [allTransactions, searchQuery, dateFilter]);

    const stats = useMemo(() => {
        const totalPaid = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
        const currentMonth = new Date().getMonth();
        const paidThisMonth = filteredTransactions
            .filter(t => new Date(t.date).getMonth() === currentMonth)
            .reduce((sum, t) => sum + t.amount, 0);
        return { totalPaid, paidThisMonth };
    }, [filteredTransactions]);

    const handleDownload = () => {
        const table = document.getElementById('payment-history-table');
        if (table) {
            setIsDownloading(true);
            html2canvas(table, { scale: 2 }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = jspdf;
                const pdf = new jsPDF('l', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                pdf.addImage(imgData, 'PNG', 10, 10, pdfWidth - 20, pdfHeight - 20);
                pdf.save("payment-history.pdf");
            }).finally(() => setIsDownloading(false));
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <ClockIcon className="w-10 h-10 text-slate-500" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Payment History</h1>
                        <p className="text-slate-700 dark:text-slate-400 mt-1">View a complete history of all payments made to freelancers.</p>
                    </div>
                </div>
                <button onClick={handleDownload} disabled={isDownloading} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400">
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    {isDownloading ? 'Exporting...' : 'Export Report'}
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard title="Total Payouts (Filtered)" value={`₹${stats.totalPaid.toLocaleString()}`} />
                <StatCard title="Paid This Month (Filtered)" value={`₹${stats.paidThisMonth.toLocaleString()}`} />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700" ref={reportRef}>
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4">
                     <div className="relative flex-grow">
                        <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by freelancer or project..." className="w-full p-2 pl-10 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="date" value={dateFilter.start} onChange={e => setDateFilter({...dateFilter, start: e.target.value})} className="p-2 border rounded dark:bg-slate-700 dark:border-slate-600"/>
                        <span>to</span>
                        <input type="date" value={dateFilter.end} onChange={e => setDateFilter({...dateFilter, end: e.target.value})} className="p-2 border rounded dark:bg-slate-700 dark:border-slate-600"/>
                    </div>
                </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm" id="payment-history-table">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th className="px-6 py-3 text-left">Date</th>
                                <th className="px-6 py-3 text-left">Freelancer</th>
                                <th className="px-6 py-3 text-left">Description</th>
                                <th className="px-6 py-3 text-left">Type</th>
                                <th className="px-6 py-3 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredTransactions.map(t => (
                                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                    <td className="px-6 py-4">{t.date}</td>
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{t.freelancer}</td>
                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{t.project}: <span className="italic">"{t.description}"</span></td>
                                    <td className="px-6 py-4"><span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-600 text-slate-800 dark:text-slate-200">{t.type}</span></td>
                                    <td className="px-6 py-4 font-semibold text-right text-green-600">₹{t.amount.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {filteredTransactions.length === 0 && <div className="p-16 text-center text-slate-500">No transactions found for the selected filters.</div>}
                 </div>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

export default PaymentHistoryPage;
