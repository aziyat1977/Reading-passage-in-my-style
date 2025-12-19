import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyModule from './components/StudyModule';
import TestInterface from './components/TestInterface';
import FeedbackModal from './components/FeedbackModal';
import { ViewState, UserRole } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('dashboard');
  const [role, setRole] = useState<UserRole>('student');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Timer State for Test Mode
  const [timer, setTimer] = useState<number | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastTestAnswers, setLastTestAnswers] = useState<Record<string, string>>({});
  const [lastActiveTab, setLastActiveTab] = useState(1);

  // Theme effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Timer effect
  useEffect(() => {
    let interval: number;
    if (timer !== null && timer > 0) {
      interval = window.setInterval(() => {
        setTimer(t => (t !== null && t > 0 ? t - 1 : 0));
      }, 1000);
    } else if (timer === 0) {
      alert("Time's up!");
      setTimer(null);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const startTest = () => {
      setTimer(3600); // 60 minutes
      setView('test');
  };

  const handleFinishTest = (answers: Record<string, string>, activeTab: number) => {
      setLastTestAnswers(answers);
      setLastActiveTab(activeTab);
      setIsModalOpen(true);
      // Optional: don't stop timer, or stop it if final submit.
      // For this demo, let's keep it running unless we explicitly leave.
  };

  const handleSidebarNav = (newView: ViewState) => {
      if (newView === 'test') {
          startTest();
      } else {
          setTimer(null); // Reset timer if leaving test
          setView(newView);
      }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300 font-sans text-gray-900 dark:text-gray-100">
      <Navbar 
        role={role} 
        setRole={setRole} 
        toggleTheme={toggleTheme} 
        isDarkMode={isDarkMode}
        timer={timer}
      />
      
      <Sidebar currentView={view} setView={handleSidebarNav} />

      <main className="ml-16 mt-16 h-[calc(100vh-64px)] overflow-hidden">
        {view === 'dashboard' && <Dashboard setView={handleSidebarNav} />}
        
        {view === 'study-p1' && <StudyModule passageId={1} />}
        {view === 'study-p2' && <StudyModule passageId={2} />}
        {view === 'study-p3' && <StudyModule passageId={3} />}
        
        {view === 'test' && (
            <TestInterface 
                onFinishTest={handleFinishTest} 
                role={role}
            />
        )}
      </main>

      <FeedbackModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        userAnswers={lastTestAnswers} 
        activeTab={lastActiveTab}
      />
    </div>
  );
};

export default App;