import React from 'react';
import { ViewState } from '../types';

interface DashboardProps {
  setView: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in p-6">
      <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Welcome back, Scholar.</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-red-700 transition-colors">
          <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Current Level</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">IELTS 6.5</p>
          <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
             <i className="fas fa-arrow-up"></i> +0.5 since last week
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-blue-500 transition-colors">
          <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Vocab Mastery</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">120/500</p>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-2">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '24%' }}></div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-purple-500 transition-colors">
          <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Modules Completed</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">1/3</p>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Select Preparation Module</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1" 
            onClick={() => setView('study-p1')}
          >
            <div className="h-32 bg-gradient-to-r from-red-500 to-orange-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Passage 1: Oral Microbiome</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Health / Science</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded">Vocab</span>
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded">Grammar</span>
                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded">Speaking</span>
              </div>
            </div>
          </div>

          {/* Placeholders for other modules */}
          <div 
            className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1 opacity-80" 
            onClick={() => setView('study-p2')}
          >
            <div className="h-32 bg-gradient-to-r from-blue-500 to-teal-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Passage 2: Koala Conservation</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Nature / Technology</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                 <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded">Matching Headings</span>
              </div>
            </div>
          </div>

           <div 
            className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl shadow-lg cursor-pointer hover:shadow-2xl transition transform hover:-translate-y-1 opacity-80" 
            onClick={() => setView('study-p3')}
          >
            <div className="h-32 bg-gradient-to-r from-purple-500 to-pink-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Passage 3: Global Economy</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Economics / Future</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                 <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded">Complex MCQs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;