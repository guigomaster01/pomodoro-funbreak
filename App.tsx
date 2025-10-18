import React, { useState, useEffect, useCallback, useRef } from 'react';
import TimerDisplay from './components/TimerDisplay';
import ModeSelector from './components/ModeSelector';
import Controls from './components/Controls';
import BreakGame from './components/BreakGame';
import TimeSettings, { Durations } from './components/TimeSettings';
import { TimerMode } from './types';

const POMODOROS_PER_LONG_BREAK = 4;

const DEFAULT_DURATIONS: Durations = {
  pomodoro: 25,
  short: 5,
  long: 15,
};

const loadDurations = (): Durations => {
  try {
    const raw = localStorage.getItem('pomodoro:durations');
    if (!raw) return DEFAULT_DURATIONS;
    const parsed = JSON.parse(raw);
    const p = Number(parsed?.pomodoro ?? DEFAULT_DURATIONS.pomodoro);
    const s = Number(parsed?.short ?? DEFAULT_DURATIONS.short);
    const l = Number(parsed?.long ?? DEFAULT_DURATIONS.long);
    return {
      pomodoro: Number.isFinite(p) ? p : DEFAULT_DURATIONS.pomodoro,
      short: Number.isFinite(s) ? s : DEFAULT_DURATIONS.short,
      long: Number.isFinite(l) ? l : DEFAULT_DURATIONS.long,
    };
  } catch {
    return DEFAULT_DURATIONS;
  }
};

const App: React.FC = () => {
  const [mode, setMode] = useState<TimerMode>(TimerMode.Pomodoro);
  const [durations, setDurations] = useState<Durations>(loadDurations);
  const [timeLeft, setTimeLeft] = useState<number>(durations.pomodoro * 60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [pomodoroCount, setPomodoroCount] = useState<number>(0);

  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const mm = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const ss = (timeLeft % 60).toString().padStart(2, '0');
    document.title = `${mm}:${ss} - ${mode}`;
  }, [timeLeft, mode]);

  useEffect(() => {
    localStorage.setItem('pomodoro:durations', JSON.stringify(durations));
  }, [durations]);

  const getTimeForMode = useCallback((currentMode: TimerMode): number => {
    switch (currentMode) {
      case TimerMode.Pomodoro:
        return durations.pomodoro * 60;
      case TimerMode.ShortBreak:
        return durations.short * 60;
      case TimerMode.LongBreak:
        return durations.long * 60;
      default:
        return durations.pomodoro * 60;
    }
  }, [durations]);

  const playNotificationSound = useCallback(() => {
    if (!audioContextRef.current) {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.error("Web Audio API is not supported in this browser.");
        return;
      }
    }
    const audioCtx = audioContextRef.current;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.5);
  }, []);

  const switchMode = useCallback((nextMode: TimerMode) => {
    setIsActive(false);
    setMode(nextMode);
    setTimeLeft(getTimeForMode(nextMode));
    document.title = `${nextMode === TimerMode.Pomodoro ? 'Focus' : 'Break'} Time! - Pomodoro`;
  }, [getTimeForMode]);

  useEffect(() => {
    const handleTimerEnd = () => {
      playNotificationSound();
      if (mode === TimerMode.Pomodoro) {
        const newCount = pomodoroCount + 1;
        setPomodoroCount(newCount);
        if (newCount > 0 && newCount % POMODOROS_PER_LONG_BREAK === 0) {
          switchMode(TimerMode.LongBreak);
        } else {
          switchMode(TimerMode.ShortBreak);
        }
      } else {
        switchMode(TimerMode.Pomodoro);
      }
    };

    if (isActive && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerEnd();
    }

    if (!isActive && intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeLeft, mode, pomodoroCount, playNotificationSound, switchMode]);

  const handleStartPause = () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    setIsActive(prev => !prev);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(getTimeForMode(mode));
  };

  const handleSelectMode = (newMode: TimerMode) => {
    if (isActive) {
      if (!window.confirm("The timer is running. Are you sure you want to switch modes? This will reset the current timer.")) {
        return;
      }
    }
    setMode(newMode);
    setTimeLeft(getTimeForMode(newMode));
    setIsActive(false);
  };

  const handleEndBreakEarly = () => {
    setMode(TimerMode.Pomodoro);
    setTimeLeft(getTimeForMode(TimerMode.Pomodoro));
    setIsActive(false);
  };

  const isBreakTime = mode === TimerMode.ShortBreak || mode === TimerMode.LongBreak;

  const applyDurations = (d: Durations) => {

    if (isActive) {
      const ok = window.confirm(
        "The timer is running. Applying new durations will reset the current timer. Continue?"
      );
      if (!ok) return;
    }
    setDurations(d);
    const newTime = (() => {
      switch (mode) {
        case TimerMode.Pomodoro: return d.pomodoro * 60;
        case TimerMode.ShortBreak: return d.short * 60;
        case TimerMode.LongBreak: return d.long * 60;
        default: return d.pomodoro * 60;
      }
    })();
    setIsActive(false);
    setTimeLeft(newTime);
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 space-y-8 bg-gradient-to-br from-slate-900 to-gray-900">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Pomodoro <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">Fun Break</span>
        </h1>
        <p className="text-slate-400 mt-2">Focus on your work, then enjoy a funny break!</p>
      </div>

      {/* NEW: Time settings */}
      <TimeSettings initial={durations} onApply={applyDurations} />

      <div className="w-full max-w-2xl p-4 sm:p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl flex flex-col items-center space-y-6 min-h-[500px] justify-center">
        {isBreakTime && !isActive ? (
          <BreakGame isBreak={isBreakTime} onEndBreak={handleEndBreakEarly} />
        ) : (
          <>
            <ModeSelector currentMode={mode} onSelectMode={handleSelectMode} />
            <TimerDisplay timeLeft={timeLeft} mode={mode} totalTime={getTimeForMode(mode)} />
            <Controls isActive={isActive} onStartPause={handleStartPause} onReset={handleReset} />
          </>
        )}
      </div>

      <footer className="text-center text-slate-500 text-sm">
        <p>Pomodoros completed today: <span className="font-bold text-white">{pomodoroCount}</span></p>
        <p className="mt-1">Built with React, Tailwind, and ☕</p>
      </footer>
    </main>
  );
};

export default App;
