'use client';
// components/Filters.tsx

import { SportCategory } from '@/types';
import { getSportColor, getSportLabel } from '@/lib/helpers';

interface Props {
  activeSport: SportCategory | 'all';
  onSportChange: (sport: SportCategory | 'all') => void;
  activeDate: string;
  onDateChange: (date: string) => void;
}

const SPORTS: (SportCategory | 'all')[] = ['all', 'football', 'basketball', 'cs2', 'dota2', 'valorant', 'lol'];

export default function Filters({ activeSport, onSportChange, activeDate, onDateChange }: Props) {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Sport filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none flex-1">
        {SPORTS.map(sport => {
          const isActive = activeSport === sport;
          const color = sport === 'all' ? '#8B9CC8' : getSportColor(sport as SportCategory);

          return (
            <button
              key={sport}
              onClick={() => onSportChange(sport)}
              className="flex-shrink-0 px-3 py-1.5 rounded-lg text-[11px] font-mono font-medium uppercase tracking-wider transition-all duration-200"
              style={isActive
                ? { background: `${color}18`, color, border: `1px solid ${color}40` }
                : { background: 'transparent', color: '#4A5568', border: '1px solid rgba(255,255,255,0.05)' }
              }
            >
              {sport === 'all' ? 'Все виды' : getSportLabel(sport as SportCategory)}
            </button>
          );
        })}
      </div>

      {/* Date filter */}
      <div className="flex items-center gap-1.5 shrink-0">
        {[
          { label: 'Сегодня', value: today },
          { label: 'Завтра', value: tomorrow },
          { label: 'Все', value: '' },
        ].map(({ label, value }) => (
          <button
            key={label}
            onClick={() => onDateChange(value)}
            className="px-3 py-1.5 rounded-lg text-[11px] font-mono font-medium tracking-wider transition-all duration-200"
            style={activeDate === value
              ? { background: 'rgba(0,212,255,0.1)', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.25)' }
              : { background: 'transparent', color: '#4A5568', border: '1px solid rgba(255,255,255,0.05)' }
            }
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
