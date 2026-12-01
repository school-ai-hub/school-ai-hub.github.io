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
function randomIndex(length) { return Math.floor(Math.random() * length); }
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

