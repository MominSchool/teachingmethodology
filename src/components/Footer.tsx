import React, { useState } from 'react';
import { GraduationCap, Heart, Mail, CheckCircle2 } from 'lucide-react';
import { NavSection } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useLanguage } from '../context/LanguageContext';

export function Footer({ onNavigate }: { onNavigate: (s: NavSection) => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useProgress();
  const { t, isUrdu } = useLanguage();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast(isUrdu ? 'براہ کرم درست ای میل درج کریں' : 'Please enter a valid email address', 'info');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast(isUrdu ? 'ہفتہ وار پیغام سبسکرائب ہو گیا!' : 'Weekly Teaching Tip digest subscribed!', 'success');
  };

  return (
    <footer className="no-print mt-20 border-t border-sky-200/70 bg-gradient-to-b from-[#fffdf9] to-sky-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-700 flex items-center justify-center shadow-sm border border-amber-200/70">
                <GraduationCap className="w-5 h-5 text-amber-200" />
              </div>
              <div>
                <div className="font-display font-extrabold text-base text-ink leading-none">
                  {t('brandPrimary')}
                </div>
                <div className="text-[11px] font-bold text-amber-700 mt-1">{t('brandSub')}</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{t('footerDesc')}</p>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 bg-sky-100/90 px-3 py-1.5 rounded-full">
              <Heart className="w-3.5 h-3.5 text-amber-600" />{' '}
              {isUrdu ? 'اساتذہ کے لیے تیار کردہ' : 'Built for educators worldwide'}
            </div>
          </div>

          {/* Core Curriculum */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">{t('coreTraining')}</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'methods' as NavSection, label: t('navMethods') },
                { id: 'skills' as NavSection, label: t('navSkills') },
                { id: 'management' as NavSection, label: t('navManagement') },
                { id: 'psychology' as NavSection, label: t('navPsychology') },
              ].map((l) => (
                <li key={l.id}>
                  <button onClick={() => onNavigate(l.id)} className="hover:text-sky-600 transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice & Studio */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">{t('toolsLibrary')}</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'planner' as NavSection, label: t('navPlanner') },
                { id: 'techniques' as NavSection, label: t('navTechniques') },
                { id: 'practice' as NavSection, label: t('navPractice') },
                { id: 'resources' as NavSection, label: t('navResources') },
              ].map((l) => (
                <li key={l.id}>
                  <button onClick={() => onNavigate(l.id)} className="hover:text-sky-600 transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly Tip Newsletter */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">{t('weeklyTipHeading')}</h4>
            <p className="text-sm text-slate-600 mb-3">
              {isUrdu
                ? 'ہر اتوار ایک مختصر اور عملی تدریسی مشورہ حاصل کریں۔'
                : 'One 2-minute practical strategy every Sunday night—saved locally in this preview.'}
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {isUrdu ? 'آپ کامیابی سے شامل ہو گئے!' : 'You’re subscribed! Keep teaching brilliantly.'}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className={`w-4 h-4 text-sky-500 absolute top-1/2 -translate-y-1/2 ${isUrdu ? 'right-3.5' : 'left-3.5'}`} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@mominschool.org"
                    className={`w-full py-2.5 rounded-xl bg-white border border-sky-200 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                      isUrdu ? 'pr-10 pl-3' : 'pl-10 pr-3'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  {t('weeklyTipBtn')}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-sky-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} {t('footerRights')}</p>
          <p className="font-semibold text-amber-700">
            {isUrdu ? 'انگریزی و اردو دو لسانی پلیٹ فارم' : 'English & اردو Bilingual Institute'}
          </p>
        </div>
      </div>
    </footer>
  );
}
