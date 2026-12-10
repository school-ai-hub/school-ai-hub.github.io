(() => {
  const list = document.querySelector(".guide-review .review-questions");
  if (!list) return;
  const rows = Array.from(list.children);
  const data = rows.map(row => {
    const prompt = row.querySelector("h3")?.textContent.trim();
    const choices = JSON.parse(row.dataset.choices || "[]");
    const key = Number(row.dataset.key);
    const reason = row.querySelector("details p")?.textContent.trim() || "";
    return {prompt, choices, key, reason};
  });
  if (!data.length || !data.every(({prompt, choices, key}) =>
    prompt && choices.length === 3 && new Set(choices).size === 3 && choices[key])) return;

  function element(tag, props = {}) {
    return Object.assign(document.createElement(tag), props);
  }
  function button(textContent, className = "") {
    return element("button", {type: "button", textContent, className});
  }
  const label = element("span");
  const progress = element("progress", {max: data.length, value: 0});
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

  let index = 0, score = 0;
  const comparable = value => value.normalize("NFKC").replace(/[。.！!？?\s]/g, "");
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
  restart.addEventListener("click", () => { index = score = 0; render(true); });
  render(false);
  list.replaceWith(quiz);
  quiz.parentElement.querySelector(".guide-callout").textContent = "3つの中から答えを1つ選ぼう。";
})();
