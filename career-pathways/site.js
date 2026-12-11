'use strict';
for (const control of document.querySelectorAll('[data-copy]')) {
  control.hidden = false;
  control.addEventListener('click', async () => {
    const sheet = document.getElementById(control.dataset.copy);
    const status = control.closest('.actions').querySelector('[role=status]');
    const plain = sheet.innerText.trim();
    try {
      if (navigator.clipboard?.write && window.ClipboardItem) {
        try {
          await navigator.clipboard.write([new ClipboardItem({
            'text/plain': new Blob([plain], {type:'text/plain'}),
            'text/html': new Blob([sheet.innerHTML], {type:'text/html'})
          })]);
        } catch {
          await navigator.clipboard.writeText(plain);
        }
      } else {
        await navigator.clipboard.writeText(plain);
      }
      status.textContent = 'コピーしました。学校のOneNoteの自分のページに貼り付けてください。';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(sheet);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'シートを選択しました。端末のコピー操作でコピーしてください。';
    }
  });
}
