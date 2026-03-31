// services/matchesService.ts — Получение матчей из API или mock

import { Match, MatchesFilter, SportCategory } from '@/types';
import { MOCK_MATCHES } from './mockData';

const PANDASCORE_TOKEN = process.env.PANDASCORE_TOKEN;
const API_FOOTBALL_KEY = process.env.API_FOOTBALL_KEY;
const USE_MOCK = process.env.USE_MOCK_DATA === 'true';

// --- Кеш ---
const cache = new Map<string, { data: unknown; ts: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 минут

function getFromCache<T>(key: string): T | null {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() - item.ts > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return item.data as T;
}

function setCache(key: string, data: unknown): void {
  cache.set(key, { data, ts: Date.now() });
}

// --- PandaScore: киберспорт ---
async function fetchEsportsMatches(): Promise<Match[]> {
  if (!PANDASCORE_TOKEN) return [];
  
  const cacheKey = 'pandascore_upcoming';
  const cached = getFromCache<Match[]>(cacheKey);
  if (cached) return cached;

  try {
    const games = ['cs2', 'dota2', 'valorant', 'lol'];
    const results: Match[] = [];

    for (const game of games) {
      const endpoint = game === 'cs2' ? 'csgo' : game;
      const res = await fetch(
        `https://api.pandascore.co/${endpoint}/matches/upcoming?per_page=5&token=${PANDASCORE_TOKEN}`,
        { next: { revalidate: 300 } }
      );
      
      if (!res.ok) continue;
      const data = await res.json();
      
      const matches: Match[] = data.slice(0, 5).map((m: PandaMatch) => ({
        id: `ps-${m.id}`,
        homeTeam: {
          id: `${m.opponents?.[0]?.opponent?.id || 'home'}`,
          name: m.opponents?.[0]?.opponent?.name || 'TBD',
          logo: m.opponents?.[0]?.opponent?.image_url || undefined,
          country: m.opponents?.[0]?.opponent?.location || undefined,
        },
        awayTeam: {
          id: `${m.opponents?.[1]?.opponent?.id || 'away'}`,
          name: m.opponents?.[1]?.opponent?.name || 'TBD',
          logo: m.opponents?.[1]?.opponent?.image_url || undefined,
          country: m.opponents?.[1]?.opponent?.location || undefined,
        },
        tournament: {
          id: `${m.tournament?.id || m.league?.id}`,
          name: m.league?.name || m.tournament?.name || 'Unknown',
          logo: m.league?.image_url || undefined,
          tier: mapPandaTier(m.tier),
        },
        sport: game as SportCategory,
        status: 'upcoming',
        startTime: m.scheduled_at || m.begin_at || new Date().toISOString(),
        bestOf: m.number_of_games,
        source: 'pandascore',
      }));

      results.push(...matches);
    }

    setCache(cacheKey, results);
    return results;
  } catch (e) {
    console.error('[PandaScore] Error:', e);
    return [];
  }
}

// --- API-Football: спорт ---
async function fetchSportsMatches(): Promise<Match[]> {
  if (!API_FOOTBALL_KEY) return [];

  const cacheKey = 'api_football_upcoming';
  const cached = getFromCache<Match[]>(cacheKey);
  if (cached) return cached;

  try {
    const today = new Date().toISOString().split('T')[0];
    const res = await fetch(
      `https://v3.football.api-sports.io/fixtures?date=${today}&timezone=Europe/Moscow`,
      {
        headers: { 'x-apisports-key': API_FOOTBALL_KEY },
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) return [];
    const data = await res.json();

    const matches: Match[] = (data.response || []).slice(0, 10).map((f: FootballFixture) => ({
      id: `af-${f.fixture.id}`,
      homeTeam: {
        id: `${f.teams.home.id}`,
        name: f.teams.home.name,
        logo: f.teams.home.logo,
        country: f.league.country,
      },
      awayTeam: {
        id: `${f.teams.away.id}`,
        name: f.teams.away.name,
        logo: f.teams.away.logo,
        country: f.league.country,
      },
      tournament: {
        id: `${f.league.id}`,
        name: f.league.name,
        logo: f.league.logo,
        country: f.league.country,
        tier: mapLeagueTier(f.league.name),
      },
      sport: 'football',
      status: mapFootballStatus(f.fixture.status.short),
      startTime: f.fixture.date,
      score: f.goals.home !== null && f.goals.away !== null
        ? { home: f.goals.home, away: f.goals.away }
        : undefined,
      source: 'api-football',
    }));

    setCache(cacheKey, matches);
    return matches;
  } catch (e) {
    console.error('[API-Football] Error:', e);
    return [];
  }
}

// --- Основная функция ---
export async function getMatches(filter?: MatchesFilter): Promise<Match[]> {
  let matches: Match[];

  if (USE_MOCK || (!PANDASCORE_TOKEN && !API_FOOTBALL_KEY)) {
    // Используем mock-данные если нет API ключей
    matches = MOCK_MATCHES;
  } else {
    // Параллельные запросы
    const [esports, sports] = await Promise.allSettled([
      fetchEsportsMatches(),
      fetchSportsMatches(),
    ]);

    const esportMatches = esports.status === 'fulfilled' ? esports.value : [];
    const sportMatches = sports.status === 'fulfilled' ? sports.value : [];

    matches = [...sportMatches, ...esportMatches];

    // Если оба API вернули 0 — используем mock
    if (matches.length === 0) {
      matches = MOCK_MATCHES;
    }
  }

  // Применяем фильтры
  if (filter?.sport && filter.sport !== 'all') {
    matches = matches.filter(m => m.sport === filter.sport);
  }

  if (filter?.date) {
    matches = matches.filter(m => m.startTime.startsWith(filter.date!));
  }

  if (filter?.status) {
    matches = matches.filter(m => m.status === filter.status);
  }

  // Сортируем: live → upcoming → finished
  return matches.sort((a, b) => {
    const order = { live: 0, upcoming: 1, finished: 2 };
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
  });
}

export async function getMatchById(id: string): Promise<Match | null> {
  const matches = await getMatches();
  return matches.find(m => m.id === id) || null;
}

// --- Вспомогательные функции ---

function mapPandaTier(tier?: string): 'S' | 'A' | 'B' | 'C' {
  switch (tier?.toLowerCase()) {
    case 's': return 'S';
    case 'a': return 'A';
    case 'b': return 'B';
    default: return 'C';
  }
}

function mapLeagueTier(name: string): 'S' | 'A' | 'B' | 'C' {
  const sTier = ['Champions League', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1'];
  const aTier = ['Europa League', 'Championship', 'Primeira Liga'];
  if (sTier.some(l => name.includes(l))) return 'S';
  if (aTier.some(l => name.includes(l))) return 'A';
  return 'B';
}

function mapFootballStatus(status: string): 'upcoming' | 'live' | 'finished' {
  if (['1H', '2H', 'HT', 'ET', 'BT', 'P', 'LIVE'].includes(status)) return 'live';
  if (['FT', 'AET', 'PEN'].includes(status)) return 'finished';
  return 'upcoming';
}

// --- Типы внешних API ---

interface PandaMatch {
  id: number;
  opponents: { opponent: { id: number; name: string; image_url?: string; location?: string } }[];
  league: { id: number; name: string; image_url?: string };
  tournament: { id: number; name: string };
  scheduled_at: string;
  begin_at: string;
  number_of_games: number;
  tier?: string;
}

interface FootballFixture {
  fixture: { id: number; date: string; status: { short: string } };
  league: { id: number; name: string; logo: string; country: string };
  teams: {
    home: { id: number; name: string; logo: string };
    away: { id: number; name: string; logo: string };
  };
  goals: { home: number | null; away: number | null };
}
