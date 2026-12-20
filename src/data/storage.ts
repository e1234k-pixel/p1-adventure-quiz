import type { ProgressState } from '../types';

const STORAGE_KEY = 'p1_adventure_quiz_v1';

export const DEFAULT_PROGRESS: ProgressState = {
  playerName: 'คนเก่ง ป.1',
  totalStars: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  stageRecords: {},
  unlockedStickers: [],
  mockExamsTaken: 0,
  mockBestPercent: 0,
  miniGamesCompleted: [],
  settings: {
    sfxEnabled: true,
    voiceEnabled: true,
    autoRead: true,
    musicEnabled: false,
    speechRate: 0.9,
  },
};

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      settings: {
        ...DEFAULT_PROGRESS.settings,
        ...(parsed?.settings || {}),
      },
      stageRecords: parsed?.stageRecords || {},
      unlockedStickers: Array.isArray(parsed?.unlockedStickers) ? parsed.unlockedStickers : [],
      miniGamesCompleted: Array.isArray(parsed?.miniGamesCompleted) ? parsed.miniGamesCompleted : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(p: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore quota errors
  }
}

export function resetProgress(): ProgressState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_PROGRESS, settings: { ...DEFAULT_PROGRESS.settings } };
}
