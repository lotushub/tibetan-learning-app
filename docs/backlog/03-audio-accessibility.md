# Audio And Accessibility Backlog

## Goal

Support young learners with clear sound, readable text, keyboard access, and forgiving interaction patterns.

## User Stories

| ID | Status | Priority | Story | Acceptance Criteria |
| --- | --- | --- | --- | --- |
| AA-001 | Done | P0 | As a child, I want to hear alphabet sounds. | Alphabet letters with mapped segments play clips from `/media/alphabet-audio.m4a`. |
| AA-002 | Done | P1 | As a child, I want success, error, and pop sounds. | Correct, incorrect, and balloon actions play short tones. |
| AA-003 | Done | P1 | As a developer, I want unmapped audio to fail quietly. | Cards without mapped clips do not break the lesson flow. |
| AA-004 | Next | P0 | As a developer, I want audio to work on another machine. | Replace the hard-coded local audio file path with a repo asset or configurable environment value. |
| AA-005 | Done | P0 | As a child, I want replay controls on every card. | Every card with audio has a clear play/replay button. |
| AA-006 | Next | P1 | As a young learner, I want slower playback. | Audio controls include normal and slow playback where browser support allows it. |
| AA-007 | Next | P1 | As a keyboard user, I want to complete lessons without a mouse. | All interactive elements have focus styles and can be activated with keyboard controls. |
| AA-008 | Later | P1 | As a child, I want recorded audio for all lesson cards. | Every lesson card has reviewed human or approved TTS audio. |
| AA-009 | Later | P2 | As a learner, I want pronunciation practice. | App can record or compare spoken practice without storing child PII by default. |
| AA-010 | Later | P2 | As a teacher, I want accessibility review notes. | Add a WCAG-focused checklist to docs and fix high-impact findings. |
| AA-011 | Done | P1 | As a child, I do not want extra audio after choosing an answer. | Choice, arrange, and balloon selections no longer replay the selected option after the user answers. |
| AA-012 | Done | P1 | As a child, I want compact readable status controls. | Hearts, stars, and lesson progress are visually centered and compact. |

## Notes

The most urgent audio task is portability: the current server points to a local `Downloads` file path, so another machine will not have the same recording.
