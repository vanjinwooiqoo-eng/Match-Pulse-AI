'use client';
// components/AnalysisBlock.tsx

import { AnalysisResult } from '@/types';
import { getConfidenceColor, getConfidenceLabel, getRiskColor, getRiskLabel, getFormColor } from '@/lib/helpers';

interface Props {
  analysis: AnalysisResult;
  homeTeamName: string;
  awayTeamName: string;
}

export default function AnalysisBlock({ analysis, homeTeamName, awayTeamName }: Props) {
  const { prediction, reasoning, keyFactors, additionalBets, riskLevel, disclaimer } = analysis;
  const confColor = getConfidenceColor(prediction.confidence);

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Главный прогноз */}
      <div className="rounded-xl overflow-hidden" style={{ boxShadow: `0 0 0 1px ${confColor}25, 0 8px 32px ${confColor}08` }}>
        <div className="px-5 py-3 flex items-center gap-2" style={{ background: `${confColor}10`, borderBottom: `1px solid ${confColor}20` }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: confColor }}>
            <path d="M12 2L13.5 8.5L20 7L15.5 12L20 17L13.5 15.5L12 22L10.5 15.5L4 17L8.5 12L4 7L10.5 8.5L12 2Z" fill="currentColor"/>
          </svg>
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: confColor }}>
            Основной прогноз
          </span>
        </div>

        <div className="p-5 bg-bg-card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Победитель */}
            <div>
              <p className="text-text-muted text-xs mb-1.5">Победитель</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-wide">
                {prediction.winnerName}
              </p>
              {prediction.scoreline && (
                <p className="text-text-secondary text-sm font-mono mt-1">
                  Счёт: <span className="text-text-primary font-medium">{prediction.scoreline}</span>
                </p>
              )}
            </div>

            {/* Уверенность */}
            <div className="sm:text-right">
              <p className="text-text-muted text-xs mb-2">Уверенность</p>
              <div className="flex sm:flex-row-reverse items-center gap-3">
                <div
                  className="text-3xl font-display font-bold"
                  style={{ color: confColor }}
                >
                  {prediction.confidence}%
                </div>
                <div className="flex-1 sm:w-28">
                  <div className="h-1.5 bg-bg-primary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full confidence-bar"
                      style={{
                        width: `${prediction.confidence}%`,
                        background: `linear-gradient(90deg, ${confColor}80, ${confColor})`,
                      }}
                    />
                  </div>
                  <p className="text-[10px] font-mono mt-1" style={{ color: confColor }}>
                    {getConfidenceLabel(prediction.confidence)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Обоснование */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3 flex items-center gap-2">
          <IconAnalysis />
          Обоснование
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed">{reasoning}</p>
      </div>

      {/* Ключевые факторы */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3 flex items-center gap-2">
          <IconFactors />
          Ключевые факторы
        </h3>
        <div className="space-y-2.5">
          {keyFactors.map((factor, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-cyan shrink-0" />
              <p className="text-sm text-text-secondary">{factor}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Дополнительные ставки */}
      <div className="glass rounded-xl p-5">
        <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-4 flex items-center gap-2">
          <IconBets />
          Дополнительные ставки
        </h3>
        <div className="space-y-3">
          {additionalBets.map((bet, i) => {
            const betColor = getConfidenceColor(bet.confidence);
            return (
              <div
                key={i}
                className="rounded-lg p-4 border"
                style={{
                  background: `${betColor}06`,
                  borderColor: `${betColor}20`,
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                      {bet.type}
                    </span>
                    <p className="font-display font-semibold text-base text-text-primary mt-0.5">
                      {bet.value}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    {bet.odds && (
                      <div className="font-mono text-lg font-bold" style={{ color: betColor }}>
                        {bet.odds.toFixed(2)}
                      </div>
                    )}
                    <div className="text-[10px] font-mono" style={{ color: betColor }}>
                      {bet.confidence}% уверенность
                    </div>
                  </div>
                </div>
                {/* Mini confidence bar */}
                <div className="h-0.5 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full confidence-bar"
                    style={{ width: `${bet.confidence}%`, background: betColor }}
                  />
                </div>
                <p className="text-text-muted text-xs mt-2">{bet.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Риск + Дисклеймер */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="glass rounded-xl p-4 flex-1">
          <p className="text-[10px] font-mono uppercase tracking-wider text-text-muted mb-1">Уровень риска</p>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: getRiskColor(riskLevel) }}
            />
            <span className="font-display font-semibold text-lg" style={{ color: getRiskColor(riskLevel) }}>
              {getRiskLabel(riskLevel)}
            </span>
          </div>
        </div>

        <div className="glass rounded-xl p-4 flex-[3]">
          <p className="text-[10px] font-mono uppercase tracking-wider text-text-muted mb-1">Предупреждение</p>
          <p className="text-xs text-text-muted">{disclaimer}</p>
        </div>
      </div>

      {/* Время генерации */}
      <p className="text-center text-[10px] text-text-muted font-mono">
        Анализ сгенерирован: {new Date(analysis.generatedAt).toLocaleString('ru-RU')}
      </p>
    </div>
  );
}

function IconAnalysis() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-text-muted">
      <path d="M9 12h6M9 16h4M7 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-2M9 3h6a1 1 0 010 2H9a1 1 0 010-2z"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconFactors() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-text-muted">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconBets() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-text-muted">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
