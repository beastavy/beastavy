import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Header } from '../components/Header';

export const Ritual = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light font-display text-slate-800 min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-sage rounded-full blur-[60px] opacity-40 animate-float"></div>
        <div className="absolute top-1/2 -right-20 w-[350px] h-[350px] bg-terracotta rounded-full blur-[60px] opacity-40 animate-float delay-75"></div>
        <div className="absolute -bottom-10 left-10 w-[300px] h-[300px] bg-soft-gold rounded-full blur-[60px] opacity-40 animate-float delay-150"></div>
      </div>

      <main className="relative max-w-[430px] mx-auto h-screen flex flex-col px-8 pt-14 pb-12 w-full">
        <header className="flex justify-between items-center mb-16">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/40 border border-white/60 hover:bg-white/60 transition-colors">
            <span className="material-symbols-outlined text-slate-500 text-xl">close</span>
          </button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20">
            <span className="material-symbols-outlined text-primary text-[20px] fill-1">potted_plant</span>
            <span className="text-primary font-bold text-sm tracking-wide">12 Day Zen</span>
          </div>
        </header>

        <div className="text-center mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Morning Ritual</p>
          <p className="font-serif italic text-slate-500 text-lg">Good morning, Scholar</p>
        </div>

        <div className="flex-grow flex flex-col items-center justify-center text-center space-y-6">
          <div className="space-y-2">
            <span className="text-primary/60 text-xs font-bold uppercase tracking-widest">Keyword of the Day</span>
            <h1 className="font-serif text-5xl md:text-6xl text-slate-900 leading-tight">Professional Skepticism</h1>
            <p className="text-slate-500 font-serif italic text-lg max-w-[280px] mx-auto">"An attitude that includes a questioning mind."</p>
          </div>
        </div>

        <div className="space-y-8 mt-auto">
          <GlassCard className="rounded-[2rem] p-6 flex items-center gap-5 shadow-sm border-white/80">
            <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-white text-3xl fill-1">play_arrow</span>
            </button>
            <div className="flex-grow">
              <div className="flex justify-between items-end mb-2">
                <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Audio Guide</span>
                <span className="text-[10px] font-bold text-primary">0:30</span>
              </div>
              <div className="flex items-center gap-[3px] h-6">
                {[2, 4, 3, 5, 6, 4, 5, 3, 4, 2, 5, 6, 4, 3, 5, 2, 4, 3].map((h, i) => (
                  <div key={i} className="w-[3px] bg-primary rounded-sm animate-pulse" style={{ height: `${h * 4}px`, animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            </div>
          </GlassCard>

          <Button variant="dark" className="w-full h-16 rounded-full text-lg shadow-xl hover:bg-slate-800" onClick={() => navigate('/detail')}>
            <span>Start Quick Quiz</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Button>
        </div>

        <footer className="mt-12 text-center">
          <div className="w-1 h-1 bg-primary/40 rounded-full mx-auto mb-4"></div>
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em]">Breathe in. Audit out.</p>
        </footer>
      </main>
    </div>
  );
};
