'use client';
// app/match/[id]/page.tsx

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import AnalysisBlock from '@/components/AnalysisBlock';
import { AnalysisSkeleton } from '@/components/LoadingSpinner';
import { Match, AnalysisResult } from '@/types';
import { formatFullDate, getSportColor, getSportLabel, getFormColor } from '@/lib/helpers';

export default function MatchPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [match, setMatch] = useState<Match | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loadingMatch, setLoadingMatch] = useState(true);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Загружаем матч
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/matches');
        const json = await res.json();
        const found = json.data?.find((m: Match) => m.id === id);
        if (!found) {
          setError('Матч не найден');
        } else {
          setMatch(found);
        }
      } catch {
        setError('Ошибка загрузки матча');
      } finally {
        setLoadingMatch(false);
      }
    }
    load();
  }, [id]);

  // Запрос AI-анализа
  async function handleAnalyze() {
    if (loadingAnalysis) return;
    setLoadingAnalysis(true);
    setAnalysisError(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchId: id }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setAnalysis(json.data);
    } catch (e: unknown) {
      setAnalysisError('Не удалось получить анализ. Попробуйте ещё раз.');
    } finally {
      setLoadingAnalysis(false);
    }
  }

  if (loadingMatch) return <PageLoading />;
  if (error || !match) return <PageError message={error || 'Матч не найден'} />;

  const sportColor = getSportColor(match.sport);
  const isEsport = ['cs2', 'dota2', 'valorant', 'lol'].includes(match.sport);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Хлебные крошки */}
        <nav className="flex items-center gap-2 text-sm text-text-muted mb-6">
          <Link href="/" className="hover:text-text-secondary transition-colors">Матчи</Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-text-secondary truncate">
            {match.homeTeam.name} vs {match.awayTeam.name}
          </span>
        </nav>

        {/* Карточка матча */}
        <div className="glass rounded-2xl overflow-hidden mb-6">
          {/* Шапка с видом спорта */}
          <div
            className="px-5 py-3 flex items-center justify-between"
            style={{ background: `${sportColor}08`, borderBottom: `1px solid ${sportColor}20` }}
          >
            <div className="flex items-center gap-2">
              <span
                className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider"
                style={{ color: sportColor, background: `${sportColor}18`, border: `1px solid ${sportColor}35` }}
              >
                {getSportLabel(match.sport)}
              </span>
              <span className="text-text-muted text-sm">{match.tournament.name}</span>
              {match.tournament.tier && (
                <span className="text-text-muted text-xs opacity-60">· Tier {match.tournament.tier}</span>
              )}
            </div>

            {match.status === 'live' && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-red/10 border border-accent-red/25">
                <span className="live-dot w-1.5 h-1.5 rounded-full bg-accent-red" />
                <span className="text-accent-red text-xs font-bold font-mono tracking-wider">LIVE</span>
              </div>
            )}
          </div>

          {/* Команды */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              {/* Домашняя */}
              <TeamBlock
                name={match.homeTeam.name}
                logo={match.homeTeam.logo}
                ranking={match.homeTeam.ranking}
                country={match.homeTeam.country}
                side="left"
              />

              {/* Центр: счёт или VS */}
              <div className="flex flex-col items-center gap-2 shrink-0">
                {match.score ? (
                  <div className="flex items-center gap-3">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-text-primary">
                      {match.score.home}
                    </span>
                    <span className="text-text-muted text-2xl">:</span>
                    <span className="font-display text-4xl sm:text-5xl font-bold text-text-primary">
                      {match.score.away}
                    </span>
                  </div>
                ) : (
                  <span className="font-display text-3xl font-light text-text-muted tracking-widest">
                    VS
                  </span>
                )}
                {match.bestOf && (
                  <span className="text-text-muted text-xs font-mono">
                    Best of {match.bestOf}
                  </span>
                )}
              </div>

              {/* Гостевая */}
              <TeamBlock
                name={match.awayTeam.name}
                logo={match.awayTeam.logo}
                ranking={match.awayTeam.ranking}
                country={match.awayTeam.country}
                side="right"
              />
            </div>

            {/* Время матча */}
            <div className="mt-5 pt-4 border-t border-border-subtle text-center">
              <p className="text-text-muted text-sm">
                <span className="font-mono">🕐</span>{' '}
                {formatFullDate(match.startTime)}{' '}
                <span className="text-text-muted opacity-50">(МСК)</span>
              </p>
            </div>
          </div>

          {/* Коэффициенты */}
          {match.odds && (
            <div className="px-6 pb-5">
              <p className="text-[10px] font-mono uppercase tracking-widest text-text-muted mb-2">Коэффициенты</p>
              <div className="flex gap-2">
                <OddsBox label={`П1 · ${match.homeTeam.name.split(' ').slice(-1)[0]}`} value={match.odds.home} color={sportColor} />
                {match.odds.draw && <OddsBox label="Ничья" value={match.odds.draw} color="#8B9CC8" />}
                <OddsBox label={`П2 · ${match.awayTeam.name.split(' ').slice(-1)[0]}`} value={match.odds.away} color={sportColor} />
              </div>
            </div>
          )}
        </div>

        {/* Кнопка анализа */}
        {!analysis && (
          <div className="mb-6">
            <button
              onClick={handleAnalyze}
              disabled={loadingAnalysis}
              className="w-full py-4 rounded-xl font-display font-semibold text-lg tracking-wide transition-all duration-200 relative overflow-hidden group"
              style={{
                background: loadingAnalysis
                  ? 'rgba(0,212,255,0.05)'
                  : 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(123,47,255,0.15))',
                border: '1px solid rgba(0,212,255,0.3)',
                color: loadingAnalysis ? 'rgba(0,212,255,0.4)' : '#00D4FF',
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(123,47,255,0.08))' }}
              />

              <div className="relative flex items-center justify-center gap-3">
                {loadingAnalysis ? (
                  <>
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeDasharray="28 8" strokeLinecap="round"/>
                    </svg>
                    <span>AI анализирует матч...</span>
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z"
                        fill="currentColor" opacity="0.8"/>
                    </svg>
                    <span>Сделать AI-анализ</span>
                    <span className="text-xs opacity-60 font-body font-normal">· прогноз + ставки</span>
                  </>
                )}
              </div>
            </button>

            {loadingAnalysis && (
              <div className="mt-4">
                <AnalysisSkeleton />
              </div>
            )}

            {analysisError && (
              <p className="mt-3 text-center text-sm text-accent-red">{analysisError}</p>
            )}
          </div>
        )}

        {/* Блок с анализом */}
        {analysis && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-accent-cyan to-accent-violet" />
              <h2 className="font-display text-xl font-semibold tracking-wide text-accent-cyan">
                AI-Анализ матча
              </h2>
              <button
                onClick={() => { setAnalysis(null); }}
                className="ml-auto text-xs text-text-muted hover:text-text-secondary font-mono transition-colors"
              >
                Обновить
              </button>
            </div>
            <AnalysisBlock
              analysis={analysis}
              homeTeamName={match.homeTeam.name}
              awayTeamName={match.awayTeam.name}
            />
          </div>
        )}

        {/* Назад */}
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-secondary text-sm transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Все матчи
          </Link>
        </div>
      </main>
    </div>
  );
}

// --- Sub-components ---

function TeamBlock({
  name, logo, ranking, country, side
}: { name: string; logo?: string; ranking?: number; country?: string; side: 'left' | 'right' }) {
  const isRight = side === 'right';
  return (
    <div className={`flex-1 flex flex-col items-center gap-2 ${isRight ? 'items-end' : 'items-start'} sm:items-center`}>
      <TeamLogoLg name={name} logo={logo} />
      <div className={`text-center ${isRight ? 'text-right sm:text-center' : 'text-left sm:text-center'}`}>
        <p className="font-display font-bold text-lg sm:text-xl text-text-primary leading-tight tracking-wide">
          {name}
        </p>
        <div className="flex items-center justify-center gap-2 mt-0.5">
          {ranking && (
            <span className="text-text-muted text-xs font-mono">#{ranking}</span>
          )}
          {country && (
            <span className="text-text-muted text-xs opacity-70">{country}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function TeamLogoLg({ name, logo }: { name: string; logo?: string }) {
  if (logo && logo.startsWith('http')) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logo} alt={name} className="w-16 h-16 rounded-full object-cover" />
    );
  }
  if (logo && logo.length <= 2) {
    return (
      <div className="w-16 h-16 rounded-full bg-bg-card border border-border-subtle flex items-center justify-center text-3xl">
        {logo}
      </div>
    );
  }
  return (
    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan/25 to-accent-violet/25 border border-border-subtle flex items-center justify-center">
      <span className="font-display text-2xl font-bold text-text-secondary">{name[0]}</span>
    </div>
  );
}

function OddsBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div
      className="flex-1 rounded-lg px-3 py-2 text-center"
      style={{ background: `${color}08`, border: `1px solid ${color}20` }}
    >
      <p className="text-[10px] font-mono text-text-muted truncate mb-0.5">{label}</p>
      <p className="font-mono font-bold text-base" style={{ color }}>{value.toFixed(2)}</p>
    </div>
  );
}

function PageLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <svg className="animate-spin w-10 h-10 text-accent-cyan" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeDasharray="28 8" strokeLinecap="round"/>
        </svg>
        <p className="text-text-muted text-sm font-mono">Загрузка матча...</p>
      </div>
    </div>
  );
}

function PageError({ message }: { message: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-4xl mb-4">⚠️</p>
        <p className="text-text-secondary mb-4">{message}</p>
        <Link href="/" className="text-accent-cyan text-sm underline">← Вернуться к матчам</Link>
      </div>
    </div>
  );
}
