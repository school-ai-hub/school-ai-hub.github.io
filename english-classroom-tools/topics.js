(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const grade = byId("topic-grade"), level = byId("topic-level"), scene = byId("topic-scene");
  const todayBtn = byId("topic-today"), drawBtn = byId("topic-draw");
  const answer = byId("topic-support"), frame = byId("topic-frame"), choices = byId("topic-choices"), example = byId("topic-example");
  const levels = ["Easy", "Standard", "Challenge"];
  const scenes = ["School", "Home", "Free time", "Food", "Around town", "Travel"];
  const dateFormat = new Intl.DateTimeFormat("en", {timeZone:"UTC", month:"short", day:"numeric", year:"numeric"});
  const dayMillis = 86400000, utcToJst = 9 * 3600000;
  const bank = (window.topicBank || []).flatMap((grade, g) =>
    grade.flatMap((rows, l) => rows.map(([question, template, words], i) =>
      ({id:`${g}-${l}-${i}`, grade:g+1, level:l, scene:Math.floor(i/2), question, template, words:words.split("|")}))));
  let mode = "today", lastBuiltIn = "", lastCustom = "", shownDay;
  const dayIndex = () => Math.floor((Date.now() + utcToJst) / dayMillis);
  const pool = () => bank.filter(t => (!grade.value || t.grade === Number(grade.value))
    && (!level.value || t.level === Number(level.value))
    && (!scene.value || t.scene === Number(scene.value)));
  function render(topic, nextMode) {
    mode = nextMode;
    todayBtn.setAttribute("aria-pressed", String(mode === "today"));
    drawBtn.setAttribute("aria-pressed", String(mode === "random"));
    byId("topic-mode").textContent = ({today:"Today's Question",random:"Topic Pick",custom:"Your Question"})[mode];
    const date = byId("topic-date");
    date.hidden = mode !== "today";
    if (mode === "today") {
      shownDay = dayIndex();
      const d = new Date(shownDay * dayMillis);
      date.dateTime = d.toISOString().slice(0,10);
      date.textContent = dateFormat.format(d);
    }
    byId("topic-result").textContent = topic?.question || "No questions found. Change a filter and try again.";
    byId("topic-tags").textContent = topic?.template
      ? `JHS ${topic.grade} · ${levels[topic.level]} · ${scenes[topic.scene]}` : "";
    answer.hidden = !topic?.template;
    example.hidden = true;
    example.textContent = "";
    choices.replaceChildren();
    if (!topic?.template) return;
    lastBuiltIn = topic.id;
    const [before, after] = topic.template.split("{word}");
    const slot = document.createElement("span");
    slot.className = "topic-blank";
    slot.textContent = "_____";
    frame.replaceChildren(before, slot, after);
    for (const word of topic.words) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = word;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const b of choices.children) b.setAttribute("aria-pressed", String(b === button));
        example.hidden = false;
        const filled = document.createElement("strong");
        filled.textContent = word;
        const label = document.createElement("span");
        label.className = "topic-kicker";
        label.textContent = "Example";
        example.replaceChildren(label, before, filled, after);
      });
      choices.append(button);
    }
  }
  function today() {
    const list = pool();
    byId("topic-count").textContent = `${list.length} questions`;
    const day = dayIndex();
    render(list[((day % list.length) + list.length) % list.length], "today");
  }
  function pick() {
    const list = pool();
    const candidates = list.length > 1 ? list.filter(topic => topic.id !== lastBuiltIn) : list;
    render(candidates[Math.floor(Math.random() * candidates.length)], "random");
  }
  for (const filter of [grade, level, scene]) filter.addEventListener("change", today);
  todayBtn.addEventListener("click", today);
  drawBtn.addEventListener("click", pick);
  byId("topic-custom-draw").addEventListener("click", () => {
    const list = [...new Set(byId("topic-list").value.split(/\r?\n/).map(s => s.trim()).filter(Boolean))];
    const note = byId("topic-custom-note");
    if (!list.length) { note.textContent = "Add at least one question."; return; }
    note.textContent = "";
    const candidates = list.length > 1 ? list.filter(question => question !== lastCustom) : list;
    lastCustom = candidates[Math.floor(Math.random() * candidates.length)];
    render({question:lastCustom}, "custom");
    byId("topic-result").scrollIntoView({block:"nearest"});
  });
  const checkDate = () => { if (mode === "today" && dayIndex() !== shownDay) today(); };
  document.addEventListener("visibilitychange", checkDate);
  setInterval(checkDate, 20000);
  today();
})();
