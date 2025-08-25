export interface CourseAnalytics {
  id: string;
  title: string;
  instructor: string;
  enrolledStudents: number;
  averageProgress: number; // percentage
  averageScore: number; // percentage
  engagementLevel: 'High' | 'Medium' | 'Low';
}

export interface OverallStats {
  totalCourses: number;
  totalEnrollments: number;
  avgCompletionRate: number;
  mostPopularCourse: string;
}

export interface EngagementDataPoint {
  month: string;
  activeStudents: number;
}

export const courseAnalyticsData: CourseAnalytics[] = [
  { id: 'c1', title: 'Advanced React Patterns', instructor: 'Jane Doe', enrolledStudents: 125, averageProgress: 78, averageScore: 85, engagementLevel: 'High' },
  { id: 'c2', title: 'Node.js Masterclass', instructor: 'John Smith', enrolledStudents: 210, averageProgress: 65, averageScore: 79, engagementLevel: 'High' },
  { id: 'c3', title: 'UI/UX Design Fundamentals', instructor: 'Sarah Adams', enrolledStudents: 180, averageProgress: 85, averageScore: 91, engagementLevel: 'Medium' },
  { id: 'c4', title: 'Data Structures in Python', instructor: 'Michael Brown', enrolledStudents: 95, averageProgress: 55, averageScore: 72, engagementLevel: 'Medium' },
  { id: 'c5', title: 'The Complete 2024 Web Development Bootcamp', instructor: 'Dr. Angela Yu', enrolledStudents: 350, averageProgress: 88, averageScore: 90, engagementLevel: 'High' },
];

export const overallStats: OverallStats = {
  totalCourses: 5,
  totalEnrollments: 960,
  avgCompletionRate: 74,
  mostPopularCourse: 'The Complete 2024 Web Development Bootcamp',
};

export const engagementOverTimeData: EngagementDataPoint[] = [
  { month: 'Mar', activeStudents: 650 },
  { month: 'Apr', activeStudents: 710 },
  { month: 'May', activeStudents: 750 },
  { month: 'Jun', activeStudents: 820 },
  { month: 'Jul', activeStudents: 890 },
  { month: 'Aug', activeStudents: 930 },
];
