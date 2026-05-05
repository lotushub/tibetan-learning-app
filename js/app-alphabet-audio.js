// Alphabet audio mapping
// One master recording is sliced into per-letter playback ranges for the web app.
App.alphabetAudioSource = "/media/alphabet-audio.mp3";

App.alphabetAudioSegments = {
  "ཀ": { start: 4.7, end: 5.28 },
  "ཁ": { start: 7.28, end: 8.16 },
  "ག": { start: 10.06, end: 10.9 },
  "ང": { start: 13.46, end: 14.22 },
  "ཅ": { start: 16.74, end: 17.32 },
  "ཆ": { start: 19.7, end: 20.3 },
  "ཇ": { start: 22.68, end: 23.3 },
  "ཉ": { start: 25.9, end: 26.64 },
  "ཏ": { start: 30.84, end: 31.4 },
  "ཐ": { start: 33.7, end: 34.26 },
  "ད": { start: 36.26, end: 36.86 },
  "ན": { start: 39.16, end: 39.9 },
  "པ": { start: 42.56, end: 43.08 },
  "ཕ": { start: 45.5, end: 46.08 },
  "བ": { start: 48.16, end: 48.78 },
  "མ": { start: 50.82, end: 51.52 },
  "ཙ": { start: 54.9, end: 55.46 },
  "ཚ": { start: 58.08, end: 58.72 },
  "ཛ": { start: 61.32, end: 61.92 },
  "ཝ": { start: 64.28, end: 65.06 },
  "ཞ": { start: 67.26, end: 68.12 },
  "ཟ": { start: 70.66, end: 71.54 },
  "འ": { start: 74.14, end: 74.86 },
  "ཡ": { start: 77.24, end: 77.96 },
  "ར": { start: 81.6, end: 82.24 },
  "ལ": { start: 85.0, end: 85.78 },
  "ཤ": { start: 88.22, end: 88.9 },
  "ས": { start: 91.4, end: 92.06 },
  "ཧ": { start: 95.1, end: 95.66 },
  "ཨ": { start: 98.4, end: 99.0 }
};

App.getAlphabetLetterKey = function getAlphabetLetterKey(text) {
  return String(text || "")
    .replace(/[་།\s]/g, "")
    .trim();
};

App.getAlphabetAudioClip = function getAlphabetAudioClip(item) {
  const clips = App.getAlphabetAudioClips(item);
  return clips.length ? clips[0] : null;
};

App.getAlphabetAudioClips = function getAlphabetAudioClips(item) {
  if (!item || !item.tibetan) {
    return [];
  }

  return App.getAlphabetLetterKeys(item.tibetan)
    .map((letter) => App.alphabetAudioSegments[letter])
    .filter(Boolean)
    .map((segment) => ({
      src: App.alphabetAudioSource,
      start: segment.start,
      end: segment.end
    }));
};

App.getAlphabetLetterKeys = function getAlphabetLetterKeys(text) {
  const cleaned = String(text || "")
    .replace(/[་།\s]/g, "")
    .trim();

  return Array.from(cleaned).filter((character) => App.alphabetAudioSegments[character]);
};
