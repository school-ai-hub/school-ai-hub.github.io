(() => {
  "use strict";
  const demos = window.GameDemos ?? {};
  const $ = id => document.getElementById(id);
  const tags = [
    ["speaking", "Talk & Guess", ["taboo", "hedbanz", "guesswho", "draw", "oneClue", "wordLinks"]],
    ["words", "Words & Puzzles", ["crossTiles", "letterGrid", "tileDash", "categoryRace", "crossword", "wordSearch", "wordChain"]],
  ];
  const settings = {
    "taboo": {
      "rule": "Let only the speaker see the card. Hide it. Give clues in English without saying the answer or the words on the card.",
      "seconds": 60,
      "color": "pink"
    },
    "hedbanz": {
      "rule": "Let the class see the card while the guesser looks away. Hide it. The guesser asks yes/no questions in English.",
      "seconds": 60,
      "color": "blue"
    },
    "guesswho": {
      "rule": "Ask a yes/no question about the hat, glasses, or bag. Cross out people who do not match. Choose the mystery person.",
      "seconds": 90,
      "color": "purple"
    },
    "draw": {
      "rule": "Only the artist sees the card. Hide it, then draw without writing letters or numbers. Guess the word in English.",
      "seconds": 60,
      "color": "orange"
    },
    "oneClue": {
      "rule": "Choose one guesser. Everyone else writes one English clue. Hide the answer and give the screen to the guesser. Matching clues are removed.",
      "seconds": 120,
      "color": "green"
    },
    "wordLinks": {
      "rule": "Read the clue and tap three words that match it. If a word does not fit, try again.",
      "seconds": 60,
      "color": "yellow"
    },
    "crossTiles": {
      "rule": "Read the word across and the clue. Use the shared letter and tap two tiles to finish the word going down.",
      "seconds": 90,
      "color": "blue"
    },
    "letterGrid": {
      "rule": "Tap touching letters to make an English word. You can go diagonally. Use at least three letters. Do not use the same square twice in one word.",
      "seconds": 120,
      "color": "purple"
    },
    "tileDash": {
      "rule": "Use all five tiles to make two or more words in one crossword. Tap a tile, then tap a square. Check your board when it is ready.",
      "seconds": 180,
      "color": "pink"
    },
    "categoryRace": {
      "rule": "Look at the first letter. Write one English word for each category. Every word must start with that letter.",
      "seconds": 60,
      "color": "orange"
    },
    "crossword": {
      "rule": "Choose a clue or a starting square. Type the English word and check your answers.",
      "seconds": 180,
      "color": "green"
    },
    "wordSearch": {
      "rule": "Find a word from the list. Tap its first letter, then its last letter in a straight line.",
      "seconds": 120,
      "color": "blue"
    },
    "wordChain": {
      "rule": "Look at the last letter of the word. Enter a new English word that starts with that letter. Do not use a word twice.",
      "seconds": 90,
      "color": "yellow"
    }
  };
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
      link.dataset.color = settings[id].color;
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
    resetClock(game ? settings[id].seconds : Number(duration.value));
    if (game) {
      play.dataset.color = settings[id].color;
      $("gd-rule").textContent = settings[id].rule;
      $("gd-instructions").open = true;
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
  const clock = $("gd-clock");
  const time = $("gd-time");
  const duration = $("gd-duration");
  const toggle = $("gd-time-toggle");
  const message = $("gd-time-message");
  let endsAt = null;
  let remaining = 0;
  let interval = null;
  let clockState = "ready";

  function showTime(state = clockState) {
    clockState = state;
    const seconds = Math.ceil(remaining / 1000);
    const display = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    if (time.textContent !== display) time.textContent = display;
    clock.dataset.state = state;
    duration.disabled = state === "running" || state === "paused";
    toggle.textContent = {ready:"Start",running:"Pause",paused:"Resume",expired:"Start again"}[state];
    if (state === "expired") message.textContent = "Time’s up! Check your answers together.";
    else if (message.textContent) message.textContent = "";
  }

  function stopClock() {
    clearInterval(interval);
    interval = null;
    endsAt = null;
  }

  function resetClock(seconds = Number(duration.value)) {
    stopClock();
    duration.value = String(seconds);
    remaining = seconds * 1000;
    showTime("ready");
  }

  function tick() {
    if (endsAt === null) return;
    remaining = Math.max(0, endsAt - performance.now());
    if (!remaining) {
      stopClock();
      showTime("expired");
    } else {
      showTime();
    }
  }

  toggle.addEventListener("click", () => {
    if (endsAt !== null) {
      tick();
      if (endsAt === null) return;
      stopClock();
      showTime("paused");
      return;
    }
    if (clockState === "expired") resetClock();
    endsAt = performance.now() + remaining;
    showTime("running");
    interval = setInterval(tick, 125);
  });
  duration.addEventListener("change", () => resetClock());
  $("gd-time-reset").addEventListener("click", () => resetClock());
  document.addEventListener("visibilitychange", tick);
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
      try { await document.exitFullscreen(); } catch { /* Native controls can still exit. */ }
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
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !event.defaultPrevented && document.documentElement.classList.contains("gd-presenting")) {
      document.documentElement.classList.remove("gd-presenting");
      syncPresentation();
      present.focus();
    }
  });
})();
