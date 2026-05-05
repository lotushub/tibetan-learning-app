# AI History And Culture Backlog

## Goal

Keep Tibetan history and culture tasks child-friendly, structured, safe, and reliable even when AI is unavailable.

## User Stories

| ID | Status | Priority | Story | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| AHC-001 | Done | P0 | As a child, I want one short history fact and one question. | History Corner renders a title, fact, question, four choices, and feedback. |
| AHC-002 | Done | P0 | As a founder demoing the app, I want the history feature to work without an API key. | `USE_AI_HISTORY=false` returns local fallback content. |
| AHC-003 | Done | P0 | As a developer, I want API keys to stay server-side. | Browser calls `/api/history-task`; keys are read only from `.env` on the server. |
| AHC-004 | Done | P0 | As a reviewer, I want AI output constrained to a predictable shape. | Server validates required fields, four options, and answer matching. |
| AHC-005 | Done | P1 | As a developer, I want provider flexibility. | Server can use OpenAI first and OpenRouter as fallback when enabled. |
| AHC-006 | Next | P0 | As a teacher, I want a larger reviewed fallback library. | Add at least 12 reviewed culture/history fallback tasks covering places, festivals, daily culture, and symbols. |
| AHC-007 | Next | P1 | As a parent, I want age-appropriate generated text. | Prompt supports age bands such as 4-6, 7-9, and 10-12. |
| AHC-008 | Next | P1 | As a reviewer, I want generated content labeled by source. | UI or log clearly records `fallback`, `openai`, or `openrouter`. |
| AHC-009 | Later | P1 | As a teacher, I want to approve generated tasks before reuse. | Generated tasks can be marked approved and cached. |
| AHC-010 | Later | P2 | As a learner, I want history themes. | User can choose topics such as landmarks, festivals, daily life, or language. |
| AHC-011 | Done | P0 | As a child, I want History Corner available without distracting from the lesson. | History Corner is behind a tab next to Active Lesson and can be opened when wanted. |
| AHC-012 | Done | P1 | As a child, I want history feedback to feel encouraging. | Correct history answers show a celebration message with clap/thumbs-up style feedback and sound. |
| AHC-013 | Done | P1 | As a learner, I do not want broken Tibetan translations in History Corner. | History Corner fact output is English-only and no longer renders Tibetan text. |

## Notes

The app currently defaults to reviewed fallback content, which is the safest setting for classroom or demo use.
