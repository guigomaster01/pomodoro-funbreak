
import React from 'react';
import { TimerMode } from '../types';

interface ModeSelectorProps {
  currentMode: TimerMode;
  onSelectMode: (mode: TimerMode) => void;
}

const modes: { id: TimerMode; label: string }[] = [
  { id: TimerMode.Pomodoro, label: 'Pomodoro' },
  { id: TimerMode.ShortBreak, label: 'Short Break' },
  { id: TimerMode.LongBreak, label: 'Long Break' },
];

const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onSelectMode }) => {
  return (
    <div className="flex items-center justify-center p-2 space-x-2 bg-slate-800 rounded-full">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onSelectMode(mode.id)}
          className={`px-4 py-2 text-sm sm:px-6 sm:py-2 sm:text-base font-semibold rounded-full transition-colors duration-300 ${
            currentMode === mode.id
              ? 'bg-slate-100 text-slate-900'
              : 'bg-transparent text-slate-400 hover:bg-slate-700'
          }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;
