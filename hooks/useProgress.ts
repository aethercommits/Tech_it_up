import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ProgressState } from '@/utils/types';
import { createDefaultProgress, getTodayISO, loadProgress, saveProgress } from '@/utils/storage';

interface ProgressContextValue {
  progress: ProgressState;
  hydrated: boolean;
  completeLesson: (slug: string, xpReward: number, studyMinutes?: number) => void;
  completeProject: (slug: string, xpReward: number) => void;
  toggleProjectStep: (slug: string, stepIndex: number, totalSteps: number) => void;
  recordQuizScore: (slug: string, score: number, total: number) => void;
  recordCodeRun: () => void;
  toggleBookmark: (slug: string) => void;
  saveNote: (slug: string, content: string) => void;
  toggleFlashcardKnown: (id: string) => void;
  setDisplayName: (name: string) => void;
  addStudyMinutes: (mins: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function computeAchievements(next: ProgressState): string[] {
  const set = new Set(next.unlockedAchievements);
  if (next.completedLessons.length >= 1) set.add('first_step');
  if (next.codeRuns >= 1) set.add('python_tamer');
  if (next.completedLessons.length >= 5) set.add('foundation_5');
  if (next.completedLessons.length >= 10 && next.completedLessons.includes('machine-learning')) set.add('ml_explorer');
  if (next.completedLessons.includes('transformers') || next.completedLessons.includes('llms') || next.completedLessons.includes('rag')) {
    set.add('llm_architect');
  }
  if (next.completedProjects.length >= 1) set.add('first_project');
  if (next.completedProjects.length >= 5) set.add('builder_5');
  if (next.streakDays >= 3) set.add('streak_3');
  if (next.bookmarks.length > 0 || Object.values(next.notes).some((n) => n.trim().length > 0)) {
    set.add('note_taker');
  }
  if (next.completedLessons.length >= 23) set.add('graduate');
  return Array.from(set);
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<ProgressState>(createDefaultProgress());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadProgress();
    const today = getTodayISO();
    if (loaded.lastActiveDate !== today) {
      const prev = new Date(loaded.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      loaded.streakDays = diffDays === 1 ? loaded.streakDays + 1 : 1;
      loaded.lastActiveDate = today;
      saveProgress(loaded);
    }
    setProgress(loaded);
    setHydrated(true);
  }, []);

  const update = useCallback((fn: (prev: ProgressState) => ProgressState) => {
    setProgress((prev) => {
      const draft = fn(prev);
      draft.unlockedAchievements = computeAchievements(draft);
      if (hydrated) saveProgress(draft);
      return draft;
    });
  }, [hydrated]);

  const completeLesson = useCallback((slug: string, xpReward: number, studyMinutes = 20) => {
    update((prev) => {
      if (prev.completedLessons.includes(slug)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        minutesStudied: prev.minutesStudied + Math.max(0, studyMinutes),
        completedLessons: [...prev.completedLessons, slug],
      };
    });
  }, [update]);

  const completeProject = useCallback((slug: string, xpReward: number) => {
    update((prev) => {
      if (prev.completedProjects.includes(slug)) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        minutesStudied: prev.minutesStudied + 45,
        completedProjects: [...prev.completedProjects, slug],
      };
    });
  }, [update]);

  const toggleProjectStep = useCallback((slug: string, stepIndex: number, totalSteps: number) => {
    update((prev) => {
      const cur = prev.projectChecklists[slug]
        ? [...prev.projectChecklists[slug]]
        : Array(totalSteps).fill(false);
      cur[stepIndex] = !cur[stepIndex];
      return {
        ...prev,
        projectChecklists: { ...prev.projectChecklists, [slug]: cur },
      };
    });
  }, [update]);

  const recordQuizScore = useCallback((slug: string, score: number, total: number) => {
    update((prev) => {
      const prevBest = prev.quizScores[slug] ?? 0;
      const pct = Math.round((score / Math.max(1, total)) * 100);
      const bonus = pct > prevBest ? Math.round((pct - prevBest) * 0.6) : 0;
      return {
        ...prev,
        xp: prev.xp + bonus,
        quizScores: { ...prev.quizScores, [slug]: Math.max(prevBest, pct) },
      };
    });
  }, [update]);

  const recordCodeRun = useCallback(() => {
    update((prev) => ({
      ...prev,
      codeRuns: prev.codeRuns + 1,
      xp: prev.codeRuns < 20 ? prev.xp + 10 : prev.xp,
    }));
  }, [update]);

  const toggleBookmark = useCallback((slug: string) => {
    update((prev) => {
      const exists = prev.bookmarks.includes(slug);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((s) => s !== slug) : [...prev.bookmarks, slug],
      };
    });
  }, [update]);

  const saveNote = useCallback((slug: string, content: string) => {
    update((prev) => ({
      ...prev,
      notes: { ...prev.notes, [slug]: content },
    }));
  }, [update]);

  const toggleFlashcardKnown = useCallback((id: string) => {
    update((prev) => {
      const exists = prev.flashcardsKnown.includes(id);
      return {
        ...prev,
        flashcardsKnown: exists ? prev.flashcardsKnown.filter((x) => x !== id) : [...prev.flashcardsKnown, id],
        xp: exists ? prev.xp : prev.xp + 15,
      };
    });
  }, [update]);

  const setDisplayName = useCallback((name: string) => {
    update((prev) => ({ ...prev, displayName: name || 'AI Explorer' }));
  }, [update]);

  const addStudyMinutes = useCallback((mins: number) => {
    update((prev) => ({ ...prev, minutesStudied: prev.minutesStudied + mins }));
  }, [update]);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
    saveProgress(fresh);
  }, []);

  return React.createElement(
    ProgressContext.Provider,
    {
      value: {
        progress,
        hydrated,
        completeLesson,
        completeProject,
        toggleProjectStep,
        recordQuizScore,
        recordCodeRun,
        toggleBookmark,
        saveNote,
        toggleFlashcardKnown,
        setDisplayName,
        addStudyMinutes,
        resetProgress,
      },
    },
    children
  );
};

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
