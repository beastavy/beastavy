import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';

export const Mastery = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light font-display text-slate-900 min-h-screen relative overflow-hidden flex flex-col p-6">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] right-[-10%] w-[400px] h-[400px] bg-sage rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-5%] left-[-10%] w-[350px] h-[350px] bg-terracotta rounded-full blur-[100px] opacity-50"></div>
      </div>

      <header className="flex items-center justify-between mb-8 z-10">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 shadow-sm hover:bg-white transition-colors">
          <span className="material-symbols-outlined text-slate-600 text-[20px]">close</span>
        </button>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-slate-100 shadow-sm">
          <span className="material-symbols-outlined text-primary text-[18px] fill-1">potted_plant</span>
          <span className="text-slate-700 font-bold text-sm tracking-tight">5 Day Streak</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 shadow-sm hover:bg-white transition-colors">
          <span className="material-symbols-outlined text-slate-600 text-[20px]">share</span>
        </button>
      </header>

      <main className="flex-grow flex flex-col z-10">
        <GlassCard className="rounded-[2.5rem] p-8 shadow-2xl shadow-primary/5 border border-white flex flex-col items-center overflow-hidden relative">
          <div className="absolute -top-10 -right-4 opacity-[0.07] pointer-events-none">
            <span className="font-serif text-[240px] font-bold text-primary leading-none">01</span>
          </div>

          <div className="relative z-10 w-full text-center mb-8">
            <p className="text-primary font-bold tracking-[0.2em] text-[10px] uppercase mb-3">Chapter Mastery Summary</p>
            <h1 className="font-serif text-3xl font-medium leading-tight text-slate-800 px-4">Nature, Objective and Scope of Audit</h1>
          </div>

          <div className="relative z-10 mb-10">
            <div className="w-48 h-48 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#f2b90d_0deg,#f2b90d_306deg,#f1f5f9_306deg,#f1f5f9_360deg)] flex items-center justify-center p-3 shadow-inner">
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center shadow-lg">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Score</span>
                <div className="flex items-baseline">
                  <span className="text-5xl font-serif font-bold text-slate-800">85</span>
                  <span className="text-lg font-serif text-slate-400 ml-1">%</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">
                  <span className="material-symbols-outlined text-[12px]">trending_up</span>
                  ADVANCED
                </div>
              </div>
            </div>
          </div>

          <div className="w-full relative z-10 space-y-4 mb-10 px-2">
            <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2 mb-4">Concepts Mastered</h2>
            {[
              { label: 'Definition of Auditing', score: '100%' },
              { label: 'Scope & Engagement', score: '92%' },
              { label: 'SA 200 Objectives', score: '88%' },
              { label: 'Inherent Limitations', score: '75%' },
              { label: 'Qualities of an Auditor', score: '100%' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-[14px] font-bold">check</span>
                  </div>
                  <span className="text-slate-700 font-medium text-sm">{item.label}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">{item.score}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 w-full mt-auto">
            <div className="bg-white/40 p-3 rounded-xl border border-white/60 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Time Spent</p>
              <p className="font-serif text-lg font-bold text-slate-800">4h 12m</p>
            </div>
            <div className="bg-white/40 p-3 rounded-xl border border-white/60 text-center">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Questions</p>
              <p className="font-serif text-lg font-bold text-slate-800">142</p>
            </div>
          </div>
        </GlassCard>

        <div className="mt-8 mb-6">
          <Button
            variant="dark"
            className="w-full py-5 rounded-[2.5rem] flex items-center justify-between px-8 shadow-xl shadow-slate-200 group"
            onClick={() => navigate('/exam-intro')}
          >
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase mb-0.5">Ready for the</span>
              <span className="font-serif text-xl font-medium">Final Ritual</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
            </div>
          </Button>
          <p className="text-center text-[11px] text-slate-400 mt-4 font-medium italic">Complete the chapter-end quiz to claim your badge.</p>
        </div>
      </main>
    </div>
  );
};
