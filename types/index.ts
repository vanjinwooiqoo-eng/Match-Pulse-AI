// types/index.ts — Основные типы приложения

export type SportCategory = 'football' | 'basketball' | 'cs2' | 'dota2' | 'valorant' | 'lol' | 'other';
export type MatchStatus = 'upcoming' | 'live' | 'finished';
export type MatchSource = 'api-football' | 'pandascore' | 'mock';

export interface Team {
  id: string;
  name: string;
  logo?: string;
  country?: string;
  ranking?: number;
}

export interface Tournament {
  id: string;
  name: string;
  logo?: string;
  country?: string;
  tier?: 'S' | 'A' | 'B' | 'C';
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  tournament: Tournament;
  sport: SportCategory;
  status: MatchStatus;
  startTime: string; // ISO 8601
  score?: {
    home: number;
    away: number;
  };
  odds?: MatchOdds;
  source: MatchSource;
  streamUrl?: string;
  // Доп. данные для киберспорта
  bestOf?: number; // bo1, bo3, bo5
  maps?: string[];
}

export interface MatchOdds {
  home: number;
  draw?: number;
  away: number;
  bookmaker?: string;
}

// --- AI Анализ ---

export interface TeamStats {
  name: string;
  recentForm: string[]; // ['W','L','W','D','W']
  winRate: number; // 0-100
  avgGoals?: number;
  ranking?: number;
  keyPlayers?: string[];
  recentResults?: RecentResult[];
}

export interface RecentResult {
  opponent: string;
  result: 'W' | 'L' | 'D';
  score: string;
  date: string;
  tournament?: string;
}

export interface HeadToHead {
  totalMatches: number;
  homeWins: number;
  awayWins: number;
  draws: number;
  recentMeetings: RecentResult[];
}

export interface AnalysisInput {
  match: Match;
  homeStats: TeamStats;
  awayStats: TeamStats;
  headToHead: HeadToHead;
  context?: string; // Дополнительный контекст
}

export interface BetOption {
  type: string;
  value: string;
  confidence: number;
  odds?: number;
  description: string;
}

export interface AnalysisResult {
  matchId: string;
  prediction: {
    winner: 'home' | 'away' | 'draw';
    winnerName: string;
    confidence: number; // 0-100
    scoreline?: string;
  };
  reasoning: string;
  keyFactors: string[];
  additionalBets: BetOption[];
  riskLevel: 'low' | 'medium' | 'high';
  disclaimer: string;
  generatedAt: string;
}

// --- API ответы ---

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
  cached?: boolean;
}

export interface MatchesFilter {
  sport?: SportCategory | 'all';
  date?: string; // YYYY-MM-DD
  status?: MatchStatus;
}
