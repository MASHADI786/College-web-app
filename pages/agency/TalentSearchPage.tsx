
import React, { useState, useMemo, useEffect } from 'react';
import { MagnifyingGlassIcon, StarIcon, AcademicCapIcon, BriefcaseIcon, CodeBracketIcon, IdentificationIcon, XMarkIcon, CheckCircleIcon } from '../../components/icons/Icons';
import { talentData, Talent, Availability } from '../../data/talent';
import { savedSearchesData } from '../../data/savedSearches';
import { searchState } from '../../data/searchState';

// --- Helper Components ---
const StarRating: React.FC<{ rating: number, size?: string }> = ({ rating, size = 'w-5 h-5' }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <StarIcon
        key={i}
        className={`${size} ${i < Math.round(rating) ? 'text-yellow-400' : 'text-slate-300'}`}
        fill="currentColor"
      />
    ))}
  </div>
);

// --- Main Page Component ---
const TalentSearchPage: React.FC<{ setActivePage: (page: string) => void }> = ({ setActivePage }) => {
    const [filters, setFilters] = useState({
        search: '',
        skills: [] as string[],
        availability: 'All' as 'All' | Availability,
        minRating: 0,
        minExperience: 0,
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewingTalent, setViewingTalent] = useState<Talent | null>(null);

    // ADDED: Check for filters from saved search on mount
    useEffect(() => {
        const savedFilters = searchState.getAndClear();
        if (savedFilters) {
            setFilters(savedFilters);
        }
    }, []);

    const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
    const [newSearchName, setNewSearchName] = useState('');
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);

    const allSkills = useMemo(() => {
        const skillSet = new Set<string>();
        talentData.forEach(p => p.skills.forEach(s => skillSet.add(s)));
        return Array.from(skillSet).sort();
    }, []);

    const filteredTalent = useMemo(() => {
        return talentData
            .filter(t => 
                (t.name.toLowerCase().includes(filters.search.toLowerCase()) || 
                 t.title.toLowerCase().includes(filters.search.toLowerCase()))
            )
            .filter(t => filters.skills.length === 0 || filters.skills.every(s => t.skills.includes(s)))
            .filter(t => filters.availability === 'All' || t.availability === filters.availability)
            .filter(t => t.rating >= filters.minRating)
            .filter(t => t.experienceYears >= filters.minExperience);
    }, [filters]);

    const handleViewProfile = (talent: Talent) => {
        setViewingTalent(talent);
        setIsModalOpen(true);
    };

    const handleSkillToggle = (skill: string) => {
        setFilters(prev => ({
            ...prev,
            skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
        }));
    };
    
    const filtersAreActive = useMemo(() => {
        return filters.search || filters.skills.length > 0 || filters.availability !== 'All' || filters.minRating > 0 || filters.minExperience > 0;
    }, [filters]);

    const handleSaveSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSearchName.trim()) return;

        const newSearch = {
            id: `search${Date.now()}`,
            name: newSearchName.trim(),
            filters: { ...filters },
        };
        savedSearchesData.push(newSearch);
        
        setShowSaveSuccess(true);
        setTimeout(() => {
            setShowSaveSuccess(false);
            setIsSaveModalOpen(false);
            setNewSearchName('');
        }, 2000);
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex items-center space-x-4">
                    <MagnifyingGlassIcon className="w-10 h-10 text-slate-500" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Talent Search</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-1">Search for freelancers based on skills, experience, and ratings.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    {/* Filter Sidebar */}
                    <aside className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700 space-y-6 sticky top-8">
                        <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">Filters</h3>
                        <InputField label="Keyword Search" value={filters.search} onChange={(e: any) => setFilters({...filters, search: e.target.value})} placeholder="Name, title..."/>
                        <div>
                           <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Skills</label>
                           <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
                               {allSkills.map(skill => (
                                   <label key={skill} className="flex items-center space-x-2 cursor-pointer">
                                       <input type="checkbox" checked={filters.skills.includes(skill)} onChange={() => handleSkillToggle(skill)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"/>
                                       <span className="text-slate-700 dark:text-slate-300">{skill}</span>
                                   </label>
                               ))}
                           </div>
                        </div>
                        <RadioGroup label="Availability" name="availability" value={filters.availability} options={['All', 'Available', 'Available Soon', 'Not Available']} onChange={(e: any) => setFilters({...filters, availability: e.target.value as any})} />
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Minimum Rating</label>
                            <div className="flex justify-between">
                                {[1,2,3,4,5].map(r => <button key={r} onClick={() => setFilters({...filters, minRating: r === filters.minRating ? 0 : r})} className={`p-1 rounded-full ${filters.minRating >= r ? 'text-yellow-400' : 'text-slate-300 dark:text-slate-600 hover:text-yellow-300'}`}><StarIcon className="w-6 h-6" fill="currentColor"/></button>)}
                            </div>
                        </div>
                         <SelectField label="Minimum Experience" name="minExperience" value={filters.minExperience} onChange={(e: any) => setFilters({...filters, minExperience: Number(e.target.value)})}>
                            <option value="0">Any Experience</option><option value="1">1+ Year</option><option value="2">2+ Years</option><option value="3">3+ Years</option>
                        </SelectField>
                         <button onClick={() => setFilters({ search: '', skills: [], availability: 'All', minRating: 0, minExperience: 0 })} className="w-full text-sm text-center text-red-500 hover:underline">Reset Filters</button>
                         <button onClick={() => setIsSaveModalOpen(true)} disabled={!filtersAreActive} className="w-full mt-4 text-sm font-semibold text-white bg-blue-600 py-2 rounded-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed">
                            Save Current Search
                        </button>
                    </aside>

                    {/* Talent Grid */}
                    <main className="lg:col-span-3">
                        <div className="mb-4">
                            <p className="font-semibold text-slate-800 dark:text-slate-200">{filteredTalent.length} freelancers found</p>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredTalent.map(talent => (
                                <TalentCard key={talent.studentId} talent={talent} onViewProfile={() => handleViewProfile(talent)} />
                            ))}
                             {filteredTalent.length === 0 && (
                                <div className="md:col-span-2 text-center py-16 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                                    <p className="text-slate-600 dark:text-slate-400">No freelancers match your criteria.</p>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>

            {isModalOpen && viewingTalent && (
                <TalentProfileModal talent={viewingTalent} onClose={() => setIsModalOpen(false)} />
            )}
            
            {isSaveModalOpen && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <form onSubmit={handleSaveSearch} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md">
                        <div className="p-6 border-b dark:border-slate-700">
                            <h2 className="text-xl font-semibold text-slate-800 dark:text-white">Save Search</h2>
                        </div>
                        <div className="p-6">
                            {showSaveSuccess ? (
                                <div className="text-center">
                                    <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto"/>
                                    <p className="mt-2 font-semibold text-slate-800 dark:text-white">Search Saved!</p>
                                </div>
                            ) : (
                                <>
                                    <label htmlFor="searchName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Search Name</label>
                                    <input
                                        id="searchName"
                                        type="text"
                                        value={newSearchName}
                                        onChange={(e) => setNewSearchName(e.target.value)}
                                        className="w-full p-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600"
                                        required
                                    />
                                </>
                            )}
                        </div>
                        {!showSaveSuccess && (
                            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-end space-x-3 rounded-b-lg border-t dark:border-slate-700">
                                <button type="button" onClick={() => setIsSaveModalOpen(false)} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                                <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </>
    );
};

// Sub-components
const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label htmlFor={props.name} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
        <input {...props} className="w-full p-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600 text-slate-800 dark:text-slate-200" />
    </div>
);
const RadioGroup: React.FC<any> = ({ label, options, ...props }) => (
     <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{label}</label>
        <div className="space-y-2">
            {options.map((opt: string) => (
                <label key={opt} className="flex items-center space-x-2 text-slate-700 dark:text-slate-300"><input type="radio" value={opt} checked={props.value === opt} {...props} /><span>{opt}</span></label>
            ))}
        </div>
    </div>
);
const SelectField: React.FC<any> = ({ label, children, ...props }) => (
    <div>
        <label htmlFor={props.name} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
        <select {...props} className="w-full p-2 border rounded-md bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200">{children}</select>
    </div>
);

const TalentCard: React.FC<{ talent: Talent, onViewProfile: () => void }> = ({ talent, onViewProfile }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 flex flex-col">
        <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold text-2xl flex items-center justify-center flex-shrink-0">{talent.avatarInitials}</div>
            <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-lg">{talent.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{talent.title}</p>
            </div>
        </div>
        <div className="mt-4"><StarRating rating={talent.rating} /></div>
        <div className="mt-4 flex flex-wrap gap-2 flex-grow">
            {talent.skills.slice(0, 4).map(skill => (
                <span key={skill} className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">{skill}</span>
            ))}
        </div>
        <div className="mt-6 flex space-x-2">
            <button onClick={() => alert(`Invitation sent to ${talent.name}`)} className="flex-1 bg-blue-100 text-blue-800 font-semibold py-2 rounded-md hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300">Invite to Project</button>
            <button onClick={onViewProfile} className="flex-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 font-semibold py-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200">View Full Profile</button>
        </div>
    </div>
);

const TalentProfileModal: React.FC<{ talent: Talent; onClose: () => void; }> = ({ talent, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-3xl relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-3xl leading-none">&times;</button>
            <div className="p-8 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center space-x-6 pb-6 border-b dark:border-slate-700">
                    <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold text-4xl flex items-center justify-center flex-shrink-0">{talent.avatarInitials}</div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{talent.name}</h2>
                        <p className="text-slate-600 dark:text-slate-400">{talent.title}</p>
                        <div className="mt-2 flex items-center space-x-2"><StarRating rating={talent.rating} size="w-6 h-6"/><span className="font-bold text-xl text-slate-800 dark:text-white">{talent.rating.toFixed(1)}</span></div>
                    </div>
                </div>
                <div className="mt-6 space-y-6">
                    <p className="text-sm text-slate-600 dark:text-slate-300">{talent.bio}</p>
                    <Section icon={CodeBracketIcon} title="Skills">
                        <div className="flex flex-wrap gap-2">
                            {talent.skills.map(skill => <span key={skill} className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}
                        </div>
                    </Section>
                    <Section icon={BriefcaseIcon} title="Experience">
                        <div className="space-y-3">{talent.experience.map(exp => (
                            <div key={exp.id}><h4 className="font-medium dark:text-slate-200">{exp.role} at {exp.company}</h4><p className="text-xs text-slate-500 dark:text-slate-400">{exp.startDate} - {exp.endDate}</p><p className="text-sm text-slate-600 dark:text-slate-300">{exp.description}</p></div>
                        ))}</div>
                    </Section>
                     <Section icon={AcademicCapIcon} title="Education">
                        <div className="space-y-3">{talent.education.map(edu => (
                            <div key={edu.id}><h4 className="font-medium dark:text-slate-200">{edu.degree}</h4><p className="text-sm text-slate-600 dark:text-slate-300">{edu.institution}</p><p className="text-xs text-slate-500 dark:text-slate-400">{edu.startDate} - {edu.endDate}</p></div>
                        ))}</div>
                    </Section>
                     <Section icon={IdentificationIcon} title="Projects">
                         <div className="space-y-3">{talent.projects.map(proj => (
                            <div key={proj.id}><a href={proj.url} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">{proj.title}</a><p className="text-sm text-slate-600 dark:text-slate-300">{proj.description}</p></div>
                        ))}</div>
                    </Section>
                </div>
            </div>
        </div>
    </div>
);

const Section: React.FC<{ title: string; icon: React.FC<any>; children: React.ReactNode }> = ({ title, icon: Icon, children }) => (
    <div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2 flex items-center"><Icon className="w-5 h-5 mr-2 text-slate-400"/>{title}</h3>
        <div className="border-l-2 border-slate-200 dark:border-slate-700 pl-4">{children}</div>
    </div>
);


export default TalentSearchPage;
