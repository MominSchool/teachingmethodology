import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Bookmark,
  FileText,
  Printer,
  X,
  CheckSquare,
  Square,
  ArrowUpRight,
  FolderOpen,
} from 'lucide-react';
import { TEACHER_RESOURCES } from '../data/resources';
import { ResourceCategory, TeacherResource, LessonPlan } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';
import { URDU_RESOURCES, URDU_RESOURCE_CATEGORIES } from '../data/urduContent';

const CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'Sample Lesson Plans',
  'Classroom Activities',
  'Teaching Checklists',
  'Worksheets',
  'Observation Forms',
  'Teaching Tips',
  'PD Guides',
];

interface ResourcesPageProps {
  initialSelectedId?: string;
  onOpenTemplate: (template: Omit<LessonPlan, 'id' | 'updatedAt'>) => void;
}

export function ResourcesPage({ initialSelectedId, onOpenTemplate }: ResourcesPageProps) {
  const { bookmarkedResources, toggleResourceBookmark } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [category, setCategory] = useState<'All' | ResourceCategory>('All');
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [selected, setSelected] = useState<TeacherResource | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSelectedId) {
      const found = TEACHER_RESOURCES.find((r) => r.id === initialSelectedId);
      if (found) setSelected(found);
    }
  }, [initialSelectedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHER_RESOURCES.filter((r) => {
      if (category !== 'All' && r.category !== category) return false;
      if (onlySaved && !bookmarkedResources.includes(r.id)) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [category, query, onlySaved, bookmarkedResources]);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner with New Library & Achievement Illustration */}
      <div className="no-print bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-amber-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            <FolderOpen className="w-3.5 h-3.5" /> {isUrdu ? 'تیار شدہ وسائل · 7 زمرے' : 'Ready-to-Use Toolkit · 7 Resource Categories'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('resourcesTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {t('resourcesDesc')}
          </p>
          <span className="inline-block text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 tabular-nums">
            {TEACHER_RESOURCES.length} {isUrdu ? 'مکمل کٹس' : 'Curated Kits'}
          </span>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200/70 shadow-sm bg-white max-h-52">
          <img
            src="./images/quiz-library.jpg"
            alt="Sunlit library shelf with golden award badge and teacher checklist"
            className="w-full h-52 object-cover"
          />
        </div>
      </div>

      {/* Category Chips & Search */}
      <div className="no-print space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                category === cat
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-sky-100 hover:border-sky-300'
              }`}
            >
              {isUrdu ? URDU_RESOURCE_CATEGORIES[cat] || cat : cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className={`w-4 h-4 text-sky-400 absolute top-1/2 -translate-y-1/2 ${isUrdu ? 'right-3.5' : 'left-3.5'}`} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isUrdu ? 'ورک شیٹس، چیک لسٹیں، منصوبے تلاش کریں…' : 'Search worksheets, checklists, plans…'}
              className={`w-full py-2 rounded-full bg-white border border-sky-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300 ${isUrdu ? 'pr-9 pl-3' : 'pl-9 pr-3'}`}
            />
          </div>
          <button
            onClick={() => setOnlySaved((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border ${
              onlySaved
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-sky-200 text-slate-600 hover:bg-sky-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlySaved ? 'fill-amber-400 text-amber-500' : ''}`} />
            {isUrdu ? 'محفوظ شدہ' : 'Bookmarked'} ({bookmarkedResources.length})
          </button>
        </div>
      </div>

      {/* Resource Cards */}
      <div className="no-print grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((res) => {
          const isSaved = bookmarkedResources.includes(res.id);
          const urRes = isUrdu ? URDU_RESOURCES[res.id] : null;
          return (
            <div
              key={res.id}
              className="bg-white border border-sky-100 hover:border-sky-300 rounded-3xl p-6 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700">
                    {urRes ? urRes.category : res.category}
                  </span>
                  <button
                    onClick={() => toggleResourceBookmark(res.id)}
                    className="p-1.5 rounded-full hover:bg-sky-50 text-slate-400"
                    title="Bookmark resource"
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-500' : ''}`} />
                  </button>
                </div>
                <h2 className="font-display font-bold text-lg text-ink leading-snug mb-1.5">
                  {urRes ? urRes.title : res.title}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{urRes ? urRes.summary : res.summary}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {res.highlights.map((h) => (
                    <span key={h} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-100">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-sky-50 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 font-medium">{urRes ? urRes.gradeBand : res.gradeBand}</span>
                <div className="flex items-center gap-1.5">
                  {res.linkedTemplate && (
                    <button
                      onClick={() => onOpenTemplate(res.linkedTemplate!)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold transition-colors"
                    >
                      {isUrdu ? 'ترمیم' : 'Edit'} <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    onClick={() => setSelected(res)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-bold transition-colors"
                  >
                    <FileText className="w-3 h-3" /> {isUrdu ? 'کھولیں' : 'Open'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resource Viewer / Printable Modal */}
      {selected && (() => {
        const urSel = isUrdu ? URDU_RESOURCES[selected.id] : null;
        return (
          <div
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="print-only-area w-full max-w-2xl max-h-[90vh] bg-white rounded-[2rem] shadow-2xl border border-sky-100 overflow-hidden flex flex-col animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-5 bg-sky-50 border-b border-sky-100 flex items-start justify-between gap-4 shrink-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white text-sky-700 border border-sky-200">
                      {urSel ? urSel.category : selected.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      {urSel ? `${urSel.format} · ${urSel.gradeBand}` : `${selected.format} · ${selected.gradeBand}`}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-ink">{urSel ? urSel.title : selected.title}</h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="no-print p-2 rounded-full bg-white border border-sky-100 text-slate-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
                <p className="text-sm text-slate-600 leading-relaxed">{urSel ? urSel.summary : selected.summary}</p>
                {selected.contentSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-2.5">
                    <h4 className="font-display font-bold text-sm text-ink border-b border-sky-100 pb-1">
                      {sec.heading}
                    </h4>
                    {sec.checklist ? (
                      <div className="space-y-2">
                        {sec.body.map((item, iIdx) => {
                          const key = `${selected.id}-${sIdx}-${iIdx}`;
                          const done = !!checkedItems[key];
                          return (
                            <button
                              key={key}
                              onClick={() => toggleCheck(key)}
                              className={`w-full text-left flex items-start gap-2.5 p-3 rounded-xl border text-sm transition-all ${
                                done ? 'bg-emerald-50 border-emerald-200 text-emerald-900 line-through opacity-85' : 'bg-slate-50 border-slate-100 text-slate-700 hover:border-sky-200'
                              }`}
                            >
                              {done ? (
                                <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <Square className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                              )}
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                        {sec.body.map((line, iIdx) => (
                          <p key={iIdx} className="bg-sky-50/40 rounded-xl px-4 py-2.5 border border-sky-100/70">
                            {line}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="no-print px-6 py-4 bg-slate-50 border-t border-sky-100 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink hover:bg-sky-900 text-white text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5" /> {isUrdu ? 'وسائل پرنٹ کریں' : 'Print Resource'}
                </button>
                <div className="flex items-center gap-2">
                  {selected.linkedTemplate && (
                    <button
                      onClick={() => {
                        const tpl = selected.linkedTemplate!;
                        setSelected(null);
                        onOpenTemplate(tpl);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
                    >
                      {isUrdu ? 'لیسن اسٹوڈیو میں کھولیں' : 'Open in Lesson Studio'} <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setSelected(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-white border border-sky-200"
                  >
                    {t('close')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
