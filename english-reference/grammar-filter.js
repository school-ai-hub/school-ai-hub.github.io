(() => {
const select = document.getElementById('level-select');
if (!select) return;
const cards = Array.from(document.querySelectorAll('.grammar-tile'));
const count = document.querySelector('.level-count');
select.closest('label').hidden = false;
function refresh() {
 const level = select.value;
 let visible = 0;
 cards.forEach(card => {
  card.hidden = level !== 'all' && card.querySelector('.grade-tag')?.dataset.level !== level;
  if (!card.hidden) visible++;
 });
 count.textContent = visible ? visible + '項目' : 'この分類には該当する項目がありません。すべてを選んでください。';
}
select.addEventListener('change', refresh);
refresh();
})();
