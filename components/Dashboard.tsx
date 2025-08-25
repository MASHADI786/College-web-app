

import React, { useState } from 'react';
import StatCard from './StatCard';
import { Role } from '../App';
import { ChevronLeftIcon, ChevronRightIcon, UsersIcon, ClockIcon, DocumentCheckIcon } from './icons/Icons';
import { agencyDashboardData } from '../data/agency';

interface Stat {
    title: string;
    value: string;
    currency?: string;
}

interface DashboardData {
    userName: string;
    welcomeMessage: string;
    stats: Stat[];
}

const dashboardData: Record<Role, DashboardData> = {
  'Student / Freelancer': {
    userName: 'Aditya',
    welcomeMessage: "Here's your overview for today.",
    stats: [
      { title: 'Active Courses', value: '5' },
      { title: 'Ongoing Contracts', value: '2' },
      { title: 'Earnings (Aug)', value: '12,500', currency: '₹' },
      { title: 'Pending Tasks', value: '8' },
    ],
  },
  'College Admin': {
    userName: 'Admin',
    welcomeMessage: "Here's your college's overview for today.",
    stats: [
      { title: 'Upcoming Events', value: '4' },
      { title: 'Student Engagement', value: '82%' },
      { title: 'New Announcements', value: '2' },
      { title: 'Industry Partners', value: '25' },
    ],
  },
  'Agency Partner': {
    userName: 'Partner',
    welcomeMessage: "Here's your agency's overview for today.",
    stats: [
      { title: 'Active Projects', value: '12' },
      { title: 'New Applicants', value: '45' },
      { title: 'Pending Payments', value: '85,000', currency: '₹' },
      { title: 'Contracts Ending Soon', value: '3' },
    ],
  },
};

interface DashboardProps {
    selectedRole: Role;
}

const MoreIcon: React.FC = () => (
  <svg className="w-5 h-5 text-black dark:text-slate-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
  </svg>
);

const MaleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="7" r="4" />
    <path d="M12 13c-2.76 0-5 2.24-5 5v5h10v-5c0-2.76-2.24-5-5-5z" />
  </svg>
);

const FemaleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="7" r="4" />
    <path d="M17.5 22h-11L12 12l5.5 10z" />
  </svg>
);

const SchoolStatCard: React.FC<{title: string, value: string, color: string}> = ({ title, value, color }) => {
    const colors: {[key: string]: string} = {
        violet: 'bg-violet-100 text-violet-900',
        yellow: 'bg-yellow-100 text-yellow-900',
        purple: 'bg-purple-100 text-purple-900',
        amber: 'bg-amber-100 text-amber-900'
    }
    return (
        <div className={`p-4 rounded-xl ${colors[color]} dark:bg-slate-800`}>
            <div className="flex justify-between items-center mb-2">
                <div className="text-xs bg-white/60 px-2 py-0.5 rounded-full font-semibold dark:bg-slate-700/50 dark:text-slate-200">2024/25</div>
                <button><MoreIcon /></button>
            </div>
            <p className="text-3xl font-bold dark:text-white">{value}</p>
            <p className="text-sm font-medium opacity-80 dark:text-slate-300">{title}</p>
        </div>
    );
};

const StudentsChart = () => {
    const boysPercent = 55;
    const girlsPercent = 45;
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const boysStrokeDashoffset = circumference - (boysPercent / 100) * circumference;
    
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex justify-between items-center">
                <h3 className="font-bold text-black dark:text-slate-100">Students</h3>
                <button><MoreIcon /></button>
            </div>
            <div className="flex justify-center items-center my-4 relative h-48">
                <svg className="w-48 h-48" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#f1f5f9" className="dark:stroke-slate-700" strokeWidth="12" />
                    <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#a5b4fc" strokeWidth="12" strokeDasharray={circumference} strokeDashoffset={0} transform="rotate(-90 50 50)" />
                    <circle cx="50" cy="50" r={radius} fill="transparent" stroke="#fcd34d" strokeWidth="12" strokeDasharray={circumference} strokeDashoffset={boysStrokeDashoffset} transform="rotate(-90 50 50)" strokeLinecap="round" />
                </svg>
                <div className="absolute flex items-center justify-center text-white">
                    <MaleIcon className="w-8 h-8 text-sky-400" />
                    <FemaleIcon className="w-8 h-8 text-yellow-400" />
                </div>
            </div>
            <div className="flex justify-around text-center">
                <div>
                    <div className="flex items-center justify-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-sky-300"></span>
                        <p className="font-bold text-black dark:text-slate-100">1,234</p>
                    </div>
                    <p className="text-sm text-black dark:text-slate-400">Boys (55%)</p>
                </div>
                 <div>
                    <div className="flex items-center justify-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-yellow-300"></span>
                        <p className="font-bold text-black dark:text-slate-100">1,134</p>
                    </div>
                    <p className="text-sm text-black dark:text-slate-400">Girls (45%)</p>
                </div>
            </div>
        </div>
    );
};

const AttendanceChart = () => {
    const data = [
        { day: 'Mon', present: 60, absent: 50 },
        { day: 'Tue', present: 72, absent: 65 },
        { day: 'Wed', present: 95, absent: 78 },
        { day: 'Thu', present: 68, absent: 70 },
        { day: 'Fri', present: 62, absent: 53 },
    ];
    const maxVal = 100;

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex justify-between items-center">
                <h3 className="font-bold text-black dark:text-slate-100">Attendance</h3>
                <button><MoreIcon /></button>
            </div>
            <div className="flex items-center gap-4 text-xs mt-2 text-black dark:text-slate-400">
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-300"></span>present</div>
                <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-300"></span>absent</div>
            </div>
            <div className="mt-4 h-40 flex items-end justify-around gap-2">
               {data.map(d => (
                   <div key={d.day} className="flex flex-col items-center gap-2 h-full">
                       <div className="flex items-end h-full gap-1.5">
                           <div className="w-4 bg-yellow-300 rounded-t-md" style={{height: `${(d.present/maxVal)*100}%`}}></div>
                           <div className="w-4 bg-sky-300 rounded-t-md" style={{height: `${(d.absent/maxVal)*100}%`}}></div>
                       </div>
                       <p className="text-xs text-black dark:text-slate-400">{d.day}</p>
                   </div>
               ))}
            </div>
        </div>
    );
};

const FinanceChart = () => {
  const data = [
    { name: 'Jan', income: 2700, expense: 2500 }, { name: 'Feb', income: 3200, expense: 2200 },
    { name: 'Mar', income: 3000, expense: 2800 }, { name: 'Apr', income: 3500, expense: 2600 },
    { name: 'May', income: 3100, expense: 2900 }, { name: 'Jun', income: 3600, expense: 2700 },
    { name: 'Jul', income: 3400, expense: 3100 }, { name: 'Aug', income: 3800, expense: 2900 },
  ];

  const createPath = (dataKey: 'income' | 'expense') => {
    const width = 500;
    const height = 150;
    const min = 2000;
    const max = 4000;

    let path = `M 0,${height - ((data[0][dataKey] - min) / (max - min)) * height}`;
    data.forEach((point, i) => {
      if (i === 0) return;
      const x = (i / (data.length - 1)) * width;
      const y = height - ((point[dataKey] - min) / (max - min)) * height;
      path += ` L ${x},${y}`;
    });
    return path;
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-black dark:text-slate-100">Finance</h3>
        <button><MoreIcon /></button>
      </div>
       <div className="flex items-center gap-4 text-xs mt-2 text-black dark:text-slate-400">
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded-full bg-sky-400"></span>income</div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded-full bg-purple-400"></span>expense</div>
        </div>
      <div className="mt-4">
        <svg viewBox="0 0 500 150" className="w-full h-48">
          <path d={createPath('income')} fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d={createPath('expense')} fill="none" stroke="#c084fc" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
};

const Calendar = () => {
    const [date, setDate] = useState(new Date(2024, 7, 18)); // Aug 18, 2024

    const changeMonth = (amount: number) => {
        const newDate = new Date(date);
        newDate.setMonth(date.getMonth() + amount);
        setDate(newDate);
    };

    const year = date.getFullYear();
    const month = date.getMonth();
    const today = new Date();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const weekdays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-300"><ChevronLeftIcon className="w-5 h-5" /></button>
                <h3 className="font-bold text-black dark:text-slate-100">{date.toLocaleString('default', { month: 'long' })} {year}</h3>
                <button onClick={() => changeMonth(1)} className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-300"><ChevronRightIcon className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center text-xs text-black dark:text-slate-400 font-semibold">
                {weekdays.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2 mt-2 text-center text-sm dark:text-slate-300">
                {Array.from({length: (firstDay === 0 ? 6 : firstDay - 1)}).map((_, i) => <div key={`empty-${i}`}></div>)}
                {Array.from({length: daysInMonth}).map((_, i) => {
                    const day = i + 1;
                    const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                    const isWeekend = new Date(year, month, day).getDay() % 6 === 0;
                    return (
                        <div key={day} className={`p-1 rounded-md ${isToday ? 'bg-sky-400 text-white' : ''} ${isWeekend && !isToday ? 'text-red-500' : ''}`}>
                            {day}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const EventsList = () => {
    const events = [
        { title: 'Summer Camp Trip', description: 'Outdoor activities and games for all students.', time: '12:00 PM - 2:00 PM' },
        { title: 'Music Concert', description: 'Classic music concert for all students and teachers.', time: '12:00 PM - 3:00 PM' },
        { title: 'Science Fair', description: 'Traditional science festival for all students.', time: '2:00 PM - 4:00 PM' },
    ];
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-black dark:text-slate-100">Events</h3>
                <button><MoreIcon /></button>
            </div>
            <div className="space-y-3">
                {events.map(event => (
                    <div key={event.title} className="p-3 bg-slate-50 rounded-lg dark:bg-slate-700/50">
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-sm text-black dark:text-slate-200">{event.title}</h4>
                            <p className="text-xs text-black dark:text-slate-400 flex-shrink-0 ml-2">{event.time}</p>
                        </div>
                        <p className="text-xs text-black dark:text-slate-400">{event.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AnnouncementsList = () => {
    const announcements = [
        { title: 'About 4A Math Test', date: '2025-01-02', text: 'The Math test scheduled for 2nd January has been cancelled. A new date will be announced soon.' },
    ];
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-black dark:text-slate-100">Announcements</h3>
                <button className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">View All</button>
            </div>
            <div className="space-y-3">
                {announcements.map(ann => (
                    <div key={ann.title} className="p-3 bg-slate-50 rounded-lg dark:bg-slate-700/50">
                        <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-sm text-black dark:text-slate-200">{ann.title}</h4>
                            <p className="text-xs text-black dark:text-slate-400 flex-shrink-0 ml-2">{ann.date}</p>
                        </div>
                        <p className="text-xs text-black dark:text-slate-400">{ann.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CollegeAdminDashboard = () => {
  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold text-black dark:text-slate-100">Dashboard</h1>
        <p className="text-black dark:text-slate-400 mt-1">Welcome back, Admin! Here's your college's overview for today.</p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-1 gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <SchoolStatCard title="Students" value="1,218" color="violet" />
            <SchoolStatCard title="Teachers" value="124" color="yellow" />
            <SchoolStatCard title="Parents" value="960" color="purple" />
            <SchoolStatCard title="Staffs" value="30" color="yellow" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StudentsChart />
            <AttendanceChart />
          </div>
          <FinanceChart />
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Calendar />
          <EventsList />
          <AnnouncementsList />
        </div>
      </div>
    </div>
  );
};

const AgencyPartnerDashboard: React.FC = () => {
    const { stats, recentApplicants, applicantFunnel, contractsEndingSoon, projects } = agencyDashboardData;
    
    // Project status breakdown
    const projectStatusCounts = projects.reduce((acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-black dark:text-slate-100">Dashboard</h1>
                <p className="text-black dark:text-slate-400 mt-1">Welcome back, Partner! Here's your agency's overview for today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Active Projects" value={String(stats.activeProjects)} />
                <StatCard title="New Applicants" value={String(stats.newApplicants)} />
                <StatCard title="Pending Payments" value={stats.pendingPayments.toLocaleString()} currency="₹" />
                <StatCard title="Contracts Ending Soon" value={String(stats.contractsEndingSoon)} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-black dark:text-slate-100 mb-4">Applicant Funnel</h3>
                    <div className="space-y-4">
                        {applicantFunnel.map(stage => {
                            const maxCount = Math.max(...applicantFunnel.map(s => s.count), 1);
                            const percentage = (stage.count / maxCount) * 100;
                            return (
                                <div key={stage.stage} className="flex items-center text-sm">
                                    <span className="w-28 text-black dark:text-slate-400 flex-shrink-0">{stage.stage}</span>
                                    <div className="flex-grow bg-slate-200 dark:bg-slate-700 rounded-full h-6">
                                        <div 
                                            className="bg-blue-500 h-6 rounded-full flex items-center justify-end px-2 text-white font-bold text-xs"
                                            style={{ width: `${percentage}%`}}
                                        >
                                            {stage.count}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-black dark:text-slate-100 mb-4 flex items-center"><UsersIcon className="w-5 h-5 mr-2 text-slate-400"/>Recent Applicants</h3>
                    <ul className="space-y-4">
                        {recentApplicants.map(applicant => (
                            <li key={applicant.id} className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center font-bold text-black dark:text-slate-300 flex-shrink-0">
                                    {applicant.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-black dark:text-slate-200">{applicant.name}</p>
                                    <p className="text-xs text-black dark:text-slate-400">{applicant.role}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-black dark:text-slate-100 mb-4 flex items-center"><DocumentCheckIcon className="w-5 h-5 mr-2 text-slate-400"/>Project Status</h3>
                    <div className="flex justify-center my-4">
                        {/* Simplified Donut Chart */}
                        <div className="relative w-40 h-40 rounded-full bg-blue-200 flex items-center justify-center">
                            <div className="absolute w-full h-full rounded-full border-[20px] border-green-300 border-l-yellow-300 border-b-yellow-300 transform rotate-45"></div>
                             <div className="w-28 h-28 bg-white dark:bg-slate-800 rounded-full z-10 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold dark:text-white">{projects.length}</span>
                                <span className="text-sm text-black">Total</span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2 text-sm">
                        {Object.entries(projectStatusCounts).map(([status, count]) => (
                            <div key={status} className="flex justify-between">
                                <span className="flex items-center"><span className={`w-2.5 h-2.5 rounded-full mr-2 ${status === 'Active' ? 'bg-blue-400' : status === 'Completed' ? 'bg-green-400' : 'bg-yellow-400'}`}></span>{status}</span>
                                <span className="font-semibold dark:text-slate-200">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                     <h3 className="font-bold text-black dark:text-slate-100 mb-4 flex items-center"><ClockIcon className="w-5 h-5 mr-2 text-slate-400"/>Contracts Ending Soon</h3>
                     <ul className="space-y-3">
                         {contractsEndingSoon.map(contract => (
                            <li key={contract.id} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-sm text-black dark:text-slate-200">{contract.title}</p>
                                    <p className="text-xs text-black dark:text-slate-400">Freelancer: {contract.freelancer}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-500">{contract.daysLeft}</p>
                                    <p className="text-xs text-black dark:text-slate-400">days left</p>
                                </div>
                            </li>
                         ))}
                     </ul>
                </div>
            </div>
        </div>
    );
};


const DashboardPage: React.FC<DashboardProps> = ({ selectedRole }) => {
  if (selectedRole === 'College Admin') {
    return <CollegeAdminDashboard />;
  }

  if (selectedRole === 'Agency Partner') {
    return <AgencyPartnerDashboard />;
  }

  const { userName, welcomeMessage, stats } = dashboardData[selectedRole];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black dark:text-slate-100">Dashboard</h1>
        <p className="text-black dark:text-slate-400 mt-1">Welcome back, {userName}! {welcomeMessage}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
            <StatCard key={stat.title} title={stat.title} value={stat.value} currency={stat.currency} />
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-black dark:text-slate-100">Main Content Area</h2>
        <p className="text-black dark:text-slate-400 mt-2 text-sm">
          This is where the main content for the selected page (e.g., My Learning, Event Management, Talent Acquisition) will be displayed. The layout is fully responsive and will adapt to different screen sizes.
        </p>
      </div>
    </div>
  );
};

export default DashboardPage;
