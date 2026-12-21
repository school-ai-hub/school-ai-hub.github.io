(() => {
  "use strict";
  const showResult = window.ClassroomFeedback.set;
  const rounds = {
    taboo: [
      {lead:"It is cold and sweet. It can melt.", options:["ice cream","bread","soup"], answer:"ice cream", hint:"You can eat it in a cone.", jp:"暑い日にはとけます。コーンにのせて食べることがあります。"},
      {lead:"It is big. It has wheels. It carries many people.", options:["bike","bus","boat"], answer:"bus", hint:"It often stops near a school.", jp:"道路を走り、たくさんの人を乗せます。"},
      {lead:"It is long and yellow. Monkeys like it.", options:["apple","lemon","banana"], answer:"banana", hint:"You take off the skin before eating it.", jp:"細長い黄色のくだものです。皮をむいて食べます。"}
    ],
    hedbanz: [
      {questions:[["Am I an animal?",true],["Can I fly?",false],["Do I bark?",true]], options:["cat","dog","bird"], answer:"dog", hint:"Bark is the sound this animal makes.", jp:"動物です。空は飛びません。ワンワンと鳴きます。"},
      {questions:[["Am I food?",true],["Am I a fruit?",true],["Am I often red?",true]], options:["apple","rice","banana"], answer:"apple", hint:"This fruit can also be green.", jp:"くだものです。赤いものや緑のものがあります。"},
      {questions:[["Am I a school thing?",true],["Do I have pages?",true],["Can you write with me?",false]], options:["pencil","bag","book"], answer:"book", hint:"You can read it in a library.", jp:"ページがあり、図書館で読むことができます。"}
    ],
    draw: [
      {picture:"catPic", alternative:"A round face with pointed ears and whiskers.", options:["fox","cat","dog"], answer:"cat", hint:"It says meow.", jp:"ひげと三角の耳があります。ニャーと鳴きます。"},
      {picture:"umbrellaPic", alternative:"A curved handle with a wide cover above it.", options:["hat","umbrella","coat"], answer:"umbrella", hint:"Hold it over your head in the rain.", jp:"雨の日に頭の上にさして使います。"},
      {picture:"kitePic", alternative:"A diamond with a long string.", options:["kite","flag","plane"], answer:"kite", hint:"Hold the string and let the wind lift it.", jp:"ひもを持って、風で空に上げて遊びます。"}
    ],
    oneClue: [
      {clues:["water","fins","swim"], options:["duck","boat","fish"], answer:"fish", hint:"Look for an animal that has fins.", jp:"水の中をひれで泳ぐ動物です。"},
      {clues:["write","eraser","paper"], options:["pencil","ruler","book"], answer:"pencil", hint:"You can erase what you write with it.", jp:"紙に書く道具です。書いたものを消しゴムで消せます。"},
      {clues:["night","sky","light"], options:["cloud","moon","sun"], answer:"moon", hint:"It looks round on some nights.", jp:"夜空に見えます。丸く見える夜があります。"}
    ]
  };
  const icons = "./classroom-icons.svg?v=20261221d#";
  const ns = "http://www.w3.org/2000/svg";
  const make = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function image(id, alt) {
    const svg = document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 32 32");
    svg.setAttribute("class","solo-picture");
    svg.setAttribute("role","img");
    svg.setAttribute("aria-label",alt);
    const use = document.createElementNS(ns,"use");
    use.setAttribute("href",icons+id);
    svg.append(use);
    return svg;
  }
  function button(label, click) {
    const b = make("button",label);
    b.type = "button";
    b.addEventListener("click",click);
    return b;
  }
  const leadIns = {
    taboo:"Read the clue. Pick the English word.",
    hedbanz:"Tap a question. Use the answers to guess.",
    draw:"Look at the picture. Pick the English word.",
    oneClue:"Read the three clues. Pick the English word."
  };
  function play(id,{root,hint}) {
    let index = 0, points = 0;
    const set = rounds[id];
    function draw(focus = false) {
      const item = set[index];
      const heading = make("h2","Round "+(index+1)+" / "+set.length,"solo-heading");
      heading.tabIndex = -1;
      const score = make("p","Score: "+points+" / "+set.length,"solo-score");
      const intro = make("p",leadIns[id]);
      const prompt = make("div",null,"solo-prompt");
      const choices = make("div",null,"solo-choices");
      const status = make("p",null,"solo-feedback");
      const actions = make("div",null,"solo-actions");
      status.setAttribute("role","status");
      let done = false;
      if (item.picture) prompt.append(image(item.picture,item.alternative));
      if (item.lead) prompt.append(make("strong",item.lead));
      if (item.clues) {
        const words = make("ul",null,"solo-clues");
        for(const clue of item.clues) words.append(make("li",clue));
        prompt.append(words);
      }
      if (item.questions) {
        const qs = make("div",null,"solo-questions");
        for(const [question,answer] of item.questions) {
          const b=button(question,() => {
            b.textContent=question+" "+(answer?"Yes.":"No.");
            b.setAttribute("aria-pressed","true");
          });
          b.setAttribute("aria-pressed","false");
          qs.append(b);
        }
        prompt.append(qs);
      }
      const next = button("Next Round",() => { index++; draw(true); });
      next.hidden = true;
      const retry = button("Play Again",() => { index=0; points=0; draw(true); });
      retry.hidden = true;
      const reveal = button("Show Answer",() => {
        if (done) return;
        finish(false);
        showResult(status,"The answer is "+item.answer+".","review");
      });
      const finish = correct => {
        done = true;
        if (correct) points++;
        score.textContent="Score: "+points+" / "+set.length;
        for(const b of choices.children) {
          b.disabled=true;
          if (b.dataset.word===item.answer) b.dataset.answer=correct?"correct":"review";
        }
        reveal.hidden=true;
        if(index===set.length-1){retry.hidden=false; retry.focus({preventScroll:true});}
        else {next.hidden=false; next.focus({preventScroll:true});}
      };
      for(const word of item.options) {
        const b=button(word,() => {
          if(done) return;
          if(word===item.answer){
            finish(true);
            showResult(status,"Correct! "+word+".","correct");
          } else {
            showResult(status,"Not quite. Try a different word.","retry");
            b.dataset.answer="retry";
            b.disabled=true;
            const nextChoice=Array.from(choices.children).find(x=>!x.disabled);
            nextChoice?.focus({preventScroll:true});
          }
        });
        b.dataset.word=word;
        choices.append(b);
      }
      actions.append(reveal,next,retry);
      root.replaceChildren(heading,score,intro,prompt,choices,status,actions);
      hint([item.hint,"It begins with "+item.answer[0].toUpperCase()+"."],item.jp);
      if(focus) heading.focus({preventScroll:true});
    }
    draw();
  }
  window.ClassroomSolo = { has:id=>Object.hasOwn(rounds,id), play };
})();
