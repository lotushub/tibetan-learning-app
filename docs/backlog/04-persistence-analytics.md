# Persistence And Analytics Backlog

## Goal

Save enough activity for demo, review, and future teacher insight while avoiding child personal data.

## User Stories

| ID | Status | Priority | Story | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| PA-001 | Done | P0 | As a reviewer, I want lesson activity saved. | `/api/progress` writes sessions to `data/runtime/activity-log.json`. |
| PA-002 | Done | P0 | As a reviewer, I want generated history tasks saved. | History tasks are stored with timestamps. |
| PA-003 | Done | P1 | As a developer, I want to inspect saved progress. | `GET /api/progress` returns saved sessions, history tasks, and events. |
| PA-004 | Done | P1 | As a developer, I want a health check. | `GET /api/health` returns app status, configured provider, and active model. |
| PA-005 | Next | P0 | As a teacher, I want a simple progress view. | Add a page or panel showing lessons attempted, completed lessons, stars, hearts lost, and history tasks. |
| PA-006 | Next | P1 | As a developer, I want safer log writes. | Add basic validation for progress payload fields before writing them. |
| PA-007 | Next | P1 | As a reviewer, I want resettable demo data. | Add a documented safe way to clear demo logs. |
| PA-008 | Later | P1 | As a developer, I want database persistence. | Replace JSON logging with SQLite or Postgres. |
| PA-009 | Later | P2 | As a teacher, I want class-level summaries. | Analytics can aggregate multiple learners without exposing personal data. |
| PA-010 | Later | P2 | As a parent, I want optional local progress. | Browser can remember the child's last lesson locally. |

## Notes

The current JSON file is appropriate for MVP and demo, but the next product step should add a teacher-readable view over the existing data.
