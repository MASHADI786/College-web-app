import React, { useState, useMemo } from 'react';
import { ArchiveBoxIcon, PlusIcon, PencilIcon, TrashIcon, XMarkIcon, DocumentArrowUpIcon, PaperClipIcon } from '../../components/icons/Icons';
import { initialTemplates, ProjectTemplate, MilestoneTemplate, Attachment } from '../../data/templates';

// Main Component
const ProjectTemplatesPage: React.FC = () => {
    const [templates, setTemplates] = useState<ProjectTemplate[]>(initialTemplates);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<ProjectTemplate | null>(null);

    const handleOpenModal = (template: ProjectTemplate | null = null) => {
        setEditingTemplate(template);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTemplate(null);
    };

    const handleSave = (data: Omit<ProjectTemplate, 'id'>) => {
        if (editingTemplate) {
            // Edit existing template
            const updatedTemplate = { ...editingTemplate, ...data };
            setTemplates(prev => prev.map(t => t.id === editingTemplate.id ? updatedTemplate : t));
        } else {
            // Create new template
            const newTemplate: ProjectTemplate = {
                id: `tmpl${Date.now()}`,
                ...data,
            };
            setTemplates(prev => [newTemplate, ...prev]);
        }
        closeModal();
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this project template?')) {
            setTemplates(prev => prev.filter(t => t.id !== id));
        }
    };

    const handleUseTemplate = (title: string) => {
        alert(`Using template "${title}" to create a new job posting.`);
        // In a real app, this would navigate to the Post a New Job page
        // with the form pre-filled with template data.
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <ArchiveBoxIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Project Templates</h1>
                            <p className="text-slate-700 dark:text-slate-400 mt-1">Create and use templates for recurring project types.</p>
                        </div>
                    </div>
                    <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Create New Template
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map(template => (
                        <div key={template.id} className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold text-slate-800 dark:text-white text-lg">{template.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 h-20 overflow-hidden">{template.description}</p>
                                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-sm space-y-2">
                                    <p><strong>{template.skills.length}</strong> required skills</p>
                                    <p><strong>{template.milestones.length}</strong> predefined milestones</p>
                                    <p className="flex items-center"><PaperClipIcon className="w-4 h-4 mr-2 text-slate-400"/><strong>{template.attachments.length}</strong> file attachments</p>
                                </div>
                            </div>
                            <div className="mt-6 flex items-center justify-between">
                                <button onClick={() => handleUseTemplate(template.title)} className="flex items-center bg-blue-100 text-blue-800 font-semibold py-2 px-4 rounded-md hover:bg-blue-200 transition-colors text-sm dark:bg-blue-900/50 dark:text-blue-300">
                                    <DocumentArrowUpIcon className="w-4 h-4 mr-2"/> Use Template
                                </button>
                                <div className="flex items-center space-x-2">
                                    <button onClick={() => handleOpenModal(template)} title="Edit" className="p-2 text-slate-500 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600"><PencilIcon className="w-4 h-4"/></button>
                                    <button onClick={() => handleDelete(template.id)} title="Delete" className="p-2 text-slate-500 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50"><TrashIcon className="w-4 h-4"/></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {isModalOpen && (
                <TemplateFormModal
                    template={editingTemplate}
                    onSave={handleSave}
                    onCancel={closeModal}
                />
            )}
        </>
    );
};


// Form Modal Component
const TemplateFormModal: React.FC<{
    template: ProjectTemplate | null;
    onSave: (data: Omit<ProjectTemplate, 'id'>) => void;
    onCancel: () => void;
}> = ({ template, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        title: template?.title || '',
        description: template?.description || '',
        skills: template?.skills || [],
        milestones: template?.milestones.length > 0 ? template.milestones : [{ id: `m${Date.now()}`, description: '', amount: 0 }],
        attachments: template?.attachments || [],
    });
    const [currentSkill, setCurrentSkill] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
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

    const handleMilestoneChange = (id: string, field: 'description' | 'amount', value: string | number) => {
        setFormData(prev => ({
            ...prev,
            milestones: prev.milestones.map(m => m.id === id ? { ...m, [field]: value } : m)
        }));
    };

    const addMilestone = () => {
        setFormData(prev => ({
            ...prev,
            milestones: [...prev.milestones, { id: `m${Date.now()}`, description: '', amount: 0 }]
        }));
    };

    const removeMilestone = (id: string) => {
        if (formData.milestones.length > 1) {
            setFormData(prev => ({ ...prev, milestones: prev.milestones.filter(m => m.id !== id) }));
        }
    };

    const processFiles = (files: FileList | File[]) => {
        const newAttachments = Array.from(files).map(file => ({
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
            type: file.type,
        }));
        setFormData(prev => ({...prev, attachments: [...prev.attachments, ...newAttachments]}));
    };
    
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) processFiles(e.target.files);
    };

    const handleDragEvents = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(e.dataTransfer.files);
        }
    };

    const removeAttachment = (name: string) => {
        setFormData(prev => ({...prev, attachments: prev.attachments.filter(att => att.name !== name)}));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{template ? 'Edit' : 'Create'} Project Template</h2>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <InputField name="title" label="Template Title" value={formData.title} onChange={handleChange} required />
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                    <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={3} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" required />
                </div>
                <div>
                    <label htmlFor="skills-modal" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Required Skills</label>
                    <div className="p-2 border rounded-md flex flex-wrap gap-2 dark:border-slate-600">
                        {formData.skills.map(skill => (
                            <span key={skill} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-blue-900/50 dark:text-blue-300">
                                {skill}
                                <button type="button" onClick={() => removeSkill(skill)} className="ml-2"><XMarkIcon className="w-4 h-4"/></button>
                            </span>
                        ))}
                        <input id="skills-modal" type="text" value={currentSkill} onChange={(e) => setCurrentSkill(e.target.value)} onKeyDown={handleSkillKeyDown} className="flex-grow p-1 text-sm outline-none bg-transparent" placeholder="Type skill and press Enter..." />
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Milestones</h3>
                    <div className="space-y-2">
                        {formData.milestones.map((m, index) => (
                            <div key={m.id} className="flex items-center gap-2">
                                <input type="text" value={m.description} onChange={e => handleMilestoneChange(m.id, 'description', e.target.value)} placeholder={`Milestone ${index + 1} Description`} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" required />
                                <input type="number" value={m.amount} onChange={e => handleMilestoneChange(m.id, 'amount', Number(e.target.value))} placeholder="Amount (₹)" className="w-40 p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" required />
                                <button type="button" onClick={() => removeMilestone(m.id)} disabled={formData.milestones.length <= 1} className="p-2 text-slate-400 hover:text-red-500 disabled:opacity-50"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={addMilestone} className="text-sm font-semibold text-blue-600 hover:underline mt-2">+ Add Milestone</button>
                </div>
                <div>
                    <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">File Attachments</h3>
                    <div
                        onDragEnter={handleDragEvents} onDragLeave={handleDragEvents} onDragOver={handleDragEvents} onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer ${isDragging ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/50' : 'border-slate-300 dark:border-slate-600 hover:border-slate-400'}`}
                    >
                        <input ref={fileInputRef} type="file" multiple onChange={handleFileSelect} className="hidden" />
                        <DocumentArrowUpIcon className="w-8 h-8 mx-auto text-slate-400"/>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Drag & drop files here, or click to select files</p>
                    </div>
                     {formData.attachments.length > 0 && <div className="mt-4 space-y-2">
                        {formData.attachments.map(att => (
                            <div key={att.name} className="flex items-center justify-between bg-slate-100 dark:bg-slate-700 p-2 rounded-md text-sm">
                                <div className="flex items-center">
                                    <PaperClipIcon className="w-4 h-4 mr-2 text-slate-500 dark:text-slate-400"/>
                                    <span className="font-medium text-slate-800 dark:text-slate-200">{att.name}</span>
                                    <span className="text-slate-500 dark:text-slate-400 ml-2">({att.size})</span>
                                </div>
                                <button type="button" onClick={() => removeAttachment(att.name)} className="p-1 text-slate-400 hover:text-red-500"><XMarkIcon className="w-4 h-4"/></button>
                            </div>
                        ))}
                    </div>}
                </div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t border-slate-200 dark:border-slate-700">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save Template</button>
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
        className="w-full p-2 border border-slate-300 rounded-md text-sm dark:bg-slate-700 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

export default ProjectTemplatesPage;