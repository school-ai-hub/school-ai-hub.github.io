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
