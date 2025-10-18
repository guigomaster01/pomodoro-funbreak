
import React from 'react';

interface ControlsProps {
  isActive: boolean;
  onStartPause: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ isActive, onStartPause, onReset }) => {
  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={onStartPause}
        className={`w-36 sm:w-48 py-3 text-xl font-bold uppercase tracking-wider rounded-lg shadow-lg transition-transform transform hover:scale-105 ${
          isActive ? 'bg-amber-500 hover:bg-amber-600' : 'bg-green-500 hover:bg-green-600'
        }`}
      >
        {isActive ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className="p-3 text-slate-400 hover:text-white transition-colors"
        title="Reset Timer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 15M20 20l-1.5-1.5A9 9 0 003.5 9" />
        </svg>
      </button>
    </div>
  );
};

export default Controls;
