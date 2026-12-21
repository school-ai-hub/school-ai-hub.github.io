/* Original classroom sample rounds. No external assets or word lists. */
(() => {
  'use strict';
  const showResult = window.ClassroomFeedback.set;

  const clueRounds = [
    { word: 'library', blocked: ['book', 'read', 'school'], help: ['Start with: “It is a place.”', 'What can you do there? Try: “You can ___ there.”'], ja: 'どんな場所か、そこで何ができるかを英語で説明してみよう。' },
    { word: 'umbrella', blocked: ['rain', 'wet', 'weather'], help: ['Start with: “It is a thing.”', 'Try: “You hold it over your head.”'], ja: '身に付けるものではなく、頭の上に持つもの。' },
    { word: 'bicycle', blocked: ['bike', 'ride', 'wheel'], help: ['Start with: “It is a thing.”', 'Try: “You can go to the park on it.”'], ja: 'それを使うと、公園などへ移動できます。' }
  ];
  const headRounds = [
    { word: 'penguin', picture: '🐧', help: ['Ask a group question: “Am I an animal?”', 'Try: “Can I fly?” or “Can I swim?”'], ja: '動物かどうかを聞いてから、飛べるか、泳げるかを聞いてみよう。' },
    { word: 'banana', picture: '🍌', help: ['Ask: “Am I food?”', 'Try: “Am I a fruit?” or “Am I yellow?”'], ja: '食べ物か、果物か、何色かを順に質問してみよう。' },
    { word: 'backpack', picture: '🎒', help: ['Ask: “Am I a thing?”', 'Try: “Do students use me?” or “Can you carry me?”'], ja: '学校で使うか、持ち運べるかを質問してみよう。' }
  ];
  const drawingRounds = [
    { word: 'kite', help: ['It is a toy.', 'It starts with K. It can go up in the sky.'], ja: '風がある日に空に上げるおもちゃです。' },
    { word: 'snowman', help: ['You can make it in winter.', 'It starts with S. You can give it a hat.'], ja: '冬に作るもので、帽子をかぶせることもあります。' },
    { word: 'apple', help: ['It is a fruit.', 'It starts with A. It can be red or green.'], ja: '赤や緑のものがある果物です。' }
  ];

  function element(tag, text = '', classes = '') {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (classes) node.className = classes;
    return node;
  }

  function action(text, callback) {
    const btn = element('button', text);
    btn.type = 'button';
    btn.addEventListener('click', callback);
    return btn;
  }

  function drawingArea() {
    const section = element('section', '', 'gd-stack');
    section.setAttribute('aria-label', 'Drawing area');
    const canvas = element('canvas');
    canvas.width = 720;
    canvas.height = 400;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Drawing canvas. You can also draw on the classroom board.');
    canvas.style.cssText = 'width:100%;height:auto;display:block;border:2px solid currentColor;border-radius:.4rem;background:white;touch-action:none';
    const brush = canvas.getContext('2d');
    brush.strokeStyle = brush.fillStyle = '#172b43';
    brush.lineWidth = 5;
    brush.lineCap = 'round';
    let active = null;
    function position(event) {
      const rect = canvas.getBoundingClientRect();
      return [(event.clientX - rect.left) * canvas.width / rect.width,
        (event.clientY - rect.top) * canvas.height / rect.height];
    }
    canvas.addEventListener('pointerdown', event => {
      if (active !== null || event.button !== 0) return;
      active = event.pointerId;
      canvas.setPointerCapture?.(active);
      const [x, y] = position(event);
      brush.beginPath();
      brush.arc(x, y, brush.lineWidth / 2, 0, 2 * Math.PI);
      brush.fill();
      brush.beginPath();
      brush.moveTo(x, y);
    });
    canvas.addEventListener('pointermove', event => {
      if (active !== event.pointerId) return;
      const [x, y] = position(event);
      brush.lineTo(x, y);
      brush.stroke();
      brush.beginPath();
      brush.moveTo(x, y);
    });
    for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      canvas.addEventListener(eventName, event => { if (active === event.pointerId) active = null; });
    }
    const controls = element('div', '', 'gd-actions');
    controls.append(action('Clear Drawing', () => brush.clearRect(0, 0, canvas.width, canvas.height)));
    section.append(canvas, controls, element('small', 'Draw here with a mouse or finger, or use the classroom board.'));
    return section;
  }

  // The card is not a private screen. The watching role must look away while it is shown.
  function cardGame(ctx, config) {
    const { root, hint } = ctx;
    let index = 0;
    let points = 0;
    root.classList.add('gd-stack');
    function render(focus = false) {
      const round = config.rounds[index];
      let scored = false;
      const counter = element('p', '', 'gd-notice');
      counter.setAttribute('role', 'status');
      const update = () => showResult(counter, (scored ? 'Correct! ' : '') + 'Round ' + (index + 1) + ' / ' + config.rounds.length + ' · Points: ' + points, scored ? 'correct' : '');
      update();
      const secret = element('div', '', 'gd-notice');
      secret.id = 'gd-speaking-secret';
      secret.hidden = true;
      secret.append(element('strong', round.picture ? round.picture + ' ' + round.word : round.word));
      if (round.blocked) secret.append(element('p', 'Do not say: ' + round.blocked.join(' · ')));
      const show = action(config.show, () => {
        secret.hidden = !secret.hidden;
        show.setAttribute('aria-expanded', String(!secret.hidden));
        show.textContent = secret.hidden ? config.show : 'Hide Card';
      });
      show.setAttribute('aria-controls', secret.id);
      show.setAttribute('aria-expanded', 'false');
      const mark = action('Mark Correct', () => {
        if (scored) return;
        scored = true;
        points++;
        update();
        mark.setAttribute('aria-disabled', 'true');
        mark.textContent = 'Correct';
        mark.dataset.answer = 'correct';
      });
      const restart = action(index === config.rounds.length - 1 ? 'Play Again' : 'Next Round', () => {
        if (index === config.rounds.length - 1) { index = 0; points = 0; }
        else index++;
        render(true);
      });
      const controls = element('div', '', 'gd-actions');
      controls.append(show, mark, restart);
      root.replaceChildren(element('p', config.rules), counter, controls, secret);
      if (config.drawing) root.append(drawingArea());
      hint(round.help, round.ja);
      if (focus) show.focus();
    }
    render();
  }

  const people = [
    { name: 'Alex', icon: '👓', glasses: true, hat: false, bag: true },
    { name: 'Sam', icon: '🧢', glasses: false, hat: true, bag: false },
    { name: 'Jo', icon: '🎒', glasses: false, hat: false, bag: true },
    { name: 'Lee', icon: '🎩', glasses: true, hat: true, bag: false },
    { name: 'Riley', icon: '🙂', glasses: false, hat: false, bag: false },
    { name: 'Kim', icon: '🧢', glasses: false, hat: true, bag: true }
  ];
  const traits = [['glasses', 'glasses'], ['hat', 'a hat'], ['bag', 'a bag']];
  const mysteryPeople = [2, 3, 5];

  function whoGame({ root, hint }) {
    let round = 0;
    root.classList.add('gd-stack');
    function render(focus = false) {
      const target = people[mysteryPeople[round]];
      const questions = element('div', '', 'gd-actions');
      const board = element('div', '', 'gd-options');
      const status = element('p', 'Choose a question to start.', 'gd-notice');
      status.setAttribute('role', 'status');
      const guess = element('select');
      guess.setAttribute('aria-label', 'Your guess');
      for (const person of people) guess.append(new Option(person.name, person.name));
      let focusButton;
      for (const [key, label] of traits) {
        const ask = action('Do they have ' + label + '?', () => {
          showResult(status, 'Do they have ' + label + '? ' + (target[key] ? 'Yes, they do.' : 'No, they don’t.'));
          ask.setAttribute('aria-pressed', 'true');
        });
        ask.setAttribute('aria-pressed', 'false');
        focusButton ??= ask;
        questions.append(ask);
      }
      for (const person of people) {
        const description = traits.filter(([key]) => person[key]).map(([, label]) => label).join(', ') || 'no extras';
        const card = action(person.icon + ' ' + person.name + ': ' + description, () => {
          const crossed = card.getAttribute('aria-pressed') !== 'true';
          card.setAttribute('aria-pressed', String(crossed));
          card.style.textDecoration = crossed ? 'line-through' : '';
        });
        card.setAttribute('aria-pressed', 'false');
        card.setAttribute('aria-label', 'Rule out ' + person.name + ': ' + description);
        board.append(card);
      }
      const controls = element('div', '', 'gd-actions');
      const guessLabel = element('label', 'Your guess ');
      guessLabel.append(guess);
      controls.append(guessLabel, action('Check Guess', () => {
        if (guess.value === target.name) {
          showResult(status, 'Correct! It’s ' + target.name + '.', 'correct');
        } else {
          showResult(status, 'Not yet. Ask another question and try again.', 'retry');
        }
      }), action(round === mysteryPeople.length - 1 ? 'Play Again' : 'Next Round', () => {
        round = (round + 1) % mysteryPeople.length;
        render(true);
      }));
      const roundText = element('p', 'Round ' + (round + 1) + ' / ' + mysteryPeople.length, 'gd-notice');
      root.replaceChildren(element('p', 'Ask about the mystery person. Tap cards to rule them out. Then pick a name and check your guess.'),
        roundText, questions, status, board, controls);
      hint(['Look at these words: glasses, a hat, a bag.', 'Say: “Do they have ___?” Rule out cards that do not match the answer.'],
        '帽子・眼鏡・かばんのどれを持っているか質問し、答えと合わない人を消そう。');
      if (focus) focusButton.focus();
    }
    render();
  }

  Object.assign(window.GameDemos ??= {}, {
    taboo: {
      title: 'No-Word Clues', desc: 'Explain a word without saying the words on the card.', group: 'speaking',
      mount(ctx) { cardGame(ctx, { rounds: clueRounds, show: 'Show Speaker’s Card',
        rules: 'Guessers, look away while the speaker reads the card. Hide it, then give clues in English. Do not use the words on the card. Mark a correct guess to score.' }); }
    },
    hedbanz: {
      title: 'What Am I?', desc: 'Ask yes/no questions to find your mystery card.', group: 'speaking',
      mount(ctx) { cardGame(ctx, { rounds: headRounds, show: 'Show Card to Class',
        rules: 'The guesser faces away from the screen. Show the card to the class, then hide it. The guesser asks yes/no questions in English. Mark a correct guess to score.' }); }
    },
    guesswho: {
      title: 'Who Is It?', desc: 'Ask questions and rule out the people who do not match.', group: 'speaking',
      mount: whoGame
    },
    draw: {
      title: 'Draw and Guess', desc: 'Draw a picture and let the class guess the English word.', group: 'speaking',
      mount(ctx) { cardGame(ctx, { rounds: drawingRounds, show: 'Show Artist’s Card', drawing: true,
        rules: 'Guessers, look away while the artist reads the card. Hide it and draw the word without letters or numbers. Mark a correct guess to score.' }); }
    }
  });
})();
