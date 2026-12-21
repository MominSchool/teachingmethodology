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
    <header className="no-print sticky top-0 z-40 glass-nav border-b border-sky-200/70 shadow-[0_2px_14px_rgba(13,124,102,0.06)]">
      <div className="max-w-[1460px] mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-2.5">
          {/* Brand Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label='Momin School System "Teaching Methodology"'
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 via-sky-600 to-emerald-700 flex items-center justify-center shadow-glow border border-amber-200/60 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-amber-200" />
            </div>
            <div className={isUrdu ? 'text-right leading-tight' : 'text-left leading-tight'}>
              <div className="font-display font-extrabold text-[13px] sm:text-[14px] tracking-tight text-ink whitespace-nowrap">
                {isUrdu ? (
                  <span>
                    مومن <span className="text-sky-600">اسکول سسٹم</span>
                  </span>
                ) : (
                  <span>
                    Momin <span className="text-sky-600">School System</span>
                  </span>
                )}
              </div>
              <div className="hidden sm:block text-[9.5px] font-bold uppercase tracking-[0.08em] text-amber-700 whitespace-nowrap">
                {t('brandSub')}
              </div>
            </div>
          </button>

          {/* Desktop Navigation — All 9 Sections */}
          <nav
            className="hidden xl:flex items-center gap-0.5 bg-sky-50/90 border border-sky-200/70 rounded-full p-1"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all duration-200 ${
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

          {/* Tablet nav */}
          <nav
            className="hidden lg:flex xl:hidden items-center gap-0.5 bg-sky-50/90 border border-sky-200/70 rounded-full p-1"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold whitespace-nowrap transition-all ${
                    isActive ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-700 hover:text-sky-700 hover:bg-white'
                  }`}
                >
                  {isUrdu ? item.shortUr : item.shortEn}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Toggle + Search + Progress */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Bilingual EN / اردو Toggle */}
            <div
              className="flex items-center bg-amber-50 border border-amber-300/80 rounded-full p-0.5 shadow-sm"
              role="group"
              aria-label="Language Switcher"
            >
              <Languages className="hidden sm:block w-3.5 h-3.5 text-amber-700 mx-1.5" />
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-all ${
                  lang === 'en' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ur')}
                className={`px-2.5 py-1 rounded-full text-[11.5px] font-bold transition-all ${
                  lang === 'ur' ? 'bg-sky-600 text-white shadow-sm' : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                اردو
              </button>
            </div>

            <button
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white border border-sky-200 text-slate-700 hover:border-sky-400 hover:text-sky-700 text-xs font-medium transition-all shadow-sm"
              title="Search (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden sm:inline">{t('search')}</span>
            </button>

            <button
              onClick={() => handleNav('home')}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold tabular-nums hover:bg-sky-100 transition-colors"
              title={t('overallMastery')}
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
        <div className="lg:hidden border-t border-sky-100 bg-[#fffdf9]/95 backdrop-blur-md px-4 py-3 shadow-lg animate-fade-up">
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
