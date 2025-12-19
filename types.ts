export interface VocabItem {
  word: string;
  en: string;
  ru: string;
  uz: string;
}

export interface GrammarMFP {
  meaning: string;
  form: string;
  pronunciation: string;
}

export interface GrammarSection {
  title: string;
  concept: string;
  mfp: GrammarMFP;
  examples: string[];
}

export interface Exercise {
  id: string;
  title: string;
  type: 'kahoot' | 'quiz' | 'gap-fill' | 'matching' | 'pronunciation';
  description: string;
  content?: string[];
}

export interface SpeakingPart {
  title: string;
  questions: string[];
  tips?: string;
}

export interface SpeakingSection {
  part1: SpeakingPart;
  part2: SpeakingPart;
  part3: SpeakingPart;
}

export interface Passage {
  id: number;
  title: string;
  content: string;
  vocab: VocabItem[];
  grammar?: GrammarSection;
  exercises?: Exercise[];
  speaking?: SpeakingSection;
}

export type QuestionType = 'TFNG' | 'MCQ' | 'GAP';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  answer: string;
  detail: string;
  options?: string[];
}

export interface QuestionSet {
  [key: number]: Question[];
}

export type ViewState = 'dashboard' | 'study-p1' | 'study-p2' | 'study-p3' | 'test';
export type UserRole = 'student' | 'teacher';