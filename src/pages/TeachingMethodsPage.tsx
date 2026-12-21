import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  X,
  Clock,
  Users,
  ThumbsUp,
  AlertCircle,
  Play,
  ChevronLeft,
  ChevronRight,
  Target,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { TEACHING_METHODS } from '../data/teachingMethods';
import { TeachingMethod } from '../types';
import { useProgress } from '../context/ProgressContext';
import { DynamicIcon, ACCENT_STYLES } from '../components/DynamicIcon';
import { useLanguage } from '../context/LanguageContext';
import { URDU_METHODS } from '../data/urduContent';

const CATEGORIES = ['All', 'Teacher-Centered', 'Student-Centered', 'Collaborative', 'Experiential', 'Creative'] as const;

export function TeachingMethodsPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const { completedMethods, toggleMethodComplete } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);
  const [selected, setSelected] = useState<TeachingMethod | null>(null);
  const [demoStepIdx, setDemoStepIdx] = useState(0);

  useEffect(() => {
    if (initialSelectedId) {
      const found = TEACHING_METHODS.find((m) => m.id === initialSelectedId);
      if (found) {
        setSelected(found);
        setDemoStepIdx(0);
      }
    }
  }, [initialSelectedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHING_METHODS.filter((m) => {
      if (category !== 'All' && m.category !== category) return false;
      if (showCompletedOnly && !completedMethods.includes(m.id)) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.shortTagline.toLowerCase().includes(q) ||
        m.definition.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    });
  }, [query, category, showCompletedOnly, completedMethods]);

  const openMethod = (m: TeachingMethod) => {
    setSelected(m);
    setDemoStepIdx(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-amber-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" /> {isUrdu ? 'بنیادی تدریسی لائبریری · 12 طریقے' : 'Core Pedagogy Library · 12 Methods'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('methodsTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('methodsDesc')}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 tabular-nums">
              {completedMethods.length}/12 {t('methodsCompleted')}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200/70 shadow-sm bg-white max-h-52">
          <img
            src="./images/methods-workshop.jpg"
            alt="Educators collaborating around teaching methodology blueprints"
            className="w-full h-52 object-cover"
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
                  : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300 hover:text-sky-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter teaching methods…"
              className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            />
          </div>
          <button
            onClick={() => setShowCompletedOnly((v) => !v)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
              showCompletedOnly
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-slate-600 border-sky-200 hover:bg-sky-50'
            }`}
          >
            ✓ Completed
          </button>
        </div>
      </div>

      {/* Method Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-sky-100 rounded-3xl p-12 text-center text-slate-500 text-sm">
          No teaching methods match that filter. Try clearing your search or selecting “All”.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((method) => {
            const isDone = completedMethods.includes(method.id);
            const st = ACCENT_STYLES[method.accentColor];
            const ur = isUrdu ? URDU_METHODS[method.id] : null;
            return (
              <div
                key={method.id}
                onClick={() => openMethod(method)}
                className="cursor-pointer bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${st.softBg} ${st.text} flex items-center justify-center`}>
                      <DynamicIcon name={method.iconName} className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${st.badge}`}>
                        {ur ? ur.category : method.category}
                      </span>
                      {isDone && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                    </div>
                  </div>
                  <h2 className="font-display font-bold text-lg text-ink group-hover:text-sky-600 transition-colors mb-1.5">
                    {ur ? ur.title : method.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {ur ? ur.shortTagline : method.shortTagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-sky-50 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" /> {method.durationHint}
                  </span>
                  <span className="font-bold text-sky-600 group-hover:translate-x-0.5 transition-transform">
                    {isUrdu ? 'مکمل سبق کھولیں ←' : 'Open 8-Part Lesson →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* FULL 8-SECTION DETAIL MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl border border-sky-100 overflow-hidden flex flex-col animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-sky-50 via-white to-cyan-50 border-b border-sky-100 flex items-start justify-between gap-4 shrink-0">
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-2xl ${ACCENT_STYLES[selected.accentColor].softBg} ${ACCENT_STYLES[selected.accentColor].text} flex items-center justify-center shrink-0`}
                >
                  <DynamicIcon name={selected.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${ACCENT_STYLES[selected.accentColor].badge}`}>
                      {selected.category}
                    </span>
                    <span className="text-xs text-slate-500">· {selected.bestGrades}</span>
                    <span className="text-xs text-slate-500">· {selected.durationHint}</span>
                  </div>
                  <h2 className="font-display font-extrabold text-2xl text-ink">{selected.title}</h2>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-full bg-white border border-sky-100 text-slate-500 hover:text-ink hover:bg-sky-50"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scroll Body — All 8 Required Sections */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
              {/* 1. Definition */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-2">
                  {isUrdu ? '1. تعریف (Definition)' : '1. Definition'}
                </h3>
                <p className="text-[15px] text-slate-700 leading-relaxed bg-sky-50/60 border border-sky-100 rounded-2xl p-4">
                  {isUrdu && URDU_METHODS[selected.id] ? URDU_METHODS[selected.id].definition : selected.definition}
                </p>
                {isUrdu && (
                  <p className="text-xs text-amber-800 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3.5 py-2 mt-2">
                    تفصیلی عملی نکات اور کلاس روم اسکرپٹس نیچے دو لسانی (انگریزی) حوالہ کے ساتھ دیے گئے ہیں۔
                  </p>
                )}
              </section>

              {/* 2. Main Objectives */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                  2. Main Objectives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selected.objectives.map((obj, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-white border border-sky-100 rounded-xl p-3">
                      <Target className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700">{obj}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. How to Apply It */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                  3. How to Apply It (Step-by-Step)
                </h3>
                <div className="space-y-2.5">
                  {selected.howToApply.map((s, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-100">
                      <span className="w-6 h-6 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-sm text-ink">{s.step}</div>
                        <p className="text-sm text-slate-600 mt-0.5">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Classroom Examples */}
              <section>
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                  4. Classroom Examples
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selected.classroomExamples.map((ex, idx) => (
                    <div key={idx} className="rounded-2xl bg-indigo-50/50 border border-indigo-100 p-4 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-indigo-700 border border-indigo-200">
                          {ex.grade}
                        </span>
                        <span className="text-[11px] font-semibold text-indigo-600">{ex.subject}</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{ex.scenario}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5 & 6. Advantages & Limitations */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/70 p-4 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <ThumbsUp className="w-3.5 h-3.5" /> 5. Advantages
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {selected.advantages.map((a, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">•</span> {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-orange-50/60 border border-orange-200/70 p-4 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" /> 6. Limitations
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {selected.limitations.map((l, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-orange-500 font-bold">•</span> {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 7. Interactive Practical Demonstration */}
              <section className="rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-600 p-5 sm:p-6 text-white shadow-glow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-100 mb-1">
                      <Play className="w-3.5 h-3.5 fill-current" /> 7. Interactive Practical Demonstration
                    </div>
                    <h4 className="font-display font-bold text-lg">{selected.practicalDemo.title}</h4>
                    <p className="text-xs text-sky-100">{selected.practicalDemo.context}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {selected.practicalDemo.steps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setDemoStepIdx(i)}
                        className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                          i === demoStepIdx ? 'bg-white text-sky-600 shadow' : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {(() => {
                  const cur = selected.practicalDemo.steps[demoStepIdx] || selected.practicalDemo.steps[0];
                  return (
                    <div className="bg-white/15 backdrop-blur-sm border border-white/25 rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-200">{cur.phase}</div>
                      <div>
                        <div className="text-[11px] font-semibold text-sky-100 uppercase">Teacher Move</div>
                        <p className="text-sm font-medium text-white leading-relaxed">{cur.teacherAction}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/20">
                        <div>
                          <div className="text-[11px] font-semibold text-sky-100 uppercase">Expected Student Response</div>
                          <p className="text-xs text-sky-50 mt-0.5 leading-relaxed">{cur.studentResponse}</p>
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold text-amber-200 uppercase flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Coach Tip
                          </div>
                          <p className="text-xs text-sky-50 mt-0.5 leading-relaxed">{cur.tip}</p>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div className="flex items-center justify-between mt-4">
                  <button
                    onClick={() => setDemoStepIdx((i) => Math.max(0, i - 1))}
                    disabled={demoStepIdx === 0}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-40 text-xs font-semibold transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Previous Step
                  </button>
                  <span className="text-xs text-sky-100 tabular-nums">
                    Step {demoStepIdx + 1} of {selected.practicalDemo.steps.length}
                  </span>
                  <button
                    onClick={() => setDemoStepIdx((i) => Math.min(selected.practicalDemo.steps.length - 1, i + 1))}
                    disabled={demoStepIdx >= selected.practicalDemo.steps.length - 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white text-sky-600 hover:bg-sky-50 disabled:opacity-40 text-xs font-bold transition-colors"
                  >
                    Next Step <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </section>

              {/* 8. When to Use This Method */}
              <section className="rounded-2xl bg-sky-50/60 border border-sky-100 p-5 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  8. When to Use This Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-bold text-ink mb-1.5">Ideal For</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.whenToUse.idealFor.map((item) => (
                        <span key={item} className="px-2.5 py-1 rounded-full bg-white border border-sky-200 text-xs font-medium text-sky-800">
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-ink mb-1.5">Best Avoided When</div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.whenToUse.avoidWhen.map((item) => (
                        <span key={item} className="px-2.5 py-1 rounded-full bg-white border border-orange-200 text-xs font-medium text-orange-700">
                          × {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-sky-100 flex flex-wrap gap-6 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-sky-500" /> <strong>Class Size:</strong> {selected.whenToUse.classSize}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-sky-500" /> <strong>Prep Time:</strong> {selected.whenToUse.prepTime}
                  </span>
                </div>
              </section>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-sky-100 flex items-center justify-between shrink-0">
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-white border border-transparent hover:border-sky-200 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => toggleMethodComplete(selected.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all ${
                  completedMethods.includes(selected.id)
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                    : 'bg-sky-500 hover:bg-sky-600 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completedMethods.includes(selected.id) ? 'Completed — Click to Undo' : 'Mark Method Complete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
