// Alphabet sound-check board
// This gives reviewers one place to verify every mapped letter sound.
App.alphabetSoundCheckLetters = [
  { tibetan: "ཀ", latin: "ka" },
  { tibetan: "ཁ", latin: "kha" },
  { tibetan: "ག", latin: "ga" },
  { tibetan: "ང", latin: "nga" },
  { tibetan: "ཅ", latin: "ca" },
  { tibetan: "ཆ", latin: "cha" },
  { tibetan: "ཇ", latin: "ja" },
  { tibetan: "ཉ", latin: "nya" },
  { tibetan: "ཏ", latin: "ta" },
  { tibetan: "ཐ", latin: "tha" },
  { tibetan: "ད", latin: "da" },
  { tibetan: "ན", latin: "na" },
  { tibetan: "པ", latin: "pa" },
  { tibetan: "ཕ", latin: "pha" },
  { tibetan: "བ", latin: "ba" },
  { tibetan: "མ", latin: "ma" },
  { tibetan: "ཙ", latin: "tsa" },
  { tibetan: "ཚ", latin: "tsha" },
  { tibetan: "ཛ", latin: "dza" },
  { tibetan: "ཝ", latin: "wa" },
  { tibetan: "ཞ", latin: "zha" },
  { tibetan: "ཟ", latin: "za" },
  { tibetan: "འ", latin: "'a" },
  { tibetan: "ཡ", latin: "ya" },
  { tibetan: "ར", latin: "ra" },
  { tibetan: "ལ", latin: "la" },
  { tibetan: "ཤ", latin: "sha" },
  { tibetan: "ས", latin: "sa" },
  { tibetan: "ཧ", latin: "ha" },
  { tibetan: "ཨ", latin: "a" }
];

App.renderSoundCheck = function renderSoundCheck() {
  App.elements.soundCheckGrid.innerHTML = App.alphabetSoundCheckLetters
    .map((letter, index) => `
      <button class="sound-check-tile" type="button" data-sound-index="${index}" aria-label="Play ${letter.latin}">
        <span class="sound-check-letter">${App.renderTibetanValue(letter.tibetan, { addDotForLetter: true })}</span>
        <span class="sound-check-latin">${App.escapeHtml(letter.latin)}</span>
        <span class="sound-check-play" aria-hidden="true">Play</span>
      </button>
    `)
    .join("");
};

App.handleSoundCheckClick = function handleSoundCheckClick(event) {
  const button = event.target.closest("[data-sound-index]");
  if (!button) {
    return;
  }

  const letter = App.alphabetSoundCheckLetters[Number(button.dataset.soundIndex)];
  if (!letter) {
    return;
  }

  App.playLessonAudio(letter);
};
