import React, { useState } from 'react';
import { PaintBrushIcon } from '../../components/icons/PaintBrushIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { AcademicCapIcon } from '../../components/icons/AcademicCapIcon';
import { BriefcaseIcon } from '../../components/icons/BriefcaseIcon';
import { CodeBracketIcon } from '../../components/icons/CodeBracketIcon';
import { UserIcon } from '../../components/icons/UserIcon';
import { BuildingOfficeIcon } from '../../components/icons/BuildingOfficeIcon';


// --- Type Definitions ---
interface About { name: string; title: string; bio: string; }
interface WorkExperience { id: string; role: string; company: string; startDate: string; endDate: string; description: string; }
interface Education { id: string; institution: string; degree: string; startDate: string; endDate: string; }
interface Project { id: string; title: string; description: string; url: string; }

interface PortfolioData {
  about: About;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  projects: Project[];
}

// --- Initial Data ---
const initialPortfolio: PortfolioData = {
  about: { name: 'Aditya Sharma', title: 'Full-Stack Developer', bio: 'Passionate developer with 5+ years of experience in building scalable web applications using React, Node.js, and TypeScript. I love solving complex problems and creating intuitive user experiences.' },
  skills: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Figma'],
  experience: [
    { id: 'exp1', role: 'Senior Frontend Developer', company: 'Innovatech Solutions', startDate: 'Jan 2021', endDate: 'Present', description: 'Led the development of a new client-facing dashboard, improving user engagement by 25%.' },
    { id: 'exp2', role: 'Full-Stack Developer', company: 'DigitalCrafters', startDate: 'Jun 2018', endDate: 'Dec 2020', description: 'Developed and maintained REST APIs for a suite of social media management tools.' },
  ],
  education: [
    { id: 'edu1', institution: 'National Institute of Technology', degree: 'B.Tech in Computer Science', startDate: '2014', endDate: '2018' },
  ],
  projects: [
    { id: 'proj1', title: 'ProjectHub - SaaS Platform', description: 'A project management tool designed for small teams, featuring real-time collaboration.', url: 'https://projecthub.example.com' },
  ]
};

const PortfolioBuilderPage: React.FC = () => {
  const [portfolio, setPortfolio] = useState<PortfolioData>(initialPortfolio);
  const [newSkill, setNewSkill] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [modalSection, setModalSection] = useState<'experience' | 'education' | 'project' | null>(null);
  const [currentItem, setCurrentItem] = useState<any>(null);


  const handleAboutChange = (field: keyof About, value: string) => {
    setPortfolio(p => ({ ...p, about: { ...p.about, [field]: value } }));
  };

  const handleAddSkill = () => {
    if (newSkill && !portfolio.skills.includes(newSkill)) {
      setPortfolio(p => ({ ...p, skills: [...p.skills, newSkill] }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setPortfolio(p => ({ ...p, skills: p.skills.filter(s => s !== skillToRemove) }));
  };

  const handleOpenModal = (section: 'experience' | 'education' | 'project', mode: 'add' | 'edit', item?: any) => {
    setModalSection(section);
    setModalMode(mode);
    setCurrentItem(item || null);
    setIsModalOpen(true);
  };
  
  const closeModal = () => setIsModalOpen(false);

  const handleSaveItem = (data: any) => {
    if (!modalSection) return;
    
    if (modalMode === 'add') {
      const newItem = { ...data, id: `${modalSection}${Date.now()}`};
      setPortfolio(p => ({ ...p, [modalSection]: [...p[modalSection], newItem] }));
    } else {
      setPortfolio(p => ({
        ...p,
        [modalSection]: p[modalSection].map((item: any) => item.id === data.id ? data : item)
      }));
    }
    closeModal();
  };

  const handleDeleteItem = (section: 'experience' | 'education' | 'project', id: string) => {
    if(window.confirm('Are you sure you want to delete this item?')){
        setPortfolio(p => ({ ...p, [section]: p[section].filter((item: any) => item.id !== id) }));
    }
  };

  const renderModalContent = () => {
    if (!modalSection) return null;
    const isEdit = modalMode === 'edit';
    
    switch (modalSection) {
      case 'experience':
        return <ExperienceForm initialData={isEdit ? currentItem : null} onSave={handleSaveItem} onCancel={closeModal} />;
      case 'education':
        return <EducationForm initialData={isEdit ? currentItem : null} onSave={handleSaveItem} onCancel={closeModal} />;
      case 'project':
        return <ProjectForm initialData={isEdit ? currentItem : null} onSave={handleSaveItem} onCancel={closeModal} />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-start">
            <div className="flex items-center space-x-4">
                <PaintBrushIcon className="w-10 h-10 text-slate-500" />
                <div>
                <h1 className="text-3xl font-bold text-slate-800">Portfolio Builder</h1>
                <p className="text-slate-600 mt-1">Create and customize your professional portfolio to showcase your work.</p>
                </div>
            </div>
             <button onClick={() => alert("Portfolio Saved!")} className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors">
                Save Portfolio
            </button>
        </div>

        {/* About Me Section */}
        <Section title="About Me" icon={UserIcon}>
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField label="Full Name" value={portfolio.about.name} onChange={e => handleAboutChange('name', e.target.value)} />
                    <InputField label="Professional Title" value={portfolio.about.title} onChange={e => handleAboutChange('title', e.target.value)} />
                </div>
                <TextAreaField label="Bio / Summary" value={portfolio.about.bio} onChange={e => handleAboutChange('bio', e.target.value)} rows={4} />
            </div>
        </Section>
        
        {/* Skills Section */}
        <Section title="Skills" icon={CodeBracketIcon}>
            <div className="flex flex-wrap gap-2">
                {portfolio.skills.map(skill => (
                    <span key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                        {skill}
                        <button onClick={() => handleRemoveSkill(skill)} className="ml-2 text-blue-600 hover:text-blue-800">&times;</button>
                    </span>
                ))}
            </div>
             <div className="mt-4 flex items-center gap-2">
                <InputField value={newSkill} onChange={e => setNewSkill(e.target.value)} placeholder="Add a new skill" />
                <button onClick={handleAddSkill} className="bg-slate-200 text-slate-800 font-semibold py-2 px-4 rounded-md hover:bg-slate-300 transition-colors">Add</button>
            </div>
        </Section>
        
        {/* Experience Section */}
        <Section title="Work Experience" icon={BuildingOfficeIcon} onAdd={() => handleOpenModal('experience', 'add')}>
            <div className="space-y-4">
                {portfolio.experience.map(exp => (
                    <div key={exp.id} className="p-4 border border-slate-200 rounded-md">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-semibold text-slate-800">{exp.role}</h4>
                                <p className="text-sm text-slate-700">{exp.company}</p>
                                <p className="text-xs text-slate-500">{exp.startDate} - {exp.endDate}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => handleOpenModal('experience', 'edit', exp)} className="p-2 text-slate-500 hover:text-blue-600 rounded-md hover:bg-slate-100"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => handleDeleteItem('experience', exp.id)} className="p-2 text-slate-500 hover:text-red-600 rounded-md hover:bg-red-50"><TrashIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 mt-2">{exp.description}</p>
                    </div>
                ))}
            </div>
        </Section>
        
        {/* Education Section */}
        <Section title="Education" icon={AcademicCapIcon} onAdd={() => handleOpenModal('education', 'add')}>
             <div className="space-y-4">
                {portfolio.education.map(edu => (
                    <div key={edu.id} className="p-4 border border-slate-200 rounded-md">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-semibold text-slate-800">{edu.institution}</h4>
                                <p className="text-sm text-slate-700">{edu.degree}</p>
                                <p className="text-xs text-slate-500">{edu.startDate} - {edu.endDate}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => handleOpenModal('education', 'edit', edu)} className="p-2 text-slate-500 hover:text-blue-600 rounded-md hover:bg-slate-100"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => handleDeleteItem('education', edu.id)} className="p-2 text-slate-500 hover:text-red-600 rounded-md hover:bg-red-50"><TrashIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
        
        {/* Projects Section */}
        <Section title="Projects" icon={BriefcaseIcon} onAdd={() => handleOpenModal('project', 'add')}>
             <div className="space-y-4">
                {portfolio.projects.map(proj => (
                    <div key={proj.id} className="p-4 border border-slate-200 rounded-md">
                        <div className="flex justify-between items-start">
                            <div>
                                <a href={proj.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">{proj.title}</a>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => handleOpenModal('project', 'edit', proj)} className="p-2 text-slate-500 hover:text-blue-600 rounded-md hover:bg-slate-100"><PencilIcon className="w-4 h-4" /></button>
                                <button onClick={() => handleDeleteItem('project', proj.id)} className="p-2 text-slate-500 hover:text-red-600 rounded-md hover:bg-red-50"><TrashIcon className="w-4 h-4" /></button>
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 mt-2">{proj.description}</p>
                    </div>
                ))}
            </div>
        </Section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-6 border-b border-slate-200">
                    <h2 className="text-xl font-semibold text-slate-800 capitalize">{modalMode} {modalSection}</h2>
                </div>
                <div className="p-6">{renderModalContent()}</div>
            </div>
        </div>
      )}
    </>
  );
};

// --- Helper Components ---
const Section: React.FC<{ title: string; icon: React.FC<any>; onAdd?: () => void; children: React.ReactNode }> = ({ title, icon: Icon, onAdd, children }) => (
    <div className="bg-white p-6 rounded-lg border border-slate-200">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4 mb-6">
            <div className="flex items-center space-x-3">
                <Icon className="w-6 h-6 text-slate-500" />
                <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
            </div>
            {onAdd && <button onClick={onAdd} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"><PlusIcon className="w-4 h-4 mr-1" /> Add New</button>}
        </div>
        {children}
    </div>
);

const InputField: React.FC<any> = ({ label, ...props }) => (
    <div>
        {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
        <input {...props} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
);

const TextAreaField: React.FC<any> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <textarea {...props} className="w-full p-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
);

// --- Form Components for Modal ---
const ExperienceForm: React.FC<{ initialData?: WorkExperience | null; onSave: (data: WorkExperience) => void; onCancel: () => void; }> = ({ initialData, onSave, onCancel }) => {
    const [data, setData] = useState<WorkExperience>(initialData || { id: '', role: '', company: '', startDate: '', endDate: '', description: '' });
    const handleChange = (field: keyof WorkExperience, value: string) => setData(d => ({ ...d, [field]: value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(data);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Role / Title" value={data.role} onChange={(e: any) => handleChange('role', e.target.value)} required />
            <InputField label="Company" value={data.company} onChange={(e: any) => handleChange('company', e.target.value)} required />
            <div className="grid grid-cols-2 gap-4">
                 <InputField label="Start Date" value={data.startDate} onChange={(e: any) => handleChange('startDate', e.target.value)} placeholder="e.g., Jan 2021" />
                 <InputField label="End Date" value={data.endDate} onChange={(e: any) => handleChange('endDate', e.target.value)} placeholder="e.g., Present" />
            </div>
            <TextAreaField label="Description" value={data.description} onChange={(e: any) => handleChange('description', e.target.value)} rows={4} />
            <div className="flex justify-end items-center pt-6 border-t border-slate-200 space-x-2">
                <button type="button" onClick={onCancel} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">Save Experience</button>
            </div>
        </form>
    );
};

const EducationForm: React.FC<{ initialData?: Education | null; onSave: (data: Education) => void; onCancel: () => void; }> = ({ initialData, onSave, onCancel }) => {
    const [data, setData] = useState<Education>(initialData || { id: '', institution: '', degree: '', startDate: '', endDate: '' });
    const handleChange = (field: keyof Education, value: string) => setData(d => ({ ...d, [field]: value }));
    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(data); };
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Institution" value={data.institution} onChange={(e: any) => handleChange('institution', e.target.value)} required />
            <InputField label="Degree / Certificate" value={data.degree} onChange={(e: any) => handleChange('degree', e.target.value)} required />
            <div className="grid grid-cols-2 gap-4">
                <InputField label="Start Year" value={data.startDate} onChange={(e: any) => handleChange('startDate', e.target.value)} />
                <InputField label="End Year" value={data.endDate} onChange={(e: any) => handleChange('endDate', e.target.value)} />
            </div>
            <div className="flex justify-end items-center pt-6 border-t border-slate-200 space-x-2">
                <button type="button" onClick={onCancel} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">Save Education</button>
            </div>
        </form>
    );
};

const ProjectForm: React.FC<{ initialData?: Project | null; onSave: (data: Project) => void; onCancel: () => void; }> = ({ initialData, onSave, onCancel }) => {
    const [data, setData] = useState<Project>(initialData || { id: '', title: '', description: '', url: '' });
    const handleChange = (field: keyof Project, value: string) => setData(d => ({ ...d, [field]: value }));
    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(data); };
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Project Title" value={data.title} onChange={(e: any) => handleChange('title', e.target.value)} required />
            <InputField label="Project URL" value={data.url} onChange={(e: any) => handleChange('url', e.target.value)} placeholder="https://..." />
            <TextAreaField label="Description" value={data.description} onChange={(e: any) => handleChange('description', e.target.value)} rows={4} />
            <div className="flex justify-end items-center pt-6 border-t border-slate-200 space-x-2">
                <button type="button" onClick={onCancel} className="bg-white text-slate-700 font-semibold py-2 px-4 rounded-md border border-slate-300 hover:bg-slate-100">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">Save Project</button>
            </div>
        </form>
    );
};


export default PortfolioBuilderPage;