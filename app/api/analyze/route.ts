// app/api/analyze/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getMatchById } from '@/services/matchesService';
import { generateAnalysis } from '@/services/analysisService';
import { getMockH2H, getMockTeamStats } from '@/services/mockData';

export const runtime = 'nodejs';

// Кеш результатов анализа (в памяти, живёт пока жив процесс)
const analysisCache = new Map<string, { result: unknown; ts: number }>();
const CACHE_TTL = 10 * 60 * 1000; // 10 минут

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { matchId } = body;

    if (!matchId) {
      return NextResponse.json(
        { success: false, error: 'matchId обязателен' },
        { status: 400 }
      );
    }

    // Проверяем кеш
    const cached = analysisCache.get(matchId);
    if (cached && Date.now() - cached.ts < CACHE_TTL) {
      return NextResponse.json({
        success: true,
        data: cached.result,
        cached: true,
      });
    }

    // Получаем матч
    const match = await getMatchById(matchId);
    if (!match) {
      return NextResponse.json(
        { success: false, error: 'Матч не найден' },
        { status: 404 }
      );
    }

    // Получаем статистику команд и личные встречи
    const [homeStats, awayStats, headToHead] = await Promise.all([
      getMockTeamStats(match.homeTeam.id, match.homeTeam.name),
      getMockTeamStats(match.awayTeam.id, match.awayTeam.name),
      getMockH2H(matchId),
    ]);

    // Генерируем анализ
    const result = await generateAnalysis({
      match,
      homeStats,
      awayStats,
      headToHead,
    });

    // Кешируем
    analysisCache.set(matchId, { result, ts: Date.now() });

    return NextResponse.json({
      success: true,
      data: result,
      cached: false,
    });
  } catch (error) {
    console.error('[API /analyze] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка генерации анализа' },
      { status: 500 }
    );
  }
}
