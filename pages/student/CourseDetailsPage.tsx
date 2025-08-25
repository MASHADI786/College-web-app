
import React from 'react';
import { Course } from '../../App';
import { CheckCircleIcon } from '../../components/icons/CheckCircleIcon';
import { PlayCircleIcon } from '../../components/icons/PlayCircleIcon';
import { ClipboardDocumentListIcon } from '../../components/icons/ClipboardDocumentListIcon';
import { ShoppingCartIcon } from '../../components/icons/ShoppingCartIcon';

interface CourseDetailsPageProps {
  course: Course;
  cart: Course[];
  enrolledCourseIds: string[];
  onAddToCart: (course: Course) => void;
  setActivePage: (page: string) => void;
}

const CourseDetailsPage: React.FC<CourseDetailsPageProps> = ({ course, cart, enrolledCourseIds, onAddToCart, setActivePage }) => {
  
  if (!course) {
    return <div>Loading course details...</div>;
  }

  const isInCart = cart.some(c => c.id === course.id);
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const totalLessons = course.curriculum?.reduce((acc, chapter) => acc + chapter.items.length, 0) || 0;

  return (
    <div className="bg-slate-800 -m-8">
      {/* Header Section */}
      <div className="text-white p-8 lg:p-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <button onClick={() => setActivePage('Learning Paths')} className="text-sm font-semibold text-blue-300 hover:text-white mb-4">
              &larr; Back to Courses
            </button>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">{course.title}</h1>
            <p className="text-lg text-slate-300 mt-4">{course.description}</p>
            <p className="text-sm mt-4">Created by <span className="font-semibold text-blue-300">{course.instructor}</span></p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 lg:p-12">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-lg border border-slate-200">
            <h2 className="text-2xl font-bold mb-4 text-black">What you'll learn</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {course.whatYoullLearn.map((point, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-black">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-slate-200">
             <h2 className="text-2xl font-bold mb-4 text-black">Course content</h2>
             <div className="space-y-2">
                {course.curriculum?.map(chapter => (
                    <details key={chapter.id} className="bg-slate-50 rounded-md p-3 group" open>
                        <summary className="font-semibold text-black cursor-pointer list-none flex justify-between items-center">
                            {chapter.title}
                            <span className="text-xs text-gray-800">{chapter.items.length} lectures</span>
                        </summary>
                        <ul className="mt-2 space-y-2 border-t border-slate-200 pt-2">
                            {chapter.items.map(item => (
                                <li key={item.id} className="flex items-center space-x-3 text-sm text-black">
                                    {item.type === 'video' ? <PlayCircleIcon className="w-5 h-5 text-slate-400"/> : <ClipboardDocumentListIcon className="w-5 h-5 text-slate-400"/>}
                                    <span>{item.title}</span>
                                </li>
                            ))}
                        </ul>
                    </details>
                ))}
             </div>
          </div>
        </div>

        {/* Right Sticky Sidebar */}
        <div className="lg:col-span-1">
            <div className="sticky top-8 bg-white rounded-lg border border-slate-200 shadow-md overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                    <p className="text-4xl font-bold text-black">₹{course.price.toLocaleString()}</p>
                    <button 
                        onClick={() => onAddToCart(course)}
                        disabled={isInCart || isEnrolled}
                        className="w-full mt-4 flex items-center justify-center bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        <ShoppingCartIcon className="w-5 h-5 mr-2" />
                        {isEnrolled ? 'Already Enrolled' : (isInCart ? 'In Cart' : 'Add to Cart')}
                    </button>
                    <div className="mt-4 text-center">
                        <p className="text-xs text-black">30-Day Money-Back Guarantee</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
