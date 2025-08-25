
import React, { useState } from 'react';
import { ClipboardDocumentListIcon } from '../../components/icons/Icons';
import { PlusIcon } from '../../components/icons/Icons';
import { DocumentTextIcon } from '../../components/icons/Icons';
import { AcademicCapIcon } from '../../components/icons/Icons';
import { DocumentChartBarIcon } from '../../components/icons/Icons';
import { TrashIcon } from '../../components/icons/Icons';


// --- Type Definitions ---
interface Lesson {
  id: string;
  type: 'lesson';
  title: string;
  content: string;
}

interface QuestionOption {
    id: string;
    text: string;
}

interface MCQuestion {
    id: string;
    questionText: string;
    options: QuestionOption[];
    correctOptionId: string | null;
}

interface Quiz {
  id: string;
  type: 'quiz';
  title: string;
  questions: MCQuestion[];
}

type CurriculumItem = Lesson | Quiz;

interface Chapter {
  id: string;
  title: string;
  items: CurriculumItem[];
}

// --- Initial State ---
const initialCurriculum: Chapter[] = [
  {
    id: 'ch1',
    title: 'Chapter 1: Getting Started',
    items: [
      { id: 'l1-1', type: 'lesson', title: '1.1 Introduction to TypeScript', content: 'This is the content for the introduction lesson.' },
      { id: 'l1-2', type: 'lesson', title: '1.2 Setting up your environment', content: 'Here’s how to set up your environment for TypeScript.' },
    ],
  },
  {
    id: 'ch2',
    title: 'Chapter 2: Basic Types',
    items: [
      { id: 'l2-1', type: 'lesson', title: '2.1 String, Number, and Boolean', content: 'Let’s learn about the basic types.' },
      { 
        id: 'q2-1', 
        type: 'quiz', 
        title: 'Quiz: Basic Types', 
        questions: [
            {
                id: 'mcq1',
                questionText: 'Which of the following is NOT a basic type in TypeScript?',
                options: [
                    { id: 'opt1-1', text: 'string' },
                    { id: 'opt1-2', text: 'number' },
                    { id: 'opt1-3', text: 'tuple' },
                    { id: 'opt1-4', text: 'boolean' },
                ],
                correctOptionId: 'opt1-3'
            }
        ] 
      },
    ],
  },
];


const ManageCourseContentPage: React.FC = () => {
  const [curriculum, setCurriculum] = useState<Chapter[]>(initialCurriculum);
  const [selectedItem, setSelectedItem] = useState<CurriculumItem | null>(null);

  const handleAddItem = (chapterId: string, type: 'lesson' | 'quiz') => {
    const newId = `${type.slice(0,1)}${Date.now()}`;
    const newItem: CurriculumItem = type === 'lesson'
      ? { id: newId, type: 'lesson', title: 'New Lesson', content: '' }
      : { id: newId, type: 'quiz', title: 'New Quiz', questions: [] };

    const newCurriculum = curriculum.map(chapter => {
      if (chapter.id === chapterId) {
        return { ...chapter, items: [...chapter.items, newItem] };
      }
      return chapter;
    });
    setCurriculum(newCurriculum);
  };
  
  const handleAddChapter = () => {
    const newChapter: Chapter = {
        id: `ch${Date.now()}`,
        title: `Chapter ${curriculum.length + 1}: New Chapter`,
        items: []
    };
    setCurriculum([...curriculum, newChapter]);
  }

  const handleUpdateItem = (updatedItem: CurriculumItem) => {
     const newCurriculum = curriculum.map(chapter => ({
        ...chapter,
        items: chapter.items.map(item => item.id === updatedItem.id ? updatedItem : item)
     }));
     setCurriculum(newCurriculum);
     setSelectedItem(updatedItem); // Keep the editor in sync
  }

  const LessonEditor = ({ item }: { item: Lesson }) => {
    const [title, setTitle] = useState(item.title);
    const [content, setContent] = useState(item.content);

    const handleSave = () => {
        handleUpdateItem({ ...item, title, content });
        alert('Lesson saved!');
    }

    return (
        <div className="w-full text-left space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lesson Title</label>
                <input 
                    type="text" 
                    value={title} 
                    onChange={e => setTitle(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lesson Content</label>
                <textarea 
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    rows={10}
                    className="w-full p-2 border border-slate-300 rounded-md text-sm"
                />
            </div>
            <div className="text-right">
                <button onClick={handleSave} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm">Save Changes</button>
            </div>
        </div>
    );
  };

  const QuizEditor = ({ item }: { item: Quiz }) => {
    const [title, setTitle] = useState(item.title);
    const [questions, setQuestions] = useState<MCQuestion[]>(item.questions);

    const handleSave = () => {
        handleUpdateItem({ ...item, title, questions });
        alert('Quiz saved!');
    }

    const handleAddQuestion = () => {
        const newQuestion: MCQuestion = {
            id: `mcq${Date.now()}`,
            questionText: 'New Question',
            options: [
                { id: `opt${Date.now()}-1`, text: 'Option 1'},
                { id: `opt${Date.now()}-2`, text: 'Option 2'},
            ],
            correctOptionId: null,
        };
        setQuestions([...questions, newQuestion]);
    };

    const handleQuestionChange = (qId: string, newText: string) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, questionText: newText } : q));
    };

    const handleDeleteQuestion = (qId: string) => {
        setQuestions(questions.filter(q => q.id !== qId));
    };

    const handleAddOption = (qId: string) => {
        const newOption: QuestionOption = { id: `opt${Date.now()}`, text: 'New Option' };
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: [...q.options, newOption] } : q));
    };
    
    const handleOptionChange = (qId: string, oId: string, newText: string) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: q.options.map(o => o.id === oId ? {...o, text: newText} : o) } : q));
    };

    const handleDeleteOption = (qId: string, oId: string) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: q.options.filter(o => o.id !== oId) } : q));
    };

    const handleSetCorrectOption = (qId: string, oId: string) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, correctOptionId: oId } : q));
    }

    return (
        <div className="w-full text-left space-y-6 self-start">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quiz Title</label>
                <input 
                    type="text" 
                    value={title} 
                    onChange={e => setTitle(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                    <h3 className="font-semibold text-slate-800">Questions</h3>
                    <button onClick={handleAddQuestion} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                        <PlusIcon className="w-4 h-4 mr-1" /> Add Question
                    </button>
                </div>
                {questions.map((q, qIndex) => (
                    <div key={q.id} className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                        <div className="flex items-center justify-between mb-3">
                             <input 
                                type="text"
                                value={q.questionText}
                                onChange={e => handleQuestionChange(q.id, e.target.value)}
                                className="w-full p-2 border border-slate-300 rounded-md text-sm font-semibold"
                                placeholder={`Question ${qIndex + 1}`}
                            />
                            <button onClick={() => handleDeleteQuestion(q.id)} className="ml-4 text-slate-400 hover:text-red-500">
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="space-y-2">
                            {q.options.map(o => (
                                <div key={o.id} className="flex items-center space-x-2">
                                    <input 
                                        type="radio"
                                        name={`correct-option-${q.id}`}
                                        checked={q.correctOptionId === o.id}
                                        onChange={() => handleSetCorrectOption(q.id, o.id)}
                                        className="form-radio h-4 w-4 text-blue-600"
                                    />
                                    <input 
                                        type="text"
                                        value={o.text}
                                        onChange={(e) => handleOptionChange(q.id, o.id, e.target.value)}
                                        className="w-full p-2 border border-slate-300 rounded-md text-sm"
                                    />
                                     <button onClick={() => handleDeleteOption(q.id, o.id)} className="text-slate-400 hover:text-red-500">
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                         <button onClick={() => handleAddOption(q.id)} className="flex items-center text-xs font-medium text-blue-600 hover:text-blue-800 mt-3">
                            <PlusIcon className="w-3 h-3 mr-1" /> Add Option
                        </button>
                    </div>
                ))}
            </div>

             <div className="text-right pt-4 border-t border-slate-200">
                <button onClick={handleSave} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm">Save Changes</button>
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Manage Course Content</h1>
        <p className="text-slate-600 mt-1">
          For: <span className="font-semibold text-blue-600">Introduction to TypeScript</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Curriculum */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg border border-slate-200 h-fit">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Curriculum</h2>
                <button onClick={handleAddChapter} className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800">
                    <PlusIcon className="w-4 h-4 mr-1" />
                    Add Chapter
                </button>
            </div>
            <div className="space-y-4">
                {curriculum.map(chapter => (
                    <div key={chapter.id} className="border border-slate-200 rounded-md p-3">
                        <h3 className="font-semibold text-slate-700 mb-2">{chapter.title}</h3>
                        <ul className="space-y-2 text-sm">
                            {chapter.items.map(item => (
                                <li 
                                    key={item.id} 
                                    onClick={() => setSelectedItem(item)}
                                    className={`flex items-center p-2 rounded-md cursor-pointer transition-colors ${selectedItem?.id === item.id ? 'bg-blue-100 text-blue-800' : 'text-slate-600 hover:bg-slate-100'}`}
                                >
                                    {item.type === 'lesson' ? <DocumentTextIcon className="w-4 h-4 mr-2 flex-shrink-0" /> : <DocumentChartBarIcon className="w-4 h-4 mr-2 flex-shrink-0 text-purple-600" />}
                                    <span className={`${item.type === 'quiz' ? 'font-medium text-purple-800' : ''}`}>{item.title}</span>
                                </li>
                            ))}
                        </ul>
                         <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-end space-x-2">
                            <button onClick={() => handleAddItem(chapter.id, 'lesson')} className="text-xs font-medium text-slate-600 hover:text-blue-600">
                                + Lesson
                            </button>
                             <span className="text-slate-300">|</span>
                             <button onClick={() => handleAddItem(chapter.id, 'quiz')} className="text-xs font-medium text-slate-600 hover:text-purple-600">
                                + Quiz
                            </button>
                        </div>
                    </div>
                ))}
                 <div className="border border-dashed border-slate-300 rounded-md p-3 text-center">
                    <AcademicCapIcon className="w-6 h-6 mx-auto text-slate-400" />
                    <p className="text-sm text-slate-600 mt-1">Completion Certificate</p>
                    <button className="text-xs text-blue-600 font-semibold hover:underline mt-1">Manage Certificate</button>
                </div>
            </div>
        </div>

        {/* Right Column: Content Editor */}
        <div className="lg:col-span-2 bg-white p-8 rounded-lg border border-slate-200 min-h-[600px] flex flex-col justify-start items-center">
            {selectedItem ? (
                 <>
                    {selectedItem.type === 'lesson' && <LessonEditor item={selectedItem} />}
                    {selectedItem.type === 'quiz' && <QuizEditor item={selectedItem} />}
                </>
            ) : (
                <div className="text-center self-center my-auto">
                    <div className="bg-slate-100 p-4 rounded-full inline-block">
                        <ClipboardDocumentListIcon className="w-8 h-8 text-slate-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-slate-700 mt-4">Lesson Content Editor</h2>
                    <p className="text-slate-600 mt-1 text-sm max-w-md">
                        Select a lesson or quiz from the curriculum on the left to start editing its content. You can add text, videos, code snippets, and more.
                    </p>
                    <div className="mt-6 flex space-x-2 justify-center">
                        <button onClick={() => curriculum.length > 0 && handleAddItem(curriculum[curriculum.length - 1].id, 'lesson')} disabled={curriculum.length === 0} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm disabled:bg-slate-400">Add Lesson</button>
                        <button onClick={() => curriculum.length > 0 && handleAddItem(curriculum[curriculum.length - 1].id, 'quiz')} disabled={curriculum.length === 0} className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-purple-700 transition-colors text-sm disabled:bg-slate-400">Add Quiz (MCQ)</button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ManageCourseContentPage;