// Lesson content
// This file holds one beginner-friendly lesson path for ages 4 to 12.
// The order follows a simple learner journey: letters, vowels, word parts, then stacked forms.

const learningTracks = [
  {
    id: "all",
    title: "Learning Path",
    ageRange: "Ages 4 to 12",
    summary: "Start with Tibetan letters, then build toward words, reading, and simple quizzes."
  }
];

const lessons = [
  {
    id: "alphabet-1",
    track: "starter",
    title: "Lesson 1: Alphabet Part 1",
    tagline: "Letters 1 to 6",
    description: "Start with the first six Tibetan letters.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཀ",
        english: "kah",
        latin: "ka",
        audioText: "kah",
        meaning: "A clear k sound",
        prompt: "This Tibetan letter sounds like ka."
      },
      {
        badge: "Learn 2",
        tibetan: "ཁ",
        english: "khah",
        latin: "kha",
        audioText: "khah",
        meaning: "A breathy k sound",
        prompt: "This Tibetan letter sounds like kha with more air."
      },
      {
        badge: "Learn 3",
        tibetan: "ག",
        english: "gah",
        latin: "ga",
        audioText: "gah",
        meaning: "A g sound",
        prompt: "This Tibetan letter sounds like ga."
      },
      {
        badge: "Learn 4",
        tibetan: "ང",
        english: "ngah",
        latin: "nga",
        audioText: "ngah",
        meaning: "An ng sound",
        prompt: "This Tibetan letter sounds like nga."
      },
      {
        badge: "Learn 5",
        tibetan: "ཅ",
        english: "chah",
        latin: "ca",
        audioText: "chah",
        meaning: "A clear ch sound",
        prompt: "This Tibetan letter sounds like ca."
      },
      {
        badge: "Learn 6",
        tibetan: "ཆ",
        english: "chhah",
        latin: "cha",
        audioText: "chhah",
        meaning: "A breathy ch sound",
        prompt: "This Tibetan letter sounds like cha with more air."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which Tibetan letter says ka?",
        supportingText: "Choose the letter you just learned.",
        options: [
          { tibetan: "ཀ", english: "ka" },
          { tibetan: "ཁ", english: "kha" },
          { tibetan: "ག", english: "ga" },
          { tibetan: "ང", english: "nga" }
        ],
        answer: "ཀ",
        correctFeedback: "Correct. ཀ says ka.",
        wrongFeedback: "The correct answer is ཀ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which letter has the breathy kha sound?",
        supportingText: "Pick the sound with more air.",
        options: [
          { tibetan: "ཀ", english: "ka" },
          { tibetan: "ཁ", english: "kha" },
          { tibetan: "ཅ", english: "ca" },
          { tibetan: "ཆ", english: "cha" }
        ],
        answer: "ཁ",
        correctFeedback: "Right. ཁ says kha.",
        wrongFeedback: "The breathy sound is ཁ."
      },
      {
        type: "balloon",
        label: "Check 3: Balloon Pop",
        prompt: "Pop the balloon that says nga!",
        supportingText: "Tap the floating balloon before it flies away.",
        options: [
          { tibetan: "ཀ", english: "ka" },
          { tibetan: "ཁ", english: "kha" },
          { tibetan: "ག", english: "ga" },
          { tibetan: "ང", english: "nga" }
        ],
        answer: "ང",
        correctFeedback: "Pop! Great job.",
        wrongFeedback: "Oops, that was the wrong balloon."
      }
    ]
  },
  {
    id: "alphabet-2",
    track: "starter",
    title: "Lesson 2: Alphabet Part 2",
    tagline: "Letters 7 to 12",
    description: "Learn the next six Tibetan letters.",
    learnCards: [
      { badge: "Learn 1", tibetan: "ཇ", english: "jah", latin: "ja", audioText: "jah", meaning: "A j sound", prompt: "This Tibetan letter sounds like ja." },
      { badge: "Learn 2", tibetan: "ཉ", english: "nyah", latin: "nya", audioText: "nyah", meaning: "An ny sound", prompt: "This Tibetan letter sounds like nya." },
      { badge: "Learn 3", tibetan: "ཏ", english: "tah", latin: "ta", audioText: "tah", meaning: "A clear t sound", prompt: "This Tibetan letter sounds like ta." },
      { badge: "Learn 4", tibetan: "ཐ", english: "thah", latin: "tha", audioText: "thah", meaning: "A breathy t sound", prompt: "This Tibetan letter sounds like tha with more air." },
      { badge: "Learn 5", tibetan: "ད", english: "dah", latin: "da", audioText: "dah", meaning: "A d sound", prompt: "This Tibetan letter sounds like da." },
      { badge: "Learn 6", tibetan: "ན", english: "nah", latin: "na", audioText: "nah", meaning: "An n sound", prompt: "This Tibetan letter sounds like na." }
    ],
    checks: [
      { type: "choice", label: "Check 1", prompt: "Which Tibetan letter says ta?", supportingText: "Choose the letter you just learned.", options: [{ tibetan: "ཇ", english: "ja" }, { tibetan: "ཏ", english: "ta" }, { tibetan: "ཐ", english: "tha" }, { tibetan: "ད", english: "da" }], answer: "ཏ", correctFeedback: "Correct. ཏ says ta.", wrongFeedback: "The correct answer is ཏ." },
      { type: "choice", label: "Check 2", prompt: "Which letter has the breathy tha sound?", supportingText: "Pick the sound with more air.", options: [{ tibetan: "ཏ", english: "ta" }, { tibetan: "ཐ", english: "tha" }, { tibetan: "ད", english: "da" }, { tibetan: "ན", english: "na" }], answer: "ཐ", correctFeedback: "Right. ཐ says tha.", wrongFeedback: "The breathy sound is ཐ." },
      { type: "balloon", label: "Check 3: Balloon Pop", prompt: "Pop the balloon that says nya!", supportingText: "Tap the floating balloon before it flies away.", options: [{ tibetan: "ཇ", english: "ja" }, { tibetan: "ཉ", english: "nya" }, { tibetan: "ཏ", english: "ta" }, { tibetan: "ན", english: "na" }], answer: "ཉ", correctFeedback: "Pop! Great job.", wrongFeedback: "Oops, that was the wrong balloon." }
    ]
  },
  {
    id: "alphabet-3",
    track: "starter",
    title: "Lesson 3: Alphabet Part 3",
    tagline: "Letters 13 to 18",
    description: "Learn the next six Tibetan letters.",
    learnCards: [
      { badge: "Learn 1", tibetan: "པ", english: "pah", latin: "pa", audioText: "pah", meaning: "A clear p sound", prompt: "This Tibetan letter sounds like pa." },
      { badge: "Learn 2", tibetan: "ཕ", english: "phah", latin: "pha", audioText: "phah", meaning: "A breathy p sound", prompt: "This Tibetan letter sounds like pha with more air." },
      { badge: "Learn 3", tibetan: "བ", english: "bah", latin: "ba", audioText: "bah", meaning: "A b sound", prompt: "This Tibetan letter sounds like ba." },
      { badge: "Learn 4", tibetan: "མ", english: "mah", latin: "ma", audioText: "mah", meaning: "An m sound", prompt: "This Tibetan letter sounds like ma." },
      { badge: "Learn 5", tibetan: "ཙ", english: "tsah", latin: "tsa", audioText: "tsah", meaning: "A clear ts sound", prompt: "This Tibetan letter sounds like tsa." },
      { badge: "Learn 6", tibetan: "ཚ", english: "tshah", latin: "tsha", audioText: "tshah", meaning: "A breathy ts sound", prompt: "This Tibetan letter sounds like tsha with more air." }
    ],
    checks: [
      { type: "choice", label: "Check 1", prompt: "Which Tibetan letter says pa?", supportingText: "Choose the letter you just learned.", options: [{ tibetan: "པ", english: "pa" }, { tibetan: "ཕ", english: "pha" }, { tibetan: "བ", english: "ba" }, { tibetan: "མ", english: "ma" }], answer: "པ", correctFeedback: "Correct. པ says pa.", wrongFeedback: "The correct answer is པ." },
      { type: "balloon", label: "Check 2: Balloon Pop", prompt: "Pop the balloon that says ma!", supportingText: "Tap the floating balloon before it flies away.", options: [{ tibetan: "པ", english: "pa" }, { tibetan: "ཕ", english: "pha" }, { tibetan: "བ", english: "ba" }, { tibetan: "མ", english: "ma" }], answer: "མ", correctFeedback: "Pop! Great job.", wrongFeedback: "Oops, that was the wrong balloon." }
    ]
  },
  {
    id: "alphabet-4",
    track: "starter",
    title: "Lesson 4: Alphabet Part 4",
    tagline: "Letters 19 to 24",
    description: "Learn the next six Tibetan letters.",
    learnCards: [
      { badge: "Learn 1", tibetan: "ཛ", english: "dzah", latin: "dza", audioText: "dzah", meaning: "A dz sound", prompt: "This Tibetan letter sounds like dza." },
      { badge: "Learn 2", tibetan: "ཝ", english: "wah", latin: "wa", audioText: "wah", meaning: "A w sound", prompt: "This Tibetan letter sounds like wa." },
      { badge: "Learn 3", tibetan: "ཞ", english: "zhah", latin: "zha", audioText: "zhah", meaning: "A zh sound", prompt: "This Tibetan letter sounds like zha." },
      { badge: "Learn 4", tibetan: "ཟ", english: "zah", latin: "za", audioText: "zah", meaning: "A z sound", prompt: "This Tibetan letter sounds like za." },
      { badge: "Learn 5", tibetan: "འ", english: "ah", latin: "'a", audioText: "ah", meaning: "A soft a sound", prompt: "This Tibetan letter sounds like a soft 'a'." },
      { badge: "Learn 6", tibetan: "ཡ", english: "yah", latin: "ya", audioText: "yah", meaning: "A y sound", prompt: "This Tibetan letter sounds like ya." }
    ],
    checks: [
      { type: "choice", label: "Check 1", prompt: "Which Tibetan letter says wa?", supportingText: "Choose the letter you just learned.", options: [{ tibetan: "ཛ", english: "dza" }, { tibetan: "ཝ", english: "wa" }, { tibetan: "ཞ", english: "zha" }, { tibetan: "ཟ", english: "za" }], answer: "ཝ", correctFeedback: "Correct. ཝ says wa.", wrongFeedback: "The correct answer is ཝ." },
      { type: "balloon", label: "Check 2: Balloon Pop", prompt: "Pop the balloon that says ya!", supportingText: "Tap the floating balloon before it flies away.", options: [{ tibetan: "ཞ", english: "zha" }, { tibetan: "ཟ", english: "za" }, { tibetan: "འ", english: "'a" }, { tibetan: "ཡ", english: "ya" }], answer: "ཡ", correctFeedback: "Pop! Great job.", wrongFeedback: "Oops, that was the wrong balloon." }
    ]
  },
  {
    id: "alphabet-5",
    track: "starter",
    title: "Lesson 5: Alphabet Part 5",
    tagline: "Letters 25 to 30",
    description: "Learn the last six Tibetan letters.",
    learnCards: [
      { badge: "Learn 1", tibetan: "ར", english: "rah", latin: "ra", audioText: "rah", meaning: "An r sound", prompt: "This Tibetan letter sounds like ra." },
      { badge: "Learn 2", tibetan: "ལ", english: "lah", latin: "la", audioText: "lah", meaning: "An l sound", prompt: "This Tibetan letter sounds like la." },
      { badge: "Learn 3", tibetan: "ཤ", english: "shah", latin: "sha", audioText: "shah", meaning: "A sh sound", prompt: "This Tibetan letter sounds like sha." },
      { badge: "Learn 4", tibetan: "ས", english: "sah", latin: "sa", audioText: "sah", meaning: "An s sound", prompt: "This Tibetan letter sounds like sa." },
      { badge: "Learn 5", tibetan: "ཧ", english: "hah", latin: "ha", audioText: "hah", meaning: "An h sound", prompt: "This Tibetan letter sounds like ha." },
      { badge: "Learn 6", tibetan: "ཨ", english: "ah", latin: "a", audioText: "ah", meaning: "A short a sound", prompt: "This Tibetan letter sounds like a." }
    ],
    checks: [
      { type: "choice", label: "Check 1", prompt: "Which Tibetan letter says ra?", supportingText: "Choose the letter you just learned.", options: [{ tibetan: "ར", english: "ra" }, { tibetan: "ལ", english: "la" }, { tibetan: "ཤ", english: "sha" }, { tibetan: "ས", english: "sa" }], answer: "ར", correctFeedback: "Correct. ར says ra.", wrongFeedback: "The correct answer is ར." },
      { type: "balloon", label: "Check 2: Balloon Pop", prompt: "Pop the balloon that says a!", supportingText: "Tap the floating balloon before it flies away.", options: [{ tibetan: "ཤ", english: "sha" }, { tibetan: "ས", english: "sa" }, { tibetan: "ཧ", english: "ha" }, { tibetan: "ཨ", english: "a" }], answer: "ཨ", correctFeedback: "Pop! Great job.", wrongFeedback: "Oops, that was the wrong balloon." }
    ]
  },
  {
    id: "vowels",
    track: "starter",
    title: "Lesson 6: Vowels",
    tagline: "The four vowel marks",
    description: "Learn the four Tibetan vowel marks and how they change a syllable.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཨི",
        english: "ah GiGu",
        latin: "ah GiGu",
        meaning: "Gi-gu makes the i sound",
        prompt: "The vowel mark ི the ah and GiGu sounds.."
      },
      {
        badge: "Learn 2",
        tibetan: "ཨུ",
        english: "ah ZhabKyu",
        latin: "ah ZhabKyu",
        meaning: "Zhab-kyu makes the u sound",
        prompt: "The vowel mark ུ the ah and ZhabKyu sounds.."
      },
      {
        badge: "Learn 3",
        tibetan: "ཨེ་",
        english: "ah DrengBu",
        latin: "ah DrengBu",
        meaning: "ah Dreng-bu",
        prompt: "The vowel marks ེ give the ah and DrengBu sounds."
      },
        {
        badge: "Learn 3",
        tibetan: "ཨོ་",
        english: "ah NaRO",
        latin: "ah NaRO",
        meaning: " ah na-ro",
        prompt: "The vowel marks ོ give the ah and NaRO sounds."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which syllable says i?",
        supportingText: "Choose the syllable with the i vowel.",
        options: [
          { tibetan: "ཨི", english: "i" },
          { tibetan: "ཨུ", english: "u" },
          { tibetan: "ཨེ", english: "e" },
          { tibetan: "ཨོ", english: "o" }
        ],
        answer: "ཨི",
        correctFeedback: "Correct. ཨི says i.",
        wrongFeedback: "The correct answer is ཨི."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which syllable says o?",
        supportingText: "Choose the syllable with the o vowel.",
        options: [
          { tibetan: "ཨི", english: "i" },
          { tibetan: "ཨུ", english: "u" },
          { tibetan: "ཨེ", english: "e" },
          { tibetan: "ཨོ", english: "o" }
        ],
        answer: "ཨོ",
        correctFeedback: "Right. ཨོ says o.",
        wrongFeedback: "The correct answer is ཨོ."
      }
    ]
  },
  {
    id: "greetings",
    track: "starter",
    title: "Lesson 7: Greetings",
    tagline: "Friendly first words",
    description: "Learn a few everyday words and a simple greeting.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཨ་མ་",
        english: "mother",
        latin: "ama",
        meaning: "Mother",
        prompt: "This word means mother."
      },
      {
        badge: "Learn 2",
        tibetan: "ཨ་ཕ་",
        english: "father",
        latin: "apa",
        meaning: "Father",
        prompt: "This word means father."
      },
      {
        badge: "Learn 3",
        tibetan: "བཀྲ་ཤིས་བདེ་ལེགས།",
        english: "hello",
        latin: "tashi delek",
        meaning: "A friendly greeting",
        prompt: "This is a common Tibetan greeting."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which word means mother?",
        supportingText: "Pick the word you just learned.",
        options: [
          { tibetan: "ཨ་མ་", english: "mother" },
          { tibetan: "ཨ་ཕ་", english: "father" },
          { tibetan: "བཀྲ་ཤིས་བདེ་ལེགས།", english: "hello" },
          { tibetan: "ཆུ་", english: "water" }
        ],
        answer: "ཨ་མ་",
        correctFeedback: "Correct. ཨ་མ་ means mother.",
        wrongFeedback: "The correct answer is ཨ་མ་."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which phrase is a greeting?",
        supportingText: "Choose the greeting phrase you saw in the lesson.",
        options: [
          { tibetan: "ཨ་ཕ་", english: "father" },
          { tibetan: "བཀྲ་ཤིས་བདེ་ལེགས།", english: "hello" },
          { tibetan: "ཨ་མ་", english: "mother" },
          { tibetan: "དགེ་རྒན་", english: "teacher" }
        ],
        answer: "བཀྲ་ཤིས་བདེ་ལེགས།",
        correctFeedback: "Yes. That is the greeting phrase.",
        wrongFeedback: "The greeting phrase is བཀྲ་ཤིས་བདེ་ལེགས།"
      }
    ]
  },
  {
    id: "prefixes",
    track: "builder",
    title: "Lesson 8: Prefixes",
    tagline: "Five prefix letters",
    description: "Learn the five Tibetan prefix letters that can appear before the main letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ག་ ད་ བ་ མ་ འ་",
        english: "The five prefixes",
        latin: "ga da ba ma a",
        meaning: "Prefix letters",
        prompt: "These are the five prefix letters: ག ད བ མ འ."
      },
      {
        badge: "Learn 2",
        tibetan: "དག།",
        english: "with prefix",
        latin: "dag",
        meaning: "Prefix before the main letter",
        prompt: "In a syllable like དག, the first letter is a prefix."
      },
      {
        badge: "Learn 3",
        tibetan: "དབང་།",
        english: "power",
        latin: "wang",
        meaning: "A common prefix example",
        prompt: "Words like དབང་ show how a prefix joins the main letter."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which set shows the five Tibetan prefixes?",
        supportingText: "Choose the correct group.",
        options: [
          { tibetan: "ག་ ད་ བ་ མ་ འ་", english: "five prefixes" },
          { tibetan: "ར་ ལ་ ས་", english: "superscripts" },
          { tibetan: "ག་ ང་ ད་ ན་", english: "suffixes" },
          { tibetan: "ཡ་ ར་ ལ་ ཝ་", english: "subscripts" }
        ],
        answer: "ག་ ད་ བ་ མ་ འ་",
        correctFeedback: "Correct. Those are the five prefixes.",
        wrongFeedback: "The correct set is ག་ ད་ བ་ མ་ འ་."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which word shows a prefix clearly?",
        supportingText: "Choose the example you just studied.",
        options: [
          { tibetan: "དབང་།", english: "power" },
          { tibetan: "ཀ", english: "ka" },
          { tibetan: "ཀུ", english: "ku" },
          { tibetan: "ཨ་མ་", english: "mother" }
        ],
        answer: "དབང་།",
        correctFeedback: "Right. དབང་ includes a prefix.",
        wrongFeedback: "The correct answer is དབང་།"
      }
    ]
  },
  {
    id: "suffixes",
    track: "builder",
    title: "Lesson 9: Suffixes",
    tagline: "Ten suffix letters",
    description: "Learn the ten Tibetan letters that can appear at the end of a syllable.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ག་ ང་ ད་ ན་ བ་",
        english: "First five suffixes",
        latin: "ga nga da na ba",
        meaning: "Suffix letters",
        prompt: "These are part of the ten suffix letters."
      },
      {
        badge: "Learn 2",
        tibetan: "མ་ འ་ ར་ ལ་ ས་",
        english: "Last five suffixes",
        latin: "ma a ra la sa",
        meaning: "Suffix letters",
        prompt: "These complete the ten suffix letters."
      },
      {
        badge: "Learn 3",
        tibetan: "ལག་པ།",
        english: "hand",
        latin: "lakpa",
        meaning: "Suffix example",
        prompt: "In ལག་པ་, ག is a suffix letter."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which letter can be a suffix?",
        supportingText: "Choose a valid suffix letter.",
        options: [
          { tibetan: "ང", english: "nga" },
          { tibetan: "ཞ", english: "zha" },
          { tibetan: "ཚ", english: "tsha" },
          { tibetan: "ཆ", english: "cha" }
        ],
        answer: "ང",
        correctFeedback: "Correct. ང can be a suffix.",
        wrongFeedback: "A correct suffix example here is ང."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which word uses ག as a suffix?",
        supportingText: "Pick the example you learned.",
        options: [
          { tibetan: "ལག་པ།", english: "hand" },
          { tibetan: "ཨ་མ་", english: "mother" },
          { tibetan: "ཀི", english: "ki" },
          { tibetan: "རྒྱ", english: "gya" }
        ],
        answer: "ལག་པ།",
        correctFeedback: "Right. ལག་པ་ ends the root syllable with ག.",
        wrongFeedback: "The correct answer is ལག་པ།"
      }
    ]
  },
  {
    id: "postfixes",
    track: "builder",
    title: "Lesson 10: Postfixes",
    tagline: "Two post-suffix letters",
    description: "Learn the two letters that can come after a suffix in Tibetan spelling.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ད་ ས་",
        english: "Two postfix letters",
        latin: "da sa",
        meaning: "Post-suffix letters",
        prompt: "The two post-suffix letters are ད and ས."
      },
      {
        badge: "Learn 2",
        tibetan: "སེམས།",
        english: "mind",
        latin: "sem",
        meaning: "Common postfix example",
        prompt: "The word སེམས་ ends with the post-suffix ས."
      },
      {
        badge: "Learn 3",
        tibetan: "ཡང་འཇུག།",
        english: "post-suffix",
        latin: "yangjuk",
        meaning: "The grammar name",
        prompt: "The Tibetan name for post-suffix is ཡང་འཇུག."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which two letters are the Tibetan postfix letters?",
        supportingText: "Choose the correct pair.",
        options: [
          { tibetan: "ད་ ས་", english: "postfixes" },
          { tibetan: "ག་ ང་", english: "suffixes" },
          { tibetan: "ར་ ལ་", english: "superscripts" },
          { tibetan: "ཡ་ ར་", english: "subscripts" }
        ],
        answer: "ད་ ས་",
        correctFeedback: "Correct. The two postfix letters are ད and ས.",
        wrongFeedback: "The correct pair is ད་ ས་."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which word shows a final post-suffix ས?",
        supportingText: "Choose the example from the lesson.",
        options: [
          { tibetan: "སེམས།", english: "mind" },
          { tibetan: "ཀ", english: "ka" },
          { tibetan: "ཨ་ཕ་", english: "father" },
          { tibetan: "དག", english: "prefix example" }
        ],
        answer: "སེམས།",
        correctFeedback: "Right. སེམས་ ends with the post-suffix ས.",
        wrongFeedback: "The correct answer is སེམས།"
      }
    ]
  },
  {
    id: "grammar",
    track: "builder",
    title: "Lesson 11: Grammar Basics",
    tagline: "Small parts of a sentence",
    description: "Learn a few simple grammar pieces and then use them in a short check.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ག་རེ་",
        english: "what?",
        latin: "ga re",
        meaning: "A question word",
        prompt: "This word is used to ask what."
      },
      {
        badge: "Learn 2",
        tibetan: "མིང་",
        english: "name",
        latin: "ming",
        meaning: "A noun",
        prompt: "This word means name."
      },
      {
        badge: "Learn 3",
        tibetan: "རེད་",
        english: "is",
        latin: "re",
        meaning: "A simple ending word",
        prompt: "This word often finishes a simple sentence or question."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which word means 'what'?",
        supportingText: "Choose the question word you learned.",
        options: [
          { tibetan: "ག་རེ་", english: "what?" },
          { tibetan: "མིང་", english: "name" },
          { tibetan: "ཨ་མ་", english: "mother" },
          { tibetan: "ཁང་པ་", english: "house" }
        ],
        answer: "ག་རེ་",
        correctFeedback: "Yes. ག་རེ་ means what?",
        wrongFeedback: "The question word is ག་རེ་."
      },
      {
        type: "arrange",
        label: "Check 2",
        prompt: "Build the question 'What is your name?'",
        supportingText: "Tap the tiles in order after learning the key words first.",
        tiles: [
          { id: "you", tibetan: "ཁྱེད་རང་", english: "you" },
          { id: "of", tibetan: "གི་", english: "of" },
          { id: "name", tibetan: "མིང་", english: "name" },
          { id: "what", tibetan: "ག་རེ་", english: "what" },
          { id: "is", tibetan: "རེད་", english: "is" }
        ],
        answer: ["you", "of", "name", "what", "is"],
        correctFeedback: "Nicely built. That is the full question.",
        wrongFeedback: "Use the name word before the question word and end with རེད་."
      }
    ]
  },
  {
    id: "rango",
    track: "explorer",
    title: "Lesson 12: Rango",
    tagline: "Ra stacked above",
    description: "Learn common rango forms where ra is stacked above the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "རྐ་",
        english: "rka",
        latin: "rka",
        meaning: "Rango form",
        prompt: "This is a rango form with ra above ka."
      },
      {
        badge: "Learn 2",
        tibetan: "རྒ་",
        english: "rga",
        latin: "rga",
        meaning: "Rango form",
        prompt: "This is a rango form with ra above ga."
      },
      {
        badge: "Learn 3",
        tibetan: "རྨ་",
        english: "rma",
        latin: "rma",
        meaning: "Rango form",
        prompt: "This is a rango form with ra above ma."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a rango form?",
        supportingText: "Choose the form with ra stacked above.",
        options: [
          { tibetan: "རྐ", english: "rka" },
          { tibetan: "སྐ", english: "ska" },
          { tibetan: "ཀྱ", english: "kya" },
          { tibetan: "ལྐ", english: "lka" }
        ],
        answer: "རྐ",
        correctFeedback: "Correct. རྐ is a rango form.",
        wrongFeedback: "The correct answer is རྐ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which rango form did you learn with ma?",
        supportingText: "Pick the form with ma under ra.",
        options: [
          { tibetan: "རྨ", english: "rma" },
          { tibetan: "ལྨ", english: "lma" },
          { tibetan: "སྨ", english: "sma" },
          { tibetan: "མ", english: "ma" }
        ],
        answer: "རྨ",
        correctFeedback: "Right. རྨ is the rango form with ma.",
        wrongFeedback: "The correct answer is རྨ."
      }
    ]
  },
  {
    id: "lango",
    track: "explorer",
    title: "Lesson 13: Lango",
    tagline: "La stacked above",
    description: "Learn common lango forms where la is stacked above the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ལྐ་",
        english: "lka",
        latin: "lka",
        meaning: "Lango form",
        prompt: "This is a lango form with la above ka."
      },
      {
        badge: "Learn 2",
        tibetan: "ལྒ་",
        english: "lga",
        latin: "lga",
        meaning: "Lango form",
        prompt: "This is a lango form with la above ga."
      },
      {
        badge: "Learn 3",
        tibetan: "ལྤ་",
        english: "lpa",
        latin: "lpa",
        meaning: "Lango form",
        prompt: "This is a lango form with la above pa."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a lango form?",
        supportingText: "Choose the form with la stacked above.",
        options: [
          { tibetan: "ལྐ", english: "lka" },
          { tibetan: "སྐ", english: "ska" },
          { tibetan: "རྐ", english: "rka" },
          { tibetan: "ཀྲ", english: "tra" }
        ],
        answer: "ལྐ",
        correctFeedback: "Correct. ལྐ is a lango form.",
        wrongFeedback: "The correct answer is ལྐ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which lango form did you learn with pa?",
        supportingText: "Pick the form with la above pa.",
        options: [
          { tibetan: "ལྤ", english: "lpa" },
          { tibetan: "ལྒ", english: "lga" },
          { tibetan: "རྤ", english: "rpa" },
          { tibetan: "པ", english: "pa" }
        ],
        answer: "ལྤ",
        correctFeedback: "Right. ལྤ is the lango form with pa.",
        wrongFeedback: "The correct answer is ལྤ."
      }
    ]
  },
  {
    id: "sango",
    track: "explorer",
    title: "Lesson 14: Sango",
    tagline: "Sa stacked above",
    description: "Learn common sango forms where sa is stacked above the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "སྐ་",
        english: "ska",
        latin: "ska",
        meaning: "Sango form",
        prompt: "This is a sango form with sa above ka."
      },
      {
        badge: "Learn 2",
        tibetan: "སྒ་",
        english: "sga",
        latin: "sga",
        meaning: "Sango form",
        prompt: "This is a sango form with sa above ga."
      },
      {
        badge: "Learn 3",
        tibetan: "སྤ་",
        english: "spa",
        latin: "spa",
        meaning: "Sango form",
        prompt: "This is a sango form with sa above pa."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a sango form?",
        supportingText: "Choose the form with sa stacked above.",
        options: [
          { tibetan: "སྐ", english: "ska" },
          { tibetan: "རྐ", english: "rka" },
          { tibetan: "ལྐ", english: "lka" },
          { tibetan: "ཀྱ", english: "kya" }
        ],
        answer: "སྐ",
        correctFeedback: "Correct. སྐ is a sango form.",
        wrongFeedback: "The correct answer is སྐ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which sango form did you learn with pa?",
        supportingText: "Pick the form with sa above pa.",
        options: [
          { tibetan: "སྤ", english: "spa" },
          { tibetan: "སྒ", english: "sga" },
          { tibetan: "རྤ", english: "rpa" },
          { tibetan: "པ", english: "pa" }
        ],
        answer: "སྤ",
        correctFeedback: "Right. སྤ is the sango form with pa.",
        wrongFeedback: "The correct answer is སྤ."
      }
    ]
  },
  {
    id: "yatak",
    track: "explorer",
    title: "Lesson 15: Yatak",
    tagline: "Ya subjoined below",
    description: "Learn common yatak forms where ya is joined below the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཀྱ་",
        english: "kya",
        latin: "kya",
        meaning: "Yatak form",
        prompt: "This is a yatak form with ya below ka."
      },
      {
        badge: "Learn 2",
        tibetan: "གྱ་",
        english: "gya",
        latin: "gya",
        meaning: "Yatak form",
        prompt: "This is a yatak form with ya below ga."
      },
      {
        badge: "Learn 3",
        tibetan: "པྱ་",
        english: "pya",
        latin: "pya",
        meaning: "Yatak form",
        prompt: "This is a yatak form with ya below pa."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a yatak form?",
        supportingText: "Choose the form with ya below.",
        options: [
          { tibetan: "ཀྱ", english: "kya" },
          { tibetan: "སྐ", english: "ska" },
          { tibetan: "ཀྲ", english: "tra" },
          { tibetan: "རྐ", english: "rka" }
        ],
        answer: "ཀྱ",
        correctFeedback: "Correct. ཀྱ is a yatak form.",
        wrongFeedback: "The correct answer is ཀྱ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which yatak form did you learn with ga?",
        supportingText: "Pick the form with ya below ga.",
        options: [
          { tibetan: "གྱ", english: "gya" },
          { tibetan: "ཀྱ", english: "kya" },
          { tibetan: "པྱ", english: "pya" },
          { tibetan: "ག", english: "ga" }
        ],
        answer: "གྱ",
        correctFeedback: "Right. གྱ is the yatak form with ga.",
        wrongFeedback: "The correct answer is གྱ."
      }
    ]
  },
  {
    id: "ratak",
    track: "explorer",
    title: "Lesson 16: Ratak",
    tagline: "Ra subjoined below",
    description: "Learn common ratak forms where ra is joined below the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཀྲ་",
        english: "tra",
        latin: "tra",
        meaning: "Ratak form",
        prompt: "This is a ratak form with ra below ka."
      },
      {
        badge: "Learn 2",
        tibetan: "གྲ་",
        english: "dra",
        latin: "dra",
        meaning: "Ratak form",
        prompt: "This is a ratak form with ra below ga."
      },
      {
        badge: "Learn 3",
        tibetan: "པྲ་",
        english: "tra",
        latin: "tra",
        meaning: "Ratak form",
        prompt: "This is a ratak form with ra below pa."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a ratak form?",
        supportingText: "Choose the form with ra below.",
        options: [
          { tibetan: "ཀྲ", english: "tra" },
          { tibetan: "ཀྱ", english: "kya" },
          { tibetan: "སྐ", english: "ska" },
          { tibetan: "ལྐ", english: "lka" }
        ],
        answer: "ཀྲ",
        correctFeedback: "Correct. ཀྲ is a ratak form.",
        wrongFeedback: "The correct answer is ཀྲ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which ratak form did you learn with ga?",
        supportingText: "Pick the form with ra below ga.",
        options: [
          { tibetan: "གྲ", english: "dra" },
          { tibetan: "ཀྲ", english: "tra" },
          { tibetan: "པྲ", english: "tra" },
          { tibetan: "ག", english: "ga" }
        ],
        answer: "གྲ",
        correctFeedback: "Right. གྲ is the ratak form with ga.",
        wrongFeedback: "The correct answer is གྲ."
      }
    ]
  },
  {
    id: "latak",
    track: "explorer",
    title: "Lesson 17: Latak",
    tagline: "La subjoined below",
    description: "Learn common latak forms where la is joined below the root letter.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཀླ་",
        english: "la cluster",
        latin: "kla",
        meaning: "Latak form",
        prompt: "This is a latak form with la below ka."
      },
      {
        badge: "Learn 2",
        tibetan: "གླ་",
        english: "la cluster",
        latin: "gla",
        meaning: "Latak form",
        prompt: "This is a latak form with la below ga."
      },
      {
        badge: "Learn 3",
        tibetan: "སླ་",
        english: "la cluster",
        latin: "sla",
        meaning: "Latak form",
        prompt: "This is a latak form with la below sa."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which one is a latak form?",
        supportingText: "Choose the form with la below.",
        options: [
          { tibetan: "ཀླ", english: "kla" },
          { tibetan: "ཀྲ", english: "tra" },
          { tibetan: "ཀྱ", english: "kya" },
          { tibetan: "སྐ", english: "ska" }
        ],
        answer: "ཀླ",
        correctFeedback: "Correct. ཀླ is a latak form.",
        wrongFeedback: "The correct answer is ཀླ."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which latak form did you learn with sa?",
        supportingText: "Pick the form with la below sa.",
        options: [
          { tibetan: "སླ", english: "sla" },
          { tibetan: "གླ", english: "gla" },
          { tibetan: "ཀླ", english: "kla" },
          { tibetan: "ས", english: "sa" }
        ],
        answer: "སླ",
        correctFeedback: "Right. སླ is the latak form with sa.",
        wrongFeedback: "The correct answer is སླ."
      }
    ]
  },
  {
    id: "small-questions",
    track: "explorer",
    title: "Lesson 18: Small Questions",
    tagline: "Read and choose",
    description: "Use learned words in simple question-style reading checks.",
    learnCards: [
      {
        badge: "Learn 1",
        tibetan: "ཁྱེད་རང་",
        english: "you",
        latin: "khyerang",
        meaning: "You",
        prompt: "This word means you."
      },
      {
        badge: "Learn 2",
        tibetan: "དགེ་རྒན་",
        english: "teacher",
        latin: "gegen",
        meaning: "Teacher",
        prompt: "This word means teacher."
      },
      {
        badge: "Learn 3",
        tibetan: "སུ་",
        english: "who?",
        latin: "su",
        meaning: "A question word",
        prompt: "This word is used to ask who."
      }
    ],
    checks: [
      {
        type: "choice",
        label: "Check 1",
        prompt: "Which word means teacher?",
        supportingText: "Choose the school word you just learned.",
        options: [
          { tibetan: "ཨ་མ་", english: "mother" },
          { tibetan: "དགེ་རྒན་", english: "teacher" },
          { tibetan: "སུ་", english: "who?" },
          { tibetan: "བོད་", english: "Tibet" }
        ],
        answer: "དགེ་རྒན་",
        correctFeedback: "Correct. དགེ་རྒན་ means teacher.",
        wrongFeedback: "The correct answer is དགེ་རྒན་."
      },
      {
        type: "choice",
        label: "Check 2",
        prompt: "Which word is used to ask 'who'?",
        supportingText: "Pick the question word.",
        options: [
          { tibetan: "ཁྱེད་རང་", english: "you" },
          { tibetan: "སུ་", english: "who?" },
          { tibetan: "དགེ་རྒན་", english: "teacher" },
          { tibetan: "རེད་", english: "is" }
        ],
        answer: "སུ་",
        correctFeedback: "Right. སུ་ means who?",
        wrongFeedback: "The question word is སུ་."
      }
    ]
  }
];

const historyFallbacks = [
  {
    title: "Potala Palace",
    titleTibetan: "པོ་ཏ་ལ་ཕོ་བྲང་",
    fact: "The Potala Palace in Lhasa was an important home of Tibetan leaders and is one of Tibet's best known landmarks.",
    factTibetan: "ལྷ་སའི་པོ་ཏ་ལ་ཕོ་བྲང་ནི་བོད་ཀྱི་འགོ་ཁྲིད་པ་ཚོའི་གནས་ཁང་གལ་ཆེན་ཞིག་ཡིན། དེ་ནི་བོད་ཀྱི་སྙན་གྲགས་ཆེ་བའི་ས་རྟགས་ཞིག་ཡིན།",
    question: "Where is the Potala Palace?",
    questionTibetan: "པོ་ཏ་ལ་ཕོ་བྲང་གང་དུ་ཡོད་རེད།",
    options: [
      { english: "Lhasa", tibetan: "ལྷ་ས་" },
      { english: "Shigatse", tibetan: "གཞིས་ཀ་རྩེ་" },
      { english: "Gyantse", tibetan: "རྒྱལ་རྩེ་" },
      { english: "Chamdo", tibetan: "ཆབ་མདོ་" }
    ],
    answer: "Lhasa"
  },
  {
    title: "Prayer Flags",
    titleTibetan: "དར་ལྕོག་",
    fact: "Tibetan prayer flags are colorful cloth flags. People hang them outside, and the wind is believed to carry good wishes.",
    factTibetan: "བོད་ཀྱི་དར་ལྕོག་ནི་ཁ་དོག་སྣ་ཚོགས་ཡོད་པའི་རས་དར་ཡིན། མི་ཚོས་ཕྱི་ལ་བཀལ་ནས་རླུང་གིས་བསམ་བཟང་ཁྱེར་བར་ཡིད་ཆེས་བྱེད།",
    question: "What carries the good wishes from prayer flags?",
    questionTibetan: "དར་ལྕོག་ནས་བསམ་བཟང་ག་རེས་ཁྱེར་གྱི་རེད།",
    options: [
      { english: "The wind", tibetan: "རླུང་" },
      { english: "The river", tibetan: "གཙང་པོ་" },
      { english: "The moon", tibetan: "ཟླ་བ་" },
      { english: "The snow", tibetan: "གངས་" }
    ],
    answer: "The wind"
  },
  {
    title: "Losar",
    titleTibetan: "ལོ་གསར་",
    fact: "Losar is the Tibetan New Year. Families celebrate with food, visits, and special prayers.",
    factTibetan: "ལོ་གསར་ནི་བོད་ཀྱི་ལོ་གསར་པ་ཡིན། ནང་མི་ཚོས་ཟས་མཆོག་དང་། མཇལ་འཕྲད། སྨོན་ལམ་བཅས་ཀྱིས་དུས་ཆེན་བསུ་བ་ཡིན།",
    question: "What is Losar?",
    questionTibetan: "ལོ་གསར་ནི་ག་རེ་རེད།",
    options: [
      { english: "Tibetan New Year", tibetan: "བོད་ཀྱི་ལོ་གསར་པ་" },
      { english: "A mountain", tibetan: "རི་ཞིག་" },
      { english: "A school", tibetan: "སློབ་གྲྭ་ཞིག་" },
      { english: "A letter sound", tibetan: "ཡི་གེའི་སྒྲ་ཞིག་" }
    ],
    answer: "Tibetan New Year"
  }
];
