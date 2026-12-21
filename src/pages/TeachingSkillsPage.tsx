import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  X,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Wrench,
  Volume2,
  PenTool,
  HelpCircle,
  MessageSquareHeart,
} from 'lucide-react';
import { TEACHING_SKILLS } from '../data/teachingSkills';
import { TeachingSkill } from '../types';
import { useProgress } from '../context/ProgressContext';
import { DynamicIcon, ACCENT_STYLES } from '../components/DynamicIcon';
import { useLanguage } from '../context/LanguageContext';
import { URDU_SKILLS } from '../data/urduContent';

const CATEGORIES = [
  'All',
  'Communication',
  'Delivery',
  'Classroom Presence',
  'Higher-Order Thinking',
  'Feedback & Growth',
] as const;

const BLOOM_ESCALATOR = [
  { level: 'Remember', color: 'bg-sky-100 text-sky-800', prompt: '"What is the name of the process where water turns to vapor?"' },
  { level: 'Understand', color: 'bg-cyan-100 text-cyan-800', prompt: '"In your own words, why does a puddle vanish faster on a windy afternoon?"' },
  { level: 'Apply', color: 'bg-emerald-100 text-emerald-800', prompt: '"Where in our school kitchen does this exact same change happen?"' },
  { level: 'Analyze', color: 'bg-indigo-100 text-indigo-800', prompt: '"Compare how boiling differs from evaporation in terms of where bubbles form."' },
  { level: 'Evaluate', color: 'bg-amber-100 text-amber-800', prompt: '"Which solar drying rack design works best during humid monsoon weather—defend your pick!"' },
  { level: 'Create', color: 'bg-orange-100 text-orange-800', prompt: '"Sketch a low-cost water distiller using two recycled bottles to rescue fresh drinking water."' },
];

const FEEDBACK_CASES = [
  {
    weak: '"Messy, work harder. 6/10."',
    strong: 'Glow: Clear topic sentence opening your paragraph. Grow: Add one exact quote from chapter 3 to prove your claim, then re-read aloud to check spacing.',
    tip: 'Task-specific & immediately fixable.',
  },
  {
    weak: '"Careless sign mistakes again!"',
    strong: 'Glow: Your equation setup is spotless. Grow: Circle negative signs in color before combining line 2—fix #3 and show me right away.',
    tip: 'Replaces shame with a repeatable habit.',
  },
  {
    weak: '"Great job, you’re so smart!"',
    strong: 'Glow: You tested two different bar sketches until the ratio clicked—that persistence cracked a tricky problem!',
    tip: 'Builds resilient growth mindset over fixed pride.',
  },
];

const VOICE_MODES = [
  { label: 'Warm Welcome', pitch: 'Mid-bright, gentle smile', speed: 'Steady conversational', useWhen: 'Doorway greeting, morning story hook' },
  { label: 'Quiet Command', pitch: 'Slightly lower, calm chest tone', speed: '20% slower + 2s pause', useWhen: 'Restoring calm, giving safety steps' },
  { label: 'Curiosity Spark', pitch: 'Light lift at sentence end', speed: 'Crisp & lively', useWhen: 'Mystery question, cliffhanger story pause' },
  { label: 'Coaching Whisper', pitch: 'Soft & warm, close-range', speed: 'Unhurried & reassuring', useWhen: '1-on-1 desk redirect or shy student check-in' },
];

export function TeachingSkillsPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const { completedSkills, toggleSkillComplete } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [selected, setSelected] = useState<TeachingSkill | null>(null);
  const [viewMode, setViewMode] = useState<'strong' | 'weak'>('strong');

  // Interactive widget states
  const [bloomIdx, setBloomIdx] = useState(1);
  const [fbIdx, setFbIdx] = useState(0);
  const [voiceIdx, setVoiceIdx] = useState(1);
  const [timerSec, setTimerSec] = useState(180);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (initialSelectedId) {
      const found = TEACHING_SKILLS.find((s) => s.id === initialSelectedId);
      if (found) setSelected(found);
    }
  }, [initialSelectedId]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHING_SKILLS.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner with New Illustration */}
      <div className="bg-gradient-to-br from-amber-50/70 via-white to-sky-50 border border-amber-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            <Wrench className="w-3.5 h-3.5" /> {isUrdu ? 'عملی مہارت اسٹوڈیو · 12 مہارتیں' : 'Interactive Craft Studio · 12 Core Skills'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('skillsTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('skillsDesc')}
          </p>
          <div className="pt-1">
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 tabular-nums">
              {completedSkills.length}/12 {t('skillsMastered')}
            </span>
          </div>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200/70 shadow-sm bg-white max-h-56">
          <img
            src="./images/skills-communication.jpg"
            alt="Educator demonstrating clear communication beside a structured diagram"
            className="w-full h-56 object-cover object-top"
          />
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teaching skills…"
            className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
        </div>
      </div>

      {/* Grid of 12 Skill Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((skill) => {
          const isDone = completedSkills.includes(skill.id);
          const st = ACCENT_STYLES[skill.accentColor];
          const ur = isUrdu ? URDU_SKILLS[skill.id] : null;
          return (
            <button
              key={skill.id}
              onClick={() => {
                setSelected(skill);
                setViewMode('strong');
              }}
              className={`bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all flex flex-col justify-between group ${isUrdu ? 'text-right' : 'text-left'}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-2xl ${st.softBg} ${st.text} flex items-center justify-center`}>
                    <DynamicIcon name={skill.iconName} className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${st.badge}`}>
                      {ur ? ur.category : skill.category}
                    </span>
                    {isDone && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                  </div>
                </div>
                <h2 className="font-display font-bold text-lg text-ink group-hover:text-sky-600 transition-colors mb-1.5">
                  {ur ? ur.title : skill.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{ur ? ur.summary : skill.summary}</p>
              </div>

              <div className="pt-4 border-t border-sky-50 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-sky-400" /> {skill.estimatedMinutes} {isUrdu ? 'منٹ' : 'min lab'}
                </span>
                <span className="font-bold text-sky-600">{isUrdu ? 'مشق کھولیں ←' : 'Practice Module →'}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Quick Interactive Sandbox Strip (Always Accessible!) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        {/* Bloom's Question Escalator */}
        <div className="bg-white border border-sky-100 rounded-3xl p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-ink">Interactive Bloom’s Question Escalator</h3>
              <p className="text-xs text-slate-500">Click any rung to upgrade a basic recall prompt into higher-order thought.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BLOOM_ESCALATOR.map((b, i) => (
              <button
                key={b.level}
                onClick={() => setBloomIdx(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  bloomIdx === i ? 'bg-indigo-600 text-white shadow-sm' : `${b.color} hover:opacity-90`
                }`}
              >
                {i + 1}. {b.level}
              </button>
            ))}
          </div>
          <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1">
              Level {bloomIdx + 1}: {BLOOM_ESCALATOR[bloomIdx].level}
            </div>
            <p className="text-sm font-medium text-ink leading-relaxed">{BLOOM_ESCALATOR[bloomIdx].prompt}</p>
          </div>
        </div>

        {/* Mini Classroom Pacing Timer */}
        <div className="bg-white border border-sky-100 rounded-3xl p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-ink">Classroom Activity & Wait-Time Timer</h3>
                <p className="text-xs text-slate-500">Use live during Think-Pair-Share or mini-tasks.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 bg-sky-50/70 border border-sky-100 rounded-2xl p-4">
            <div className="font-display font-extrabold text-4xl text-ink tabular-nums tracking-tight">
              {formatTimer(timerSec)}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTimerRunning((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {timerRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSec(180);
                }}
                className="p-2 rounded-xl bg-white border border-sky-200 text-slate-600 hover:text-sky-700"
                title="Reset timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: '5s Wait', sec: 5 },
              { label: '1 min Pair', sec: 60 },
              { label: '3 min Task', sec: 180 },
              { label: '5 min Exit', sec: 300 },
              { label: '10 min Lab', sec: 600 },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSec(p.sec);
                }}
                className="px-3 py-1.5 rounded-full bg-white border border-sky-200 hover:bg-sky-50 text-xs font-semibold text-sky-700 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SKILL TRAINING MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl border border-sky-100 overflow-hidden flex flex-col animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-gradient-to-r from-sky-50 via-white to-indigo-50/70 border-b border-sky-100 flex items-start justify-between gap-4 shrink-0">
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 rounded-2xl ${ACCENT_STYLES[selected.accentColor].softBg} ${ACCENT_STYLES[selected.accentColor].text} flex items-center justify-center shrink-0`}>
                  <DynamicIcon name={selected.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${ACCENT_STYLES[selected.accentColor].badge}`}>
                    {selected.category} · {selected.estimatedMinutes} min
                  </span>
                  <h2 className="font-display font-extrabold text-2xl text-ink mt-1">{selected.title}</h2>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-full bg-white border border-sky-100 text-slate-500 hover:bg-sky-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-7">
              <p className="text-[15px] text-slate-700 leading-relaxed">{selected.summary}</p>

              {/* Core Framework */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                  Core Skill Framework
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selected.coreFramework.map((f) => (
                    <div key={f.label} className="rounded-2xl bg-sky-50/60 border border-sky-100 p-4">
                      <div className="font-bold text-sm text-ink mb-1">{f.label}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{f.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Interactive Weak vs Strong Toggle */}
              <section className="rounded-3xl border border-sky-200/80 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-sky-50/70 border-b border-sky-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Side-by-Side Classroom Contrast
                  </span>
                  <div className="flex bg-white border border-sky-200 rounded-full p-0.5">
                    <button
                      onClick={() => setViewMode('weak')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        viewMode === 'weak' ? 'bg-orange-500 text-white' : 'text-slate-600'
                      }`}
                    >
                      Avoid
                    </button>
                    <button
                      onClick={() => setViewMode('strong')}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        viewMode === 'strong' ? 'bg-emerald-500 text-white' : 'text-slate-600'
                      }`}
                    >
                      Master Move
                    </button>
                  </div>
                </div>
                <div className={`p-5 ${viewMode === 'strong' ? 'bg-emerald-50/40' : 'bg-orange-50/40'}`}>
                  <div
                    className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${
                      viewMode === 'strong' ? 'text-emerald-700' : 'text-orange-700'
                    }`}
                  >
                    {viewMode === 'strong' ? selected.comparison.strongLabel : selected.comparison.weakLabel}
                  </div>
                  <p className="text-sm text-ink leading-relaxed font-medium">
                    {viewMode === 'strong' ? selected.comparison.strongExample : selected.comparison.weakExample}
                  </p>
                  <p className="mt-3 pt-3 border-t border-slate-200/70 text-xs text-slate-600">
                    <strong>Why it matters:</strong> {selected.comparison.whyBetter}
                  </p>
                </div>
              </section>

              {/* Contextual Interactive Widget */}
              {selected.interactiveType === 'board' && (
                <section className="rounded-2xl border border-sky-200 p-4 space-y-3 bg-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600">
                    <PenTool className="w-4 h-4" /> Interactive 3-Zone Board Layout Blueprint
                  </div>
                  <div className="grid grid-cols-12 gap-2 text-[11px]">
                    <div className="col-span-3 rounded-xl bg-sky-50 border border-sky-200 p-3 min-h-[120px]">
                      <div className="font-bold text-sky-800 mb-1">Zone 1 · Anchor</div>
                      <p className="text-slate-600">Date: Dec 19<br />Goal: Equivalent fractions<br />1. Hook (8m)<br />2. Lab (22m)<br />3. Exit (5m)</p>
                    </div>
                    <div className="col-span-6 rounded-xl bg-white border-2 border-sky-300 p-3 min-h-[120px]">
                      <div className="font-bold text-ink mb-1">Zone 2 · Live Main Lesson</div>
                      <p className="text-slate-600">Big clear diagrams, step-by-step worked examples, student predictions. Clean & erase neatly between ideas!</p>
                    </div>
                    <div className="col-span-3 rounded-xl bg-emerald-50 border border-emerald-200 p-3 min-h-[120px]">
                      <div className="font-bold text-emerald-800 mb-1">Zone 3 · Bank</div>
                      <p className="text-slate-600">• Numerator<br />• Denominator<br />• Equivalent<br /><br /><strong>HW:</strong> Kitchen sketch</p>
                    </div>
                  </div>
                </section>
              )}

              {selected.interactiveType === 'feedback' && (
                <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <MessageSquareHeart className="w-4 h-4" /> Glow + Grow Feedback Rewriter
                    </span>
                    <button
                      onClick={() => setFbIdx((i) => (i + 1) % FEEDBACK_CASES.length)}
                      className="text-xs font-semibold text-emerald-700 bg-white border border-emerald-200 px-3 py-1 rounded-full"
                    >
                      Next Example →
                    </button>
                  </div>
                  <div className="text-xs line-through text-orange-700 bg-white/80 rounded-xl px-3 py-2 border border-orange-100">
                    {FEEDBACK_CASES[fbIdx].weak}
                  </div>
                  <div className="text-sm font-medium text-emerald-900 bg-white rounded-xl px-3.5 py-3 border border-emerald-200">
                    {FEEDBACK_CASES[fbIdx].strong}
                  </div>
                  <div className="text-xs text-slate-600">💡 {FEEDBACK_CASES[fbIdx].tip}</div>
                </section>
              )}

              {selected.interactiveType === 'voice' && (
                <section className="rounded-2xl border border-orange-200 bg-orange-50/40 p-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                    <Volume2 className="w-4 h-4" /> Voice Register & Pacing Selector
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {VOICE_MODES.map((vm, i) => (
                      <button
                        key={vm.label}
                        onClick={() => setVoiceIdx(i)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                          voiceIdx === i ? 'bg-orange-500 text-white' : 'bg-white text-slate-700 border border-orange-200'
                        }`}
                      >
                        {vm.label}
                      </button>
                    ))}
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-orange-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div><strong className="text-ink block">Pitch / Tone</strong>{VOICE_MODES[voiceIdx].pitch}</div>
                    <div><strong className="text-ink block">Tempo / Pause</strong>{VOICE_MODES[voiceIdx].speed}</div>
                    <div><strong className="text-ink block">Best Moment</strong>{VOICE_MODES[voiceIdx].useWhen}</div>
                  </div>
                </section>
              )}

              {/* Ready-to-Use Classroom Script */}
              <section className="rounded-2xl bg-sky-500 text-white p-5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-100">
                  <Sparkles className="w-3.5 h-3.5" /> Ready-to-Say Classroom Script
                </div>
                <p className="text-sm font-medium leading-relaxed italic">{selected.sampleScript}</p>
              </section>

              {/* Practice Drills */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                  This Week’s 3 Practice Drills
                </h3>
                <ul className="space-y-2">
                  {selected.practiceDrills.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-sky-100 flex items-center justify-between shrink-0">
              <button onClick={() => setSelected(null)} className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600">
                Close
              </button>
              <button
                onClick={() => toggleSkillComplete(selected.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  completedSkills.includes(selected.id)
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-sky-500 text-white hover:bg-sky-600'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedSkills.includes(selected.id) ? 'Skill Mastered!' : 'Mark Skill Complete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
