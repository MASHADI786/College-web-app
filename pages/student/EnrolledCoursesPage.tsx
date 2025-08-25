
import React, { useState } from 'react';
import { BookOpenIcon } from '../../components/icons/Icons';
import CoursePlayerPage from './CoursePlayerPage';
import { Course } from '../../App';

interface EnrolledCoursesPageProps {
  enrolledCourses: Course[];
}

const EnrolledCoursesPage: React.FC<EnrolledCoursesPageProps> = ({ enrolledCourses }) => {
  const [viewingCourse, setViewingCourse] = useState<Course | null>(null);
  const [completionStatus, setCompletionStatus] = useState<Record<string, Set<string>>>({});

  const getTotalItems = (course: Course) => {
    if (!course.curriculum) return 0;
    return course.curriculum.reduce((acc, chapter) => acc + chapter.items.length, 0);
  };

  const handleItemCompletion = (courseId: string, itemId: string) => {
    setCompletionStatus(prev => {
      const newStatus = { ...prev };
      const completedForCourse = new Set(newStatus[courseId] || []);
      completedForCourse.add(itemId);
      newStatus[courseId] = completedForCourse;
      return newStatus;
    });
  };


  if (viewingCourse) {
    return (
      <CoursePlayerPage 
        course={viewingCourse} 
        onBack={() => setViewingCourse(null)}
        completedItems={completionStatus[viewingCourse.id] || new Set()}
        onItemComplete={(itemId) => handleItemCompletion(viewingCourse.id, itemId)}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <BookOpenIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-black">Enrolled Courses</h1>
          <p className="text-black mt-1">View and manage all the courses you are currently enrolled in.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledCourses.map((course) => {
           const totalItems = getTotalItems(course);
           const completedItemsCount = completionStatus[course.id]?.size || 0;
           const progress = totalItems > 0 ? Math.round((completedItemsCount / totalItems) * 100) : 0;

           return (
              <div key={course.id} className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                  <h3 className="font-semibold text-black">{course.title}</h3>
                  <p className="text-sm text-black mt-1">by {course.instructor}</p>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-black">Progress</span>
                    <span className="text-xs font-medium text-blue-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                  </div>
                  <button 
                    onClick={() => setViewingCourse(course)}
                    className="w-full mt-4 bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    disabled={!course.curriculum || course.curriculum.length === 0}
                  >
                    {course.curriculum && course.curriculum.length > 0 ? 'Continue Learning' : 'Content Coming Soon'}
                  </button>
                </div>
              </div>
           );
        })}
      </div>
       {enrolledCourses.length === 0 && (
          <div className="col-span-full text-center py-16 bg-white rounded-lg border">
            <BookOpenIcon className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-semibold mt-2 text-black">No Courses Enrolled</h3>
            <p className="text-sm text-black">Visit the 'Learning Paths' to find and purchase new courses.</p>
          </div>
        )}
    </div>
  );
};

export default EnrolledCoursesPage;
