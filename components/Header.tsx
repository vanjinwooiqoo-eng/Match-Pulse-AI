'use client';
// components/Header.tsx

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 group-hover:from-accent-cyan/30 group-hover:to-accent-violet/30 transition-all" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="relative z-10">
              <path
                d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z"
                fill="url(#logo-grad)"
              />
              <defs>
                <linearGradient id="logo-grad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00D4FF" />
                  <stop offset="100%" stopColor="#7B2FFF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="font-display text-xl font-bold tracking-widest text-gradient-cyan uppercase">
            MatchPulse
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden sm:flex items-center gap-6 text-sm text-text-secondary">
          <Link href="/" className="hover:text-text-primary transition-colors">
            Матчи
          </Link>
          <span className="text-text-muted">|</span>
          <span className="text-text-muted text-xs font-mono">
            AI ПРОГНОЗЫ
          </span>
        </nav>

        {/* Status badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-green/10 border border-accent-green/20">
          <span className="live-dot w-1.5 h-1.5 rounded-full bg-accent-green" />
          <span className="text-accent-green text-xs font-mono font-medium tracking-wider">LIVE</span>
        </div>
      </div>
    </header>
  );
}
