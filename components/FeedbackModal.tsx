import React from 'react';
import { QUESTIONS } from '../constants';
import { Question } from '../types';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  userAnswers: Record<string, string>;
  activeTab: number;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, userAnswers, activeTab }) => {
  if (!isOpen) return null;

  // Calculate scores for ALL passages
  let totalScore = 0;
  let totalQuestions = 0;
  const sections = [1, 2, 3];

  const sectionResults = sections.map(secId => {
      const qs = QUESTIONS[secId] || [];
      let secScore = 0;
      const details = qs.map(q => {
          const userVal = (userAnswers[q.id] || '').trim();
          const isCorrect = userVal.toUpperCase() === q.answer.toUpperCase();
          if (isCorrect) secScore++;
          return { q, userVal, isCorrect };
      });
      
      totalScore += secScore;
      totalQuestions += qs.length;
      
      return { id: secId, score: secScore, total: qs.length, details };
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar border border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="text-center mb-8 shrink-0">
          <h2 className="text-2xl font-bold mb-2 text-red-700 dark:text-red-500">Test Complete</h2>
          <p className="text-5xl font-bold text-gray-900 dark:text-white mb-2">{totalScore} / {totalQuestions}</p>
          <div className="flex justify-center gap-4 mt-4">
              {sectionResults.map(sec => (
                  <div key={sec.id} className="text-sm bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded">
                      <span className="font-bold">Passage {sec.id}:</span> {sec.score}/{sec.total}
                  </div>
              ))}
          </div>
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar">
            {sectionResults.map(sec => (
                <div key={sec.id} className="mb-8">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200 sticky top-0 bg-white dark:bg-gray-800 py-2 border-b dark:border-gray-700">Passage {sec.id}</h3>
                    <div className="grid gap-4">
                        {sec.details.map(({ q, userVal, isCorrect }) => (
                            <div 
                            key={q.id} 
                            className={`p-4 rounded-lg border-l-4 ${
                                isCorrect 
                                ? 'bg-green-50 dark:bg-green-900/20 border-green-500' 
                                : 'bg-red-50 dark:bg-red-900/20 border-red-500'
                            }`}
                            >
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-gray-900 dark:text-gray-100">Q{q.id.replace('q', '')}</span>
                                <span>
                                {isCorrect 
                                    ? <i className="fas fa-check text-green-600 dark:text-green-400 text-xl"></i> 
                                    : <i className="fas fa-times text-red-600 dark:text-red-400 text-xl"></i>
                                }
                                </span>
                            </div>
                            <p className="text-sm text-gray-800 dark:text-gray-300 mb-1">
                                Your Answer: <span className={`font-bold ${!userVal ? 'text-gray-400 italic' : ''}`}>{userVal || 'Empty'}</span>
                            </p>
                            {!isCorrect && (
                                <p className="text-sm text-gray-800 dark:text-gray-300 mb-2">
                                    Correct: <span className="font-bold text-green-600 dark:text-green-400">{q.answer}</span>
                                </p>
                            )}
                            <p className="text-xs text-gray-600 dark:text-gray-400 italic border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                                Explanation: {q.detail}
                            </p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-8 flex justify-center shrink-0 pt-4 border-t dark:border-gray-700">
          <button 
            onClick={onClose} 
            className="px-8 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded hover:bg-gray-900 dark:hover:bg-gray-600 transition font-bold"
          >
            Close Results
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;