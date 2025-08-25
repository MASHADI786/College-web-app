import React from 'react';
import { ChartBarIcon, CheckBadgeIcon, DocumentPlusIcon, BriefcaseIcon, ArrowTrendingUpIcon } from '../../components/icons/Icons';


// A simple donut chart component
const DonutChart: React.FC<{ progress: number; size: number; strokeWidth: number }> = ({ progress, size, strokeWidth }) => {
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="text-slate-200"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
        />
        <circle
          className="text-blue-600"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
          style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl font-bold text-slate-700">{progress}%</span>
      </div>
    </div>
  );
};


const AnalyticsPage: React.FC = () => {

  const overallProgress = 68;
  const skillsVerified = 12;
  const resumeCompletion = 85;
  const projectSuccessRate = 92;

  const courseProgress = [
    { title: 'Advanced React Patterns', progress: 75 },
    { title: 'Node.js Masterclass', progress: 40 },
    { title: 'UI/UX Design Fundamentals', progress: 95 },
    { title: 'Data Structures in Python', progress: 20 },
    { title: 'TypeScript for Professionals', progress: 88 },
  ];

  const recentAssessments = [
    { skill: 'React Query', date: 'Aug 15, 2024' },
    { skill: 'Tailwind CSS', date: 'Aug 12, 2024' },
    { skill: 'Figma Prototyping', date: 'Aug 05, 2024' },
  ];

  const kpiData = [
    { title: "Skills Verified", value: skillsVerified, icon: CheckBadgeIcon, color: "text-green-600", bgColor: "bg-green-100" },
    { title: "Resume Completion", value: `${resumeCompletion}%`, icon: DocumentPlusIcon, color: "text-indigo-600", bgColor: "bg-indigo-100" },
    { title: "Active Projects", value: "3", icon: BriefcaseIcon, color: "text-amber-600", bgColor: "bg-amber-100" },
    { title: "Project Success Rate", value: `${projectSuccessRate}%`, icon: ArrowTrendingUpIcon, color: "text-pink-600", bgColor: "bg-pink-100" },
  ];

  return (
    <div className="space-y-8">
       <div className="flex items-center space-x-4">
        <ChartBarIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Analytics</h1>
          <p className="text-slate-700 mt-1">Visualize your learning progress, course performance, and earnings.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map(kpi => (
          <div key={kpi.title} className="bg-white p-6 rounded-lg border border-slate-200 flex items-center space-x-4">
            <div className={`p-3 rounded-full ${kpi.bgColor}`}>
              <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{kpi.title}</p>
              <p className="text-2xl font-bold text-slate-800">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics Content */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Section - Overall Progress & Assessments */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-lg border border-slate-200 text-center">
                 <h2 className="text-lg font-semibold text-slate-800 mb-4">Overall Learning Progress</h2>
                 <div className="flex justify-center">
                    <DonutChart progress={overallProgress} size={200} strokeWidth={20} />
                 </div>
            </div>
            <div className="bg-white p-6 rounded-lg border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Skill Assessments</h2>
                <ul className="space-y-3">
                    {recentAssessments.map(assessment => (
                        <li key={assessment.skill} className="flex items-center justify-between">
                            <div className="flex items-center">
                                <CheckBadgeIcon className="w-5 h-5 text-green-500 mr-3" />
                                <span className="font-medium text-slate-700 text-sm">{assessment.skill}</span>
                            </div>
                            <span className="text-xs text-slate-400">{assessment.date}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Right Section - Course Progress */}
        <div className="lg:col-span-3 bg-white p-6 rounded-lg border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Course Progress Breakdown</h2>
          <div className="space-y-5">
            {courseProgress.map(course => (
              <div key={course.title}>
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-medium text-slate-700">{course.title}</p>
                  <p className="text-sm font-semibold text-blue-600">{course.progress}%</p>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;