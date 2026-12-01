const paths = {"GHOST":[0,1,2,3,4],"CANDY":[19,29,39,49,59],"WITCH":[12,23,34,45,56],"PUMPKIN":[90,91,92,93,94,95,96],"COSTUME":[20,30,40,50,60,70,80],"BAT":[32,43,54],"SPIDER":[62,63,64,65,66,67],"TREAT":[7,17,27,37,47]};
const hunt = document.querySelector("#word-grid");
const huntStatus = document.querySelector("#hunt-status");
const wordLabels = [...document.querySelectorAll("#hunt-list li")];
const found = new Set();
let first = null;

hunt.addEventListener("click", event => {
  const cell = event.target.closest("[data-cell]");
  if (!cell) return;
  const selected = Number(cell.dataset.cell);
  if (first === null) {
    first = selected;
    cell.setAttribute("aria-pressed", "true");
    huntStatus.textContent = "最後の文字も選ぼう。";
    return;
  }
  const match = Object.entries(paths).find(([, path]) =>
    (path[0] === first && path.at(-1) === selected) ||
    (path[0] === selected && path.at(-1) === first));
  hunt.children[first].setAttribute("aria-pressed", "false");
  first = null;
  if (!match) {
    huntStatus.textContent = "別の組み合わせをためそう。 " + found.size + " / " + wordLabels.length + " 語";
    return;
  }
  const [word, path] = match;
  found.add(word);
  wordLabels.find(label => label.dataset.word === word).textContent = word + " ✓";
  path.forEach(index => hunt.children[index].classList.add("found"));
  huntStatus.textContent = found.size === wordLabels.length ? "全部見つけたよ！" :
    word + " を発見。 " + found.size + " / " + wordLabels.length + " 語";
});

document.querySelector("#hunt-reset").addEventListener("click", () => {
  first = null;
  found.clear();
  for (const cell of hunt.children) {
    cell.setAttribute("aria-pressed", "false");
    cell.classList.remove("found");
  }
  wordLabels.forEach(label => label.textContent = label.dataset.word);
  huntStatus.textContent = "0 / " + wordLabels.length + " 語";
  hunt.children[0].focus();
});

const inputs = [...document.querySelectorAll("#cross-grid input")];
const crossStatus = document.querySelector("#cross-status");
inputs.forEach(input => input.addEventListener("input", () => {
  input.value = input.value.normalize("NFKC").replace(/[^a-z]/gi, "").toUpperCase().slice(0, 1);
  input.parentElement.classList.remove("correct", "incorrect");
  input.removeAttribute("aria-invalid");
  crossStatus.textContent = "";
}));
document.querySelector("#cross-check").addEventListener("click", () => {
  let correct = 0;
  let empty = 0;
  inputs.forEach(input => {
    const matches = input.value === input.dataset.letter;
    const wrong = Boolean(input.value) && !matches;
    correct += Number(matches);
    empty += Number(!input.value);
    input.parentElement.classList.toggle("correct", matches);
    input.parentElement.classList.toggle("incorrect", wrong);
    input.setAttribute("aria-invalid", String(wrong));
  });
  crossStatus.textContent = correct === inputs.length ? "全問正解！" :
    inputs.length + "マス中" + correct + "マス正解。空欄は" + empty + "マス。";
});
document.querySelector("#cross-reset").addEventListener("click", () => {
  inputs.forEach(input => {
    input.value = "";
    input.dispatchEvent(new Event("input"));
  });
  inputs[0].focus();
});
