import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';

export const ExamIntro = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-between p-6 overflow-hidden relative bg-mesh font-newsreader">
      {/* Decorative Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-1 h-1 bg-primary rounded-full opacity-30 blur-[1px]"></div>
        <div className="absolute top-[35%] left-[80%] w-1 h-1 bg-primary rounded-full opacity-30 blur-[1px]"></div>
        <div className="absolute top-[70%] left-[15%] w-1 h-1 bg-primary rounded-full opacity-30 blur-[1px]"></div>
        <div className="absolute top-[85%] left-[60%] w-1 h-1 bg-primary rounded-full opacity-30 blur-[1px]"></div>
      </div>

      <header className="w-full flex items-center justify-between z-10">
        <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 p-2 rounded-full bg-white/50 backdrop-blur-sm border border-primary/10 hover:bg-white/70 transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex-1 text-center">
          <span className="text-xs font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">Chapter 1 Assessment</span>
        </div>
        <div className="w-10"></div>
      </header>

      <div className="flex flex-col items-center text-center px-4 z-10 space-y-4">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 animate-pulse">
          <span className="material-symbols-outlined text-primary text-5xl">auto_awesome</span>
        </div>
        <h1 className="text-slate-900 dark:text-slate-100 text-5xl font-bold leading-tight tracking-tight">
          The Final Ritual
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xs italic">
          Nature, Objective and Scope of Audit
        </p>
      </div>

      <div className="w-full max-w-sm z-10 space-y-6">
        <GlassCard className="p-6 border-primary/10 shadow-sm space-y-6 bg-white/80 dark:bg-slate-800/80">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">quiz</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-slate-100 font-semibold">10 Questions</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Focused core concepts</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">timer</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-slate-100 font-semibold">5 Minutes</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Time management trial</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-xl">verified</span>
            </div>
            <div>
              <h3 className="text-slate-900 dark:text-slate-100 font-semibold">80% to Pass</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Gold standard requirement</p>
            </div>
          </div>
        </GlassCard>

        <div className="text-center">
          <p className="text-slate-400 dark:text-slate-500 text-xs px-8 italic">
            “Preparation is the key to professional excellence in auditing.”
          </p>
        </div>
      </div>

      <div className="w-full max-w-sm z-10 pb-8 space-y-6">
        <Button
          variant="primary"
          className="w-full py-5 rounded-full font-bold text-lg shadow-lg shadow-primary/30 hover:brightness-105"
          onClick={() => navigate('/exam-question')}
        >
          <span>Begin Assessment</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </Button>
        <div className="flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span className="text-xs uppercase tracking-widest font-medium">Secure Environment Enabled</span>
        </div>
      </div>

      {/* Decorative Blobs */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};
