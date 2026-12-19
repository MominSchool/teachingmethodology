import React, { useState } from 'react';
import { GraduationCap, Menu, X, Search, Sparkles } from 'lucide-react';
import { NavSection } from '../types';
import { useProgress } from '../context/ProgressContext';

export const NAV_ITEMS: { id: NavSection; label: string; shortLabel?: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'methods', label: 'Teaching Methods', shortLabel: 'Methods' },
  { id: 'skills', label: 'Teaching Skills', shortLabel: 'Skills' },
  { id: 'management', label: 'Classroom Management', shortLabel: 'Management' },
  { id: 'planner', label: 'Lesson Planner', shortLabel: 'Planner' },
  { id: 'techniques', label: 'Smart Techniques', shortLabel: 'Techniques' },
  { id: 'psychology', label: 'Student Psychology', shortLabel: 'Psychology' },
  { id: 'practice', label: 'Practice & Quiz', shortLabel: 'Practice' },
  { id: 'resources', label: 'Resources' },
];

interface HeaderProps {
  active: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
}

export function Header({ active, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { overallCompletionPct } = useProgress();

  const handleNav = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 glass-nav border-b border-sky-100/90 shadow-[0_1px_12px_rgba(14,165,233,0.06)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="Momin School System – Art of Teaching Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 via-sky-500 to-cyan-500 flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="text-left leading-tight">
              <div className="font-display font-extrabold text-[13.5px] sm:text-[14px] tracking-tight text-ink whitespace-nowrap">
                Momin <span className="text-sky-500">School System</span>
              </div>
              <div className="hidden sm:block text-[9.5px] font-semibold uppercase tracking-[0.12em] text-sky-600/80 whitespace-nowrap">
                Art of Teaching
              </div>
            </div>
          </button>

          {/* Desktop Navigation — Exact 9 Links */}
          <nav className="hidden xl:flex items-center gap-0.5 bg-sky-50/75 border border-sky-100 rounded-full p-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm shadow-sky-400/40'
                      : 'text-slate-600 hover:text-sky-700 hover:bg-white/90'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Compact tablet nav (lg..xl) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-0.5 bg-sky-50/75 border border-sky-100 rounded-full p-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-sky-700 hover:bg-white'
                  }`}
                >
                  {item.shortLabel || item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-sky-200/80 text-slate-600 hover:border-sky-400 hover:text-sky-700 text-xs font-medium transition-all shadow-sm"
              title="Quick Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-sky-500" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              onClick={() => handleNav('home')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-700 text-xs font-bold tabular-nums hover:bg-sky-100 transition-colors"
              title="Overall Teacher Mastery Progress"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{overallCompletionPct}%</span>
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sky-100 bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg animate-fade-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-sky-100 flex items-center justify-between text-xs text-slate-600">
            <span className="font-medium">Overall mastery progress</span>
            <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 font-bold tabular-nums">
              {overallCompletionPct}% complete
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
