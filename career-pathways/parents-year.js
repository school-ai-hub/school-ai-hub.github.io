(() => {
  // 入学年度を更新するときは、この値と各資料の公式日程をいっしょに確認する。
  // 例: '2028' にすると、コードは 202801 / 202802 / 202803。
  // 公開資料の取り違え防止用。アクセス制御や認証ではない。
  const YEAR = '2027';
  const gate = document.getElementById('year-gate');
  if (!gate || !/^(01|02|03)$/.test(gate.dataset.part)) return;
  const part = gate.dataset.part;
  const expected = YEAR + part;
  const key = 'career-pathways:parents:meeting:' + expected;
  const content = document.getElementById('main');
  const form = document.getElementById('year-form');
  const input = document.getElementById('admission-year');
  const msg = document.getElementById('year-status');
  const skip = document.querySelector('.skip');
  document.querySelectorAll('[data-meeting-year]').forEach(label => { label.textContent = YEAR; });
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
  try { if (sessionStorage.getItem(key) === 'opened') { reveal(false); return; } } catch {}
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const code = input.value.normalize('NFKC').trim();
    if (code !== expected) {
      msg.textContent = /^[0-9]{6}$/.test(code)
        ? 'この資料のコードと一致しません。学校からの案内をご確認ください。'
        : '資料コードを6桁の数字で入力してください。';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    try { sessionStorage.setItem(key, 'opened'); } catch {}
    reveal(true);
  });
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    msg.textContent = '';
  });
})();
