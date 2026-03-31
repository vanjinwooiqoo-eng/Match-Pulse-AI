/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#080B14',
          secondary: '#0D1221',
          card: '#111827',
          hover: '#161E30',
        },
        accent: {
          cyan: '#00D4FF',
          violet: '#7B2FFF',
          green: '#00FF88',
          orange: '#FF6B35',
          red: '#FF3B5C',
        },
        border: {
          subtle: '#1E2A40',
          active: '#00D4FF33',
        },
        text: {
          primary: '#F0F4FF',
          secondary: '#8B9CC8',
          muted: '#4A5568',
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        'card-glow': 'radial-gradient(ellipse at top left, rgba(0,212,255,0.05) 0%, transparent 60%)',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(123,47,255,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'card': '0 0 0 1px rgba(0,212,255,0.08), 0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 0 0 1px rgba(0,212,255,0.2), 0 8px 32px rgba(0,212,255,0.08)',
        'glow-cyan': '0 0 20px rgba(0,212,255,0.3)',
        'glow-violet': '0 0 20px rgba(123,47,255,0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
