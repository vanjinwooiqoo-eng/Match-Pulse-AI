// services/analysisService.ts — AI-анализ матчей через xAI (Grok)

import { AnalysisInput, AnalysisResult } from '@/types';

const XAI_API_KEY = process.env.XAI_API_KEY;
const XAI_BASE_URL = 'https://api.x.ai/v1';

export async function generateAnalysis(input: AnalysisInput): Promise<AnalysisResult> {
  if (!XAI_API_KEY) {
    console.warn('[Analysis] XAI_API_KEY not set, using algorithmic analysis');
    return generateMockAnalysis(input);
  }

  const prompt = buildPrompt(input);

  try {
    const res = await fetch(`${XAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${XAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'grok-3-mini',
        temperature: 0.6,
        max_tokens: 2000,
        messages: [
          {
            role: 'system',
            content: `Ты — профессиональный спортивный аналитик и эксперт по ставкам с глубоким знанием статистики.
Анализируй матчи строго на основе предоставленных данных.
Отвечай ТОЛЬКО валидным JSON без markdown-блоков, без текста до или после JSON.
Язык ответа: русский.
Будь конкретен — используй реальные имена команд и цифры из данных.`,
          },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('[xAI] Error:', res.status, err);
      return generateMockAnalysis(input);
    }

    const data = await res.json();
    const raw = data.choices?.[0]?.message?.content || '';

    // Зачищаем возможные markdown-обёртки
    const clean = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    try {
      const parsed = JSON.parse(clean);
      // Валидируем обязательные поля
      if (!parsed.prediction?.winner || !parsed.reasoning) {
        throw new Error('Missing required fields in response');
      }
      return {
        matchId: input.match.id,
        ...parsed,
        generatedAt: new Date().toISOString(),
      };
    } catch (parseErr) {
      console.error('[xAI] JSON parse error:', parseErr, '\nRaw:', raw.slice(0, 300));
      return generateMockAnalysis(input);
    }
  } catch (e) {
    console.error('[xAI] Fetch error:', e);
    return generateMockAnalysis(input);
  }
}

// --- Промпт ---

function buildPrompt(input: AnalysisInput): string {
  const { match, homeStats, awayStats, headToHead } = input;
  const isEsport = ['cs2', 'dota2', 'valorant', 'lol'].includes(match.sport);
  const sportName = getSportName(match.sport);

  return `
Проанализируй предстоящий матч по ${sportName}:

**МАТЧ:** ${match.homeTeam.name} vs ${match.awayTeam.name}
**Турнир:** ${match.tournament.name}
**Формат:** ${match.bestOf ? `BO${match.bestOf}` : 'Обычный матч'}
**Коэффициенты:** ${match.homeTeam.name} — ${match.odds?.home || '?'}, ${match.awayTeam.name} — ${match.odds?.away || '?'}${match.odds?.draw ? `, Ничья — ${match.odds.draw}` : ''}

**СТАТИСТИКА ${match.homeTeam.name.toUpperCase()}:**
- Последние 5 матчей: ${homeStats.recentForm.join('-')}
- Процент побед: ${homeStats.winRate}%
- Рейтинг: #${homeStats.ranking || 'N/A'}
- Ключевые игроки: ${homeStats.keyPlayers?.join(', ') || 'н/д'}
- Последние результаты: ${homeStats.recentResults?.map(r => `${r.result} vs ${r.opponent} (${r.score})`).join(', ') || 'н/д'}

**СТАТИСТИКА ${match.awayTeam.name.toUpperCase()}:**
- Последние 5 матчей: ${awayStats.recentForm.join('-')}
- Процент побед: ${awayStats.winRate}%
- Рейтинг: #${awayStats.ranking || 'N/A'}
- Ключевые игроки: ${awayStats.keyPlayers?.join(', ') || 'н/д'}
- Последние результаты: ${awayStats.recentResults?.map(r => `${r.result} vs ${r.opponent} (${r.score})`).join(', ') || 'н/д'}

**ЛИЧНЫЕ ВСТРЕЧИ (последние ${headToHead.totalMatches} матчей):**
- Побед ${match.homeTeam.name}: ${headToHead.homeWins}
- Побед ${match.awayTeam.name}: ${headToHead.awayWins}
- Ничьи: ${headToHead.draws}
- Последние встречи: ${headToHead.recentMeetings?.map(m => `${m.result} ${m.score}`).join(', ') || 'н/д'}

Верни ТОЛЬКО JSON (без markdown):
{
  "prediction": {
    "winner": "home" | "away"${!isEsport ? ' | "draw"' : ''},
    "winnerName": "название команды",
    "confidence": число 50-92,
    "scoreline": "предсказанный счёт (например 2-1 или 16-11)"
  },
  "reasoning": "детальное обоснование прогноза на русском, 3-4 предложения",
  "keyFactors": ["фактор 1", "фактор 2", "фактор 3", "фактор 4"],
  "additionalBets": [
    {
      "type": "Тотал",
      "value": "Больше 2.5",
      "confidence": 65,
      "odds": 1.85,
      "description": "описание ставки"
    },
    {
      "type": ${isEsport ? '"Количество карт"' : '"Обе команды забьют"'},
      "value": ${isEsport ? '"Ровно 3 карты"' : '"Да"'},
      "confidence": 58,
      "odds": 2.10,
      "description": "описание ставки"
    },
    {
      "type": "Фора",
      "value": "${match.homeTeam.name} -1.5",
      "confidence": 55,
      "odds": 2.30,
      "description": "описание ставки"
    }
  ],
  "riskLevel": "low" | "medium" | "high",
  "disclaimer": "краткий дисклеймер о рисках ставок"
}`;
}

// --- Mock fallback ---

function generateMockAnalysis(input: AnalysisInput): AnalysisResult {
  const { match, homeStats, awayStats, headToHead } = input;
  const isEsport = ['cs2', 'dota2', 'valorant', 'lol'].includes(match.sport);

  // Простая логика определения фаворита
  const homeScore = homeStats.winRate + (headToHead.homeWins / Math.max(headToHead.totalMatches, 1)) * 20;
  const awayScore = awayStats.winRate + (headToHead.awayWins / Math.max(headToHead.totalMatches, 1)) * 20;

  const homeWins = homeScore > awayScore;
  const confidence = Math.floor(55 + Math.abs(homeScore - awayScore) * 0.3);
  const cappedConfidence = Math.min(Math.max(confidence, 52), 88);

  const winner = homeWins ? match.homeTeam : match.awayTeam;
  const loser = homeWins ? match.awayTeam : match.homeTeam;
  const winnerStats = homeWins ? homeStats : awayStats;
  const loserStats = homeWins ? awayStats : homeStats;

  return {
    matchId: match.id,
    prediction: {
      winner: homeWins ? 'home' : 'away',
      winnerName: winner.name,
      confidence: cappedConfidence,
      scoreline: isEsport ? '2-1' : '2-1',
    },
    reasoning: `${winner.name} входят в этот матч в лучшей форме — ${winnerStats.recentForm.join('-')} в последних 5 встречах против ${loserStats.recentForm.join('-')} у соперника. Общий винрейт команды составляет ${winnerStats.winRate}%, что на ${Math.abs(winnerStats.winRate - loserStats.winRate)}% выше, чем у ${loser.name}. Исторически ${winner.name} также доминируют в личных встречах: ${homeWins ? headToHead.homeWins : headToHead.awayWins} побед из ${headToHead.totalMatches} матчей. ${isEsport ? 'Тактическое превосходство и более сыгранный состав дают дополнительное преимущество.' : 'Домашний фактор и текущий момент команды также говорят в пользу фаворита.'}`,
    keyFactors: [
      `Форма: ${winner.name} ${winnerStats.recentForm.slice(0, 3).join('-')} vs ${loser.name} ${loserStats.recentForm.slice(0, 3).join('-')}`,
      `Исторические встречи: ${homeWins ? headToHead.homeWins : headToHead.awayWins}-${homeWins ? headToHead.awayWins : headToHead.homeWins} в пользу ${winner.name}`,
      `Рейтинг: ${winner.name} #${winnerStats.ranking || '?'} vs ${loser.name} #${loserStats.ranking || '?'}`,
      isEsport ? `Формат BO${match.bestOf || 3} выгоден стабильным командам` : `Мотивация и ставки в турнире`,
    ],
    additionalBets: [
      {
        type: isEsport ? 'Победитель карты' : 'Двойной шанс',
        value: `${winner.name} или ничья`,
        confidence: Math.min(cappedConfidence + 7, 90),
        odds: 1.45,
        description: `Безопасная ставка на фаворита с учётом страховки`,
      },
      {
        type: isEsport ? 'Количество карт' : 'Обе команды забьют',
        value: isEsport ? `Ровно ${match.bestOf === 1 ? '1' : '3'} карты` : 'Да',
        confidence: 58,
        odds: 2.05,
        description: isEsport ? 'Оба состава обладают схожим уровнем игры' : 'Обе команды регулярно забивают в последних матчах',
      },
      {
        type: 'Тотал',
        value: isEsport ? 'Больше 26.5 раундов (1 карта)' : 'Больше 2.5 голов',
        confidence: 61,
        odds: 1.90,
        description: 'Обе команды играют в атакующий стиль',
      },
    ],
    riskLevel: cappedConfidence > 70 ? 'low' : cappedConfidence > 60 ? 'medium' : 'high',
    disclaimer: '⚠️ Прогноз носит информационный характер. Ставки — это риск. Играйте ответственно.',
    generatedAt: new Date().toISOString(),
  };
}

function getSportName(sport: string): string {
  const names: Record<string, string> = {
    football: 'футболу',
    basketball: 'баскетболу',
    cs2: 'CS2',
    dota2: 'Dota 2',
    valorant: 'Valorant',
    lol: 'League of Legends',
    other: 'спорту',
  };
  return names[sport] || sport;
}
