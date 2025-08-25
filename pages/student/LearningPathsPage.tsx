
import React from 'react';
import { AcademicCapIcon, StarIcon, ShoppingCartIcon } from '../../components/icons/Icons';
import { Course } from '../../App';

interface LearningPathsPageProps {
  allCourses: Course[];
  cart: Course[];
  enrolledCourseIds: string[];
  onAddToCart: (course: Course) => void;
  onViewCourseDetails: (courseId: string) => void;
}

const Rating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <StarIcon
        key={i}
        className={`w-4 h-4 ${i < Math.round(rating) ? 'text-yellow-400' : 'text-slate-300'}`}
        fill={i < Math.round(rating) ? 'currentColor' : 'none'}
      />
    ))}
  </div>
);


const LearningPathsPage: React.FC<LearningPathsPageProps> = ({ allCourses, cart, enrolledCourseIds, onAddToCart, onViewCourseDetails }) => {
  
  const coursesToDisplay = allCourses.filter(c => !enrolledCourseIds.includes(c.id));
  const cartIds = new Set(cart.map(c => c.id));

  return (
    <div className="space-y-8">
        <div className="flex items-center space-x-4">
            <AcademicCapIcon className="w-10 h-10 text-slate-500" />
            <div>
                <h1 className="text-3xl font-bold text-black">Learning Paths</h1>
                <p className="text-black mt-1">Follow structured learning paths to achieve your career goals.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {coursesToDisplay.length > 0 ? coursesToDisplay.map((course) => {
                const isInCart = cartIds.has(course.id);
                return (
                    <div key={course.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col group">
                        <img src={course.image} alt={course.title} className="w-full h-40 object-cover" />
                        <div className="p-4 flex flex-col flex-grow">
                            <h3 className="font-bold text-black text-md leading-tight group-hover:text-blue-600 transition-colors h-12">{course.title}</h3>
                            <p className="text-xs text-black mt-1">{course.instructor}</p>
                            <div className="flex items-center space-x-1 mt-2">
                                <span className="font-bold text-sm text-yellow-500">{course.rating.toFixed(1)}</span>
                                <Rating rating={course.rating} />
                                <span className="text-xs text-gray-800">({course.reviews.toLocaleString()})</span>
                            </div>
                            <p className="text-xl font-bold text-black mt-2 flex-grow">₹{course.price.toLocaleString()}</p>
                            <div className="mt-4 flex flex-col space-y-2">
                                <button 
                                  onClick={() => onAddToCart(course)} 
                                  disabled={isInCart}
                                  className="w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors text-sm disabled:bg-slate-300 disabled:cursor-not-allowed"
                                >
                                  <ShoppingCartIcon className="w-4 h-4 mr-2"/>
                                  {isInCart ? 'In Cart' : 'Add to Cart'}
                                </button>
                                <button onClick={() => onViewCourseDetails(course.id)} className="w-full bg-white text-black font-semibold py-2 rounded-md border border-slate-300 hover:bg-slate-100 transition-colors text-sm">
                                  View Details
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }) : <p className="col-span-full text-center text-slate-500">Loading courses...</p>}
        </div>
    </div>
  );
};

export default LearningPathsPage;
