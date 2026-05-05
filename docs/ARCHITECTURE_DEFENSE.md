# Architecture Defense

## Product Vision
Build a child-friendly AI learning app that teaches Tibetan basics first and checks recall second.

## Stack
1. Frontend: `HTML`, `CSS`, `Vanilla JavaScript`
2. Backend: `Node.js` built-in `http` server
3. AI: OpenAI Responses API, with optional OpenRouter fallback
4. Persistence: local JSON log file at `data/runtime/activity-log.json`
5. Secrets: `.env`

## Why This Stack
1. Fast MVP delivery with low setup cost
2. Simple enough for a live demo with minimal failure points
3. Server-side AI integration protects API keys
4. Local file persistence satisfies the assignment requirement without introducing database complexity

## System Flow
1. User opens lesson
2. App shows learning cards
3. User answers Tibetan-only checks
4. Frontend sends session events to `/api/progress`
5. User can request a history task
6. Backend calls the configured AI provider or uses fallback content
7. Task and events are logged for demo persistence

## Edge Cases
1. No API key: history task falls back to local curated facts
2. Bad AI response: backend catches the error and returns fallback content
3. Persistence write failure: frontend still works so the demo path remains stable

## Security
1. API keys remain server-side
2. `.env` is excluded from git
3. No child PII is required
4. Stored activity is lesson metadata only

## Scalability Path
1. Replace JSON logging with SQLite or Postgres
2. Add authenticated teacher dashboards
3. Add reviewed content libraries for more lessons
4. Cache approved history tasks
