// History task rendering and history actions
// This file keeps the AI-powered history feature separate from the core lesson flow.
App.historyCategories = [
  {
    key: "geography",
    label: "Geography"
  },
  {
    key: "history",
    label: "History"
  },
  {
    key: "culture",
    label: "Culture"
  },
  {
    key: "traditions",
    label: "Traditions"
  }
];

App.getSelectedHistoryCategory = function getSelectedHistoryCategory() {
  return App.historyCategories.find((category) => category.key === App.state.selectedHistoryCategory)
    || App.historyCategories[0];
};

App.renderHistoryCategoryPicker = function renderHistoryCategoryPicker() {
  return `
    <div class="history-category-grid" aria-label="Tibet fact categories">
      ${App.historyCategories.map((category) => `
        <button
          class="history-category-btn ${category.key === App.state.selectedHistoryCategory ? "active" : ""}"
          type="button"
          data-history-category="${category.key}"
          aria-pressed="${category.key === App.state.selectedHistoryCategory ? "true" : "false"}"
        >
          <strong>${App.escapeHtml(category.label)}</strong>
        </button>
      `).join("")}
    </div>
  `;
};

App.bindHistoryCategoryButtons = function bindHistoryCategoryButtons() {
  App.elements.historyCard.querySelectorAll("[data-history-category]").forEach((button) => {
    button.addEventListener("click", () => {
      if (App.state.historyLocked) {
        return;
      }

      App.state.selectedHistoryCategory = button.dataset.historyCategory;
      App.createHistoryTask();
    });
  });
};

App.renderHistoryTask = function renderHistoryTask() {
  const task = App.state.historyTask;
  const selectedCategory = App.getSelectedHistoryCategory();
  if (!task) {
    App.elements.historyCard.innerHTML = `
      <p class="history-placeholder">Pick a Tibet fact card to learn something fun.</p>
      ${App.renderHistoryCategoryPicker()}
    `;
    App.bindHistoryCategoryButtons();
    return;
  }

  const normalizeHistoryOption = (option) => {
    if (typeof option === "string") {
      return { english: option };
    }

    return {
      english: option.english || ""
    };
  };

  const options = task.options.map(normalizeHistoryOption);

  const optionsHtml = options.map((option) => `
    <button class="history-option" type="button" data-value="${App.escapeHtml(option.english)}">
      <span>${App.escapeHtml(option.english)}</span>
    </button>
  `).join("");

  App.elements.historyCard.innerHTML = `
    ${App.renderHistoryCategoryPicker()}
    <div class="history-topic">
      <strong>${App.escapeHtml(selectedCategory.label)} Fact</strong>
      <span>${App.escapeHtml(task.title)}</span>
    </div>
    <div class="history-fact">
      <p>${App.escapeHtml(task.fact)}</p>
    </div>
    <div class="history-question">
      <h3>${App.escapeHtml(task.question)}</h3>
    </div>
    <div class="history-options">${optionsHtml}</div>
    <p id="historyFeedback" class="history-feedback"></p>
  `;
  App.bindHistoryCategoryButtons();

  App.elements.historyCard.querySelectorAll(".history-option").forEach((button) => {
    button.addEventListener("click", () => {
      if (App.state.historyLocked) {
        return;
      }

      const feedbackEl = document.getElementById("historyFeedback");
      if (button.dataset.value === task.answer) {
        App.state.historyLocked = true;
        App.playClapSound();
        feedbackEl.innerHTML = `
          <div class="history-celebration" role="status">
            <div class="celebration-mark" aria-hidden="true">👏</div>
            <div>
              <strong>Great job! You learned about ${App.escapeHtml(task.title)}.</strong>
              <span>👍 That matches the history fact.</span>
            </div>
          </div>
        `;
        feedbackEl.className = "history-feedback success";
      } else {
        App.playErrorSound();
        feedbackEl.textContent = `Not quite. The correct answer is ${task.answer}.`;
        feedbackEl.className = "history-feedback error";
      }
    });
  });
};

App.createHistoryTask = async function createHistoryTask() {
  const selectedCategory = App.getSelectedHistoryCategory();
  App.state.historyLocked = true;
  App.elements.historyCard.innerHTML = `
    <p class="history-placeholder">Creating a fun ${App.escapeHtml(selectedCategory.label.toLowerCase())} fact and question...</p>
  `;
  App.saveProgress("history_requested", {
    topic: "Tibet facts",
    category: selectedCategory.key
  });

  try {
    const payload = await App.requestHistoryTask(selectedCategory.key);
    App.state.historyTask = payload.task;
  } catch (error) {
    App.state.historyTask = {
      title: "Tibet Fact",
      fact: "Tibet has mountains, festivals, stories, food, and kind traditions to explore. Try again to get a new fact card.",
      question: "What can children explore in Tibet facts?",
      options: [
        { english: "Mountains and traditions" },
        { english: "Only spaceships" },
        { english: "Only ocean fish" },
        { english: "Only city buses" }
      ],
      answer: "Mountains and traditions"
    };
  } finally {
    App.state.historyLocked = false;
    App.renderHistoryTask();
  }
};

App.createSurpriseHistoryTask = function createSurpriseHistoryTask() {
  const categories = App.historyCategories.map((category) => category.key);
  App.state.selectedHistoryCategory = categories[Math.floor(Math.random() * categories.length)];
  App.createHistoryTask();
};
