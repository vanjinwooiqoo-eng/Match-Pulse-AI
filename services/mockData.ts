// services/mockData.ts — Реалистичные mock-данные для fallback

import { Match, TeamStats, HeadToHead, MatchOdds } from '@/types';

const now = new Date();
const addHours = (h: number) => new Date(now.getTime() + h * 3600000).toISOString();
const subHours = (h: number) => new Date(now.getTime() - h * 3600000).toISOString();

export const MOCK_MATCHES: Match[] = [
  // --- ФУТБОЛ ---
  {
    id: 'football-1',
    homeTeam: { id: 'mci', name: 'Manchester City', logo: '🏙️', country: 'England', ranking: 1 },
    awayTeam: { id: 'rma', name: 'Real Madrid', logo: '👑', country: 'Spain', ranking: 2 },
    tournament: { id: 'ucl', name: 'Лига чемпионов UEFA', tier: 'S' },
    sport: 'football',
    status: 'upcoming',
    startTime: addHours(3),
    odds: { home: 2.10, draw: 3.40, away: 3.20 },
    source: 'mock',
  },
  {
    id: 'football-2',
    homeTeam: { id: 'bar', name: 'FC Barcelona', logo: '🔵🔴', country: 'Spain', ranking: 3 },
    awayTeam: { id: 'bay', name: 'Bayern München', logo: '🔴', country: 'Germany', ranking: 4 },
    tournament: { id: 'ucl', name: 'Лига чемпионов UEFA', tier: 'S' },
    sport: 'football',
    status: 'upcoming',
    startTime: addHours(6),
    odds: { home: 1.95, draw: 3.60, away: 3.80 },
    source: 'mock',
  },
  {
    id: 'football-3',
    homeTeam: { id: 'che', name: 'Chelsea FC', logo: '💙', country: 'England' },
    awayTeam: { id: 'ars', name: 'Arsenal FC', logo: '❤️', country: 'England' },
    tournament: { id: 'epl', name: 'Английская Премьер-лига', tier: 'A' },
    sport: 'football',
    status: 'live',
    startTime: subHours(1),
    score: { home: 1, away: 1 },
    odds: { home: 2.50, draw: 3.20, away: 2.80 },
    source: 'mock',
  },
  {
    id: 'football-4',
    homeTeam: { id: 'psg', name: 'Paris Saint-Germain', logo: '🗼', country: 'France' },
    awayTeam: { id: 'liv', name: 'Liverpool FC', logo: '🔴', country: 'England' },
    tournament: { id: 'ucl', name: 'Лига чемпионов UEFA', tier: 'S' },
    sport: 'football',
    status: 'upcoming',
    startTime: addHours(24),
    odds: { home: 2.20, draw: 3.30, away: 3.10 },
    source: 'mock',
  },
  // --- БАСКЕТБОЛ ---
  {
    id: 'basketball-1',
    homeTeam: { id: 'gsw', name: 'Golden State Warriors', logo: '💛', country: 'USA', ranking: 5 },
    awayTeam: { id: 'lal', name: 'Los Angeles Lakers', logo: '💜', country: 'USA', ranking: 8 },
    tournament: { id: 'nba', name: 'NBA Regular Season', tier: 'S' },
    sport: 'basketball',
    status: 'upcoming',
    startTime: addHours(5),
    odds: { home: 1.75, away: 2.05 },
    source: 'mock',
  },
  {
    id: 'basketball-2',
    homeTeam: { id: 'bos', name: 'Boston Celtics', logo: '🍀', country: 'USA', ranking: 1 },
    awayTeam: { id: 'mia', name: 'Miami Heat', logo: '🔥', country: 'USA', ranking: 7 },
    tournament: { id: 'nba', name: 'NBA Playoffs', tier: 'S' },
    sport: 'basketball',
    status: 'upcoming',
    startTime: addHours(28),
    odds: { home: 1.55, away: 2.45 },
    source: 'mock',
  },
  // --- CS2 ---
  {
    id: 'cs2-1',
    homeTeam: { id: 'navi', name: "Natus Vincere", logo: '💛', country: 'Ukraine', ranking: 1 },
    awayTeam: { id: 'g2', name: 'G2 Esports', logo: '🦁', country: 'Europe', ranking: 3 },
    tournament: { id: 'blast-major', name: 'BLAST Premier Spring Final', tier: 'S' },
    sport: 'cs2',
    status: 'upcoming',
    startTime: addHours(2),
    bestOf: 3,
    odds: { home: 1.85, away: 1.95 },
    source: 'mock',
  },
  {
    id: 'cs2-2',
    homeTeam: { id: 'vitality', name: 'Team Vitality', logo: '🐝', country: 'France', ranking: 2 },
    awayTeam: { id: 'faze', name: 'FaZe Clan', logo: '💥', country: 'International', ranking: 4 },
    tournament: { id: 'esl-pro', name: 'ESL Pro League S19', tier: 'A' },
    sport: 'cs2',
    status: 'live',
    startTime: subHours(0.5),
    bestOf: 3,
    score: { home: 1, away: 0 },
    odds: { home: 1.65, away: 2.20 },
    source: 'mock',
  },
  {
    id: 'cs2-3',
    homeTeam: { id: 'spirit', name: 'Team Spirit', logo: '👻', country: 'Russia', ranking: 5 },
    awayTeam: { id: 'mouz', name: 'MOUZ', logo: '🐭', country: 'Germany', ranking: 6 },
    tournament: { id: 'iem', name: 'IEM Dallas 2025', tier: 'A' },
    sport: 'cs2',
    status: 'upcoming',
    startTime: addHours(8),
    bestOf: 1,
    odds: { home: 2.10, away: 1.75 },
    source: 'mock',
  },
  // --- DOTA 2 ---
  {
    id: 'dota2-1',
    homeTeam: { id: 'tl', name: 'Team Liquid', logo: '💧', country: 'Europe', ranking: 2 },
    awayTeam: { id: 'eg', name: 'Evil Geniuses', logo: '😈', country: 'USA', ranking: 5 },
    tournament: { id: 'ti', name: 'The International 2025', tier: 'S' },
    sport: 'dota2',
    status: 'upcoming',
    startTime: addHours(10),
    bestOf: 3,
    odds: { home: 1.60, away: 2.30 },
    source: 'mock',
  },
  {
    id: 'dota2-2',
    homeTeam: { id: 'og', name: 'OG', logo: '🌿', country: 'Europe', ranking: 3 },
    awayTeam: { id: 'psg-lgd', name: 'PSG.LGD', logo: '🐉', country: 'China', ranking: 1 },
    tournament: { id: 'dpc', name: 'DPC Major Spring 2025', tier: 'A' },
    sport: 'dota2',
    status: 'upcoming',
    startTime: addHours(14),
    bestOf: 2,
    odds: { home: 2.40, away: 1.55 },
    source: 'mock',
  },
  // --- VALORANT ---
  {
    id: 'val-1',
    homeTeam: { id: 'sen', name: 'Sentinels', logo: '⚔️', country: 'USA', ranking: 3 },
    awayTeam: { id: 'fnatic', name: 'Fnatic', logo: '🦊', country: 'UK', ranking: 2 },
    tournament: { id: 'vct', name: 'VCT Champions 2025', tier: 'S' },
    sport: 'valorant',
    status: 'upcoming',
    startTime: addHours(18),
    bestOf: 3,
    odds: { home: 2.00, away: 1.80 },
    source: 'mock',
  },
];

// --- Статистика команд (mock) — все команды из MOCK_MATCHES ---

export const MOCK_TEAM_STATS: Record<string, TeamStats> = {
  // ---- ФУТБОЛ ----
  mci: {
    name: 'Manchester City',
    recentForm: ['W', 'W', 'D', 'W', 'W'],
    winRate: 78,
    avgGoals: 2.8,
    ranking: 1,
    keyPlayers: ['Haaland', 'De Bruyne', 'Rodri'],
    recentResults: [
      { opponent: 'Arsenal', result: 'W', score: '3-1', date: '2025-03-15', tournament: 'EPL' },
      { opponent: 'Brest', result: 'W', score: '4-0', date: '2025-03-10', tournament: 'UCL' },
      { opponent: 'Newcastle', result: 'D', score: '2-2', date: '2025-03-05', tournament: 'EPL' },
      { opponent: 'Chelsea', result: 'W', score: '2-0', date: '2025-02-28', tournament: 'EPL' },
      { opponent: 'Club Brugge', result: 'W', score: '3-1', date: '2025-02-20', tournament: 'UCL' },
    ],
  },
  rma: {
    name: 'Real Madrid',
    recentForm: ['W', 'L', 'W', 'W', 'D'],
    winRate: 72,
    avgGoals: 2.5,
    ranking: 2,
    keyPlayers: ['Mbappé', 'Bellingham', 'Vinicius Jr'],
    recentResults: [
      { opponent: 'Atlético Madrid', result: 'W', score: '2-1', date: '2025-03-16', tournament: 'LaLiga' },
      { opponent: 'Inter Milan', result: 'L', score: '0-1', date: '2025-03-11', tournament: 'UCL' },
      { opponent: 'Getafe', result: 'W', score: '3-0', date: '2025-03-07', tournament: 'LaLiga' },
      { opponent: 'Sevilla', result: 'W', score: '2-0', date: '2025-03-01', tournament: 'LaLiga' },
      { opponent: 'Manchester City', result: 'D', score: '1-1', date: '2025-02-19', tournament: 'UCL' },
    ],
  },
  bar: {
    name: 'FC Barcelona',
    recentForm: ['W', 'W', 'W', 'D', 'W'],
    winRate: 75,
    avgGoals: 3.1,
    ranking: 3,
    keyPlayers: ['Lewandowski', 'Yamal', 'Pedri'],
    recentResults: [
      { opponent: 'Sevilla', result: 'W', score: '4-1', date: '2025-03-18', tournament: 'LaLiga' },
      { opponent: 'Napoli', result: 'W', score: '3-1', date: '2025-03-12', tournament: 'UCL' },
      { opponent: 'Villarreal', result: 'W', score: '2-0', date: '2025-03-07', tournament: 'LaLiga' },
      { opponent: 'Getafe', result: 'D', score: '1-1', date: '2025-03-01', tournament: 'LaLiga' },
      { opponent: 'Benfica', result: 'W', score: '5-0', date: '2025-02-20', tournament: 'UCL' },
    ],
  },
  bay: {
    name: 'Bayern München',
    recentForm: ['W', 'D', 'L', 'W', 'W'],
    winRate: 67,
    avgGoals: 2.4,
    ranking: 4,
    keyPlayers: ['Kane', 'Müller', 'Kimmich'],
    recentResults: [
      { opponent: 'Dortmund', result: 'W', score: '2-1', date: '2025-03-17', tournament: 'Bundesliga' },
      { opponent: 'Inter Milan', result: 'D', score: '2-2', date: '2025-03-11', tournament: 'UCL' },
      { opponent: 'Leverkusen', result: 'L', score: '1-3', date: '2025-03-06', tournament: 'Bundesliga' },
      { opponent: 'Stuttgart', result: 'W', score: '3-0', date: '2025-03-01', tournament: 'Bundesliga' },
      { opponent: 'Shakhtar', result: 'W', score: '4-2', date: '2025-02-19', tournament: 'UCL' },
    ],
  },
  che: {
    name: 'Chelsea FC',
    recentForm: ['D', 'W', 'L', 'W', 'D'],
    winRate: 55,
    avgGoals: 1.9,
    ranking: 6,
    keyPlayers: ['Palmer', 'Jackson', 'Caicedo'],
    recentResults: [
      { opponent: 'Man City', result: 'D', score: '1-1', date: '2025-03-16', tournament: 'EPL' },
      { opponent: 'Leicester', result: 'W', score: '3-0', date: '2025-03-10', tournament: 'EPL' },
      { opponent: 'Arsenal', result: 'L', score: '0-2', date: '2025-03-04', tournament: 'EPL' },
      { opponent: 'Brentford', result: 'W', score: '2-1', date: '2025-02-27', tournament: 'EPL' },
      { opponent: 'Everton', result: 'D', score: '1-1', date: '2025-02-22', tournament: 'EPL' },
    ],
  },
  ars: {
    name: 'Arsenal FC',
    recentForm: ['W', 'W', 'W', 'L', 'W'],
    winRate: 71,
    avgGoals: 2.2,
    ranking: 4,
    keyPlayers: ['Saka', 'Ødegaard', 'Havertz'],
    recentResults: [
      { opponent: 'Chelsea', result: 'W', score: '2-0', date: '2025-03-04', tournament: 'EPL' },
      { opponent: 'Porto', result: 'W', score: '3-1', date: '2025-02-26', tournament: 'UCL' },
      { opponent: 'Man United', result: 'W', score: '1-0', date: '2025-02-22', tournament: 'EPL' },
      { opponent: 'Man City', result: 'L', score: '1-3', date: '2025-02-15', tournament: 'EPL' },
      { opponent: 'Newcastle', result: 'W', score: '2-0', date: '2025-02-08', tournament: 'EPL' },
    ],
  },
  psg: {
    name: 'Paris Saint-Germain',
    recentForm: ['W', 'W', 'D', 'W', 'L'],
    winRate: 69,
    avgGoals: 2.6,
    ranking: 5,
    keyPlayers: ['Dembélé', 'Barcola', 'Vitinha'],
    recentResults: [
      { opponent: 'Lyon', result: 'W', score: '3-0', date: '2025-03-17', tournament: 'Ligue 1' },
      { opponent: 'Monaco', result: 'W', score: '2-1', date: '2025-03-12', tournament: 'Ligue 1' },
      { opponent: 'Brest', result: 'D', score: '1-1', date: '2025-03-06', tournament: 'Ligue 1' },
      { opponent: 'Arsenal', result: 'W', score: '1-0', date: '2025-02-25', tournament: 'UCL' },
      { opponent: 'Marseille', result: 'L', score: '0-1', date: '2025-02-19', tournament: 'Ligue 1' },
    ],
  },
  liv: {
    name: 'Liverpool FC',
    recentForm: ['W', 'W', 'W', 'W', 'D'],
    winRate: 80,
    avgGoals: 2.7,
    ranking: 3,
    keyPlayers: ['Salah', 'Núñez', 'Alexander-Arnold'],
    recentResults: [
      { opponent: 'Man United', result: 'W', score: '3-0', date: '2025-03-16', tournament: 'EPL' },
      { opponent: 'Lille', result: 'W', score: '2-1', date: '2025-03-11', tournament: 'UCL' },
      { opponent: 'Tottenham', result: 'W', score: '2-0', date: '2025-03-05', tournament: 'EPL' },
      { opponent: 'Southampton', result: 'W', score: '4-1', date: '2025-02-28', tournament: 'EPL' },
      { opponent: 'Man City', result: 'D', score: '1-1', date: '2025-02-22', tournament: 'EPL' },
    ],
  },
  // ---- БАСКЕТБОЛ ----
  gsw: {
    name: 'Golden State Warriors',
    recentForm: ['W', 'L', 'W', 'W', 'W'],
    winRate: 62,
    ranking: 5,
    keyPlayers: ['Curry', 'Thompson', 'Green'],
    recentResults: [
      { opponent: 'Sacramento Kings', result: 'W', score: '118-105', date: '2025-03-19', tournament: 'NBA' },
      { opponent: 'Denver Nuggets', result: 'L', score: '108-115', date: '2025-03-15', tournament: 'NBA' },
      { opponent: 'Portland', result: 'W', score: '122-101', date: '2025-03-12', tournament: 'NBA' },
      { opponent: 'Memphis', result: 'W', score: '116-109', date: '2025-03-09', tournament: 'NBA' },
      { opponent: 'New Orleans', result: 'W', score: '130-118', date: '2025-03-05', tournament: 'NBA' },
    ],
  },
  lal: {
    name: 'Los Angeles Lakers',
    recentForm: ['L', 'W', 'L', 'W', 'L'],
    winRate: 48,
    ranking: 8,
    keyPlayers: ['LeBron James', 'Anthony Davis', "D'Angelo Russell"],
    recentResults: [
      { opponent: 'Phoenix Suns', result: 'L', score: '108-118', date: '2025-03-18', tournament: 'NBA' },
      { opponent: 'Utah Jazz', result: 'W', score: '128-110', date: '2025-03-14', tournament: 'NBA' },
      { opponent: 'Denver Nuggets', result: 'L', score: '99-112', date: '2025-03-11', tournament: 'NBA' },
      { opponent: 'OKC Thunder', result: 'W', score: '115-107', date: '2025-03-07', tournament: 'NBA' },
      { opponent: 'Boston Celtics', result: 'L', score: '105-122', date: '2025-03-04', tournament: 'NBA' },
    ],
  },
  bos: {
    name: 'Boston Celtics',
    recentForm: ['W', 'W', 'W', 'D', 'W'],
    winRate: 74,
    ranking: 1,
    keyPlayers: ['Tatum', 'Brown', 'White'],
    recentResults: [
      { opponent: 'LA Lakers', result: 'W', score: '122-105', date: '2025-03-04', tournament: 'NBA' },
      { opponent: 'Cleveland', result: 'W', score: '119-110', date: '2025-03-01', tournament: 'NBA' },
      { opponent: 'Philly', result: 'W', score: '130-115', date: '2025-02-26', tournament: 'NBA' },
      { opponent: 'Milwaukee', result: 'L', score: '108-114', date: '2025-02-22', tournament: 'NBA' },
      { opponent: 'Miami Heat', result: 'W', score: '116-99', date: '2025-02-18', tournament: 'NBA' },
    ],
  },
  mia: {
    name: 'Miami Heat',
    recentForm: ['W', 'L', 'W', 'L', 'W'],
    winRate: 51,
    ranking: 7,
    keyPlayers: ['Butler', 'Adebayo', 'Herro'],
    recentResults: [
      { opponent: 'Washington', result: 'W', score: '114-98', date: '2025-03-17', tournament: 'NBA' },
      { opponent: 'Boston', result: 'L', score: '99-116', date: '2025-02-18', tournament: 'NBA' },
      { opponent: 'Atlanta', result: 'W', score: '120-108', date: '2025-02-15', tournament: 'NBA' },
      { opponent: 'Milwaukee', result: 'L', score: '103-117', date: '2025-02-11', tournament: 'NBA' },
      { opponent: 'Charlotte', result: 'W', score: '118-104', date: '2025-02-08', tournament: 'NBA' },
    ],
  },
  // ---- CS2 ----
  navi: {
    name: 'Natus Vincere',
    recentForm: ['W', 'W', 'L', 'W', 'W'],
    winRate: 74,
    ranking: 1,
    keyPlayers: ['s1mple', 'electronic', 'b1t'],
    recentResults: [
      { opponent: 'Team Vitality', result: 'W', score: '2-0', date: '2025-03-18', tournament: 'BLAST' },
      { opponent: 'FaZe Clan', result: 'W', score: '2-1', date: '2025-03-12', tournament: 'ESL Pro League' },
      { opponent: 'G2 Esports', result: 'L', score: '0-2', date: '2025-03-05', tournament: 'IEM' },
      { opponent: 'MOUZ', result: 'W', score: '2-0', date: '2025-02-27', tournament: 'ESL Pro League' },
      { opponent: 'Team Spirit', result: 'W', score: '2-1', date: '2025-02-20', tournament: 'BLAST' },
    ],
  },
  g2: {
    name: 'G2 Esports',
    recentForm: ['W', 'W', 'W', 'L', 'W'],
    winRate: 70,
    ranking: 3,
    keyPlayers: ['NiKo', 'huNter-', 'jks'],
    recentResults: [
      { opponent: 'FaZe Clan', result: 'W', score: '2-0', date: '2025-03-20', tournament: 'IEM' },
      { opponent: 'MOUZ', result: 'W', score: '2-1', date: '2025-03-14', tournament: 'ESL Pro League' },
      { opponent: "Na'Vi", result: 'W', score: '2-0', date: '2025-03-05', tournament: 'IEM' },
      { opponent: 'Team Vitality', result: 'L', score: '1-2', date: '2025-02-28', tournament: 'BLAST' },
      { opponent: 'Team Spirit', result: 'W', score: '2-0', date: '2025-02-22', tournament: 'ESL Pro League' },
    ],
  },
  vitality: {
    name: 'Team Vitality',
    recentForm: ['W', 'W', 'L', 'W', 'W'],
    winRate: 72,
    ranking: 2,
    keyPlayers: ['ZywOo', 'apEX', 'Spinx'],
    recentResults: [
      { opponent: "Na'Vi", result: 'L', score: '0-2', date: '2025-03-18', tournament: 'BLAST' },
      { opponent: 'MOUZ', result: 'W', score: '2-0', date: '2025-03-13', tournament: 'ESL Pro League' },
      { opponent: 'FaZe Clan', result: 'W', score: '2-1', date: '2025-03-08', tournament: 'BLAST' },
      { opponent: 'G2 Esports', result: 'W', score: '2-1', date: '2025-02-28', tournament: 'BLAST' },
      { opponent: 'Team Spirit', result: 'W', score: '2-0', date: '2025-02-20', tournament: 'IEM' },
    ],
  },
  faze: {
    name: 'FaZe Clan',
    recentForm: ['L', 'W', 'L', 'W', 'L'],
    winRate: 58,
    ranking: 4,
    keyPlayers: ['karrigan', 'ropz', 'broky'],
    recentResults: [
      { opponent: 'G2 Esports', result: 'L', score: '0-2', date: '2025-03-20', tournament: 'IEM' },
      { opponent: 'Team Spirit', result: 'W', score: '2-1', date: '2025-03-15', tournament: 'ESL Pro League' },
      { opponent: 'Team Vitality', result: 'L', score: '1-2', date: '2025-03-08', tournament: 'BLAST' },
      { opponent: 'MOUZ', result: 'W', score: '2-0', date: '2025-03-02', tournament: 'ESL Pro League' },
      { opponent: "Na'Vi", result: 'L', score: '1-2', date: '2025-02-25', tournament: 'ESL Pro League' },
    ],
  },
  spirit: {
    name: 'Team Spirit',
    recentForm: ['L', 'W', 'W', 'L', 'W'],
    winRate: 60,
    ranking: 5,
    keyPlayers: ['donk', 'magixx', 'chopper'],
    recentResults: [
      { opponent: 'FaZe Clan', result: 'L', score: '1-2', date: '2025-03-15', tournament: 'ESL Pro League' },
      { opponent: 'MOUZ', result: 'W', score: '2-0', date: '2025-03-10', tournament: 'IEM' },
      { opponent: 'Team Vitality', result: 'W', score: '2-1', date: '2025-03-05', tournament: 'IEM' },
      { opponent: "Na'Vi", result: 'L', score: '1-2', date: '2025-02-20', tournament: 'BLAST' },
      { opponent: 'G2 Esports', result: 'W', score: '2-1', date: '2025-02-15', tournament: 'ESL Pro League' },
    ],
  },
  mouz: {
    name: 'MOUZ',
    recentForm: ['L', 'L', 'W', 'W', 'L'],
    winRate: 54,
    ranking: 6,
    keyPlayers: ['torzsi', 'siuhy', 'xertioN'],
    recentResults: [
      { opponent: 'Team Vitality', result: 'L', score: '0-2', date: '2025-03-13', tournament: 'ESL Pro League' },
      { opponent: 'Team Spirit', result: 'L', score: '0-2', date: '2025-03-10', tournament: 'IEM' },
      { opponent: "Na'Vi", result: 'W', score: '2-1', date: '2025-03-05', tournament: 'IEM' },
      { opponent: 'FaZe Clan', result: 'W', score: '2-0', date: '2025-02-28', tournament: 'ESL Pro League' },
      { opponent: 'G2 Esports', result: 'L', score: '1-2', date: '2025-02-22', tournament: 'ESL Pro League' },
    ],
  },
  // ---- DOTA 2 ----
  tl: {
    name: 'Team Liquid',
    recentForm: ['W', 'W', 'L', 'W', 'D'],
    winRate: 63,
    ranking: 2,
    keyPlayers: ['Miracle-', 'MATUMBAMAN', 'MinD_ContRoL'],
    recentResults: [
      { opponent: 'OG', result: 'W', score: '2-0', date: '2025-03-19', tournament: 'DPC' },
      { opponent: 'PSG.LGD', result: 'W', score: '2-1', date: '2025-03-12', tournament: 'DPC Major' },
      { opponent: 'Evil Geniuses', result: 'L', score: '0-2', date: '2025-03-06', tournament: 'DPC' },
      { opponent: 'Tundra', result: 'W', score: '2-0', date: '2025-02-28', tournament: 'DPC' },
      { opponent: 'Gaimin Gladiators', result: 'D', score: '1-1', date: '2025-02-20', tournament: 'DPC' },
    ],
  },
  eg: {
    name: 'Evil Geniuses',
    recentForm: ['W', 'L', 'W', 'L', 'L'],
    winRate: 48,
    ranking: 5,
    keyPlayers: ['Arteezy', 'Cr1t-', 'Fly'],
    recentResults: [
      { opponent: 'OG', result: 'W', score: '2-1', date: '2025-03-17', tournament: 'DPC' },
      { opponent: 'Team Liquid', result: 'W', score: '2-0', date: '2025-03-06', tournament: 'DPC' },
      { opponent: 'PSG.LGD', result: 'L', score: '0-2', date: '2025-03-01', tournament: 'DPC Major' },
      { opponent: 'Gaimin', result: 'L', score: '1-2', date: '2025-02-25', tournament: 'DPC' },
      { opponent: 'Tundra', result: 'L', score: '0-2', date: '2025-02-19', tournament: 'DPC' },
    ],
  },
  og: {
    name: 'OG',
    recentForm: ['L', 'W', 'L', 'L', 'W'],
    winRate: 44,
    ranking: 3,
    keyPlayers: ['Ceb', 'Topson', 'ana'],
    recentResults: [
      { opponent: 'Team Liquid', result: 'L', score: '0-2', date: '2025-03-19', tournament: 'DPC' },
      { opponent: 'Evil Geniuses', result: 'L', score: '1-2', date: '2025-03-17', tournament: 'DPC' },
      { opponent: 'Tundra', result: 'W', score: '2-1', date: '2025-03-10', tournament: 'DPC' },
      { opponent: 'PSG.LGD', result: 'L', score: '0-2', date: '2025-03-04', tournament: 'DPC Major' },
      { opponent: 'Gaimin', result: 'W', score: '2-0', date: '2025-02-26', tournament: 'DPC' },
    ],
  },
  'psg-lgd': {
    name: 'PSG.LGD',
    recentForm: ['W', 'W', 'W', 'L', 'W'],
    winRate: 76,
    ranking: 1,
    keyPlayers: ['ame', 'NothingToSay', 'Faith_bian'],
    recentResults: [
      { opponent: 'Evil Geniuses', result: 'W', score: '2-0', date: '2025-03-01', tournament: 'DPC Major' },
      { opponent: 'OG', result: 'W', score: '2-0', date: '2025-03-04', tournament: 'DPC Major' },
      { opponent: 'Team Liquid', result: 'L', score: '1-2', date: '2025-03-12', tournament: 'DPC Major' },
      { opponent: 'Gaimin', result: 'W', score: '2-1', date: '2025-03-08', tournament: 'DPC' },
      { opponent: 'Tundra', result: 'W', score: '2-0', date: '2025-02-22', tournament: 'DPC' },
    ],
  },
  // ---- VALORANT ----
  sen: {
    name: 'Sentinels',
    recentForm: ['L', 'W', 'W', 'L', 'W'],
    winRate: 57,
    ranking: 3,
    keyPlayers: ['TenZ', 'Zekken', 'Sacy'],
    recentResults: [
      { opponent: 'NRG', result: 'L', score: '1-2', date: '2025-03-18', tournament: 'VCT Americas' },
      { opponent: 'Cloud9', result: 'W', score: '2-0', date: '2025-03-14', tournament: 'VCT Americas' },
      { opponent: 'Evil Geniuses', result: 'W', score: '2-1', date: '2025-03-10', tournament: 'VCT Americas' },
      { opponent: 'Fnatic', result: 'L', score: '0-2', date: '2025-03-05', tournament: 'VCT Champions' },
      { opponent: 'LOUD', result: 'W', score: '2-1', date: '2025-02-28', tournament: 'VCT Americas' },
    ],
  },
  fnatic: {
    name: 'Fnatic',
    recentForm: ['W', 'W', 'L', 'W', 'W'],
    winRate: 66,
    ranking: 2,
    keyPlayers: ['Derke', 'Alfajer', 'Leo'],
    recentResults: [
      { opponent: 'Team Liquid', result: 'W', score: '2-1', date: '2025-03-17', tournament: 'VCT EMEA' },
      { opponent: 'Sentinels', result: 'W', score: '2-0', date: '2025-03-05', tournament: 'VCT Champions' },
      { opponent: 'NAVI', result: 'L', score: '1-2', date: '2025-03-01', tournament: 'VCT EMEA' },
      { opponent: 'BBL Esports', result: 'W', score: '2-0', date: '2025-02-26', tournament: 'VCT EMEA' },
      { opponent: 'FUT', result: 'W', score: '2-1', date: '2025-02-20', tournament: 'VCT EMEA' },
    ],
  },
};

export const MOCK_HEAD_TO_HEAD: Record<string, HeadToHead> = {
  'mci-rma': {
    totalMatches: 12,
    homeWins: 5,
    awayWins: 4,
    draws: 3,
    recentMeetings: [
      { opponent: 'Real Madrid', result: 'D', score: '1-1', date: '2025-02-19', tournament: 'UCL QF' },
      { opponent: 'Real Madrid', result: 'W', score: '4-3', date: '2023-05-17', tournament: 'UCL SF' },
      { opponent: 'Real Madrid', result: 'L', score: '0-1', date: '2022-05-04', tournament: 'UCL SF' },
    ],
  },
  'bar-bay': {
    totalMatches: 16,
    homeWins: 7,
    awayWins: 6,
    draws: 3,
    recentMeetings: [
      { opponent: 'Bayern München', result: 'W', score: '4-1', date: '2024-04-19', tournament: 'UCL QF' },
      { opponent: 'Bayern München', result: 'L', score: '0-3', date: '2023-03-08', tournament: 'UCL R16' },
      { opponent: 'Bayern München', result: 'D', score: '2-2', date: '2022-03-23', tournament: 'UCL QF' },
    ],
  },
  'che-ars': {
    totalMatches: 20,
    homeWins: 8,
    awayWins: 9,
    draws: 3,
    recentMeetings: [
      { opponent: 'Arsenal', result: 'L', score: '0-2', date: '2025-03-04', tournament: 'EPL' },
      { opponent: 'Arsenal', result: 'D', score: '2-2', date: '2024-10-19', tournament: 'EPL' },
      { opponent: 'Arsenal', result: 'W', score: '1-0', date: '2024-04-23', tournament: 'EPL' },
    ],
  },
  'psg-liv': {
    totalMatches: 8,
    homeWins: 3,
    awayWins: 4,
    draws: 1,
    recentMeetings: [
      { opponent: 'Liverpool', result: 'W', score: '1-0', date: '2025-02-25', tournament: 'UCL' },
      { opponent: 'Liverpool', result: 'L', score: '2-3', date: '2019-11-27', tournament: 'UCL' },
    ],
  },
  'gsw-lal': {
    totalMatches: 24,
    homeWins: 14,
    awayWins: 10,
    draws: 0,
    recentMeetings: [
      { opponent: 'LA Lakers', result: 'W', score: '120-105', date: '2025-01-25', tournament: 'NBA' },
      { opponent: 'LA Lakers', result: 'L', score: '107-113', date: '2024-12-25', tournament: 'NBA' },
      { opponent: 'LA Lakers', result: 'W', score: '118-99', date: '2024-10-22', tournament: 'NBA' },
    ],
  },
  'bos-mia': {
    totalMatches: 18,
    homeWins: 11,
    awayWins: 7,
    draws: 0,
    recentMeetings: [
      { opponent: 'Miami Heat', result: 'W', score: '116-99', date: '2025-02-18', tournament: 'NBA' },
      { opponent: 'Miami Heat', result: 'W', score: '120-108', date: '2025-01-12', tournament: 'NBA' },
      { opponent: 'Miami Heat', result: 'L', score: '100-111', date: '2024-03-14', tournament: 'NBA Playoffs' },
    ],
  },
  'navi-g2': {
    totalMatches: 28,
    homeWins: 16,
    awayWins: 12,
    draws: 0,
    recentMeetings: [
      { opponent: 'G2 Esports', result: 'L', score: '0-2', date: '2025-03-05', tournament: 'IEM' },
      { opponent: 'G2 Esports', result: 'W', score: '2-1', date: '2024-12-14', tournament: 'BLAST' },
      { opponent: 'G2 Esports', result: 'W', score: '2-0', date: '2024-09-22', tournament: 'ESL Pro League' },
    ],
  },
  'vitality-faze': {
    totalMatches: 22,
    homeWins: 13,
    awayWins: 9,
    draws: 0,
    recentMeetings: [
      { opponent: 'FaZe Clan', result: 'W', score: '2-1', date: '2025-03-08', tournament: 'BLAST' },
      { opponent: 'FaZe Clan', result: 'L', score: '0-2', date: '2024-11-10', tournament: 'IEM' },
      { opponent: 'FaZe Clan', result: 'W', score: '2-0', date: '2024-08-25', tournament: 'ESL Pro League' },
    ],
  },
  'spirit-mouz': {
    totalMatches: 10,
    homeWins: 6,
    awayWins: 4,
    draws: 0,
    recentMeetings: [
      { opponent: 'MOUZ', result: 'W', score: '2-0', date: '2025-03-10', tournament: 'IEM' },
      { opponent: 'MOUZ', result: 'W', score: '2-1', date: '2024-10-05', tournament: 'ESL Pro League' },
    ],
  },
  'tl-eg': {
    totalMatches: 15,
    homeWins: 9,
    awayWins: 6,
    draws: 0,
    recentMeetings: [
      { opponent: 'Evil Geniuses', result: 'L', score: '0-2', date: '2025-03-06', tournament: 'DPC' },
      { opponent: 'Evil Geniuses', result: 'W', score: '2-1', date: '2025-02-10', tournament: 'DPC' },
      { opponent: 'Evil Geniuses', result: 'W', score: '2-0', date: '2024-11-18', tournament: 'DPC' },
    ],
  },
  'og-psg-lgd': {
    totalMatches: 12,
    homeWins: 4,
    awayWins: 8,
    draws: 0,
    recentMeetings: [
      { opponent: 'PSG.LGD', result: 'L', score: '0-2', date: '2025-03-04', tournament: 'DPC Major' },
      { opponent: 'PSG.LGD', result: 'L', score: '1-2', date: '2024-09-30', tournament: 'TI13' },
      { opponent: 'PSG.LGD', result: 'W', score: '2-0', date: '2024-05-12', tournament: 'DPC' },
    ],
  },
  'sen-fnatic': {
    totalMatches: 8,
    homeWins: 3,
    awayWins: 5,
    draws: 0,
    recentMeetings: [
      { opponent: 'Fnatic', result: 'L', score: '0-2', date: '2025-03-05', tournament: 'VCT Champions' },
      { opponent: 'Fnatic', result: 'W', score: '2-1', date: '2024-08-18', tournament: 'VCT Champions' },
      { opponent: 'Fnatic', result: 'L', score: '0-2', date: '2024-02-10', tournament: 'VCT' },
    ],
  },
};

// Получить h2h по id матча
export function getMockH2H(matchId: string): HeadToHead {
  const match = MOCK_MATCHES.find(m => m.id === matchId);
  if (!match) return getDefaultH2H();

  const key1 = `${match.homeTeam.id}-${match.awayTeam.id}`;
  const key2 = `${match.awayTeam.id}-${match.homeTeam.id}`;

  return MOCK_HEAD_TO_HEAD[key1] || MOCK_HEAD_TO_HEAD[key2] || getDefaultH2H();
}

// Детерминированный хэш строки → число 0..1 (без Math.random)
function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return (h % 1000) / 1000;
}

export function getMockTeamStats(teamId: string, teamName: string): TeamStats {
  if (MOCK_TEAM_STATS[teamId]) return MOCK_TEAM_STATS[teamId];

  // Детерминированные «случайные» данные на основе имени команды
  const seed = hashStr(teamId + teamName);
  const seed2 = hashStr(teamName + teamId);
  const winRate = Math.floor(45 + seed * 35); // 45–80%
  const ranking = Math.floor(seed2 * 30) + 5; // 5–35
  const forms: Array<'W' | 'L' | 'D'> = ['W', 'L', 'W', 'D', 'W'];
  // Перемешиваем форму детерминированно
  const formSeeds = [seed, seed2, (seed + seed2) % 1, hashStr(teamId) % 1, hashStr(teamName) % 1];
  const recentForm = formSeeds.map(s => (s > 0.6 ? 'W' : s > 0.35 ? 'D' : 'L')) as Array<'W' | 'L' | 'D'>;

  return {
    name: teamName,
    recentForm,
    winRate,
    ranking,
    recentResults: [],
  };
}

function getDefaultH2H(): HeadToHead {
  return {
    totalMatches: 6,
    homeWins: 3,
    awayWins: 2,
    draws: 1,
    recentMeetings: [],
  };
}