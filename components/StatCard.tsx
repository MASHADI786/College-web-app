
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  currency?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, currency }) => {
  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
      <h3 className="text-sm font-medium text-black dark:text-slate-400">{title}</h3>
      <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">
        {currency && <span className="text-3xl font-bold text-blue-400 dark:text-blue-500">{currency}</span>}
        {value}
      </p>
    </div>
  );
};

export default StatCard;
