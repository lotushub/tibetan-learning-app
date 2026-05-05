// API helpers
// The frontend talks to the local server through these functions.
App.saveProgress = async function saveProgress(eventType, detail) {
  try {
    await fetch("/api/progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        eventType,
        lessonId: App.state.selectedLessonId,
        phase: App.state.phase,
        hearts: App.state.hearts,
        stars: App.state.xp,
        detail
      })
    });
  } catch (error) {
    // The lesson UI should still work even if logging fails.
  }
};

App.requestHistoryTask = async function requestHistoryTask(category) {
  const response = await fetch("/api/history-task", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      audience: "children",
      topic: "Tibet facts",
      category
    })
  });

  if (!response.ok) {
    throw new Error("History request failed");
  }

  return response.json();
};
