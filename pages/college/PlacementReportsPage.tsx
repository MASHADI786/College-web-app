
import React, { useState, useMemo, useRef } from 'react';
import { ArrowTrendingUpIcon, SearchIcon, DownloadIcon } from '../../components/icons/Icons';
import { placementRecords, departmentPlacements, topRecruiters, PlacementRecord, DepartmentPlacement, TopRecruiter } from '../../data/placements';

declare var jspdf: any;
declare var html2canvas: any;

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const DepartmentChart: React.FC<{ data: DepartmentPlacement[] }> = ({ data }) => {
  const maxPlacements = Math.max(...data.map(d => d.placements));
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
      <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Placements by Department</h3>
      <div className="space-y-4">
        {data.map(d => (
          <div key={d.name} className="flex items-center">
            <span className="w-12 text-sm font-medium text-slate-600 dark:text-slate-400">{d.name}</span>
            <div className="flex-grow bg-slate-200 dark:bg-slate-700 rounded-full h-6">
              <div
                className="bg-blue-500 h-6 rounded-full flex items-center justify-end px-2 text-white text-xs font-bold"
                style={{ width: `${(d.placements / maxPlacements) * 100}%` }}
              >
                {d.placements}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const OutcomeDonutChart: React.FC<{ records: PlacementRecord[] }> = ({ records }) => {
    const outcomes = useMemo(() => {
        const counts = { 'Placed': 0, 'Internship': 0, 'Higher Studies': 0 };
        records.forEach(r => {
            if (r.status in counts) counts[r.status]++;
        });
        return counts;
    }, [records]);

    const total = Object.values(outcomes).reduce((a, b) => a + b, 0);

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
             <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Placement Outcomes</h3>
             <div className="flex justify-center items-center">
                {/* This is a simplified visual representation, not a real SVG chart */}
                <div className="relative w-40 h-40 rounded-full bg-blue-200 flex items-center justify-center">
                    <div className="absolute w-full h-full rounded-full border-[20px] border-green-300 border-l-yellow-300 border-b-yellow-300 transform rotate-45"></div>
                    <div className="w-28 h-28 bg-white dark:bg-slate-800 rounded-full z-10 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold dark:text-white">{total}</span>
                        <span className="text-sm text-slate-500">Students</span>
                    </div>
                </div>
             </div>
             <div className="mt-4 flex justify-center space-x-4 text-sm">
                <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-green-300 mr-2"></span>Placed ({outcomes.Placed})</span>
                <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-300 mr-2"></span>Internship ({outcomes.Internship})</span>
             </div>
        </div>
    );
};

const PlacementReportsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const stats = useMemo(() => {
    const placed = placementRecords.filter(r => r.status === 'Placed');
    const totalStudents = 120; // Assuming total eligible students
    const placementRate = ((placed.length / totalStudents) * 100).toFixed(1);
    const totalSalary = placed.reduce((sum, r) => sum + r.salaryLPA, 0);
    const avgSalary = (totalSalary / placed.length).toFixed(1);
    const highestSalary = Math.max(...placed.map(r => r.salaryLPA));

    return {
      placementRate: `${placementRate}%`,
      avgSalary: `₹${avgSalary} LPA`,
      highestSalary: `₹${highestSalary} LPA`,
      companies: new Set(placementRecords.map(r => r.company)).size,
    };
  }, []);

  const filteredRecords = useMemo(() => {
    return placementRecords
      .filter(r => r.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || r.company.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(r => departmentFilter === 'All' || r.department === departmentFilter);
  }, [searchQuery, departmentFilter]);
  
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
              pdf.save("placement-report.pdf");
          }).finally(() => setIsDownloading(false));
      }
  };

  return (
    <div className="space-y-8" ref={reportRef}>
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <ArrowTrendingUpIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Placement Reports</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Generate and view reports on student placements and career outcomes.</p>
          </div>
        </div>
        <button onClick={handleDownload} disabled={isDownloading} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400">
            <DownloadIcon className="w-5 h-5 mr-2" />
            {isDownloading ? 'Exporting...' : 'Export Report'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Placement Rate" value={stats.placementRate} />
        <StatCard title="Average Package" value={stats.avgSalary} />
        <StatCard title="Highest Package" value={stats.highestSalary} />
        <StatCard title="Companies Visited" value={stats.companies} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2"><DepartmentChart data={departmentPlacements} /></div>
        <div><OutcomeDonutChart records={placementRecords} /></div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by student or company..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
            <select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)} className="p-2 border border-slate-300 rounded-md text-sm bg-white dark:bg-slate-700 dark:border-slate-600">
                <option>All</option>
                <option>Computer Science</option>
                <option>Mechanical</option>
                <option>Electronics</option>
                <option>Civil</option>
            </select>
        </div>
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                    <tr>
                        <th className="px-6 py-3">Student Name</th>
                        <th className="px-6 py-3">Department</th>
                        <th className="px-6 py-3">Company</th>
                        <th className="px-6 py-3">Salary (LPA)</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredRecords.map(r => (
                        <tr key={r.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{r.studentName}</td>
                            <td className="px-6 py-4">{r.department}</td>
                            <td className="px-6 py-4">{r.company}</td>
                            <td className="px-6 py-4 font-semibold text-green-600">₹{r.salaryLPA.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
         </div>
      </div>

    </div>
  );
};

export default PlacementReportsPage;
