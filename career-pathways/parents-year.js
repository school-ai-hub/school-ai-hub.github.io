(() => {
 const YEAR = '2027';
 const KEY = 'career-pathways:parents:admission-year';
 const gate = document.getElementById('year-gate');
 const content = document.getElementById('main');
 const form = document.getElementById('year-form');
 const input = document.getElementById('admission-year');
 const msg = document.getElementById('year-status');
 const label = document.getElementById('year-reference');
 const skip = document.querySelector('.skip');
 label.textContent = YEAR;
 function reveal(focus) {
   gate.hidden = true;
   content.hidden = false;
   if (skip) skip.href = '#main';
   if (focus) {
     const heading = content.querySelector('h1');
     heading.tabIndex = -1;
     heading.focus();
   }
 }
 try { if (sessionStorage.getItem(KEY) === YEAR) { reveal(false); return; } } catch {}
 form.hidden = false;
 form.addEventListener('submit', event => {
   event.preventDefault();
   const year = input.value.normalize('NFKC').trim();
   if (!/^[0-9]{4}$/.test(year)) {
     msg.textContent = '入学する年を西暦4桁で入力してください。';
   } else if (year !== YEAR) {
     msg.textContent = '入力された年の資料は、このページにはありません。現在掲載しているのは' + YEAR + '年4月入学向けです。';
   } else {
     input.removeAttribute('aria-invalid');
     try { sessionStorage.setItem(KEY, YEAR); } catch {}
     reveal(true);
     return;
   }
   input.setAttribute('aria-invalid', 'true');
   input.focus();
 });
 input.addEventListener('input', () => {
   input.removeAttribute('aria-invalid');
   msg.textContent = '';
 });
})();
