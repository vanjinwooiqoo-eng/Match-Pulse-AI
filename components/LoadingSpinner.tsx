'use client';
// components/LoadingSpinner.tsx

interface Props {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function LoadingSpinner({ text = 'Загрузка...', size = 'md' }: Props) {
  const dim = size === 'sm' ? 24 : size === 'lg' ? 56 : 36;
  const stroke = size === 'sm' ? 2 : 2.5;

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div style={{ width: dim, height: dim }} className="relative">
        <svg
          width={dim}
          height={dim}
          viewBox="0 0 36 36"
          fill="none"
          className="animate-spin-slow"
          style={{ animation: 'spin 1.2s linear infinite' }}
        >
          <circle
            cx="18" cy="18" r="14"
            stroke="#1E2A40"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx="18" cy="18" r="14"
            stroke="url(#spin-grad)"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray="60 30"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="spin-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#7B2FFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {text && (
        <p className="text-text-secondary text-xs font-mono tracking-wider animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}

// Скелетон для карточек матчей
export function MatchCardSkeleton() {
  return (
    <div className="glass rounded-xl p-5 space-y-3">
      <div className="flex justify-between">
        <div className="h-5 w-20 rounded-full shimmer-loading bg-bg-hover" />
        <div className="h-5 w-24 rounded-full shimmer-loading bg-bg-hover" />
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full shimmer-loading bg-bg-hover" />
          <div className="h-5 w-32 rounded shimmer-loading bg-bg-hover" />
        </div>
        <div className="h-7 w-10 rounded shimmer-loading bg-bg-hover" />
        <div className="flex-1 flex items-center justify-end gap-3">
          <div className="h-5 w-32 rounded shimmer-loading bg-bg-hover" />
          <div className="w-8 h-8 rounded-full shimmer-loading bg-bg-hover" />
        </div>
      </div>
      <div className="pt-2 border-t border-border-subtle flex gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-4 w-16 rounded shimmer-loading bg-bg-hover" />
        ))}
      </div>
    </div>
  );
}

// Скелетон анализа
export function AnalysisSkeleton() {
  return (
    <div className="space-y-4">
      {[200, 120, 150, 180].map((h, i) => (
        <div
          key={i}
          className="glass rounded-xl shimmer-loading bg-bg-hover"
          style={{ height: h }}
        />
      ))}
    </div>
  );
}
