import React, { useState, useEffect } from 'react';
import {
  Plus,
  Save,
  Printer,
  Trash2,
  Copy,
  Eye,
  Edit3,
  Download,
  Clock,
  FileText,
  Sparkles,
  CheckCircle2,
  Search,
} from 'lucide-react';
import { LessonPlan } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';
import { URDU_PLANNER_LABELS } from '../data/urduContent';

const BLOOM_CHIPS = ['Identify', 'Explain', 'Compare', 'Demonstrate', 'Design', 'Evaluate', 'Apply', 'Analyze'];

function makeEmptyPlan(): LessonPlan {
  return {
    id: `plan-${Date.now()}`,
    title: '',
    subject: '',
    gradeLevel: '',
    topic: '',
    durationMinutes: 45,
    introMinutes: 8,
    activityMinutes: 27,
    assessMinutes: 10,
    objectives: '',
    materials: '',
    introduction: '',
    activities: '',
    assessment: '',
    homework: '',
    updatedAt: new Date().toISOString(),
  };
}

interface LessonPlannerPageProps {
  incomingTemplate?: Omit<LessonPlan, 'id' | 'updatedAt'> | null;
  onClearIncoming?: () => void;
}

export function LessonPlannerPage({ incomingTemplate, onClearIncoming }: LessonPlannerPageProps) {
  const { lessonPlans, addOrUpdatePlan, deletePlan, showToast } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [draft, setDraft] = useState<LessonPlan>(() => lessonPlans[0] || makeEmptyPlan());
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [searchPlans, setSearchPlans] = useState('');

  useEffect(() => {
    if (incomingTemplate) {
      const fresh: LessonPlan = {
        ...incomingTemplate,
        id: `plan-${Date.now()}`,
        updatedAt: new Date().toISOString(),
      };
      setDraft(fresh);
      setMode('edit');
      showToast('Template loaded into Studio — click Save Plan when ready!', 'info');
      onClearIncoming?.();
    }
  }, [incomingTemplate, onClearIncoming, showToast]);

  const filteredPlans = lessonPlans.filter((p) => {
    const q = searchPlans.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.subject.toLowerCase().includes(q) ||
      p.topic.toLowerCase().includes(q) ||
      p.gradeLevel.toLowerCase().includes(q)
    );
  });

  const handleSave = () => {
    if (!draft.subject.trim() && !draft.topic.trim()) {
      showToast('Please enter at least a Subject or Topic before saving', 'info');
      return;
    }
    const cleanTitle = draft.title.trim() || `${draft.topic || draft.subject} Lesson Plan`;
    const toSave: LessonPlan = {
      ...draft,
      title: cleanTitle,
      updatedAt: new Date().toISOString(),
    };
    setDraft(toSave);
    addOrUpdatePlan(toSave);
  };

  const handleNew = () => {
    setDraft(makeEmptyPlan());
    setMode('edit');
    showToast('Blank lesson blueprint ready', 'info');
  };

  const handleDuplicate = (plan: LessonPlan) => {
    const copy: LessonPlan = {
      ...plan,
      id: `plan-${Date.now()}`,
      title: `${plan.title} (Copy)`,
      updatedAt: new Date().toISOString(),
    };
    addOrUpdatePlan(copy);
    setDraft(copy);
  };

  const handleDownload = () => {
    const text = [
      `MOMIN SCHOOL SYSTEM "TEACHING METHODOLOGY" | LESSON PLAN`,
      `====================================`,
      `Title: ${draft.title || draft.topic || 'Untitled'}`,
      `Subject: ${draft.subject}   |   Class/Grade: ${draft.gradeLevel}   |   Duration: ${draft.durationMinutes} min`,
      `Topic: ${draft.topic}`,
      ``,
      `LEARNING OBJECTIVES:\n${draft.objectives}`,
      ``,
      `TEACHING MATERIALS:\n${draft.materials}`,
      ``,
      `INTRODUCTION / HOOK (${draft.introMinutes || 8} min):\n${draft.introduction}`,
      ``,
      `TEACHING ACTIVITIES (${draft.activityMinutes || 27} min):\n${draft.activities}`,
      ``,
      `ASSESSMENT (${draft.assessMinutes || 10} min):\n${draft.assessment}`,
      ``,
      `HOMEWORK / EXTENSION:\n${draft.homework}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(draft.title || draft.topic || 'lesson-plan').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Lesson plan downloaded as text file', 'success');
  };

  const insertObjectiveVerb = (verb: string) => {
    const prefix = draft.objectives.trim() ? `${draft.objectives.trim()}\n• ${verb} ` : `• ${verb} `;
    setDraft((prev) => ({ ...prev, objectives: prefix }));
  };

  const totalDur = Math.max(15, Number(draft.durationMinutes) || 45);
  const introMin = Math.round(totalDur * 0.18);
  const actMin = Math.round(totalDur * 0.6);
  const assessMin = Math.max(3, totalDur - introMin - actMin);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header with New Lesson Planning Illustration (Hidden on Print) */}
      <div className="no-print bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-amber-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            <FileText className="w-3.5 h-3.5" /> {isUrdu ? 'آپ کے براؤزر میں محفوظ' : 'Saved Locally in Your Browser'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('plannerTitle')}
          </h1>
          <p className="text-sm text-slate-600">{t('plannerDesc')}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={handleNew}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-sky-200 hover:bg-sky-50 text-sky-700 text-xs font-bold transition-colors"
            >
              <Plus className="w-4 h-4" /> {t('newPlan')}
            </button>
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Save className="w-4 h-4" /> {t('savePlan')}
            </button>
            <button
              onClick={() => {
                setMode('preview');
                setTimeout(() => window.print(), 120);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-ink hover:bg-sky-800 text-white text-xs font-bold transition-colors"
            >
              <Printer className="w-4 h-4" /> {t('print')}
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200/70 shadow-sm bg-white max-h-52">
          <img
            src="./images/lesson-planning.jpg"
            alt="Organized educator lesson planner desk with hourglass and notes"
            className="w-full h-52 object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Saved Plans Sidebar */}
        <aside className="no-print lg:col-span-3 bg-white border border-sky-100 rounded-3xl p-4 shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-sm text-ink">{isUrdu ? URDU_PLANNER_LABELS.savedPlans : 'Saved Plans'} ({lessonPlans.length})</h2>
          </div>
          <div className="relative">
            <Search className={`w-3.5 h-3.5 text-sky-400 absolute top-1/2 -translate-y-1/2 ${isUrdu ? 'right-3' : 'left-3'}`} />
            <input
              value={searchPlans}
              onChange={(e) => setSearchPlans(e.target.value)}
              placeholder={isUrdu ? URDU_PLANNER_LABELS.searchSaved : 'Search saved…'}
              className={`w-full py-1.5 rounded-xl bg-sky-50/60 border border-sky-100 text-xs focus:outline-none focus:ring-2 focus:ring-sky-300 ${isUrdu ? 'pr-8 pl-2.5' : 'pl-8 pr-2.5'}`}
            />
          </div>
          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredPlans.length === 0 ? (
              <div className="text-xs text-slate-400 text-center py-8">No saved plans yet.</div>
            ) : (
              filteredPlans.map((p) => {
                const isSelected = draft.id === p.id;
                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl border p-3 transition-all ${
                      isSelected
                        ? 'bg-sky-50 border-sky-400 shadow-sm'
                        : 'bg-white border-sky-100 hover:border-sky-300'
                    }`}
                  >
                    <button
                      onClick={() => setDraft(p)}
                      className="w-full text-left"
                    >
                      <div className="font-bold text-xs text-ink line-clamp-2">{p.title || p.topic || 'Untitled Plan'}</div>
                      <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5">
                        <span className="text-sky-600 font-semibold">{p.subject || 'Subject'}</span>
                        <span>·</span>
                        <span>{p.gradeLevel || 'Grade'}</span>
                      </div>
                    </button>
                    <div className="mt-2 pt-2 border-t border-sky-100/80 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3 h-3" /> {p.durationMinutes}m
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleDuplicate(p)}
                          className="p-1 rounded-lg hover:bg-sky-100 hover:text-sky-700"
                          title="Duplicate plan"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => {
                            deletePlan(p.id);
                            if (draft.id === p.id) setDraft(makeEmptyPlan());
                          }}
                          className="p-1 rounded-lg hover:bg-orange-100 hover:text-orange-600"
                          title="Delete plan"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Main Studio Editor / Preview */}
        <div className="lg:col-span-9 space-y-4">
          {/* Edit / Preview Switcher */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white border border-sky-100 rounded-2xl px-4 py-2.5 shadow-sm">
            <div className="flex bg-sky-50 rounded-xl p-1 gap-1">
              <button
                onClick={() => setMode('edit')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  mode === 'edit' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" /> {isUrdu ? URDU_PLANNER_LABELS.editBlueprint : 'Edit Blueprint'}
              </button>
              <button
                onClick={() => setMode('preview')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  mode === 'preview' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> {isUrdu ? URDU_PLANNER_LABELS.livePreview : 'Live Preview Sheet'}
              </button>
            </div>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> {isUrdu ? URDU_PLANNER_LABELS.exportTxt : 'Export .txt'}
            </button>
          </div>

          {mode === 'edit' ? (
            <div className="no-print bg-white border border-sky-100 rounded-3xl p-6 sm:p-7 shadow-soft space-y-5">
              {/* Visual Timing Allocation Bar */}
              <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-sky-800 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Suggested Pacing Breakdown ({totalDur} min)
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    Hook {introMin}m · Active {actMin}m · Close {assessMin}m
                  </span>
                </div>
                <div className="h-3 rounded-full overflow-hidden flex gap-0.5 bg-white p-0.5">
                  <div className="bg-amber-400 rounded-l-full" style={{ width: '18%' }} title="Introduction / Hook" />
                  <div className="bg-sky-500" style={{ width: '60%' }} title="Teaching Activities" />
                  <div className="bg-emerald-500 rounded-r-full" style={{ width: '22%' }} title="Assessment & Closure" />
                </div>
              </div>

              {/* Plan Title */}
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.title : 'Lesson Plan Title'}</label>
                <input
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder={isUrdu ? 'مثال: کسرِ عام کی دلچسپ تفہیم' : 'e.g., Fractions Through Pizza & Real-Life Sharing'}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>

              {/* Subject, Grade, Topic, Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.subject : 'Subject *'}</label>
                  <input
                    value={draft.subject}
                    onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                    placeholder="Mathematics"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.grade : 'Class / Grade *'}</label>
                  <input
                    value={draft.gradeLevel}
                    onChange={(e) => setDraft({ ...draft, gradeLevel: e.target.value })}
                    placeholder="Grade 6"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.topic : 'Topic *'}</label>
                  <input
                    value={draft.topic}
                    onChange={(e) => setDraft({ ...draft, topic: e.target.value })}
                    placeholder="Equivalent Fractions"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.duration : 'Lesson Duration (min)'}</label>
                  <input
                    type="number"
                    min={15}
                    max={180}
                    value={draft.durationMinutes}
                    onChange={(e) => setDraft({ ...draft, durationMinutes: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
              </div>

              {/* Learning Objectives + Bloom Verb Chips */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-bold text-ink">{isUrdu ? URDU_PLANNER_LABELS.objectives : 'Learning Objectives'}</label>
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="text-[10px] font-semibold text-slate-400 mr-1 flex items-center gap-0.5">
                      <Sparkles className="w-3 h-3 text-amber-500" /> {isUrdu ? URDU_PLANNER_LABELS.quickVerbs : 'Quick Verbs:'}
                    </span>
                    {BLOOM_CHIPS.map((verb) => (
                      <button
                        key={verb}
                        type="button"
                        onClick={() => insertObjectiveVerb(verb)}
                        className="px-2 py-0.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-[10px] font-bold transition-colors"
                      >
                        + {verb}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={draft.objectives}
                  onChange={(e) => setDraft({ ...draft, objectives: e.target.value })}
                  placeholder="By the end of this lesson, students will be able to…"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-sky-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>

              {/* Teaching Materials */}
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.materials : 'Teaching Materials'}</label>
                <textarea
                  rows={2}
                  value={draft.materials}
                  onChange={(e) => setDraft({ ...draft, materials: e.target.value })}
                  placeholder="Whiteboard markers, fraction paper cutouts, projector visual, exit slips…"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/60 border border-sky-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-300"
                />
              </div>

              {/* Introduction & Teaching Activities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    {isUrdu ? URDU_PLANNER_LABELS.introduction : 'Introduction / Hook'} <span className="font-normal text-amber-600">(~{introMin} min)</span>
                  </label>
                  <textarea
                    rows={4}
                    value={draft.introduction}
                    onChange={(e) => setDraft({ ...draft, introduction: e.target.value })}
                    placeholder="Mystery question, real-life photo, warm-up poll…"
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/30 border border-amber-200/80 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    {isUrdu ? URDU_PLANNER_LABELS.activities : 'Teaching Activities'} <span className="font-normal text-sky-600">(~{actMin} min)</span>
                  </label>
                  <textarea
                    rows={4}
                    value={draft.activities}
                    onChange={(e) => setDraft({ ...draft, activities: e.target.value })}
                    placeholder="1. Guided demo… 2. Pair/group exploration… 3. Share-out…"
                    className="w-full px-4 py-3 rounded-xl bg-sky-50/30 border border-sky-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
              </div>

              {/* Assessment & Homework */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    {isUrdu ? URDU_PLANNER_LABELS.assessment : 'Assessment & Closure'} <span className="font-normal text-emerald-600">(~{assessMin} min)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={draft.assessment}
                    onChange={(e) => setDraft({ ...draft, assessment: e.target.value })}
                    placeholder="3-2-1 exit ticket, whiteboard flash, quick verbal check…"
                    className="w-full px-4 py-3 rounded-xl bg-emerald-50/30 border border-emerald-200/80 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">{isUrdu ? URDU_PLANNER_LABELS.homework : 'Homework / Extension'}</label>
                  <textarea
                    rows={3}
                    value={draft.homework}
                    onChange={(e) => setDraft({ ...draft, homework: e.target.value })}
                    placeholder="Short real-world reflection, practice problems, or family prompt…"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-sky-200 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-sky-100">
                <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Auto-saved privately on this device when you click Save Plan
                </span>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold shadow-sm transition-colors"
                >
                  <Save className="w-4 h-4" /> Save Lesson Plan
                </button>
              </div>
            </div>
          ) : (
            /* PRINTABLE LIVE PREVIEW SHEET */
            <div className="print-only-area bg-white border border-sky-200 rounded-3xl p-8 sm:p-10 shadow-card space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-sky-500 pb-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.12em] text-sky-600 mb-1">
                    {isUrdu ? 'مومن اسکول سسٹم «طریقۂ تدریس»' : 'Momin School System "Teaching Methodology"'}
                  </div>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                    {draft.title || draft.topic || 'Untitled Lesson Plan'}
                  </h2>
                </div>
                <div className="bg-sky-50 border border-sky-200 rounded-2xl px-4 py-2.5 text-xs space-y-0.5 tabular-nums">
                  <div><strong>Subject:</strong> {draft.subject || '—'}</div>
                  <div><strong>Grade:</strong> {draft.gradeLevel || '—'}</div>
                  <div><strong>Duration:</strong> {draft.durationMinutes} minutes</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-sky-50/60 border border-sky-100 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-1">Topic</div>
                  <div className="text-sm font-semibold text-ink">{draft.topic || '—'}</div>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">Teaching Materials</div>
                  <div className="text-sm text-slate-700 whitespace-pre-line">{draft.materials || '—'}</div>
                </div>
              </div>

              <div className="space-y-5 text-sm leading-relaxed">
                {[
                  { title: 'Learning Objectives', body: draft.objectives, border: 'border-sky-400' },
                  { title: `Introduction / Hook (~${introMin} min)`, body: draft.introduction, border: 'border-amber-400' },
                  { title: `Core Teaching Activities (~${actMin} min)`, body: draft.activities, border: 'border-indigo-400' },
                  { title: `Assessment & Closure (~${assessMin} min)`, body: draft.assessment, border: 'border-emerald-400' },
                  { title: 'Homework / Extension', body: draft.homework, border: 'border-slate-300' },
                ].map((sec) => (
                  <div key={sec.title} className={`pl-4 border-l-4 ${sec.border} print-page-break`}>
                    <h3 className="font-display font-bold text-ink text-sm mb-1">{sec.title}</h3>
                    <p className="text-slate-700 whitespace-pre-line">{sec.body || 'Not filled yet.'}</p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-sky-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>{isUrdu ? 'مومن اسکول سسٹم «طریقۂ تدریس» سے تیار کردہ' : 'Generated with Momin School System "Teaching Methodology"'}</span>
                <span>Last updated: {new Date(draft.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
