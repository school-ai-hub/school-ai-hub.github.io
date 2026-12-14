(() => {
  const list = document.querySelector(".guide-review .review-questions");
  if (!list) return;
  const rows = Array.from(list.children);
  const base = rows.map(row => {
    const prompt = row.querySelector("h3")?.textContent.trim();
    const choices = JSON.parse(row.dataset.choices || "[]");
    const key = Number(row.dataset.key);
    const reason = row.querySelector("details p")?.textContent.trim() || "";
    return {prompt, choices, key, reason};
  });
  if (base.length < 10 || !base.every(({prompt, choices, key}) =>
    prompt && choices.length === 3 && new Set(choices).size === 3 && choices[key])) return;

  const attemptSize = 10;
  const comparable = value => value.normalize("NFKC").replace(/[。.！!？?\s]/g, "");
  const topic = location.pathname.split("/").at(-1).replace(/\.html$/i, "");
  const extra = window.EnglishReferenceExtraQuizzes?.[topic];
  const bank = base.slice();
  const usedPrompts = new Set(base.map(q => comparable(q.prompt)));
  if (Array.isArray(extra)) {
    for (const row of extra) {
      if (!Array.isArray(row) || row.length !== 5 || row.some(x => typeof x !== "string" || !x.trim())) continue;
      const [prompt, correct, wrong1, wrong2, reason] = row;
      const choices = [correct, wrong1, wrong2];
      const normalized = comparable(prompt);
      if (usedPrompts.has(normalized) || new Set(choices.map(comparable)).size !== 3) continue;
      usedPrompts.add(normalized);
      bank.push({prompt, choices, key: 0, reason});
    }
  }

  function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function element(tag, props = {}) {
    return Object.assign(document.createElement(tag), props);
  }
  function button(textContent, className = "") {
    return element("button", {type: "button", textContent, className});
  }
  const label = element("span");
  const progress = element("progress", {max: attemptSize, value: 0});
  progress.setAttribute("aria-label", "答えた問題数");
  const top = element("div", {className: "quiz-top"});
  top.append(label, progress);
  const heading = element("h3", {id: "prompt", tabIndex: -1});
  const options = element("div", {className: "options"});
  const feedback = element("div", {id: "feedback"});
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  feedback.setAttribute("aria-atomic", "true");
  const hint = element("a", {href: "#compare", textContent: "表をもう一度見る"});
  const next = button("次の問題", "primary");
  const restart = button("もう一度やる");
  const actions = element("div", {className: "actions"});
  actions.append(hint, next, restart);
  const quiz = element("div", {className: "choice-quiz"});
  quiz.append(top, heading, options, feedback, actions);

  let index = 0, score = 0, data = [], recent = new Set();
  function startAttempt(moveFocus) {
    let selected = bank.slice(0, attemptSize);
    if (bank.length > attemptSize) {
      const newItems = shuffled(bank.filter(q => !recent.has(q)));
      const oldItems = shuffled(bank.filter(q => recent.has(q)));
      selected = shuffled([...newItems, ...oldItems].slice(0, attemptSize));
    }
    recent = new Set(selected);
    // Balance the three positions (4/3/3 in random order) and shuffle distractors as well.
    const offset = Math.floor(Math.random() * 3);
    const positions = shuffled(Array.from({length: attemptSize}, (_, i) => (i + offset) % 3));
    data = selected.map(({prompt, choices, key, reason}, i) => {
      const answer = choices[key], distractors = shuffled(choices.filter((_, j) => j !== key));
      const movedKey = positions[i];
      distractors.splice(movedKey, 0, answer);
      return {prompt, choices: distractors, key: movedKey, reason};
    });
    index = score = 0;
    render(moveFocus);
  }
  function render(moveFocus) {
    const {prompt, choices, key, reason} = data[index];
    let answered = false;
    label.textContent = `${index + 1}問目 ／ ${data.length}問`;
    progress.value = index;
    heading.textContent = prompt;
    options.replaceChildren();
    feedback.textContent = "";
    delete feedback.dataset.result;
    next.hidden = restart.hidden = true;
    next.disabled = true;
    choices.forEach((choice, i) => {
      const control = button("ABC"[i] + "　" + choice);
      control.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const right = i === key;
        if (right) score++;
        Array.from(options.children).forEach((option, j) => {
          option.disabled = true;
          if (j === key) option.dataset.mark = "right";
          else if (j === i) option.dataset.mark = "wrong";
        });
        feedback.dataset.result = right ? "right" : "wrong";
        const explanation = reason && comparable(reason) !== comparable(choices[key])
          ? ` ${reason}` : "";
        feedback.textContent = (right ? "正解！" : `不正解。正解は「${choices[key]}」。`) + explanation;
        progress.value = index + 1;
        next.textContent = index + 1 === data.length ? "結果を見る" : "次の問題";
        next.hidden = next.disabled = false;
        next.focus();
      });
      options.append(control);
    });
    if (moveFocus) heading.focus();
  }
  next.addEventListener("click", () => {
    if (++index < data.length) return render(true);
    label.textContent = "クイズ終了";
    heading.textContent = `${data.length}問のうち ${score}問 正解！`;
    options.replaceChildren();
    delete feedback.dataset.result;
    feedback.textContent = "下の「これだけ覚えよう」も見てみよう。";
    next.hidden = next.disabled = true;
    restart.hidden = false;
    heading.focus();
  });
  restart.addEventListener("click", () => startAttempt(true));
  startAttempt(false);
  list.replaceWith(quiz);
  const callout = quiz.parentElement.querySelector(".guide-callout");
  if (callout) callout.textContent = bank.length > attemptSize
    ? "3つの中から答えを1つ選ぼう。1回10問。もう一度やると問題の組み合わせが変わるよ。"
    : "3つの中から答えを1つ選ぼう。";
})();
