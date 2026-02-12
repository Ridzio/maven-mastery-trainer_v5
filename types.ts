
export enum SectionType {
  THEORY = 'THEORY',
  QUIZ = 'QUIZ',
  PRACTICE = 'PRACTICE'
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  content: string;
  codeExample?: string;
  questions: QuizQuestion[];
}

export interface PracticeStep {
  title: string;
  description: string;
}

export interface PracticeTask {
  title: string;
  description: string;
  steps: PracticeStep[];
  checklist: string[];
  usefulCommands: { cmd: string; desc: string }[];
  commentary?: string; // New field for detailed explanations/tips
}
