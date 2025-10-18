export enum TimerMode {
  Pomodoro = 'pomodoro',
  ShortBreak = 'shortBreak',
  LongBreak = 'longBreak',
}

export interface GameScenario {
  description: string;
  optionA: string;
  optionB: string;
  correctOption: 'A' | 'B';
  successMessage: string;
  failureMessage: string;
}
