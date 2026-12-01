const byId = id => document.getElementById(id);
const teams = ["1班", "2班", "3班", "4班"];
for (const id of ["quiz-team", "board-team"]) {
  teams.forEach((name, i) => byId(id).add(new Option(name, i)));
}
const categories = [
  ["語句", [
    ["「水曜日」を英語で。", "Wednesday"],
    ["「泳ぐ」を表す動詞は？", "swim"],
    ["「次の」を表す英単語を一つ。", "next"],
    ["「おなかがすいた」を英語で。", "I’m hungry."],
  ]],
  ["文法", [
    ["She ( play ) tennis every Sunday. の動詞を変えよう。", "She plays tennis every Sunday."],
    ["go の過去形は？", "went"],
    ["He likes cats. を否定文に。", "He doesn’t like cats."],
    ["I ( study ) now. を進行形に。", "I’m studying now."],
  ]],
  ["会話", [
    ["相手の名前を聞こう。", "例 What’s your name?"],
    ["好きな食べ物を聞こう。", "例 What food do you like?"],
    ["もう一度言ってもらおう。", "例 Could you say that again?"],
    ["週末に何をしたか聞こう。", "例 What did you do last weekend?"],
  ]],
  ["数字・日付", [
    ["26 を英語で言おう。", "twenty-six"],
    ["80 を英語で言おう。", "eighty"],
    ["7月4日を英語で読もう。", "July fourth"],
    ["3:45 を英語で言おう。", "例 three forty-five"],
  ]],
];
const points = [10, 20, 30, 40];
const cells = [];
const scores = teams.map(() => 0);
const quizBoard = byId("quiz-board");
const quizStatus = byId("quiz-status");
const question = byId("question");
let chosen = null;

const heading = quizBoard.tHead.insertRow();
for (const [name] of categories) {
  const cell = document.createElement("th");
  cell.scope = "col";
  cell.textContent = name;
  heading.append(cell);
}
points.forEach((value, level) => {
  const row = quizBoard.tBodies[0].insertRow();
  categories.forEach(([category, questions]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = value;
    button.setAttribute("aria-label", category + " " + value + "点");
    button.addEventListener("click", () => {
      if (chosen) {
        quizStatus.textContent = "先に、いまの問題を終了してね。";
        return;
      }
      const [prompt, answer] = questions[level];
      chosen = {button, value};
      quizStatus.textContent = "";
      byId("question-title").textContent = category + " / " + value + "点";
      byId("question-text").textContent = prompt;
      byId("quiz-answer").textContent = answer;
      byId("quiz-answer").hidden = byId("grade-quiz").hidden = true;
      byId("reveal").hidden = false;
      question.hidden = false;
      byId("question-title").focus();
    });
    row.insertCell().append(button);
    cells.push(button);
  });
});

function renderScores() {
  byId("scores").replaceChildren(...teams.map((name, i) => {
    const group = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = name;
    value.textContent = scores[i] + "点";
    group.append(label, value);
    return group;
  }));
}

function finishQuiz(correct) {
  if (!chosen) return;
  const index = Number(byId("quiz-team").value);
  if (correct) scores[index] += chosen.value;
  quizStatus.textContent = correct ? teams[index] + "に " + chosen.value + "点。" : "得点なし。";
  const finished = chosen.button;
  finished.disabled = true;
  finished.textContent = "済";
  finished.setAttribute("aria-label", finished.getAttribute("aria-label") + "・使用済み");
  chosen = null;
  question.hidden = true;
  renderScores();
  const next = cells.find(button => !button.disabled);
  if (next) next.focus();
  else {
    quizStatus.textContent += " すべての問題が終了しました。";
    byId("quiz-reset").focus();
  }
}

byId("reveal").addEventListener("click", () => {
  byId("quiz-answer").hidden = byId("grade-quiz").hidden = false;
  byId("reveal").hidden = true;
  byId("quiz-correct").focus();
});
byId("quiz-correct").addEventListener("click", () => finishQuiz(true));
byId("quiz-pass").addEventListener("click", () => finishQuiz(false));
byId("quiz-reset").addEventListener("click", () => {
  chosen = null;
  question.hidden = true;
  scores.fill(0);
  cells.forEach((button, i) => {
    button.disabled = false;
    const value = points[Math.floor(i / categories.length)];
    button.textContent = value;
    button.setAttribute("aria-label", categories[i % categories.length][0] + " " + value + "点");
  });
  quizStatus.textContent = "クイズをリセットしました。";
  renderScores();
});
renderScores();

const prompts = [
  "スタート", "好きな色を言う", "今日の気分を言う", "好きな食べ物をたずねる",
  "できることを一つ言う", "今の時刻を言う", "誕生月を言う", "昨日したことを言う",
  "好きな教科をたずねる", "好きな歌手や曲を紹介する", "次の日曜日の予定を言う",
  "班の人に英語で質問する", "ゴール",
];
const positions = teams.map(() => 0);
function renderBoard() {
  byId("board-grid").replaceChildren(...prompts.map((prompt, pos) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    number.className = "square";
    number.textContent = pos === 0 ? "START" : pos === prompts.length - 1 ? "GOAL" : pos;
    item.append(number, prompt);
    positions.forEach((place, team) => {
      if (place !== pos) return;
      const marker = document.createElement("span");
      marker.className = "piece";
      marker.textContent = teams[team];
      item.append(marker);
    });
    return item;
  }));
}
function randomIndex(length) { return Math.floor(Math.random() * length); }
byId("roll").addEventListener("click", () => {
  const team = Number(byId("board-team").value);
  const goal = prompts.length - 1;
  if (positions[team] === goal) {
    byId("board-status").textContent = teams[team] + "はゴール済みです。";
    return;
  }
  const roll = 1 + randomIndex(6);
  positions[team] = Math.min(goal, positions[team] + roll);
  const place = positions[team];
  byId("board-status").textContent = teams[team] + "・出た目 " + roll + "　" +
    (place === goal ? "ゴール！" : place + "マス目。「" + prompts[place] + "」");
  renderBoard();
});
byId("board-reset").addEventListener("click", () => {
  positions.fill(0);
  byId("board-status").textContent = "全班をスタートに戻しました。";
  renderBoard();
});
renderBoard();

function readList(id) {
  return [...new Set(byId(id).value.split(/\r?\n/).map(value => value.trim()).filter(Boolean))];
}
let lastTopic = "";
byId("topic-draw").addEventListener("click", () => {
  const list = readList("topic-list");
  const candidates = list.length > 1 ? list.filter(topic => topic !== lastTopic) : list;
  lastTopic = candidates[randomIndex(candidates.length)] ?? "";
  byId("topic-result").textContent = lastTopic || "お題を1つ以上入力してください。";
  byId("topic-result").lang = lastTopic ? "" : "ja";
});

const drawn = new Set();
function presenterCount() {
  const remaining = readList("presenter-list").filter(name => !drawn.has(name));
  byId("presenter-count").textContent = "残り " + remaining.length + " 人";
  return remaining;
}
byId("presenter-list").addEventListener("input", presenterCount);
byId("presenter-draw").addEventListener("click", () => {
  const remaining = presenterCount();
  if (!remaining.length) {
    byId("presenter-result").textContent = readList("presenter-list").length
      ? "全員の順番が終わりました。"
      : "名前や出席番号を入力してください。";
    return;
  }
  const name = remaining[randomIndex(remaining.length)];
  drawn.add(name);
  byId("presenter-result").textContent = name;
  presenterCount();
});
byId("presenter-reset").addEventListener("click", () => {
  drawn.clear();
  byId("presenter-result").textContent = "—";
  presenterCount();
});
presenterCount();
