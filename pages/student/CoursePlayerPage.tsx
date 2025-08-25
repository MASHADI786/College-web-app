
import React, { useState, useMemo } from 'react';
import { Course, CurriculumItem, Lesson, Quiz } from '../../data/courses';
import { ArrowLeftIcon } from '../../components/icons/Icons';
import { PlayCircleIcon } from '../../components/icons/Icons';
import { ClipboardDocumentListIcon } from '../../components/icons/Icons';
import { CheckCircleIcon } from '../../components/icons/Icons';
import { XCircleIcon } from '../../components/icons/Icons';
import { AcademicCapIcon } from '../../components/icons/Icons';

interface CoursePlayerPageProps {
  course: Course;
  onBack: () => void;
  completedItems: Set<string>;
  onItemComplete: (itemId: string) => void;
}

const VideoView: React.FC<{
    lesson: Lesson;
    isCompleted: boolean;
    onComplete: () => void;
}> = ({ lesson, isCompleted, onComplete }) => {
    return (
        <div>
            <div className="bg-black rounded-lg overflow-hidden aspect-video">
                <video
                    key={lesson.id}
                    controls
                    controlsList="nodownload"
                    onContextMenu={(e) => e.preventDefault()}
                    className="w-full h-full"
                    autoPlay
                >
                    <source src={lesson.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
            <div className="mt-6 flex justify-end">
                <button
                    onClick={onComplete}
                    disabled={isCompleted}
                    className="flex items-center bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700 transition-colors disabled:bg-green-600 disabled:cursor-not-allowed"
                >
                    {isCompleted ? (
                        <>
                            <CheckCircleIcon className="w-5 h-5 mr-2" />
                            Completed
                        </>
                    ) : (
                        'Mark as Complete'
                    )}
                </button>
            </div>
        </div>
    );
};

const QuizView: React.FC<{ 
    quiz: Quiz; 
    isCompleted: boolean;
    onComplete: () => void;
}> = ({ quiz, isCompleted, onComplete }) => {
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const PASSING_SCORE_PERCENTAGE = 0.6;

    const { score, hasPassed } = useMemo(() => {
        if (!isSubmitted) return { score: 0, hasPassed: false };
        
        const correctCount = quiz.questions.reduce((count, question) => {
            return answers[question.id] === question.correctAnswerIndex ? count + 1 : count;
        }, 0);

        const pass = quiz.questions.length > 0 && (correctCount / quiz.questions.length) >= PASSING_SCORE_PERCENTAGE;

        if (pass && !isCompleted) {
            onComplete();
        }
        
        return { score: correctCount, hasPassed: pass };
    }, [isSubmitted, answers, quiz.questions, onComplete, isCompleted]);

    const handleSelectAnswer = (questionId: string, optionIndex: number) => {
        if (isSubmitted) return;
        setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    };

    const handleSubmit = () => {
        if (Object.keys(answers).length !== quiz.questions.length) {
            alert('Please answer all questions before submitting.');
            return;
        }
        setIsSubmitted(true);
    };

    const handleRetake = () => {
        setAnswers({});
        setIsSubmitted(false);
    };

    return (
        <div className="bg-white p-8 rounded-lg border border-slate-200">
            <h2 className="text-2xl font-bold text-black border-b border-slate-200 pb-4 mb-6">{quiz.title}</h2>
            
            <div className="space-y-6">
                {quiz.questions.map((q, index) => (
                    <div key={q.id}>
                        <p className="font-semibold text-black mb-2">{index + 1}. {q.question}</p>
                        <div className="space-y-2">
                            {q.options.map((option, optionIndex) => {
                                const isSelected = answers[q.id] === optionIndex;
                                const isCorrect = q.correctAnswerIndex === optionIndex;

                                let stateClasses = 'border-slate-300';
                                if (isSubmitted) {
                                    if (isCorrect) {
                                        stateClasses = 'bg-green-50 border-green-400 text-green-800';
                                    } else if (isSelected && !isCorrect) {
                                        stateClasses = 'bg-red-50 border-red-400 text-red-800';
                                    }
                                }

                                return (
                                    <label key={optionIndex} className={`flex items-center p-3 border rounded-md cursor-pointer transition-colors ${stateClasses} ${!isSubmitted && 'hover:bg-slate-50'}`}>
                                        <input
                                            type="radio"
                                            name={q.id}
                                            checked={isSelected}
                                            onChange={() => handleSelectAnswer(q.id, optionIndex)}
                                            disabled={isSubmitted}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="ml-3 text-sm">{option}</span>
                                        {isSubmitted && isCorrect && <CheckCircleIcon className="w-5 h-5 ml-auto text-green-500" />}
                                        {isSubmitted && isSelected && !isCorrect && <XCircleIcon className="w-5 h-5 ml-auto text-red-500" />}
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {isSubmitted ? (
                 <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center">
                    <div className={`p-4 rounded-md text-center ${hasPassed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        <h3 className="font-bold">
                            {hasPassed ? 'Congratulations, you passed!' : 'Please try again.'}
                        </h3>
                        <p>Your score: {score} / {quiz.questions.length}</p>
                    </div>
                    {!hasPassed && (
                        <button onClick={handleRetake} className="bg-slate-200 text-black font-semibold py-2 px-4 rounded-md hover:bg-slate-300">Retake Quiz</button>
                    )}
                </div>
            ) : (
                <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
                    <button onClick={handleSubmit} className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-blue-700">Submit Quiz</button>
                </div>
            )}
        </div>
    );
};


const CoursePlayerPage: React.FC<CoursePlayerPageProps> = ({ course, onBack, completedItems, onItemComplete }) => {
  const [activeItem, setActiveItem] = useState<CurriculumItem | null>(course.curriculum[0]?.items[0] || null);
  
  const flatCurriculum = useMemo(() => course.curriculum.flatMap(c => c.items), [course.curriculum]);

  const activeItemIndex = useMemo(() => {
      if (!activeItem) return -1;
      return flatCurriculum.findIndex(item => item.id === activeItem.id);
  }, [activeItem, flatCurriculum]);

  const navigateToItem = (index: number) => {
      if (index >= 0 && index < flatCurriculum.length) {
          setActiveItem(flatCurriculum[index]);
      } else {
        setActiveItem(null); // Course finished
      }
  };

  const handleCompleteAndAdvance = (itemId: string) => {
      onItemComplete(itemId);
      const currentIndex = flatCurriculum.findIndex(item => item.id === itemId);
      navigateToItem(currentIndex + 1);
  };
  
  return (
    <div>
      <div className="p-4 bg-white border-b border-slate-200">
        <button onClick={onBack} className="flex items-center text-sm font-semibold text-black hover:text-gray-900">
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Back to Courses
        </button>
      </div>

      <div className="flex flex-col lg:flex-row">
        <main className="flex-1 p-8 bg-slate-50">
          <h1 className="text-3xl font-bold text-black mb-2">{course.title}</h1>
          <p className="text-black mb-6">by {course.instructor}</p>
          
          {activeItem?.type === 'video' && (
            <VideoView 
                lesson={activeItem as Lesson} 
                isCompleted={completedItems.has(activeItem.id)}
                onComplete={() => handleCompleteAndAdvance(activeItem.id)}
            />
          )}
          {activeItem?.type === 'quiz' && (
            <QuizView 
                quiz={activeItem as Quiz}
                isCompleted={completedItems.has(activeItem.id)}
                onComplete={() => handleCompleteAndAdvance(activeItem.id)}
            />
          )}
          {!activeItem && (
             <div className="bg-white p-8 rounded-lg border border-slate-200 text-center">
                <AcademicCapIcon className="w-12 h-12 mx-auto text-slate-300" />
                <h2 className="mt-4 text-xl font-semibold text-black">Course Complete!</h2>
                <p className="mt-2 text-black">You've finished all the items in this course. Congratulations!</p>
            </div>
          )}
        </main>

        <aside className="w-full lg:w-80 bg-white border-l border-slate-200 flex-shrink-0">
            <div className="p-4 h-full overflow-y-auto">
                <h2 className="font-bold text-lg mb-4 text-black">Course Content</h2>
                <div className="space-y-4">
                {course.curriculum.map((chapter) => (
                    <div key={chapter.id}>
                    <h3 className="font-semibold text-black mb-2">{chapter.title}</h3>
                    <ul className="space-y-1">
                        {chapter.items.map(item => {
                        const isCompleted = completedItems.has(item.id);
                        const isActive = activeItem?.id === item.id;
                        return (
                            <li key={item.id}>
                            <button 
                                onClick={() => setActiveItem(item)} 
                                className={`w-full text-left flex items-start p-3 rounded-md text-sm transition-colors ${
                                isActive ? 'bg-blue-100 text-blue-800' : 'hover:bg-slate-100 text-slate-900'
                                }`}
                            >
                                <div className="flex-shrink-0 mr-3 mt-0.5">
                                {isCompleted ? (
                                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                                ) : (
                                    item.type === 'video' ? <PlayCircleIcon className="w-5 h-5 text-slate-400" /> : <ClipboardDocumentListIcon className="w-5 h-5 text-slate-400" />
                                )}
                                </div>
                                <span>{item.title}</span>
                            </button>
                            </li>
                        )
                        })}
                    </ul>
                    </div>
                ))}
                </div>
            </div>
        </aside>

      </div>
    </div>
  );
};

export default CoursePlayerPage;
