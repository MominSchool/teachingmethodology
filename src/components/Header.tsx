import React, { useState } from 'react';
import { GraduationCap, Menu, X, Search, Sparkles, Languages } from 'lucide-react';
import { NavSection } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';
import { UIKey } from '../data/translations';

export const NAV_ITEMS: { id: NavSection; labelKey: UIKey; shortEn: string; shortUr: string }[] = [
  { id: 'home', labelKey: 'navHome', shortEn: 'Home', shortUr: 'ہوم' },
  { id: 'methods', labelKey: 'navMethods', shortEn: 'Methods', shortUr: 'طریقے' },
  { id: 'skills', labelKey: 'navSkills', shortEn: 'Skills', shortUr: 'مہارتیں' },
  { id: 'management', labelKey: 'navManagement', shortEn: 'Management', shortUr: 'نظم و ضبط' },
  { id: 'planner', labelKey: 'navPlanner', shortEn: 'Planner', shortUr: 'منصوبہ' },
  { id: 'techniques', labelKey: 'navTechniques', shortEn: 'Techniques', shortUr: 'تکنیکیں' },
  { id: 'psychology', labelKey: 'navPsychology', shortEn: 'Psychology', shortUr: 'نفسیات' },
  { id: 'practice', labelKey: 'navPractice', shortEn: 'Practice', shortUr: 'مشق و کوئز' },
  { id: 'resources', labelKey: 'navResources', shortEn: 'Resources', shortUr: 'وسائل' },
];

interface HeaderProps {
  active: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSearch: () => void;
}

export function Header({ active, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { overallCompletionPct } = useProgress();
  const { lang, setLang, isUrdu, t } = useLanguage();

  const handleNav = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full glass-nav border-b border-sky-200/70 shadow-[0_2px_14px_rgba(13,124,102,0.06)]">
      <div className="max-w-[1460px] mx-auto px-2.5 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2 min-w-0">
          {/* Brand Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 shrink-0 group focus:outline-none min-w-0"
            aria-label='Momin School System "Teaching Methodology"'
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-sky-500 via-sky-600 to-emerald-700 flex items-center justify-center shadow-glow border border-amber-200/60 shrink-0 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-amber-200" />
            </div>
            <div className={isUrdu ? 'text-right leading-tight min-w-0' : 'text-left leading-tight min-w-0'}>
              <div className="font-display font-extrabold text-[12px] sm:text-[13.5px] tracking-tight text-ink whitespace-nowrap">
                {isUrdu ? (
                  <span>
                    مومن <span className="text-sky-600">اسکول</span>
                  </span>
                ) : (
                  <span>
                    Momin <span className="text-sky-600 hidden sm:inline">School System</span>
                    <span className="text-sky-600 sm:hidden">School</span>
                  </span>
                )}
              </div>
              <div className="hidden sm:block text-[9.5px] font-bold uppercase tracking-[0.06em] text-amber-700 whitespace-nowrap">
                {t('brandSub')}
              </div>
            </div>
          </button>

          {/* Compact Laptop/Desktop Nav (1024px–1535px) — guaranteed zero overflow */}
          <nav
            className="hidden lg:flex 2xl:hidden items-center gap-0.5 bg-sky-50/90 border border-sky-200/70 rounded-full p-1 min-w-0"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2 xl:px-2.5 py-1.5 rounded-full text-[11px] xl:text-[11.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm shadow-sky-600/30'
                      : 'text-slate-700 hover:text-sky-700 hover:bg-white'
                  }`}
                >
                  {isUrdu ? item.shortUr : item.shortEn}
                </button>
              );
            })}
          </nav>

          {/* Wide-screen Full-Label Nav (1536px+) */}
          <nav
            className="hidden 2xl:flex items-center gap-0.5 bg-sky-50/90 border border-sky-200/70 rounded-full p-1"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-sm shadow-sky-600/30'
                      : 'text-slate-700 hover:text-sky-700 hover:bg-white'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: ALWAYS-VISIBLE Language Toggle + Search + Progress */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Bilingual EN / اردو Toggle */}
            <div
              className="flex items-center bg-amber-50 border border-amber-300 rounded-full p-0.5 shadow-sm shrink-0"
              role="group"
              aria-label="Language Switcher"
            >
              <Languages className="hidden xl:block w-3.5 h-3.5 text-amber-700 mx-1.5" />
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                  lang === 'en' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ur')}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold whitespace-nowrap transition-all ${
                  lang === 'ur' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
                aria-pressed={lang === 'ur'}
              >
                اردو
              </button>
            </div>

            <button
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white border border-sky-200 text-slate-700 hover:border-sky-400 hover:text-sky-700 text-xs font-medium transition-all shadow-sm shrink-0"
              title="Search (Ctrl+K)"
              aria-label={t('search')}
            >
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden xl:inline">{t('search')}</span>
            </button>

            <button
              onClick={() => handleNav('home')}
              className="hidden xl:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold tabular-nums hover:bg-sky-100 transition-colors shrink-0"
              title={t('overallMastery')}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{overallCompletionPct}%</span>
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors shrink-0"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sky-100 bg-[#fffdf9]/95 backdrop-blur-md px-4 py-3 shadow-lg animate-fade-up">
          <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-amber-200/60">
            <span className="text-xs font-bold text-amber-900">
              {isUrdu ? 'زبان منتخب کریں:' : 'Choose Language:'}
            </span>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-300 rounded-full p-0.5">
              <button
                type="button"
                onClick={() => { setLang('en'); setMobileOpen(false); }}
                className={`px-3 py-1 rounded-full text-xs font-bold ${lang === 'en' ? 'bg-sky-600 text-white' : 'text-amber-900'}`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => { setLang('ur'); setMobileOpen(false); }}
                className={`px-3 py-1 rounded-full text-xs font-bold ${lang === 'ur' ? 'bg-sky-600 text-white' : 'text-amber-900'}`}
              >
                اردو (Urdu)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isUrdu ? 'text-right' : 'text-left'
                  } ${
                    isActive ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-sky-100 flex items-center justify-between text-xs text-slate-600">
            <span className="font-medium">{t('overallMastery')}</span>
            <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-700 font-bold tabular-nums">
              {overallCompletionPct}% {t('complete')}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
