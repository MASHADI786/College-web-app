import React, { useRef, useState, useMemo } from 'react';
import { CurrencyDollarIcon, DownloadIcon, SearchIcon } from '../../components/icons/Icons';
import { eventRoiData, overallRoiStats, expenseBreakdown, EventROI } from '../../data/eventROI';

declare var jspdf: any;
declare var html2canvas: any;

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const EventROIReportsPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const reportRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);
    
    const filteredEvents = useMemo(() => {
        return eventRoiData.filter(event =>
            event.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleDownload = () => {
        if (reportRef.current) {
            setIsDownloading(true);
            html2canvas(reportRef.current, { scale: 2 }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = jspdf;
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save("event-roi-report.pdf");
            }).finally(() => setIsDownloading(false));
        }
    };

    const totalExpenses = expenseBreakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-8" ref={reportRef}>
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <CurrencyDollarIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Event ROI Reports</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Measure the return on investment and success of college events.</p>
          </div>
        </div>
        <button onClick={handleDownload} disabled={isDownloading} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400">
            <DownloadIcon className="w-5 h-5 mr-2" />
            {isDownloading ? 'Exporting...' : 'Export Report'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Spending" value={`₹${overallRoiStats.totalSpending.toLocaleString()}`} />
        <StatCard title="Total Revenue" value={`₹${overallRoiStats.totalRevenue.toLocaleString()}`} />
        <StatCard title="Net Profit / Loss" value={`₹${overallRoiStats.netProfit.toLocaleString()}`} />
        <StatCard title="Overall ROI" value={`${overallRoiStats.overallROI}%`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
             <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Cost vs. Revenue by Event</h3>
             <div className="space-y-4">
                {eventRoiData.map(event => (
                    <div key={event.id}>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{event.name}</p>
                        <div className="flex items-center gap-2">
                            <div className="h-6 bg-red-200 dark:bg-red-900/50 rounded-r-md" style={{width: `${(event.totalCost / 250000) * 100}%`}}></div>
                            <div className="h-6 bg-green-200 dark:bg-green-900/50 rounded-l-md" style={{width: `${(event.totalRevenue / 250000) * 100}%`}}></div>
                        </div>
                    </div>
                ))}
             </div>
              <div className="flex justify-end space-x-4 text-xs pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
                <span className="flex items-center"><span className="w-2 h-2 bg-red-200 rounded-full mr-1.5"></span>Cost</span>
                <span className="flex items-center"><span className="w-2 h-2 bg-green-200 rounded-full mr-1.5"></span>Revenue</span>
            </div>
        </div>
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Expense Breakdown</h3>
            <div className="space-y-2">
                {expenseBreakdown.map(item => (
                    <div key={item.category}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-700 dark:text-slate-300">{item.category}</span>
                            <span className="font-medium text-slate-800 dark:text-slate-100">₹{item.amount.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                            <div className={`${item.color} h-2.5 rounded-full`} style={{ width: `${(item.amount / totalExpenses) * 100}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
             <div className="relative max-w-sm">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by event name..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                    <tr>
                        <th className="px-6 py-3">Event Name</th>
                        <th className="px-6 py-3">Date</th>
                        <th className="px-6 py-3">Total Cost</th>
                        <th className="px-6 py-3">Total Revenue</th>
                        <th className="px-6 py-3">Net Profit/Loss</th>
                        <th className="px-6 py-3">ROI</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredEvents.map(event => {
                        const net = event.totalRevenue - event.totalCost;
                        const roi = event.totalCost > 0 ? ((net / event.totalCost) * 100).toFixed(1) : 'N/A';
                        return (
                            <tr key={event.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{event.name}</td>
                                <td className="px-6 py-4">{event.date}</td>
                                <td className="px-6 py-4 text-red-600">₹{event.totalCost.toLocaleString()}</td>
                                <td className="px-6 py-4 text-green-600">₹{event.totalRevenue.toLocaleString()}</td>
                                <td className={`px-6 py-4 font-semibold ${net >= 0 ? 'text-green-600' : 'text-red-600'}`}>₹{net.toLocaleString()}</td>
                                <td className={`px-6 py-4 font-semibold ${net >= 0 ? 'text-green-600' : 'text-red-600'}`}>{roi}%</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default EventROIReportsPage;
