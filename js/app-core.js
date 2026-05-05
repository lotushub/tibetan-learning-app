// App namespace
// This file creates one shared object so the smaller frontend files can work together.
window.App = {
  state: {
    // Lesson navigation
    activeTrack: "all",
    activePanel: "lesson",
    selectedLessonId: lessons[0].id,
    phase: "learn",
    learnIndex: 0,
    checkIndex: 0,

    // Current attempt
    hearts: 3,
    xp: 0,
    locked: false,
    assembledAnswer: [],
    unlockedLessonIndex: 0,
    currentAttemptPerfect: true,
    carryHeartsForLessonId: null,
    carryHeartsValue: null,

    // History mini-game
    historyTask: null,
    historyLocked: false,
    selectedHistoryCategory: "geography",

    // Audio
    audioContext: null,
    lessonAudioPlayer: null,
    lessonAudioSource: null,
    lessonAudioTimer: null,
    alphabetAudioBuffer: null,
    alphabetAudioBufferPromise: null
  },
  elements: {},
  render: null
};
