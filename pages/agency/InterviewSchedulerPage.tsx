import React, { useState, useMemo } from 'react';
import { CalendarIcon, PlusIcon, ChevronLeftIcon, ChevronRightIcon, ClockIcon } from '../../components/icons/Icons';
import { initialInterviews, initialInterviewers, Interview, Interviewer, getCandidateNameById, getInterviewerNameById } from '../../data/interviews';
import { talentData } from '../../data/talent';

const InterviewSchedulerPage: React.FC = () => {
    const [interviews, setInterviews] = useState<Interview[]>(initialInterviews);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingInterview, setEditingInterview] = useState<Interview | null>(null);

    const upcomingInterviews = useMemo(() => {
        const now = new Date();
        return interviews
            .filter(i => new Date(i.date + 'T' + i.time) >= now)
            .sort((a, b) => new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime())
            .slice(0, 5);
    }, [interviews]);

    const handleOpenModal = (interview: Interview | null = null) => {
        setEditingInterview(interview);
        setIsModalOpen(true);
    };

    const handleSave = (data: Omit<Interview, 'id'>) => {
        if (editingInterview) {
            setInterviews(interviews.map(i => i.id === editingInterview.id ? { ...editingInterview, ...data } : i));
        } else {
            const newInterview: Interview = { id: `int${Date.now()}`, ...data };
            setInterviews([...interviews, newInterview]);
        }
        setIsModalOpen(false);
    };
    
    const handleCancelInterview = (id: string) => {
        if (window.confirm("Are you sure you want to cancel this interview?")) {
            setInterviews(interviews.map(i => i.id === id ? { ...i, status: 'Cancelled' } : i));
        }
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <CalendarIcon className="w-10 h-10 text-slate-500" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Interview Scheduler</h1>
                            <p className="text-slate-700 dark:text-slate-400 mt-1">Schedule and manage interviews with potential candidates.</p>
                        </div>
                    </div>
                    <button onClick={() => handleOpenModal()} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                        <PlusIcon className="w-5 h-5 mr-2" />
                        Schedule Interview
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                        <CalendarView currentDate={currentDate} setCurrentDate={setCurrentDate} interviews={interviews} onSelectInterview={handleOpenModal} />
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 mb-4">Upcoming Interviews</h3>
                            <div className="space-y-3">
                                {upcomingInterviews.map(interview => (
                                    <div key={interview.id} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">{getCandidateNameById(interview.candidateId)}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(interview.date).toLocaleDateString()}</p>
                                        </div>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center"><ClockIcon className="w-3 h-3 mr-1"/>{interview.time} - {interview.type}</p>
                                    </div>
                                ))}
                                {upcomingInterviews.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No upcoming interviews.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isModalOpen && (
                <InterviewFormModal
                    interview={editingInterview}
                    onSave={handleSave}
                    onCancel={() => setIsModalOpen(false)}
                    onDelete={handleCancelInterview}
                />
            )}
        </>
    );
};


const CalendarView: React.FC<{
    currentDate: Date;
    setCurrentDate: (date: Date) => void;
    interviews: Interview[];
    onSelectInterview: (interview: Interview) => void;
}> = ({ currentDate, setCurrentDate, interviews, onSelectInterview }) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const eventsByDate = useMemo(() => {
        const map: Record<string, Interview[]> = {};
        interviews.forEach(i => {
            const date = new Date(i.date + 'T00:00:00');
            if(date.getFullYear() === year && date.getMonth() === month) {
                const day = date.getDate();
                if(!map[day]) map[day] = [];
                map[day].push(i);
            }
        });
        return map;
    }, [interviews, year, month]);

    const changeMonth = (offset: number) => {
        const newDate = new Date(currentDate);
        newDate.setMonth(currentDate.getMonth() + offset);
        setCurrentDate(newDate);
    };

    const typeColors: Record<string, string> = {
        'Technical': 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
        'HR': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        'Managerial': 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><ChevronLeftIcon className="w-5 h-5" /></button>
                <h3 className="text-xl font-semibold">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><ChevronRightIcon className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="py-2">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} className="border border-slate-100 dark:border-slate-700 min-h-[100px]"></div>)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    return (
                        <div key={day} className="border border-slate-100 dark:border-slate-700 min-h-[100px] p-1.5 text-left">
                            <span className="text-sm font-semibold">{day}</span>
                            <div className="mt-1 space-y-1 overflow-y-auto max-h-20">
                                {eventsByDate[day]?.map(event => (
                                    <button key={event.id} onClick={() => onSelectInterview(event)} className={`w-full text-left text-[10px] p-1 rounded truncate font-medium ${typeColors[event.type] || 'bg-slate-100'}`}>
                                        {event.time} {getCandidateNameById(event.candidateId)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const InterviewFormModal: React.FC<{
    interview: Interview | null;
    onSave: (data: Omit<Interview, 'id'>) => void;
    onCancel: () => void;
    onDelete: (id: string) => void;
}> = ({ interview, onSave, onCancel, onDelete }) => {
    const [formData, setFormData] = useState({
        candidateId: interview?.candidateId || '',
        interviewerId: interview?.interviewerId || '',
        date: interview?.date || new Date().toISOString().split('T')[0],
        time: interview?.time || '10:00',
        type: interview?.type || 'Technical',
        location: interview?.location || '',
        status: interview?.status || 'Scheduled',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as Omit<Interview, 'id'>);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b dark:border-slate-700"><h2 className="text-xl font-semibold">{interview ? 'Edit' : 'Schedule'} Interview</h2></div>
            <div className="p-6 space-y-4">
                <SelectField label="Candidate" name="candidateId" value={formData.candidateId} onChange={handleChange} required>
                    <option value="" disabled>Select a candidate</option>
                    {talentData.map(t => <option key={t.studentId} value={t.studentId}>{t.name}</option>)}
                </SelectField>
                <SelectField label="Interviewer" name="interviewerId" value={formData.interviewerId} onChange={handleChange} required>
                     <option value="" disabled>Select an interviewer</option>
                    {initialInterviewers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                </SelectField>
                <div className="grid grid-cols-2 gap-4">
                    <InputField label="Date" name="date" type="date" value={formData.date} onChange={handleChange} required />
                    <InputField label="Time" name="time" type="time" value={formData.time} onChange={handleChange} required />
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <SelectField label="Interview Type" name="type" value={formData.type} onChange={handleChange}>
                        <option>Technical</option><option>HR</option><option>Managerial</option>
                    </SelectField>
                    <SelectField label="Status" name="status" value={formData.status} onChange={handleChange}>
                        <option>Scheduled</option><option>Completed</option><option>Cancelled</option>
                    </SelectField>
                 </div>
                 <InputField label="Location / Meeting Link" name="location" value={formData.location} onChange={handleChange} placeholder="e.g., Google Meet URL" required />
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-900 flex justify-between items-center rounded-b-lg border-t dark:border-slate-700">
                <div>
                    {interview && <button type="button" onClick={() => onDelete(interview.id)} className="text-sm font-semibold text-red-600 hover:underline">Cancel Interview</button>}
                </div>
                <div className="flex space-x-3">
                    <button type="button" onClick={onCancel} className="bg-white dark:bg-slate-700 font-semibold py-2 px-4 rounded-md border dark:border-slate-600">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button>
                </div>
            </div>
          </form>
        </div>
    );
};

const InputField: React.FC<any> = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
    <input {...props} className="w-full p-2 border border-slate-300 rounded-md dark:bg-slate-700 dark:border-slate-600" />
  </div>
);
const SelectField: React.FC<any> = ({ label, children, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
        <select {...props} className="w-full p-2 border border-slate-300 rounded-md bg-white dark:bg-slate-700 dark:border-slate-600">{children}</select>
    </div>
);


export default InterviewSchedulerPage;
