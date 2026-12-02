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
const teams = ["1班", "2班", "3班", "4班"];
teams.forEach((name, i) => byId("board-team").add(new Option(name, i)));
const prompts = [
  "スタート", "好きな色を言う", "今日の気分を言う", "好きな食べ物をたずねる",
  "できることを一つ言う", "今の時刻を言う", "誕生月を言う", "昨日したことを言う",
  "好きな教科をたずねる", "好きな歌手や曲を紹介する", "次の日曜日の予定を言う",
  "班の人に英語で質問する", "ゴール",
];
const illustrations = ["🏁", "🎨", "😊", "🍎", "⭐", "🕒", "🎂", "📅", "📚", "🎵", "☀️", "💬", "🏆"];
const positions = teams.map(() => 0);
function renderBoard() {
  byId("board-grid").replaceChildren(...prompts.map((prompt, pos) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    number.className = "square";
    number.textContent = pos === 0 ? "START" : pos === prompts.length - 1 ? "GOAL" : pos;
    const icon = document.createElement("span");
    icon.className = "board-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = illustrations[pos];
    const instruction = document.createElement("span");
    instruction.className = "board-prompt";
    instruction.textContent = prompt;
    item.append(number, icon, instruction);
    positions.forEach((place, team) => {
      if (place !== pos) return;
      const marker = document.createElement("span");
      marker.className = "piece";
      marker.dataset.team = team + 1;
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

