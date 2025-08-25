
import React from 'react';
import { IdentificationIcon } from '../../components/icons/Icons';

const MyPublicPortfolioPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <IdentificationIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-black">My Public Portfolio</h1>
          <p className="text-black mt-1">View and manage your public-facing portfolio.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-slate-200">
        <h2 className="text-lg font-semibold text-black">Portfolio Content (Preview)</h2>
        <p className="text-black mt-2 text-sm">
          This is a representation of what others will see. Use the Portfolio Builder to make changes.
        </p>
         <div className="mt-6 border-t border-slate-200 pt-6">
            <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-bold text-4xl mx-auto">
                    AS
                </div>
                <h3 className="text-xl font-bold text-black mt-4">Aditya Sharma</h3>
                <p className="text-black">Full-Stack Developer | React & Node.js Expert</p>
                <div className="mt-4 flex justify-center space-x-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">React</span>
                    <span className="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">Node.js</span>
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">TypeScript</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MyPublicPortfolioPage;
