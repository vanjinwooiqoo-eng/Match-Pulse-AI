// app/api/matches/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getMatches } from '@/services/matchesService';
import { MatchesFilter, SportCategory } from '@/types';

export const runtime = 'nodejs';
export const revalidate = 60; // Кеш 60 секунд

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const filter: MatchesFilter = {
      sport: (searchParams.get('sport') as SportCategory) || 'all',
      date: searchParams.get('date') || undefined,
      status: (searchParams.get('status') as MatchesFilter['status']) || undefined,
    };

    const matches = await getMatches(filter);

    return NextResponse.json({
      success: true,
      data: matches,
      total: matches.length,
      cached: false,
    });
  } catch (error) {
    console.error('[API /matches] Error:', error);
    return NextResponse.json(
      { success: false, error: 'Ошибка получения матчей', data: [] },
      { status: 500 }
    );
  }
}
