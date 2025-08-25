import React, { useState, useMemo } from 'react';
import { ClockIcon } from '../../components/icons/ClockIcon';
import { SearchIcon } from '../../components/icons/SearchIcon';
import { DownloadIcon } from '../../components/icons/DownloadIcon';
import { ArrowTrendingUpIcon } from '../../components/icons/ArrowTrendingUpIcon';
import { ArrowTrendingDownIcon } from '../../components/icons/ArrowTrendingDownIcon';

// Declare external libraries to TypeScript
declare var jspdf: any;

// --- Type Definitions ---
type TransactionType = 'Income' | 'Expense';

interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  category: string;
  date: string; // YYYY-MM-DD
  amount: number;
}

// --- Initial Data ---
const allTransactions: Transaction[] = [
    { id: '1', type: 'Income', description: 'Payment for Mobile App UI/UX Design', category: 'Client Project', date: '2024-08-15', amount: 15000 },
    { id: '2', type: 'Expense', description: 'Figma Pro Subscription', category: 'Software', date: '2024-08-14', amount: 1200 },
    { id: '3', type: 'Income', description: 'Initial payment for E-commerce Website', category: 'Client Project', date: '2024-08-10', amount: 35000 },
    { id: '4', type: 'Expense', description: 'Co-working Space Rent', category: 'Office', date: '2024-08-01', amount: 8000 },
    { id: '5', type: 'Income', description: 'Consultation Call', category: 'Consulting', date: '2024-07-25', amount: 5000 },
    { id: '6', type: 'Expense', description: 'New Laptop', category: 'Hardware', date: '2024-07-20', amount: 95000 },
    { id: '7', type: 'Income', description: 'Stock Photo Sales', category: 'Passive Income', date: '2024-07-18', amount: 2500 },
    { id: '8', type: 'Expense', description: 'Internet Bill', category: 'Utilities', date: '2024-07-05', amount: 1500 },
    { id: '9', type: 'Income', description: 'Payment for SEO Content Strategy', category: 'Client Project', date: '2024-07-01', amount: 20000 },
    { id: '10', type: 'Expense', description: 'Business Lunch with Client', category: 'Meals', date: '2024-06-28', amount: 2200 },
    { id: '11', type: 'Income', description: 'Udemy Course Payout', category: 'Course Sales', date: '2024-06-15', amount: 18000 },
    { id: '12', type: 'Expense', description: 'Travel to Client Meeting', category: 'Travel', date: '2024-06-10', amount: 3500 },
];

const TransactionHistoryPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState<'All' | TransactionType>('All');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const filteredTransactions = useMemo(() => {
        let transactions = allTransactions.filter(t => {
            const searchMatch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || t.category.toLowerCase().includes(searchQuery.toLowerCase());
            const typeMatch = filterType === 'All' || t.type === filterType;
            return searchMatch && typeMatch;
        });

        if (startDate && endDate) {
            transactions = transactions.filter(t => t.date >= startDate && t.date <= endDate);
        } else if (startDate) {
            transactions = transactions.filter(t => t.date >= startDate);
        } else if (endDate) {
            transactions = transactions.filter(t => t.date <= endDate);
        }
        
        return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    }, [searchQuery, filterType, startDate, endDate]);

    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    const paginatedTransactions = filteredTransactions.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleDownloadPdf = () => {
        const { jsPDF } = jspdf;
        const doc = new jsPDF();
        
        doc.setFontSize(20);
        doc.text("Transaction History", 20, 20);

        doc.setFontSize(10);
        doc.text(`Report Generated: ${new Date().toLocaleDateString()}`, 20, 28);
        doc.text(`Filters: Type=${filterType}, Search="${searchQuery}"`, 20, 33);
        
        let y = 45;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text("Date", 20, y);
        doc.text("Description", 50, y);
        doc.text("Type", 140, y);
        doc.text("Amount", 190, y, { align: 'right' });
        y += 2;
        doc.setLineWidth(0.5);
        doc.line(20, y, 190, y);
        y += 8;
        doc.setFont('helvetica', 'normal');

        filteredTransactions.forEach(t => {
            if (y > 280) { // Page break
                doc.addPage();
                y = 20;
            }
            doc.text(t.date, 20, y);
            const descriptionLines = doc.splitTextToSize(t.description, 85);
            doc.text(descriptionLines, 50, y);
            let lineOffset = (descriptionLines.length - 1) * 4;
            doc.text(t.type, 140, y);
            doc.text(`${t.type === 'Income' ? '+' : '-'}₹${t.amount.toLocaleString()}`, 190, y, { align: 'right' });
            y += 10 + lineOffset;
        });

        doc.save("Transaction-History.pdf");
    };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <ClockIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Transaction History</h1>
            <p className="text-slate-500 mt-1">View a complete history of all your financial transactions.</p>
          </div>
        </div>
        <button onClick={handleDownloadPdf} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
          <DownloadIcon className="w-5 h-5 mr-2" />
          Download Report
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-lg border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
                <label htmlFor="search-transactions" className="text-xs font-semibold text-slate-500 mb-1 block">Search Transactions</label>
                <div className="relative">
                    <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input id="search-transactions" type="text" value={searchQuery} onChange={e => {setSearchQuery(e.target.value); setCurrentPage(1);}} placeholder="Search by description or category..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm" />
                </div>
            </div>
             <div>
                <label htmlFor="filter-type" className="text-xs font-semibold text-slate-500 mb-1 block">Type</label>
                <select id="filter-type" value={filterType} onChange={e => {setFilterType(e.target.value as any); setCurrentPage(1);}} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white">
                    <option>All</option>
                    <option>Income</option>
                    <option>Expense</option>
                </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
                 <div>
                    <label htmlFor="start-date" className="text-xs font-semibold text-slate-500 mb-1 block">Start Date</label>
                    <input id="start-date" type="date" value={startDate} onChange={e => {setStartDate(e.target.value); setCurrentPage(1);}} className="w-full p-2 border border-slate-300 rounded-md text-sm"/>
                </div>
                 <div>
                    <label htmlFor="end-date" className="text-xs font-semibold text-slate-500 mb-1 block">End Date</label>
                    <input id="end-date" type="date" value={endDate} onChange={e => {setEndDate(e.target.value); setCurrentPage(1);}} className="w-full p-2 border border-slate-300 rounded-md text-sm"/>
                </div>
            </div>
        </div>
      </div>
      
      {/* Transaction Table */}
      <div className="bg-white rounded-lg border border-slate-200">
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
                    {paginatedTransactions.map(t => (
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
            {filteredTransactions.length === 0 && (
                <div className="text-center py-16">
                    <h3 className="text-lg font-semibold text-slate-800">No Transactions Found</h3>
                    <p className="mt-1 text-sm text-slate-500">Try adjusting your filters.</p>
                </div>
            )}
        </div>
        {totalPages > 1 && (
            <div className="p-4 border-t border-slate-200 flex justify-between items-center">
                <span className="text-sm text-slate-600">
                    Showing {Math.min(filteredTransactions.length, (currentPage - 1) * itemsPerPage + 1)} to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} results
                </span>
                <div className="flex items-center space-x-1">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-2 text-sm rounded-md hover:bg-slate-100 disabled:opacity-50">Prev</button>
                    {/* Simplified pagination display for many pages */}
                    <span className="text-sm text-slate-500 px-2">Page {currentPage} of {totalPages}</span>
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-2 text-sm rounded-md hover:bg-slate-100 disabled:opacity-50">Next</button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistoryPage;
