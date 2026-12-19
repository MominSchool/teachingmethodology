import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

export function ToastContainer() {
  const { toasts } = useProgress();
  if (toasts.length === 0) return null;

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg border text-sm font-medium animate-fade-up pointer-events-auto ${
            toast.type === 'success'
              ? 'bg-white border-emerald-200 text-emerald-800 shadow-emerald-500/10'
              : 'bg-white border-sky-200 text-sky-900 shadow-sky-500/10'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-sky-500 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  );
}
