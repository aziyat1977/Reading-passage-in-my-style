import React from 'react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const getButtonClass = (isActive: boolean) => 
    `w-full p-3 rounded mb-4 flex justify-center items-center transition-all duration-200 ${
      isActive 
        ? 'bg-red-50 dark:bg-gray-700 text-red-700 dark:text-red-400' 
        : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400'
    }`;

  return (
    <aside className="fixed left-0 top-16 h-full w-16 bg-white dark:bg-gray-800 shadow-lg flex flex-col items-center py-4 z-40 border-r border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <button 
        onClick={() => setView('dashboard')} 
        className={getButtonClass(currentView === 'dashboard')}
        title="Dashboard"
      >
        <i className="fas fa-home text-xl"></i>
      </button>

      <button onClick={() => setView('study-p1')} className={getButtonClass(currentView === 'study-p1')} title="Passage 1 Prep">
        <span className="font-bold text-sm">P1</span>
      </button>
      
      <button onClick={() => setView('study-p2')} className={getButtonClass(currentView === 'study-p2')} title="Passage 2 Prep">
        <span className="font-bold text-sm">P2</span>
      </button>
      
      <button onClick={() => setView('study-p3')} className={getButtonClass(currentView === 'study-p3')} title="Passage 3 Prep">
        <span className="font-bold text-sm">P3</span>
      </button>

      <div className="w-8 h-0.5 bg-gray-300 dark:bg-gray-600 my-2"></div>
      
      <button 
        onClick={() => setView('test')} 
        className="mt-2 p-3 rounded bg-red-700 text-white hover:bg-red-800 shadow-lg hover:shadow-red-500/50 transition-all transform hover:scale-110" 
        title="Start Full Test"
      >
        <i className="fas fa-play"></i>
      </button>
    </aside>
  );
};

export default Sidebar;