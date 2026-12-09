const byId = id => document.getElementById(id);
function randomIndex(length) { return Math.floor(Math.random() * length); }
function readList(id) {
  return [...new Set(byId(id).value.split(/\r?\n/).map(value => value.trim()).filter(Boolean))];
}
let lastTopic = "";
byId("topic-draw").addEventListener("click", () => {
  const list = readList("topic-list");
  const candidates = list.length > 1 ? list.filter(topic => topic !== lastTopic) : list;
  lastTopic = candidates[randomIndex(candidates.length)] ?? "";
  byId("topic-result").textContent = lastTopic || "Add at least one question.";
});

