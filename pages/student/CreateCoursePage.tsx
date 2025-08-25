
import React from 'react';
import { SparklesIcon } from '../../components/icons/Icons';

interface CreateCoursePageProps {
  setActivePage: (page: string) => void;
}

const CreateCoursePage: React.FC<CreateCoursePageProps> = ({ setActivePage }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save the course and then navigate
    setActivePage('Manage Course Content');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center space-x-4">
        <SparklesIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Create a New Course</h1>
          <p className="text-slate-600 mt-1">Start by providing the basic details for your new course.</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-lg border border-slate-200">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="courseTitle" className="block text-sm font-medium text-slate-700 mb-1">Course Title</label>
            <input
              type="text"
              id="courseTitle"
              className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Introduction to Web Development"
              required
            />
          </div>

          <div>
            <label htmlFor="courseDescription" className="block text-sm font-medium text-slate-700 mb-1">Course Description</label>
            <textarea
              id="courseDescription"
              rows={4}
              className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe what your course is about..."
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="courseCategory" className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <select
                id="courseCategory"
                className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option>Development</option>
                <option>Design</option>
                <option>Business</option>
                <option>Marketing</option>
              </select>
            </div>
            <div>
              <label htmlFor="coursePrice" className="block text-sm font-medium text-slate-700 mb-1">Price (₹)</label>
              <input
                type="number"
                id="coursePrice"
                className="w-full p-3 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 499"
                required
              />
            </div>
          </div>

          <div className="flex justify-end items-center pt-6 border-t border-slate-200 space-x-4">
            <button
                type="button"
                onClick={() => setActivePage('My Creations')}
                className="bg-slate-100 text-slate-700 font-semibold py-2 px-6 rounded-md hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
                type="submit"
                className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
            >
              Save and Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCoursePage;