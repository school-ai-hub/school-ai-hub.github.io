(() => {
  "use strict";
  const demos = window.GameDemos ?? {};
  const $ = id => document.getElementById(id);
  const tags = [
    ["speaking", "Talk & Guess", ["taboo", "hedbanz", "guesswho", "draw", "oneClue", "wordLinks"]],
    ["words", "Words & Puzzles", ["crossTiles", "letterGrid", "tileDash", "categoryRace", "crossword", "wordSearch", "wordChain"]],
  ];
  const menu = $("gd-menu");
  const library = $("gd-library");
  const play = $("gd-play");
  const root = $("gd-game");
  const hintList = $("gd-hints");
  const hintBtn = $("gd-hint-next");
  const japaneseBtn = $("gd-hint-jp");
  const japaneseBox = $("gd-japanese");
  let cleanup;
  let current = null;
  let hintData = [];
  let hintIndex = 0;
  let japaneseText = "";
  let intro = true;

  function offerHints(english, japanese = "") {
    // Hints are plain text. Do not put Japanese in the rendered page until the last click.
    hintData = Array.isArray(english) ? english.filter(Boolean) : [];
    hintIndex = 0;
    japaneseText = japanese;
    $("gd-help").hidden = !hintData.length && !japaneseText;
    $("gd-help-jump").hidden = $("gd-help").hidden;
    hintList.replaceChildren();
    hintBtn.hidden = !hintData.length;
    hintBtn.textContent = "Show a hint";
    japaneseBtn.hidden = Boolean(hintData.length) || !japaneseText;
    japaneseBtn.setAttribute("aria-expanded", "false");
    japaneseBtn.textContent = "Japanese help";
    japaneseBox.hidden = true;
    japaneseBox.textContent = "";
  }
  $("gd-help-jump").addEventListener("click", () => $("gd-help-title").focus());
  hintBtn.addEventListener("click", () => {
    if (hintIndex >= hintData.length) return;
    const row = document.createElement("li");
    row.textContent = hintData[hintIndex++];
    hintList.append(row);
    hintBtn.textContent = "Next hint";
    if (hintIndex === hintData.length) {
      hintBtn.hidden = true;
      japaneseBtn.hidden = !japaneseText;
      if (japaneseText) japaneseBtn.focus({preventScroll: true});
    }
  });
  japaneseBtn.addEventListener("click", () => {
    if (hintIndex < hintData.length || !japaneseText) return;
    const opening = japaneseBox.hidden;
    japaneseBox.hidden = !opening;
    japaneseBox.textContent = opening ? japaneseText : "";
    japaneseBtn.setAttribute("aria-expanded", String(opening));
    japaneseBtn.textContent = opening ? "Hide Japanese help" : "Japanese help";
  });

  for (const [group, label, ids] of tags) {
    const section = document.createElement("section");
    section.className = "gd-collection";
    section.setAttribute("aria-labelledby", "gd-group-" + group);
    const title = document.createElement("h2");
    title.id = "gd-group-" + group;
    title.textContent = label;
    const list = document.createElement("ul");
    list.className = "gd-cards";
    for (const id of ids) {
      const game = demos[id];
      if (!game) continue;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "#" + id;
      link.dataset.game = id;
      const name = document.createElement("strong");
      name.textContent = game.title;
      const desc = document.createElement("span");
      desc.textContent = game.desc;
      link.append(name, desc);
      item.append(link);
      list.append(item);
    }
    section.append(title, list);
    menu.append(section);
  }
  function route() {
    const id = location.hash.slice(1);
    const game = Object.hasOwn(demos, id) ? demos[id] : null;
    const last = current;
    if (!intro && last === (game ? id : null)) return;
    if (typeof cleanup === "function") cleanup();
    cleanup = undefined;
    current = game ? id : null;
    root.replaceChildren();
    offerHints([]);
    library.hidden = Boolean(game);
    play.hidden = !game;
    if (game) {
      $("gd-label").textContent = game.group === "speaking" ? "TALK & GUESS" : "WORDS & PUZZLES";
      $("gd-title").textContent = game.title;
      $("gd-description").textContent = game.desc;
      cleanup = game.mount({root, hint: offerHints});
      $("gd-title").focus({preventScroll: true});
      window.scrollTo(0, 0);
    } else if (!intro) {
      const link = last && menu.querySelector('[data-game="' + last + '"]');
      (link || $("gd-heading")).focus();
    }
    intro = false;
  }
  addEventListener("hashchange", route);
  route();

  const present = $("gd-present");
  function syncPresentation() {
    const on = Boolean(document.fullscreenElement) || document.documentElement.classList.contains("gd-presenting");
    present.textContent = on ? "Exit Full Screen" : "Full Screen";
    present.setAttribute("aria-pressed", String(on));
  }
  present.addEventListener("click", async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (!document.documentElement.classList.toggle("gd-presenting")) {
      syncPresentation();
      return;
    } else if (document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); }
      catch { /* The same page stays usable in the expanded layout. */ }
      if (document.fullscreenElement) document.documentElement.classList.remove("gd-presenting");
    }
    syncPresentation();
  });
  document.addEventListener("fullscreenchange", syncPresentation);
})();
