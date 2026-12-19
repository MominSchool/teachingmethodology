import React, { useState } from 'react';
import { GraduationCap, Heart, Mail, CheckCircle2 } from 'lucide-react';
import { NavSection } from '../types';
import { useProgress } from '../context/ProgressContext';

export function Footer({ onNavigate }: { onNavigate: (s: NavSection) => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useProgress();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Weekly Teaching Tip digest subscribed!', 'success');
  };

  return (
    <footer className="no-print mt-20 border-t border-sky-100 bg-gradient-to-b from-white to-sky-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center shadow-sm">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-extrabold text-base text-ink leading-none">
                  Momin <span className="text-sky-500">School System</span>
                </div>
                <div className="text-[11px] font-medium text-sky-600 mt-0.5">Art of Teaching</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              A practical, modern educator training institute helping teachers everywhere lead calmer,
              brighter, unforgettable classrooms.
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 bg-sky-100/80 px-3 py-1.5 rounded-full">
              <Heart className="w-3.5 h-3.5 text-sky-600" /> Built for educators worldwide
            </div>
          </div>

          {/* Core Curriculum */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">Core Training</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'methods' as NavSection, label: '12 Teaching Methods' },
                { id: 'skills' as NavSection, label: 'Interactive Teaching Skills' },
                { id: 'management' as NavSection, label: 'Classroom Management' },
                { id: 'psychology' as NavSection, label: 'Student Psychology' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => onNavigate(l.id)}
                    className="hover:text-sky-600 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice & Studio */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">Tools & Library</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {[
                { id: 'planner' as NavSection, label: 'Lesson Planning Studio' },
                { id: 'techniques' as NavSection, label: 'Smart Teaching Techniques' },
                { id: 'practice' as NavSection, label: 'Classroom Simulations & Quiz' },
                { id: 'resources' as NavSection, label: 'Teacher Resource Library' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => onNavigate(l.id)}
                    className="hover:text-sky-600 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Weekly Tip Newsletter */}
          <div>
            <h4 className="font-display font-bold text-sm text-ink mb-4">Weekly Teaching Tip</h4>
            <p className="text-sm text-slate-600 mb-3">
              One 2-minute practical strategy every Sunday night—saved locally in this preview demo.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                You’re subscribed! Keep teaching brilliantly.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="teacher@school.org"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-sky-200 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  Send Me Tips
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Momin School System – Art of Teaching. All progress & lesson plans save locally in your browser.</p>
          <p>Professional Teacher Development Platform</p>
        </div>
      </div>
    </footer>
  );
}
