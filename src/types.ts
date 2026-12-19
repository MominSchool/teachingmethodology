export type NavSection =
  | 'home'
  | 'methods'
  | 'skills'
  | 'management'
  | 'planner'
  | 'techniques'
  | 'psychology'
  | 'practice'
  | 'resources';

export interface TeachingMethod {
  id: string;
  title: string;
  category: 'Teacher-Centered' | 'Student-Centered' | 'Collaborative' | 'Experiential' | 'Creative';
  iconName: string;
  shortTagline: string;
  accentColor: 'sky' | 'mint' | 'amber' | 'indigo' | 'coral';
  durationHint: string;
  bestGrades: string;
  definition: string;
  objectives: string[];
  howToApply: { step: string; detail: string }[];
  classroomExamples: { grade: string; subject: string; scenario: string }[];
  advantages: string[];
  limitations: string[];
  practicalDemo: {
    title: string;
    context: string;
    steps: { phase: string; teacherAction: string; studentResponse: string; tip: string }[];
  };
  whenToUse: {
    idealFor: string[];
    avoidWhen: string[];
    classSize: string;
    prepTime: string;
  };
}

export interface TeachingSkill {
  id: string;
  title: string;
  category: 'Communication' | 'Delivery' | 'Classroom Presence' | 'Higher-Order Thinking' | 'Feedback & Growth';
  iconName: string;
  summary: string;
  accentColor: 'sky' | 'mint' | 'amber' | 'indigo' | 'coral';
  estimatedMinutes: number;
  coreFramework: { label: string; description: string }[];
  comparison: {
    weakLabel: string;
    weakExample: string;
    strongLabel: string;
    strongExample: string;
    whyBetter: string;
  };
  practiceDrills: string[];
  sampleScript: string;
  interactiveType: 'questions' | 'feedback' | 'timer' | 'board' | 'voice' | 'checklist';
}

export interface ManagementScenario {
  situation: string;
  context: string;
  options: {
    label: string;
    isRecommended: boolean;
    outcome: string;
  }[];
  takeaway: string;
}

export interface ClassroomManagementTopic {
  id: string;
  title: string;
  category: 'Discipline & Order' | 'Positive Culture' | 'Inclusion & Equity' | 'Activity Flow';
  iconName: string;
  summary: string;
  principles: string[];
  preventiveStrategies: string[];
  quickFixes: string[];
  doList: string[];
  dontList: string[];
  scenario: ManagementScenario;
}

export interface LessonPlan {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  topic: string;
  durationMinutes: number;
  objectives: string;
  materials: string;
  introduction: string;
  activities: string;
  assessment: string;
  homework: string;
  updatedAt: string;
  introMinutes?: number;
  activityMinutes?: number;
  assessMinutes?: number;
}

export type TechniqueCategory =
  | '5-Minute Techniques'
  | 'Lesson Starters'
  | 'Learning Through Games'
  | 'Q&A Strategies'
  | 'Memory Techniques'
  | 'Difficult Topics'
  | 'Visual Learning'
  | 'Real-Life Examples'
  | 'Group Activities'
  | 'Creative Challenges';

export interface SmartTechnique {
  id: string;
  title: string;
  category: TechniqueCategory;
  duration: string;
  gradeRange: string;
  energy: 'Low' | 'Medium' | 'High';
  summary: string;
  steps: string[];
  classroomExample: string;
  whyItWorks: string;
}

export interface PsychologyTopic {
  id: string;
  title: string;
  iconName: string;
  accentColor: 'sky' | 'mint' | 'amber' | 'indigo' | 'coral';
  summary: string;
  coreInsight: string;
  signsToNotice: string[];
  practicalStrategies: { title: string; action: string }[];
  helpfulPhrase: string;
  avoidPhrase: string;
  reflectionPrompt: string;
}

export interface SimulationExercise {
  id: string;
  title: string;
  category: string;
  gradeSubject: string;
  mood: string;
  timeContext: string;
  situation: string;
  choices: {
    id: string;
    text: string;
    rating: 'Best Approach' | 'Acceptable' | 'Needs Improvement';
    feedback: string;
  }[];
  expertPrinciple: string;
}

export type QuizCategory =
  | 'Teaching Methods'
  | 'Classroom Management'
  | 'Communication Skills'
  | 'Teaching Scenarios';

export interface QuizQuestion {
  id: string;
  category: QuizCategory;
  question: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  category: QuizCategory | 'All Tracks';
  score: number;
  total: number;
  percentage: number;
  byCategory: Record<string, { correct: number; total: number }>;
}

export interface DailyTip {
  id: string;
  dayLabel: string;
  technique: string;
  category: string;
  explanation: string;
  classroomExample: string;
  whyItWorks: string;
  timeNeeded: string;
}

export type ResourceCategory =
  | 'Sample Lesson Plans'
  | 'Classroom Activities'
  | 'Teaching Checklists'
  | 'Worksheets'
  | 'Observation Forms'
  | 'Teaching Tips'
  | 'PD Guides';

export interface TeacherResource {
  id: string;
  title: string;
  category: ResourceCategory;
  format: string;
  readTime: string;
  gradeBand: string;
  summary: string;
  highlights: string[];
  contentSections: { heading: string; body: string[]; checklist?: boolean }[];
  linkedTemplate?: Omit<LessonPlan, 'id' | 'updatedAt'>;
}
