export type ModuleId =
  | "gases-ktg"
  | "thermodynamics"
  | "electrolytes-electrochem"
  | "kinetics";

export interface VariableEntry {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface EquationItem {
  id: string;
  title: string;
  eqNumber?: string;
  latex: string;
  whenToUse: string;
  variables: VariableEntry[];
  pitfall?: string;
}

export interface TableBlock {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  id: string;
  label: string;
  title: string;
  given: string;
  steps: string[];
  answer: string;
}

export interface RetrievalCheckpoint {
  id: string;
  question: string;
  answer: string;
  whyItMatters: string;
}

export interface SectionContent {
  id: string; // e.g., "1.5", "3.1", "15.7"
  chapter: number;
  moduleId: ModuleId;
  title: string;
  coreIdea: string;
  keyBullets: string[];
  equations: EquationItem[];
  tables?: TableBlock[];
  workedExamples?: WorkedExample[];
  checkpoints: RetrievalCheckpoint[];
  traps?: { trap: string; fix: string }[];
  simulatorId?:
    | "gas-vdw"
    | "barometric"
    | "pv-work"
    | "carnot"
    | "gibbs"
    | "debye-huckel"
    | "galvanic"
    | "kinetics-orders"
    | "arrhenius-eyring"
    | "michaelis-menten";
}

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  subtitle: string;
  chapters: string;
  accentColor: string; // tailwind token key: cyan, amber, emerald, violet
  bigIdea: string;
  sectionIds: string[];
}

export type QuestionKind = "conceptual" | "trap" | "numerical" | "multi-step";

export interface StepPrompt {
  prompt: string;
  hint: string;
  options?: string[];
  correctIndex?: number;
  numericTarget?: {
    value: number;
    tolerancePercent: number;
    unit: string;
  };
  explanation: string;
}

export interface QuestionItem {
  id: string;
  moduleId: ModuleId;
  sectionId: string;
  source:
    | "Textbook Example"
    | "Textbook HW"
    | "Class Handout"
    | "Quiz 8"
    | "Practice Exercise"
    | "Exam Trap";
  kind: QuestionKind;
  difficulty: 1 | 2 | 3;
  title: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  numericTarget?: {
    value: number;
    tolerancePercent: number;
    unit: string;
    acceptSignFlip?: boolean;
  };
  steps?: StepPrompt[];
  hints?: string[];
  fullSolution: string[];
  trapWarning?: string;
}

export interface SpacedCardState {
  questionId: string;
  reps: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: number; // epoch ms
  lapses: number;
  lastCorrect: boolean;
  lastReviewedAt: number;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "mastery" | "cognitive" | "lab";
}

export interface MockResult {
  id: string;
  date: number;
  score: number;
  total: number;
  timeSeconds: number;
  byModule: Record<ModuleId, { correct: number; total: number }>;
}

export interface UserProgress {
  version: number;
  xp: number;
  totalAnswered: number;
  totalCorrect: number;
  currentCombo: number;
  bestCombo: number;
  lastStudyDate: string; // YYYY-MM-DD
  studyDays: number;
  readSections: string[];
  masteredCheckpoints: string[];
  exploredSims: string[];
  cardStates: Record<string, SpacedCardState>;
  mistakeIds: string[];
  unlockedBadges: string[];
  mockResults: MockResult[];
}
