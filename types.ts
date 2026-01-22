
export enum Subject {
  Physics = 'Physics',
  Chemistry = 'Chemistry',
  Biology = 'Biology'
}

export enum ChapterStatus {
  NotStarted = 'Not Started',
  InProgress = 'In Progress',
  Completed = 'Completed'
}

export enum StudyType {
  Theory = 'Theory',
  MCQs = 'MCQs',
  Revision = 'Revision',
  Test = 'Test'
}

export interface Chapter {
  id: string;
  name: string;
  subject: Subject;
  class: 11 | 12;
  status: ChapterStatus;
  revisions: number;
  lastRevisionDate?: string;
  nextRevisionDate?: string;
  accuracy?: number;
}

export interface StudyTask {
  id: string;
  date: string;
  subject: Subject;
  chapterId: string;
  plannedMinutes: number;
  actualMinutes: number;
  type: StudyType;
  completed: boolean;
}

export interface MCQSession {
  id: string;
  chapterId: string;
  date: string;
  correct: number;
  incorrect: number;
  skipped: number;
  totalTimeSeconds: number;
}

export interface MistakeEntry {
  id: string;
  chapterId: string;
  concept: string;
  mistakeType: 'Conceptual' | 'Calculation' | 'Silly';
  notes: string;
  resolved: boolean;
}

export interface UserStats {
  dailyStudyHours: Record<string, number>;
  streak: number;
  lastStudyDate?: string;
  whyIStarted: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}
