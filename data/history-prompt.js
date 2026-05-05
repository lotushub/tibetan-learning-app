const historySystemPrompt = [
  "You create safe, child-friendly Tibet history and culture learning content in English.",
  "You must only use the approved facts supplied by the user prompt.",
  "If a detail is not in the approved facts, do not add it.",
  "Return only valid JSON.",
  "Do not include markdown, commentary, or extra keys."
].join(" ");

const historyUserPrompt = [
  "Create one very short child-friendly Tibet history or culture fact.",
  "Write all content in English only.",
  "Then create one easy multiple choice question based only on that fact.",
  "Return strict JSON with keys: title, fact, question, options, answer.",
  "The fact should be 2 short sentences max.",
  "The options array must have exactly 4 objects, each with an english string.",
  "The correct answer must exactly match the english value of one option.",
  "When possible, use Tibet-related places, people, festivals, or cultural choices as distractors instead of unrelated world cities or countries."
].join(" ");

const approvedHistoryFacts = {
  "Tibet geography": [
    "Tibet has many very high mountains and is sometimes called the Roof of the World.",
    "Mount Everest is on the border between Tibet and Nepal.",
    "Yaks are strong animals that live well in Tibet's cold highlands.",
    "The Tibetan Plateau has wide grasslands, cold weather, and high-altitude landscapes."
  ],
  "Tibet history": [
    "The Potala Palace is in Lhasa and was once an important home for Tibetan leaders.",
    "Long ago, traders crossed Tibetan paths carrying tea, wool, and salt.",
    "Lhasa has been an important religious and cultural city in Tibet.",
    "Tibetan monasteries helped preserve learning, art, and religious practice."
  ],
  "Tibet culture": [
    "Tsampa is a Tibetan food made from roasted barley flour, not potatoes.",
    "Butter tea is a warm Tibetan drink made with tea, butter, and salt.",
    "Tibetan prayer flags are colorful cloth flags that flutter in the wind.",
    "Momos are dumplings that many Tibetan families enjoy."
  ],
  "Tibetan traditions": [
    "Losar is the Tibetan New Year.",
    "A khata is a special white scarf used to show respect and good wishes.",
    "During Losar, families may visit, share food, and offer kind wishes.",
    "Prayer wheels are turned by many people as part of Tibetan Buddhist practice."
  ]
};

function createHistoryUserPrompt(category, sourceTask = null) {
  const safeCategory = String(category || "Tibet facts").trim();
  const approvedFacts = approvedHistoryFacts[safeCategory] || Object.values(approvedHistoryFacts).flat();
  const sourceLines = sourceTask
    ? [
      "Use this exact approved source task as the only factual source:",
      `Title: ${sourceTask.title}`,
      `Fact: ${sourceTask.fact}`,
      `Question: ${sourceTask.question}`,
      `Correct answer: ${sourceTask.answer}`,
      `Allowed options: ${sourceTask.options.map((option) => option.english).join(", ")}`,
      "You may simplify the wording for children, but you must not change the meaning, answer, ingredients, place, animal, festival, or object."
    ]
    : [
      "Use ONLY one fact from this approved list:",
      ...approvedFacts.map((fact) => `- ${fact}`)
    ];

  return [
    `Create one very short child-friendly Tibet fact about ${safeCategory}.`,
    ...sourceLines,
    "Do not create new facts, new ingredients, new dates, new places, or new claims.",
    "Important correction: tsampa is made from roasted barley flour, not potatoes.",
    "Make it fun and easy for children ages 4 to 12 to understand.",
    "Use simple words and friendly imagery, but keep the factual meaning unchanged.",
    "Write all content in English only.",
    "Then create one easy multiple choice question based only on that fact.",
    "Return strict JSON with keys: title, fact, question, options, answer.",
    "The fact should be 2 short sentences max.",
    "The options array must have exactly 4 objects, each with an english string.",
    "The correct answer must exactly match the english value of one option.",
    sourceTask ? `The correct answer must be exactly: ${sourceTask.answer}.` : "",
    "Use Tibet-related places, festivals, foods, buildings, landforms, animals, or cultural choices as distractors."
  ].filter(Boolean).join(" ");
}

module.exports = {
  historySystemPrompt,
  historyUserPrompt,
  createHistoryUserPrompt
};
