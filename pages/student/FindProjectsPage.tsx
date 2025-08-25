import React, { useState, useMemo } from 'react';
import { MagnifyingGlassIcon, SearchIcon } from '../../components/icons/Icons';
import { initialJobs } from '../../data/jobs'; // Import from shared data

const FindProjectsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return initialJobs.filter(job => 
        job.status === 'Open' &&
        (job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
         job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <MagnifyingGlassIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Find Projects</h1>
          <p className="text-slate-700 mt-1">Search and apply for freelance projects that match your skills.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            </div>
            <input 
                type="text" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by keyword (e.g., 'React', 'Figma', 'Node.js')" 
                className="w-full bg-slate-100 border border-slate-300 rounded-md py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
            />
        </div>
      </div>
      
      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                  <div>
                      <h3 className="text-lg font-semibold text-blue-700">{project.title}</h3>
                      <p className="text-sm text-slate-600">by {project.company}</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                      <p className="text-lg font-bold text-green-600">{project.salary}</p>
                      <p className="text-xs text-slate-400">Budget / Salary</p>
                  </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-sm font-medium text-slate-600 mb-2">Required Skills:</p>
                  <div className="flex flex-wrap gap-2">
                      {project.skills.map(skill => (
                          <span key={skill} className="bg-slate-200 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-full">{skill}</span>
                      ))}
                  </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button className="bg-blue-100 text-blue-800 font-semibold py-2 px-4 rounded-md hover:bg-blue-200 transition-colors text-sm">View Details & Apply</button>
              </div>
          </div>
        ))}
        {filteredProjects.length === 0 && (
            <div className="text-center py-16 bg-white rounded-lg border">
                <p>No open projects match your search.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default FindProjectsPage;
