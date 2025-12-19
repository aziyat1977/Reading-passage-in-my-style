import React, { useState } from 'react';
import { PASSAGES } from '../constants';

interface StudyModuleProps {
  passageId: number;
}

type Tab = 'vocab' | 'grammar' | 'exercises' | 'speaking';

const StudyModule: React.FC<StudyModuleProps> = ({ passageId }) => {
  const data = PASSAGES.find(p => p.id === passageId);
  const [activeTab, setActiveTab] = useState<Tab>('vocab');

  if (!data) return <div className="p-10 text-center">Module not found.</div>;

  const getTabClass = (tab: Tab) => 
    `px-4 py-2 font-bold whitespace-nowrap transition-colors duration-200 ${
      activeTab === tab
        ? 'text-red-700 dark:text-red-400 border-b-2 border-red-700 dark:border-red-400'
        : 'text-gray-500 dark:text-gray-400 hover:text-red-700 dark:hover:text-red-300'
    }`;

  return (
    <div className="max-w-6xl mx-auto pt-4 p-6 pb-20 animate-fade-in">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{data.title}</h2>
        <span className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 px-3 py-1 rounded-full text-sm font-bold">
          IELTS PREP MODULE
        </span>
      </div>

      <div className="flex border-b mb-6 border-gray-200 dark:border-gray-700 overflow-x-auto no-scrollbar">
        <button onClick={() => setActiveTab('vocab')} className={getTabClass('vocab')}>Vocabulary</button>
        <button onClick={() => setActiveTab('grammar')} className={getTabClass('grammar')}>Grammar & MFP</button>
        <button onClick={() => setActiveTab('exercises')} className={getTabClass('exercises')}>Exercises</button>
        <button onClick={() => setActiveTab('speaking')} className={getTabClass('speaking')}>Speaking</button>
      </div>

      <div className="animate-fade-in min-h-[400px]">
        
        {/* VOCABULARY TAB */}
        {activeTab === 'vocab' && (
            <div>
                <h3 className="text-xl font-bold mb-4 border-l-4 border-red-700 pl-3 text-gray-900 dark:text-white">1. Pre-Teach Vocabulary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {data.vocab.length > 0 ? (
                    data.vocab.map((v, idx) => (
                    <div key={idx} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border-l-4 border-red-700 hover:scale-105 transition-transform duration-200">
                        <h4 className="font-bold text-lg text-gray-900 dark:text-white">{v.word}</h4>
                        <p className="text-sm italic text-gray-500 dark:text-gray-400 mb-2">{v.en}</p>
                        <div className="flex justify-between text-xs font-semibold">
                        <span className="text-blue-600 dark:text-blue-400">RU: {v.ru}</span>
                        <span className="text-green-600 dark:text-green-400">UZ: {v.uz}</span>
                        </div>
                    </div>
                    ))
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">Vocabulary list not available for this module yet.</p>
                )}
                </div>
            </div>
        )}

        {/* GRAMMAR TAB */}
        {activeTab === 'grammar' && data.grammar && (
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg transition-colors">
                <h3 className="text-xl font-bold mb-4 border-l-4 border-blue-500 pl-3 text-gray-900 dark:text-white">
                2. Grammar: {data.grammar.title}
                </h3>
                <p className="mb-4 text-gray-700 dark:text-gray-300 text-lg"><strong>Concept:</strong> {data.grammar.concept}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded border border-blue-200 dark:border-gray-600">
                        <h4 className="font-bold text-blue-700 dark:text-blue-300 mb-2">Meaning</h4>
                        <p className="text-sm text-gray-800 dark:text-gray-200">{data.grammar.mfp.meaning}</p>
                    </div>
                    <div className="bg-yellow-50 dark:bg-gray-700 p-4 rounded border border-yellow-200 dark:border-gray-600">
                        <h4 className="font-bold text-yellow-700 dark:text-yellow-300 mb-2">Form</h4>
                        <p className="text-sm text-gray-800 dark:text-gray-200 font-mono">{data.grammar.mfp.form}</p>
                    </div>
                    <div className="bg-purple-50 dark:bg-gray-700 p-4 rounded border border-purple-200 dark:border-gray-600">
                        <h4 className="font-bold text-purple-700 dark:text-purple-300 mb-2">Pronunciation</h4>
                        <p className="text-sm text-gray-800 dark:text-gray-200">{data.grammar.mfp.pronunciation}</p>
                    </div>
                </div>

                <h4 className="font-bold mb-2 text-gray-900 dark:text-white">Examples from Text:</h4>
                <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300 space-y-2">
                {data.grammar.examples.map((ex, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: ex }} />
                ))}
                </ul>
            </div>
        )}

        {/* EXERCISES TAB */}
        {activeTab === 'exercises' && (
             <div>
                <h3 className="text-xl font-bold mb-4 border-l-4 border-purple-500 pl-3 text-gray-900 dark:text-white">3. Interactive Drills (Ultra Mode)</h3>
                
                {data.exercises ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {data.exercises.map((ex) => (
                            <div key={ex.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className={`p-3 rounded-full text-white shrink-0 ${
                                        ex.type === 'kahoot' ? 'bg-purple-600' : 
                                        ex.type === 'quiz' ? 'bg-blue-600' :
                                        ex.type === 'gap-fill' ? 'bg-green-600' : 
                                        ex.type === 'pronunciation' ? 'bg-red-500' : 'bg-orange-600'
                                    }`}>
                                        <i className={`fas ${
                                            ex.type === 'kahoot' ? 'fa-gamepad' : 
                                            ex.type === 'quiz' ? 'fa-question' :
                                            ex.type === 'gap-fill' ? 'fa-pencil-alt' : 
                                            ex.type === 'pronunciation' ? 'fa-microphone' : 'fa-random'
                                        }`}></i>
                                    </div>
                                    <h4 className="font-bold text-lg text-gray-900 dark:text-white capitalize">{ex.title}</h4>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 font-semibold">{ex.description}</p>
                                
                                {ex.content && (
                                  <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded text-sm mb-4 max-h-48 overflow-y-auto custom-scrollbar">
                                      <ul className="space-y-2">
                                          {ex.content.map((line, idx) => (
                                              <li key={idx} className="text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 last:border-0 pb-1 last:pb-0">
                                                {line}
                                              </li>
                                          ))}
                                      </ul>
                                  </div>
                                )}

                                <button className="w-full py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-sm font-bold transition text-gray-800 dark:text-gray-200">
                                    Start {ex.type === 'pronunciation' ? 'Drill' : 'Activity'}
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No specific exercises configured for this module.</p>
                )}
             </div>
        )}

        {/* SPEAKING TAB */}
        {activeTab === 'speaking' && (
            <div>
                 <h3 className="text-xl font-bold mb-4 border-l-4 border-green-500 pl-3 text-gray-900 dark:text-white">4. Speaking Practice</h3>
                 {data.speaking ? (
                    <div className="space-y-6">
                        {/* Part 1 */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border-l-4 border-blue-400">
                            <span className="text-xs font-bold uppercase text-blue-500 tracking-wider">Part 1</span>
                            <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{data.speaking.part1.title}</h4>
                            <ul className="space-y-2">
                                {data.speaking.part1.questions.map((q, i) => (
                                    <li key={i} className="flex gap-2 text-gray-700 dark:text-gray-300">
                                        <i className="fas fa-comment text-blue-400 mt-1 shrink-0"></i>
                                        <span>{q}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                         {/* Part 2 */}
                         <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border-l-4 border-yellow-400">
                            <span className="text-xs font-bold uppercase text-yellow-500 tracking-wider">Part 2</span>
                            <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{data.speaking.part2.title}</h4>
                            <div className="bg-yellow-50 dark:bg-gray-700/50 p-4 rounded mb-4 text-gray-800 dark:text-gray-200 border border-yellow-200 dark:border-gray-600">
                                <ul className="space-y-2 list-disc pl-5">
                                    {data.speaking.part2.questions.map((q, i) => (
                                        <li key={i}>{q}</li>
                                    ))}
                                </ul>
                            </div>
                            {data.speaking.part2.tips && (
                                <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                                    <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                                    <strong>Tip:</strong> {data.speaking.part2.tips}
                                </p>
                            )}
                        </div>

                        {/* Part 3 */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border-l-4 border-purple-400">
                            <span className="text-xs font-bold uppercase text-purple-500 tracking-wider">Part 3</span>
                            <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{data.speaking.part3.title}</h4>
                            <ul className="space-y-2">
                                {data.speaking.part3.questions.map((q, i) => (
                                    <li key={i} className="flex gap-2 text-gray-700 dark:text-gray-300">
                                        <i className="fas fa-comments text-purple-400 mt-1 shrink-0"></i>
                                        <span>{q}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                 ) : (
                    <p className="text-gray-500">No speaking content available.</p>
                 )}
            </div>
        )}

      </div>
    </div>
  );
};

export default StudyModule;