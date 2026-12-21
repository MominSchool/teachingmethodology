import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  Clock,
  Copy,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { SMART_TECHNIQUES } from '../data/smartTechniques';
import { SmartTechnique, TechniqueCategory } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';
import { URDU_TECHNIQUES, URDU_TECHNIQUE_CATEGORIES } from '../data/urduContent';

const ALL_CATEGORIES: ('All' | TechniqueCategory)[] = [
  'All',
  '5-Minute Techniques',
  'Lesson Starters',
  'Learning Through Games',
  'Q&A Strategies',
  'Memory Techniques',
  'Difficult Topics',
  'Visual Learning',
  'Real-Life Examples',
  'Group Activities',
  'Creative Challenges',
];

export function SmartTechniquesPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const {
    usedTechniques,
    toggleTechniqueUsed,
    bookmarkedTechniques,
    toggleTechniqueBookmark,
    showToast,
  } = useProgress();

  const { isUrdu, t } = useLanguage();
  const [category, setCategory] = useState<'All' | TechniqueCategory>('All');
  const [query, setQuery] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [selected, setSelected] = useState<SmartTechnique | null>(null);

  // Built-in 5-minute classroom timer
  const [secLeft, setSecLeft] = useState(300);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (initialSelectedId) {
      const found = SMART_TECHNIQUES.find((t) => t.id === initialSelectedId);
      if (found) setSelected(found);
    }
  }, [initialSelectedId]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          showToast('Time’s up! Gently reset the room.', 'info');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SMART_TECHNIQUES.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (onlyBookmarks && !bookmarkedTechniques.includes(t.id)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.classroomExample.toLowerCase().includes(q)
      );
    });
  }, [category, query, onlyBookmarks, bookmarkedTechniques]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const copyExample = (t: SmartTechnique) => {
    navigator.clipboard?.writeText(`${t.title}\n\nSteps:\n${t.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nExample: ${t.classroomExample}`);
    showToast('Technique copied to clipboard!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header + Integrated 5-Min Classroom Timer */}
      <div className="bg-gradient-to-br from-amber-50/70 via-white to-sky-50 border border-sky-200/70 rounded-3xl p-6 sm:p-8 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            <Lightbulb className="w-3.5 h-3.5" /> {isUrdu ? 'عملی کلاس روم پلے بک · 10 زمرے' : 'Interactive Classroom Playbook · 10 Categories'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('techniquesTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('techniquesDesc')}
          </p>
        </div>

        {/* Live 5-Min Timer Card */}
        <div className="bg-white border border-sky-200 rounded-2xl p-4 shadow-sm shrink-0 min-w-[260px]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {isUrdu ? 'فوری کلاس روم ٹائمر' : 'Quick Classroom Timer'}
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-display font-extrabold text-3xl text-ink tabular-nums">
              {fmt(secLeft)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? (isUrdu ? 'روکیں' : 'Pause') : (isUrdu ? 'شروع' : 'Start')}
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setSecLeft(300);
                }}
                className="p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700"
                title="Reset to 5 min"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex gap-1.5 mt-2.5">
            {[60, 180, 300, 480].map((v) => (
              <button
                key={v}
                onClick={() => {
                  setRunning(false);
                  setSecLeft(v);
                }}
                className="flex-1 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-[11px] font-bold text-sky-700 tabular-nums"
              >
                {v / 60}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Chips + Search */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                category === cat
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300'
              }`}
            >
              {isUrdu ? URDU_TECHNIQUE_CATEGORIES[cat] || cat : cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className={`w-4 h-4 text-sky-400 absolute top-1/2 -translate-y-1/2 ${isUrdu ? 'right-3.5' : 'left-3.5'}`} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isUrdu ? 'تکنیک یا مثال تلاش کریں…' : 'Search techniques or examples…'}
              className={`w-full py-2 rounded-full bg-white border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 ${isUrdu ? 'pr-9 pl-3' : 'pl-9 pr-3'}`}
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {usedTechniques.length}/{SMART_TECHNIQUES.length} {isUrdu ? 'کلاس میں آزمائی' : 'tried in class'}
            </span>
            <button
              onClick={() => setOnlyBookmarks((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                onlyBookmarks
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-sky-200 text-slate-600 hover:bg-sky-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarks ? 'fill-amber-400 text-amber-500' : ''}`} />
              {isUrdu ? 'محفوظ' : 'Saved'} ({bookmarkedTechniques.length})
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-sky-100 rounded-3xl p-12 text-center text-sm text-slate-500">
          {isUrdu ? 'اس فلٹر کے تحت کوئی تکنیک نہیں ملی۔' : 'No techniques found for this filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((tech) => {
            const isSaved = bookmarkedTechniques.includes(tech.id);
            const isUsed = usedTechniques.includes(tech.id);
            const ur = isUrdu ? URDU_TECHNIQUES[tech.id] : null;
            return (
              <div
                key={tech.id}
                className="bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-5 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">
                        {ur ? ur.category : tech.category}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          tech.energy === 'High'
                            ? 'bg-orange-100 text-orange-700'
                            : tech.energy === 'Medium'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {ur ? `${ur.energy} توانائی` : `${tech.energy} Energy`}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleTechniqueBookmark(tech.id)}
                      className="p-1.5 rounded-full hover:bg-sky-50 text-slate-400 hover:text-amber-500 transition-colors"
                      title="Bookmark technique"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>
                  </div>

                  <h2
                    onClick={() => setSelected(tech)}
                    className="cursor-pointer font-display font-bold text-lg text-ink hover:text-sky-600 transition-colors mb-1.5"
                  >
                    {ur ? ur.title : tech.title}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{ur ? ur.summary : tech.summary}</p>

                  <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-3 text-xs text-slate-700 leading-relaxed mb-4">
                    <strong className="text-sky-700 block mb-0.5">{t('classroomExample')}</strong>
                    {ur ? ur.classroomExample : tech.classroomExample}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-sky-50">
                  <div className="text-[11px] text-slate-500 font-medium">
                    {ur ? `${ur.duration} · ${ur.gradeRange}` : `${tech.duration} · ${tech.gradeRange}`}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleTechniqueUsed(tech.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                        isUsed ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" /> {isUsed ? (isUrdu ? 'آزمائی' : 'Used') : (isUrdu ? 'آزمائیں' : 'Try')}
                    </button>
                    <button
                      onClick={() => setSelected(tech)}
                      className="px-2.5 py-1 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-bold transition-colors"
                    >
                      {isUrdu ? 'مراحل ←' : 'Steps →'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Steps Modal */}
      {selected && (() => {
        const urSel = isUrdu ? URDU_TECHNIQUES[selected.id] : null;
        return (
          <div
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="w-full max-w-xl bg-white rounded-[2rem] shadow-2xl border border-sky-100 overflow-hidden animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-5 bg-sky-50 border-b border-sky-100 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-sky-700 border border-sky-200">
                    {urSel ? `${urSel.category} · ${urSel.duration}` : `${selected.category} · ${selected.duration}`}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-ink mt-2">{urSel ? urSel.title : selected.title}</h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-full bg-white border border-sky-100 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-5">
                <p className="text-sm text-slate-700 leading-relaxed">{urSel ? urSel.summary : selected.summary}</p>
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600">{isUrdu ? 'عملی مراحل' : 'How to Run It'}</div>
                  {(urSel ? urSel.steps : selected.steps).map((s, i) => (
                    <div key={i} className="flex items-start gap-2.5 bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-sky-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {s}
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 text-sm text-slate-700">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-1">{t('classroomExample')}</div>
                  {urSel ? urSel.classroomExample : selected.classroomExample}
                </div>
                <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-xs text-emerald-900 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>{t('whyItWorks')}:</strong> {urSel ? urSel.whyItWorks : selected.whyItWorks}</span>
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-50 border-t border-sky-100 flex items-center justify-between">
                <button
                  onClick={() => copyExample(selected)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-sky-200 text-xs font-bold text-sky-700 hover:bg-sky-50"
                >
                  <Copy className="w-3.5 h-3.5" /> {isUrdu ? 'مراحل کاپی کریں' : 'Copy Steps'}
                </button>
                <button
                  onClick={() => toggleTechniqueUsed(selected.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white ${
                    usedTechniques.includes(selected.id) ? 'bg-emerald-500' : 'bg-sky-500 hover:bg-sky-600'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {usedTechniques.includes(selected.id)
                    ? isUrdu
                      ? 'کلاس میں آزما لی!'
                      : 'Used in Class!'
                    : isUrdu
                    ? 'آزمائی گئی نشان لگائیں'
                    : 'Mark Used in Class'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
