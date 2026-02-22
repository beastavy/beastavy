import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';

export const Journey = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-blur-blobs font-display text-slate-900 min-h-screen relative pb-24 overflow-hidden">
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <Header />

      <main className="px-8 pt-8 pb-4">
        {/* Chapter Intro */}
        <div className="text-center mb-8">
          <p className="text-primary font-bold tracking-widest text-xs uppercase mb-2">Chapter 01</p>
          <h1 className="font-serif text-3xl font-medium leading-tight mb-4 text-slate-800">Nature, Objective and Scope of Audit</h1>
          <div className="flex flex-col items-center gap-2">
            <div className="w-full max-w-[200px] h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/3 rounded-full"></div>
            </div>
            <p className="text-xs text-slate-500 font-medium italic">33% Journey Completed</p>
          </div>
        </div>

        {/* The Journey Path Section */}
        <div className="relative flex-grow mt-8 min-h-[600px]">
          {/* SVG Path (Golden Thread) */}
          <div className="absolute inset-0 pointer-events-none flex justify-center">
            <svg className="golden-path drop-shadow-[0_0_8px_rgba(242,185,13,0.4)]" fill="none" height="900" viewBox="0 0 400 900" width="400" xmlns="http://www.w3.org/2000/svg">
              <path d="M200 0C200 100 320 150 320 250C320 350 100 400 100 550C100 700 250 750 250 900" stroke="#f2b90d" strokeLinecap="round" strokeWidth="4"></path>
            </svg>
          </div>

          {/* Learning Nodes */}
          <div className="relative z-10 space-y-32 py-10">
            {/* Topic 1: Completed */}
            <div className="flex justify-end pr-8">
              <GlassCard className="w-64 p-5 relative border-white/60">
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center ring-4 ring-white shadow-lg">
                    <span className="material-symbols-outlined text-white text-sm font-bold">check</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-primary text-xl">menu_book</span>
                  <h3 className="font-serif text-lg font-semibold text-slate-800 leading-tight">Definition of Auditing</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">The systematic and independent examination of financial data.</p>
                <Button variant="glass" className="w-full py-2 text-xs uppercase tracking-wider">Review Topic</Button>
              </GlassCard>
            </div>

            {/* Topic 2: Current */}
            <div className="flex justify-start pl-8">
              <GlassCard className="w-64 p-5 relative border-primary/30 shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-2 ring-primary/20">
                <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center ring-4 ring-primary/20 shadow-lg relative">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                      <circle className="text-slate-100" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeWidth="3"></circle>
                      <circle className="text-primary" cx="24" cy="24" fill="transparent" r="20" stroke="currentColor" strokeDasharray="125.6" strokeDashoffset="125.6" strokeWidth="3"></circle>
                    </svg>
                    <span className="material-symbols-outlined text-primary">play_arrow</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-primary text-xl">explore</span>
                  <h3 className="font-serif text-lg font-semibold text-slate-800 leading-tight">Scope of Audit</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">Understanding the boundaries and requirements of an audit engagement.</p>
                <Button variant="primary" className="w-full py-2 text-xs uppercase tracking-wider" onClick={() => navigate('/ritual')}>Start Learning</Button>
              </GlassCard>
            </div>

            {/* Topic 3: Locked */}
            <div className="flex justify-center">
              <GlassCard className="w-64 p-5 opacity-60 grayscale border-white/60 relative">
                <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center ring-4 ring-white shadow-sm">
                    <span className="material-symbols-outlined text-slate-400 text-sm">lock</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-slate-400 text-xl">gavel</span>
                  <h3 className="font-serif text-lg font-semibold text-slate-800 leading-tight">SA 200 Objectives</h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">Overall objectives of the independent auditor and conduct of an audit.</p>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Aesthetic Footer Graphic */}
        <div className="px-8 mt-12 pb-32 text-center opacity-40">
          <span className="material-symbols-outlined text-primary text-5xl mb-4">spa</span>
          <p className="font-serif italic text-slate-500">"Quality is not an act, it is a habit."</p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};
