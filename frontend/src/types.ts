export type EnergyLevel = 'low' | 'normal' | 'high';

export type AmbientSoundMode = 'off' | 'brown' | 'rain';

export type ActiveTab = 'hoje' | 'destrava' | 'simplificar' | 'evolucao';

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  alarmTime: string; // HH:mm
  alarmEnabled: boolean;
  completed: boolean;
  microIntro: string;
  summaryPoints: string[];
  firstMicroStep: string;
  estimatedMinutes: number;
  ignitionCount: number;
}

export interface KeyTermItem {
  term: string;
  meaning: string;
}

export interface SimplifiedNote {
  id: string;
  title: string;
  subject: string;
  createdAt: string;
  originalWordCount: number;
  summaryWordCount: number;
  reductionPercent: number;
  savedMinutes: number;
  icebreakerIntro: string;
  bulletSummary: string[];
  keyTerms: KeyTermItem[];
  microSteps: string[];
  quickQuestion: {
    question: string;
    answer: string;
  };
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  label: string;
  minutes: number;
  type: 'ignition' | 'summary' | 'complete';
}

export interface UserStats {
  userName: string;
  userCourse: string;
  streakDays: number;
  procrastinationsDefeated: number;
  focusedMinutesToday: number;
  summariesGenerated: number;
  mentalMinutesSaved: number;
  unlockedBadges: string[];
  historyLog: ActivityLogItem[];
}
