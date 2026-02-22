import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Header = ({ title, subtitle, showBack = true, actionIcon }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between glass">
      {showBack && (
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 hover:bg-white/70 transition-colors">
          <span className="material-symbols-outlined text-slate-700">arrow_back_ios_new</span>
        </button>
      )}

      {title && (
        <div className="flex flex-col items-center">
          {subtitle && <span className="text-[10px] font-bold uppercase tracking-widest text-primary leading-none mb-1">{subtitle}</span>}
          <span className="font-serif text-lg font-medium text-slate-800">{title}</span>
        </div>
      )}

      {/* Placeholder for center content if title is not passed */}
      {!title && (
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-primary font-bold text-sm">5 Day Zen</span>
          <span className="material-symbols-outlined text-primary text-[18px] fill-1">potted_plant</span>
        </div>
      )}

      {actionIcon || (
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 hover:bg-white/70 transition-colors">
          <span className="material-symbols-outlined text-slate-700">more_horiz</span>
        </button>
      )}
    </header>
  );
};
