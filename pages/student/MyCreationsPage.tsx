
import React from 'react';
import { SparklesIcon, PlusIcon, PencilIcon, TrashIcon, ClipboardDocumentListIcon } from '../../components/icons/Icons';

const createdCourses = [
    { title: 'Introduction to TypeScript', status: 'Published', students: 1250, price: '₹799' },
    { title: 'Advanced CSS and Sass', status: 'Published', students: 3402, price: '₹999' },
    { title: 'Building a REST API with Deno', status: 'Draft', students: 0, price: '₹1299' },
];

interface MyCreationsPageProps {
  setActivePage: (page: string) => void;
}

const MyCreationsPage: React.FC<MyCreationsPageProps> = ({ setActivePage }) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
            <SparklesIcon className="w-10 h-10 text-slate-500" />
            <div>
            <h1 className="text-3xl font-bold text-slate-800">My Creations</h1>
            <p className="text-slate-600 mt-1">Create and manage courses you want to sell on the platform.</p>
            </div>
        </div>
        <button 
          onClick={() => setActivePage('Create Course')}
          className="flex items-center bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
            <PlusIcon className="w-5 h-5 mr-2" />
            Create New Course
        </button>
      </div>

       <div className="bg-white rounded-lg border border-slate-200">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-600">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Course Title</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Enrolled Students</th>
                            <th scope="col" className="px-6 py-3">Price</th>
                            <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {createdCourses.map(course => (
                            <tr key={course.title} className="bg-white border-b hover:bg-slate-50">
                                <th scope="row" className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">{course.title}</th>
                                <td className="px-6 py-4">
                                     <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                        course.status === 'Published' 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {course.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">{course.students.toLocaleString()}</td>
                                <td className="px-6 py-4">{course.price}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                        <button onClick={() => setActivePage('Manage Course Content')} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 p-2 rounded-md hover:bg-blue-50">
                                          <ClipboardDocumentListIcon className="w-5 h-5 mr-1" /> Manage Content
                                        </button>
                                        <button className="text-slate-600 hover:text-slate-800 p-2 rounded-md hover:bg-slate-200"><PencilIcon className="w-5 h-5" /></button>
                                        <button className="text-slate-600 hover:text-red-600 p-2 rounded-md hover:bg-red-50"><TrashIcon className="w-5 h-5" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

export default MyCreationsPage;