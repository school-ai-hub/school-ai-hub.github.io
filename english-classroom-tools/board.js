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
const playerSelect = byId("board-team");
const sizeInput = byId("board-size");
const tokenIcons = ["🚗", "🚀", "🐱", "🐶", "🐼", "🐸", "⭐", "⚽"];
const tokenSelect = byId("board-token");
tokenSelect.replaceChildren(...tokenIcons.map(icon => new Option(icon, icon)));
let tokens = [];
const playerLabel = index => (index + 1) + "番";
let positions = [];
function registerPlayers() {
  positions = Array(sizeInput.valueAsNumber).fill(0);
  tokens = positions.map((_, index) => tokens[index] ?? tokenIcons[index % tokenIcons.length]);
  playerSelect.replaceChildren(...positions.map((_, index) => new Option(playerLabel(index), index)));
  syncToken();
  showTask(0);
  renderBoard();
}
byId("board-players").addEventListener("submit", event => {
  event.preventDefault();
  registerPlayers();
  byId("board-status").textContent = positions.length + "人でスタート！";
});
function syncToken() {
  tokenSelect.value = tokens[Number(playerSelect.value)];
}
playerSelect.addEventListener("change", () => {
  syncToken();
  showTask(positions[Number(playerSelect.value)]);
  renderBoard();
});
tokenSelect.addEventListener("change", () => {
  tokens[Number(playerSelect.value)] = tokenSelect.value;
  renderBoard();
});
const tasks = [
  ["スタート", "", ""],
  ["好きな色","好きな色と、その色が好きな理由を英語で言おう。","I like blue because it makes me feel calm."],
  ["今日の気分","今の気分と、その理由を英語で伝えよう。","I’m happy because it’s sunny today."],
  ["好きな食べ物","相手に好きな食べ物を聞こう。答えを聞いたら、自分の好みも伝えよう。","What food do you like? I like curry."],
  ["できること","自分ができることを言い、相手にもできるか聞こう。","I can swim. Can you swim?"],
  ["時刻と日課","朝起きる時刻を言い、次にすることを伝えよう。","I get up at seven. Then I eat breakfast."],
  ["誕生月","相手の誕生月を聞き、自分の誕生月も伝えよう。","When is your birthday? Mine is in May."],
  ["昨日のできごと","昨日したことを過去形で二つ伝えよう。","I watched TV and played soccer yesterday."],
  ["好きな教科","好きな教科を聞き、答えを聞いたら理由をもう一度質問しよう。","What’s your favorite subject? Why do you like it?"],
  ["音楽のおすすめ","好きな曲や歌手を紹介し、どんなときに聴くかを伝えよう。","I like this song. I listen to it after school."],
  ["日曜日の予定","日曜日にする予定を言い、相手にも予定を聞こう。","I’m going to play tennis on Sunday. How about you?"],
  ["聞き返す","相手に英語で質問し、聞き取れなかった設定で聞き返そう。","What did you do yesterday? Sorry, could you say that again?"],
  ["動物クイズ","動物の名前を言わずに特徴を二つ伝え、相手に当ててもらおう。","It has long ears. It can jump. What is it?"],
  ["朝ごはん","今朝食べたものを過去形で言い、相手にも聞こう。","I ate toast this morning. What did you eat?"],
  ["スポーツを比べる","スポーツを二つ挙げ、どちらが好きかと理由を言おう。","I like tennis more than soccer because it’s exciting."],
  ["部屋の紹介","自分の部屋にある物を挙げ、どこにあるか説明しよう。","There is a clock on my desk."],
  ["天気と提案","今日の天気を伝え、その天気に合う活動に誘おう。","It’s sunny today. Let’s play outside."],
  ["放課後の習慣","放課後によくすることと、どのくらいよくするかを言おう。","I usually read after school."],
  ["好きな季節","好きな季節と、その季節にできることを伝えよう。","I like winter because I can go skiing."],
  ["行きたい場所","行きたい場所と、そこでしてみたいことを言おう。","I want to go to Canada. I want to see Niagara Falls."],
  ["果物のインタビュー","好きな果物を聞き、答えに合わせて質問を一つ加えよう。","What’s your favorite fruit? Do you eat it every day?"],
  ["プレゼント","欲しいプレゼントと、それを使って何をしたいか言おう。","I want a camera. I want to take pictures."],
  ["週末の思い出","週末にしたことを言い、それがどうだったか伝えよう。","I went to the park. It was fun."],
  ["道案内","片方が駅への行き方を聞き、もう片方が二つの指示で案内しよう。","How do I get to the station? Go straight and turn left."],
  ["町のおすすめ","町のおすすめの場所と、そこでできることを紹介しよう。","Visit our library. You can read many books there."],
  ["将来の目標","将来してみたいことを言い、そのために今できることを一つ伝えよう。","I want to be a chef. I can practice cooking at home."],
  ["誘う・返事する","相手を遊びに誘おう。相手は時間を聞くか、別の日を提案しよう。","Would you like to play soccer? Sure. What time?"],
  ["今日の振り返り","今日できたことと、次に練習したいことを伝えよう。","I asked a question in English. Next time, I want to speak louder."],
  ["友達のよかったところ","相手の英語でよかったところを、具体的に一つ伝えよう。","You spoke clearly. I liked your example."],
  ["ゴール", "", ""],
];
function showTask(place) {
  const [title, prompt, example] = tasks[place];
  byId("board-task").hidden = !prompt;
  byId("board-task-title").textContent = title;
  byId("board-task-prompt").textContent = prompt;
  byId("board-task-example").textContent = example;
  byId("board-task-hint").open = false;
}
const illustrations = ["🏁", "🎨", "😊", "🍎", "⭐", "🕒", "🎂", "📅", "📚", "🎵", "☀️", "💬", "🐱", "🍞", "⚽", "🏠", "🌦️", "🎒", "🍁", "🗺️", "🍇", "🎁", "🚲", "🧭", "🏙️", "🚀", "🤝", "✏️", "👏", "🏆"];
function renderBoard() {
  byId("board-grid").replaceChildren(...tasks.map(([title], pos) => {
    const item = document.createElement("li");
    const row = Math.floor(pos / 6);
    const offset = pos % 6;
    item.style.setProperty("--board-row", row + 1);
    item.style.setProperty("--board-column", row % 2 === 0 ? offset + 1 : 6 - offset);
    const number = document.createElement("span");
    number.className = "square";
    number.textContent = pos === 0 ? "START" : pos === tasks.length - 1 ? "GOAL" : pos;
    const icon = document.createElement("span");
    icon.className = "board-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = illustrations[pos];
    const instruction = document.createElement("span");
    instruction.className = "board-prompt";
    instruction.textContent = title;
    item.append(number, icon, instruction);
    const players = positions.flatMap((place, index) => place === pos ? [index] : []);
    const selected = Number(playerSelect.value);
    const visible = players.length > 4
      ? [...players.filter(index => index === selected), ...players.filter(index => index !== selected)].slice(0, 3)
      : players;
    visible.forEach(index => {
      const marker = document.createElement("span");
      marker.className = "piece";
      marker.dataset.team = index % 4 + 1;
      marker.textContent = tokens[index] + " " + playerLabel(index);
      item.append(marker);
    });
    if (players.length > visible.length) {
      const others = document.createElement("span");
      others.className = "piece";
      others.textContent = "ほか" + (players.length - visible.length) + "人";
      item.append(others);
    }
    return item;
  }));
}
function randomIndex(length) { return Math.floor(Math.random() * length); }
byId("roll").addEventListener("click", () => {
  const team = Number(byId("board-team").value);
  const goal = tasks.length - 1;
  if (positions[team] === goal) {
    byId("board-status").textContent = playerLabel(team) + "はゴール済みです。";
    return;
  }
  const roll = 1 + randomIndex(6);
  positions[team] = Math.min(goal, positions[team] + roll);
  const place = positions[team];
  byId("board-status").textContent = playerLabel(team) + "・出た目 " + roll + "　" +
    (place === goal ? "ゴール！" : place + "マス目「" + tasks[place][0] + "」");
  showTask(place);
  renderBoard();
});
byId("board-reset").addEventListener("click", () => {
  positions.fill(0);
  showTask(0);
  byId("board-status").textContent = "全員をスタートに戻しました。";
  renderBoard();
});
registerPlayers();
