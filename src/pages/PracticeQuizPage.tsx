import React, { useState, useMemo, useEffect } from 'react';
import {
  PlayCircle,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
  Sparkles,
  Target,
  ChevronRight,
  Clock,
  BarChart3,
} from 'lucide-react';
import { SIMULATION_EXERCISES, QUIZ_QUESTIONS } from '../data/practiceAndQuiz';
import { QuizCategory, QuizAttempt } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';
import { URDU_SIMULATIONS, URDU_QUIZ, URDU_QUIZ_CATEGORIES } from '../data/urduContent';

const QUIZ_FILTERS: ('All Tracks' | QuizCategory)[] = [
  'All Tracks',
  'Teaching Methods',
  'Classroom Management',
  'Communication Skills',
  'Teaching Scenarios',
];

export function PracticeQuizPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const {
    completedSimulations,
    markSimulationComplete,
    quizHistory,
    saveQuizAttempt,
    bestQuizPct,
  } = useProgress();
  const { isUrdu, t } = useLanguage();

  const [tab, setTab] = useState<'simulations' | 'quiz'>('simulations');

  // Simulations State
  const [simId, setSimId] = useState(SIMULATION_EXERCISES[0].id);
  const [simPicked, setSimPicked] = useState<Record<string, string>>({});

  // Quiz State
  const [quizTrack, setQuizTrack] = useState<'All Tracks' | QuizCategory>('All Tracks');
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (initialSelectedId && SIMULATION_EXERCISES.some((s) => s.id === initialSelectedId)) {
      setTab('simulations');
      setSimId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const activeSim = SIMULATION_EXERCISES.find((s) => s.id === simId) || SIMULATION_EXERCISES[0];
  const simChoiceId = simPicked[activeSim.id];
  const simChoice = activeSim.choices.find((c) => c.id === simChoiceId);

  const handlePickSimChoice = (choiceId: string) => {
    setSimPicked((prev) => ({ ...prev, [activeSim.id]: choiceId }));
    markSimulationComplete(activeSim.id);
  };

  // Filtered Quiz Deck
  const quizDeck = useMemo(() => {
    if (quizTrack === 'All Tracks') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === quizTrack);
  }, [quizTrack]);

  const currentQ = quizDeck[qIdx] || quizDeck[0];
  const currentAnswer = currentQ ? answers[currentQ.id] : undefined;

  const startFreshQuiz = (track: 'All Tracks' | QuizCategory) => {
    setQuizTrack(track);
    setQIdx(0);
    setAnswers({});
    setQuizFinished(false);
  };

  const finishQuiz = () => {
    const byCat: Record<string, { correct: number; total: number }> = {};
    let correct = 0;
    quizDeck.forEach((q) => {
      if (!byCat[q.category]) byCat[q.category] = { correct: 0, total: 0 };
      byCat[q.category].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        byCat[q.category].correct += 1;
      }
    });
    const pct = Math.round((correct / quizDeck.length) * 100);
    const attempt: QuizAttempt = {
      id: `quiz-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      category: quizTrack,
      score: correct,
      total: quizDeck.length,
      percentage: pct,
      byCategory: byCat,
    };
    saveQuizAttempt(attempt);
    setQuizFinished(true);
  };

  const reportStats = useMemo(() => {
    const byCat: Record<string, { correct: number; total: number }> = {};
    let correct = 0;
    quizDeck.forEach((q) => {
      if (!byCat[q.category]) byCat[q.category] = { correct: 0, total: 0 };
      byCat[q.category].total += 1;
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
        byCat[q.category].correct += 1;
      }
    });
    return { correct, total: quizDeck.length, pct: Math.round((correct / Math.max(1, quizDeck.length)) * 100), byCat };
  }, [quizDeck, answers]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-indigo-50/70 border border-sky-200/70 rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
            <Target className="w-3.5 h-3.5" /> Interactive Training Lab
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('practiceTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {t('practiceDesc')}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="bg-white border border-sky-200 rounded-2xl p-1.5 flex gap-1.5 shadow-sm shrink-0">
          <button
            onClick={() => setTab('simulations')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              tab === 'simulations' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:bg-sky-50'
            }`}
          >
            <PlayCircle className="w-4 h-4" /> {t('simulationsTab')} ({completedSimulations.length}/6)
          </button>
          <button
            onClick={() => setTab('quiz')}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              tab === 'quiz' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:bg-sky-50'
            }`}
          >
            <Award className="w-4 h-4" /> {t('quizTab')} {bestQuizPct !== null ? `(${bestQuizPct}%)` : '(20 Qs)'}
          </button>
        </div>
      </div>

      {/* TAB 1: PRACTICAL CLASSROOM SIMULATIONS */}
      {tab === 'simulations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {SIMULATION_EXERCISES.map((sim, idx) => {
              const isSelected = sim.id === activeSim.id;
              const isDone = completedSimulations.includes(sim.id);
              return (
                <button
                  key={sim.id}
                  onClick={() => setSimId(sim.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-500 shadow-glow'
                      : 'bg-white text-ink border-sky-100 hover:border-sky-300 shadow-soft'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-sky-100 text-sky-700'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-sm leading-snug">
                      {isUrdu && URDU_SIMULATIONS[sim.id] ? URDU_SIMULATIONS[sim.id].title : sim.title}
                    </div>
                    <div className={`text-[11px] mt-0.5 ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                      {isUrdu && URDU_SIMULATIONS[sim.id] ? URDU_SIMULATIONS[sim.id].category : sim.category}
                    </div>
                  </div>
                  {isDone && (
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${isSelected ? 'text-emerald-200' : 'text-emerald-500'}`} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-soft space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700">
                {activeSim.gradeSubject}
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                Mood: {activeSim.mood}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 px-2 py-1">
                <Clock className="w-3 h-3" /> {activeSim.timeContext}
              </span>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-2xl text-ink mb-2">{activeSim.title}</h2>
              <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-4 text-[15px] text-slate-700 leading-relaxed">
                {activeSim.situation}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600">
                What do you do next? Choose a teacher response:
              </div>
              {activeSim.choices.map((ch) => {
                const isPicked = simChoiceId === ch.id;
                const revealed = !!simChoiceId;
                const best = ch.rating === 'Best Approach';
                return (
                  <button
                    key={ch.id}
                    onClick={() => handlePickSimChoice(ch.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all text-sm ${
                      revealed && best
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : isPicked && !best
                        ? ch.rating === 'Acceptable'
                          ? 'bg-amber-50 border-amber-300 text-amber-950'
                          : 'bg-orange-50 border-orange-300 text-orange-950'
                        : 'bg-white border-sky-200 hover:border-sky-400 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 uppercase ${
                          revealed && best
                            ? 'bg-emerald-500 text-white'
                            : isPicked && !best
                            ? 'bg-orange-500 text-white'
                            : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        {ch.id}
                      </span>
                      <div className="space-y-1.5">
                        <div className="font-medium leading-relaxed">{ch.text}</div>
                        {(revealed && (isPicked || best)) && (
                          <div className="pt-1.5 border-t border-slate-200/70">
                            <span
                              className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mr-2 ${
                                best
                                  ? 'bg-emerald-200/70 text-emerald-800'
                                  : ch.rating === 'Acceptable'
                                  ? 'bg-amber-200/70 text-amber-800'
                                  : 'bg-orange-200/70 text-orange-800'
                              }`}
                            >
                              {ch.rating}
                            </span>
                            <span className="text-xs text-slate-700 leading-relaxed">{ch.feedback}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {simChoice && (
              <div className="rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-500 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm leading-relaxed">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-100 flex items-center gap-1 mb-0.5">
                    <Sparkles className="w-3.5 h-3.5" /> Expert Principle
                  </div>
                  {activeSim.expertPrinciple}
                </div>
                <button
                  onClick={() => {
                    const nextIdx = (SIMULATION_EXERCISES.findIndex((s) => s.id === activeSim.id) + 1) % SIMULATION_EXERCISES.length;
                    setSimId(SIMULATION_EXERCISES[nextIdx].id);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-sky-700 text-xs font-bold shrink-0 hover:bg-sky-50"
                >
                  Next Scenario <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TEACHER QUIZ & ASSESSMENT */}
      {tab === 'quiz' && (
        <div className="space-y-6">
          {/* Track Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {QUIZ_FILTERS.map((tr) => (
              <button
                key={tr}
                onClick={() => startFreshQuiz(tr)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                  quizTrack === tr
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300'
                }`}
              >
                {isUrdu ? URDU_QUIZ_CATEGORIES[tr] || tr : tr}
              </button>
            ))}
          </div>

          {!quizFinished && currentQ ? (() => {
            const urQ = isUrdu ? URDU_QUIZ[currentQ.id] : null;
            return (
              <div className="bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-soft max-w-3xl mx-auto space-y-6">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">
                      {isUrdu ? URDU_QUIZ_CATEGORIES[currentQ.category] || currentQ.category : currentQ.category}
                    </span>
                    <span className="text-slate-500 tabular-nums">
                      {isUrdu ? `سوال ${qIdx + 1} از ${quizDeck.length}` : `Question ${qIdx + 1} of ${quizDeck.length}`}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-sky-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full transition-all duration-300"
                      style={{ width: `${((qIdx + 1) / quizDeck.length) * 100}%` }}
                    />
                  </div>
                </div>

                {(urQ?.context || currentQ.context) && (
                  <div className="rounded-2xl bg-amber-50/80 border border-amber-200 px-4 py-3 text-xs text-amber-900">
                    <strong>{isUrdu ? 'کلاس روم صورتحال:' : 'Classroom Context:'}</strong> {urQ?.context || currentQ.context}
                  </div>
                )}

                <h2 className="font-display font-bold text-xl sm:text-2xl text-ink leading-snug">
                  {urQ ? urQ.question : currentQ.question}
                </h2>

                <div className="space-y-2.5">
                  {(urQ ? urQ.options : currentQ.options).map((opt, idx) => {
                    const answered = currentAnswer !== undefined;
                    const isCorrect = idx === currentQ.correctIndex;
                    const isPicked = idx === currentAnswer;
                    return (
                      <button
                        key={idx}
                        disabled={answered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                        className={`w-full p-4 rounded-2xl border text-sm font-medium transition-all flex items-start gap-3 ${
                          isUrdu ? 'text-right' : 'text-left'
                        } ${
                          answered
                            ? isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                              : isPicked
                              ? 'bg-orange-50 border-orange-400 text-orange-950'
                              : 'bg-slate-50 border-slate-100 text-slate-400'
                            : 'bg-white border-sky-200 hover:border-sky-400 hover:bg-sky-50/40 text-ink'
                        }`}
                      >
                        {answered ? (
                          isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : isPicked ? (
                            <XCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                          ) : (
                            <span className="w-5 h-5 rounded-full border border-slate-300 shrink-0 mt-0.5" />
                          )
                        ) : (
                          <span className="w-5 h-5 rounded-full border-2 border-sky-300 text-sky-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {String.fromCharCode(65 + idx)}
                          </span>
                        )}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {currentAnswer !== undefined && (
                  <div className="space-y-4">
                    <div
                      className={`rounded-2xl p-4 text-sm leading-relaxed border ${
                        currentAnswer === currentQ.correctIndex
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-sky-50 border-sky-200 text-ink'
                      }`}
                    >
                      <strong className="block mb-0.5">
                        {currentAnswer === currentQ.correctIndex
                          ? isUrdu
                            ? 'بالکل درست!'
                            : 'Spot on!'
                          : isUrdu
                          ? 'بہترین جواب مختلف کیوں ہے:'
                          : 'Why the best answer differs:'}
                      </strong>
                      {urQ ? urQ.explanation : currentQ.explanation}
                    </div>
                    <div className="flex justify-end">
                      {qIdx < quizDeck.length - 1 ? (
                        <button
                          onClick={() => setQIdx((i) => i + 1)}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold shadow-sm"
                        >
                          {isUrdu ? 'اگلا سوال' : 'Next Question'} <ChevronRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                        </button>
                      ) : (
                        <button
                          onClick={finishQuiz}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm"
                        >
                          <Award className="w-4 h-4" /> {isUrdu ? 'نتائج اور رپورٹ دیکھیں' : 'View Performance Report'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })() : (
            /* SCORE & PERFORMANCE REPORT */
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-white border border-sky-200 rounded-3xl p-8 shadow-card text-center space-y-5">
                <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
                    {quizTrack} · Performance Report
                  </div>
                  <h2 className="font-display font-extrabold text-4xl text-ink tabular-nums">
                    {reportStats.pct}% Mastery
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 tabular-nums">
                    You answered {reportStats.correct} out of {reportStats.total} correctly!{' '}
                    {reportStats.pct >= 85
                      ? 'Master Educator tier—brilliant pedagogical instincts!'
                      : reportStats.pct >= 65
                      ? 'Strong foundation! Review the highlighted categories below.'
                      : 'Great practice run—revisit those quick modules and retry!'}
                  </p>
                </div>

                {/* Category Breakdown */}
                <div className="text-left bg-sky-50/70 border border-sky-100 rounded-2xl p-5 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4" /> Breakdown by Track
                  </div>
                  {Object.entries(reportStats.byCat).map(([cat, vals]) => {
                    const cp = Math.round((vals.correct / vals.total) * 100);
                    return (
                      <div key={cat}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-ink">{cat}</span>
                          <span className="text-slate-600 tabular-nums">
                            {vals.correct}/{vals.total} ({cp}%)
                          </span>
                        </div>
                        <div className="h-2.5 bg-white rounded-full overflow-hidden border border-sky-100">
                          <div
                            className={`h-full rounded-full ${cp >= 80 ? 'bg-emerald-500' : cp >= 50 ? 'bg-sky-500' : 'bg-orange-400'}`}
                            style={{ width: `${cp}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => startFreshQuiz(quizTrack)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold shadow-sm"
                >
                  <RotateCcw className="w-4 h-4" /> Retake Assessment
                </button>
              </div>

              {quizHistory.length > 0 && (
                <div className="bg-white border border-sky-100 rounded-3xl p-6 shadow-soft">
                  <h3 className="font-display font-bold text-sm text-ink mb-3">Recent Saved Attempts</h3>
                  <div className="divide-y divide-sky-50">
                    {quizHistory.slice(0, 5).map((att) => (
                      <div key={att.id} className="py-2.5 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-ink">{att.category}</span>
                          <span className="text-slate-400 ml-2">{att.date}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-bold tabular-nums">
                          {att.score}/{att.total} ({att.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
