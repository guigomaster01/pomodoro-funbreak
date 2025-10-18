
import React from 'react';
import { TimerMode } from '../types';

interface TimerDisplayProps {
  timeLeft: number;
  mode: TimerMode;
  totalTime: number;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const MODE_COLORS: Record<TimerMode, string> = {
  [TimerMode.Pomodoro]: 'stroke-red-500',
  [TimerMode.ShortBreak]: 'stroke-green-500',
  [TimerMode.LongBreak]: 'stroke-blue-500',
};

const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, mode, totalTime }) => {
  const radius = 100;
  const circumference = 2 * Math.PI * radius;
  // Ensure progress doesn't go below 0
  const progress = totalTime > 0 ? (timeLeft / totalTime) * circumference : 0;
  const offset = circumference - progress;

  return (
    <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
      <svg className="absolute w-full h-full transform -rotate-90">
        <circle
          className="text-slate-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="50%"
          cy="50%"
        />
        <circle
          className={`${MODE_COLORS[mode]} transition-all duration-500 ease-linear`}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="50%"
          cy="50%"
        />
      </svg>
      <div className="z-10 text-5xl sm:text-7xl font-bold text-slate-100 tabular-nums">
        {formatTime(timeLeft)}
      </div>
    </div>
  );
};

export default TimerDisplay;
