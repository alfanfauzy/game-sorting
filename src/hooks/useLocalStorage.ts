import { useState, useEffect, useCallback } from 'react';
import { GameProgress, CategoryType } from '@/types';

const STORAGE_KEY = 'littleSorter_progress';

const defaultProgress: GameProgress = {
  category: null,
  unlockedLevels: {
    numbers: 1,
    alphabet: 1,
    animals: 1,
    colors: 1,
    shapes: 1,
  },
  completedLevels: {},
  highScores: {},
};

export function useLocalStorage() {
  const [progress, setProgress] = useState<GameProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProgress({ ...defaultProgress, ...parsed });
      }
    } catch (error) {
      console.warn('Failed to load progress:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.warn('Failed to save progress:', error);
      }
    }
  }, [progress, isLoaded]);

  const completeLevel = useCallback((category: CategoryType, levelId: number, score: number) => {
    const levelKey = `${category}-${levelId}`;
    
    setProgress(prev => {
      const newCompleted = { ...prev.completedLevels, [levelKey]: true };
      const newHighScores = { ...prev.highScores };
      
      // Update high score if better
      if (!newHighScores[levelKey] || score > newHighScores[levelKey]) {
        newHighScores[levelKey] = score;
      }
      
      // Unlock next level
      const newUnlocked = { ...prev.unlockedLevels };
      if (levelId < 10) {
        newUnlocked[category] = Math.max(newUnlocked[category], levelId + 1);
      }
      
      return {
        ...prev,
        category,
        completedLevels: newCompleted,
        highScores: newHighScores,
        unlockedLevels: newUnlocked,
      };
    });
  }, []);

  const isLevelUnlocked = useCallback((category: CategoryType, levelId: number): boolean => {
    return progress.unlockedLevels[category] >= levelId;
  }, [progress.unlockedLevels]);

  const isLevelCompleted = useCallback((category: CategoryType, levelId: number): boolean => {
    return progress.completedLevels[`${category}-${levelId}`] || false;
  }, [progress.completedLevels]);

  const getHighScore = useCallback((category: CategoryType, levelId: number): number => {
    return progress.highScores[`${category}-${levelId}`] || 0;
  }, [progress.highScores]);

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    isLoaded,
    completeLevel,
    isLevelUnlocked,
    isLevelCompleted,
    getHighScore,
    resetProgress,
  };
}
