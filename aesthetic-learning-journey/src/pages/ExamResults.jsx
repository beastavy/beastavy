import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';

export const ExamResults = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light font-display text-slate-900 selection:bg-primary/30 min-h-screen relative flex flex-col overflow-hidden watercolor-bg">
      {/* Background Style */}
      <style>{`
        .watercolor-bg {
            background: radial-gradient(circle at 20% 20%, rgba(242, 185, 13, 0.08) 0%, transparent 40%),
                        radial-gradient(circle at 80% 80%, rgba(122, 138, 122, 0.08) 0%, transparent 40%),
                        linear-gradient(180deg, #fdfbf7 0%, #f8f8f5 100%);
        }
        .laurel-gradient {
            background: linear-gradient(135deg, #f2b90d 0%, #d4a00b 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* Top Navigation */}
      <div className="flex items-center p-6 justify-between z-10">
        <button className="flex size-10 items-center justify-center rounded-full bg-white/50 backdrop-blur-sm shadow-sm border border-slate-200/50 hover:bg-white transition-colors" onClick={() => navigate('/')}>
          <span className="material-symbols-outlined text-slate-700">close</span>
        </button>
        <h2 className="text-slate-900 text-sm font-bold uppercase tracking-[0.2em]">Mastery Report</h2>
        <button className="flex size-10 items-center justify-center rounded-full bg-white/50 backdrop-blur-sm shadow-sm border border-slate-200/50 hover:bg-white transition-colors">
          <span className="material-symbols-outlined text-slate-700">ios_share</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Hero Achievement Section */}
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center animate-in fade-in zoom-in duration-700">
          <div className="relative flex items-center justify-center mb-8">
            {/* Golden Laurel Wreath (Visual Representation) */}
            <div className="absolute inset-0 scale-125 opacity-20 blur-xl bg-primary rounded-full animate-pulse"></div>
            <div className="relative flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-[160px] text-primary/80 leading-none drop-shadow-lg" style={{ fontVariationSettings: "'FILL' 1, 'wght' 200" }}>
                workspace_premium
              </span>
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
                <span className="text-5xl font-extrabold tracking-tighter text-slate-900 drop-shadow-sm">9<span className="text-primary text-3xl">/</span>10</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1">Excellent</span>
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Master of the Nature of Audit</h1>
          <p className="text-slate-500 text-sm max-w-[280px] leading-relaxed">You've demonstrated a deep understanding of basic auditing principles and SA 200.</p>
        </div>

        {/* Detailed Breakdown */}
        <div className="px-6 space-y-4 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-300 fill-mode-backwards">
          <div className="flex flex-col gap-1 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Concept Mastery</h3>
          </div>

          {/* Concept Card: SA 200 */}
          <div className="group bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm transition-all hover:shadow-md hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">menu_book</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">SA 200</p>
                  <p className="text-[10px] text-slate-400 font-medium">Overall Objectives</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-extrabold text-slate-900">100%</span>
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Perfect</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full w-full shadow-[0_0_10px_rgba(242,185,13,0.5)]"></div>
            </div>
          </div>

          {/* Concept Card: Scope */}
          <div className="group bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm transition-all hover:shadow-md hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">explore</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Scope of Audit</p>
                  <p className="text-[10px] text-slate-400 font-medium">Boundary &amp; Reach</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-extrabold text-slate-900">85%</span>
                <span className="text-[10px] text-primary font-bold uppercase tracking-tighter">Strong</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>

          {/* Concept Card: Limitations */}
          <div className="group bg-white/60 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm transition-all hover:shadow-md hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl">warning_amber</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Limitations</p>
                  <p className="text-[10px] text-slate-400 font-medium">Inherent Constraints</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-extrabold text-slate-900">90%</span>
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Exceptional</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>

        {/* Decorative Image Section */}
        <div className="px-6 py-8 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-500 fill-mode-backwards">
          <div className="w-full h-40 rounded-3xl overflow-hidden relative shadow-lg group hover:shadow-xl transition-all">
            <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Modern law office desk with professional books" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbuwkdESkWFu0kl_kWqEf7QiIdJFwTs24mVP7spUWy_vb10qm5QpDXDTHHyr0Y1U_wY1KgccQ1wgmqViJHkKQssG9W4_jlCvd_3zOHrKfe3MX8l_uVnJq52zg1BPyarh323ghzNRHqhHjZtDNICRvBKxrV4FHJQ4ys-UTPG2c9Sfx7hqH9AgOu-lgACfpRzXXX0v2Oe6w5xamtXe_Ae0qAruVN-lCKgYwCdZfvSud3To0ntb9r0U2nhLBg955dtWm2uuGyGhBQHMw"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white text-xs font-medium leading-relaxed italic">"Auditing is the art of verifying trust with the precision of science."</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="absolute bottom-20 left-0 right-0 p-6 bg-gradient-to-t from-background-light via-background-light to-transparent pb-4 z-20">
        <div className="flex flex-col gap-3">
          <button className="w-full py-4 px-6 rounded-full border-2 border-sage/40 text-slate-600 font-bold text-sm tracking-wide bg-white/40 backdrop-blur-sm active:scale-95 transition-transform hover:bg-white/60">
            Review Answers
          </button>
          <Button
            variant="primary"
            className="w-full py-4 px-6 rounded-full font-extrabold text-sm tracking-wide shadow-[0_10px_30px_rgba(242,185,13,0.3)]"
            onClick={() => navigate('/')}
          >
            Proceed to Chapter 2
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Button>
        </div>
      </div>

      {/* Reusing BottomNav component but styled differently? No, the design has a different nav.
          But for consistency and simplicity in this codebase, I will stick to the BottomNav component I created,
          or mimic the one in design. The design screen 13 has a white nav bar.
          My BottomNav is glass.
          Let's use the BottomNav component for consistency.
      */}
      <BottomNav />
    </div>
  );
};
