'use client';
// app/page.tsx

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import MatchCard from '@/components/MatchCard';
import Filters from '@/components/Filters';
import { MatchCardSkeleton } from '@/components/LoadingSpinner';
import { Match, SportCategory } from '@/types';

export default function HomePage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSport, setActiveSport] = useState<SportCategory | 'all'>('all');
  const [activeDate, setActiveDate] = useState<string>('');

  const fetchMatches = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, string> = {};
      if (activeSport !== 'all') params.sport = activeSport;
      if (activeDate) params.date = activeDate;

      const qs = Object.keys(params).length ? '?' + new URLSearchParams(params) : '';
      const res = await fetch(`/api/matches${qs}`);
      const json = await res.json();

      if (!json.success) throw new Error(json.error || 'Ошибка загрузки');
      setMatches(json.data);
    } catch (e) {
      setError('Не удалось загрузить матчи. Попробуйте позже.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [activeSport, activeDate]);

  useEffect(() => {
    fetchMatches();
    // Автообновление каждые 60 секунд
    const interval = setInterval(fetchMatches, 60000);
    return () => clearInterval(interval);
  }, [fetchMatches]);

  const liveMatches = matches.filter(m => m.status === 'live');
  const upcomingMatches = matches.filter(m => m.status === 'upcoming');

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-cyan to-accent-violet" />
            <p className="text-xs font-mono uppercase tracking-widest text-accent-cyan">
              Спорт · Киберспорт
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-wide text-text-primary mb-3">
            Ближайшие матчи
          </h1>
          <p className="text-text-secondary text-sm max-w-lg">
            AI-анализ и прогнозы на спортивные и киберспортивные матчи.
            Нажмите на матч, чтобы получить детальный разбор.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <Filters
            activeSport={activeSport}
            onSportChange={setActiveSport}
            activeDate={activeDate}
            onDateChange={setActiveDate}
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl border border-accent-red/30 bg-accent-red/08 text-sm text-accent-red flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {error}
            <button onClick={fetchMatches} className="ml-auto text-xs underline opacity-70 hover:opacity-100">
              Повторить
            </button>
          </div>
        )}

        {/* Loading skeletons */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => <MatchCardSkeleton key={i} />)}
          </div>
        ) : matches.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-4xl mb-4">🎯</div>
            <p className="text-text-secondary text-sm">Матчи не найдены по выбранным фильтрам</p>
            <button
              onClick={() => { setActiveSport('all'); setActiveDate(''); }}
              className="mt-4 text-accent-cyan text-sm underline"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* LIVE матчи */}
            {liveMatches.length > 0 && (
              <section>
                <SectionHeader
                  label="Идут сейчас"
                  count={liveMatches.length}
                  color="#FF3B5C"
                  dot
                />
                <div className="space-y-3">
                  {liveMatches.map((m, i) => (
                    <MatchCard key={m.id} match={m} index={i} />
                  ))}
                </div>
              </section>
            )}

            {/* Предстоящие */}
            {upcomingMatches.length > 0 && (
              <section>
                <SectionHeader
                  label="Предстоящие матчи"
                  count={upcomingMatches.length}
                  color="#00D4FF"
                />
                <div className="space-y-3">
                  {upcomingMatches.map((m, i) => (
                    <MatchCard key={m.id} match={m} index={i} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border-subtle py-8 text-center">
        <p className="text-text-muted text-xs font-mono">
          MatchPulse © {new Date().getFullYear()} · AI-анализ матчей
        </p>
        <p className="text-text-muted text-[10px] mt-1 max-w-md mx-auto">
          Прогнозы носят информационный характер. Ставки — ваша ответственность.
        </p>
      </footer>
    </div>
  );
}

function SectionHeader({
  label, count, color, dot
}: { label: string; count: number; color: string; dot?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      {dot && <span className="live-dot w-2 h-2 rounded-full" style={{ background: color }} />}
      <h2 className="font-display text-xl font-semibold tracking-wide" style={{ color }}>
        {label}
      </h2>
      <span
        className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium"
        style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
      >
        {count}
      </span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color}30, transparent)` }} />
    </div>
  );
}
