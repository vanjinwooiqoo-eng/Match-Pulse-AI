// lib/helpers.ts — Вспомогательные функции

import { SportCategory, MatchStatus } from '@/types';

// Форматирование даты
export function formatMatchTime(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const diffHours = diff / (1000 * 60 * 60);
  const diffDays = diffHours / 24;

  if (diffHours < 0 && diffHours > -3) return 'Идёт сейчас';
  if (diffHours >= 0 && diffHours < 1) {
    const mins = Math.floor(diff / (1000 * 60));
    return `Через ${mins} мин.`;
  }
  if (diffHours >= 1 && diffHours < 24) {
    return `Сегодня, ${date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
  }
  if (diffDays >= 1 && diffDays < 2) {
    return `Завтра, ${date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
  }
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export function formatFullDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Moscow',
  });
}

// Названия спортов
export function getSportLabel(sport: SportCategory): string {
  const labels: Record<SportCategory, string> = {
    football: 'Футбол',
    basketball: 'Баскетбол',
    cs2: 'CS2',
    dota2: 'Dota 2',
    valorant: 'Valorant',
    lol: 'LoL',
    other: 'Спорт',
  };
  return labels[sport] || sport;
}

// Цвета спортов
export function getSportColor(sport: SportCategory): string {
  const colors: Record<SportCategory, string> = {
    football: '#00FF88',
    basketball: '#FF6B35',
    cs2: '#00D4FF',
    dota2: '#FF3B5C',
    valorant: '#FF4655',
    lol: '#C89B3C',
    other: '#8B9CC8',
  };
  return colors[sport] || '#8B9CC8';
}

// Метка статуса
export function getStatusLabel(status: MatchStatus): string {
  const labels: Record<MatchStatus, string> = {
    upcoming: 'Скоро',
    live: 'LIVE',
    finished: 'Завершён',
  };
  return labels[status];
}

// Уровень уверенности
export function getConfidenceLabel(confidence: number): string {
  if (confidence >= 75) return 'Высокая';
  if (confidence >= 60) return 'Средняя';
  return 'Низкая';
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 75) return '#00FF88';
  if (confidence >= 60) return '#FFB800';
  return '#FF6B35';
}

// Уровень риска
export function getRiskLabel(risk: 'low' | 'medium' | 'high'): string {
  const labels = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };
  return labels[risk];
}

export function getRiskColor(risk: 'low' | 'medium' | 'high'): string {
  return { low: '#00FF88', medium: '#FFB800', high: '#FF3B5C' }[risk];
}

// Форма команды
export function getFormColor(result: string): string {
  switch (result) {
    case 'W': return '#00FF88';
    case 'L': return '#FF3B5C';
    case 'D': return '#8B9CC8';
    default: return '#4A5568';
  }
}

// Тир турнира
export function getTierLabel(tier?: string): string {
  return tier ? `Tier ${tier}` : '';
}

// Клиентский API-запрос
export async function fetchMatches(params?: Record<string, string>): Promise<Response> {
  const qs = params ? '?' + new URLSearchParams(params).toString() : '';
  return fetch(`/api/matches${qs}`);
}

export async function requestAnalysis(matchId: string): Promise<Response> {
  return fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ matchId }),
  });
}
