import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, BookOpen, Wrench, Shield, Lightbulb, Heart, PlayCircle, FileText } from 'lucide-react';
import { NavSection } from '../types';
import { TEACHING_METHODS } from '../data/teachingMethods';
import { TEACHING_SKILLS } from '../data/teachingSkills';
import { CLASSROOM_MANAGEMENT_TOPICS } from '../data/classroomManagement';
import { SMART_TECHNIQUES } from '../data/smartTechniques';
import { PSYCHOLOGY_TOPICS } from '../data/studentPsychology';
import { SIMULATION_EXERCISES } from '../data/practiceAndQuiz';
import { TEACHER_RESOURCES } from '../data/resources';
import { useLanguage } from '../context/LanguageContext';

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  section: NavSection;
  badge: string;
  icon: React.ReactNode;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onJump: (section: NavSection, itemId?: string) => void;
}

export function SearchModal({ open, onClose, onJump }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const index = useMemo<SearchResult[]>(() => {
    return [
      ...TEACHING_METHODS.map((m) => ({
        id: m.id,
        title: m.title,
        subtitle: m.shortTagline,
        section: 'methods' as NavSection,
        badge: 'Method',
        icon: <BookOpen className="w-4 h-4 text-sky-500" />,
      })),
      ...TEACHING_SKILLS.map((s) => ({
        id: s.id,
        title: s.title,
        subtitle: s.summary,
        section: 'skills' as NavSection,
        badge: 'Skill',
        icon: <Wrench className="w-4 h-4 text-indigo-500" />,
      })),
      ...CLASSROOM_MANAGEMENT_TOPICS.map((c) => ({
        id: c.id,
        title: c.title,
        subtitle: c.summary,
        section: 'management' as NavSection,
        badge: 'Management',
        icon: <Shield className="w-4 h-4 text-emerald-500" />,
      })),
      ...SMART_TECHNIQUES.map((t) => ({
        id: t.id,
        title: t.title,
        subtitle: `${t.category} · ${t.summary}`,
        section: 'techniques' as NavSection,
        badge: 'Technique',
        icon: <Lightbulb className="w-4 h-4 text-amber-500" />,
      })),
      ...PSYCHOLOGY_TOPICS.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.summary,
        section: 'psychology' as NavSection,
        badge: 'Psychology',
        icon: <Heart className="w-4 h-4 text-rose-500" />,
      })),
      ...SIMULATION_EXERCISES.map((s) => ({
        id: s.id,
        title: s.title,
        subtitle: s.situation.slice(0, 110) + '…',
        section: 'practice' as NavSection,
        badge: 'Simulation',
        icon: <PlayCircle className="w-4 h-4 text-sky-600" />,
      })),
      ...TEACHER_RESOURCES.map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.summary,
        section: 'resources' as NavSection,
        badge: 'Resource',
        icon: <FileText className="w-4 h-4 text-teal-600" />,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [index, query]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-sky-100 bg-sky-50/40">
          <Search className="w-5 h-5 text-sky-500 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-transparent text-ink placeholder:text-slate-400 text-[15px] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-ink hover:bg-sky-100 transition-colors"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No matches found for “<span className="font-semibold text-ink">{query}</span>”. Try “inquiry”, “noisy”, “feedback”, or “fractions”.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.section}-${item.id}`}
                onClick={() => {
                  onJump(item.section, item.id);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-sky-50 transition-colors text-left group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-white">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-ink truncate group-hover:text-sky-700">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{item.subtitle}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {item.badge}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 bg-slate-50/80 border-t border-sky-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>{index.length} lessons, techniques, simulations & templates indexed</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
