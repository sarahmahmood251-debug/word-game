export interface Flashcard {
  id: string;
  word: string;
  translation: string;
  pronunciation?: string;
  example?: string;
  exampleTranslation?: string;
  category?: string;
  mastered?: boolean;
  correctCount: number;
  incorrectCount: number;
}

export interface SessionStats {
  totalReviewed: number;
  rememberedCount: number; // Correct
  forgotCount: number; // Incorrect
  streak: number;
}
