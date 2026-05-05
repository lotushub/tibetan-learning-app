# Production Hardening Backlog

## Goal

Identify the work needed to move beyond a local MVP into a safer, more portable, and maintainable product.

## User Stories

| ID | Status | Priority | Story | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| PH-001 | Done | P0 | As a developer, I want lightweight syntax checks. | `npm run check` validates server, frontend modules, and lesson data with `node --check`. |
| PH-002 | Done | P0 | As a developer, I want no frontend exposure of secrets. | API keys are only read server-side. |
| PH-003 | Done | P1 | As a user, I want the app to continue when AI fails. | History route catches errors and returns fallback content. |
| PH-004 | Next | P0 | As a developer, I want portable assets. | Remove local machine file dependencies from server defaults. |
| PH-005 | Next | P0 | As a developer, I want automated route smoke tests. | Add tests for `/`, `/api/health`, `/api/progress`, and `/api/history-task` fallback mode. |
| PH-006 | Next | P1 | As a developer, I want safer static serving. | Add tests proving path traversal remains blocked. |
| PH-007 | Next | P1 | As a reviewer, I want consistent docs links. | Use repo-relative markdown links in docs and README. |
| PH-008 | Later | P1 | As a product owner, I want deployable configuration. | Add deployment docs for a small Node host with environment variables. |
| PH-009 | Later | P1 | As a developer, I want structured logging. | Add request IDs and explicit error logs without exposing secrets. |
| PH-010 | Later | P2 | As a maintainer, I want frontend tests. | Add focused tests for lesson phase transitions and scoring logic. |

## Notes

The MVP is intentionally simple. Production hardening should focus first on portability, tests, and content safety rather than adding large infrastructure.
