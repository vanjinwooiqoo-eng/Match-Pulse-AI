# MatchPulse 🎯

**AI-анализ спортивных и киберспортивных матчей**

Веб-приложение для просмотра матчей по футболу, баскетболу, CS2, Dota 2 и другим дисциплинам с функцией AI-прогнозирования.

---

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка переменных окружения

```bash
cp .env.example .env.local
```

Заполни `.env.local`:

```env
# Обязательно для AI-анализа
OPENAI_API_KEY=sk-...

# Опционально — реальные данные матчей
PANDASCORE_TOKEN=...        # https://pandascore.co (киберспорт)
API_FOOTBALL_KEY=...        # https://api-football.com (футбол)

# Если true — всегда использовать mock-данные
USE_MOCK_DATA=false
```

> ⚠️ Если API-ключи не заданы — автоматически используются mock-данные. Приложение работает и без ключей.

### 3. Запуск в dev-режиме

```bash
npm run dev
```

Открой [http://localhost:3000](http://localhost:3000)

### 4. Production build

```bash
npm run build
npm start
```

---

## 🌍 Деплой

### Vercel (рекомендуется)

```bash
# Установи Vercel CLI
npm i -g vercel

# Деплой
vercel

# Или через GitHub — просто подключи репозиторий на vercel.com
```

Переменные окружения добавь в **Vercel Dashboard → Settings → Environment Variables**.

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t matchpulse .
docker run -p 3000:3000 \
  -e OPENAI_API_KEY=sk-... \
  -e PANDASCORE_TOKEN=... \
  matchpulse
```

---

## 📡 API-источники

| Источник | Данные | Бесплатный лимит | Ссылка |
|---|---|---|---|
| **xAI / Grok** | AI-анализ | Бесплатный тир | [console.x.ai](https://console.x.ai) |
| **PandaScore** | CS2, Dota2, Valorant, LoL | 1000 req/час | [pandascore.co](https://pandascore.co) |
| **API-Football** | Футбол | 100 req/день | [api-football.com](https://api-football.com) |

> Без API-ключей приложение работает с realistic mock-данными.

---

## 🧱 Структура проекта

```
matchpulse/
├── app/
│   ├── api/
│   │   ├── matches/route.ts     # GET /api/matches
│   │   └── analyze/route.ts     # POST /api/analyze
│   ├── match/[id]/page.tsx      # Страница матча
│   ├── page.tsx                 # Главная страница
│   ├── layout.tsx               # Корневой layout
│   └── globals.css              # Глобальные стили
├── components/
│   ├── Header.tsx               # Шапка
│   ├── MatchCard.tsx            # Карточка матча
│   ├── Filters.tsx              # Фильтры
│   ├── AnalysisBlock.tsx        # Блок AI-анализа
│   └── LoadingSpinner.tsx       # Лоадеры и скелетоны
├── lib/
│   └── helpers.ts               # Утилиты
├── services/
│   ├── matchesService.ts        # Логика получения матчей
│   ├── analysisService.ts       # AI-анализ через OpenAI
│   └── mockData.ts              # Mock-данные (fallback)
├── types/
│   └── index.ts                 # TypeScript типы
├── .env.example                 # Пример переменных окружения
└── README.md
```

---

## ⚙️ Функционал

- ✅ Список матчей (спорт + киберспорт)
- ✅ Фильтры по виду спорта и дате
- ✅ LIVE-матчи с индикатором
- ✅ Страница матча с деталями и коэффициентами
- ✅ AI-анализ по нажатию кнопки
- ✅ Прогноз победителя с уровнем уверенности
- ✅ Дополнительные ставки (тоталы, форы, карты)
- ✅ Mock fallback при недоступности API
- ✅ Кеширование запросов
- ✅ Адаптивный дизайн (mobile-first)
- ✅ Автообновление каждые 60 сек
- ✅ Весь интерфейс на русском языке

---

## 🔧 Кастомизация

### Добавить новый вид спорта

1. Добавь в `types/index.ts` → `SportCategory`
2. Добавь в `lib/helpers.ts` → `getSportLabel`, `getSportColor`
3. Добавь в `components/Filters.tsx` → массив `SPORTS`
4. Реализуй fetchXxx в `services/matchesService.ts`

### Заменить AI-провайдер

В `services/analysisService.ts` замени URL и заголовки в функции `generateAnalysis`.

Текущий провайдер — **xAI (Grok)**:
```env
XAI_API_KEY=xai-...
```

Переключиться на OpenAI:
```typescript
// Поменяй в analysisService.ts:
const res = await fetch('https://api.openai.com/v1/chat/completions', {
  headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
  body: JSON.stringify({ model: 'gpt-4o-mini', ... }),
});
```

Или на Groq (быстрый бесплатный план):
```typescript
const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
  headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
  body: JSON.stringify({ model: 'llama3-70b-8192', ... }),
});
```
