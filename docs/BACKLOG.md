# Product Backlog

This backlog is organized around the current Tibetan Kids Learning app: a learn-first Tibetan lesson path, playful recall checks, optional AI history generation, local persistence, and a founder-demo delivery path.

## Status Legend

1. `Done`: implemented in the current app
2. `Next`: highest-value follow-up for the next build pass
3. `Later`: valuable after the MVP is stable
4. `Blocked`: depends on content, design, or technical decisions outside the current code

## Backlog Files

1. [Core Learning Experience](backlog/01-core-learning-experience.md)
2. [AI History And Culture](backlog/02-ai-history-culture.md)
3. [Audio And Accessibility](backlog/03-audio-accessibility.md)
4. [Persistence And Analytics](backlog/04-persistence-analytics.md)
5. [Content And Curriculum](backlog/05-content-curriculum.md)
6. [Demo And Founder Delivery](backlog/06-demo-delivery.md)
7. [Production Hardening](backlog/07-production-hardening.md)

## Current MVP Snapshot

1. 15 visible lessons are available in one guided lesson path, with unfinished/hidden content kept out of the child-facing path.
2. Lessons use learn cards before checks.
3. Checks include multiple choice, arrange-order, and balloon-pop interactions.
4. The app tracks hearts, stars, current lesson progress, completed lessons, and history events.
5. Alphabet sound playback is mapped from one master audio file.
6. History Corner works with reviewed fallback content by default and can call OpenAI or OpenRouter when enabled.
7. History Corner is available from a tab so it does not crowd the Active Lesson view.
8. Activity is saved in `data/runtime/activity-log.json`.

## Priority Roadmap

### Next Build Pass

1. Add a repo-owned audio asset path or config setting for the alphabet recording.
2. Add teacher/demo progress view using the existing `/api/progress` endpoint.
3. Review and clean the lesson text encoding in `data/lessons.js`.
4. Add more reviewed fallback history and culture cards.
5. Capture screenshots and rehearse the five-minute demo path.

### After MVP

1. Expand lessons for colors, numbers, family, classroom words, and everyday phrases.
2. Add age-level prompt templates for generated history tasks.
3. Add reviewed audio for every lesson card.
4. Replace local JSON persistence with SQLite or Postgres.
5. Add teacher review tools and approved-content caching.
