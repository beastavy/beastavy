import React from 'react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ to, icon, label, variant = "default" }) => {
  if (variant === "highlight") {
    return (
      <div className="relative -top-8">
        <NavLink to={to} className="w-14 h-14 bg-primary text-slate-900 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center border-4 border-white transition-all hover:scale-105 active:scale-95">
          <span className="material-symbols-outlined text-3xl">{icon}</span>
        </NavLink>
      </div>
    );
  }

  return (
    <NavLink to={to} className={({ isActive }) => `flex flex-col items-center gap-0.5 ${isActive ? 'text-primary' : 'text-slate-400'}`}>
      <span className={`material-symbols-outlined ${label === 'Journey' ? 'fill-1' : ''}`}>{icon}</span>
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </NavLink>
  );
};

export const BottomNav = () => {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] h-16 glass rounded-full flex items-center justify-around px-6 shadow-2xl z-[100] backdrop-blur-xl">
      <NavItem to="/" icon="auto_awesome_motion" label="Journey" />
      <NavItem to="/library" icon="library_books" label="Library" />
      <NavItem to="/ritual" icon="lightbulb" label="Ritual" variant="highlight" />
      <NavItem to="/practice" icon="edit_note" label="Practice" />
      <NavItem to="/profile" icon="person" label="Profile" />
    </nav>
  );
};
