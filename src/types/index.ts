export type CategoryType = 'numbers' | 'alphabet' | 'animals' | 'colors' | 'shapes';

export interface GameItem {
  id: string;
  value: string | number;
  display: string;
  sortValue: number;
  color?: string;
}

export interface GameProgress {
  category: CategoryType | null;
  unlockedLevels: Record<CategoryType, number>;
  completedLevels: Record<string, boolean>;
  highScores: Record<string, number>;
}

export type GameState = 'menu' | 'playing';
