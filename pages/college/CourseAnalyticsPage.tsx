import React, { useState, useMemo } from 'react';
import { ChartBarIcon, UsersIcon, BookOpenIcon, CheckBadgeIcon, MagnifyingGlassIcon, ChevronUpIcon, ChevronDownIcon } from '../../components/icons/Icons';
import { courseAnalyticsData, overallStats, engagementOverTimeData, CourseAnalytics } from '../../data/courseAnalytics';

type SortKey = 'title' | 'enrolledStudents' | 'averageProgress' | 'averageScore';
type SortDirection = 'asc' | 'desc';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.FC<any> }> = ({ title, value, icon: Icon }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
    <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/50">
        <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
    </div>
    <div>
      <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
      <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  </div>
);

const CourseAnalyticsPage: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'title', direction: 'asc' });

    const sortedAndFilteredData = useMemo(() => {
        let data = [...courseAnalyticsData].filter(course =>
            course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
        );

        data.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });

        return data;
    }, [courseAnalyticsData, searchQuery, sortConfig]);

    const requestSort = (key: SortKey) => {
        let direction: SortDirection = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const SortableHeader: React.FC<{ sortKey: SortKey; children: React.ReactNode }> = ({ sortKey, children }) => {
        const isSorted = sortConfig.key === sortKey;
        return (
            <th scope="col" className="px-6 py-3 cursor-pointer" onClick={() => requestSort(sortKey)}>
                <div className="flex items-center">
                    {children}
                    {isSorted ? (sortConfig.direction === 'asc' ? <ChevronUpIcon className="w-4 h-4 ml-1" /> : <ChevronDownIcon className="w-4 h-4 ml-1" />) : null}
                </div>
            </th>
        );
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center space-x-4">
                <ChartBarIcon className="w-10 h-10 text-slate-500" />
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Course Analytics</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">Analyze student performance and engagement across different courses.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Courses" value={overallStats.totalCourses} icon={BookOpenIcon} />
                <StatCard title="Total Enrollments" value={overallStats.totalEnrollments.toLocaleString()} icon={UsersIcon} />
                <StatCard title="Avg. Completion Rate" value={`${overallStats.avgCompletionRate}%`} icon={CheckBadgeIcon} />
                <StatCard title="Most Popular Course" value={overallStats.mostPopularCourse} icon={ChartBarIcon} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Enrollment by Course</h3>
                    <div className="space-y-3">
                        {courseAnalyticsData.map(course => (
                            <div key={course.id} className="flex items-center text-sm">
                                <span className="w-1/3 truncate pr-2">{course.title}</span>
                                <div className="w-2/3 bg-slate-200 dark:bg-slate-700 rounded-full h-5">
                                    <div className="bg-blue-500 h-5 rounded-full flex items-center justify-end px-2 text-white text-xs font-bold" style={{ width: `${(course.enrolledStudents / overallStats.totalEnrollments) * 200}%` }}>
                                        {course.enrolledStudents}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                     <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Student Engagement Over Time</h3>
                     <div className="h-48">
                        <svg viewBox="0 0 500 150" className="w-full h-full">
                            <path d="M 0,55.5 L 100,44.4 L 200,38.8 L 300,27.7 L 400,16.6 L 500,11.1" fill="none" stroke="#3b82f6" strokeWidth="2" />
                        </svg>
                     </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="relative max-w-sm">
                        <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by course or instructor..."
                            className="w-full p-2 pl-10 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                            <tr>
                                <SortableHeader sortKey="title">Course Title</SortableHeader>
                                <SortableHeader sortKey="enrolledStudents">Enrolled Students</SortableHeader>
                                <SortableHeader sortKey="averageProgress">Avg. Progress</SortableHeader>
                                <SortableHeader sortKey="averageScore">Avg. Score</SortableHeader>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedAndFilteredData.map(course => (
                                <tr key={course.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{course.title}<p className="font-normal text-xs text-slate-500">{course.instructor}</p></td>
                                    <td className="px-6 py-4">{course.enrolledStudents}</td>
                                    <td className="px-6 py-4">{course.averageProgress}%</td>
                                    <td className="px-6 py-4">{course.averageScore}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CourseAnalyticsPage;
