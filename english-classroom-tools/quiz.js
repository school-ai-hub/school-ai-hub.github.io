const screenToggle = document.querySelector("#fullscreen");
const screenRoot = document.documentElement;
function syncScreen() {
  const active = Boolean(document.fullscreenElement) || screenRoot.classList.contains("presentation");
  screenToggle.textContent = active ? "全画面を終了" : "全画面";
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
const names = ["語句","文法","会話","数字・日付","並べ替え","英作文"];
const questions = [
  [
    [
      [
        "「木曜日」は英語で？",
        "Thursday"
      ],
      [
        "「借りる」は英語で？",
        "borrow"
      ],
      [
        "「図書館」は英語で？",
        "library"
      ],
      [
        "「朝食」は英語で？",
        "breakfast"
      ],
      [
        "「たいてい」は英語で？",
        "usually"
      ]
    ],
    [
      [
        "She ( play ) tennis. を完成させよう。",
        "She plays tennis."
      ],
      [
        "He ( be ) my friend. を完成させよう。",
        "He is my friend."
      ],
      [
        "go の過去形は？",
        "went"
      ],
      [
        "She likes cats. を疑問文に。",
        "Does she like cats?"
      ],
      [
        "They ( play ) soccer now. を進行形に。",
        "They are playing soccer now."
      ]
    ],
    [
      [
        "相手の名前を聞こう。",
        "What’s your name?"
      ],
      [
        "好きな色を聞こう。",
        "What color do you like?"
      ],
      [
        "もう一度言ってもらおう。",
        "Could you say that again?"
      ],
      [
        "相手に泳げるか聞こう。",
        "Can you swim?"
      ],
      [
        "相手が昨日何をしたか聞こう。",
        "What did you do yesterday?"
      ]
    ],
    [
      [
        "26 を英語で。",
        "twenty-six"
      ],
      [
        "80 を英語で。",
        "eighty"
      ],
      [
        "7月4日を英語で読もう。",
        "July fourth"
      ],
      [
        "3:45 を英語で言おう。",
        "three forty-five"
      ],
      [
        "「木曜日に」を英語で。",
        "on Thursday"
      ]
    ],
    [
      [
        "( am / I / happy )",
        "I am happy."
      ],
      [
        "( likes / he / music )",
        "He likes music."
      ],
      [
        "( from / she / is / Japan )",
        "She is from Japan."
      ],
      [
        "( yesterday / go / did / you / where )",
        "Where did you go yesterday?"
      ],
      [
        "( they / doing / are / what )",
        "What are they doing?"
      ]
    ],
    [
      [
        "「私はサッカーが好きです。」",
        "I like soccer."
      ],
      [
        "「私は泳げません。」",
        "I can’t swim."
      ],
      [
        "「彼女は英語を話します。」",
        "She speaks English."
      ],
      [
        "「昨日、私は公園に行きました。」",
        "I went to the park yesterday."
      ],
      [
        "「兄は今、テレビを見ています。」（兄は my brother とする）",
        "My brother is watching TV now."
      ]
    ]
  ],
  [
    [
      [
        "「到着する」は英語で？",
        "arrive"
      ],
      [
        "「大切な」は英語で？",
        "important"
      ],
      [
        "「招待する」は英語で？",
        "invite"
      ],
      [
        "「理由」は英語で？",
        "reason"
      ],
      [
        "「経験」を表す名詞は？",
        "experience"
      ]
    ],
    [
      [
        "I want ( visit ) Kyoto. を完成させよう。",
        "I want to visit Kyoto."
      ],
      [
        "big の比較級は？",
        "bigger"
      ],
      [
        "I enjoy ( play ) soccer. を完成させよう。",
        "I enjoy playing soccer."
      ],
      [
        "This picture ( take ) yesterday. を受け身に。",
        "This picture was taken yesterday."
      ],
      [
        "You have to go. を「行く必要がない」に変えよう。",
        "You don’t have to go."
      ]
    ],
    [
      [
        "相手にゆっくり話してもらおう。",
        "Could you speak more slowly?"
      ],
      [
        "相手の週末の予定を聞こう。",
        "What are you going to do this weekend?"
      ],
      [
        "相手に手伝いを申し出よう。",
        "Can I help you?"
      ],
      [
        "レストランで水を頼もう。",
        "Could I have some water, please?"
      ],
      [
        "具合の悪い友達に休むよう助言しよう。",
        "You should get some rest."
      ]
    ],
    [
      [
        "153 を英語で。",
        "one hundred fifty-three"
      ],
      [
        "1,200 を英語で。",
        "one thousand two hundred"
      ],
      [
        "6月21日を英語で読もう。",
        "June twenty-first"
      ],
      [
        "12.5 を英語で読もう。",
        "twelve point five"
      ],
      [
        "8:15 を quarter を使って。",
        "a quarter past eight"
      ]
    ],
    [
      [
        "( I / read / to / want / it )",
        "I want to read it."
      ],
      [
        "( was / it / yesterday / sunny )",
        "It was sunny yesterday."
      ],
      [
        "( three / there / books / are )",
        "There are three books."
      ],
      [
        "( than / is / this / that one / bigger )",
        "This is bigger than that one."
      ],
      [
        "( was / written / by / this letter / Aya )",
        "This letter was written by Aya."
      ]
    ],
    [
      [
        "「私は明日、奈良を訪れる予定です。」",
        "I’m going to visit Nara tomorrow."
      ],
      [
        "「私は本を読むことを楽しみます。」",
        "I enjoy reading books."
      ],
      [
        "「この犬はあの犬より大きいです。」",
        "This dog is bigger than that one."
      ],
      [
        "「雨だったので、私は家にいました。」",
        "I stayed home because it was raining."
      ],
      [
        "「この本は多くの人に読まれています。」",
        "This book is read by many people."
      ]
    ]
  ],
  [
    [
      [
        "「環境」は英語で？",
        "environment"
      ],
      [
        "「文化」は英語で？",
        "culture"
      ],
      [
        "「減らす」は英語で？",
        "reduce"
      ],
      [
        "「機会」は英語で？",
        "opportunity"
      ],
      [
        "「持続可能な」は英語で？",
        "sustainable"
      ]
    ],
    [
      [
        "write の過去分詞は？",
        "written"
      ],
      [
        "I have ( see ) it before. を完成させよう。",
        "I have seen it before."
      ],
      [
        "I know a girl (　) speaks French. に入る関係代名詞を一つ。",
        "who / that"
      ],
      [
        "「昨日からずっと待っています」を現在完了進行形で。",
        "I have been waiting since yesterday."
      ],
      [
        "If I ( be ) you, I would try again. を仮定法で。",
        "If I were you, I would try again."
      ]
    ],
    [
      [
        "相手に京都へ行った経験があるか聞こう。",
        "Have you ever been to Kyoto?"
      ],
      [
        "ここに何年住んでいるか聞こう。",
        "How long have you lived here?"
      ],
      [
        "駅への行き方を丁寧に聞こう。",
        "Could you tell me how to get to the station?"
      ],
      [
        "相手にその考えの理由を聞こう。",
        "Could you tell me why you think so?"
      ],
      [
        "相手の立場ならもう一度試す、と丁寧に助言しよう。",
        "If I were you, I would try again."
      ]
    ],
    [
      [
        "15% を英語で。",
        "fifteen percent"
      ],
      [
        "3.14 を英語で読もう。",
        "three point one four"
      ],
      [
        "1,500,000 を英語で。",
        "one million five hundred thousand"
      ],
      [
        "「半分」を英語で。",
        "half / one half"
      ],
      [
        "「3分の2」を英語で。",
        "two thirds"
      ]
    ],
    [
      [
        "( finished / I / have / my homework )",
        "I have finished my homework."
      ],
      [
        "( do / know / she / where / you / lives )",
        "Do you know where she lives?"
      ],
      [
        "( is / I / the book / this / bought )",
        "This is the book I bought."
      ],
      [
        "( running / is / the boy / my brother / there )",
        "The boy running there is my brother."
      ],
      [
        "( had / if / time / I / I / would / read more )",
        "If I had time, I would read more."
      ]
    ],
    [
      [
        "「私は一度、京都に行ったことがあります。」",
        "I have been to Kyoto once."
      ],
      [
        "「これは私が昨日撮った写真です。」",
        "This is the photo I took yesterday."
      ],
      [
        "「私は来てくれた人たちに感謝しています。」",
        "I’m grateful to the people who came."
      ],
      [
        "「彼は何をすべきか知っています。」",
        "He knows what to do."
      ],
      [
        "「もっと時間があれば、あなたを手伝えるのに。」",
        "If I had more time, I could help you."
      ]
    ]
  ]
];
const values = [10, 20, 30, 40, 50];
const scores = [0, 0, 0, 0];
const team = byId("quiz-team");
const grade = byId("quiz-grade");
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
    label.append(input, (index + 1) + "班");
    return label;
  }));
  updateScoringButton();
  byId("scores").replaceChildren(...scores.map((score, index) => {
    const entry = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = index + 1 + "班";
    value.textContent = score + "点";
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
  if (scores.at(-1) && !window.confirm("最後の班の得点を削除しますか？")) return;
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
  timerToggle.textContent = clock === null && remaining < Number(limit.value) * 1000 ? "再開" : "一時停止";
  timerToggle.disabled = !active || byId("reveal").hidden || remaining <= 0 || !Number(limit.value);
  timerReset.disabled = !active || byId("reveal").hidden || !Number(limit.value);
}
function tick() {
  remaining = Math.max(0, deadline - performance.now());
  if (remaining === 0) {
    stopClock();
    byId("timer-status").textContent = "時間です。";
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
    const questionRow = body.insertRow();
    names.forEach((name, category) => {
      const key = category + "-" + level;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.question = key;
      button.textContent = used.has(key) ? "済" : point;
      button.disabled = used.has(key);
      button.setAttribute("aria-label", name + " " + point + "点" + (button.disabled ? "・使用済み" : ""));
      button.addEventListener("click", () => openQuestion(category, level, key, point));
      questionRow.insertCell().append(button);
    });
  });
}

function openQuestion(category, level, key, point) {
  if (active) {
    byId("quiz-status").textContent = "先に、いまの問題を終了してね。";
    return;
  }
  const [prompt, answer] = questions[Number(grade.value)][category][level];
  active = {key, point};
  team.querySelectorAll("input").forEach(input => { input.checked = false; });
  updateScoringButton();
  byId("quiz-status").textContent = "";
  byId("question-title").textContent = names[category] + " / " + point + "点";
  byId("question-text").textContent = prompt;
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
    ? selected.map(index => (index + 1) + "班").join("・") + "に " + active.point + "点ずつ。"
    : "得点なし。";
  used.add(active.key);
  active = null;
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
  used.clear();
  scores.fill(0);
  byId("question").hidden = true;
  byId("quiz-status").textContent = "";
  renderBoard();
  showScores();
  resetClock();
}
let previousGrade = grade.value;
grade.addEventListener("change", () => {
  if ((active || used.size) && !window.confirm("学年を変えると問題と得点がリセットされます。変更しますか？")) {
    grade.value = previousGrade;
    return;
  }
  previousGrade = grade.value;
  resetGame();
});
byId("quiz-reset").addEventListener("click", () => {
  if ((active || used.size) && !window.confirm("問題と得点をリセットしますか？")) return;
  resetGame();
});
resetGame();
