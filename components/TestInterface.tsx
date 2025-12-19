import React, { useState, useEffect } from 'react';
import { PASSAGES, QUESTIONS } from '../constants';
import { UserRole } from '../types';

interface TestInterfaceProps {
  onFinishTest: (answers: Record<string, string>, activeTab: number) => void;
  role: UserRole;
}

const TestInterface: React.FC<TestInterfaceProps> = ({ onFinishTest, role }) => {
  const [activeTab, setActiveTab] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleInputChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const currentPassage = PASSAGES.find(p => p.id === activeTab);
  const currentQuestions = QUESTIONS[activeTab] || [];

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 pt-2">
        {[1, 2, 3].map(id => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`px-6 py-2 rounded-t-lg text-sm font-bold transition-colors ${
              activeTab === id
                ? 'bg-gray-100 dark:bg-gray-900 text-red-700 dark:text-red-500 border-t-2 border-red-500'
                : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            Passage {id}
          </button>
        ))}
        <div className="flex-grow"></div>
        <button 
          onClick={() => onFinishTest(answers, activeTab)} 
          className="px-4 py-1 bg-red-700 text-white text-sm font-bold rounded mb-1 hover:bg-red-800 transition shadow-lg"
        >
          SUBMIT TEST
        </button>
      </div>

      {/* Split Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Text */}
        <div className="w-1/2 border-r border-gray-300 dark:border-gray-700 overflow-y-auto bg-gray-50 dark:bg-gray-900 custom-scrollbar p-8">
           {currentPassage ? (
             <div className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-900 dark:text-gray-300">
               <h2 className="text-2xl font-bold mb-4">{currentPassage.title}</h2>
               <div dangerouslySetInnerHTML={{ __html: currentPassage.content }} />
             </div>
           ) : (
             <p className="p-8">Passage not found.</p>
           )}
        </div>

        {/* Right: Questions */}
        <div className="w-1/2 overflow-y-auto bg-white dark:bg-gray-800 custom-scrollbar p-8">
          <div className="max-w-2xl mx-auto">
             {currentQuestions.map(q => (
               <div key={q.id} className="mb-8 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="bg-black dark:bg-white text-white dark:text-black rounded-full w-8 h-8 flex-shrink-0 flex items-center justify-center font-bold text-sm">
                      {q.id.replace('q', '')}
                    </span>
                    <p className="font-medium text-gray-800 dark:text-gray-200">{q.text}</p>
                  </div>
                  
                  <div className="ml-11">
                    {q.type === 'TFNG' && (
                      <div className="flex flex-col sm:flex-row gap-4">
                        {['TRUE', 'FALSE', 'NOT GIVEN'].map(opt => (
                          <label key={opt} className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-gray-300">
                            <input 
                              type="radio" 
                              name={q.id} 
                              value={opt}
                              checked={answers[q.id] === opt}
                              onChange={(e) => handleInputChange(q.id, e.target.value)}
                              className="accent-red-600"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    )}

                    {q.type === 'MCQ' && q.options && (
                      <div className="flex flex-col gap-2">
                        {q.options.map(opt => (
                           <label key={opt} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 transition">
                            <input 
                              type="radio" 
                              name={q.id} 
                              value={opt}
                              checked={answers[q.id] === opt}
                              onChange={(e) => handleInputChange(q.id, e.target.value)}
                              className="accent-red-600"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    )}

                    {q.type === 'GAP' && (
                       <input 
                         type="text" 
                         value={answers[q.id] || ''}
                         onChange={(e) => handleInputChange(q.id, e.target.value)}
                         className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-2 rounded w-full focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition"
                         placeholder="Type Answer Here"
                       />
                    )}

                    {role === 'teacher' && (
                        <div className="mt-2 text-sm text-green-600 dark:text-green-400 font-mono">
                            Key: {q.answer}
                        </div>
                    )}
                  </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 shrink-0 z-30">
          <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold">IELTS Academic Reading</span>
          <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">Review</button>
              <button 
                onClick={() => setActiveTab(Math.max(1, activeTab - 1))}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-50"
                disabled={activeTab === 1}
              >
                  <i className="fas fa-chevron-left"></i>
              </button>
              <button 
                onClick={() => setActiveTab(Math.min(3, activeTab + 1))}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition disabled:opacity-50"
                disabled={activeTab === 3}
              >
                  <i className="fas fa-chevron-right"></i>
              </button>
          </div>
      </div>
    </div>
  );
};

export default TestInterface;