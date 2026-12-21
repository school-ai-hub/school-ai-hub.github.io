(() => {
  'use strict';
  const showResult = window.ClassroomFeedback.set;
  function el(tag, text, cls) {
    const n = document.createElement(tag);
    if (text !== undefined && text !== null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function btn(text, action, cls) {
    const n = el('button', text, cls);
    n.type = 'button'; n.addEventListener('click', action);
    return n;
  }
  function bar(...items) { const n = el('div', null, 'gd-actions gp-actions'); n.append(...items); return n; }
  function notice() { const n = el('p', '', 'gd-notice'); n.setAttribute('role','status'); return n; }
  function input(label, limit=30) {
    const n = el('input'); n.type = 'text'; n.setAttribute('aria-label', label); n.maxLength = limit;
    n.setAttribute('autocapitalize','none'); n.setAttribute('autocomplete','off'); n.spellcheck = false;
    return n;
  }
  const clean = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
  function form(field, action, caption) {
    const box = el('form', null, 'gd-actions gp-actions');
    const submit = el('button', caption);
    box.append(field, submit);
    box.addEventListener('submit', e => { e.preventDefault(); action(); });
    return box;
  }
  function resetControls(next, restart) { return bar(btn('Next Round', next), btn('Start Again', restart)); }

  /* [word, row, column, direction, clue, Japanese] */
  const cross = [
    [
      ['CAT', 1, 0, 'Across', 'A pet that says “meow”.', 'ネコ'],
      ['BAG', 0, 1, 'Down', 'You carry your books in it.', 'かばん'],
      ['HAT', -1, 2, 'Down', 'You wear it on your head.', '帽子'],
    ],
    [
      ['SUN', 1, 0, 'Across', 'It gives us light in the day.', '太陽'],
      ['BUS', 0, 1, 'Down', 'A large vehicle with many seats.', 'バス'],
      ['NET', 1, 2, 'Down', 'You can catch fish with this.', '網'],
    ],
    [
      ['FISH', 1, 0, 'Across', 'An animal that lives in water.', '魚'],
      ['PIG', 0, 1, 'Down', 'A farm animal that says “oink”.', 'ブタ'],
      ['SUN', 1, 2, 'Down', 'It is bright in the sky in the day.', '太陽'],
    ],
  ];

  function crossword({root,hint}) {
    let round = 0;
    function paint(moveFocus) {
      const words = cross[round];
      const cells = new Map(), starts = new Map();
      words.forEach(([word,row,col,dir,clue,ja],i) => {
        const key = row+','+col;
        starts.set(key,i+1);
        [...word].forEach((letter,j) => {
          const r = row+(dir==='Down'?j:0), c = col+(dir==='Across'?j:0), k = r+','+c;
          if (cells.has(k) && cells.get(k).letter !== letter) throw new Error('Crossword conflict');
          cells.set(k,{r,c,letter});
        });
      });
      const coords = [...cells.values()], rows = [Math.min(...coords.map(x=>x.r)), Math.max(...coords.map(x=>x.r))], cols = [Math.min(...coords.map(x=>x.c)), Math.max(...coords.map(x=>x.c))];
      const title = el('h3', 'Fill in the words · '+(round+1)+'/'+cross.length);
      title.tabIndex=-1;
      const board = el('div',null,'gp-cross-grid');
      board.style.setProperty('--gp-cols', cols[1]-cols[0]+1);
      board.setAttribute('aria-label','Crossword grid');
      const fields = new Map(), feedback = notice();
      for(let r=rows[0];r<=rows[1];r++) for(let c=cols[0];c<=cols[1];c++){
        const k=r+','+c, cell = el('div',null,'gp-cross-cell'); board.append(cell);
        if(!cells.has(k)){cell.classList.add('gp-block');cell.setAttribute('aria-hidden','true');continue;}
        const n = input('Row '+(r-rows[0]+1)+', column '+(c-cols[0]+1)+(starts.has(k)?', word '+starts.get(k):''), 1);
        n.autocapitalize = 'characters';
        n.addEventListener('input',()=>{ n.value=n.value.replace(/[^a-z]/ig,'').toUpperCase(); n.removeAttribute('aria-invalid'); n.classList.remove('gp-good'); });
        n.addEventListener('keydown',e=>{
          const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
          if(!d)return; const dest=fields.get((r+d[0])+','+(c+d[1])); if(dest){e.preventDefault();dest.focus();}
        });
        fields.set(k,n);
        if(starts.has(k)) { const index=el('span',starts.get(k),'gp-index');index.setAttribute('aria-hidden','true');cell.append(index); }
        cell.append(n);
      }
      const clues = el('ol',null,'gp-clues');
      words.forEach(([word,r,c,dir,clue],i)=>{ const li=el('li');li.append(btn(dir+': '+clue+' ('+word.length+' letters)',()=>fields.get(r+','+c).focus()));clues.append(li); });
      const check = btn('Check Letters',()=>{
        let right=0, filled=0;
        fields.forEach((f,k)=>{const val=f.value, ok=val===cells.get(k).letter; if(val)filled++;if(ok)right++;
          f.classList.toggle('gp-good',ok);if(val&&!ok)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid');
        });
        showResult(feedback,right===fields.size?'Well done! All letters are right.':right+' letters are right. '+(filled<fields.size?'Fill in the empty spaces.':'Look at the marked letters and try again.'),right===fields.size?'correct':right||filled<fields.size?'partial':'retry');
      });
      hint(['Across goes right. Down goes down. Start where you see the clue number.',words.map(([w],i)=>(i+1)+'. '+w[0]+'…').join('  ')],words.map((item,i)=>(i+1)+'. '+item[5]).join(' / '));
      root.replaceChildren(title,el('p','Read each clue. Put one letter in each space.'),board,clues,bar(check),feedback,resetControls(()=>{round=(round+1)%cross.length;paint(true);},()=>paint(true)));
      if(moveFocus)title.focus();
    }
    paint(false);
  }

  const searches = [
    {title:'Pets and Animals', rows:['CATPX','LIDOE','ACEGM','MRDOG','BIRDY'], words:[['CAT','A pet that says “meow”.','ネコ',[0,0],[0,2]],['DOG','A pet that barks.','イヌ',[3,2],[3,4]],['BIRD','An animal with wings and feathers.','鳥',[4,0],[4,3]]]},
    {title:'Food',rows:['CAKEX','PMLIJ','IRRSU','ZQEGI','ZMLYC','AXTSE'],words:[['CAKE','You may eat it on your birthday.','ケーキ',[0,0],[0,3]],['PIZZA','It is round and often has cheese.','ピザ',[1,0],[5,0]],['JUICE','A drink made from fruit.','ジュース',[1,4],[5,4]]]},
    {title:'School',rows:['BOOKR','EASKU','PENML','LIXPE','MAPQR'],words:[['BOOK','You read it.','本',[0,0],[0,3]],['PEN','You write with it.','ペン',[2,0],[2,2]],['MAP','It shows where places are.','地図',[4,0],[4,2]],['RULER','It helps you draw straight lines.','定規',[0,4],[4,4]]]}
  ];
  function wordSearch({root,hint}) {
    let round=0;
    function paint(moveFocus){
      const {title,rows,words}=searches[round];
      const name=el('h3',title+' · '+(round+1)+'/'+searches.length);name.tabIndex=-1;
      const board=el('div',null,'gp-search-grid'), feedback=notice(), checklist=el('ul',null,'gp-word-list');
      board.style.setProperty('--gp-cols',rows[0].length);
      board.setAttribute('aria-label','Word search grid');
      const found = new Set(), buttons=new Map(), labels=new Map();
      let first = null;
      const key=(r,c)=>r+','+c;
      function select(r,c){
        const current=buttons.get(key(r,c));
        if(!first){first=[r,c];current.classList.add('gp-picked');current.setAttribute('aria-pressed','true');showResult(feedback,'Now choose the last letter.');return;}
        const [a,b]=first;
        const prev=buttons.get(key(a,b)); prev.classList.remove('gp-picked');prev.setAttribute('aria-pressed','false');first=null;
        const dr=r-a,dc=c-b, len=Math.max(Math.abs(dr),Math.abs(dc));
        if(!len){showResult(feedback,'Selection cleared. Choose a new first letter.');return;}
        if(dr&&dc&&Math.abs(dr)!==Math.abs(dc)){showResult(feedback,'Choose a straight line. Try again.','retry');return;}
        const line=Array.from({length:len+1},(_,i)=>[a+i*Math.sign(dr),b+i*Math.sign(dc)]);
        const text=line.map(([x,y])=>rows[x][y]).join('');
        const item=words.find(([w])=>w===text||w===[...text].reverse().join(''));
        if(!item){showResult(feedback,'That is not a word on this list. Try again.','retry');return;}
        const [word]=item;
        if(found.has(word)){showResult(feedback,'You found '+word+' already.');return;}
        found.add(word);
        line.forEach(([x,y])=>buttons.get(key(x,y)).classList.add('gp-found'));
        labels.get(word).textContent=word+' ✓';
        showResult(feedback,found.size===words.length?'Well done! You found all the words.':'You found '+word+'! '+(words.length-found.size)+' left.','correct');
      }
      rows.forEach((row,r)=>[...row].forEach((ch,c)=>{
        const n=btn(ch,()=>select(r,c)); n.setAttribute('aria-label',ch+', row '+(r+1)+', column '+(c+1));n.setAttribute('aria-pressed','false');buttons.set(key(r,c),n);board.append(n);
      }));
      words.forEach(([w])=>{const li=el('li',w); labels.set(w,li);checklist.append(li);});
      hint(['Find a word from the list. Pick its first letter, then its last letter.',words.map(([w,,,pos])=>w+' starts in row '+(pos[0]+1)+'.').join(' ')],words.map(([w,c,ja])=>w+' = '+ja).join(' / '));
      root.replaceChildren(name,el('p','Find the words below. Choose the first and last letters of a word.'),checklist,board,feedback,resetControls(()=>{round=(round+1)%searches.length;paint(true);},()=>paint(true)));
      if(moveFocus)name.focus();
    }
    paint(false);
  }

  const mysteryWords = [
    {word:'apple', hints:['It is a fruit.','It can be red or green. It starts with A.'], jp:'くだものです。赤や緑のものがあります。', example:'fruit', example2:'red'},
    {word:'book', hints:['You can find it in a library.','It has pages. It starts with B.'], jp:'図書館にあります。ページがあります。', example:'pages', example2:'read'},
    {word:'train', hints:['It helps people travel.','It moves on tracks. It starts with T.'], jp:'人を運ぶ乗り物です。線路の上を走ります。', example:'tracks', example2:'station'},
  ];
  function oneClue({root,hint}) {
    let round=0, phase='start', clues=[], last='';
    function redraw(moveFocus) {
      const data=mysteryWords[round], status=notice(), title=el('h3','Round '+(round+1)+'/'+mysteryWords.length);
      title.tabIndex=-1;
      const swap=(p,focus=true)=>{phase=p;redraw(focus);};
      const restart=()=>{clues=[];last='';swap('start');};
      const next=()=>{round=(round+1)%mysteryWords.length;restart();};
      let body=[];
      if(phase==='start'){
        hint(['One person guesses. Other players write one word each.', 'Say “Pass the screen” before the word appears.'], '一人が答えを考え、ほかの人は英語のヒントを一語ずつ書きます。');
        body=[el('p','Choose one guesser. The guesser looks away. Give the screen to the clue writers.'),bar(btn('I Am a Clue Writer',()=>swap('clues')))];
      }else if(phase==='clues'){
        hint(['Write one English word. Do not use the answer or part of it.', 'Example clue: '+data.example+'.'], '答えや答えの一部を使わず、英語で一語のヒントを書きます。');
        const clue=input('One English clue');clue.placeholder='One English word';
        const count=el('p',clues.length+' clues added. Earlier clues stay hidden.');
        function add(){
          const v=clean(clue.value);
          if(!/^[a-z]+$/.test(v)){status.textContent='Write one English word.';return;}
          if(v===data.word || (v.length>=3 && data.word.includes(v)) || v.includes(data.word)){status.textContent='Try a clue that does not use the answer.';return;}
          clues.push(v);clue.value=''; count.textContent=clues.length+' clues added. Earlier clues stay hidden.';status.textContent='Clue saved. Pass the screen to the next writer.';clue.focus();
        }
        body=[el('p','Clue writers only. Do not show the guesser.'),el('p',data.word.toUpperCase(),'gp-secret'),count,form(clue,add,'Save Clue'),
          bar(btn('Use Two Sample Clues',()=>{clues.push(data.example,data.example2);swap('handoff');}),btn('Hide Word and Pass Screen',()=>{if(!clues.length){status.textContent='Add a clue first, or try the sample clues.';return;}swap('handoff');}))];
      }else if(phase==='handoff'){
        hint(['The answer is hidden now. Give the screen to the guesser.', 'Show only the clues that are different.'], 'お題を隠しました。答える人に画面を渡します。');
        body=[el('p','The secret word is hidden. Give the screen to the guesser.'),bar(btn('I Am the Guesser',()=>swap('guess')))];
      }else if(phase==='guess'){
        const frequency=new Map();clues.forEach(c=>frequency.set(c,(frequency.get(c)||0)+1));
        const safe=clues.filter(c=>frequency.get(c)===1), removed=clues.length-safe.length;
        hint(data.hints,data.jp);
        const guess=input('Your guess');guess.placeholder='Your guess';
        const clueList=el('ul',null,'gp-word-list');safe.forEach(v=>clueList.append(el('li',v)));
        body=[el('p',removed?removed+' clues were removed because they were the same.':'All clues are different.'),safe.length?clueList:el('p','No clues are left. Use a hint and try!'),
          form(guess,()=>{const v=clean(guess.value);if(!v){status.textContent='Write a guess first.';return;}last=v;swap('answer');},'Check Guess'),bar(btn('See Answer',()=>swap('answer')))];
      }else{
        hint(['Read the word aloud.', 'Make a short sentence with the word.'], '単語を声に出して読み、短い文を作ってみましょう。');
        const result=el('p');
        showResult(result,last===data.word?'You got it!':last?'Good try. Here is the answer.':'Here is the answer.',last===data.word?'correct':last?'retry':'review');
        body=[result,el('p',data.word.toUpperCase(),'gp-secret'),resetControls(next,restart)];
      }
      root.replaceChildren(title,...body,status);
      if(moveFocus)title.focus();
    }
    redraw(false);
  }

  const linkRounds=[
    {clue:'Farm', targets:['cow','pig','horse'], others:['train','apple','hat','moon','bed','pencil'], hints:['Look for animals.', 'One of them gives milk. One says “oink”. You can ride the last one.'], jp:'農場にいる動物を探します。'},
    {clue:'Classroom', targets:['desk','pencil','ruler'], others:['fish','banana','boat','bread','sun','doorbell'], hints:['Look for things students use in class.', 'You sit at one, write with one, and draw lines with one.'], jp:'教室で勉強するときに使う物を探します。'},
    {clue:'Fruit', targets:['apple','banana','grape'], others:['car','cat','shirt','book','egg','desk'], hints:['Look for things that grow on trees or other plants and are often sweet.', 'One can be red, one is long and yellow, and the last grows in bunches.'], jp:'くだものを3つ探します。'},
  ];
  function wordLinks({root,hint}){
    let round=0, keyShown=false, wrong=0, picked=new Set();
    function build(focus, status=''){
      const data=linkRounds[round], title=el('h3','Find three connected words · '+(round+1)+'/'+linkRounds.length); title.tabIndex=-1;
      const board=el('div',null,'gp-links-grid'), report=notice();
      const list=el('ul',null,'gp-word-list');
      const keyBtn=btn(keyShown?'Hide Teacher Key':'Teacher / Clue Giver Key',()=>{keyShown=!keyShown;build(true);});
      keyBtn.setAttribute('aria-expanded',String(keyShown));
      const first=el('p','One clue points to three words. Read the clue aloud and choose the words.');
      const scoreMessage=()=> 'You found all three words! '+wrong+(wrong===1?' extra guess.':' extra guesses.');
      const controls=resetControls(()=>{round=(round+1)%linkRounds.length;picked=new Set();wrong=0;keyShown=false;build(true);},()=>{picked=new Set();wrong=0;keyShown=false;build(true);});
      if(keyShown){
        data.targets.forEach(word=>list.append(el('li',word)));
        hint(['The game board is hidden while the key is open.','Hide the key before you show the board to your team.'],'チームに画面を見せる前に、先生用の答えを閉じてください。');
        root.replaceChildren(title,el('p','Teacher / clue giver only. Hide this key before showing the screen.'),el('p','Clue: '+data.clue+' · 3 words'),list,bar(keyBtn),controls);
      }else{
        const order=[data.others[0],data.targets[0],data.others[1],data.targets[1],data.others[2],data.others[3],data.others[4],data.targets[2],data.others[5]];
        const won=picked.size===3;
        order.forEach(word=>{
          const choice=btn((picked.has(word)?'✓ ':'')+word,()=>{
            if(picked.has(word)||picked.size===3)return;
            if(data.targets.includes(word)){
              picked.add(word); choice.textContent='✓ '+word;choice.setAttribute('aria-disabled','true');choice.classList.add('gp-good');
              if(picked.size===3){
                showResult(report,scoreMessage(),'correct');
                for(const tile of board.children)tile.setAttribute('aria-disabled','true');
              }else showResult(report,'Nice! '+picked.size+' of 3 found.','correct');
            }else {wrong++;showResult(report,word+' does not fit this clue. Try again.','retry');}
          });
          if(picked.has(word))choice.classList.add('gp-good');
          choice.setAttribute('aria-disabled',String(picked.has(word)||won));board.append(choice);
        });
        showResult(report,status||(won?scoreMessage():picked.size+' of 3 found.'),won?'correct':'');
        hint(data.hints,data.jp);
        root.replaceChildren(title,first,el('p','Clue: '+data.clue+' · 3 words','gp-secret'),board,report,bar(keyBtn),controls);
      }
      if(focus)title.focus();
    }
    build(false);
  }
  Object.assign(window.GameDemos ??= {}, {
    crossword:{title:'Crossword',desc:'Read clues and fill in the words.',group:'words',mount:crossword},
    wordSearch:{title:'Word Search',desc:'Find English words in a letter grid.',group:'words',mount:wordSearch},
    oneClue:{title:'One Clue',desc:'Write one-word clues and guess together.',group:'speaking',mount:oneClue},
    wordLinks:{title:'Word Links',desc:'Use one clue to find three connected words.',group:'speaking',mount:wordLinks}
  });
})();
