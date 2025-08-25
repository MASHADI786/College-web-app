import React, { useState, useRef } from 'react';
import { DocumentPlusIcon } from '../../components/icons/DocumentPlusIcon';
import { DownloadIcon } from '../../components/icons/DownloadIcon';

// Declare external libraries to TypeScript
declare var jspdf: any;
declare var html2canvas: any;

// --- Mock Data (based on Portfolio Builder) ---
const resumeData = {
  name: 'Aditya Sharma',
  title: 'Full-Stack Developer',
  email: 'aditya.sharma@email.com',
  phone: '+91 98765 43210',
  linkedin: 'linkedin.com/in/adityasharma',
  bio: 'Passionate developer with 5+ years of experience in building scalable web applications using React, Node.js, and TypeScript. I love solving complex problems and creating intuitive user experiences.',
  experience: [
    { id: 'exp1', role: 'Senior Frontend Developer', company: 'Innovatech Solutions', startDate: 'Jan 2021', endDate: 'Present', description: 'Led the development of a new client-facing dashboard, improving user engagement by 25% and reducing load times by 40% through code splitting and performance optimization.' },
    { id: 'exp2', role: 'Full-Stack Developer', company: 'DigitalCrafters', startDate: 'Jun 2018', endDate: 'Dec 2020', description: 'Developed and maintained REST APIs for a suite of social media management tools, serving over 100,000 users. Implemented a new microservice architecture for better scalability.' },
  ],
  education: [
    { id: 'edu1', institution: 'National Institute of Technology', degree: 'B.Tech in Computer Science', startDate: '2014', endDate: '2018' },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'GraphQL', 'Docker', 'Tailwind CSS', 'Figma'],
  projects: [
    { id: 'proj1', title: 'ProjectHub - SaaS Platform', description: 'A project management tool designed for small teams, featuring real-time collaboration, task tracking, and reporting. Built with the MERN stack.', url: 'https://projecthub.example.com' },
    { id: 'proj2', title: 'E-commerce Analytics Dashboard', description: 'A data visualization dashboard for an e-commerce platform, providing insights into sales, customer behavior, and inventory.', url: 'https://analytics.example.com' },
  ]
};

type Template = 'classic' | 'modern' | 'creative';

const ResumeBuilderPage: React.FC = () => {
    const [template, setTemplate] = useState<Template>('classic');
    const [includedSections, setIncludedSections] = useState({
        experience: true,
        education: true,
        skills: true,
        projects: true,
    });
    const resumePreviewRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const handleToggleSection = (section: keyof typeof includedSections) => {
        setIncludedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const handleDownloadPdf = () => {
        if (resumePreviewRef.current) {
            setIsDownloading(true);
            html2canvas(resumePreviewRef.current, { scale: 3 }) // Increase scale for better quality
                .then((canvas) => {
                    const imgData = canvas.toDataURL('image/png');
                    const { jsPDF } = jspdf;
                    const pdf = new jsPDF({
                        orientation: 'portrait',
                        unit: 'mm',
                        format: 'a4',
                    });
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                    pdf.save('resume.pdf');
                })
                .finally(() => {
                    setIsDownloading(false);
                });
        }
    };

    const sectionToggles = [
        { key: 'experience', label: 'Work Experience' },
        { key: 'education', label: 'Education' },
        { key: 'skills', label: 'Skills' },
        { key: 'projects', label: 'Projects' },
    ];

    const templateOptions: {key: Template, label: string}[] = [
        { key: 'classic', label: 'Classic' },
        { key: 'modern', label: 'Modern' },
        { key: 'creative', label: 'Creative' },
    ];

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <DocumentPlusIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Resume Builder</h1>
          <p className="text-slate-500 mt-1">Build and download a professional resume based on your profile.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Panel: Controls */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg border border-slate-200 space-y-6 sticky top-8">
            <div>
                <h3 className="font-semibold text-slate-800 mb-2">Template</h3>
                <div className="flex bg-slate-100 p-1 rounded-md">
                    {templateOptions.map(opt => (
                        <button key={opt.key} onClick={() => setTemplate(opt.key)} className={`flex-1 text-sm py-2 rounded-md transition-colors font-semibold ${template === opt.key ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:bg-slate-200'}`}>
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>
             <div>
                <h3 className="font-semibold text-slate-800 mb-2">Content</h3>
                <div className="space-y-2">
                    {sectionToggles.map(section => (
                         <label key={section.key} className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={includedSections[section.key as keyof typeof includedSections]}
                                onChange={() => handleToggleSection(section.key as keyof typeof includedSections)}
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700">{section.label}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div className="pt-6 border-t border-slate-200">
                <button 
                    onClick={handleDownloadPdf}
                    disabled={isDownloading}
                    className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-wait"
                >
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    {isDownloading ? 'Generating PDF...' : 'Download as PDF'}
                </button>
            </div>
        </div>
        
        {/* Right Panel: Preview */}
        <div className="lg:col-span-2 bg-slate-200 p-8 rounded-lg">
             <div ref={resumePreviewRef} className={`bg-white shadow-lg mx-auto aspect-[210/297] w-full max-w-[210mm] text-[10px] leading-snug p-8 font-sans`}>
                {/* --- Classic Template --- */}
                {template === 'classic' && (
                    <div className="text-gray-800">
                        <header className="text-center border-b-2 border-gray-400 pb-4">
                            <h1 className="text-4xl font-bold tracking-wider">{resumeData.name}</h1>
                            <p className="text-lg font-medium mt-1">{resumeData.title}</p>
                            <div className="flex justify-center space-x-4 text-xs mt-2">
                                <span>{resumeData.email}</span><span>|</span>
                                <span>{resumeData.phone}</span><span>|</span>
                                <span>{resumeData.linkedin}</span>
                            </div>
                        </header>
                        <section className="mt-6">
                            <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Summary</h2>
                            <p className="text-xs">{resumeData.bio}</p>
                        </section>
                        {/* Dynamic Sections */}
                        {includedSections.skills && <section className="mt-4"><h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Skills</h2><p className="text-xs">{resumeData.skills.join(', ')}</p></section>}
                        {includedSections.experience && <section className="mt-4"><h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Experience</h2><div className="space-y-3">{resumeData.experience.map(e => <div key={e.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-sm">{e.role} | {e.company}</h3><p className="text-xs font-medium">{e.startDate} - {e.endDate}</p></div><p className="text-xs mt-1">{e.description}</p></div>)}</div></section>}
                        {includedSections.education && <section className="mt-4"><h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Education</h2><div><div className="flex justify-between items-baseline"><h3 className="font-bold text-sm">{resumeData.education[0].degree}</h3><p className="text-xs font-medium">{resumeData.education[0].startDate} - {resumeData.education[0].endDate}</p></div><p className="text-sm">{resumeData.education[0].institution}</p></div></section>}
                        {includedSections.projects && <section className="mt-4"><h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mb-2">Projects</h2><div className="space-y-3">{resumeData.projects.map(p => <div key={p.id}><h3 className="font-bold text-sm">{p.title}</h3><p className="text-xs mt-1">{p.description}</p></div>)}</div></section>}
                    </div>
                )}
                {/* --- Modern Template --- */}
                 {template === 'modern' && (
                    <div className="flex space-x-6 text-[#333]">
                        <div className="w-1/3 pr-6 border-r-2 border-slate-200">
                             <h1 className="text-3xl font-bold text-blue-700">{resumeData.name}</h1>
                             <p className="text-md font-medium">{resumeData.title}</p>
                             <div className="mt-6 space-y-4">
                                <div><h2 className="text-xs font-bold uppercase text-slate-500 mb-1">Contact</h2><div className="text-xs space-y-1"><p>{resumeData.email}</p><p>{resumeData.phone}</p><p>{resumeData.linkedin}</p></div></div>
                                {includedSections.skills && <div><h2 className="text-xs font-bold uppercase text-slate-500 mb-2">Skills</h2><div className="flex flex-wrap gap-1">{resumeData.skills.map(s => <span key={s} className="bg-slate-200 text-slate-800 text-[8px] px-2 py-0.5 rounded">{s}</span>)}</div></div>}
                                {includedSections.education && <div><h2 className="text-xs font-bold uppercase text-slate-500 mb-1">Education</h2><div className="text-xs"><h4 className="font-bold">{resumeData.education[0].degree}</h4><p>{resumeData.education[0].institution}</p><p className="text-slate-500">{resumeData.education[0].startDate} - {resumeData.education[0].endDate}</p></div></div>}
                             </div>
                        </div>
                        <div className="w-2/3">
                            <section>
                                <h2 className="text-lg font-bold text-blue-700 border-b-2 border-slate-200 pb-1 mb-2">Summary</h2>
                                <p className="text-xs">{resumeData.bio}</p>
                            </section>
                            {includedSections.experience && <section className="mt-4"><h2 className="text-lg font-bold text-blue-700 border-b-2 border-slate-200 pb-1 mb-2">Experience</h2><div className="space-y-3">{resumeData.experience.map(e => <div key={e.id}><div className="flex justify-between items-baseline"><h3 className="font-bold text-sm">{e.role}</h3><p className="text-xs font-medium text-slate-500">{e.startDate} - {e.endDate}</p></div><p className="text-sm font-medium">{e.company}</p><p className="text-xs mt-1">{e.description}</p></div>)}</div></section>}
                            {includedSections.projects && <section className="mt-4"><h2 className="text-lg font-bold text-blue-700 border-b-2 border-slate-200 pb-1 mb-2">Projects</h2><div className="space-y-3">{resumeData.projects.map(p => <div key={p.id}><h3 className="font-bold text-sm">{p.title}</h3><p className="text-xs mt-1">{p.description}</p></div>)}</div></section>}
                        </div>
                    </div>
                )}
                 {/* --- Creative Template --- */}
                {template === 'creative' && (
                    <div className="bg-slate-800 text-white h-full flex flex-col p-6">
                        <header className="text-center bg-white text-slate-800 p-4 rounded-md">
                            <h1 className="text-4xl font-extrabold tracking-tight">{resumeData.name}</h1>
                            <p className="text-md font-semibold text-purple-600">{resumeData.title}</p>
                        </header>
                         <div className="mt-4 text-center text-xs flex justify-center space-x-3">
                            <span>{resumeData.email}</span><span>•</span>
                            <span>{resumeData.phone}</span><span>•</span>
                            <span>{resumeData.linkedin}</span>
                        </div>
                         <p className="text-center text-xs mt-4 p-2 bg-slate-700 rounded-md">{resumeData.bio}</p>
                        <div className="mt-4 flex-grow grid grid-cols-2 gap-x-6 gap-y-4">
                            {includedSections.experience && <section>
                                <h2 className="text-md font-bold text-purple-400 mb-2">Experience</h2>
                                <div className="space-y-2 text-xs border-l-2 border-purple-400 pl-3">{resumeData.experience.map(e => <div key={e.id}><h3 className="font-bold">{e.role} at {e.company}</h3><p className="text-slate-300 text-[10px]">{e.description}</p></div>)}</div>
                            </section>}
                             {includedSections.projects && <section>
                                <h2 className="text-md font-bold text-purple-400 mb-2">Projects</h2>
                                <div className="space-y-2 text-xs border-l-2 border-purple-400 pl-3">{resumeData.projects.map(p => <div key={p.id}><h3 className="font-bold">{p.title}</h3><p className="text-slate-300 text-[10px]">{p.description}</p></div>)}</div>
                            </section>}
                            {includedSections.skills && <section>
                                <h2 className="text-md font-bold text-purple-400 mb-2">Skills</h2>
                                <div className="flex flex-wrap gap-1">{resumeData.skills.map(s => <span key={s} className="bg-purple-400 text-slate-900 text-[9px] px-2 py-0.5 rounded-full font-bold">{s}</span>)}</div>
                            </section>}
                            {includedSections.education && <section>
                                <h2 className="text-md font-bold text-purple-400 mb-2">Education</h2>
                                <div className="text-xs"><h4 className="font-bold">{resumeData.education[0].degree}</h4><p className="text-slate-300">{resumeData.education[0].institution}</p></div>
                            </section>}
                        </div>
                    </div>
                )}
             </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderPage;