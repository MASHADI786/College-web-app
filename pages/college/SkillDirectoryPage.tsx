import React, { useState, useMemo } from 'react';
import { BookOpenIcon, MagnifyingGlassIcon, AcademicCapIcon, BriefcaseIcon, CodeBracketIcon, IdentificationIcon, ChevronUpIcon, ChevronDownIcon } from '../../components/icons/Icons';
import { portfoliosData, Portfolio } from '../../data/portfolios';

type SortKey = 'name' | 'studentId' | 'skills';
type SortDirection = 'asc' | 'desc';

// --- Main Page Component ---
const SkillDirectoryPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingPortfolio, setViewingPortfolio] = useState<Portfolio | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'name', direction: 'asc' });

  const allSkills = useMemo(() => {
    const skillSet = new Set<string>();
    portfoliosData.forEach(p => p.skills.forEach(s => skillSet.add(s)));
    return Array.from(skillSet).sort();
  }, []);

  const filteredPortfolios = useMemo(() => {
    let sortedPortfolios = [...portfoliosData];

    // Sorting
    sortedPortfolios.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      if (sortConfig.key === 'skills') {
        aValue = a.skills.length;
        bValue = b.skills.length;
      } else {
        aValue = a[sortConfig.key];
        bValue = b[sortConfig.key];
      }
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    // Filtering
    return sortedPortfolios
      .filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.studentId.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(p => selectedSkills.length === 0 || selectedSkills.every(skill => p.skills.includes(skill)));
  }, [searchQuery, selectedSkills, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };
  
  const handleViewPortfolio = (portfolio: Portfolio) => {
    setViewingPortfolio(portfolio);
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
    setViewingPortfolio(null);
  }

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
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <BookOpenIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Skill Directory</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Search and filter students based on their skills and achievements.</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="relative">
                <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                    type="text" 
                    value={searchQuery} 
                    onChange={e => setSearchQuery(e.target.value)} 
                    placeholder="Search by student name or ID..." 
                    className="w-full p-2 pl-10 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" 
                />
            </div>
            <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2 block">Filter by Skills:</label>
                <div className="flex flex-wrap gap-2">
                    {allSkills.map(skill => (
                        <button key={skill} onClick={() => handleSkillToggle(skill)} className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${selectedSkills.includes(skill) ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-500'}`}>
                            {skill}
                        </button>
                    ))}
                    {selectedSkills.length > 0 && <button onClick={() => setSelectedSkills([])} className="text-xs text-red-500 hover:underline">Clear</button>}
                </div>
            </div>
        </div>
        
        {/* Student Table */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                    <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                        <tr>
                            <SortableHeader sortKey="name">Student Name</SortableHeader>
                            <SortableHeader sortKey="studentId">Student ID</SortableHeader>
                            <SortableHeader sortKey="skills">Skills</SortableHeader>
                            <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPortfolios.map(p => (
                            <tr key={p.studentId} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{p.name}</td>
                                <td className="px-6 py-4">{p.studentId}</td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1">
                                        {p.skills.map(skill => <span key={skill} className={`text-xs font-medium px-2 py-0.5 rounded-full ${selectedSkills.includes(skill) ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>{skill}</span>)}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => handleViewPortfolio(p)} className="font-medium text-blue-600 dark:text-blue-400 hover:underline">View Portfolio</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredPortfolios.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-slate-500">No students found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
      </div>
      
      {/* Portfolio Modal */}
      {isModalOpen && viewingPortfolio && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-3xl relative">
                 <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-3xl leading-none">&times;</button>
                 <div className="p-8 max-h-[90vh] overflow-y-auto">
                    <div className="text-center border-b border-slate-200 dark:border-slate-700 pb-6">
                        <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold text-4xl flex items-center justify-center mx-auto">
                            {viewingPortfolio.avatarInitials}
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-4">{viewingPortfolio.name}</h2>
                        <p className="text-slate-600 dark:text-slate-400">{viewingPortfolio.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">{viewingPortfolio.bio}</p>
                    </div>
                    
                    <div className="mt-6 space-y-6">
                        <div>
                            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2 flex items-center"><CodeBracketIcon className="w-5 h-5 mr-2 text-slate-400"/>Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {viewingPortfolio.skills.map(skill => <span key={skill} className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}
                            </div>
                        </div>

                        {viewingPortfolio.experience.length > 0 && <div>
                            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2 flex items-center"><BriefcaseIcon className="w-5 h-5 mr-2 text-slate-400"/>Experience</h3>
                            <div className="space-y-3 border-l-2 border-slate-200 dark:border-slate-700 pl-4">{viewingPortfolio.experience.map(exp => (
                                <div key={exp.id}><h4 className="font-medium dark:text-slate-200">{exp.role} at {exp.company}</h4><p className="text-xs text-slate-500 dark:text-slate-400">{exp.startDate} - {exp.endDate}</p><p className="text-sm text-slate-600 dark:text-slate-300">{exp.description}</p></div>
                            ))}</div>
                        </div>}

                         {viewingPortfolio.education.length > 0 && <div>
                            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2 flex items-center"><AcademicCapIcon className="w-5 h-5 mr-2 text-slate-400"/>Education</h3>
                            <div className="space-y-3 border-l-2 border-slate-200 dark:border-slate-700 pl-4">{viewingPortfolio.education.map(edu => (
                                <div key={edu.id}><h4 className="font-medium dark:text-slate-200">{edu.degree}</h4><p className="text-sm text-slate-600 dark:text-slate-300">{edu.institution}</p><p className="text-xs text-slate-500 dark:text-slate-400">{edu.startDate} - {edu.endDate}</p></div>
                            ))}</div>
                        </div>}

                         {viewingPortfolio.projects.length > 0 && <div>
                            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2 flex items-center"><IdentificationIcon className="w-5 h-5 mr-2 text-slate-400"/>Projects</h3>
                             <div className="space-y-3 border-l-2 border-slate-200 dark:border-slate-700 pl-4">{viewingPortfolio.projects.map(proj => (
                                <div key={proj.id}><a href={proj.url} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">{proj.title}</a><p className="text-sm text-slate-600 dark:text-slate-300">{proj.description}</p></div>
                            ))}</div>
                        </div>}
                    </div>
                 </div>
                 <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                    <button onClick={closeModal} className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">Close</button>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default SkillDirectoryPage;