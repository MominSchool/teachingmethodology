import React, { useState, useMemo, useEffect } from 'react';
import {
  Shield,
  CheckCircle2,
  XCircle,
  Search,
  Sparkles,
  Check,
  Ban,
  Zap,
} from 'lucide-react';
import { CLASSROOM_MANAGEMENT_TOPICS } from '../data/classroomManagement';
import { useProgress } from '../context/ProgressContext';
import { DynamicIcon } from '../components/DynamicIcon';
import { useLanguage } from '../context/LanguageContext';
import { URDU_MANAGEMENT } from '../data/urduContent';

const CATEGORIES = ['All', 'Discipline & Order', 'Positive Culture', 'Inclusion & Equity', 'Activity Flow'] as const;

const RESET_PRESETS = [
  { id: 'buzz', label: 'Noisy Post-Lunch Buzz', script: 'Ring calm chime → raise arm → count 3 silently → wait for 100% eyes → "Show me calm hands and circle question 1 with a silent nod."' },
  { id: 'transition', label: 'Chaotic Group Transition', script: 'Freeze gently → "Reset rewind!" → post 3 crisp steps on board → hold with "When I say Go..." → release Materials Captains first.' },
  { id: 'drift', label: 'Back-Row Off-Task Chatter', script: 'Walk silently past (proximity) → stay mid-lesson → gently tap corner of open sheet + subtle smile → praise first corrected spark privately.' },
  { id: 'tension', label: 'Angry / Defiant Moment', script: 'Drop vocal speed 20% → open calm posture → "Not arguing in front of class—take 2 calm minutes by the window, we’ll solve it together shortly."' },
];

export function ClassroomManagementPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const { completedManagement, toggleManagementComplete } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(initialSelectedId || CLASSROOM_MANAGEMENT_TOPICS[0].id);
  const [pickedOption, setPickedOption] = useState<Record<string, number>>({});
  const [resetId, setResetId] = useState('buzz');

  useEffect(() => {
    if (initialSelectedId && CLASSROOM_MANAGEMENT_TOPICS.some((t) => t.id === initialSelectedId)) {
      setActiveId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLASSROOM_MANAGEMENT_TOPICS.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.scenario.situation.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const activeTopic =
    CLASSROOM_MANAGEMENT_TOPICS.find((t) => t.id === activeId) || filtered[0] || CLASSROOM_MANAGEMENT_TOPICS[0];
  const selectedOptIdx = pickedOption[activeTopic.id];
  const activeReset = RESET_PRESETS.find((r) => r.id === resetId) || RESET_PRESETS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner with Warm Mentoring Illustration */}
      <div className="bg-gradient-to-br from-emerald-50/70 via-white to-sky-50 border border-sky-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
            <Shield className="w-3.5 h-3.5" /> Calm Leadership · 8 Management Playbooks
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('managementTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            {t('managementDesc')}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 tabular-nums">
              {completedManagement.length}/8 Playbooks Completed
            </span>
          </div>
        </div>
        <div className="lg:col-span-4 overflow-hidden rounded-2xl border border-sky-100 shadow-sm bg-white max-h-56">
          <img
            src="./images/classroom-growth.jpg"
            alt="Supportive teacher smiling beside a student desk"
            className="w-full h-56 object-cover object-center"
          />
        </div>
      </div>

      {/* Instant Reset Script Selector */}
      <div className="bg-white border border-sky-100 rounded-3xl p-5 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600">
            <Zap className="w-4 h-4 text-amber-500" /> Emergency Quick-Reset Script Finder
          </div>
          <div className="flex flex-wrap gap-1.5">
            {RESET_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setResetId(p.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  resetId === p.id
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-sky-50/70 border border-sky-100 px-4 py-3 text-sm font-medium text-ink">
          {activeReset.script}
        </div>
      </div>

      {/* Filter & Search */}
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
            placeholder="Search scenarios or topics…"
            className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
          />
        </div>
      </div>

      {/* Master-Detail Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Topic Rail */}
        <div className="lg:col-span-4 space-y-2.5">
          {filtered.map((topic) => {
            const isActive = activeTopic.id === topic.id;
            const isDone = completedManagement.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => setActiveId(topic.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                  isActive
                    ? 'bg-sky-500 text-white border-sky-500 shadow-glow'
                    : 'bg-white text-ink border-sky-100 hover:border-sky-300 shadow-soft'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-sky-50 text-sky-600'
                  }`}
                >
                  <DynamicIcon name={topic.iconName} className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display font-bold text-sm truncate">
                      {isUrdu && URDU_MANAGEMENT[topic.id] ? URDU_MANAGEMENT[topic.id].title : topic.title}
                    </div>
                    {isDone && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-200' : 'text-emerald-500'}`}
                      />
                    )}
                  </div>
                  <div className={`text-[11px] mt-0.5 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                    {isUrdu && URDU_MANAGEMENT[topic.id] ? URDU_MANAGEMENT[topic.id].category : topic.category}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Playbook Panel */}
        <div className="lg:col-span-8 bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-soft space-y-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sky-100 pb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">
                {activeTopic.category}
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink mt-2">
                {activeTopic.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{activeTopic.summary}</p>
            </div>
            <button
              onClick={() => toggleManagementComplete(activeTopic.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                completedManagement.includes(activeTopic.id)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-sky-500 hover:bg-sky-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completedManagement.includes(activeTopic.id) ? 'Mastered' : 'Mark Complete'}
            </button>
          </div>

          {/* Core Principles & Preventive */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-sky-50/60 border border-sky-100 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-700">Guiding Principles</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {activeTopic.principles.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-sky-500 font-bold">•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-indigo-50/50 border border-indigo-100 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">Preventive Strategies</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {activeTopic.preventiveStrategies.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold">•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Do / Don't Contrast */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/70 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Do This
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {activeTopic.doList.map((d, i) => (
                  <li key={i}>✓ {d}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-orange-50/60 border border-orange-200/70 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                <Ban className="w-3.5 h-3.5" /> Avoid This
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {activeTopic.dontList.map((d, i) => (
                  <li key={i}>× {d}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Realistic Interactive Classroom Scenario */}
          <div className="rounded-3xl bg-gradient-to-br from-sky-50 to-cyan-50/70 border border-sky-200 p-5 sm:p-6 space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-white px-2.5 py-0.5 rounded-full border border-sky-200 mb-2">
                <Sparkles className="w-3 h-3 text-amber-500" /> Realistic Classroom Scenario
              </div>
              <div className="text-xs font-semibold text-slate-500 mb-1">{activeTopic.scenario.context}</div>
              <p className="font-display font-bold text-base sm:text-lg text-ink leading-snug">
                {activeTopic.scenario.situation}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-600">Pick your teacher response:</div>
              {activeTopic.scenario.options.map((opt, idx) => {
                const isPicked = selectedOptIdx === idx;
                const revealed = selectedOptIdx !== undefined;
                return (
                  <button
                    key={idx}
                    onClick={() => setPickedOption((prev) => ({ ...prev, [activeTopic.id]: idx }))}
                    className={`w-full text-left p-4 rounded-2xl border text-sm transition-all ${
                      revealed && opt.isRecommended
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : isPicked && !opt.isRecommended
                        ? 'bg-orange-50 border-orange-300 text-orange-950'
                        : 'bg-white border-sky-200 hover:border-sky-400 text-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {revealed ? (
                        opt.isRecommended ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                        )
                      ) : (
                        <span className="w-5 h-5 rounded-full border-2 border-sky-300 text-sky-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                      )}
                      <div className="space-y-1">
                        <div className="font-medium leading-relaxed">{opt.label}</div>
                        {(revealed && (isPicked || opt.isRecommended)) && (
                          <div className={`text-xs leading-relaxed pt-1 ${opt.isRecommended ? 'text-emerald-700 font-medium' : 'text-orange-700'}`}>
                            {opt.isRecommended ? 'Recommended: ' : 'Outcome: '}
                            {opt.outcome}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedOptIdx !== undefined && (
              <div className="rounded-2xl bg-white border border-sky-200 px-4 py-3 text-xs text-slate-700 leading-relaxed">
                <strong className="text-sky-700">Key Takeaway:</strong> {activeTopic.scenario.takeaway}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
