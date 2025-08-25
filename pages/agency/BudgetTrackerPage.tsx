import React, { useMemo } from 'react';
import { ScaleIcon } from '../../components/icons/Icons';
import { projectBudgets, getProjectSpending } from '../../data/budgets';

const StatCard: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const BudgetTrackerPage: React.FC = () => {
    const budgetData = useMemo(() => {
        return projectBudgets.map(b => {
            const spending = getProjectSpending(b.projectId);
            const progress = b.budget > 0 ? (spending / b.budget) * 100 : 0;
            let status: 'On Track' | 'At Risk' | 'Over Budget' = 'On Track';
            if (progress > 100) status = 'Over Budget';
            else if (progress > 85) status = 'At Risk';
            
            return {
                ...b,
                spending,
                progress,
                status,
            };
        });
    }, [projectBudgets]);

    const overallStats = useMemo(() => {
        const totalBudget = budgetData.reduce((sum, b) => sum + b.budget, 0);
        const totalSpending = budgetData.reduce((sum, b) => sum + b.spending, 0);
        const remaining = totalBudget - totalSpending;
        const overallProgress = totalBudget > 0 ? (totalSpending / totalBudget) * 100 : 0;
        return { totalBudget, totalSpending, remaining, overallProgress };
    }, [budgetData]);

    const projectSpendingBreakdown = useMemo(() => {
        const colors = ['bg-blue-500', 'bg-purple-500', 'bg-indigo-500', 'bg-pink-500'];
        return budgetData.map((b, i) => ({
            name: b.projectName,
            spending: b.spending,
            color: colors[i % colors.length],
        }));
    }, [budgetData]);

    const getStatusColor = (status: 'On Track' | 'At Risk' | 'Over Budget') => {
        switch (status) {
            case 'On Track': return 'bg-green-100 text-green-800';
            case 'At Risk': return 'bg-yellow-100 text-yellow-800';
            case 'Over Budget': return 'bg-red-100 text-red-800';
        }
    };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <ScaleIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Budget Tracker</h1>
          <p className="text-slate-700 dark:text-slate-400 mt-1">Track project budgets and overall spending on freelancers.</p>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Allocated Budget" value={`₹${overallStats.totalBudget.toLocaleString()}`} />
          <StatCard title="Total Spending" value={`₹${overallStats.totalSpending.toLocaleString()}`} />
          <StatCard title="Remaining Funds" value={`₹${overallStats.remaining.toLocaleString()}`} />
       </div>
       
       <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Overall Budget Usage</h3>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-8">
                    <div className="bg-blue-600 h-8 rounded-full flex items-center justify-center text-white font-bold" style={{ width: `${overallStats.overallProgress}%` }}>
                        {overallStats.overallProgress.toFixed(1)}%
                    </div>
                </div>
            </div>
             <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Spending by Project</h3>
                <div className="flex w-full h-8 rounded-full overflow-hidden">
                    {projectSpendingBreakdown.map(p => (
                        <div key={p.name} title={`${p.name}: ₹${p.spending.toLocaleString()}`} className={`${p.color}`} style={{ width: `${(p.spending / overallStats.totalSpending) * 100}%`}}></div>
                    ))}
                </div>
            </div>
       </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <h2 className="p-4 text-lg font-semibold border-b border-slate-200 dark:border-slate-700">Project Budget Details</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                     <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300"><tr><th className="px-6 py-3 text-left">Project Name</th><th className="px-6 py-3 text-left">Budget</th><th className="px-6 py-3 text-left">Spending</th><th className="px-6 py-3 text-left">Progress</th><th className="px-6 py-3 text-left">Status</th></tr></thead>
                     <tbody>
                        {budgetData.map(b => (
                            <tr key={b.projectId} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{b.projectName}</td>
                                <td className="px-6 py-4">₹{b.budget.toLocaleString()}</td>
                                <td className="px-6 py-4">₹{b.spending.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <div className="w-full bg-slate-200 rounded-full h-2.5"><div className={`h-2.5 rounded-full ${b.status === 'Over Budget' ? 'bg-red-500' : 'bg-blue-600'}`} style={{width: `${Math.min(b.progress, 100)}%`}}></div></div>
                                </td>
                                <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(b.status)}`}>{b.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    </div>
  );
};

export default BudgetTrackerPage;
