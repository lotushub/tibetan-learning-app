// App bootstrap
// This file wires the smaller modules together and starts the first render.

App.updatePanelTabs = function updatePanelTabs() {
  const isLessonPanel = App.state.activePanel === "lesson";
  const isHistoryPanel = App.state.activePanel === "history";
  const isSoundCheckPanel = App.state.activePanel === "sound-check";

  App.elements.lessonPanel.hidden = !isLessonPanel;
  App.elements.historyPanel.hidden = !isHistoryPanel;
  App.elements.soundCheckPanel.hidden = !isSoundCheckPanel;
  App.elements.lessonTabBtn.classList.toggle("active", isLessonPanel);
  App.elements.historyTabBtn.classList.toggle("active", isHistoryPanel);
  App.elements.soundCheckTabBtn.classList.toggle("active", isSoundCheckPanel);
  App.elements.lessonTabBtn.setAttribute("aria-selected", isLessonPanel ? "true" : "false");
  App.elements.historyTabBtn.setAttribute("aria-selected", isHistoryPanel ? "true" : "false");
  App.elements.soundCheckTabBtn.setAttribute("aria-selected", isSoundCheckPanel ? "true" : "false");
};

App.setActivePanel = function setActivePanel(panelName) {
  App.state.activePanel = panelName;
  App.updatePanelTabs();
};

App.render = function render() {
  App.renderLessonPath();
  App.updateStats();
  App.renderHistoryTask();
  App.renderSoundCheck();
  App.updatePanelTabs();

  const lesson = App.getSelectedLesson();
  if (App.state.phase === "learn") {
    App.renderLearnCard();
    return;
  }

  if (App.state.checkIndex >= App.getEffectiveChecks(lesson).length) {
    App.renderCompleteCard();
    return;
  }

  App.renderCheckCard();
};

App.elements.restartLessonBtn.addEventListener("click", () => {
  App.resetLesson(true);
  App.render();
});

App.elements.lessonTabBtn.addEventListener("click", () => App.setActivePanel("lesson"));
App.elements.historyTabBtn.addEventListener("click", () => App.setActivePanel("history"));
App.elements.soundCheckTabBtn.addEventListener("click", () => App.setActivePanel("sound-check"));
App.elements.generateHistoryBtn.addEventListener("click", App.createSurpriseHistoryTask);
App.elements.soundCheckGrid.addEventListener("click", App.handleSoundCheckClick);
App.render();
