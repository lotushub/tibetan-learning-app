// Lesson rendering and lesson actions
// This file controls the core learn-first lesson experience.
App.updateStats = function updateStats() {
  const lesson = App.getSelectedLesson();
  const counts = App.getStepCounts(lesson);
  const completed = App.state.phase === "learn"
    ? App.state.learnIndex
    : lesson.learnCards.length + App.state.checkIndex;
  const percent = counts.total === 0 ? 0 : Math.round((completed / counts.total) * 100);

  App.elements.heartsValue.textContent = App.state.hearts;
  App.elements.xpValue.textContent = App.state.xp;
  App.elements.progressText.textContent = `${completed} / ${counts.total}`;
  App.elements.progressFill.style.width = `${percent}%`;
};

App.renderHeartRuleCopy = function renderHeartRuleCopy() {
  return `
    <p class="heart-rule-copy">
      Hearts left: <strong>${App.state.hearts}</strong>. A wrong answer uses one heart, then the child can try the same question again.
    </p>
  `;
};

App.renderLessonPath = function renderLessonPath() {
  const filteredLessons = App.getFilteredLessons();
  const activeTrack = App.getActiveTrack();
  const activeLessonIndex = filteredLessons.findIndex((item) => item.id === App.state.selectedLessonId);
  const chapters = [];

  App.elements.lessonPath.innerHTML = "";
  App.elements.lessonCount.textContent = `${filteredLessons.length} lessons`;

  const trackIntro = document.createElement("div");
  trackIntro.className = "track-summary";
  trackIntro.innerHTML = `
    <strong class="track-title">${activeTrack.title}</strong>
    <span>${activeTrack.ageRange}</span>
    <p><strong>Start with Tibetan letters,</strong> then build toward words, reading, and simple quizzes.</p>
  `;
  App.elements.lessonPath.appendChild(trackIntro);

  filteredLessons.forEach((lesson, index) => {
    const chapter = App.getLessonChapter(lesson);
    if (!chapter) {
      return;
    }
    let chapterGroup = chapters.find((item) => item.title === chapter.title);
    if (!chapterGroup) {
      chapterGroup = { ...chapter, lessons: [] };
      chapters.push(chapterGroup);
    }
    chapterGroup.lessons.push({ lesson, index });
  });

  chapters.forEach((chapter) => {
    const chapterEl = document.createElement("section");
    chapterEl.className = "chapter-group";
    chapterEl.innerHTML = `
      <div class="chapter-head">
        <span class="chapter-number">Chapter ${chapter.number}</span>
        <div>
          <strong>${chapter.title}</strong>
        </div>
      </div>
      <div class="chapter-lessons"></div>
    `;

    const lessonList = chapterEl.querySelector(".chapter-lessons");

    chapter.lessons.forEach(({ lesson, index }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "path-node";

      if (lesson.id === App.state.selectedLessonId) {
        button.classList.add("active");
      }

      if (index < App.state.unlockedLessonIndex) {
        button.classList.add("completed");
      }

      if (!App.isLessonUnlocked(lesson.id)) {
        button.classList.add("locked");
        button.disabled = true;
        button.setAttribute("aria-label", `Lesson ${index + 1} is locked`);
        button.title = "Locked. Complete the previous lesson first.";
      }

      button.innerHTML = `
        <span class="node-badge">${App.isLessonUnlocked(lesson.id) ? index + 1 : "🔒"}</span>
        <span class="node-copy">
          <strong>Lesson ${index + 1}</strong>
        </span>
      `;

      button.addEventListener("click", () => App.setLesson(lesson.id));
      lessonList.appendChild(button);
    });

    App.elements.lessonPath.appendChild(chapterEl);
  });
};

App.renderLearnCard = function renderLearnCard() {
  const lesson = App.getSelectedLesson();
  const card = lesson.learnCards[App.state.learnIndex];
  const activeTrack = App.getActiveTrack();
  const category = App.getLessonCategory(lesson);

  App.elements.lessonTitle.textContent = lesson.title;
  App.elements.lessonSubtitle.textContent = `${activeTrack.title} - ${category.label}: ${lesson.description}`;
  App.elements.feedbackBar.hidden = true;
  App.elements.exerciseCard.className = "exercise-card teach-state";
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">${card.badge}</div>
    <p class="step-copy">Look first, then remember it.</p>
    <div class="learn-word-row">
      <div class="learn-word">${App.renderLessonTibetanValue(card.tibetan, lesson)}</div>
      <button id="playWordBtn" class="sound-icon-btn" type="button" aria-label="Play sound" title="Play sound">🔊</button>
    </div>
    <div class="learn-english">${App.escapeHtml(card.english)}</div>
    <div class="learn-latin">${App.escapeHtml(card.latin)}</div>
    <div class="learn-meaning">${App.escapeHtml(card.meaning)}</div>
    <div class="learn-actions">
      <button id="previousLearnBtn" class="secondary-btn" type="button" ${App.state.learnIndex === 0 ? "disabled" : ""}>
        ↶ Recheck
      </button>
      <button id="nextLearnBtn" class="primary-btn" type="button">
        ${App.state.learnIndex === lesson.learnCards.length - 1 ? "Start check" : "I learned this"}
      </button>
    </div>
  `;

  document.getElementById("playWordBtn").addEventListener("click", () => {
    App.playLessonAudio(card);
  });

  document.getElementById("previousLearnBtn").addEventListener("click", () => {
    if (App.state.learnIndex > 0) {
      App.state.learnIndex -= 1;
      App.render();
    }
  });

  document.getElementById("nextLearnBtn").addEventListener("click", () => {
    if (App.state.learnIndex < lesson.learnCards.length - 1) {
      App.state.learnIndex += 1;
    } else {
      App.state.phase = "check";
      App.state.checkIndex = 0;
      App.showFeedback("Nice. Now the child can check what was learned.", "success");
    }
    App.render();
  });

  window.setTimeout(() => {
    App.playLessonAudio(card);
  }, 120);
};

App.completeCheck = function completeCheck(isCorrect, detail) {
  App.state.locked = true;
  App.saveProgress("check_answered", {
    correct: isCorrect,
    feedback: detail
  });

  if (isCorrect) {
    App.state.xp += 1;
    App.playSuccessSound();
    App.showFeedback(detail || "Correct answer.", "success");
  } else {
    App.state.currentAttemptPerfect = false;
    App.state.hearts = Math.max(0, App.state.hearts - 1);
    App.playErrorSound();
    App.showFeedback(detail || "Not quite right.", "error");
  }

  window.setTimeout(() => {
    const lesson = App.getSelectedLesson();
    const checks = App.getEffectiveChecks(lesson);
    App.state.locked = false;
    App.state.assembledAnswer = [];

    if (App.state.hearts === 0) {
      App.renderOutOfHeartsCard();
      return;
    }

    if (!isCorrect) {
      App.render();
      return;
    }

    if (App.state.checkIndex < checks.length - 1) {
      App.state.checkIndex += 1;
      App.render();
      return;
    }

    App.state.checkIndex = checks.length;
    App.renderCompleteCard();
  }, 900);
};

App.renderChoiceCheck = function renderChoiceCheck(check) {
  const options = App.shuffle(check.options.map(App.normalizeOption));
  const lesson = App.getSelectedLesson();
  const audioPrompt = check.audioPrompt ? App.normalizeOption(check.audioPrompt) : null;
  const optionsHtml = options.map((option) => `
    <button class="answer-btn" type="button" data-value="${option.tibetan}">
      <span class="answer-only-tibetan">${App.renderLessonTibetanValue(option.tibetan, lesson)}</span>
    </button>
  `).join("");
  const replayHtml = audioPrompt ? `
    <div class="learn-actions">
      <button id="replayChoiceSoundBtn" class="secondary-btn audio-btn" type="button">🔊 Play sound</button>
    </div>
  ` : "";

  App.elements.exerciseCard.className = "exercise-card";
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">${check.label}</div>
    <p class="step-copy">Now let the child check the lesson.</p>
    <h3>${check.prompt}</h3>
    <p class="question-copy">${check.supportingText}</p>
    ${App.renderHeartRuleCopy()}
    ${replayHtml}
    <div class="answer-grid">${optionsHtml}</div>
  `;

  if (audioPrompt) {
    document.getElementById("replayChoiceSoundBtn").addEventListener("click", () => {
      App.playOptionAudio(audioPrompt);
    });

    window.setTimeout(() => {
      App.playOptionAudio(audioPrompt);
    }, 160);
  }

  App.elements.exerciseCard.querySelectorAll(".answer-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (App.state.locked) {
        return;
      }
      const isCorrect = button.dataset.value === check.answer;
      App.completeCheck(isCorrect, isCorrect ? check.correctFeedback : check.wrongFeedback);
    });
  });
};

App.renderArrangeCheck = function renderArrangeCheck(check) {
  App.state.assembledAnswer = [];
  const lesson = App.getSelectedLesson();
  const normalizedTiles = check.tiles.map(App.normalizeOption);
  const tiles = App.shuffle(normalizedTiles);
  const tilesHtml = tiles.map((tile) => `
    <button class="tile-btn" type="button" data-value="${tile.key}">
      <span class="answer-only-tibetan">${App.renderLessonTibetanValue(tile.tibetan, lesson)}</span>
    </button>
  `).join("");

  App.elements.exerciseCard.className = "exercise-card";
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">${check.label}</div>
    <p class="step-copy">Use the words you already learned.</p>
    <h3>${check.prompt}</h3>
    <p class="question-copy">${check.supportingText}</p>
    ${App.renderHeartRuleCopy()}
    <div id="assembledAnswer" class="assembled-answer">
      <span class="assembled-placeholder">Tap the words in the correct order.</span>
    </div>
    <div class="tile-bank">${tilesHtml}</div>
    <div class="learn-actions">
      <button id="clearOrderBtn" class="secondary-btn" type="button">Clear order</button>
      <button id="checkOrderBtn" class="primary-btn" type="button">Check answer</button>
    </div>
  `;

  const assembledAnswerEl = document.getElementById("assembledAnswer");
  const tileButtons = Array.from(App.elements.exerciseCard.querySelectorAll(".tile-btn"));

  function updateAssembled() {
    if (App.state.assembledAnswer.length === 0) {
      assembledAnswerEl.innerHTML = `<span class="assembled-placeholder">Tap the words in the correct order.</span>`;
      return;
    }

    const selectedTiles = App.state.assembledAnswer
      .map((key) => normalizedTiles.find((tile) => tile.key === key))
      .filter(Boolean);
    assembledAnswerEl.innerHTML = selectedTiles
      .map((tile) => `
        <button class="assembled-remove-btn" type="button" data-value="${App.escapeHtml(tile.key)}" aria-label="Remove selected tile" title="Tap to remove">
          <span class="assembled-only-tibetan">${App.renderLessonTibetanValue(tile.tibetan, lesson)}</span>
          <span class="remove-mark">x</span>
        </button>
      `)
      .join("");

    assembledAnswerEl.querySelectorAll(".assembled-remove-btn").forEach((button) => {
      button.addEventListener("click", () => {
        if (App.state.locked) {
          return;
        }

        const selectedIndex = App.state.assembledAnswer.indexOf(button.dataset.value);
        if (selectedIndex === -1) {
          return;
        }

        App.state.assembledAnswer.splice(selectedIndex, 1);
        const tileButton = tileButtons.find((item) => item.dataset.value === button.dataset.value);
        if (tileButton) {
          tileButton.disabled = false;
        }
        updateAssembled();
      });
    });
  }

  tileButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (App.state.locked || button.disabled) {
        return;
      }
      App.state.assembledAnswer.push(button.dataset.value);
      button.disabled = true;
      updateAssembled();
    });
  });

  document.getElementById("clearOrderBtn").addEventListener("click", () => {
    if (App.state.locked) {
      return;
    }

    App.state.assembledAnswer = [];
    tileButtons.forEach((button) => {
      button.disabled = false;
    });
    updateAssembled();
  });

  document.getElementById("checkOrderBtn").addEventListener("click", () => {
    if (App.state.locked) {
      return;
    }
    if (App.state.assembledAnswer.length !== check.answer.length) {
      App.showFeedback("Choose all the letters before checking.", "error");
      return;
    }

    const chosen = App.state.assembledAnswer.join(" ");
    const expected = check.answer.join(" ");
    App.completeCheck(chosen === expected, chosen === expected ? check.correctFeedback : check.wrongFeedback);
  });
};

App.renderBalloonCheck = function renderBalloonCheck(check) {
  const lesson = App.getSelectedLesson();
  App.elements.exerciseCard.className = "exercise-card";
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">${check.label}</div>
    <p class="step-copy">${check.supportingText}</p>
    <h3>${check.prompt}</h3>
    ${App.renderHeartRuleCopy()}
    <div class="learn-actions">
      <button id="replayBalloonWordBtn" class="secondary-btn audio-btn" type="button">🔊 Play sound</button>
    </div>
    <div id="balloonArea" class="balloon-container"></div>
  `;

  const container = document.getElementById("balloonArea");
  const colors = ["#ff5252", "#ff4081", "#e040fb", "#7c4dff", "#536dfe", "#448aff"];

  const options = App.shuffle(check.options.map(App.normalizeOption));
  const answerOption = options.find((option) => option.tibetan === check.answer) || options[0];

  document.getElementById("replayBalloonWordBtn").addEventListener("click", () => {
    App.playOptionAudio(answerOption);
  });

  options.forEach((option, i) => {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = `${10 + (i * 22)}%`;
    balloon.style.animationDuration = `${4 + Math.random() * 2}s`;
    balloon.style.animationDelay = `${Math.random() * 1}s`;
    balloon.style.backgroundColor = colors[i % colors.length];
    const balloonText = App.renderTibetanValue(option.tibetan, {
      addDotForLetter: true,
      joinWords: true
    });
    const balloonTextClass = String(option.tibetan || "").length > 4 ? "balloon-letter long" : "balloon-letter";

    balloon.innerHTML = `
      <span class="${balloonTextClass}">${balloonText}</span>
      <div class="balloon-knot" style="border-bottom-color: ${colors[i % colors.length]}"></div>
    `;

    balloon.addEventListener("click", () => {
      if (App.state.locked) {
        return;
      }
      App.playPopSound();
      balloon.classList.add("pop");
      const isCorrect = option.tibetan === check.answer;

      setTimeout(() => {
        App.completeCheck(isCorrect, isCorrect ? check.correctFeedback : check.wrongFeedback);
      }, 200);
    });

    container.appendChild(balloon);
  });

  window.setTimeout(() => {
    App.playOptionAudio(answerOption);
  }, 160);
};

App.renderCheckCard = function renderCheckCard() {
  const lesson = App.getSelectedLesson();
  const check = App.getEffectiveChecks(lesson)[App.state.checkIndex];
  const activeTrack = App.getActiveTrack();
  const category = App.getLessonCategory(lesson);

  App.elements.lessonTitle.textContent = lesson.title;
  App.elements.lessonSubtitle.textContent = `${activeTrack.title} - ${category.label}: ${lesson.description}`;
  App.elements.feedbackBar.hidden = true;

  if (check.type === "choice") {
    App.renderChoiceCheck(check);
    return;
  }

  if (check.type === "arrange") {
    App.renderArrangeCheck(check);
    return;
  }

  if (check.type === "balloon") {
    App.renderBalloonCheck(check);
  }
};

App.renderCompleteCard = function renderCompleteCard() {
  const lesson = App.getSelectedLesson();
  const filteredLessons = App.getFilteredLessons();
  const counts = App.getStepCounts(lesson);
  App.updateStats();
  App.elements.progressText.textContent = `${counts.total} / ${counts.total}`;
  App.elements.progressFill.style.width = "100%";

  App.elements.exerciseCard.className = "exercise-card complete-state";
  const unlockedNext = App.unlockNextLesson(lesson.id);
  App.renderLessonPath();
  const currentIndex = filteredLessons.findIndex((lessonItem) => lessonItem.id === lesson.id);
  const nextLesson = filteredLessons[currentIndex + 1] || null;
  const canOpenNext = Boolean(nextLesson && App.isLessonUnlocked(nextLesson.id));
  if (nextLesson && canOpenNext) {
    App.state.carryHeartsForLessonId = nextLesson.id;
    App.state.carryHeartsValue = App.state.hearts;
  }
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">Lesson complete</div>
    <h3>${lesson.title} is done.</h3>
    <p class="question-copy">${
      unlockedNext
        ? `Quiz passed. The next lesson is unlocked and will start with ${App.state.hearts} heart${App.state.hearts === 1 ? "" : "s"}.`
        : "Quiz passed. All available lessons are already unlocked."
    }</p>
    <div class="summary-row">
      <div class="summary-pill">
        <span>Stars won</span>
        <strong>${App.state.xp}</strong>
      </div>
      <div class="summary-pill">
        <span>Hearts left</span>
        <strong>${App.state.hearts}</strong>
      </div>
    </div>
    <button id="nextLessonBtn" class="primary-btn" type="button" ${canOpenNext ? "" : "disabled"}>
      ${canOpenNext ? "Open next lesson" : "All lessons complete"}
    </button>
  `;

  App.showFeedback(
    unlockedNext ? "Great work. A new lesson is unlocked." : "Great work. Lesson finished.",
    "success"
  );
  App.saveProgress("lesson_completed", {
    lessonTitle: lesson.title,
    heartsLeft: App.state.hearts,
    perfect: App.state.currentAttemptPerfect
  });

  document.getElementById("nextLessonBtn").addEventListener("click", () => {
    if (!nextLesson || !App.isLessonUnlocked(nextLesson.id)) {
      return;
    }
    App.setLesson(nextLesson.id);
  });
};

App.renderOutOfHeartsCard = function renderOutOfHeartsCard() {
  App.updateStats();
  App.elements.exerciseCard.className = "exercise-card complete-state";
  App.elements.exerciseCard.innerHTML = `
    <div class="card-label">Try again</div>
    <h3>No hearts left this round.</h3>
    <p class="question-copy">Restart the lesson to review the cards again and try the quiz with 3 fresh hearts.</p>
    <button id="retryLessonBtn" class="primary-btn" type="button">Start lesson again</button>
  `;

  App.showFeedback("The child can try again after a quick review.", "error");
  document.getElementById("retryLessonBtn").addEventListener("click", () => {
    App.resetLesson(true);
    App.render();
  });
};
