// Tibetan text formatting
// Display formatting stays separate from lesson data so checks still use raw values.
App.tibetanMarks = {
  separator: "་",
  sentenceEnd: "།"
};

App.isLikelySingleLetter = function isLikelySingleLetter(text) {
  if (!text) {
    return false;
  }

  return !/\s/.test(text) && text.length <= 2;
};

App.formatTibetanText = function formatTibetanText(text, options = {}) {
  if (!text) {
    return "";
  }

  const settings = {
    addDotForLetter: false,
    addSentenceLine: false,
    joinWords: false,
    ...options
  };

  const trimmed = text.trim();
  let formatted = trimmed;

  if (settings.joinWords && /\s/.test(trimmed)) {
    formatted = trimmed.split(/\s+/).join(App.tibetanMarks.separator);
  }

  if (settings.addDotForLetter && App.isLikelySingleLetter(formatted) && !formatted.endsWith(App.tibetanMarks.separator)) {
    formatted += App.tibetanMarks.separator;
  }

  if (settings.addSentenceLine && /\s/.test(trimmed) && !formatted.endsWith(App.tibetanMarks.sentenceEnd)) {
    formatted += App.tibetanMarks.sentenceEnd;
  }

  return formatted;
};

App.renderTibetanValue = function renderTibetanValue(text, options = {}) {
  const formatted = App.formatTibetanText(text, options);
  return App.escapeHtml(formatted);
};

App.isWordPartLesson = function isWordPartLesson(lesson) {
  return Boolean(lesson && ["prefixes", "suffixes", "postfixes"].includes(lesson.id));
};

App.renderLessonTibetanValue = function renderLessonTibetanValue(text, lesson = null) {
  const rawText = String(text || "").trim();
  if (!rawText) {
    return "";
  }

  if (!App.isWordPartLesson(lesson) || !/\s/.test(rawText)) {
    return App.renderTibetanValue(rawText, {
      addDotForLetter: true,
      joinWords: true,
      addSentenceLine: true
    });
  }

  return rawText
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `<span class="tibetan-part">${App.renderTibetanValue(part, { addDotForLetter: true })}</span>`)
    .join("");
};
