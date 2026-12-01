const range = document.querySelector("#number-range");
const display = document.querySelector("#random-number");
const answer = document.querySelector("#number-answer");
const basic = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const tens = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
let number = 47;

function english(value) {
  if (value < 20) return basic[value];
  if (value < 100) return tens[Math.floor(value / 10) - 2] +
    (value % 10 ? "-" + basic[value % 10] : "");
  const place = value < 1000 ? 100 : 1000;
  const rest = value % place;
  return english(Math.floor(value / place)) + (place === 100 ? " hundred" : " thousand") +
    (rest ? " " + english(rest) : "");
}

function nextNumber() {
  const max = Number(range.value);
  const min = max === 100 ? 0 : max === 999 ? 101 : 1000;
  const previous = number >= min && number <= max ? number : null;
  number = min + Math.floor(Math.random() * (max - min + (previous === null ? 1 : 0)));
  if (previous !== null && number >= previous) number++;
  display.textContent = number.toLocaleString("en-US");
  answer.hidden = true;
  answer.textContent = "";
}

range.addEventListener("change", nextNumber);
document.querySelector("#next-number").addEventListener("click", nextNumber);
document.querySelector("#show-number-answer").addEventListener("click", () => {
  answer.hidden = false;
  answer.textContent = english(number);
});
nextNumber();
