(() => {
  for (const list of document.querySelectorAll(".guide-review .review-questions")) {
    const questions = Array.from(list.children);
    if (!questions.length) continue;
    let current = 0, showingEnd = false;
    const label = document.createElement("span");
    const progress = document.createElement("progress");
    progress.max = questions.length;
    progress.setAttribute("aria-label", "表示中の問題番号");
    const top = document.createElement("div");
    top.className = "quiz-top";
    top.setAttribute("aria-live", "polite");
    top.append(label, progress);
    list.before(top);
    const button = (text, primary = false) => {
      const el = document.createElement("button");
      el.type = "button";
      el.textContent = text;
      if (primary) el.className = "primary";
      return el;
    };
    const previous = button("前へ"), next = button("次の問題", true), restart = button("もう一度");
    const goBack = document.createElement("a");
    goBack.href = "#compare";
    goBack.textContent = "表をもう一度見る";
    const controls = document.createElement("div"), pair = document.createElement("div");
    controls.className = "review-toolbar";
    pair.className = "button-pair";
    pair.append(previous, next, restart);
    controls.append(goBack, pair);
    list.after(controls);
    for (const q of questions) {
      const summary = q.querySelector("summary");
      if (summary) summary.textContent = "答えを見る";
    }
    const takeaway = document.querySelector("#takeaway-title");
    const show = (focus = false) => {
      showingEnd = false;
      questions.forEach((q, i) => { q.hidden = i !== current; });
      const details = questions[current].querySelector("details");
      if (details) details.open = false;
      label.textContent = (current + 1) + "問目 ／ " + questions.length + "問";
      progress.value = current + 1;
      previous.disabled = current === 0;
      next.hidden = false;
      restart.hidden = true;
      next.textContent = current === questions.length - 1 ? "まとめを見る" : "次の問題";
      if (focus) questions[current].querySelector("h3")?.focus();
    };
    previous.addEventListener("click", () => {
      if (!showingEnd && current > 0) current--;
      show(true);
    });
    next.addEventListener("click", () => {
      if (current < questions.length - 1) {
        current++;
        show(true);
      } else {
        showingEnd = true;
        label.textContent = "全" + questions.length + "問を確認";
        next.hidden = true;
        restart.hidden = false;
        takeaway?.focus();
      }
    });
    restart.addEventListener("click", () => { current = 0; show(true); });
    show();
  }
})();
