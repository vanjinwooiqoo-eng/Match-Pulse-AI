// app/layout.tsx

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MatchPulse — Анализ матчей и прогнозы',
  description: 'AI-анализ спортивных и киберспортивных матчей. Прогнозы, статистика и дополнительные ставки.',
  keywords: 'спорт, киберспорт, матчи, прогнозы, ставки, CS2, Dota2, футбол, анализ',
  openGraph: {
    title: 'MatchPulse',
    description: 'AI-анализ матчей и прогнозы',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-bg-primary antialiased">
        {/* Фоновая сетка */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Верхнее свечение */}
        <div
          className="fixed top-0 left-0 right-0 h-[600px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(123,47,255,0.12) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
