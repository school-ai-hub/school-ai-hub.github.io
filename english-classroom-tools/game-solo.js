(() => {
  "use strict";
  const showResult = window.ClassroomFeedback.set;
  const rounds = {
    taboo: [
      {lead:"It is cold and sweet. It can melt.", options:["ice cream","bread","soup"], answer:"ice cream", hint:"You can eat it in a cone.", jp:"暑い日にはとけます。コーンにのせて食べることがあります。"},
      {lead:"It is big. It has wheels. It carries many people.", options:["bike","bus","boat"], answer:"bus", hint:"It often stops near a school.", jp:"道路を走り、たくさんの人を乗せます。"},
      {lead:"It is long and yellow. Monkeys like it.", options:["apple","lemon","banana"], answer:"banana", hint:"You take off the skin before eating it.", jp:"細長い黄色のくだものです。皮をむいて食べます。"},
      {"lead":"You use it to tell the time.","options":["clock","plate","ball"],"answer":"clock","hint":"It may be on the wall.","jp":"時刻を知る道具です。"},
      {"lead":"It is a place with many books.","options":["park","library","shop"],"answer":"library","hint":"You can borrow books there.","jp":"本を借りられる場所です。"},
      {"lead":"It is an animal with a very long neck.","options":["elephant","horse","giraffe"],"answer":"giraffe","hint":"It can eat leaves high in trees.","jp":"首がとても長い動物です。"},
      {"lead":"You wear it on your hand when it is cold.","options":["glove","shoe","hat"],"answer":"glove","hint":"It keeps your fingers warm.","jp":"手にはめて指を温めます。"},
      {"lead":"It is a fruit, and its skin is usually orange.","options":["grape","orange","apple"],"answer":"orange","hint":"You can make juice from it.","jp":"皮がオレンジ色の果物です。"},
      {"lead":"It is a vehicle that travels on water.","options":["car","train","boat"],"answer":"boat","hint":"You can use it on a lake.","jp":"水の上を進む乗り物です。"},
      {"lead":"It is round, and you kick it in a sport.","options":["soccer ball","pencil","cup"],"answer":"soccer ball","hint":"You try to kick it into a goal.","jp":"けってゴールに入れるボールです。"}
    ],
    hedbanz: [
      {questions:[["Am I an animal?",true],["Can I fly?",false],["Do I bark?",true]], options:["cat","dog","bird"], answer:"dog", hint:"Bark is the sound this animal makes.", jp:"動物です。空は飛びません。ワンワンと鳴きます。"},
      {questions:[["Am I food?",true],["Am I a fruit?",true],["Am I often red?",true]], options:["apple","rice","banana"], answer:"apple", hint:"This fruit can also be green.", jp:"くだものです。赤いものや緑のものがあります。"},
      {questions:[["Am I a school thing?",true],["Do I have pages?",true],["Can you write with me?",false]], options:["pencil","bag","book"], answer:"book", hint:"You can read it in a library.", jp:"ページがあり、図書館で読むことができます。"},
      {"questions":[["Am I an animal?",true],["Do I have long ears?",true],["Can I hop?",true]],"options":["fish","rabbit","cat"],"answer":"rabbit","hint":"It is often kept as a pet.","jp":"耳が長く、跳ねる動物です。"},
      {"questions":[["Am I a thing?",true],["Can you write with me?",true],["Can you erase my marks?",true]],"options":["book","pen","pencil"],"answer":"pencil","hint":"It is often made with wood.","jp":"書いたものを消しゴムで消せます。"},
      {"questions":[["Am I a vehicle?",true],["Do I run on tracks?",true],["Do I carry people?",true]],"options":["train","bus","ship"],"answer":"train","hint":"You can get on at a station.","jp":"線路の上を走ります。"},
      {"questions":[["Am I food?",true],["Am I a fruit?",false],["Am I white when cooked?",true]],"options":["apple","rice","carrot"],"answer":"rice","hint":"People often eat it with chopsticks in Japan.","jp":"炊くと白く、日本でよく食べます。"},
      {"questions":[["Am I a thing?",true],["Do I tell the time?",true],["Do people put me on a wall?",true]],"options":["picture","mirror","clock"],"answer":"clock","hint":"I may have hands that move.","jp":"壁などにあり、時刻を教えます。"},
      {"questions":[["Am I an animal?",true],["Can I fly?",true],["Do I have feathers?",true]],"options":["bird","cat","dog"],"answer":"bird","hint":"I have wings.","jp":"羽があり、飛べる動物です。"},
      {"questions":[["Am I something you wear?",true],["Do you put me on your feet?",true],["Do I often have laces?",true]],"options":["hat","shoes","shirt"],"answer":"shoes","hint":"I protect your feet.","jp":"足にはくものです。"}
    ],
    draw: [
      {picture:"catPic", alternative:"A round face with pointed ears and whiskers.", options:["fox","cat","dog"], answer:"cat", hint:"It says meow.", jp:"ひげと三角の耳があります。ニャーと鳴きます。"},
      {picture:"umbrellaPic", alternative:"A curved handle with a wide cover above it.", options:["hat","umbrella","coat"], answer:"umbrella", hint:"Hold it over your head in the rain.", jp:"雨の日に頭の上にさして使います。"},
      {picture:"kitePic", alternative:"A diamond with a long string.", options:["kite","flag","plane"], answer:"kite", hint:"Hold the string and let the wind lift it.", jp:"ひもを持って、風で空に上げて遊びます。"},
      {"picture":"applePic","alternative":"A round fruit with a stem and a leaf.","options":["pear","apple","orange"],"answer":"apple","hint":"It can be red or green.","jp":"赤や緑の果物です。"},
      {"picture":"fishPic","alternative":"An oval body, a tail and fins.","options":["fish","bird","rabbit"],"answer":"fish","hint":"It swims in water.","jp":"水の中を泳ぎます。"},
      {"picture":"housePic","alternative":"A roof, walls, a window and a door.","options":["school bus","tree","house"],"answer":"house","hint":"People live in it.","jp":"人が住む場所です。"},
      {"picture":"cakePic","alternative":"A round slice of food with frosting and a candle.","options":["cake","bread","rice"],"answer":"cake","hint":"You may eat it on your birthday.","jp":"誕生日に食べることがあります。"},
      {"picture":"clockPic","alternative":"A circle with a long hand and a short hand.","options":["plate","clock","ball"],"answer":"clock","hint":"It tells you the time.","jp":"時刻を知る道具です。"},
      {"picture":"shoePic","alternative":"A piece of footwear with laces and a sole.","options":["hat","bag","shoe"],"answer":"shoe","hint":"You put it on your foot.","jp":"足にはくものです。"},
      {"picture":"flowerPic","alternative":"Petals around a center, with a stem and leaves.","options":["tree","flower","grass"],"answer":"flower","hint":"It can grow in a garden.","jp":"庭などに咲く植物です。"}
    ],
    oneClue: [
      {clues:["water","fins","swim"], options:["duck","boat","fish"], answer:"fish", hint:"Look for an animal that has fins.", jp:"水の中をひれで泳ぐ動物です。"},
      {clues:["write","eraser","paper"], options:["pencil","ruler","book"], answer:"pencil", hint:"You can erase what you write with it.", jp:"紙に書く道具です。書いたものを消しゴムで消せます。"},
      {clues:["night","sky","light"], options:["cloud","moon","sun"], answer:"moon", hint:"It looks round on some nights.", jp:"夜空に見えます。丸く見える夜があります。"},
      {"clues":["rain","handle","dry"],"options":["umbrella","desk","hat"],"answer":"umbrella","hint":"It keeps rain off your head.","jp":"雨の日にさすものです。"},
      {"clues":["milk","farm","moo"],"options":["pig","goat","cow"],"answer":"cow","hint":"It makes a moo sound.","jp":"モーと鳴く動物です。"},
      {"clues":["hands","wall","time"],"options":["clock","picture","mirror"],"answer":"clock","hint":"It tells you the hour.","jp":"時刻を知らせます。"},
      {"clues":["track","station","travel"],"options":["car","train","boat"],"answer":"train","hint":"It runs on rails.","jp":"線路を走る乗り物です。"},
      {"clues":["birthday","candle","sweet"],"options":["rice","bread","cake"],"answer":"cake","hint":"You can cut it into slices.","jp":"誕生日などに食べます。"},
      {"clues":["strings","music","play"],"options":["guitar","pencil","ball"],"answer":"guitar","hint":"You can make music with it.","jp":"弦で音楽を演奏する楽器です。"},
      {"clues":["snow","winter","carrot"],"options":["tree","snowman","bicycle"],"answer":"snowman","hint":"People may use a carrot for its nose.","jp":"冬に雪で作ります。"}
    ]
  };
  const icons = "./classroom-icons.svg?v=20261222#";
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
  function play(id,{root,hint,progress}) {
    let index = 0, points = 0;
    const set = rounds[id];
    function draw(focus = false) {
      const item = set[index]; progress.visit(index,set.length);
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
      const retry = button("Finish & Results",() => progress.finish());
      retry.hidden = true;
      const reveal = button("Show Answer",() => {
        if (done) return;
        finish(false);
        showResult(status,"The answer is "+item.answer+".","review");
      });
      const finish = correct => {
        done = true;
        if (correct) {points++;progress.clear();}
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
