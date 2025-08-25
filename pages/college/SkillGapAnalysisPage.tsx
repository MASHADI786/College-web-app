import React, { useState, useMemo } from 'react';
import { LightBulbIcon, MagnifyingGlassIcon } from '../../components/icons/Icons';
import { keyMetrics, skillGapData, curriculumSuggestions, SkillGap } from '../../data/skillGap';

// --- Helper Components ---
const StatCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className={`text-3xl font-bold ${color} mt-2`}>{value}</p>
  </div>
);

const SkillGapChart: React.FC<{ data: SkillGap[] }> = ({ data }) => {
  const chartData = [...data].sort((a, b) => b.demand - a.demand).slice(0, 10);
  const maxDemand = Math.max(...chartData.map(d => d.demand));

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
      <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Top 10 In-Demand Skills: Supply vs. Demand</h3>
      <div className="space-y-4">
        {chartData.map(item => (
          <div key={item.skill}>
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{item.skill}</p>
              <div className="text-xs">
                <span className="font-semibold text-blue-600">{item.supply} Students</span> / <span className="font-semibold text-purple-600">{item.demand} Jobs</span>
              </div>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 relative">
              <div className="bg-purple-300 dark:bg-purple-800 h-4 rounded-full" style={{ width: `${(item.demand / maxDemand) * 100}%` }}></div>
              <div className="absolute top-0 left-0 h-4 bg-blue-500 rounded-full" style={{ width: `${(item.supply / maxDemand) * 100}%` }}></div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end space-x-4 text-xs pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
        <span className="flex items-center"><span className="w-2.5 h-2.5 bg-blue-500 rounded-full mr-1.5"></span>Student Supply</span>
        <span className="flex items-center"><span className="w-2.5 h-2.5 bg-purple-300 dark:bg-purple-800 rounded-full mr-1.5"></span>Industry Demand</span>
      </div>
    </div>
  );
};

// --- Main Page Component ---
const SkillGapAnalysisPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredData = useMemo(() => {
        return skillGapData.filter(item =>
            item.skill.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <LightBulbIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Skill Gap Analysis</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Identify skill gaps in your student population to improve curriculum.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Top Student Skill" value={keyMetrics.topStudentSkill} color="text-blue-600 dark:text-blue-400" />
        <StatCard title="Top Demanded Skill" value={keyMetrics.topDemandedSkill} color="text-purple-600 dark:text-purple-400" />
        <StatCard title="Largest Skill Gap" value={keyMetrics.largestGap.skill} color="text-red-600 dark:text-red-400" />
        <StatCard title="Emerging Skill" value={keyMetrics.emergingSkill.skill} color="text-green-600 dark:text-green-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkillGapChart data={skillGapData} />
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">AI-Powered Curriculum Suggestions</h3>
          <ul className="space-y-3">
            {curriculumSuggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start space-x-3">
                <LightBulbIcon className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 dark:text-slate-300">{suggestion}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

       <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
             <div className="relative max-w-sm">
                <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search skills..." className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600" />
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                    <tr>
                        <th className="px-6 py-3">Skill</th>
                        <th className="px-6 py-3">Student Supply</th>
                        <th className="px-6 py-3">Industry Demand</th>
                        <th className="px-6 py-3">Gap (Demand - Supply)</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredData.map(item => (
                        <tr key={item.skill} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{item.skill}</td>
                            <td className="px-6 py-4 text-blue-600 dark:text-blue-400 font-semibold">{item.supply}</td>
                            <td className="px-6 py-4 text-purple-600 dark:text-purple-400 font-semibold">{item.demand}</td>
                            <td className={`px-6 py-4 font-bold ${item.gap > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                {item.gap > 0 ? `+${item.gap}` : item.gap}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalysisPage;
