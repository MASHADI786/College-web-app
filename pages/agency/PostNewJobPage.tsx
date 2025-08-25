import React, { useState } from 'react';
import { DocumentArrowUpIcon, XMarkIcon } from '../../components/icons/Icons';
import { initialJobs, Job, JobType } from '../../data/jobs';

const PostNewJobPage: React.FC = () => {
    const [jobDetails, setJobDetails] = useState({
        title: '',
        type: 'Full-time' as JobType,
        location: '',
        salary: '',
        description: '',
    });
    const [skills, setSkills] = useState<string[]>([]);
    const [currentSkill, setCurrentSkill] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSkillKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && currentSkill.trim()) {
            e.preventDefault();
            if (!skills.includes(currentSkill.trim())) {
                setSkills([...skills, currentSkill.trim()]);
            }
            setCurrentSkill('');
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setJobDetails({ ...jobDetails, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        const newJob: Job = {
            id: `job${Date.now()}`,
            company: 'Partner Inc.', // Assuming the Agency Partner name from App.tsx
            postedDate: new Date().toISOString().split('T')[0],
            status: 'Open',
            ...jobDetails,
            skills,
        };

        // Simulate API call and update shared data
        setTimeout(() => {
            initialJobs.unshift(newJob); // Add to the beginning of the array
            setIsSubmitting(false);
            setShowSuccess(true);
            // Reset form
            setJobDetails({ title: '', type: 'Full-time', location: '', salary: '', description: '' });
            setSkills([]);
            setCurrentSkill('');

            setTimeout(() => setShowSuccess(false), 3000);
        }, 1000);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center space-x-4">
                <DocumentArrowUpIcon className="w-10 h-10 text-slate-500" />
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Post a New Job</h1>
                    <p className="text-slate-700 dark:text-slate-400 mt-1">Create and publish new freelance project listings to attract talent.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-8 rounded-lg border border-slate-200 dark:border-slate-700 space-y-6">
                <InputField name="title" label="Job Title" value={jobDetails.title} onChange={handleChange} placeholder="e.g., Senior React Developer" required />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
                        <select name="type" id="type" value={jobDetails.type} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-md text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" required>
                            <option>Full-time</option>
                            <option>Internship</option>
                            <option>Part-time</option>
                        </select>
                    </div>
                    <InputField name="location" label="Location" value={jobDetails.location} onChange={handleChange} placeholder="e.g., Remote" required />
                </div>

                <InputField name="salary" label="Salary / Stipend" value={jobDetails.salary} onChange={handleChange} placeholder="e.g., ₹15-20 LPA or ₹30,000 / month" required />
                
                <div>
                    <label htmlFor="skills" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Required Skills</label>
                    <div className="p-2 border border-slate-300 dark:border-slate-600 rounded-md flex flex-wrap gap-2">
                        {skills.map(skill => (
                            <span key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-blue-900/50 dark:text-blue-300">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="ml-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200">
                                    <XMarkIcon className="w-4 h-4"/>
                                </button>
                            </span>
                        ))}
                        <input
                            id="skills"
                            type="text"
                            value={currentSkill}
                            onChange={(e) => setCurrentSkill(e.target.value)}
                            onKeyDown={handleSkillKeyDown}
                            className="flex-grow p-1 text-sm outline-none bg-transparent"
                            placeholder="Type a skill and press Enter..."
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Description</label>
                    <textarea name="description" id="description" value={jobDetails.description} onChange={handleChange} rows={6} className="w-full p-3 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200" placeholder="Provide a detailed description of the job, responsibilities, and requirements..." required></textarea>
                </div>

                <div className="flex justify-end items-center pt-6 border-t border-slate-200 dark:border-slate-700 space-x-4">
                    {showSuccess && <p className="text-sm text-green-600 dark:text-green-400">Job posted successfully!</p>}
                    <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                        {isSubmitting ? 'Posting...' : 'Post Job'}
                    </button>
                </div>
            </form>
        </div>
    );
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
  <div>
    <label htmlFor={props.name} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
    <input
        id={props.name}
        {...props}
        className="w-full p-3 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

export default PostNewJobPage;
