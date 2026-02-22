import React from 'react';

export const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const baseStyles = "font-bold rounded-lg transition-all active:scale-95 flex items-center justify-center gap-2";

  const variants = {
    primary: "bg-primary text-slate-900 shadow-md",
    secondary: "bg-white text-slate-700 border border-slate-200 shadow-sm",
    glass: "glass text-primary bg-primary/10 border border-primary/20",
    dark: "bg-slate-900 text-white shadow-xl",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
