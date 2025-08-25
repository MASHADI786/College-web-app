import React, { useState, useMemo } from 'react';
import { CheckBadgeIcon } from '../../components/icons/CheckBadgeIcon';
import { PlusIcon } from '../../components/icons/PlusIcon';
import { PencilIcon } from '../../components/icons/PencilIcon';
import { TrashIcon } from '../../components/icons/TrashIcon';
import { allSubjects as initialSubjects, allTeachers as initialTeachers, allStudents as initialStudents, attendanceData as initialAttendance, Subject, Teacher, Student, AttendanceData, AttendanceStatus } from '../../data/college';

const TabButton: React.FC<{ name: string; label: string; activeTab: string; setActiveTab: (name: string) => void; }> = ({ name, label, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(name)}
        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === name
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-700 hover:border-slate-300'
            }`}
    >
        {label}
    </button>
);


// Main Page Component
const AttendanceTrackingPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
    const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [attendanceData, setAttendanceData] = useState<AttendanceData>(initialAttendance);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);

    const openModal = (content: React.ReactNode) => {
        setModalContent(content);
        setIsModalOpen(true);
    };
    const closeModal = () => {
        setIsModalOpen(false);
        setModalContent(null);
    };
    
    const componentProps = { 
        subjects, teachers, students, attendanceData,
        setSubjects, setTeachers, setStudents, setAttendanceData,
        openModal, closeModal
    };

    return (
        <>
            <div className="space-y-8">
                <div className="flex items-center space-x-4">
                    <CheckBadgeIcon className="w-10 h-10 text-slate-500" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Attendance Tracking</h1>
                        <p className="text-slate-600 mt-1">Monitor attendance and manage teachers, students, and subjects.</p>
                    </div>
                </div>

                <div className="border-b border-slate-200">
                    <nav className="-mb-px flex space-x-6">
                        <TabButton name="dashboard" label="Attendance Dashboard" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="teachers" label="Manage Teachers" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="students" label="Manage Students" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="subjects" label="Manage Subjects" activeTab={activeTab} setActiveTab={setActiveTab} />
                    </nav>
                </div>

                <div>
                    {activeTab === 'dashboard' && <AttendanceDashboard {...componentProps} />}
                    {activeTab === 'teachers' && <ManageTeachers {...componentProps} />}
                    {activeTab === 'students' && <ManageStudents {...componentProps} />}
                    {activeTab === 'subjects' && <ManageSubjects {...componentProps} />}
                </div>
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    {modalContent}
                </div>
            )}
        </>
    );
};


// --- Attendance Dashboard ---
const AttendanceDashboard = ({ subjects, teachers, students, attendanceData, openModal, closeModal, setAttendanceData }: any) => {
    const today = new Date().toISOString().split('T')[0];
    const [filters, setFilters] = useState({ date: today, subjectId: '', teacherId: '' });

    const displayData = useMemo(() => {
        const dailyRecords = attendanceData[filters.date];
        if (!dailyRecords) return [];
        
        let subjectIds = Object.keys(dailyRecords);

        if (filters.subjectId) {
            subjectIds = subjectIds.filter(id => id === filters.subjectId);
        }
        if (filters.teacherId) {
            const teacherSubjectIds = subjects.filter((s: Subject) => s.teacherId === filters.teacherId).map((s: Subject) => s.id);
            subjectIds = subjectIds.filter(id => teacherSubjectIds.includes(id));
        }

        const result: any[] = [];
        subjectIds.forEach(subjectId => {
            const subject = subjects.find((s: Subject) => s.id === subjectId);
            dailyRecords[subjectId]?.forEach(record => {
                const student = students.find((s: Student) => s.id === record.studentId);
                if (student) {
                    result.push({ ...record, studentName: student.name, studentIdentifier: student.studentId, subjectName: subject?.name });
                }
            });
        });
        return result;
    }, [filters, attendanceData, subjects, students]);

    const handleTakeAttendance = () => {
        openModal(<TakeAttendanceForm subjects={subjects} students={students} attendanceData={attendanceData} setAttendanceData={setAttendanceData} onCancel={closeModal} />);
    };
    
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <h2 className="text-xl font-semibold text-slate-800">Attendance Records</h2>
                 <button onClick={handleTakeAttendance} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"><PlusIcon className="w-5 h-5 mr-2"/>Take Attendance</button>
            </div>
             <div className="bg-white p-4 rounded-lg border flex gap-4">
                <input type="date" value={filters.date} onChange={e => setFilters({...filters, date: e.target.value})} className="p-2 border rounded"/>
                <select value={filters.subjectId} onChange={e => setFilters({...filters, subjectId: e.target.value})} className="p-2 border rounded bg-white">
                    <option value="">All Subjects</option>
                    {subjects.map((s: Subject) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                 <select value={filters.teacherId} onChange={e => setFilters({...filters, teacherId: e.target.value})} className="p-2 border rounded bg-white">
                    <option value="">All Teachers</option>
                    {teachers.map((t: Teacher) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
            </div>
            <div className="bg-white rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                        <tr><th className="p-3">Student Name</th><th className="p-3">Student ID</th><th className="p-3">Subject</th><th className="p-3">Status</th></tr>
                    </thead>
                    <tbody>
                        {displayData.map((rec, i) => (
                            <tr key={i} className="border-b last:border-0 hover:bg-slate-50">
                                <td className="p-3 font-medium text-slate-800">{rec.studentName}</td><td className="p-3">{rec.studentIdentifier}</td><td className="p-3">{rec.subjectName}</td><td className="p-3"><span className={`px-2 py-1 text-xs rounded-full font-semibold ${rec.status === 'Present' ? 'bg-green-100 text-green-800' : rec.status === 'Absent' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{rec.status}</span></td>
                            </tr>
                        ))}
                         {displayData.length === 0 && <tr><td colSpan={4} className="p-16 text-center text-slate-500">No records found for this date/filter.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

// --- Manage Teachers ---
const ManageTeachers = ({ subjects, teachers, setTeachers, setSubjects, openModal, closeModal }: any) => {
    
    const handleSave = (teacher: Teacher, isNew: boolean) => {
        if (isNew) {
            setTeachers((prev: Teacher[]) => [...prev, { ...teacher, id: `teach${Date.now()}` }]);
        } else {
            setTeachers((prev: Teacher[]) => prev.map(t => t.id === teacher.id ? teacher : t));
        }

        // Update subject assignments
        setSubjects((prevSubjects: Subject[]) => {
            // Remove teacher from subjects they no longer teach
            const updatedSubjects = prevSubjects.map(s => s.teacherId === teacher.id && !teacher.subjectIds.includes(s.id) ? { ...s, teacherId: null } : s);
            // Assign teacher to new subjects
            return updatedSubjects.map(s => teacher.subjectIds.includes(s.id) ? { ...s, teacherId: teacher.id } : s);
        });
        closeModal();
    };

    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure you want to delete this teacher?")) {
            setTeachers((prev: Teacher[]) => prev.filter(t => t.id !== id));
            setSubjects((prev: Subject[]) => prev.map(s => s.teacherId === id ? { ...s, teacherId: null } : s));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Teacher Directory</h2>
                <button onClick={() => openModal(<TeacherForm subjects={subjects} onSave={(t: Teacher) => handleSave(t, true)} onCancel={closeModal} />)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"><PlusIcon className="w-5 h-5 mr-2"/>Add Teacher</button>
            </div>
             <div className="bg-white rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                        <tr><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Subjects</th><th className="p-3 text-right">Actions</th></tr>
                    </thead>
                    <tbody>
                        {teachers.map((t: Teacher) => (
                            <tr key={t.id} className="border-b last:border-0 hover:bg-slate-50">
                                <td className="p-3 font-medium text-slate-800">{t.name}</td><td className="p-3">{t.email}</td><td className="p-3 text-xs">{t.subjectIds.map(id => subjects.find((s:Subject) => s.id === id)?.name).join(', ')}</td>
                                <td className="p-3 text-right">
                                    <div className="flex justify-end space-x-2">
                                        <button onClick={() => openModal(<TeacherForm teacher={t} subjects={subjects} onSave={(teacher: Teacher) => handleSave(teacher, false)} onCancel={closeModal} />)} className="p-2 text-slate-500 rounded-md hover:bg-slate-200"><PencilIcon className="w-4 h-4"/></button>
                                        <button onClick={() => handleDelete(t.id)} className="p-2 text-slate-500 rounded-md hover:bg-red-100"><TrashIcon className="w-4 h-4"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

// --- Manage Students ---
const ManageStudents = ({ students, subjects, setStudents, setAttendanceData, openModal, closeModal }: any) => {
    
    const handleSave = (student: Student, isNew: boolean) => {
        if (isNew) {
            setStudents((prev: Student[]) => [...prev, { ...student, id: `stud${Date.now()}` }]);
        } else {
            setStudents((prev: Student[]) => prev.map(s => s.id === student.id ? student : s));
        }
        closeModal();
    };
    
    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure? This will remove the student and all their attendance records.")) {
            setStudents((prev: Student[]) => prev.filter(s => s.id !== id));
            // Also remove from attendance data
            setAttendanceData((prev: AttendanceData) => {
                const newData = { ...prev };
                for (const date in newData) {
                    for (const subjectId in newData[date]) {
                        newData[date][subjectId] = newData[date][subjectId].filter(rec => rec.studentId !== id);
                    }
                }
                return newData;
            });
        }
    };

     return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Student Roster</h2>
                <button onClick={() => openModal(<StudentForm subjects={subjects} onSave={(s: Student) => handleSave(s, true)} onCancel={closeModal} />)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"><PlusIcon className="w-5 h-5 mr-2"/>Add Student</button>
            </div>
             <div className="bg-white rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                        <tr><th className="p-3">Name</th><th className="p-3">Student ID</th><th className="p-3">Email</th><th className="p-3">Enrolled Subjects</th><th className="p-3 text-right">Actions</th></tr>
                    </thead>
                    <tbody>
                        {students.map((s: Student) => (
                            <tr key={s.id} className="border-b last:border-0 hover:bg-slate-50">
                                <td className="p-3 font-medium text-slate-800">{s.name}</td><td className="p-3">{s.studentId}</td><td className="p-3">{s.email}</td><td className="p-3 text-xs">{s.subjectIds.map(id => subjects.find((sub:Subject) => sub.id === id)?.name).join(', ')}</td>
                                 <td className="p-3 text-right">
                                     <div className="flex justify-end space-x-2">
                                        <button onClick={() => openModal(<StudentForm student={s} subjects={subjects} onSave={(student: Student) => handleSave(student, false)} onCancel={closeModal} />)} className="p-2 text-slate-500 rounded-md hover:bg-slate-200"><PencilIcon className="w-4 h-4"/></button>
                                        <button onClick={() => handleDelete(s.id)} className="p-2 text-slate-500 rounded-md hover:bg-red-100"><TrashIcon className="w-4 h-4"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

// --- Manage Subjects ---
const ManageSubjects = ({ subjects, teachers, setSubjects, setStudents, setTeachers, openModal, closeModal }: any) => {
    
    const handleSave = (subject: Subject, isNew: boolean) => {
        if (isNew) {
            setSubjects((prev: Subject[]) => [...prev, { ...subject, id: `subj${Date.now()}` }]);
        } else {
            setSubjects((prev: Subject[]) => prev.map(s => s.id === subject.id ? subject : s));
        }

        // Update teacher assignments
        setTeachers((prevTeachers: Teacher[]) => {
            const updatedTeachers = prevTeachers.map(t => {
                let newSubjectIds = t.subjectIds.filter(id => id !== subject.id);
                if (subject.teacherId === t.id) {
                    newSubjectIds.push(subject.id);
                }
                return { ...t, subjectIds: [...new Set(newSubjectIds)] };
            });
            return updatedTeachers;
        });

        closeModal();
    };
    
    const handleDelete = (id: string) => {
        if (window.confirm("Are you sure? This will unenroll all students and unassign the teacher from this subject.")) {
            setSubjects((prev: Subject[]) => prev.filter(s => s.id !== id));
            setStudents((prev: Student[]) => prev.map(s => ({...s, subjectIds: s.subjectIds.filter(sid => sid !== id) })));
            setTeachers((prev: Teacher[]) => prev.map(t => ({...t, subjectIds: t.subjectIds.filter(sid => sid !== id) })));
        }
    };
    
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Subject Catalog</h2>
                <button onClick={() => openModal(<SubjectForm teachers={teachers} onSave={(s: Subject) => handleSave(s, true)} onCancel={closeModal} />)} className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"><PlusIcon className="w-5 h-5 mr-2"/>Add Subject</button>
            </div>
             <div className="bg-white rounded-lg border overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left">
                        <tr><th className="p-3">Subject Name</th><th className="p-3">Code</th><th className="p-3">Assigned Teacher</th><th className="p-3 text-right">Actions</th></tr>
                    </thead>
                    <tbody>
                        {subjects.map((s: Subject) => (
                            <tr key={s.id} className="border-b last:border-0 hover:bg-slate-50">
                                <td className="p-3 font-medium text-slate-800">{s.name}</td><td className="p-3">{s.code}</td><td className="p-3">{teachers.find((t:Teacher) => t.id === s.teacherId)?.name || 'Unassigned'}</td>
                                 <td className="p-3 text-right">
                                     <div className="flex justify-end space-x-2">
                                        <button onClick={() => openModal(<SubjectForm subject={s} teachers={teachers} onSave={(subject: Subject) => handleSave(subject, false)} onCancel={closeModal} />)} className="p-2 text-slate-500 rounded-md hover:bg-slate-200"><PencilIcon className="w-4 h-4"/></button>
                                        <button onClick={() => handleDelete(s.id)} className="p-2 text-slate-500 rounded-md hover:bg-red-100"><TrashIcon className="w-4 h-4"/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

// --- MODAL FORMS ---

const TeacherForm: React.FC<{ teacher?: Teacher, subjects: Subject[], onSave: (data: Teacher) => void, onCancel: () => void }> = ({ teacher, subjects, onSave, onCancel }) => {
    const [data, setData] = useState(teacher || { id: '', name: '', email: '', subjectIds: [] });
    
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const values = Array.from(e.target.selectedOptions, option => option.value);
        setData({ ...data, subjectIds: values });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(data);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">{teacher ? 'Edit' : 'Add'} Teacher</h2></div>
            <div className="p-6 space-y-4">
                <div><label className="block text-sm font-medium mb-1">Name</label><input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full p-2 border rounded" required /></div>
                <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="w-full p-2 border rounded" required /></div>
                <div><label className="block text-sm font-medium mb-1">Subjects</label><select multiple value={data.subjectIds} onChange={handleSelectChange} className="w-full p-2 border rounded h-32 bg-white">{subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3"><button type="button" onClick={onCancel} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button><button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button></div>
        </form>
    );
};

const StudentForm: React.FC<{ student?: Student, subjects: Subject[], onSave: (data: Student) => void, onCancel: () => void }> = ({ student, subjects, onSave, onCancel }) => {
    const [data, setData] = useState(student || { id: '', studentId: '', name: '', email: '', subjectIds: [] });
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const values = Array.from(e.target.selectedOptions, option => option.value);
        setData({ ...data, subjectIds: values });
    };
    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(data); };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">{student ? 'Edit' : 'Add'} Student</h2></div>
            <div className="p-6 space-y-4">
                 <div><label className="block text-sm font-medium mb-1">Name</label><input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full p-2 border rounded" required /></div>
                 <div><label className="block text-sm font-medium mb-1">Student ID</label><input type="text" value={data.studentId} onChange={e => setData({...data, studentId: e.target.value})} className="w-full p-2 border rounded" required /></div>
                <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="w-full p-2 border rounded" required /></div>
                <div><label className="block text-sm font-medium mb-1">Enrolled Subjects</label><select multiple value={data.subjectIds} onChange={handleSelectChange} className="w-full p-2 border rounded h-32 bg-white">{subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3"><button type="button" onClick={onCancel} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button><button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button></div>
        </form>
    );
};

const SubjectForm: React.FC<{ subject?: Subject, teachers: Teacher[], onSave: (data: Subject) => void, onCancel: () => void }> = ({ subject, teachers, onSave, onCancel }) => {
    const [data, setData] = useState(subject || { id: '', name: '', code: '', teacherId: null });
    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(data); };
    
    return (
         <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">{subject ? 'Edit' : 'Add'} Subject</h2></div>
            <div className="p-6 space-y-4">
                 <div><label className="block text-sm font-medium mb-1">Subject Name</label><input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full p-2 border rounded" required /></div>
                 <div><label className="block text-sm font-medium mb-1">Subject Code</label><input type="text" value={data.code} onChange={e => setData({...data, code: e.target.value})} className="w-full p-2 border rounded" required /></div>
                 <div><label className="block text-sm font-medium mb-1">Assigned Teacher</label><select value={data.teacherId || ''} onChange={e => setData({...data, teacherId: e.target.value || null})} className="w-full p-2 border rounded bg-white"><option value="">Unassigned</option>{teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3"><button type="button" onClick={onCancel} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button><button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save</button></div>
        </form>
    );
};

const TakeAttendanceForm: React.FC<{ subjects: Subject[], students: Student[], attendanceData: AttendanceData, setAttendanceData: Function, onCancel: () => void }> = ({ subjects, students, attendanceData, setAttendanceData, onCancel }) => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [subjectId, setSubjectId] = useState('');
    const [records, setRecords] = useState<Record<string, AttendanceStatus>>({});

    const studentsForSubject = useMemo(() => {
        if (!subjectId) return [];
        return students.filter(s => s.subjectIds.includes(subjectId));
    }, [subjectId, students]);

    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setRecords(prev => ({ ...prev, [studentId]: status }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setAttendanceData((prev: AttendanceData) => {
            const newAttendanceData = { ...prev };
            const newDailyRecords = newAttendanceData[date] ? { ...newAttendanceData[date] } : {};
            newDailyRecords[subjectId] = Object.entries(records).map(([studentId, status]) => ({ studentId, status }));
            newAttendanceData[date] = newDailyRecords;
            return newAttendanceData;
        });
        onCancel();
    };
    
    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6 border-b"><h2 className="text-xl font-semibold">Take Attendance</h2></div>
            <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <select value={subjectId} onChange={e => setSubjectId(e.target.value)} className="p-2 border rounded bg-white" required><option value="" disabled>Select Subject</option>{subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} className="p-2 border rounded" required />
                </div>
                {subjectId && (
                    <div className="max-h-64 overflow-y-auto border rounded-md">
                        <table className="w-full text-sm">
                           <tbody>
                            {studentsForSubject.map(s => (
                                <tr key={s.id} className="border-b last:border-0">
                                    <td className="p-3 font-medium">{s.name} ({s.studentId})</td>
                                    <td className="p-3 flex justify-end space-x-2">
                                        {(['Present', 'Absent', 'Late'] as const).map(status => (
                                            <label key={status} className="flex items-center space-x-1 cursor-pointer"><input type="radio" name={`status-${s.id}`} value={status} checked={records[s.id] === status} onChange={() => handleStatusChange(s.id, status)} className="form-radio" /><span>{status}</span></label>
                                        ))}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {studentsForSubject.length === 0 && <p className="text-center p-8 text-slate-500">No students enrolled in this subject.</p>}
                    </div>
                )}
            </div>
            <div className="p-4 bg-slate-50 flex justify-end space-x-3"><button type="button" onClick={onCancel} className="bg-white font-semibold py-2 px-4 rounded-md border">Cancel</button><button type="submit" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">Save Attendance</button></div>
        </form>
    );
};

export default AttendanceTrackingPage;