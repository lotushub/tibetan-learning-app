// Audio helpers
// Word audio is intentionally limited to mapped recordings, not generated speech.
App.getAllLessons = function getAllLessons() {
  return lessons.slice();
};

App.getLessonOrderIndex = function getLessonOrderIndex(lessonId) {
  return App.getAllLessons().findIndex((lesson) => lesson.id === lessonId);
};

App.stopLessonAudio = function stopLessonAudio() {
  if (App.state.lessonAudioTimer) {
    window.clearTimeout(App.state.lessonAudioTimer);
    App.state.lessonAudioTimer = null;
  }

  if (App.state.lessonAudioSource) {
    try {
      App.state.lessonAudioSource.stop();
    } catch (error) {
      // The source may already be stopped by its natural end.
    }
    App.state.lessonAudioSource.disconnect();
    App.state.lessonAudioSource = null;
  }

  if (App.state.lessonAudioPlayer) {
    App.state.lessonAudioPlayer.pause();
    App.state.lessonAudioPlayer.currentTime = 0;
    App.state.lessonAudioPlayer.ontimeupdate = null;
    App.state.lessonAudioPlayer.onended = null;
    App.state.lessonAudioPlayer = null;
  }
};

App.loadAlphabetAudioBuffer = async function loadAlphabetAudioBuffer() {
  const context = App.ensureAudioContext();
  if (!context) {
    return null;
  }

  if (App.state.alphabetAudioBuffer) {
    return App.state.alphabetAudioBuffer;
  }

  if (!App.state.alphabetAudioBufferPromise) {
    App.state.alphabetAudioBufferPromise = fetch(App.alphabetAudioSource)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Alphabet audio failed to load");
        }
        return response.arrayBuffer();
      })
      .then((arrayBuffer) => context.decodeAudioData(arrayBuffer))
      .then((audioBuffer) => {
        App.state.alphabetAudioBuffer = audioBuffer;
        return audioBuffer;
      })
      .catch((error) => {
        App.state.alphabetAudioBufferPromise = null;
        throw error;
      });
  }

  return App.state.alphabetAudioBufferPromise;
};

App.playMappedAudioClip = async function playMappedAudioClip(clip) {
  if (!clip || !clip.src) {
    return false;
  }

  App.stopLessonAudio();

  const clipStart = Math.max(0, Number(clip.start) || 0);
  const clipEnd = Math.max(clipStart, Number(clip.end) || clipStart);
  const duration = clipEnd - clipStart;
  if (duration <= 0) {
    return false;
  }

  try {
    const context = App.ensureAudioContext();
    const audioBuffer = await App.loadAlphabetAudioBuffer();
    if (context && audioBuffer) {
      const source = context.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(context.destination);
      App.state.lessonAudioSource = source;
      source.onended = function onended() {
        if (App.state.lessonAudioSource === source) {
          App.state.lessonAudioSource = null;
        }
      };
      source.start(0, clipStart, duration);
      return true;
    }
  } catch (error) {
    // Fall back to the plain audio element if decoding is unavailable.
  }

  const player = new Audio(clip.src);
  player.preload = "auto";
  App.state.lessonAudioPlayer = player;

  await new Promise((resolve, reject) => {
    if (player.readyState >= 1) {
      resolve();
      return;
    }

    player.onloadedmetadata = resolve;
    player.onerror = reject;
  });

  player.currentTime = clipStart;
  player.ontimeupdate = function ontimeupdate() {
    if (player.currentTime >= clipEnd) {
      player.pause();
      player.currentTime = clipStart;
      player.ontimeupdate = null;
      player.onended = null;
      if (App.state.lessonAudioPlayer === player) {
        App.state.lessonAudioPlayer = null;
      }
    }
  };
  player.onended = function onended() {
    if (App.state.lessonAudioPlayer === player) {
      App.state.lessonAudioPlayer = null;
    }
  };

  await player.play();
  return true;
};

App.playLessonAudio = function playLessonAudio(item) {
  const alphabetClips = App.getAlphabetAudioClips(item);
  if (alphabetClips.length === 1) {
    App.playMappedAudioClip(alphabetClips[0]).catch(() => {});
    return;
  }

  if (alphabetClips.length > 1) {
    App.playMappedAudioClipSequence(alphabetClips);
  }
};

App.playMappedAudioClipSequence = function playMappedAudioClipSequence(clips) {
  const queue = Array.isArray(clips) ? clips.filter(Boolean) : [];
  if (!queue.length) {
    return;
  }

  let index = 0;
  const playNext = () => {
    const clip = queue[index];
    if (!clip) {
      return;
    }

    App.playMappedAudioClip(clip).catch(() => {});
    index += 1;
    if (index >= queue.length) {
      return;
    }

    const clipStart = Math.max(0, Number(clip.start) || 0);
    const clipEnd = Math.max(clipStart, Number(clip.end) || clipStart);
    App.state.lessonAudioTimer = window.setTimeout(playNext, ((clipEnd - clipStart) * 1000) + 90);
  };

  playNext();
};

App.playOptionAudio = function playOptionAudio(option) {
  // Quiz choices and lesson cards share the same audio pipeline.
  App.playLessonAudio(option);
};

App.ensureAudioContext = function ensureAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }

  if (!App.state.audioContext) {
    App.state.audioContext = new AudioContextClass();
  }

  if (App.state.audioContext.state === "suspended") {
    App.state.audioContext.resume().catch(() => {});
  }

  return App.state.audioContext;
};

App.playTone = function playTone(frequency, duration, type) {
  const context = App.ensureAudioContext();
  if (!context) {
    return;
  }

  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  oscillator.type = type || "sine";
  oscillator.frequency.value = frequency;
  gainNode.gain.setValueAtTime(0.0001, context.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
};

App.playSuccessSound = function playSuccessSound() {
  App.playTone(523.25, 0.18, "triangle");
  window.setTimeout(() => App.playTone(659.25, 0.22, "triangle"), 120);
};

App.playClapSound = function playClapSound() {
  App.playTone(700, 0.05, "square");
  window.setTimeout(() => App.playTone(920, 0.05, "square"), 90);
  window.setTimeout(() => App.playSuccessSound(), 160);
};

App.playErrorSound = function playErrorSound() {
  App.playTone(240, 0.22, "sawtooth");
};

App.playPopSound = function playPopSound() {
  App.playTone(420, 0.08, "square");
};

