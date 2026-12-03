const screenToggle = document.querySelector("#fullscreen");
const screenRoot = document.documentElement;
function syncScreen() {
  const active = Boolean(document.fullscreenElement) || screenRoot.classList.contains("presentation");
  screenToggle.textContent = active ? "Exit Full Screen" : "Full Screen";
  screenToggle.setAttribute("aria-pressed", String(active));
}
screenToggle.addEventListener("click", async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else if (screenRoot.classList.contains("presentation")) {
    screenRoot.classList.remove("presentation");
  } else {
    try {
      if (!screenRoot.requestFullscreen) throw Error("fullscreen unavailable");
      await screenRoot.requestFullscreen();
    } catch {
      screenRoot.classList.add("presentation");
    }
  }
  syncScreen();
});
document.addEventListener("fullscreenchange", syncScreen);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    screenRoot.classList.remove("presentation");
    syncScreen();
  }
});
const byId = id => document.getElementById(id);
const names = ["Words","Grammar","Speaking","Numbers & Dates","Word Order","Writing","Kanji Challenge"];
const questions = [
  [
    [
      [
        "What is the English word for 「木曜日」?",
        "Thursday"
      ],
      [
        "What is the English word for 「借りる」?",
        "borrow"
      ],
      [
        "What is the English word for 「図書館」?",
        "library"
      ],
      [
        "What is the English word for 「朝食」?",
        "breakfast"
      ],
      [
        "What is the English word for 「たいてい」?",
        "usually"
      ]
    ],
    [
      [
        "Complete the sentence: She (play) tennis.",
        "She plays tennis."
      ],
      [
        "Complete the sentence: He (be) my friend.",
        "He is my friend."
      ],
      [
        "What is the past tense of “go”?",
        "went"
      ],
      [
        "Make a question: She likes cats.",
        "Does she like cats?"
      ],
      [
        "Use the -ing form: They (play) soccer now.",
        "They are playing soccer now."
      ]
    ],
    [
      [
        "Ask your partner’s name.",
        "What’s your name?"
      ],
      [
        "Ask your partner what color they like best.",
        "What color do you like?"
      ],
      [
        "Ask your partner to say it again.",
        "Could you say that again?"
      ],
      [
        "Ask your partner if they can swim.",
        "Can you swim?"
      ],
      [
        "Ask your partner what they did yesterday.",
        "What did you do yesterday?"
      ]
    ],
    [
      [
        "Write 26 in English.",
        "twenty-six"
      ],
      [
        "Write 80 in English.",
        "eighty"
      ],
      [
        "Say this date in English: July 4.",
        "July fourth"
      ],
      [
        "Say this time in English: 3:45.",
        "three forty-five"
      ],
      [
        "Write this in English: 「木曜日に」.",
        "on Thursday"
      ]
    ],
    [
      [
        "Put the words in order: am / I / happy",
        "I am happy."
      ],
      [
        "Put the words in order: likes / he / music",
        "He likes music."
      ],
      [
        "Put the words in order: from / she / is / Japan",
        "She is from Japan."
      ],
      [
        "Put the words in order: yesterday / go / did / you / where",
        "Where did you go yesterday?"
      ],
      [
        "Put the words in order: they / doing / are / what",
        "What are they doing?"
      ]
    ],
    [
      [
        "Write this in English: 「私はサッカーが好きです。」",
        "I like soccer."
      ],
      [
        "Write this in English: 「私は泳げません。」",
        "I can’t swim."
      ],
      [
        "Write this in English: 「彼女は英語を話します。」",
        "She speaks English."
      ],
      [
        "Write this in English: 「昨日、私は公園に行きました。」",
        "I went to the park yesterday."
      ],
      [
        "Write this in English. Use “my brother”: 「兄は今、テレビを見ています。」",
        "My brother is watching TV now."
      ]
    ]
  ],
  [
    [
      [
        "What is the English word for 「到着する」?",
        "arrive"
      ],
      [
        "What is the English word for 「大切な」?",
        "important"
      ],
      [
        "What is the English word for 「招待する」?",
        "invite"
      ],
      [
        "What is the English word for 「理由」?",
        "reason"
      ],
      [
        "Write the English noun for 「経験」.",
        "experience"
      ]
    ],
    [
      [
        "Complete the sentence: I want (visit) Kyoto.",
        "I want to visit Kyoto."
      ],
      [
        "What is the comparative form of “big”?",
        "bigger"
      ],
      [
        "Complete the sentence: I enjoy (play) soccer.",
        "I enjoy playing soccer."
      ],
      [
        "Use the passive form: This picture (take) yesterday.",
        "This picture was taken yesterday."
      ],
      [
        "Change “You have to go” to mean that going is not necessary.",
        "You don’t have to go."
      ]
    ],
    [
      [
        "Ask your partner to speak more slowly.",
        "Could you speak more slowly?"
      ],
      [
        "Ask your partner about their weekend plans.",
        "What are you going to do this weekend?"
      ],
      [
        "Offer to help your partner.",
        "Can I help you?"
      ],
      [
        "Ask for water at a restaurant.",
        "Could I have some water, please?"
      ],
      [
        "Your friend feels sick. Suggest that they rest.",
        "You should get some rest."
      ]
    ],
    [
      [
        "Write 153 in English.",
        "one hundred fifty-three"
      ],
      [
        "Write 1,200 in English.",
        "one thousand two hundred"
      ],
      [
        "Say this date in English: June 21.",
        "June twenty-first"
      ],
      [
        "Say this number in English: 12.5.",
        "twelve point five"
      ],
      [
        "Say 8:15 using the word “quarter.”",
        "a quarter past eight"
      ]
    ],
    [
      [
        "Put the words in order: I / read / to / want / it",
        "I want to read it."
      ],
      [
        "Put the words in order: was / it / yesterday / sunny",
        "It was sunny yesterday."
      ],
      [
        "Put the words in order: three / there / books / are",
        "There are three books."
      ],
      [
        "Put the words in order: than / is / this / that one / bigger",
        "This is bigger than that one."
      ],
      [
        "Put the words in order: was / written / by / this letter / Aya",
        "This letter was written by Aya."
      ]
    ],
    [
      [
        "Write this in English: 「私は明日、奈良を訪れる予定です。」",
        "I’m going to visit Nara tomorrow."
      ],
      [
        "Write this in English: 「私は本を読むことを楽しみます。」",
        "I enjoy reading books."
      ],
      [
        "Write this in English: 「この犬はあの犬より大きいです。」",
        "This dog is bigger than that one."
      ],
      [
        "Write this in English: 「雨だったので、私は家にいました。」",
        "I stayed home because it was raining."
      ],
      [
        "Write this in English: 「この本は多くの人に読まれています。」",
        "This book is read by many people."
      ]
    ]
  ],
  [
    [
      [
        "What is the English word for 「環境」?",
        "environment"
      ],
      [
        "What is the English word for 「文化」?",
        "culture"
      ],
      [
        "What is the English word for 「減らす」?",
        "reduce"
      ],
      [
        "What is the English word for 「機会」?",
        "opportunity"
      ],
      [
        "What is the English word for 「持続可能な」?",
        "sustainable"
      ]
    ],
    [
      [
        "What is the past participle of “write”?",
        "written"
      ],
      [
        "Complete the sentence: I have (see) it before.",
        "I have seen it before."
      ],
      [
        "Fill in the blank: I know a girl ___ speaks French.",
        "who / that"
      ],
      [
        "Use “have been” + -ing: 「昨日からずっと待っています」.",
        "I have been waiting since yesterday."
      ],
      [
        "Complete the sentence: If I (be) you, I would try again.",
        "If I were you, I would try again."
      ]
    ],
    [
      [
        "Ask your partner if they have ever been to Kyoto.",
        "Have you ever been to Kyoto?"
      ],
      [
        "Ask your partner how long they have lived here.",
        "How long have you lived here?"
      ],
      [
        "Ask politely how to get to the station.",
        "Could you tell me how to get to the station?"
      ],
      [
        "Ask your partner why they think so.",
        "Could you tell me why you think so?"
      ],
      [
        "Give advice. Start with “If I were you” and suggest trying again.",
        "If I were you, I would try again."
      ]
    ],
    [
      [
        "Say this in English: 15%.",
        "fifteen percent"
      ],
      [
        "Say this number in English: 3.14.",
        "three point one four"
      ],
      [
        "Write 1,500,000 in English.",
        "one million five hundred thousand"
      ],
      [
        "Say this fraction in English: ½.",
        "half / one half"
      ],
      [
        "Say this fraction in English: ⅔.",
        "two thirds"
      ]
    ],
    [
      [
        "Put the words in order: finished / I / have / my homework",
        "I have finished my homework."
      ],
      [
        "Put the words in order: do / know / she / where / you / lives",
        "Do you know where she lives?"
      ],
      [
        "Put the words in order: is / I / the book / this / bought",
        "This is the book I bought."
      ],
      [
        "Put the words in order: running / is / the boy / my brother / there",
        "The boy running there is my brother."
      ],
      [
        "Put the words in order: had / if / time / I / I / would / read more",
        "If I had time, I would read more."
      ]
    ],
    [
      [
        "Write this in English: 「私は一度、京都に行ったことがあります。」",
        "I have been to Kyoto once."
      ],
      [
        "Write this in English: 「これは私が昨日撮った写真です。」",
        "This is the photo I took yesterday."
      ],
      [
        "Write this in English: 「私は来てくれた人たちに感謝しています。」",
        "I’m grateful to the people who came."
      ],
      [
        "Write this in English: 「彼は何をすべきか知っています。」",
        "He knows what to do."
      ],
      [
        "Write this in English: 「もっと時間があれば、あなたを手伝えるのに。」",
        "If I had more time, I could help you."
      ]
    ]
  ]
];
const kanjiQuestions = [
  [
    ["仏蘭西","フランス","国名"],
    ["海月","クラゲ","海の生き物"],
    ["蒲公英","タンポポ","植物"],
    ["瑞西","スイス","国名"],
    ["百日紅","サルスベリ","樹木"]
  ],
  [
    ["伊太利","イタリア","国名"],
    ["海豚","イルカ","海の哺乳類"],
    ["紫陽花","アジサイ","植物"],
    ["西班牙","スペイン","国名"],
    ["樹懶","ナマケモノ","動物"]
  ],
  [
    ["海豹","アザラシ","海の哺乳類"],
    ["山茶花","サザンカ","樹木"],
    ["葡萄牙","ポルトガル","国名"],
    ["躑躅","ツツジ","植物"],
    ["膃肭臍","オットセイ","海の哺乳類"]
  ]
];
questions.forEach((categories, gradeIndex) => {
  categories.push(kanjiQuestions[gradeIndex].map(([word, answer, hint]) => [
    "How do you read 「" + word + "」?", answer, hint
  ]));
});
const values = [10, 20, 30, 40, 50];
const scores = [0, 0, 0, 0];
const team = byId("quiz-team");
const grade = byId("quiz-grade");
const levelFilter = byId("quiz-level");
const hintText = byId("question-hint");
const limit = byId("time-limit");
const timerToggle = byId("timer-toggle");
const timerReset = byId("timer-reset");
const used = new Set();
let active = null;
let deadline = 0;
let remaining = 0;
let clock = null;

function selectedTeams() {
  return Array.from(team.querySelectorAll("input:checked"), input => Number(input.value));
}
function updateScoringButton() {
  byId("quiz-correct").disabled = !selectedTeams().length;
}
team.addEventListener("change", updateScoringButton);
function showScores() {
  const checked = new Set(selectedTeams());
  team.replaceChildren(...scores.map((_, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = index;
    input.checked = checked.has(index);
    label.append(input, "Team " + (index + 1));
    return label;
  }));
  updateScoringButton();
  byId("scores").replaceChildren(...scores.map((score, index) => {
    const entry = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = "Team " + (index + 1);
    value.textContent = String(score);
    entry.append(label, value);
    return entry;
  }));
  byId("remove-team").disabled = scores.length <= 4;
}
byId("add-team").addEventListener("click", () => {
  scores.push(0);
  showScores();
});
byId("remove-team").addEventListener("click", () => {
  if (scores.length <= 4) return;
  if (scores.at(-1) && !window.confirm("Remove the last team and its points?")) return;
  scores.pop();
  showScores();
});

function stopClock() {
  if (clock !== null) clearInterval(clock);
  clock = null;
}
function showClock() {
  const seconds = Math.ceil(remaining / 1000);
  byId("timer").textContent = Number(limit.value) === 0 ? "—" :
    Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  timerToggle.textContent = clock === null && remaining < Number(limit.value) * 1000 ? "Resume" : "Pause";
  timerToggle.disabled = !active || byId("reveal").hidden || remaining <= 0 || !Number(limit.value);
  timerReset.disabled = !active || byId("reveal").hidden || !Number(limit.value);
}
function tick() {
  remaining = Math.max(0, deadline - performance.now());
  if (remaining === 0) {
    stopClock();
    byId("timer-status").textContent = "Time’s up!";
  }
  showClock();
}
function startClock() {
  deadline = performance.now() + remaining;
  clock = setInterval(tick, 100);
  showClock();
}
function resetClock(run = false) {
  stopClock();
  remaining = Number(limit.value) * 1000;
  byId("timer-status").textContent = "";
  if (run && remaining > 0) startClock();
  else showClock();
}
limit.addEventListener("change", () => resetClock(Boolean(active && !byId("reveal").hidden)));
timerReset.addEventListener("click", () => resetClock(true));
timerToggle.addEventListener("click", () => {
  if (clock === null) startClock();
  else {
    tick();
    stopClock();
    showClock();
  }
});

function renderBoard() {
  const board = byId("quiz-board");
  const row = board.tHead.rows[0] ?? board.tHead.insertRow();
  row.replaceChildren(...names.map(name => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = name;
    return cell;
  }));
  const body = board.tBodies[0];
  body.replaceChildren();
  values.forEach((point, level) => {
    if (levelFilter.value !== "all" && Number(levelFilter.value) !== level) return;
    const questionRow = body.insertRow();
    names.forEach((name, category) => {
      const key = category + "-" + level;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.question = key;
      button.textContent = used.has(key) ? "Done" : point;
      button.disabled = used.has(key);
      button.setAttribute("aria-label", name + ", " + point + " points" + (button.disabled ? ", already played" : ""));
      button.addEventListener("click", () => openQuestion(category, level, key, point));
      questionRow.insertCell().append(button);
    });
  });
}

function openQuestion(category, level, key, point) {
  if (active) {
    byId("quiz-status").textContent = "Finish this question first.";
    return;
  }
  const [prompt, answer, hint] = questions[Number(grade.value)][category][level];
  active = {key, point};
  levelFilter.disabled = true;
  team.querySelectorAll("input").forEach(input => { input.checked = false; });
  updateScoringButton();
  byId("quiz-status").textContent = "";
  byId("question-title").textContent = names[category] + " / Level " + (level + 1) + " / " + point + " points";
  const questionText = byId("question-text");
  questionText.replaceChildren(...prompt.split(/(「[^」]+」)/u).map(part => {
    if (!part.startsWith("「")) return document.createTextNode(part);
    const sourceText = document.createElement("span");
    sourceText.lang = "ja";
    sourceText.textContent = part;
    return sourceText;
  }));
  hintText.textContent = hint ? "ヒント： " + hint : "";
  hintText.hidden = !hint;
  byId("quiz-answer").lang = hint ? "ja" : "en";
  byId("quiz-answer").textContent = answer;
  byId("quiz-answer").hidden = byId("grade-quiz").hidden = true;
  byId("reveal").hidden = false;
  byId("question").hidden = false;
  resetClock(true);
  byId("question-title").focus();
}
byId("reveal").addEventListener("click", () => {
  stopClock();
  byId("quiz-answer").hidden = byId("grade-quiz").hidden = false;
  byId("reveal").hidden = true;
  showClock();
  team.querySelector('input')?.focus();
});
function finish(correct) {
  if (!active) return;
  const selected = correct ? selectedTeams() : [];
  if (correct && !selected.length) return;
  selected.forEach(index => { scores[index] += active.point; });
  byId("quiz-status").textContent = selected.length
    ? selected.map(index => "Team " + (index + 1)).join(", ") + ": +" + active.point + " points each."
    : "No points.";
  used.add(active.key);
  active = null;
  levelFilter.disabled = false;
  byId("question").hidden = true;
  renderBoard();
  showScores();
  resetClock();
  (byId("quiz-board").querySelector("button:not(:disabled)") ?? byId("quiz-reset")).focus();
}
byId("quiz-correct").addEventListener("click", () => finish(true));
byId("quiz-pass").addEventListener("click", () => finish(false));
function resetGame() {
  active = null;
  levelFilter.disabled = false;
  used.clear();
  scores.fill(0);
  byId("question").hidden = true;
  byId("quiz-status").textContent = "";
  renderBoard();
  showScores();
  resetClock();
}
levelFilter.addEventListener("change", renderBoard);
let previousGrade = grade.value;
grade.addEventListener("change", () => {
  if ((active || used.size) && !window.confirm("Changing the grade resets the quiz and scores. Continue?")) {
    grade.value = previousGrade;
    return;
  }
  previousGrade = grade.value;
  resetGame();
});
byId("quiz-reset").addEventListener("click", () => {
  if ((active || used.size) && !window.confirm("Reset the quiz and scores?")) return;
  resetGame();
});
resetGame();
