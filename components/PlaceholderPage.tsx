
import React from 'react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, icon: Icon, description }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Icon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-black">{title}</h1>
          <p className="text-black mt-1">{description}</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg border border-slate-200 min-h-[400px] flex flex-col items-center justify-center text-center">
        <div className="bg-slate-100 p-4 rounded-full">
            <Icon className="w-8 h-8 text-slate-400" />
        </div>
        <h2 className="text-lg font-semibold text-black mt-4">Coming Soon</h2>
        <p className="text-black mt-1 text-sm max-w-md">
          The full functionality for the "{title}" page is currently under development. 
          This area will soon be populated with tools to perform all related CRUD operations.
        </p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
