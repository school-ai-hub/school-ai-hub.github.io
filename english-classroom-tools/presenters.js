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
