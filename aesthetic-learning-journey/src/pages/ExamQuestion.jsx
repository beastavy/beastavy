import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';

const OPTIONS = [
  { id: 'A', text: 'Nature of financial reporting and management judgment', correct: false },
  { id: 'B', text: 'Nature of audit procedures and evidence collection', correct: false },
  { id: 'C', text: 'The auditor\'s lack of absolute independence from the entity', correct: true },
  { id: 'D', text: 'Timeliness of financial reporting and balance between benefit and cost', correct: false },
];

export const ExamQuestion = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15 * 60 - 15); // 14:45

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (15 * 60)) * 276; // 276 is the stroke-dasharray roughly

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col selection:bg-primary/30 relative overflow-hidden font-newsreader">
       {/* Aesthetic Decorative Elements */}
       <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
       <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Top Navigation */}
      <nav className="flex items-center justify-between px-6 pt-6 pb-2 z-10">
        <button className="p-2 -ml-2 rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined text-2xl text-slate-400">close</span>
        </button>
        <div className="text-sm font-medium tracking-widest uppercase opacity-60">
          Question 4 of 20
        </div>
        <button className="p-2 -mr-2 rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined text-2xl text-slate-400">bookmark</span>
        </button>
      </nav>

      {/* Aesthetic Countdown Timer */}
      <div className="flex justify-center py-8 relative z-10">
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Background Ring */}
          <svg className="absolute w-full h-full -rotate-90">
            <circle className="text-primary/10" cx="48" cy="48" fill="transparent" r="44" stroke="currentColor" strokeWidth="2"></circle>
            {/* Progress Ring */}
            <circle
              className="text-primary transition-[stroke-dashoffset] duration-1000 linear"
              cx="48" cy="48" fill="transparent" r="44" stroke="currentColor"
              strokeDasharray="276"
              strokeDashoffset={276 - progress}
              strokeLinecap="round" strokeWidth="2"
            ></circle>
          </svg>
          <div className="text-center">
            <span className="text-2xl font-light block leading-none font-newsreader">{formatTime(timeLeft)}</span>
            <span className="text-[10px] uppercase tracking-tighter opacity-50 font-sans">Remaining</span>
          </div>
        </div>
      </div>

      {/* Question Content */}
      <main className="flex-1 px-6 max-w-xl mx-auto w-full z-10 flex flex-col">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-slate-800 dark:text-slate-100 font-newsreader">
            Which of the following is <span className="italic underline decoration-primary/50">NOT</span> an inherent limitation of an audit?
          </h1>
        </div>

        {/* Option Cards */}
        <div className="space-y-4 mb-12">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              className="w-full text-left group relative"
              onClick={() => setSelected(option.id)}
            >
              <GlassCard className={`rounded-xl p-5 flex items-center gap-4 transition-all duration-300
                ${selected === option.id ? 'border-2 border-primary shadow-lg shadow-primary/10' : 'border border-transparent hover:border-primary/30'}
              `}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-sm font-medium transition-colors
                  ${selected === option.id ? 'border-primary bg-primary text-slate-900 font-bold' : 'border-slate-300 dark:border-slate-700 group-hover:border-primary'}
                `}>
                  {option.id}
                </div>
                <p className="text-lg leading-snug font-newsreader">{option.text}</p>
                {selected === option.id && (
                  <div className="ml-auto opacity-100 animate-in fade-in zoom-in duration-300">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                  </div>
                )}
              </GlassCard>
            </button>
          ))}
        </div>
      </main>

      {/* Footer Action */}
      <footer className="p-6 sticky bottom-0 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent z-20">
        <div className="max-w-xl mx-auto">
          <Button
            variant="primary"
            className={`w-full py-4 rounded-xl text-lg shadow-xl shadow-primary/20 transition-all ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!selected}
            onClick={() => navigate('/exam-results')}
          >
            <span>Submit Answer</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Button>
          <div className="mt-4 flex justify-center">
            <button className="text-xs uppercase tracking-widest font-semibold opacity-40 hover:opacity-100 transition-opacity p-2">
              Need a hint?
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
