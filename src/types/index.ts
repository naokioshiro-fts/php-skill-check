export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface Question {
  id: number;
  category: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizState {
  currentIndex: number;
  answers: (number | null)[];
  isFinished: boolean;
}

export interface SkillResult {
  level: number;
  title: string;
  description: string;
  categoryScores: CategoryScore[];
  totalScore: number;
  maxScore: number;
  percentage: number;
}

export interface CategoryScore {
  category: string;
  correct: number;
  total: number;
  percentage: number;
}
