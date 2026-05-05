const historyFallbackTasks = [
  {
    category: "history",
    title: "Potala Palace",
    fact: "The Potala Palace in Lhasa rises high like a giant white and red castle. Long ago, it was an important home for Tibetan leaders.",
    question: "What city is the Potala Palace in?",
    options: [
      { english: "Lhasa" },
      { english: "Shigatse" },
      { english: "Gyantse" },
      { english: "Chamdo" }
    ],
    answer: "Lhasa"
  },
  {
    category: "traditions",
    title: "Losar",
    fact: "Losar is the Tibetan New Year. Families celebrate with special food, kind wishes, and happy visits.",
    question: "What is Losar?",
    options: [
      { english: "Tibetan New Year" },
      { english: "A school" },
      { english: "A mountain" },
      { english: "A letter" }
    ],
    answer: "Tibetan New Year"
  },
  {
    category: "geography",
    title: "High Mountains",
    fact: "Tibet has many very high mountains, so people sometimes call it the Roof of the World. Some snowy peaks look like they are touching the sky.",
    question: "Why do people sometimes call Tibet the Roof of the World?",
    options: [
      { english: "It has many high mountains" },
      { english: "It is under the ocean" },
      { english: "It has no snow" },
      { english: "It is a tiny island" }
    ],
    answer: "It has many high mountains"
  },
  {
    category: "geography",
    title: "Yaks",
    fact: "Yaks are strong animals that live well in Tibet's cold highlands. They can carry things and give milk for families.",
    question: "What animal is strong in Tibet's cold highlands?",
    options: [
      { english: "Yak" },
      { english: "Camel" },
      { english: "Penguin" },
      { english: "Kangaroo" }
    ],
    answer: "Yak"
  },
  {
    category: "culture",
    title: "Prayer Flags",
    fact: "Tibetan prayer flags are colorful cloth flags that flutter in the wind. Many people believe the wind carries kind wishes from them.",
    question: "What carries kind wishes from prayer flags?",
    options: [
      { english: "The wind" },
      { english: "A drum" },
      { english: "A book" },
      { english: "A bell" }
    ],
    answer: "The wind"
  },
  {
    category: "culture",
    title: "Tsampa",
    fact: "Tsampa is a Tibetan food made from roasted barley flour, not potatoes. People can mix it with butter tea to make a simple, filling snack.",
    question: "What is tsampa made from?",
    options: [
      { english: "Roasted barley flour" },
      { english: "Potatoes" },
      { english: "Rice noodles" },
      { english: "Apple slices" }
    ],
    answer: "Roasted barley flour"
  },
  {
    category: "culture",
    title: "Butter Tea",
    fact: "Butter tea is a warm Tibetan drink made with tea, butter, and salt. In cold places, it can help people feel cozy and strong.",
    question: "What kind of drink is butter tea?",
    options: [
      { english: "A warm Tibetan drink" },
      { english: "A frozen dessert" },
      { english: "A fruit juice" },
      { english: "A spicy soup" }
    ],
    answer: "A warm Tibetan drink"
  },
  {
    category: "traditions",
    title: "Khata Scarf",
    fact: "A khata is a special white scarf used to show respect and good wishes. Giving one is a gentle way to say hello, thank you, or welcome.",
    question: "What does a khata scarf show?",
    options: [
      { english: "Respect and good wishes" },
      { english: "A race score" },
      { english: "A weather report" },
      { english: "A mountain map" }
    ],
    answer: "Respect and good wishes"
  },
  {
    category: "history",
    title: "Old Trade Paths",
    fact: "Long ago, traders crossed Tibetan paths with tea, wool, and salt. Their journeys helped people share useful things and stories.",
    question: "What did traders carry on old Tibetan paths?",
    options: [
      { english: "Tea, wool, and salt" },
      { english: "Robots and rockets" },
      { english: "Surfboards and shells" },
      { english: "Bananas and bicycles" }
    ],
    answer: "Tea, wool, and salt"
  }
];

function pickHistoryFallbackTask(category) {
  const matchingTasks = historyFallbackTasks.filter((task) => task.category === category);
  const choices = matchingTasks.length ? matchingTasks : historyFallbackTasks;
  return choices[Math.floor(Math.random() * choices.length)];
}

module.exports = {
  historyFallbackTasks,
  pickHistoryFallbackTask
};
