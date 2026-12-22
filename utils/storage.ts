import { ProgressState } from './types';

const STORAGE_KEY = 'ai_engineer_academy_progress_v1';
const THEME_KEY = 'ai_engineer_academy_theme_v1';

export function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultProgress(): ProgressState {
  return {
    displayName: 'AI Explorer',
    xp: 0,
    streakDays: 1,
    lastActiveDate: getTodayISO(),
    minutesStudied: 0,
    completedLessons: [],
    completedProjects: [],
    projectChecklists: {},
    quizScores: {},
    codeRuns: 0,
    bookmarks: [],
    notes: {},
    flashcardsKnown: [],
    unlockedAchievements: [],
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    return { ...createDefaultProgress(), ...parsed };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function loadTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'dark' | 'light'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function computeLevel(xp: number): { level: number; currentLevelXp: number; nextLevelXp: number; pct: number } {
  const perLevel = 500;
  const level = Math.floor(xp / perLevel) + 1;
  const currentLevelXp = xp % perLevel;
  return {
    level,
    currentLevelXp,
    nextLevelXp: perLevel,
    pct: Math.min(100, Math.round((currentLevelXp / perLevel) * 100)),
  };
}
