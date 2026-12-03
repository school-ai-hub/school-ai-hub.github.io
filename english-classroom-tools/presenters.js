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
const size = byId("presenter-size");
const result = byId("presenter-result");
const drawn = new Set();
function updateCount() {
  const valid = size.validity.valid;
  const remaining = valid ? size.valueAsNumber - drawn.size : 0;
  byId("presenter-count").textContent = valid ? remaining + " left" : "";
  byId("presenter-draw").disabled = valid && remaining === 0;
}
function resetDraw() {
  drawn.clear();
  result.textContent = "—";
  updateCount();
}
size.addEventListener("input", resetDraw);
byId("presenter-reset").addEventListener("click", resetDraw);
byId("presenter-draw").addEventListener("click", () => {
  if (!size.reportValidity()) return;
  const available = Array.from({length: size.valueAsNumber}, (_, i) => i + 1)
    .filter(number => !drawn.has(number));
  if (!available.length) return;
  const number = available[Math.floor(Math.random() * available.length)];
  drawn.add(number);
  result.textContent = String(number);
  updateCount();
});
updateCount();
