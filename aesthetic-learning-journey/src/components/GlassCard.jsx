import React from 'react';

export const GlassCard = ({ children, className = "", onClick }) => {
  return (
    <div
      className={`glass bg-white/40 backdrop-blur-md border border-white/50 rounded-xl shadow-sm ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
