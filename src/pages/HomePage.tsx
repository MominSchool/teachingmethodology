import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  RotateCw,
  Award,
  FileEdit,
  Flame,
  Clock,
  Quote,
  RefreshCcw,
  ChevronRight,
  Shield,
  Brain,
  Target,
} from 'lucide-react';
import { NavSection } from '../types';
import { useProgress } from '../context/ProgressContext';
import { DAILY_TIPS, TESTIMONIALS } from '../data/dailyTips';
import { TEACHING_METHODS } from '../data/teachingMethods';
import { TEACHING_SKILLS } from '../data/teachingSkills';
import { SMART_TECHNIQUES } from '../data/smartTechniques';
import { ProgressRing } from '../components/ProgressRing';
import { DynamicIcon, ACCENT_STYLES } from '../components/DynamicIcon';

interface HomePageProps {
  onNavigate: (section: NavSection, itemId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const {
    completedMethods,
    completedSkills,
    completedManagement,
    completedPsychology,
    completedSimulations,
    practicedTips,
    toggleTipPracticed,
    lessonPlans,
    overallCompletionPct,
    totalCompletedItems,
    totalTrackableItems,
    bestQuizPct,
    streakDays,
    resetProgress,
  } = useProgress();

  const [tipIndex, setTipIndex] = useState(0);
  const [expandedTech, setExpandedTech] = useState<string | null>('think-pair-share');
  const activeTip = DAILY_TIPS[tipIndex];
  const tipPracticed = practicedTips.includes(activeTip.id);

  const featuredTechs = SMART_TECHNIQUES.filter((t) =>
    ['think-pair-share', 'feynman-explain', 'mini-whiteboards', 'mystery-box'].includes(t.id)
  );

  const popularLessons: {
    id: string;
    section: NavSection;
    type: string;
    title: string;
    meta: string;
    icon: string;
    accent: 'sky' | 'mint' | 'amber' | 'indigo' | 'coral';
  }[] = [
    { id: 'inquiry-based', section: 'methods', type: 'Method', title: 'Inquiry-Based Learning', meta: '25–50 min · Grades 1–12', icon: 'Search', accent: 'indigo' },
    { id: 'questioning-techniques', section: 'skills', type: 'Skill', title: 'Questioning Techniques', meta: '15 min · Interactive Lab', icon: 'HelpCircle', accent: 'sky' },
    { id: 'flipped-classroom', section: 'methods', type: 'Method', title: 'Flipped Classroom', meta: 'Equity-friendly blueprint', icon: 'RotateCcw', accent: 'mint' },
    { id: 'constructive-feedback', section: 'skills', type: 'Skill', title: 'Giving Constructive Feedback', meta: 'Glow + Grow Rewriter', icon: 'CheckCircle2', accent: 'coral' },
    { id: 'storytelling', section: 'methods', type: 'Method', title: 'Storytelling Method', meta: '8–25 min · All Grades', icon: 'BookOpen', accent: 'amber' },
    { id: 'noisy-classrooms', section: 'management', type: 'Management', title: 'Managing Noisy Classrooms', meta: 'Quiet reset signals', icon: 'VolumeX', accent: 'sky' },
  ];

  const trackBars = [
    { label: 'Teaching Methods', done: completedMethods.length, total: 12, color: 'bg-sky-500', section: 'methods' as NavSection },
    { label: 'Teaching Skills', done: completedSkills.length, total: 12, color: 'bg-indigo-500', section: 'skills' as NavSection },
    { label: 'Classroom Mgmt', done: completedManagement.length, total: 8, color: 'bg-emerald-500', section: 'management' as NavSection },
    { label: 'Student Psychology', done: completedPsychology.length, total: 7, color: 'bg-orange-400', section: 'psychology' as NavSection },
    { label: 'Simulations', done: completedSimulations.length, total: 6, color: 'bg-amber-500', section: 'practice' as NavSection },
  ];

  return (
    <div className="space-y-20 pb-8">
      {/* HERO SECTION */}
      <section className="sky-grid-bg border-b border-sky-100/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-sky-200 shadow-sm text-xs font-bold text-sky-700">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Momin School System · Art of Teaching
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-ink">
                Become the Teacher{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-500">
                  Students Never Forget.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Great teaching is a learnable craft—not guesswork. Master 12 modern teaching methods,
                sharpen real classroom presence, plan lessons in minutes, and practice calm responses
                inside one interactive sky-bright educator studio.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('methods')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  Explore Teaching Methods
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('skills')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-sky-700 border border-sky-200 font-semibold text-sm shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  Explore Teaching Skills
                </button>
              </div>

              {/* Clean Metric Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-sky-200/60">
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">12</div>
                  <div className="text-xs font-medium text-slate-500">Modern Methods</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">20+</div>
                  <div className="text-xs font-medium text-slate-500">Smart Techniques</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">26</div>
                  <div className="text-xs font-medium text-slate-500">Scenarios & Quizzes</div>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="lg:col-span-6 relative">
              <div className="relative bg-white/95 rounded-[2rem] p-3 border border-sky-100 shadow-card">
                <div className="overflow-hidden rounded-[1.5rem] bg-sky-50">
                  <img
                    src="./images/hero-teaching.jpg"
                    alt="Warm educator engaging diverse students in a sunlit modern sky-blue classroom"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Floating Subtle Micro-Badge Top Right */}
                <button
                  onClick={() => onNavigate('planner')}
                  className="hidden sm:flex absolute -top-4 -right-3 items-center gap-2.5 bg-white border border-sky-100 rounded-2xl px-4 py-2.5 shadow-card hover:-translate-y-1 transition-transform animate-float-slow"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <FileEdit className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-ink">Lesson Studio</div>
                    <div className="text-[11px] text-slate-500 tabular-nums">{lessonPlans.length} saved plans</div>
                  </div>
                </button>

                {/* Floating Micro-Badge Bottom Left */}
                <button
                  onClick={() => onNavigate('practice')}
                  className="hidden sm:flex absolute -bottom-4 -left-3 items-center gap-2.5 bg-white border border-sky-100 rounded-2xl px-4 py-2.5 shadow-card hover:-translate-y-1 transition-transform"
                >
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-ink">Interactive Lab</div>
                    <div className="text-[11px] text-slate-500">Practice real classrooms</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAILY TEACHING TIP + PROGRESS DASHBOARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Daily Teaching Tip Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-amber-50/90 via-white to-sky-50/80 border border-amber-200/70 rounded-3xl p-6 sm:p-7 shadow-soft flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Daily Teaching Tip · {activeTip.dayLabel}
                </div>
                <button
                  onClick={() => setTipIndex((i) => (i + 1) % DAILY_TIPS.length)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 px-2.5 py-1 rounded-full bg-white border border-sky-200 hover:bg-sky-50 transition-colors"
                  title="Show another daily tip"
                >
                  <RotateCw className="w-3 h-3" />
                  Next Tip
                </button>
              </div>

              <div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink leading-snug">
                  {activeTip.technique}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">
                    {activeTip.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="w-3 h-3" /> {activeTip.timeNeeded}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{activeTip.explanation}</p>

              <div className="bg-white/90 border border-sky-100 rounded-2xl p-4 space-y-2.5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-0.5">
                    Classroom Example
                  </div>
                  <p className="text-[13px] text-slate-700 leading-relaxed">{activeTip.classroomExample}</p>
                </div>
                <div className="pt-2 border-t border-sky-50">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 mb-0.5">
                    Why It Works
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{activeTip.whyItWorks}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => toggleTipPracticed(activeTip.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  tipPracticed
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-sky-500 hover:bg-sky-600 text-white shadow-sm'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {tipPracticed ? 'Practiced Today!' : 'Mark Tip Practiced'}
              </button>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                {practicedTips.length}/{DAILY_TIPS.length} tips tried
              </span>
            </div>
          </div>

          {/* Teacher Development Progress Dashboard */}
          <div className="lg:col-span-7 bg-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
                    Teacher Development Dashboard
                  </div>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink">
                    Your Mastery Progress
                  </h2>
                </div>
                <button
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-sky-700 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-sky-50 border border-slate-200 transition-colors"
                >
                  <RefreshCcw className="w-3 h-3" />
                  Reset Demo
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Ring */}
                <div className="sm:col-span-4 flex flex-col items-center justify-center bg-sky-50/70 rounded-2xl p-5 border border-sky-100">
                  <ProgressRing value={overallCompletionPct} size={126} strokeWidth={11} label="Overall" />
                  <p className="mt-3 text-xs font-semibold text-slate-600 text-center tabular-nums">
                    {totalCompletedItems} of {totalTrackableItems} core modules mastered
                  </p>
                </div>

                {/* Track Bars */}
                <div className="sm:col-span-8 space-y-3.5">
                  {trackBars.map((t) => {
                    const pct = Math.round((t.done / t.total) * 100);
                    return (
                      <button
                        key={t.label}
                        onClick={() => onNavigate(t.section)}
                        className="w-full text-left group"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                          <span className="text-ink group-hover:text-sky-600 transition-colors flex items-center gap-1">
                            {t.label}
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-sky-500" />
                          </span>
                          <span className="text-slate-500 tabular-nums">
                            {t.done}/{t.total} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full bg-sky-50 rounded-full overflow-hidden border border-sky-100/80">
                          <div
                            className={`h-full ${t.color} rounded-full transition-all duration-700`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Stat Chips */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-sky-100">
              <div className="rounded-2xl bg-sky-50/70 p-3 text-center">
                <div className="inline-flex items-center justify-center gap-1 text-sky-600 font-display font-extrabold text-lg tabular-nums">
                  <Flame className="w-4 h-4 text-orange-500" /> {streakDays}d
                </div>
                <div className="text-[11px] font-medium text-slate-600">Growth Streak</div>
              </div>
              <div className="rounded-2xl bg-emerald-50/70 p-3 text-center">
                <div className="inline-flex items-center justify-center gap-1 text-emerald-700 font-display font-extrabold text-lg tabular-nums">
                  <Award className="w-4 h-4 text-emerald-500" /> {bestQuizPct !== null ? `${bestQuizPct}%` : '—'}
                </div>
                <div className="text-[11px] font-medium text-slate-600">Best Quiz Score</div>
              </div>
              <button
                onClick={() => onNavigate('planner')}
                className="rounded-2xl bg-indigo-50/70 hover:bg-indigo-100/70 p-3 text-center transition-colors"
              >
                <div className="inline-flex items-center justify-center gap-1 text-indigo-700 font-display font-extrabold text-lg tabular-nums">
                  <FileEdit className="w-4 h-4 text-indigo-500" /> {lessonPlans.length}
                </div>
                <div className="text-[11px] font-medium text-slate-600">Saved Plans</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TEACHING TECHNIQUES (Interactive Expand Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
              Ready in Under 5 Minutes
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              Featured Teaching Techniques
            </h2>
          </div>
          <button
            onClick={() => onNavigate('techniques')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700"
          >
            Browse full library ({SMART_TECHNIQUES.length}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTechs.map((tech) => {
            const isOpen = expandedTech === tech.id;
            return (
              <div
                key={tech.id}
                onClick={() => setExpandedTech(isOpen ? null : tech.id)}
                className={`cursor-pointer rounded-3xl border p-5 transition-all duration-200 flex flex-col justify-between ${
                  isOpen
                    ? 'bg-sky-500 text-white border-sky-500 shadow-glow -translate-y-1'
                    : 'bg-white text-ink border-sky-100 hover:border-sky-300 shadow-soft hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        isOpen ? 'bg-white/20 text-white' : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {tech.duration}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isOpen ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {isOpen ? 'Tap to fold' : 'Preview'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base leading-snug mb-2">
                    {tech.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isOpen ? 'text-sky-50' : 'text-slate-600'}`}>
                    {isOpen ? tech.classroomExample : tech.summary}
                  </p>
                </div>
                <div className={`mt-4 pt-3 border-t text-[11px] font-semibold flex items-center justify-between ${
                  isOpen ? 'border-white/20 text-white' : 'border-sky-50 text-sky-600'
                }`}>
                  <span>{tech.category}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* POPULAR TRAINING LESSONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
              Most Loved by Educators
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              Popular Teacher Training Lessons
            </h2>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span className="text-slate-500 font-medium hidden sm:inline">
              {TEACHING_METHODS.length} methods · {TEACHING_SKILLS.length} skills
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularLessons.map((lesson) => {
            const st = ACCENT_STYLES[lesson.accent];
            return (
              <button
                key={lesson.id}
                onClick={() => onNavigate(lesson.section, lesson.id)}
                className="text-left bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-11 h-11 rounded-2xl ${st.softBg} ${st.text} flex items-center justify-center`}>
                    <DynamicIcon name={lesson.icon} className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${st.badge}`}>
                    {lesson.type}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[17px] text-ink group-hover:text-sky-600 transition-colors mb-1">
                  {lesson.title}
                </h3>
                <p className="text-xs text-slate-500 mb-4">{lesson.meta}</p>
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-600">
                  Start Lesson <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* INSTITUTE STUDIO SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-sky-50 via-white to-cyan-50/70 border border-sky-200/70 rounded-[2rem] p-6 sm:p-10 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
              <img
                src="./images/methods-workshop.jpg"
                alt="Teachers collaborating around bright lesson blueprints"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                Practical First, Theory Second
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink leading-tight">
                Everything you need to plan, deliver, manage, and reflect—without tab chaos.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <button
                  onClick={() => onNavigate('planner')}
                  className="text-left p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors"
                >
                  <FileEdit className="w-5 h-5 text-sky-500 mb-2" />
                  <div className="font-bold text-sm text-ink">Lesson Studio</div>
                  <p className="text-xs text-slate-500 mt-0.5">Save, preview & print lesson sheets locally.</p>
                </button>
                <button
                  onClick={() => onNavigate('management')}
                  className="text-left p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors"
                >
                  <Shield className="w-5 h-5 text-emerald-500 mb-2" />
                  <div className="font-bold text-sm text-ink">Calm Scenarios</div>
                  <p className="text-xs text-slate-500 mt-0.5">Scripts for noisy classes & tough moments.</p>
                </button>
                <button
                  onClick={() => onNavigate('psychology')}
                  className="text-left p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors"
                >
                  <Brain className="w-5 h-5 text-indigo-500 mb-2" />
                  <div className="font-bold text-sm text-ink">Student Minds</div>
                  <p className="text-xs text-slate-500 mt-0.5">Behavior Iceberg & growth mindset tools.</p>
                </button>
              </div>
              <button
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink hover:bg-sky-900 text-white text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-sky-300" />
                Try a Classroom Simulation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
            Educator Voices
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
            Built for real classrooms and busy mornings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white border border-sky-100 rounded-3xl p-6 shadow-soft flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-sky-200 mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed">{t.quote}</p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-sky-50">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.accent} text-white font-display font-bold text-sm flex items-center justify-center shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-sm text-ink">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
