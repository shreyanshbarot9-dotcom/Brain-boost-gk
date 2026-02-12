export type ClassLevel = 8 | 9 | 10;

export interface QuizOption {
  id: string; // 'a', 'b', 'c', 'd'
  text: string;
}

export interface QuizQuestion {
  id: number;
  questionText: string;
  options: QuizOption[];
  correctOptionId: string; // 'a', 'b', 'c', 'd'
  explanation: string;
}

export interface QuizData {
  classLevel: number;
  questions: QuizQuestion[];
  motivationalMessage: string;
}

export interface UserAnswers {
  [questionId: number]: string; // questionId -> optionId
}
