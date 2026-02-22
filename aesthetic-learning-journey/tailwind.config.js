/** @type {import('tailwindcss').Config} */
import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#f2b90d",
        "background-light": "#fdfaf5",
        "background-dark": "#221e10",
        "sage": "#e2efde",
        "terracotta": "#f4dcd6",
        "secondary": "#0d6ef2",
        "gold-soft": "#fdf6e3",
        "blue-soft": "#e0f2fe",
        "gold": "#d4af37",
        "soft-gold": "#f9e8b3",
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"],
        "serif": ["Lora", "serif"],
        "newsreader": ["Newsreader", "serif"],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "xxl": "2.5rem",
        "full": "9999px"
      },
      animation: {
        'float': 'float 15s ease-in-out infinite',
        'shake': 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        float: {
            '0%, 100%': { transform: 'translateY(0px) scale(1)' },
            '50%': { transform: 'translateY(-20px) scale(1.05)' },
        },
        shake: {
            '0%, 100%': { transform: 'translateX(0)' },
            '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-4px)' },
            '20%, 40%, 60%, 80%': { transform: 'translateX(4px)' },
        }
      }
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
}
