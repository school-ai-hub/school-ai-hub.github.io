const screenToggle = document.querySelector("#fullscreen");
const screenRoot = document.documentElement;
const quizSettings = document.querySelector(".quiz-settings");
function syncScreen() {
  const active = Boolean(document.fullscreenElement) || screenRoot.classList.contains("presentation");
  const wasActive = screenToggle.getAttribute("aria-pressed") === "true";
  if (quizSettings && active !== wasActive) quizSettings.open = !active;
  screenToggle.textContent = active ? "Exit Full Screen" : "Full Screen";
  screenToggle.setAttribute("aria-pressed", String(active));
  requestAnimationFrame(fitScreen);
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
const screenContent = document.querySelector(".wrap");

function fitScreen() {
  if (screenToggle.getAttribute("aria-pressed") !== "true") {
    screenContent.style.removeProperty("--screen-scale");
    return;
  }

  const viewport = window.visualViewport;
  const availableHeight = Math.min(screenRoot.clientHeight, viewport?.height ?? Infinity);
  const availableWidth = Math.min(screenRoot.clientWidth, viewport?.width ?? Infinity);
  const scale = Math.min(1, availableHeight / screenContent.scrollHeight,
    availableWidth / screenContent.scrollWidth);
  screenContent.style.setProperty("--screen-scale", scale);
}

new ResizeObserver(fitScreen).observe(screenContent);
window.addEventListener("resize", fitScreen);
window.visualViewport?.addEventListener("resize", fitScreen);
syncScreen();
