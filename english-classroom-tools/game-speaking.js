/* Original classroom sample rounds. No external assets or word lists. */
(() => {
  'use strict';
  const showResult = window.ClassroomFeedback.set;

  const clueRounds = [
    { word: 'library', blocked: ['book', 'read', 'school'], help: ['Start with: “It is a place.”', 'What can you do there? Try: “You can ___ there.”'], ja: 'どんな場所か、そこで何ができるかを英語で説明してみよう。' },
    { word: 'umbrella', blocked: ['rain', 'wet', 'weather'], help: ['Start with: “It is a thing.”', 'Try: “You hold it over your head.”'], ja: '身に付けるものではなく、頭の上に持つもの。' },
    { word: 'bicycle', blocked: ['bike', 'ride', 'wheel'], help: ['Start with: “It is a thing.”', 'Try: “You can go to the park on it.”'], ja: 'それを使うと、公園などへ移動できます。' },
    {"word":"clock","blocked":["time","hour","watch"],"help":["It is a thing.","You can see it on a wall. It tells you when class starts."],"ja":"授業の始まりなどを知るために壁にあることがあります。"},
    {"word":"pizza","blocked":["cheese","food","round"],"help":["It is something you eat.","It often comes in slices in a box."],"ja":"箱に入っていて、切り分けて食べることがあります。"},
    {"word":"camera","blocked":["photo","picture","take"],"help":["It is a thing.","You use it to save memories of a trip."],"ja":"旅行の思い出を残すために使います。"},
    {"word":"teacher","blocked":["school","student","teach"],"help":["It is a person.","This person helps you learn new things."],"ja":"新しいことを学ぶのを助けてくれる人です。"},
    {"word":"beach","blocked":["sea","sand","water"],"help":["It is a place.","People go there in summer. They may build castles."],"ja":"夏に出かけて、お城を作ることもある場所です。"},
    {"word":"guitar","blocked":["music","play","string"],"help":["It is a thing.","You hold it and use your fingers to make sounds."],"ja":"手に持ち、指を使って音を出します。"},
    {"word":"hospital","blocked":["doctor","nurse","sick"],"help":["It is a place.","People go there when they need medical help."],"ja":"体の具合が悪いときに助けてもらいに行く場所です。"}
  ];
  const headRounds = [
    { word: 'penguin', picture: '🐧', help: ['Ask a group question: “Am I an animal?”', 'Try: “Can I fly?” or “Can I swim?”'], ja: '動物かどうかを聞いてから、飛べるか、泳げるかを聞いてみよう。' },
    { word: 'banana', picture: '🍌', help: ['Ask: “Am I food?”', 'Try: “Am I a fruit?” or “Am I yellow?”'], ja: '食べ物か、果物か、何色かを順に質問してみよう。' },
    { word: 'backpack', picture: '🎒', help: ['Ask: “Am I a thing?”', 'Try: “Do students use me?” or “Can you carry me?”'], ja: '学校で使うか、持ち運べるかを質問してみよう。' },
    {"word":"elephant","picture":"🐘","help":["Ask: “Am I an animal?”","Try: “Do I have a long nose?”"],"ja":"動物か、鼻が長いかを質問しよう。"},
    {"word":"pencil","picture":"✏️","help":["Ask: “Am I a school thing?”","Try: “Can you write with me?”"],"ja":"学校の道具か、書くために使うかを質問しよう。"},
    {"word":"orange","picture":"🍊","help":["Ask: “Am I a fruit?”","Try: “Am I usually orange?”"],"ja":"果物か、オレンジ色かを質問しよう。"},
    {"word":"soccer ball","picture":"⚽","help":["Ask: “Am I a sports thing?”","Try: “Can you kick me?”"],"ja":"スポーツの道具か、けるものかを質問しよう。"},
    {"word":"train","picture":"🚆","help":["Ask: “Am I a vehicle?”","Try: “Do I move on tracks?”"],"ja":"乗り物か、線路を走るかを質問しよう。"},
    {"word":"rabbit","picture":"🐇","help":["Ask: “Am I an animal?”","Try: “Do I have long ears?”"],"ja":"動物か、耳が長いかを質問しよう。"},
    {"word":"flower","picture":"🌷","help":["Ask: “Am I a plant?”","Try: “Can I grow in a garden?”"],"ja":"植物か、庭で育つかを質問しよう。"}
  ];
  const drawingRounds = [
    { word: 'kite', help: ['It is a toy.', 'It starts with K. It can go up in the sky.'], ja: '風がある日に空に上げるおもちゃです。' },
    { word: 'snowman', help: ['You can make it in winter.', 'It starts with S. You can give it a hat.'], ja: '冬に作るもので、帽子をかぶせることもあります。' },
    { word: 'apple', help: ['It is a fruit.', 'It starts with A. It can be red or green.'], ja: '赤や緑のものがある果物です。' },
    {"word":"apple","help":["A round fruit with a stem and a leaf.","It can be red or green."],"ja":"赤や緑の果物です。"},
    {"word":"fish","help":["An oval body, a tail and fins.","It swims in water."],"ja":"水の中を泳ぎます。"},
    {"word":"house","help":["A roof, walls, a window and a door.","People live in it."],"ja":"人が住む場所です。"},
    {"word":"cake","help":["A round slice of food with frosting and a candle.","You may eat it on your birthday."],"ja":"誕生日に食べることがあります。"},
    {"word":"clock","help":["A circle with a long hand and a short hand.","It tells you the time."],"ja":"時刻を知る道具です。"},
    {"word":"shoe","help":["A piece of footwear with laces and a sole.","You put it on your foot."],"ja":"足にはくものです。"},
    {"word":"flower","help":["Petals around a center, with a stem and leaves.","It can grow in a garden."],"ja":"庭などに咲く植物です。"}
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
    const { root, hint, progress } = ctx;
    let index = 0;
    let points = 0;
    root.classList.add('gd-stack');
    function render(focus = false) {
      const round = config.rounds[index]; progress.visit(index,config.rounds.length);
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
        points++; progress.clear();
        update();
        mark.setAttribute('aria-disabled', 'true');
        mark.textContent = 'Correct';
        mark.dataset.answer = 'correct';
      });
      const restart = action(progress.label(index,config.rounds.length), () => {
        if(progress.finishIfLast(index,config.rounds.length))return;
        index++;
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
    { name: 'Kim', icon: '🧢', glasses: false, hat: true, bag: true },
    {"name":"Mia","icon":"🧣","glasses":false,"hat":false,"bag":false,"scarf":true},
    {"name":"Noah","icon":"🧢","glasses":false,"hat":true,"bag":false,"scarf":true},
    {"name":"Ava","icon":"👓","glasses":true,"hat":false,"bag":false,"scarf":false},
    {"name":"Ben","icon":"🎒","glasses":false,"hat":false,"bag":true,"scarf":true},
    {"name":"Pat","icon":"👓","glasses":true,"hat":false,"bag":true,"scarf":true},
    {"name":"Kai","icon":"🧢","glasses":false,"hat":true,"bag":true,"scarf":true},
    {"name":"Emi","icon":"🙂","glasses":true,"hat":true,"bag":false,"scarf":true}
  ];
  const traits = [['glasses', 'glasses'], ['hat', 'a hat'], ['bag', 'a bag'], ['scarf', 'a scarf']];
  const mysteryPeople = [2, 3, 5, 6, 7, 8, 9, 10, 11, 12];

  function whoGame({ root, hint, progress }) {
    let round = 0;
    root.classList.add('gd-stack');
    function render(focus = false) {
      const target = people[mysteryPeople[round]]; progress.visit(round,mysteryPeople.length);
      const roster = round < 3 ? people.slice(0,6) : [target,...people.filter(p=>p!==target).slice((round-3)%5,(round-3)%5+5)];
      if(round>=3) roster.splice((round*5+1)%6,0,roster.shift());
      const questions = element('div', '', 'gd-actions');
      const board = element('div', '', 'gd-options');
      const status = element('p', 'Choose a question to start.', 'gd-notice');
      status.setAttribute('role', 'status');
      const guess = element('select');
      guess.setAttribute('aria-label', 'Your guess');
      for (const person of roster) guess.append(new Option(person.name, person.name));
      let focusButton;
      for (const [key, label] of traits) {
        const ask = action('Do they have ' + label + '?', () => {
          showResult(status, 'Do they have ' + label + '? ' + (target[key] ? 'Yes, they do.' : 'No, they don’t.'));
          ask.textContent = 'Do they have ' + label + '? ' + (target[key] ? 'Yes.' : 'No.');
          ask.setAttribute('aria-pressed', 'true');
        });
        ask.setAttribute('aria-pressed', 'false');
        focusButton ??= ask;
        questions.append(ask);
      }
      for (const person of roster) {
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
          progress.clear(); showResult(status, 'Correct! It’s ' + target.name + '.', 'correct');
        } else {
          showResult(status, 'Not yet. Ask another question and try again.', 'retry');
        }
      }), action(progress.label(round,mysteryPeople.length), () => {
        if(progress.finishIfLast(round,mysteryPeople.length))return;
        round++;
        render(true);
      }));
      const roundText = element('p', 'Round ' + (round + 1) + ' / ' + mysteryPeople.length, 'gd-notice');
      root.replaceChildren(element('p', 'Ask about the mystery person. Tap cards to rule them out. Then pick a name and check your guess.'),
        roundText, questions, status, board, controls);
      hint(['Look at these words: glasses, a hat, a bag, a scarf.', 'Say: “Do they have ___?” Rule out cards that do not match the answer.'],
        '帽子・眼鏡・かばん・マフラーのどれを持っているか質問し、答えと合わない人を消そう。');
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
