// Shared helpers
// These small helpers keep rendering code shorter and easier to understand.
App.getSelectedLesson = function getSelectedLesson() {
  return lessons.find((lesson) => lesson.id === App.state.selectedLessonId);
};

App.lessonCategoryMap = {
  "alphabet-1": { key: "alphabet", label: "Alphabet", detail: "Part 1 of 5: 6 letters" },
  "alphabet-2": { key: "alphabet", label: "Alphabet", detail: "Part 2 of 5: 6 letters" },
  "alphabet-3": { key: "alphabet", label: "Alphabet", detail: "Part 3 of 5: 6 letters" },
  "alphabet-4": { key: "alphabet", label: "Alphabet", detail: "Part 4 of 5: 6 letters" },
  "alphabet-5": { key: "alphabet", label: "Alphabet", detail: "Part 5 of 5: 6 letters" },
  vowels: { key: "vowels", label: "Vowels", detail: "4 vowel sounds" },
  greetings: { key: "greetings", label: "First Words", detail: "Everyday beginner words" },
  prefixes: { key: "word-building", label: "Word Building", detail: "Prefix basics" },
  suffixes: { key: "word-building", label: "Word Building", detail: "Suffix basics" },
  postfixes: { key: "word-building", label: "Word Building", detail: "Final ending letters" },
  grammar: { key: "grammar", label: "Grammar", detail: "Simple sentence parts" },
  rango: { key: "stacked", label: "Stacked Forms", detail: "Ra above" },
  lango: { key: "stacked", label: "Stacked Forms", detail: "La above" },
  sango: { key: "stacked", label: "Stacked Forms", detail: "Sa above" },
  yatak: { key: "joined", label: "Joined Forms", detail: "Ya below" },
  ratak: { key: "joined", label: "Joined Forms", detail: "Ra below" },
  latak: { key: "joined", label: "Joined Forms", detail: "La below" },
  "small-questions": { key: "reading", label: "Reading Practice", detail: "Short question words" }
};

App.chapterMap = {
  alphabet: { number: 1, title: "Alphabet" },
  vowels: { number: 2, title: "Vowels" },
  "word-building": { number: 4, title: "Word Building" },
  stacked: { number: 5, title: "Stacked Forms" },
  joined: { number: 6, title: "Joined Forms" }
};

App.hiddenLessonIds = new Set(["greetings", "grammar", "small-questions"]);

App.getActiveTrack = function getActiveTrack() {
  return learningTracks[0];
};

App.getFilteredLessons = function getFilteredLessons() {
  return lessons.filter((lesson) => !App.hiddenLessonIds.has(lesson.id));
};

App.getLessonPathIndex = function getLessonPathIndex(lessonId) {
  return App.getFilteredLessons().findIndex((lesson) => lesson.id === lessonId);
};

App.isLessonUnlocked = function isLessonUnlocked(lessonId) {
  const index = App.getLessonPathIndex(lessonId);
  return index !== -1 && index <= App.state.unlockedLessonIndex;
};

App.unlockNextLesson = function unlockNextLesson(lessonId) {
  const index = App.getLessonPathIndex(lessonId);
  if (index === -1) {
    return false;
  }

  const nextIndex = Math.min(index + 1, App.getFilteredLessons().length - 1);
  if (nextIndex > App.state.unlockedLessonIndex) {
    App.state.unlockedLessonIndex = nextIndex;
    return true;
  }

  return false;
};

App.getLessonCategory = function getLessonCategory(lesson) {
  return App.lessonCategoryMap[lesson.id] || {
    key: lesson.track,
    label: "Lessons",
    detail: lesson.tagline
  };
};

App.getLessonChapter = function getLessonChapter(lesson) {
  const category = App.getLessonCategory(lesson);
  return App.chapterMap[category.key] || null;
};

App.isAlphabetLesson = function isAlphabetLesson(lesson) {
  return Boolean(lesson && /^alphabet-/.test(lesson.id));
};

App.shuffle = function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
};

App.escapeHtml = function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

App.normalizeOption = function normalizeOption(option) {
  if (typeof option === "string") {
    return { key: option, tibetan: option, english: "" };
  }

  return {
    key: option.id || option.tibetan || option.english,
    tibetan: option.tibetan || "",
    english: option.english || ""
  };
};

App.getStepCounts = function getStepCounts(lesson) {
  const effectiveChecks = App.getEffectiveChecks(lesson);
  return {
    learn: lesson.learnCards.length,
    check: effectiveChecks.length,
    total: lesson.learnCards.length + effectiveChecks.length
  };
};

App.getEffectiveChecks = function getEffectiveChecks(lesson) {
  const checks = App.isAlphabetLesson(lesson)
    ? App.createAlphabetReviewChecks(lesson)
    : Array.isArray(lesson.checks)
      ? [...lesson.checks]
      : [];
  const hasBalloon = checks.some((check) => check.type === "balloon");

  if (hasBalloon) {
    return checks;
  }

  return [...checks, App.createBalloonGateCheck(lesson)];
};

App.createAlphabetReviewChecks = function createAlphabetReviewChecks(lesson) {
  const cards = lesson.learnCards.slice(0, 6);
  const choiceChecks = cards.map((card, index) => ({
    type: "choice",
    label: `Check ${index + 1}`,
    prompt: "Listen to the sound. Choose the matching Tibetan letter.",
    supportingText: "Tap the speaker if you want to hear it again.",
    audioPrompt: {
      tibetan: card.tibetan,
      english: card.english,
      latin: card.latin,
      audioText: card.audioText
    },
    options: App.buildAlphabetOptions(cards, index),
    answer: card.tibetan,
    correctFeedback: `Correct. ${card.tibetan} says ${card.english}.`,
    wrongFeedback: `The correct answer is ${card.tibetan}.`
  }));

  const sequenceCards = cards.slice(0, 4);
  const sequenceCheck = {
    type: "arrange",
    label: "Check 7: Letter Order",
    prompt: "Tap the letters in the order you learned them.",
    supportingText: "Start with the first letter from this lesson.",
    tiles: sequenceCards.map((card, index) => ({
      id: `${card.tibetan}-${index}`,
      tibetan: card.tibetan,
      english: card.english
    })),
    answer: sequenceCards.map((card, index) => `${card.tibetan}-${index}`),
    correctFeedback: "Great. You remembered the letter order.",
    wrongFeedback: "Not quite. Try the order from the lesson cards."
  };

  return [
    ...choiceChecks,
    sequenceCheck,
    App.createBalloonGateCheck(lesson)
  ];
};

App.buildAlphabetOptions = function buildAlphabetOptions(cards, answerIndex) {
  const answerCard = cards[answerIndex];
  const otherCards = cards.filter((card, index) => index !== answerIndex);
  return App.shuffle([answerCard, ...App.shuffle(otherCards).slice(0, 3)])
    .map((card) => ({
      tibetan: card.tibetan,
      english: card.english,
      latin: card.latin
    }));
};

App.createBalloonGateCheck = function createBalloonGateCheck(lesson) {
  const sourceCards = lesson.learnCards.slice(0, 4);
  const targetCard = sourceCards[sourceCards.length - 1] || lesson.learnCards[0];
  const options = sourceCards.map((card) => ({
    tibetan: card.tibetan,
    english: card.english,
    latin: card.latin
  }));

  return {
    type: "balloon",
    label: "Level Quiz",
    prompt: "Listen to the sound. Pop the matching Tibetan letter.",
    supportingText: "This game opens the next level only after the correct answer.",
    options,
    answer: targetCard.tibetan,
    correctFeedback: `Great. ${targetCard.tibetan} is ${targetCard.english}. Level passed.`,
    wrongFeedback: `Try again and pop ${targetCard.english}.`
  };
};

App.resetLesson = function resetLesson(keepXp = true) {
  App.stopLessonAudio();
  App.state.phase = "learn";
  App.state.learnIndex = 0;
  App.state.checkIndex = 0;
  App.state.hearts = 3;
  App.state.locked = false;
  App.state.assembledAnswer = [];
  App.state.currentAttemptPerfect = true;
  if (!keepXp) {
    App.state.xp = 0;
  }
};

App.setLesson = function setLesson(lessonId) {
  if (!App.isLessonUnlocked(lessonId)) {
    App.showFeedback("Finish the unlocked lesson before opening this one.", "error");
    return;
  }

  if (lessonId !== App.state.selectedLessonId) {
    const shouldCarryHearts = App.state.carryHeartsForLessonId === lessonId;
    const carriedHearts = Number(App.state.carryHeartsValue);
    App.state.selectedLessonId = lessonId;
    App.resetLesson(true);
    if (shouldCarryHearts && carriedHearts > 0) {
      App.state.hearts = carriedHearts;
    }
    App.state.carryHeartsForLessonId = null;
    App.state.carryHeartsValue = null;
  }
  App.render();
};

App.showFeedback = function showFeedback(message, tone) {
  App.elements.feedbackBar.hidden = false;
  App.elements.feedbackBar.textContent = message;
  App.elements.feedbackBar.className = `feedback-bar ${tone}`;
};
