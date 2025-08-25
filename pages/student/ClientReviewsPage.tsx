import React, { useState } from 'react';
import { StarIcon } from '../../components/icons/StarIcon';
import { FlagIcon } from '../../components/icons/FlagIcon';
import { UsersIcon } from '../../components/icons/UsersIcon';

// --- Type Definitions ---
interface Review {
  id: number;
  clientName: string;
  projectName: string;
  rating: number; // 1 to 5
  reviewText: string;
  date: string;
  isDisputed: boolean;
}

// --- Initial Data ---
const initialReviews: Review[] = [
  { id: 1, clientName: 'Jane Cooper', projectName: 'Mobile App UI/UX Design', rating: 5, reviewText: 'Aditya was a pleasure to work with. The designs were modern, intuitive, and delivered ahead of schedule. Highly recommend!', date: '2024-08-18', isDisputed: false },
  { id: 2, clientName: 'John Smith', projectName: 'E-commerce Website Build', rating: 4, reviewText: 'Good communication and solid technical skills. The final product met most of our requirements. There were a few minor delays, but overall a positive experience.', date: '2024-08-10', isDisputed: false },
  { id: 3, clientName: 'Emily White', projectName: 'Brand Logo Design', rating: 1, reviewText: 'The final logo was not what we discussed at all. Communication was very poor, and the project went way over the deadline. Very disappointed with the outcome.', date: '2024-07-25', isDisputed: false },
  { id: 4, clientName: 'Michael Brown', projectName: 'Content Writing for Blog', rating: 5, reviewText: 'Excellent writing and research skills. Aditya quickly understood our brand voice and delivered high-quality articles.', date: '2024-07-15', isDisputed: false },
   { id: 5, clientName: 'David Chen', projectName: 'API Integration Project', rating: 2, reviewText: 'The integration works, but the code is messy and undocumented. It was difficult to get timely responses to our questions.', date: '2024-06-30', isDisputed: true },
];


// --- Helper Components ---
const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <StarIcon
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-slate-300'}`}
        fill="currentColor"
      />
    ))}
  </div>
);

// --- Main Page Component ---
const ClientReviewsPage: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  const handleRaiseClaim = (id: number) => {
    setReviews(prevReviews =>
      prevReviews.map(review =>
        review.id === id ? { ...review, isDisputed: true } : review
      )
    );
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <StarIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Client Reviews</h1>
          <p className="text-slate-700 mt-1">See feedback and reviews from your previous clients.</p>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200 flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-100">
                <StarIcon className="w-6 h-6 text-yellow-500" fill="currentColor" />
            </div>
            <div>
                <p className="text-sm font-medium text-slate-600">Average Rating</p>
                <p className="text-2xl font-bold text-slate-800">{averageRating} <span className="text-base font-normal text-slate-400">/ 5</span></p>
            </div>
        </div>
         <div className="bg-white p-6 rounded-lg border border-slate-200 flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-100">
                <UsersIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
                <p className="text-sm font-medium text-slate-600">Total Reviews</p>
                <p className="text-2xl font-bold text-slate-800">{reviews.length}</p>
            </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length > 0 ? (
            reviews.map(review => (
                <div key={review.id} className="bg-white p-6 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-semibold text-slate-800">{review.clientName}</h3>
                            <p className="text-sm text-slate-600">For: {review.projectName}</p>
                        </div>
                        <div className="text-right">
                             <StarRating rating={review.rating} />
                             <p className="text-xs text-slate-400 mt-1">{review.date}</p>
                        </div>
                    </div>
                    <p className="text-slate-600 mt-4 text-sm italic border-l-4 border-slate-200 pl-4">
                        "{review.reviewText}"
                    </p>
                    {review.rating <= 2 && (
                        <div className="mt-4 pt-4 border-t border-slate-200 flex justify-end">
                            <button
                                onClick={() => handleRaiseClaim(review.id)}
                                disabled={review.isDisputed}
                                className={`flex items-center text-sm font-semibold py-2 px-4 rounded-md transition-colors ${
                                    review.isDisputed
                                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                    : 'bg-red-100 text-red-700 hover:bg-red-200'
                                }`}
                            >
                                <FlagIcon className="w-4 h-4 mr-2" />
                                {review.isDisputed ? 'Claim Raised' : 'Raise a Claim'}
                            </button>
                        </div>
                    )}
                </div>
            ))
        ) : (
            <div className="bg-white text-center py-16 rounded-lg border border-slate-200">
                <StarIcon className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="mt-2 text-lg font-semibold text-slate-800">No Reviews Yet</h3>
                <p className="mt-1 text-sm text-slate-700">Your client reviews will appear here once you complete projects.</p>
            </div>
        )}
      </div>

    </div>
  );
};

export default ClientReviewsPage;