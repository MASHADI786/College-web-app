import React, { useState } from 'react';
import { ClipboardDocumentCheckIcon } from '../../components/icons/ClipboardDocumentCheckIcon';
import { CheckBadgeIcon } from '../../components/icons/CheckBadgeIcon';
import { ClockIcon } from '../../components/icons/ClockIcon';

// --- Type Definitions ---
interface Assessment {
  id: string;
  skill: string;
  description: string;
  questions: number;
  timeLimit: number; // in minutes
  status: 'Not Started' | 'Verified';
}

interface Badge {
  id: string;
  skill: string;
  dateEarned: string;
}

// --- Initial Data ---
const initialAssessments: Assessment[] = [
  { id: 'react101', skill: 'React Basics', description: 'Test your knowledge of core React concepts like components, props, and state.', questions: 25, timeLimit: 30, status: 'Verified' },
  { id: 'css-flex', skill: 'Advanced CSS', description: 'Assess your skills in modern CSS, including Flexbox, Grid, and custom properties.', questions: 30, timeLimit: 45, status: 'Not Started' },
  { id: 'ts-types', skill: 'TypeScript Fundamentals', description: 'Verify your understanding of TypeScript\'s type system, interfaces, and generics.', questions: 20, timeLimit: 25, status: 'Not Started' },
  { id: 'node-api', skill: 'Node.js API Development', description: 'Demonstrate your ability to build RESTful APIs with Node.js and Express.', questions: 35, timeLimit: 60, status: 'Not Started' },
  { id: 'figma-ds', skill: 'Figma Design Systems', description: 'Showcase your skills in creating and maintaining design systems in Figma.', questions: 15, timeLimit: 20, status: 'Verified' },
];

const initialBadges: Badge[] = [
  { id: 'react101', skill: 'React Basics', dateEarned: '2024-08-10' },
  { id: 'figma-ds', skill: 'Figma Design Systems', dateEarned: '2024-07-22' },
];


const SkillAssessmentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'assessments' | 'badges'>('assessments');
  const [assessments, setAssessments] = useState<Assessment[]>(initialAssessments);
  const [badges, setBadges] = useState<Badge[]>(initialBadges);

  const handleStartAssessment = (assessmentId: string) => {
    if (window.confirm("You are about to start the assessment. This action cannot be undone. Do you want to proceed?")) {
      // Simulate taking and passing the assessment
      setTimeout(() => {
        const assessment = assessments.find(a => a.id === assessmentId);
        if (assessment) {
          // Update assessment status
          setAssessments(prev => prev.map(a => a.id === assessmentId ? { ...a, status: 'Verified' } : a));

          // Add a new badge
          const newBadge: Badge = {
            id: assessment.id,
            skill: assessment.skill,
            dateEarned: new Date().toISOString().split('T')[0],
          };
          setBadges(prev => [newBadge, ...prev]);
          alert(`Congratulations! You have passed the ${assessment.skill} assessment and earned a new badge.`);
        }
      }, 1500); // Simulate network delay
    }
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <ClipboardDocumentCheckIcon className="w-10 h-10 text-slate-500" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Skill Assessments</h1>
          <p className="text-slate-500 mt-1">Take assessments to verify your skills and earn badges.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('assessments')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'assessments'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            Available Assessments
          </button>
          <button
            onClick={() => setActiveTab('badges')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'badges'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            My Badges ({badges.length})
          </button>
        </nav>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'assessments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map(assessment => (
            <div key={assessment.id} className="bg-white p-6 rounded-lg border border-slate-200 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-slate-800 text-lg">{assessment.skill}</h3>
                <p className="text-sm text-slate-500 mt-2">{assessment.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex justify-between text-sm text-slate-600">
                  <span className="flex items-center"><ClipboardDocumentCheckIcon className="w-4 h-4 mr-1.5" /> {assessment.questions} Questions</span>
                  <span className="flex items-center"><ClockIcon className="w-4 h-4 mr-1.5" /> {assessment.timeLimit} mins</span>
                </div>
                {assessment.status === 'Verified' ? (
                   <div className="w-full mt-4 flex items-center justify-center bg-green-100 text-green-700 font-semibold py-2 rounded-md text-sm">
                        <CheckBadgeIcon className="w-5 h-5 mr-2" />
                        Verified
                   </div>
                ) : (
                    <button 
                        onClick={() => handleStartAssessment(assessment.id)}
                        className="w-full mt-4 bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors duration-300 text-sm">
                        Start Assessment
                    </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'badges' && (
        <div className="bg-white p-6 rounded-lg border border-slate-200">
            {badges.length > 0 ? (
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {badges.map(badge => (
                        <div key={badge.id} className="text-center p-4 border border-slate-200 rounded-lg bg-slate-50">
                            <CheckBadgeIcon className="w-16 h-16 text-green-500 mx-auto" />
                            <h4 className="mt-3 font-semibold text-slate-800">{badge.skill}</h4>
                            <p className="text-xs text-slate-500 mt-1">Earned on {badge.dateEarned}</p>
                        </div>
                    ))}
                 </div>
            ) : (
                <div className="text-center py-16">
                    <CheckBadgeIcon className="w-12 h-12 text-slate-300 mx-auto" />
                    <h3 className="mt-2 text-lg font-semibold text-slate-800">No Badges Earned Yet</h3>
                    <p className="mt-1 text-sm text-slate-500">Pass an assessment to earn your first badge!</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
};

export default SkillAssessmentsPage;
