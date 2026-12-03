document.querySelectorAll('.review-questions').forEach((list) => {
  const questions = Array.from(list.children);
  let current = 0;

  const controls = document.createElement('div');
  controls.className = 'review-controls';
  const progress = document.createElement('p');
  progress.className = 'review-progress';
  progress.setAttribute('aria-live', 'polite');
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = '前の問題';
  const next = document.createElement('button');
  next.type = 'button';
  controls.append(previous, next);
  list.before(progress);
  list.after(controls);

  function showQuestion(focus = false) {
    questions.forEach((question, index) => {
      question.hidden = index !== current;
    });
    progress.textContent = `${questions.length}問中 ${current + 1}問目`;
    previous.disabled = current === 0;
    next.textContent = current === questions.length - 1 ? '要点を確認' : '次の問題';
    if (focus) questions[current].querySelector('h3').focus();
  }

  previous.addEventListener('click', () => {
    current -= 1;
    showQuestion(true);
  });
  next.addEventListener('click', () => {
    if (current === questions.length - 1) {
      const takeaway = list.closest('section').nextElementSibling;
      const heading = takeaway.querySelector('h2');
      heading.tabIndex = -1;
      heading.focus();
      return;
    }
    current += 1;
    showQuestion(true);
  });

  showQuestion();
});
