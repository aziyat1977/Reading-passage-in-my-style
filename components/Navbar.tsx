import React from 'react';
import { UserRole } from '../types';

interface NavbarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
  timer: number | null;
}

const Navbar: React.FC<NavbarProps> = ({ role, setRole, toggleTheme, isDarkMode, timer }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center fixed w-full z-50 top-0 border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
          <span className="text-red-700">IELTS</span> ULTRA 
          <span className="ml-1 text-xs bg-black dark:bg-white dark:text-black text-white px-2 py-1 rounded">PRO</span>
        </h1>
        {timer !== null && (
          <div className="text-xl font-mono bg-black text-red-500 px-4 py-1 rounded border border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]">
            {formatTime(timer)}
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        <select 
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="student">Student Mode</option>
          <option value="teacher">Teacher Mode</option>
        </select>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
          aria-label="Toggle theme"
        >
          {isDarkMode ? (
            <i className="fas fa-sun text-yellow-400"></i>
          ) : (
            <i className="fas fa-moon"></i>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;