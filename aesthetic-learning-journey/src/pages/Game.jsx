import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Header } from '../components/Header';

const PAIRS = [
  { id: '1', heading: 'Inherent Limitations', description: 'Nature of financial reporting and audit procedures.' },
  { id: '2', heading: 'Professional Skepticism', description: 'An attitude that includes a questioning mind.' },
  { id: '3', heading: 'SA 200', description: 'Overall objectives of the Independent Auditor.' },
  { id: '4', heading: 'Audit Risk', description: 'Risk that auditor expresses inappropriate opinion.' },
];

export const Game = () => {
  const navigate = useNavigate();
  const [selectedHeading, setSelectedHeading] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null); // stores the ID of the wrongly clicked item
  const [shuffledDescriptions, setShuffledDescriptions] = useState([]);

  useEffect(() => {
    setShuffledDescriptions([...PAIRS].sort(() => Math.random() - 0.5));
  }, []);

  const handleHeadingClick = (id) => {
    if (matched.includes(id)) return;
    setSelectedHeading(id);
    setWrong(false);
  };

  const handleDescriptionClick = (id) => {
    if (matched.includes(id)) return;

    if (selectedHeading === id) {
      setMatched([...matched, id]);
      setSelectedHeading(null);
    } else {
      setWrong(id);
      setTimeout(() => setWrong(null), 500);
    }
  };

  const isComplete = matched.length === PAIRS.length;

  return (
    <div className="bg-background-light font-display text-slate-900 min-h-screen relative overflow-hidden flex flex-col pb-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-terracotta rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-5%] left-[-10%] w-[350px] h-[350px] bg-sage rounded-full blur-[100px] opacity-40"></div>
      </div>

      <header className="sticky top-0 z-50 px-6 pt-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full glass shadow-sm hover:bg-white/60 transition-colors">
            <span className="material-symbols-outlined text-slate-700">close</span>
          </button>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 glass border border-white/80 shadow-sm">
            <span className="text-primary font-bold text-xs tracking-wider uppercase">Match the pairs</span>
          </div>
          <button className="w-10 h-10 flex items-center justify-center rounded-full glass shadow-sm hover:bg-white/60 transition-colors">
            <span className="material-symbols-outlined text-slate-700">help_outline</span>
          </button>
        </div>
        <div className="px-2">
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden flex items-center px-0.5">
            <div
              className="h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(242,185,13,0.5)] transition-all duration-700"
              style={{ width: `${(matched.length / PAIRS.length) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Progress</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{matched.length} / {PAIRS.length} Matched</span>
          </div>
        </div>
      </header>

      <div className="px-8 mt-4 text-center">
        <h1 className="font-serif text-2xl font-medium text-slate-800">Heading Match</h1>
        <p className="text-xs text-slate-500 mt-1 italic">Connect headings to their core explanations</p>
      </div>

      <div className="relative flex-grow mt-10 px-4 z-20">
        <div className="grid grid-cols-2 gap-8 relative z-20">
          <div className="space-y-6">
            {PAIRS.map((pair) => (
              <div key={pair.id} className="relative">
                <GlassCard
                  className={`p-4 rounded-xl shadow-sm transition-all cursor-pointer hover:scale-105 active:scale-95
                    ${matched.includes(pair.id) ? 'border-primary/50 bg-primary/10' : ''}
                    ${selectedHeading === pair.id ? 'border-primary ring-2 ring-primary/20' : 'border-white/60'}
                  `}
                  onClick={() => handleHeadingClick(pair.id)}
                >
                  <h3 className="font-serif text-sm font-semibold text-slate-800">{pair.heading}</h3>
                  {selectedHeading === pair.id && <div className="mt-1 flex gap-1"><div className="w-1 h-1 rounded-full bg-primary"></div></div>}
                </GlassCard>
                {matched.includes(pair.id) && (
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm flex items-center justify-center">
                    <span className="material-symbols-outlined text-[10px] text-white font-bold">check</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-6">
            {shuffledDescriptions.map((pair) => (
              <div key={pair.id} className="relative">
                 <GlassCard
                  className={`p-4 rounded-xl shadow-sm transition-all cursor-pointer hover:scale-105 active:scale-95
                    ${matched.includes(pair.id) ? 'border-primary/50 bg-primary/10' : 'border-white/60'}
                    ${wrong === pair.id ? 'animate-shake border-red-400 bg-red-50' : ''}
                  `}
                  onClick={() => handleDescriptionClick(pair.id)}
                >
                  <p className="text-[11px] leading-relaxed text-slate-600">{pair.description}</p>
                </GlassCard>
                {matched.includes(pair.id) && (
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm flex items-center justify-center">
                    <span className="material-symbols-outlined text-[10px] text-white font-bold">check</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="mt-auto px-8 py-10">
        <div className="flex flex-col items-center gap-6">
          <p className="text-[11px] text-slate-400 font-medium italic tracking-wide">
            {isComplete ? "Harmony Achieved" : `${PAIRS.length - matched.length} pairs remaining to find inner peace`}
          </p>

          {isComplete && (
             <Button
                variant="dark"
                className="w-full h-14 rounded-full shadow-xl shadow-slate-200"
                onClick={() => navigate('/mastery')}
              >
                <span className="text-sm font-bold uppercase tracking-[0.2em] ml-4">Check Harmony</span>
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
             </Button>
          )}

          <div className="flex items-center gap-8">
            <button className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity" onClick={() => { setMatched([]); setSelectedHeading(null); }}>
              <span className="material-symbols-outlined">restart_alt</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">Reset</span>
            </button>
            <button className="flex flex-col items-center gap-1 opacity-40 hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined">lightbulb</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">Hint</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
