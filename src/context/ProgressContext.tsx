import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { LessonPlan, QuizAttempt } from '../types';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'info';
}

interface ProgressState {
  completedMethods: string[];
  completedSkills: string[];
  completedManagement: string[];
  completedPsychology: string[];
  completedSimulations: string[];
  usedTechniques: string[];
  practicedTips: string[];
  bookmarkedTechniques: string[];
  bookmarkedResources: string[];
  quizHistory: QuizAttempt[];
  lessonPlans: LessonPlan[];
  streakDays: number;
}

const STORAGE_KEY = 'momin_school_art_of_teaching_v1';

const SEED_PLANS: LessonPlan[] = [
  {
    id: 'seed-plan-1',
    title: 'Fractions Through Pizza & Real-Life Sharing',
    subject: 'Mathematics',
    gradeLevel: 'Grade 4',
    topic: 'Equivalent Fractions',
    durationMinutes: 45,
    introMinutes: 8,
    activityMinutes: 27,
    assessMinutes: 10,
    objectives:
      '• Identify equivalent fractions using visual models (1/2 = 2/4 = 4/8).\n• Explain why multiplying numerator and denominator by the same number keeps value unchanged.\n• Compare two simple fractions in a real-world sharing scenario.',
    materials:
      'Paper fraction circles (pre-cut), mini whiteboards, dry-erase markers, projector slide showing 3 pizza trays, exit-ticket strips.',
    introduction:
      'Hook (8 min): Display a photo of two pizzas of the same size—one cut into 2 slices, one into 8 slices. Ask: "Would you rather have 1 slice of Pizza A or 4 slices of Pizza B? Why?" Have students Turn & Talk for 60 seconds before gathering hands.',
    activities:
      '1. Guided Discovery (12 min): In pairs, students overlay transparent paper slices onto a whole circle to find every combination matching 1/2 and 1/3.\n2. Pattern Hunt (7 min): Record student pairs on the board and ask what stays the same between numerator and denominator.\n3. Sharing Bakery Challenge (8 min): Small groups solve 3 illustrated customer orders requesting equal portions using different slice counts.',
    assessment:
      'Exit Ticket (10 min): Give 3 quick prompts—draw a model matching 2/3, spot one fake equivalent pair, and write one sentence explaining your reasoning to a younger student.',
    homework:
      'Find one example of fractions at home (recipe cup, clock, folded paper, or chocolate bar) and sketch two equivalent ways to describe it.',
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'seed-plan-2',
    title: 'Why Seasons Change: Earth’s Tilt Inquiry Lab',
    subject: 'Science',
    gradeLevel: 'Grade 7',
    topic: 'Axial Tilt & Seasonal Sunlight',
    durationMinutes: 50,
    introMinutes: 10,
    activityMinutes: 30,
    assessMinutes: 10,
    objectives:
      '• Debunk the common misconception that seasons happen because Earth moves closer to the Sun.\n• Demonstrate how Earth’s 23.5° axial tilt changes light intensity and daylight length.\n• Construct a labeled 3-sentence claim-evidence-reasoning explanation.',
    materials:
      'Flashlights, small foam globes with skewer axis marked, graph paper squares, masking tape, globe diagram handout.',
    introduction:
      'Diagnostic Poll (10 min): Show two statements—(A) Summer is warmer because Earth is closer to the Sun, or (B) Summer is warmer because of Earth’s tilt. Ask students to move to corners (Think-Vote-Defend) without revealing the answer yet.',
    activities:
      '1. Flashlight Grid Test (15 min): Pairs shine a flashlight straight down (90°) vs. at an angle (45°) onto graph paper, trace each beam, and count illuminated squares.\n2. Orbital Walk (15 min): One student holds the tilted globe steady pointing toward a fixed corner "North Star" while walking around the lamp "Sun," noting which hemisphere leans toward the light.',
    assessment:
      'CER Exit Paragraph (10 min): Students answer: "When it is winter in Lahore, what season is it in Sydney, and why?" Peer-check for Claim, Evidence from the grid lab, and Reasoning.',
    homework:
      'Ask a family member or friend why we have seasons. Listen carefully, then politely teach them the tilted flashlight insight in under 2 minutes and note their reaction.',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const DEFAULT_STATE: ProgressState = {
  completedMethods: ['lecture', 'discussion'],
  completedSkills: ['effective-communication'],
  completedManagement: ['discipline'],
  completedPsychology: [],
  completedSimulations: [],
  usedTechniques: ['think-pair-share'],
  practicedTips: [],
  bookmarkedTechniques: ['think-pair-share', 'feynman-explain'],
  bookmarkedResources: ['res-checklist-1'],
  quizHistory: [],
  lessonPlans: SEED_PLANS,
  streakDays: 3,
};

function loadInitialState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      lessonPlans:
        Array.isArray(parsed.lessonPlans) && parsed.lessonPlans.length >= 0
          ? parsed.lessonPlans
          : SEED_PLANS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface ProgressContextValue extends ProgressState {
  toggleMethodComplete: (id: string) => void;
  toggleSkillComplete: (id: string) => void;
  toggleManagementComplete: (id: string) => void;
  togglePsychologyComplete: (id: string) => void;
  markSimulationComplete: (id: string) => void;
  toggleTechniqueUsed: (id: string) => void;
  toggleTechniqueBookmark: (id: string) => void;
  toggleResourceBookmark: (id: string) => void;
  toggleTipPracticed: (id: string) => void;
  saveQuizAttempt: (attempt: QuizAttempt) => void;
  addOrUpdatePlan: (plan: LessonPlan) => void;
  deletePlan: (id: string) => void;
  resetProgress: () => void;
  toasts: ToastMessage[];
  showToast: (text: string, type?: 'success' | 'info') => void;
  overallCompletionPct: number;
  totalCompletedItems: number;
  totalTrackableItems: number;
  bestQuizPct: number | null;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  const showToast = useCallback((text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const toggleInList = useCallback(
    (
      key:
        | 'completedMethods'
        | 'completedSkills'
        | 'completedManagement'
        | 'completedPsychology'
        | 'usedTechniques'
        | 'practicedTips'
        | 'bookmarkedTechniques'
        | 'bookmarkedResources',
      id: string,
      addMsg: string,
      removeMsg: string
    ) => {
      setState((prev) => {
        const exists = prev[key].includes(id);
        const nextList = exists ? prev[key].filter((x) => x !== id) : [...prev[key], id];
        return { ...prev, [key]: nextList };
      });
      setState((latest) => {
        // toast based on whether id is now included
        return latest;
      });
      // Compute accurately from snapshot via functional flag
      let added = false;
      setState((prev) => {
        added = prev[key].includes(id);
        return prev;
      });
      showToast(added ? addMsg : removeMsg, added ? 'success' : 'info');
    },
    [showToast]
  );

  // Clean helper to avoid double setState for toast messaging
  const toggleField = useCallback(
    (
      key:
        | 'completedMethods'
        | 'completedSkills'
        | 'completedManagement'
        | 'completedPsychology'
        | 'usedTechniques'
        | 'practicedTips'
        | 'bookmarkedTechniques'
        | 'bookmarkedResources',
      id: string,
      addMsg: string,
      removeMsg: string
    ) => {
      const existsNow = state[key].includes(id);
      setState((prev) => {
        const exists = prev[key].includes(id);
        return {
          ...prev,
          [key]: exists ? prev[key].filter((x) => x !== id) : [...prev[key], id],
        };
      });
      showToast(existsNow ? removeMsg : addMsg, existsNow ? 'info' : 'success');
    },
    [state, showToast]
  );

  const toggleMethodComplete = useCallback(
    (id: string) =>
      toggleField('completedMethods', id, 'Teaching method marked complete!', 'Removed from completed methods'),
    [toggleField]
  );

  const toggleSkillComplete = useCallback(
    (id: string) =>
      toggleField('completedSkills', id, 'Skill module completed!', 'Removed from completed skills'),
    [toggleField]
  );

  const toggleManagementComplete = useCallback(
    (id: string) =>
      toggleField('completedManagement', id, 'Management topic mastered!', 'Removed from completed topics'),
    [toggleField]
  );

  const togglePsychologyComplete = useCallback(
    (id: string) =>
      toggleField('completedPsychology', id, 'Psychology pillar completed!', 'Removed from completed pillars'),
    [toggleField]
  );

  const markSimulationComplete = useCallback(
    (id: string) => {
      setState((prev) =>
        prev.completedSimulations.includes(id)
          ? prev
          : { ...prev, completedSimulations: [...prev.completedSimulations, id] }
      );
    },
    []
  );

  const toggleTechniqueUsed = useCallback(
    (id: string) =>
      toggleField('usedTechniques', id, 'Marked as used in your class!', 'Removed from tried techniques'),
    [toggleField]
  );

  const toggleTechniqueBookmark = useCallback(
    (id: string) =>
      toggleField('bookmarkedTechniques', id, 'Saved to your favorites', 'Removed from favorites'),
    [toggleField]
  );

  const toggleResourceBookmark = useCallback(
    (id: string) =>
      toggleField('bookmarkedResources', id, 'Resource bookmarked', 'Bookmark removed'),
    [toggleField]
  );

  const toggleTipPracticed = useCallback(
    (id: string) =>
      toggleField('practicedTips', id, 'Daily tip logged as practiced!', 'Tip unmarked'),
    [toggleField]
  );

  const saveQuizAttempt = useCallback(
    (attempt: QuizAttempt) => {
      setState((prev) => ({
        ...prev,
        quizHistory: [attempt, ...prev.quizHistory].slice(0, 15),
      }));
      showToast(`Assessment saved! You scored ${attempt.percentage}%.`, 'success');
    },
    [showToast]
  );

  const addOrUpdatePlan = useCallback(
    (plan: LessonPlan) => {
      const exists = state.lessonPlans.some((p) => p.id === plan.id);
      setState((prev) => {
        const idx = prev.lessonPlans.findIndex((p) => p.id === plan.id);
        const updated =
          idx >= 0
            ? prev.lessonPlans.map((p) => (p.id === plan.id ? plan : p))
            : [plan, ...prev.lessonPlans];
        return { ...prev, lessonPlans: updated };
      });
      showToast(exists ? 'Lesson plan updated locally' : 'New lesson plan saved locally', 'success');
    },
    [state.lessonPlans, showToast]
  );

  const deletePlan = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        lessonPlans: prev.lessonPlans.filter((p) => p.id !== id),
      }));
      showToast('Lesson plan deleted', 'info');
    },
    [showToast]
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      completedMethods: [],
      completedSkills: [],
      completedManagement: [],
      completedPsychology: [],
      completedSimulations: [],
      usedTechniques: [],
      practicedTips: [],
      quizHistory: [],
      streakDays: 1,
      lessonPlans: prev.lessonPlans,
    }));
    showToast('Learning progress reset (saved lesson plans kept)', 'info');
  }, [showToast]);

  // 12 methods + 12 skills + 8 management + 7 psychology + 6 simulations = 45 core mastery items
  const totalTrackableItems = 45;
  const totalCompletedItems =
    state.completedMethods.length +
    state.completedSkills.length +
    state.completedManagement.length +
    state.completedPsychology.length +
    state.completedSimulations.length;
  const overallCompletionPct = Math.min(100, Math.round((totalCompletedItems / totalTrackableItems) * 100));
  const bestQuizPct =
    state.quizHistory.length > 0 ? Math.max(...state.quizHistory.map((q) => q.percentage)) : null;

  // suppress unused warning
  void toggleInList;

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        toggleMethodComplete,
        toggleSkillComplete,
        toggleManagementComplete,
        togglePsychologyComplete,
        markSimulationComplete,
        toggleTechniqueUsed,
        toggleTechniqueBookmark,
        toggleResourceBookmark,
        toggleTipPracticed,
        saveQuizAttempt,
        addOrUpdatePlan,
        deletePlan,
        resetProgress,
        toasts,
        showToast,
        overallCompletionPct,
        totalCompletedItems,
        totalTrackableItems,
        bestQuizPct,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
