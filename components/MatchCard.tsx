'use client';
// components/MatchCard.tsx

import Link from 'next/link';
import { Match } from '@/types';
import { formatMatchTime, getSportLabel, getSportColor, getStatusLabel } from '@/lib/helpers';

interface Props {
  match: Match;
  index?: number;
}

export default function MatchCard({ match, index = 0 }: Props) {
  const sportColor = getSportColor(match.sport);
  const isLive = match.status === 'live';
  const isEsport = ['cs2', 'dota2', 'valorant', 'lol'].includes(match.sport);

  return (
    <Link href={`/match/${match.id}`} className="block">
      <div
        className="match-card glass glass-hover rounded-xl p-4 sm:p-5 cursor-pointer opacity-0 animate-fade-up"
        style={{ animationDelay: `${index * 0.06}s`, animationFillMode: 'forwards' }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            {/* Sport badge */}
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-wider uppercase"
              style={{ color: sportColor, background: `${sportColor}15`, border: `1px solid ${sportColor}30` }}
            >
              {getSportLabel(match.sport)}
            </span>

            {/* Tournament */}
            <span className="text-text-muted text-xs truncate max-w-[140px]">
              {match.tournament.name}
              {match.tournament.tier && (
                <span className="ml-1 text-text-muted opacity-50">· T{match.tournament.tier}</span>
              )}
            </span>
          </div>

          {/* Status / Time */}
          <div className="flex items-center gap-1.5 shrink-0">
            {isLive ? (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-red/10 border border-accent-red/25">
                <span className="live-dot w-1.5 h-1.5 rounded-full bg-accent-red" />
                <span className="text-accent-red text-[11px] font-bold font-mono tracking-wider">LIVE</span>
              </div>
            ) : (
              <span className="text-text-secondary text-xs font-mono">
                {formatMatchTime(match.startTime)}
              </span>
            )}
          </div>
        </div>

        {/* Teams */}
        <div className="flex items-center gap-3">
          {/* Home */}
          <div className="flex-1 flex items-center gap-2.5 min-w-0">
            <TeamLogo name={match.homeTeam.name} logo={match.homeTeam.logo} />
            <div className="min-w-0">
              <p className="font-display font-semibold text-base sm:text-lg text-text-primary truncate leading-tight tracking-wide">
                {match.homeTeam.name}
              </p>
              {match.homeTeam.ranking && (
                <p className="text-text-muted text-[10px] font-mono">#{match.homeTeam.ranking}</p>
              )}
            </div>
          </div>

          {/* Score / VS */}
          <div className="flex flex-col items-center gap-0.5 px-2 shrink-0">
            {match.score ? (
              <>
                <div className="flex items-center gap-2">
                  <span className={`font-display text-2xl font-bold ${match.score.home > match.score.away ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {match.score.home}
                  </span>
                  <span className="text-text-muted text-sm">:</span>
                  <span className={`font-display text-2xl font-bold ${match.score.away > match.score.home ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {match.score.away}
                  </span>
                </div>
                {match.bestOf && (
                  <span className="text-text-muted text-[10px] font-mono">BO{match.bestOf}</span>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center">
                <span className="text-text-muted text-lg font-display font-light tracking-widest">VS</span>
                {match.bestOf && (
                  <span className="text-text-muted text-[10px] font-mono">BO{match.bestOf}</span>
                )}
              </div>
            )}
          </div>

          {/* Away */}
          <div className="flex-1 flex items-center justify-end gap-2.5 min-w-0">
            <div className="min-w-0 text-right">
              <p className="font-display font-semibold text-base sm:text-lg text-text-primary truncate leading-tight tracking-wide">
                {match.awayTeam.name}
              </p>
              {match.awayTeam.ranking && (
                <p className="text-text-muted text-[10px] font-mono">#{match.awayTeam.ranking}</p>
              )}
            </div>
            <TeamLogo name={match.awayTeam.name} logo={match.awayTeam.logo} />
          </div>
        </div>

        {/* Footer: odds + analyse button hint */}
        {match.odds && (
          <div className="mt-3.5 pt-3 border-t border-border-subtle flex items-center justify-between">
            <div className="flex items-center gap-3">
              <OddsChip label={match.homeTeam.name.split(' ').pop()!} value={match.odds.home} />
              {match.odds.draw && <OddsChip label="Ничья" value={match.odds.draw} />}
              <OddsChip label={match.awayTeam.name.split(' ').pop()!} value={match.odds.away} />
            </div>
            <div className="flex items-center gap-1 text-accent-cyan text-[11px] font-mono group-hover:gap-2 transition-all">
              <span>Анализ</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5H8M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

function TeamLogo({ name, logo }: { name: string; logo?: string }) {
  if (logo && (logo.startsWith('http') || logo.startsWith('//'))) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt={name}
        className="w-8 h-8 rounded-full object-cover bg-bg-card"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
      />
    );
  }
  // Emoji или первая буква
  if (logo && logo.length <= 2) {
    return (
      <div className="w-8 h-8 rounded-full bg-bg-card border border-border-subtle flex items-center justify-center text-base">
        {logo}
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 border border-border-subtle flex items-center justify-center">
      <span className="text-xs font-bold text-text-secondary">{name[0]}</span>
    </div>
  );
}

function OddsChip({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-text-muted text-[10px] truncate max-w-[50px]">{label}</span>
      <span className="font-mono text-[11px] font-medium text-text-primary bg-bg-card px-1.5 py-0.5 rounded">
        {value.toFixed(2)}
      </span>
    </div>
  );
}
