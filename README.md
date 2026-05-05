# Tibetan Kids Learning

Tibetan Kids Learning is a child-friendly language and culture app for ages 4 to 12. It teaches Tibetan basics first, then checks recall through short quizzes, playful balloon-pop checks, audio-supported alphabet practice, and a History Corner that can use AI while still working offline with reviewed fallback content.

## What The App Does

1. Guides children through 18 beginner lessons, from alphabet letters to vowels, greetings, word building, stacked forms, joined forms, and small reading questions.
2. Shows learning cards before quiz questions so the child is not tested before seeing the material.
3. Uses Tibetan-only answer buttons during checks to strengthen visual recall.
4. Adds game-like feedback with hearts, stars, progress, and balloon-pop level gates.
5. Plays mapped alphabet audio clips from one master recording when available.
6. Generates or serves short Tibetan history and culture tasks with a fact, question, four choices, and a saved activity log.

## MVP Features

1. Learn-first lesson path with 18 lessons
2. Choice, arrange-order, and balloon-pop checks
3. Hearts, stars, lesson restart, and next-lesson flow
4. Alphabet audio slicing through `/media/alphabet-audio.m4a`
5. History Corner using reviewed fallback content by default
6. Optional OpenAI Responses API or OpenRouter history generation
7. Server-side progress logging in `data/runtime/activity-log.json`
8. Health and progress endpoints for demo review

## Why AI Is Used

The core language curriculum is static and reviewed. AI is used only for a constrained culture/history mini-task:

1. Rewrite a short Tibetan history or culture fact for children
2. Create one matching multiple-choice question
3. Return structured JSON that fits the UI

For demo reliability and content safety, `USE_AI_HISTORY=false` keeps the app on reviewed local fallback facts. Set it to `true` only when you want generated history tasks.

## Tech Stack

1. Frontend: HTML, CSS, vanilla JavaScript modules loaded in the browser
2. Backend: Node.js built-in `http` server
3. AI: OpenAI Responses API, with optional OpenRouter fallback
4. Persistence: local JSON file
5. Config: `.env`

## Project Structure

```text
tibetan-kids-learning/
|-- index.html
|-- server.js
|-- style.css
|-- package.json
|-- .env.example
|-- data/
|   |-- lessons.js
|   |-- history-prompt.js      # edit AI system/user prompt here
|   |-- history-fallbacks.js   # edit reviewed fallback history facts here
|   `-- runtime/              # generated locally when progress is saved
|-- js/
|   |-- app-core.js
|   |-- app-elements.js
|   |-- app-utils.js
|   |-- app-text.js
|   |-- app-api.js
|   |-- app-alphabet-audio.js
|   |-- app-audio.js
|   |-- app-lesson.js
|   |-- app-history.js
|   `-- app-main.js
`-- docs/
    |-- PROJECT_BRIEF.md
    |-- ARCHITECTURE_DEFENSE.md
    |-- WEEK5_TO_WEEK7_PLAN.md
    |-- PITCH_OUTLINE.md
    |-- BACKLOG.md
    `-- backlog/
        |-- 01-core-learning-experience.md
        |-- 02-ai-history-culture.md
        |-- 03-audio-accessibility.md
        |-- 04-persistence-analytics.md
        |-- 05-content-curriculum.md
        |-- 06-demo-delivery.md
        `-- 07-production-hardening.md
```

## Setup

1. Make sure Node.js is installed.
2. Create a local `.env` file from `.env.example`.
3. Keep fallback mode for the safest demo:

```env
PORT=3000
USE_AI_HISTORY=false
```

4. Optional: enable OpenAI generation:

```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
USE_AI_HISTORY=true
PORT=3000
```

5. Optional: use OpenRouter as a fallback provider:

```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_APP_URL=http://localhost:3000
OPENROUTER_APP_TITLE=Tibetan Kids Learning
USE_AI_HISTORY=true
PORT=3000
```

6. Start the server:

```bash
npm start
```

7. Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Useful Commands

```bash
npm start
npm run check
```

Useful demo endpoints:

1. `GET /api/health` shows whether AI generation is configured or fallback mode is active.
2. `GET /api/progress` returns saved sessions, history tasks, and events.
3. `POST /api/history-task` creates a history task.
4. `POST /api/progress` saves lesson and quiz activity.

## Editing History Corner

1. Edit the AI system and user prompt in `data/history-prompt.js`.
2. Edit the reviewed non-AI fallback facts in `data/history-fallbacks.js`.
3. Restart the server after changing either file.

## Persistence

The app saves lesson sessions, check events, and generated history tasks to:

`data/runtime/activity-log.json`

This keeps the MVP lightweight while satisfying the requirement for persistent demo data.

## Security And Safety

1. API keys stay in `.env` and are never sent to the browser.
2. `.env` is excluded by `.gitignore`.
3. No child accounts or personal data are required.
4. The language curriculum is local and deterministic.
5. AI output is validated against a structured schema before it reaches the UI.
6. Fallback history content keeps the app usable when AI is disabled or unavailable.

## Documentation

1. Project brief: [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)
2. Architecture defense: [docs/ARCHITECTURE_DEFENSE.md](docs/ARCHITECTURE_DEFENSE.md)
3. Week 5-7 plan: [docs/WEEK5_TO_WEEK7_PLAN.md](docs/WEEK5_TO_WEEK7_PLAN.md)
4. Pitch outline: [docs/PITCH_OUTLINE.md](docs/PITCH_OUTLINE.md)
5. Product backlog: [docs/BACKLOG.md](docs/BACKLOG.md)

## Next Steps

1. Replace the hard-coded local alphabet audio path with a repo-owned asset or configurable path.
2. Add reviewed recordings for every learning card.
3. Add a teacher progress view over saved activity.
4. Expand curriculum with numbers, colors, family, classroom words, and spaced repetition.
5. Move persistence from JSON to SQLite or Postgres when the app grows beyond demo scale.
