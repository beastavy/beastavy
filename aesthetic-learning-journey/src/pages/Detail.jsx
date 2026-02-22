import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';

export const Detail = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light font-display text-slate-800 dark:text-slate-100 min-h-screen relative overflow-hidden pb-32">
      <div className="bg-blur-blobs fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-sage rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] bg-terracotta rounded-full blur-[100px] opacity-50"></div>
      </div>

      <Header showBack={true} />

      <div className="px-8 pt-10 pb-6 flex justify-center">
        <div className="watchful-eye-container w-48 relative h-32 flex items-center justify-center">
          <svg className="w-full h-full opacity-80" viewBox="0 0 100 60">
            <path className="fill-none stroke-primary stroke-[1.5] stroke-linecap-round" d="M10,30 Q50,0 90,30 Q50,60 10,30 Z"></path>
            <circle className="fill-none stroke-primary stroke-[1.5] stroke-linecap-round" cx="50" cy="30" r="12"></circle>
            <circle cx="50" cy="30" fill="#f2b90d" r="4"></circle>
            <path className="fill-none stroke-primary stroke-[1.5] stroke-linecap-round opacity-40" d="M25,12 Q30,5 35,10"></path>
            <path className="fill-none stroke-primary stroke-[1.5] stroke-linecap-round opacity-40" d="M65,10 Q70,5 75,12"></path>
          </svg>
        </div>
      </div>

      <main className="px-8 flex-grow">
        <div className="mb-2">
          <span className="text-primary/60 font-bold tracking-widest text-[10px] uppercase">Concept Analysis</span>
        </div>
        <h1 className="font-serif text-4xl font-medium leading-tight mb-8 text-slate-900">Professional Skepticism</h1>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-serif text-xl font-semibold mb-3 text-slate-800">The Essence</h2>
            <p className="text-base">
              In the world of auditing, professional skepticism is not just a tool; it's a state of being. It involves having a
              <span className="relative inline-block z-10 px-1 mx-1 font-medium text-slate-900">
                Questioning Mind
                <span className="absolute left-0 right-0 bottom-1 h-2.5 bg-primary/25 -z-10 -rotate-1 rounded-sm"></span>
              </span>,
              being alert to conditions which may indicate possible misstatement due to error or fraud.
            </p>
          </section>

          <section>
            <GlassCard className="p-6 rounded-2xl border-white/80">
              <h3 className="font-serif text-lg font-semibold mb-3 text-slate-800">Key Components</h3>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">psychology</span>
                  <p className="text-sm">Maintenance of a mindset that recognizes the possibility of material misstatement.</p>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">verified</span>
                  <p className="text-sm">A <span className="font-medium text-slate-900 bg-primary/20 px-1 rounded">Critical Assessment</span> of all audit evidence gathered during the process.</p>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">priority_high</span>
                  <p className="text-sm">Remaining alert to evidence that contradicts other audit evidence obtained.</p>
                </li>
              </ul>
            </GlassCard>
          </section>

          <section>
            <p className="text-base italic font-serif text-slate-500 border-l-2 border-primary/20 pl-4 py-1">
              "Trust, but verify. The auditor is a watchdog, not a bloodhound, yet the watchfulness must never waver."
            </p>
          </section>
        </div>
      </main>

      <div className="px-8 mt-12 mb-8">
        <Button
          variant="primary"
          className="w-full py-4 text-slate-900 font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
          onClick={() => navigate('/game')}
        >
          <span className="material-symbols-outlined fill-1">sports_esports</span>
          <span className="tracking-wide">Play Challenge</span>
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};
