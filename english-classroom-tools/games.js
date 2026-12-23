(() => {
  "use strict";
  const demos = window.GameDemos ?? {};
  const $ = id => document.getElementById(id);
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
      "rule": "Ask a yes/no question about the hat, glasses, bag, or scarf. Cross out people who do not match. Choose the mystery person.",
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
  const japaneseCopy = {
    "taboo": [
      "使ってはいけない単語を避けて、お題を英語で伝えよう。",
      "ヒントを出す人だけがお題カードを見ます。カードを隠し、お題そのものやカードに書かれた禁止ワードを使わずに、英語でヒントを出します。"
    ],
    "hedbanz": [
      "「はい・いいえ」で答えられる質問で、自分のお題を当てよう。",
      "当てる人は画面を見ないようにします。ほかの人にお題カードを見せたら、カードを隠します。当てる人は、英語で「はい・いいえ」で答えられる質問をします。"
    ],
    "guesswho": [
      "質問の答えを手がかりに、だれかを当てよう。",
      "帽子・めがね・かばん・マフラーについて「はい・いいえ」で答えられる質問を選びます。答えに合わない人物のカードをタップして候補から外し、残った中から答えを選びます。"
    ],
    "draw": [
      "絵を手がかりに、お題を英語で当てよう。",
      "絵をかく人だけがお題カードを見ます。カードを隠し、文字や数字を使わずに絵をかきます。ほかの人はお題を英語で答えます。"
    ],
    "oneClue": [
      "英単語一つのヒントを出し合い、お題を当てよう。",
      "当てる人を一人決めます。ほかの人は、答えを使わずに英単語一つでヒントを書きます。同じヒントは除かれます。お題を隠してから、当てる人に画面を渡します。"
    ],
    "wordLinks": [
      "一つのヒントに合う英単語を三つ見つけよう。",
      "ヒントを読み、当てはまる英単語を三つタップします。合わない単語を選んでも、もう一度選べます。"
    ],
    "crossTiles": [
      "横の単語と文字を共有して、縦の単語を作ろう。",
      "横の英単語とヒントを読みます。交わるマスの文字を使い、残りの文字を二つタップして、縦の英単語を完成させます。"
    ],
    "letterGrid": [
      "となり合う文字をつないで英単語を作ろう。",
      "となり合うマスを順にタップし、3文字以上の英単語を作ります。ななめにも進めますが、一つの単語で同じマスは二度使えません。"
    ],
    "tileDash": [
      "五つの文字で、小さなクロスワードを作ろう。",
      "文字タイル、空いているマスの順にタップします。五つすべてを使い、二つ以上の英単語が交わるように置きます。できたら答えを確認します。"
    ],
    "categoryRace": [
      "同じ文字で始まる英単語を、テーマごとに考えよう。",
      "指定された最初の文字を確認し、食べ物・動物・学校にあるものなど、テーマごとにその文字で始まる英単語を一つずつ書きます。"
    ],
    "crossword": [
      "ヒントを読んで、マスに英単語を入れよう。",
      "ヒントか最初のマスを選びます。英単語を1マスに1文字ずつ入力し、答えを確認します。"
    ],
    "wordSearch": [
      "文字の表から、リストにある英単語を見つけよう。",
      "リストにある英単語を探し、最初の文字、最後の文字の順にタップします。最初と最後は一直線に並んでいます。"
    ],
    "wordChain": [
      "英単語の最後の文字で、しりとりをしよう。",
      "前の英単語の最後の文字を見て、その文字で始まる別の英単語を入力します。2文字以上で、すでに出た単語は使えません。"
    ]
  };
  const steps = {
    "taboo": [
      [
        "Look at the card",
        "Give English clues",
        "Mark a correct guess"
      ],
      [
        "カードを見る",
        "英語でヒントを出す",
        "正解を記録する"
      ]
    ],
    "hedbanz": [
      [
        "Show the class",
        "Ask yes/no questions",
        "Guess the word"
      ],
      [
        "ほかの人にカードを見せる",
        "はい・いいえの質問をする",
        "英語で答える"
      ]
    ],
    "guesswho": [
      [
        "Tap a question",
        "Cross out a person",
        "Check your guess"
      ],
      [
        "質問をタップする",
        "合わない人物を外す",
        "答えを確認する"
      ]
    ],
    "draw": [
      [
        "Read the card",
        "Draw without letters",
        "Guess the word"
      ],
      [
        "描く人だけカードを見る",
        "文字なしで絵を描く",
        "英語で答える"
      ]
    ],
    "oneClue": [
      [
        "Pick one guesser",
        "Write one-word clues",
        "Pass the screen"
      ],
      [
        "答える人を決める",
        "一語のヒントを書く",
        "答える人に画面を渡す"
      ]
    ],
    "wordLinks": [
      [
        "Read the clue",
        "Pick three words",
        "Try again if needed"
      ],
      [
        "ヒントを読む",
        "単語を三つ選ぶ",
        "合わなければ選び直す"
      ]
    ],
    "crossTiles": [
      [
        "Read the clue",
        "Tap two tiles",
        "Check the word"
      ],
      [
        "ヒントを読む",
        "文字を二つタップする",
        "単語を確認する"
      ]
    ],
    "letterGrid": [
      [
        "Look for a word",
        "Tap nearby letters",
        "Add your word"
      ],
      [
        "単語を見つける",
        "となり合う文字を押す",
        "できた単語を追加する"
      ]
    ],
    "tileDash": [
      [
        "Look at five letters",
        "Put tiles on the grid",
        "Check your board"
      ],
      [
        "五つの文字を見る",
        "マスにタイルを置く",
        "できた単語を確認する"
      ]
    ],
    "categoryRace": [
      [
        "Look at the letter",
        "Write three words",
        "Check your words"
      ],
      [
        "最初の文字を見る",
        "単語を三つ書く",
        "答えを確認する"
      ]
    ],
    "crossword": [
      [
        "Read a clue",
        "Type one letter per box",
        "Check the letters"
      ],
      [
        "ヒントを読む",
        "1マスに1文字ずつ書く",
        "文字を確認する"
      ]
    ],
    "wordSearch": [
      [
        "Pick a word to find",
        "Tap first and last letters",
        "Find all the words"
      ],
      [
        "探す単語を一つ選ぶ",
        "最初と最後の文字を押す",
        "すべての単語を見つける"
      ]
    ],
    "wordChain": [
      [
        "Look at the last letter",
        "Type a new word",
        "Add it to the chain"
      ],
      [
        "最後の文字を見る",
        "新しい単語を書く",
        "しりとりにつなげる"
      ]
    ]
  };
  const soloCopy = {
    "taboo": [
      [
        "Guess a word from an English clue.",
        "Read the clue. Pick a word that matches it. If you are not sure, open an English hint.",
        "Read the clue",
        "Pick a word",
        "Try another round"
      ],
      [
        "英文のヒントから単語を当てよう。",
        "ヒントを読み、当てはまる英単語を選びます。迷ったら、英語のヒントを開けます。",
        "ヒントを読む",
        "単語を選ぶ",
        "次の問題に進む"
      ]
    ],
    "hedbanz": [
      [
        "Find your mystery word by asking yes/no questions.",
        "Tap an English question to see Yes or No. Use the answers to pick the mystery word.",
        "Tap a question",
        "Read Yes or No",
        "Pick your word"
      ],
      [
        "はい・いいえの質問でお題を当てよう。",
        "英語の質問をタップすると、YesかNoで答えが出ます。それを手がかりにお題を選びます。",
        "質問を選ぶ",
        "YesかNoを読む",
        "お題を答える"
      ]
    ],
    "draw": [
      [
        "Look at a drawing and guess the English word.",
        "Look at the little picture. Pick its English name from the three choices.",
        "Look at the picture",
        "Pick the English word",
        "Try another picture"
      ],
      [
        "絵を見て英語で答えよう。",
        "絵を見て、当てはまる英単語を三つの中から選びます。",
        "絵を見る",
        "英単語を選ぶ",
        "次の絵に進む"
      ]
    ],
    "oneClue": [
      [
        "Guess a word from three one-word clues.",
        "Read three short English clues. Pick a word that fits all three.",
        "Read the three clues",
        "Pick a word",
        "Try another round"
      ],
      [
        "三つの短いヒントからお題を当てよう。",
        "三つの英単語を読み、すべてに合うお題を選びます。",
        "三つのヒントを読む",
        "単語を選ぶ",
        "次の問題に進む"
      ]
    ]
  };
  const soloGames = window.ClassroomSolo;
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
  let rulesInJapanese = false;
  let solo = false;

  const smallScreen = matchMedia("(max-width: 730px)");
  const help = $("gd-help"), helpJump = $("gd-help-jump");
  function closeHelp(restore = false) {
    help.classList.remove("gd-help-open");
    helpJump.setAttribute("aria-expanded","false");
    helpJump.textContent = "💡 Hint";
    if (restore && !helpJump.hidden) helpJump.focus({preventScroll:true});
  }
  function openHelp() {
    help.classList.add("gd-help-open");
    helpJump.setAttribute("aria-expanded","true");
    helpJump.textContent = "Close hint ×";
    $("gd-help-title").focus({preventScroll:true});
  }
  smallScreen.addEventListener("change",()=>closeHelp());
  $("gd-help-close").addEventListener("click",()=>closeHelp(true));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&help.classList.contains("gd-help-open"))closeHelp(true);});
  let cleared = new Set(), activeRound = 0, roundTotal = 10;
  const progress = {
    visit(index,total) {
      if (activeRound !== index) closeHelp();
      activeRound=index; roundTotal=total; renderProgress();
    },
    clear() {
      cleared.add(activeRound); renderProgress();
      if(activeRound===roundTotal-1) renderResults(false);
    },
    label(index,total) {return index===total-1?"Finish & Results":"Next Round";},
    finishIfLast(index,total) {
      if(index!==total-1)return false;
      this.finish();return true;
    },
    finish() {closeHelp();stopClock();if(clockState==="running")showTime("paused");renderResults(true);}
  };
  function renderProgress() {
    $("gd-progress-label").textContent=cleared.size+" / "+roundTotal+" rounds cleared";
    const track=$("gd-progress-track");
    track.replaceChildren(...Array.from({length:roundTotal},(_,i)=>{
      const mark=document.createElement("span");
      mark.textContent=cleared.has(i)?"✓":String(i+1);
      mark.className=cleared.has(i)?"gd-cleared":i===activeRound?"gd-current-round":"";
      return mark;
    }));
  }
  function renderResults(moveFocus) {
    const complete=cleared.size===roundTotal;
    $("gd-results").hidden=false;
    $("gd-results").dataset.complete=String(complete);
    $("gd-result-badge").textContent=complete?"★":"✓";
    $("gd-result-title").textContent=complete?"All rounds cleared!":"Nice practice!";
    $("gd-result-score").textContent=cleared.size+" / "+roundTotal+" rounds cleared";
    $("gd-result-note").textContent=complete?"Great work! Try another game.":"Try again and see if you can clear more rounds.";
    if(moveFocus)$("gd-result-title").focus();
  }
  $("gd-replay").addEventListener("click",()=>{resetClock();mountGame();$("gd-title").focus();});
  function offerHints(english, japanese = "") {
    // Do not render the Japanese hint until the learner requests it after the English hints.
    closeHelp();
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
  helpJump.addEventListener("click", () => help.classList.contains("gd-help-open")?closeHelp(true):openHelp());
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

  const ruleLanguage = $("gd-rule-language");
  function renderInstructions() {
    const game = demos[current];
    const lang = rulesInJapanese ? 1 : 0;
    const [descriptionJa, ruleJa] = japaneseCopy[current];
    const own = solo ? soloCopy[current][lang] : null;
    const labels = own ? own.slice(2) : steps[current][lang];
    $("gd-steps").querySelectorAll("li span").forEach((node,i)=>node.textContent=labels[i]);
    const rules = $("gd-instructions");
    const description = $("gd-description");
    description.lang = rules.lang = rulesInJapanese ? "ja" : "en";
    description.textContent = own ? own[0] : (rulesInJapanese ? descriptionJa : game.desc);
    $("gd-rule-title").textContent = rulesInJapanese ? "遊び方" : "How to Play";
    $("gd-rule").textContent = own ? own[1] : (rulesInJapanese ? ruleJa : settings[current].rule);
    ruleLanguage.lang = rulesInJapanese ? "en" : "ja";
    ruleLanguage.textContent = rulesInJapanese ? "Read in English" : "日本語で読む";
  }
  ruleLanguage.addEventListener("click", () => {
    if (!current) return;
    rulesInJapanese = !rulesInJapanese;
    renderInstructions();
    $("gd-instructions").open = true;
  });

  function mountGame() {
    const game = demos[current];
    cleared = new Set(); activeRound=0; roundTotal=10; $("gd-results").hidden=true; renderProgress(); closeHelp();
    root.classList.remove("gd-stack");
    root.replaceChildren();
    offerHints([]);
    $("gd-modes").hidden = !soloGames?.has(current);
    $("gd-solo").setAttribute("aria-pressed", String(solo));
    $("gd-friends").setAttribute("aria-pressed", String(!solo));
    renderInstructions();
    if (solo) {
      soloGames.play(current,{root,hint:offerHints,progress});
      cleanup = undefined;
    } else {
      cleanup = game.mount({root,hint:offerHints,progress});
    }
  }
  function setMode(next) {
    if (!current || !soloGames?.has(current) || solo === next) return;
    if (typeof cleanup === "function") cleanup();
    solo = next;
    resetClock(settings[current].seconds);
    mountGame();
  }
  $("gd-solo").addEventListener("click",()=>setMode(true));
  $("gd-friends").addEventListener("click",()=>setMode(false));

  function route() {
    const id = location.hash.slice(1);
    if (!Object.hasOwn(demos, id) || !Object.hasOwn(settings, id)) {
      stopClock();
      location.replace("./");
      return;
    }
    if (current === id) return;
    if (typeof cleanup === "function") cleanup();
    current = id;
    const game = demos[id];
    resetClock(settings[id].seconds);
    play.dataset.color = settings[id].color;
    play.hidden = false;
    rulesInJapanese = false;
    solo = Boolean(soloGames?.has(id));
    $("gd-instructions").open = !smallScreen.matches;
    $("gd-label").textContent = game.group === "speaking" ? "TALK & GUESS" : "WORDS & PUZZLES";
    $("gd-title").textContent = game.title;
    $("gd-title-icon").setAttribute("href","./classroom-icons.svg?v=20261222#"+id);
    mountGame();
    $("gd-title").focus({preventScroll: true});
    window.scrollTo(0, 0);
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
