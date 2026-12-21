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
import { useLanguage } from '../context/LanguageContext';
import {
  URDU_DAILY_TIPS,
  URDU_METHODS,
  URDU_SKILLS,
  URDU_MANAGEMENT,
  URDU_TECHNIQUES,
  URDU_TESTIMONIALS,
} from '../data/urduContent';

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

  const { t, isUrdu, lang, setLang } = useLanguage();
  const [tipIndex, setTipIndex] = useState(0);
  const [expandedTech, setExpandedTech] = useState<string | null>('think-pair-share');
  const activeTip = DAILY_TIPS[tipIndex];
  const urTip = isUrdu ? URDU_DAILY_TIPS[activeTip.id] : null;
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
    { id: 'inquiry-based', section: 'methods', type: isUrdu ? 'طریقہ' : 'Method', title: isUrdu ? URDU_METHODS['inquiry-based'].title : 'Inquiry-Based Learning', meta: isUrdu ? '25–50 منٹ · جماعت 1–12' : '25–50 min · Grades 1–12', icon: 'Search', accent: 'indigo' },
    { id: 'questioning-techniques', section: 'skills', type: isUrdu ? 'مہارت' : 'Skill', title: isUrdu ? URDU_SKILLS['questioning-techniques'].title : 'Questioning Techniques', meta: isUrdu ? '15 منٹ · عملی لیب' : '15 min · Interactive Lab', icon: 'HelpCircle', accent: 'sky' },
    { id: 'flipped-classroom', section: 'methods', type: isUrdu ? 'طریقہ' : 'Method', title: isUrdu ? URDU_METHODS['flipped-classroom'].title : 'Flipped Classroom', meta: isUrdu ? 'متوازن خاکہ' : 'Equity-friendly blueprint', icon: 'RotateCcw', accent: 'mint' },
    { id: 'constructive-feedback', section: 'skills', type: isUrdu ? 'مہارت' : 'Skill', title: isUrdu ? URDU_SKILLS['constructive-feedback'].title : 'Giving Constructive Feedback', meta: isUrdu ? 'تعمیری اصلاحی مشق' : 'Glow + Grow Rewriter', icon: 'CheckCircle2', accent: 'coral' },
    { id: 'storytelling', section: 'methods', type: isUrdu ? 'طریقہ' : 'Method', title: isUrdu ? URDU_METHODS['storytelling'].title : 'Storytelling Method', meta: isUrdu ? '8–25 منٹ · تمام درجات' : '8–25 min · All Grades', icon: 'BookOpen', accent: 'amber' },
    { id: 'noisy-classrooms', section: 'management', type: isUrdu ? 'مینجمنٹ' : 'Management', title: isUrdu ? URDU_MANAGEMENT['noisy-classrooms'].title : 'Managing Noisy Classrooms', meta: isUrdu ? 'پُرسکون خاموشی کے طریقے' : 'Quiet reset signals', icon: 'VolumeX', accent: 'sky' },
  ];

  const trackBars = [
    { label: t('navMethods'), done: completedMethods.length, total: 12, color: 'bg-sky-500', section: 'methods' as NavSection },
    { label: t('navSkills'), done: completedSkills.length, total: 12, color: 'bg-amber-500', section: 'skills' as NavSection },
    { label: t('navManagement'), done: completedManagement.length, total: 8, color: 'bg-emerald-600', section: 'management' as NavSection },
    { label: t('navPsychology'), done: completedPsychology.length, total: 7, color: 'bg-orange-400', section: 'psychology' as NavSection },
    { label: t('simulationsTab'), done: completedSimulations.length, total: 6, color: 'bg-teal-500', section: 'practice' as NavSection },
  ];

  return (
    <div className="space-y-20 pb-8">
      {/* HERO SECTION */}
      <section className="sky-grid-bg border-b border-sky-100/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          {/* Unmissable Bilingual Banner Switcher */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 bg-white/90 border border-amber-300/80 rounded-2xl px-4 py-2.5 shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{t('heroBadge')}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 rounded-full p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  lang === 'en' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('ur')}
                className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all ${
                  lang === 'ur' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                اردو (Urdu)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] leading-[1.12] tracking-tight text-ink">
                {t('heroTitleStart')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-sky-500 to-amber-600">
                  {t('heroTitleHighlight')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t('heroDesc')}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('methods')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  {t('ctaMethods')}
                  <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
                </button>
                <button
                  onClick={() => onNavigate('skills')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-amber-50 text-sky-800 border border-amber-300 font-semibold text-sm shadow-sm hover:-translate-y-0.5 transition-all"
                >
                  {t('ctaSkills')}
                </button>
              </div>

              {/* Clean Metric Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-sky-200/70">
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">12</div>
                  <div className="text-xs font-medium text-slate-600">{t('statMethods')}</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">20+</div>
                  <div className="text-xs font-medium text-slate-600">{t('statTechniques')}</div>
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl text-ink tabular-nums">26</div>
                  <div className="text-xs font-medium text-slate-600">{t('statScenarios')}</div>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="lg:col-span-6 relative">
              <div className="relative bg-white/95 rounded-[2rem] p-3 border border-amber-200/80 shadow-card">
                <div className="overflow-hidden rounded-[1.5rem] bg-sky-50">
                  <img
                    src="./images/hero-emerald.jpg"
                    alt="Warm educator engaging students in Momin School System sunlit emerald and gold classroom"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Floating Subtle Micro-Badge Top Right */}
                <button
                  onClick={() => onNavigate('planner')}
                  className="hidden sm:flex absolute -top-4 -right-3 items-center gap-2.5 bg-white border border-amber-200 rounded-2xl px-4 py-2.5 shadow-card hover:-translate-y-1 transition-transform animate-float-slow"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <FileEdit className="w-4 h-4" />
                  </div>
                  <div className={isUrdu ? 'text-right' : 'text-left'}>
                    <div className="text-xs font-bold text-ink">{t('lessonStudioBadge')}</div>
                    <div className="text-[11px] text-slate-500 tabular-nums">{lessonPlans.length} {t('savedPlansLabel')}</div>
                  </div>
                </button>

                {/* Floating Micro-Badge Bottom Left */}
                <button
                  onClick={() => onNavigate('practice')}
                  className="hidden sm:flex absolute -bottom-4 -left-3 items-center gap-2.5 bg-white border border-sky-200 rounded-2xl px-4 py-2.5 shadow-card hover:-translate-y-1 transition-transform"
                >
                  <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <div className={isUrdu ? 'text-right' : 'text-left'}>
                    <div className="text-xs font-bold text-ink">{t('interactiveLabBadge')}</div>
                    <div className="text-[11px] text-slate-500">{t('practiceRealLabel')}</div>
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
                  {t('dailyTipBadge')} · {urTip ? urTip.dayLabel : activeTip.dayLabel}
                </div>
                <button
                  onClick={() => setTipIndex((i) => (i + 1) % DAILY_TIPS.length)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800 px-2.5 py-1 rounded-full bg-white border border-sky-200 hover:bg-sky-50 transition-colors"
                  title="Show another daily tip"
                >
                  <RotateCw className="w-3 h-3" />
                  {t('nextTip')}
                </button>
              </div>

              <div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink leading-snug">
                  {urTip ? urTip.technique : activeTip.technique}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800">
                    {urTip ? urTip.category : activeTip.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <Clock className="w-3 h-3" /> {urTip ? urTip.timeNeeded : activeTip.timeNeeded}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{urTip ? urTip.explanation : activeTip.explanation}</p>

              <div className="bg-white/95 border border-amber-200/70 rounded-2xl p-4 space-y-2.5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-0.5">
                    {t('classroomExample')}
                  </div>
                  <p className="text-[13px] text-slate-700 leading-relaxed">{urTip ? urTip.classroomExample : activeTip.classroomExample}</p>
                </div>
                <div className="pt-2 border-t border-sky-50">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 mb-0.5">
                    {t('whyItWorks')}
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{urTip ? urTip.whyItWorks : activeTip.whyItWorks}</p>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => toggleTipPracticed(activeTip.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  tipPracticed
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-sky-500 hover:bg-sky-600 text-white shadow-sm'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {tipPracticed ? t('tipPracticedDone') : t('markTipPracticed')}
              </button>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                {practicedTips.length}/{DAILY_TIPS.length} {t('tipsTried')}
              </span>
            </div>
          </div>

          {/* Teacher Development Progress Dashboard */}
          <div className="lg:col-span-7 bg-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-soft flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                    {t('dashboardTag')}
                  </div>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-ink">
                    {t('dashboardTitle')}
                  </h2>
                </div>
                <button
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-sky-700 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-sky-50 border border-slate-200 transition-colors"
                >
                  <RefreshCcw className="w-3 h-3" />
                  {t('resetDemo')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Ring */}
                <div className="sm:col-span-4 flex flex-col items-center justify-center bg-sky-50/70 rounded-2xl p-5 border border-sky-100">
                  <ProgressRing value={overallCompletionPct} size={126} strokeWidth={11} label={t('overallLabel')} />
                  <p className="mt-3 text-xs font-semibold text-slate-600 text-center tabular-nums">
                    {totalCompletedItems} / {totalTrackableItems} {t('coreMastered')}
                  </p>
                </div>

                {/* Track Bars */}
                <div className="sm:col-span-8 space-y-3.5">
                  {trackBars.map((tBar) => {
                    const pct = Math.round((tBar.done / tBar.total) * 100);
                    return (
                      <button
                        key={tBar.label}
                        onClick={() => onNavigate(tBar.section)}
                        className={`w-full group ${isUrdu ? 'text-right' : 'text-left'}`}
                      >
                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                          <span className="text-ink group-hover:text-sky-600 transition-colors flex items-center gap-1">
                            {tBar.label}
                            <ChevronRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-sky-500 ${isUrdu ? 'rotate-180' : ''}`} />
                          </span>
                          <span className="text-slate-500 tabular-nums">
                            {tBar.done}/{tBar.total} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full bg-sky-50 rounded-full overflow-hidden border border-sky-100/80">
                          <div
                            className={`h-full ${tBar.color} rounded-full transition-all duration-700`}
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
                <div className="inline-flex items-center justify-center gap-1 text-sky-700 font-display font-extrabold text-lg tabular-nums">
                  <Flame className="w-4 h-4 text-amber-500" /> {streakDays}d
                </div>
                <div className="text-[11px] font-medium text-slate-600">{t('growthStreak')}</div>
              </div>
              <div className="rounded-2xl bg-amber-50/80 p-3 text-center">
                <div className="inline-flex items-center justify-center gap-1 text-amber-800 font-display font-extrabold text-lg tabular-nums">
                  <Award className="w-4 h-4 text-amber-600" /> {bestQuizPct !== null ? `${bestQuizPct}%` : '—'}
                </div>
                <div className="text-[11px] font-medium text-slate-600">{t('bestQuiz')}</div>
              </div>
              <button
                onClick={() => onNavigate('planner')}
                className="rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/70 p-3 text-center transition-colors"
              >
                <div className="inline-flex items-center justify-center gap-1 text-emerald-800 font-display font-extrabold text-lg tabular-nums">
                  <FileEdit className="w-4 h-4 text-emerald-600" /> {lessonPlans.length}
                </div>
                <div className="text-[11px] font-medium text-slate-600">{t('savedPlans')}</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED TEACHING TECHNIQUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              {t('featuredTag')}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              {t('featuredTitle')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('techniques')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700"
          >
            {t('browseLibrary')} ({SMART_TECHNIQUES.length}) <ArrowRight className={`w-4 h-4 ${isUrdu ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTechs.map((tech) => {
            const isOpen = expandedTech === tech.id;
            const urTech = isUrdu ? URDU_TECHNIQUES[tech.id] : null;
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
                      {urTech ? urTech.duration : tech.duration}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isOpen ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      {isOpen
                        ? isUrdu
                          ? 'بند کرنے کے لیے کلک کریں'
                          : 'Tap to fold'
                        : isUrdu
                        ? 'جھلک دیکھیں'
                        : 'Preview'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base leading-snug mb-2">
                    {urTech ? urTech.title : tech.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isOpen ? 'text-sky-50' : 'text-slate-600'}`}>
                    {isOpen
                      ? urTech
                        ? urTech.classroomExample
                        : tech.classroomExample
                      : urTech
                      ? urTech.summary
                      : tech.summary}
                  </p>
                </div>
                <div className={`mt-4 pt-3 border-t text-[11px] font-semibold flex items-center justify-between ${
                  isOpen ? 'border-white/20 text-white' : 'border-sky-50 text-sky-600'
                }`}>
                  <span>{urTech ? urTech.category : tech.category}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isUrdu ? 'rotate-180' : ''}`} />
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
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
              {t('popularTag')}
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
              {t('popularTitle')}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span className="text-slate-500 font-medium hidden sm:inline">
              {TEACHING_METHODS.length} {isUrdu ? 'طریقے' : 'methods'} · {TEACHING_SKILLS.length} {isUrdu ? 'مہارتیں' : 'skills'}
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
                className={`bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all group ${isUrdu ? 'text-right' : 'text-left'}`}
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
                  {t('startLesson')} <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isUrdu ? 'rotate-180' : 'group-hover:translate-x-1'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* INSTITUTE STUDIO SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-amber-200/70 rounded-[2rem] p-6 sm:p-10 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
              <img
                src="./images/methods-workshop.jpg"
                alt="Teachers collaborating around bright lesson blueprints"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                {t('spotlightTag')}
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink leading-tight">
                {t('spotlightTitle')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <button
                  onClick={() => onNavigate('planner')}
                  className={`p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors ${isUrdu ? 'text-right' : 'text-left'}`}
                >
                  <FileEdit className="w-5 h-5 text-sky-500 mb-2" />
                  <div className="font-bold text-sm text-ink">{t('lessonStudioBadge')}</div>
                  <p className="text-xs text-slate-500 mt-0.5">{isUrdu ? 'سبق کے منصوبے محفوظ اور پرنٹ کریں۔' : 'Save, preview & print lesson sheets locally.'}</p>
                </button>
                <button
                  onClick={() => onNavigate('management')}
                  className={`p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors ${isUrdu ? 'text-right' : 'text-left'}`}
                >
                  <Shield className="w-5 h-5 text-emerald-600 mb-2" />
                  <div className="font-bold text-sm text-ink">{t('navManagement')}</div>
                  <p className="text-xs text-slate-500 mt-0.5">{isUrdu ? 'شور اور مشکل حالات کے لیے جملے۔' : 'Scripts for noisy classes & tough moments.'}</p>
                </button>
                <button
                  onClick={() => onNavigate('psychology')}
                  className={`p-4 rounded-2xl bg-white border border-sky-100 hover:border-sky-300 transition-colors ${isUrdu ? 'text-right' : 'text-left'}`}
                >
                  <Brain className="w-5 h-5 text-amber-600 mb-2" />
                  <div className="font-bold text-sm text-ink">{t('navPsychology')}</div>
                  <p className="text-xs text-slate-500 mt-0.5">{isUrdu ? 'آئس برگ اور گروتھ مائنڈ سیٹ۔' : 'Behavior Iceberg & growth mindset tools.'}</p>
                </button>
              </div>
              <button
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink hover:bg-sky-800 text-white text-sm font-semibold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                {t('spotlightBtn')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL GALLERY STRIP — Showcasing All Institute Chapters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { img: './images/skills-communication.jpg', section: 'skills' as NavSection, title: isUrdu ? 'تدریسی مہارتیں و ابلاغ' : 'Communication & Delivery', sub: isUrdu ? '12 عملی تربیتی ماڈیولز' : '12 Interactive Skill Modules' },
            { img: './images/lesson-planning.jpg', section: 'planner' as NavSection, title: isUrdu ? 'سبق منصوبہ بندی اسٹوڈیو' : 'Lesson Planning Studio', sub: isUrdu ? 'بنائیں، محفوظ کریں اور پرنٹ کریں' : 'Create, save & print plans' },
            { img: './images/student-mindset.jpg', section: 'psychology' as NavSection, title: isUrdu ? 'طلبہ کی نفسیات اور حوصلہ' : 'Student Psychology Lab', sub: isUrdu ? 'برتاؤ سمجھیں اور اعتماد بڑھائیں' : 'Iceberg & Mindset tools' },
          ].map((card) => (
            <button
              key={card.img}
              onClick={() => onNavigate(card.section)}
              className={`group overflow-hidden rounded-3xl bg-white border border-amber-200/70 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all ${isUrdu ? 'text-right' : 'text-left'}`}
            >
              <div className="h-48 overflow-hidden bg-sky-50">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <div className="font-display font-bold text-sm text-ink group-hover:text-sky-600">{card.title}</div>
                  <div className="text-xs text-slate-500">{card.sub}</div>
                </div>
                <ArrowRight className={`w-4 h-4 text-amber-600 shrink-0 ${isUrdu ? 'rotate-180' : ''}`} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            {t('voicesTag')}
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
            {t('voicesTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={item.name}
              className="bg-white border border-sky-100 rounded-3xl p-6 shadow-soft flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-amber-300 mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  {isUrdu ? URDU_TESTIMONIALS[idx].quote : item.quote}
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-sky-50">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-emerald-700 text-amber-100 font-display font-bold text-sm flex items-center justify-center shrink-0`}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="font-bold text-sm text-ink">{item.name}</div>
                  <div className="text-xs text-slate-500">
                    {isUrdu ? URDU_TESTIMONIALS[idx].role : item.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
