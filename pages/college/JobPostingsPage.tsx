import React, { useState, useMemo } from 'react';
import { BriefcaseIcon, PlusIcon, SearchIcon, PencilIcon, TrashIcon, XMarkIcon } from '../../components/icons/Icons';
import { initialJobs, Job, JobType, JobStatus } from '../../data/jobs';

// --- Helper Components ---
const StatCard: React.FC<{ title: string; value: string | number }> = ({ title, value }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</h3>
    <p className="text-3xl font-bold text-blue-600 dark:text-slate-100 mt-2">{value}</p>
  </div>
);

const StatusBadge: React.FC<{ status: JobStatus }> = ({ status }) => {
  const statusClasses: Record<JobStatus, string> = {
    Open: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    Closed: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block ${statusClasses[status]}`}>{status}</span>;
};


// --- Main Page Component ---
const JobPostingsPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<{ type: 'All' | JobType; status: 'All' | JobStatus }>({
    type: 'All',
    status: 'All',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const stats = useMemo(() => {
    const openPositions = jobs.filter(j => j.status === 'Open').length;
    return {
      totalJobs: jobs.length,
      openPositions,
    };
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs
      .filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(job => filters.type === 'All' || job.type === filters.type)
      .filter(job => filters.status === 'All' || job.status === filters.status);
  }, [jobs, searchQuery, filters]);

  const handleOpenModal = (job: Job | null = null) => {
    setEditingJob(job);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingJob(null);
  };

  const handleSave = (data: Omit<Job, 'id' | 'postedDate'>) => {
    if (editingJob) {
      const updatedJob = { ...editingJob, ...data };
      setJobs(prev => prev.map(j => j.id === editingJob.id ? updatedJob : j));
    } else {
      const newJob: Job = {
        id: `job${Date.now()}`,
        postedDate: new Date().toISOString().split('T')[0],
        ...data,
      };
      setJobs(prev => [newJob, ...prev]);
    }
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      setJobs(prev => prev.filter(j => j.id !== id));
    }
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <BriefcaseIcon className="w-10 h-10 text-slate-500" />
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Job Postings</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Post and manage job and internship opportunities for students.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Total Job Postings" value={stats.totalJobs} />
          <StatCard title="Open Positions" value={stats.openPositions} />
           <StatCard title="Avg. Stipend (Intern)" value={"₹25,000"} />
        </div>

        {/* Job Postings Directory */}
        <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="relative flex-grow w-full md:w-auto">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search by title or company..." className="w-full p-2 pl-10 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" />
            </div>
            <div className="flex items-center gap-4 w-full md:w-auto">
                <select value={filters.type} onChange={e => setFilters({...filters, type: e.target.value as any})} className="flex-grow p-2 border border-slate-300 rounded-md text-sm bg-white dark:bg-slate-700 dark:border-slate-600">
                    <option value="All">All Types</option>
                    <option>Full-time</option>
                    <option>Internship</option>
                    <option>Part-time</option>
                </select>
                <select value={filters.status} onChange={e => setFilters({...filters, status: e.target.value as any})} className="flex-grow p-2 border border-slate-300 rounded-md text-sm bg-white dark:bg-slate-700 dark:border-slate-600">
                    <option value="All">All Statuses</option>
                    <option>Open</option>
                    <option>Closed</option>
                </select>
            </div>
            <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap w-full md:w-auto">
              <PlusIcon className="w-5 h-5 mr-2" /> Post New Job
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
              <thead className="text-xs text-slate-700 dark:text-slate-300 uppercase bg-slate-50 dark:bg-slate-700">
                <tr>
                  <th className="px-6 py-3">Job Title</th>
                  <th className="px-6 py-3">Company</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Posted Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map(job => (
                  <tr key={job.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{job.title}</td>
                    <td className="px-6 py-4">{job.company}</td>
                    <td className="px-6 py-4">{job.type}</td>
                    <td className="px-6 py-4">{job.postedDate}</td>
                    <td className="px-6 py-4"><StatusBadge status={job.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button onClick={() => handleOpenModal(job)} title="Edit" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-slate-800 dark:hover:text-slate-100"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(job.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
             {filteredJobs.length === 0 && <div className="p-16 text-center text-slate-500">No job postings found.</div>}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <JobFormModal
          job={editingJob}
          onSave={handleSave}
          onCancel={closeModal}
        />
      )}
    </>
  );
};


const JobFormModal: React.FC<{
    job: Job | null;
    onSave: (data: Omit<Job, 'id' | 'postedDate'>) => void;
    onCancel: () => void;
}> = ({ job, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: job?.title || '',
        company: job?.company || '',
        location: job?.location || '',
        type: job?.type || ('Internship' as JobType),
        salary: job?.salary || '',
        description: job?.description || '',
        status: job?.status || ('Open' as JobStatus),
        skills: job?.skills || [],
    });
    const [currentSkill, setCurrentSkill] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value as any }));
    };

    const handleSkillKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && currentSkill.trim()) {
            e.preventDefault();
            if (!formData.skills.includes(currentSkill.trim())) {
                setFormData(prev => ({ ...prev, skills: [...prev.skills, currentSkill.trim()] }));
            }
            setCurrentSkill('');
        }
    };
    
    const removeSkill = (skillToRemove: string) => {
        setFormData(prev => ({ ...prev, skills: prev.skills.filter(skill => skill !== skillToRemove) }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{job ? 'Edit' : 'Post'} Job</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Title</label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                    </div>
                    <div>
                        <label htmlFor="company" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company Name</label>
                        <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                    </div>
                </div>
                 <div className="grid grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                        <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" placeholder="e.g. Remote, City" required />
                    </div>
                     <div>
                        <label htmlFor="type" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                        <select id="type" name="type" value={formData.type} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">
                           <option>Internship</option><option>Full-time</option><option>Part-time</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                        <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm bg-white dark:bg-slate-700 dark:text-slate-200">
                           <option>Open</option><option>Closed</option>
                        </select>
                    </div>
                </div>
                 <div>
                    <label htmlFor="salary" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Salary / Stipend</label>
                    <input type="text" id="salary" name="salary" value={formData.salary} onChange={handleChange} placeholder="e.g., ₹25,000 / month or ₹8-10 LPA" className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
                <div>
                    <label htmlFor="skills-modal" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Required Skills</label>
                    <div className="p-2 border border-slate-300 dark:border-slate-600 rounded-md flex flex-wrap gap-2">
                        {formData.skills.map(skill => (
                            <span key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-blue-900/50 dark:text-blue-300">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="ml-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                                    <XMarkIcon className="w-4 h-4"/>
                                </button>
                            </span>
                        ))}
                        <input
                            id="skills-modal"
                            type="text"
                            value={currentSkill}
                            onChange={(e) => setCurrentSkill(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                            className="flex-grow p-1 text-sm outline-none bg-transparent dark:text-slate-200"
                            placeholder="Type skill and press Enter..."
                        />
                    </div>
                </div>
                 <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Description</label>
                    <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md text-sm dark:bg-slate-700 dark:text-slate-200" required />
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700">Save Job</button>
            </div>
        </form>
       </div>
    );
};

export default JobPostingsPage;
