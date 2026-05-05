# Core Learning Experience Backlog

## Goal

Make the lesson path easy for children to follow: learn first, check after, receive quick feedback, and move naturally to the next lesson.

## User Stories

| ID | Status | Priority | Story | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| CLE-001 | Done | P0 | As a child, I want to see lesson cards before quiz questions so I can learn before being tested. | Lesson starts in `learn` phase, shows every `learnCard`, then moves to checks. |
| CLE-002 | Done | P0 | As a child, I want Tibetan-only answer buttons so I practice recognizing the script. | Choice and arrange checks render Tibetan answers without English labels in the answer buttons. |
| CLE-003 | Done | P0 | As a child, I want simple progress feedback so I know how far I am in a lesson. | Progress bar and count update across learn, listen, and check steps. |
| CLE-004 | Done | P0 | As a child, I want hearts and stars so the lesson feels playful. | Correct answers add stars; wrong answers reduce hearts. |
| CLE-005 | Done | P0 | As a child, I want a restart button so I can try a lesson again. | Restart resets the current lesson and keeps total stars unless explicitly reset. |
| CLE-006 | Done | P1 | As a child, I want a fun level-gate interaction. | Lessons include or automatically receive a balloon-pop check. |
| CLE-007 | Done | P1 | As a child, I want the next lesson button after finishing. | Completion card opens the next lesson in the path. |
| CLE-008 | Next | P0 | As a parent or teacher, I want visible lesson completion state across the path. | Completed lessons remain marked after moving to the next lesson or refreshing local state. |
| CLE-009 | Next | P1 | As a child, I want clearer recovery after wrong answers. | Wrong answer feedback includes a short review hint and lets the child retry without confusion. |
| CLE-010 | Later | P2 | As a learner, I want spaced repetition so older material comes back at the right time. | App schedules review checks based on previous incorrect answers. |
| CLE-011 | Done | P0 | As a child, I want lessons to unlock step by step. | Locked lessons are disabled until the current lesson is completed with all quiz answers correct. |
| CLE-012 | Done | P0 | As a child, I want Active Lesson and History Corner separated. | A tab switcher shows Active Lesson by default and opens History Corner when selected. |
| CLE-013 | Done | P0 | As a child, I want alphabet quizzes to test listening. | Alphabet choice checks play the target sound and ask the child to choose the matching Tibetan letter. |
| CLE-014 | Done | P1 | As a child, I want to fix arrange-order answers before checking. | Selected arrange tiles show a remove mark, can be tapped out, and can be cleared before checking. |
| CLE-015 | Done | P1 | As a child, I want balloon letters to stay readable. | Balloon quiz text uses fitted balloon lettering so Tibetan characters stay inside the balloon. |

## Notes

The current lesson experience is strong enough for demo. The highest-value improvement is persistence of completion state beyond the current in-memory path display.
