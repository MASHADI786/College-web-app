
// data/college.ts

// --- Type Definitions ---
export interface Teacher {
  id: string;
  name: string;
  email: string;
  subjectIds: string[];
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  email: string;
  subjectIds: string[];
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  teacherId: string | null;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}

export interface DailyAttendance {
  [subjectId: string]: AttendanceRecord[];
}

export interface AttendanceData {
  [date: string]: DailyAttendance; // YYYY-MM-DD
}


// --- Initial Data ---
export const allSubjects: Subject[] = [
  { id: 'subj1', name: 'Computer Networks', code: 'CS301', teacherId: 'teach1' },
  { id: 'subj2', name: 'Database Management', code: 'CS302', teacherId: 'teach2' },
  { id: 'subj3', name: 'Operating Systems', code: 'CS303', teacherId: 'teach1' },
  { id: 'subj4', name: 'Theory of Computation', code: 'CS304', teacherId: null },
];

export const allTeachers: Teacher[] = [
  { id: 'teach1', name: 'Dr. Alan Turing', email: 'alan.t@college.edu', subjectIds: ['subj1', 'subj3'] },
  { id: 'teach2', name: 'Prof. Ada Lovelace', email: 'ada.l@college.edu', subjectIds: ['subj2'] },
  { id: 'teach3', name: 'Mr. Charles Babbage', email: 'charles.b@college.edu', subjectIds: [] },
];

export const allStudents: Student[] = [
  { id: 'stud1', studentId: 'S001', name: 'Alice Johnson', email: 'alice.j@student.college.edu', subjectIds: ['subj1', 'subj2'] },
  { id: 'stud2', studentId: 'S002', name: 'Bob Smith', email: 'bob.s@student.college.edu', subjectIds: ['subj1', 'subj3'] },
  { id: 'stud3', studentId: 'S003', name: 'Charlie Brown', email: 'charlie.b@student.college.edu', subjectIds: ['subj2', 'subj3'] },
  { id: 'stud4', studentId: 'S004', name: 'Diana Prince', email: 'diana.p@student.college.edu', subjectIds: ['subj1', 'subj2', 'subj3'] },
  { id: 'stud5', studentId: 'S005', name: 'Eve Adams', email: 'eve.a@student.college.edu', subjectIds: ['subj1'] },
];

const today = new Date().toISOString().split('T')[0];

export const attendanceData: AttendanceData = {
  [today]: {
    'subj1': [
      { studentId: 'stud1', status: 'Present' },
      { studentId: 'stud2', status: 'Present' },
      { studentId: 'stud4', status: 'Absent' },
      { studentId: 'stud5', status: 'Late' },
    ],
  },
};