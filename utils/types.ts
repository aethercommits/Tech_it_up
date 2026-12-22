export type TrackKey = 'foundations' | 'data' | 'ml' | 'genai' | 'systems' | 'career';

export interface FlowchartStep {
  label: string;
  detail: string;
  tone?: 'cyan' | 'purple' | 'pink' | 'emerald' | 'amber';
}

export interface PracticeQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface RealWorldExample {
  title: string;
  scenario: string;
  input: string;
  output: string;
}

export interface InterviewQA {
  question: string;
  answer: string;
}

export interface MiniProject {
  title: string;
  goal: string;
  steps: string[];
  bonus: string;
}

export interface OutputSeries {
  label: string;
  values: number[];
  color?: string;
}

export interface Lesson {
  order: number;
  slug: string;
  title: string;
  shortTitle: string;
  track: TrackKey;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMins: number;
  xpReward: number;
  animationType: string;
  summaryTag: string;
  tags: string[];

  // All 17 mandatory sections:
  simpleExplanation: string;
  realWorldAnalogy: string;
  visualDiagram: {
    title: string;
    nodes: { label: string; sub: string }[];
  };
  stepByStep: string[];
  flowchart: FlowchartStep[];
  codeExample: string;
  codeHint: string;
  expectedOutput: string;
  outputChart: {
    title: string;
    labels: string[];
    series: OutputSeries[];
  };
  realWorldUseCases: RealWorldExample[];
  industryApplications: { company: string; application: string }[];
  practiceQuestions: PracticeQuestion[];
  miniProject: MiniProject;
  commonMistakes: { mistake: string; fix: string }[];
  interviewQuestions: InterviewQA[];
  summary: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  track: TrackKey;
  duration: string;
  xpReward: number;
  tagline: string;
  description: string;
  techStack: string[];
  architecture: string[];
  steps: string[];
  starterCode: string;
  expectedOutput: string;
  deliverables: string[];
}

export interface Flashcard {
  id: string;
  topic: string;
  track: TrackKey;
  front: string;
  back: string;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  errorType: string | null;
  explanation: string | null;
  engine: 'fastapi-python' | 'nextjs-api' | 'browser-engine';
  chartData?: number[];
}

export interface ProgressState {
  displayName: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  minutesStudied: number;
  completedLessons: string[];
  completedProjects: string[];
  projectChecklists: Record<string, boolean[]>;
  quizScores: Record<string, number>;
  codeRuns: number;
  bookmarks: string[];
  notes: Record<string, string>;
  flashcardsKnown: string[];
  unlockedAchievements: string[];
}
