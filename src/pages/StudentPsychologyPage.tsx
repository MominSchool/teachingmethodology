import React, { useState, useEffect } from 'react';
import {
  Heart,
  CheckCircle2,
  Waves,
  RefreshCw,
  Eye,
  Sparkles,
  MessageCircle,
  Ban,
} from 'lucide-react';
import { PSYCHOLOGY_TOPICS, BEHAVIOR_ICEBERG_ITEMS, MINDSET_FLIPS } from '../data/studentPsychology';
import { useProgress } from '../context/ProgressContext';
import { DynamicIcon, ACCENT_STYLES } from '../components/DynamicIcon';
import { useLanguage } from '../context/LanguageContext';
import { URDU_PSYCHOLOGY } from '../data/urduContent';

export function StudentPsychologyPage({ initialSelectedId }: { initialSelectedId?: string }) {
  const { completedPsychology, togglePsychologyComplete } = useProgress();
  const { isUrdu, t } = useLanguage();
  const [activeId, setActiveId] = useState(initialSelectedId || PSYCHOLOGY_TOPICS[0].id);
  const [iceIdx, setIceIdx] = useState(0);
  const [flippedRows, setFlippedRows] = useState<number[]>([0]);

  useEffect(() => {
    if (initialSelectedId && PSYCHOLOGY_TOPICS.some((t) => t.id === initialSelectedId)) {
      setActiveId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const active = PSYCHOLOGY_TOPICS.find((t) => t.id === activeId) || PSYCHOLOGY_TOPICS[0];
  const activeIce = BEHAVIOR_ICEBERG_ITEMS[iceIdx];
  const st = ACCENT_STYLES[active.accentColor];

  const toggleFlip = (idx: number) => {
    setFlippedRows((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner with New Student Mindset Illustration */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border border-amber-200/70 rounded-3xl p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            <Heart className="w-3.5 h-3.5" /> {isUrdu ? 'ہمدردی اور تعلیمی نفسیات · 7 ستون' : 'Empathy & Learning Science · 7 Core Pillars'}
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
            {t('psychologyTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('psychologyDesc')}
          </p>
          <span className="inline-block text-xs font-bold px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-sky-700 tabular-nums">
            {completedPsychology.length}/7 {isUrdu ? 'ستون مکمل' : 'Pillars Explored'}
          </span>
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-amber-200/70 shadow-sm bg-white max-h-56">
          <img
            src="./images/student-mindset.jpg"
            alt="Mentor teacher supporting joyful growth mindset among students"
            className="w-full h-56 object-cover object-center"
          />
        </div>
      </div>

      {/* Interactive 7 Pillars Selector & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2">
          {PSYCHOLOGY_TOPICS.map((topic) => {
            const isSelected = topic.id === active.id;
            const isDone = completedPsychology.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => setActiveId(topic.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                  isSelected
                    ? 'bg-sky-500 text-white border-sky-500 shadow-glow'
                    : 'bg-white text-ink border-sky-100 hover:border-sky-300 shadow-soft'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : `${ACCENT_STYLES[topic.accentColor].softBg} ${ACCENT_STYLES[topic.accentColor].text}`
                  }`}
                >
                  <DynamicIcon name={topic.iconName} className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-sm leading-snug">
                    {isUrdu && URDU_PSYCHOLOGY[topic.id] ? URDU_PSYCHOLOGY[topic.id].title : topic.title}
                  </div>
                </div>
                {isDone && (
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-200' : 'text-emerald-500'}`} />
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-soft space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sky-100 pb-5">
            <div className="space-y-1.5">
              <div className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${st.badge}`}>
                Pillar Insight
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">
                {isUrdu && URDU_PSYCHOLOGY[active.id] ? URDU_PSYCHOLOGY[active.id].title : active.title}
              </h2>
              <p className="text-sm text-slate-600">
                {isUrdu && URDU_PSYCHOLOGY[active.id] ? URDU_PSYCHOLOGY[active.id].summary : active.summary}
              </p>
            </div>
            <button
              onClick={() => togglePsychologyComplete(active.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                completedPsychology.includes(active.id)
                  ? 'bg-emerald-500 text-white'
                  : 'bg-sky-500 hover:bg-sky-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completedPsychology.includes(active.id) ? t('completedLabel') : t('markComplete')}
            </button>
          </div>

          <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-4 text-sm text-slate-700 leading-relaxed">
            {isUrdu && URDU_PSYCHOLOGY[active.id] ? URDU_PSYCHOLOGY[active.id].coreInsight : active.coreInsight}
          </div>

          {/* Early Signs to Notice */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" /> Signs to Notice Kindly
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.signsToNotice.map((s, i) => (
                <div key={i} className="rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-700 leading-relaxed">
                  • {s}
                </div>
              ))}
            </div>
            {active.id === 'learning-difficulties' && (
              <p className="text-[11px] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-xl px-3 py-2">
                Note: These are observational classroom support cues—never clinical diagnoses. Partner warmly with families and school specialists for formal evaluation.
              </p>
            )}
          </div>

          {/* Practical Strategies */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600">Actionable Teacher Moves</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {active.practicalStrategies.map((ps) => (
                <div key={ps.title} className="rounded-2xl bg-white border border-sky-200/80 p-4 space-y-1">
                  <div className="font-bold text-sm text-ink">{ps.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ps.action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Say This / Not That */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1 mb-1">
                <MessageCircle className="w-3.5 h-3.5" /> Supportive Phrase
              </div>
              <p className="text-sm font-medium text-emerald-950 italic">{active.helpfulPhrase}</p>
            </div>
            <div className="rounded-2xl bg-orange-50/70 border border-orange-200 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-orange-700 flex items-center gap-1 mb-1">
                <Ban className="w-3.5 h-3.5" /> Phrase to Retire
              </div>
              <p className="text-sm font-medium text-orange-950 italic">{active.avoidPhrase}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 px-4 py-3 text-xs text-amber-900 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span><strong>Reflection Prompt:</strong> {active.reflectionPrompt}</span>
          </div>
        </div>
      </div>

      {/* INTERACTIVE LAB 1: Behavior Iceberg Explorer */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-gradient-to-b from-sky-50 via-white to-sky-100/80 border border-sky-200 rounded-3xl p-6 shadow-soft flex flex-col justify-between space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-white border border-sky-200 px-3 py-1 rounded-full mb-2">
              <Waves className="w-3.5 h-3.5 text-sky-500" /> Interactive Behavior Iceberg
            </div>
            <h3 className="font-display font-extrabold text-xl text-ink">Look Beneath Surface Behavior</h3>
            <p className="text-xs text-slate-600 mt-1">Select a visible classroom behavior to peek below the waterline.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BEHAVIOR_ICEBERG_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setIceIdx(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all text-left ${
                  iceIdx === idx
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white border border-sky-200 text-sky-800 hover:bg-sky-50'
                }`}
              >
                {item.surface.split('/')[0].trim()}
              </button>
            ))}
          </div>

          {/* Visual Iceberg Split */}
          <div className="rounded-2xl overflow-hidden border border-sky-200 shadow-sm">
            <div className="bg-white p-4 text-center border-b-2 border-dashed border-sky-400">
              <div className="text-[10px] font-bold uppercase tracking-widest text-sky-500">Above Water · What You See</div>
              <div className="font-display font-bold text-base text-ink mt-1">{activeIce.surface}</div>
            </div>
            <div className="bg-gradient-to-b from-sky-500 to-sky-700 text-white p-5 space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-widest text-sky-200 text-center">
                Below Water · Possible Hidden Needs
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {activeIce.hiddenNeeds.map((need) => (
                  <span key={need} className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-medium">
                    {need}
                  </span>
                ))}
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-xs text-sky-50 leading-relaxed text-center">
                <strong className="text-amber-200">Supportive Move: </strong>
                {activeIce.supportiveMove}
              </div>
            </div>
          </div>
        </div>

        {/* INTERACTIVE LAB 2: Fixed vs Growth Language Flipper */}
        <div className="lg:col-span-6 bg-white border border-sky-100 rounded-3xl p-6 shadow-soft space-y-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              <RefreshCw className="w-3.5 h-3.5" /> Interactive Mindset Flipper
            </div>
            <h3 className="font-display font-extrabold text-xl text-ink">Tap Any Phrase to Upgrade It</h3>
            <p className="text-xs text-slate-500 mt-1">Transform fixed-label wording into confidence-building growth feedback.</p>
          </div>

          <div className="space-y-2.5">
            {MINDSET_FLIPS.map((row, idx) => {
              const flipped = flippedRows.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => toggleFlip(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    flipped
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-orange-50/50 border-orange-200 text-slate-700 hover:border-orange-300'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className={`text-[10px] font-bold uppercase tracking-wider ${flipped ? 'text-emerald-700' : 'text-orange-600'}`}>
                      {flipped ? 'Growth Mindset Phrase' : 'Fixed Mindset Phrase (Tap to flip)'}
                    </div>
                    <div className="text-sm font-medium">{flipped ? row.growth : row.fixed}</div>
                  </div>
                  <RefreshCw className={`w-4 h-4 shrink-0 ${flipped ? 'text-emerald-600' : 'text-orange-400'}`} />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
