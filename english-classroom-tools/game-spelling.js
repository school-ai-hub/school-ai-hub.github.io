(() => {
  "use strict";
  const showResult = window.ClassroomFeedback.set;

  const words = new Set(("ant ape apple arm art ask at back bag ball bat bear bed bee bell best bike bird black blue boat book box boy bread bus cake call can cap car card cat chair clap class clean clock cloud coat cold color cook cow cup cut desk dog door draw dry duck ear eat egg end eye face farm fast fish flag fly food foot fox frog fun game gate girl give go gold good green hair hand hat head help hill home hop hot ice jam jar job jump key kid king kite lake leaf leg lemon light like lion log look low map mat milk moon mouse name nest net new night nose note now nut oak old one open owl page pan park pen pet pig pink play pond pot rain read red rest rice ring road rock room rose run sad salt sand sea seat see send ship shoe shop sing sit sky sleep snow sock song star stop sun swim table talk tall tea team ten tent test thin time toe top toy tree try two use van vest walk wall warm wash watch water way wet white wind wing word work yak yellow yes zoo afternoon airport airplane ambulance autumn backpack basketball beach birthday breakfast brother butterfly camera classroom clothes computer dictionary dinner flower forest friend garden grape guitar hamburger hospital house jacket juice kitchen library lunch mountain museum notebook ocean parents pencil pizza playground potato rabbit restaurant rice river sandwich scarf season sister soccer spring station summer teacher tennis textbook tomato tomorrow uncle umbrella vegetable winter yesterday").split(" "));
  const normalize = value => value.trim().toLowerCase();
  const alpha = value => /^[a-z]+$/.test(value);
  const add = (parent, tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    parent.append(node);
    return node;
  };
  const button = (parent, label, fn, cls) => {
    const node = add(parent, "button", label, cls);
    node.type = "button";
    node.addEventListener("click", fn);
    return node;
  };
  function notice(root) {
    const status = add(root, "p", "", "gd-notice sp-status");
    status.setAttribute("role", "status");
    return (text,state) => showResult(status,text,state);
  }
  function board(root, width, name) {
    const div = add(root, "div", null, "sp-grid");
    div.style.setProperty("--sp-cols", width);
    div.setAttribute("role", "group");
    div.setAttribute("aria-label", name);
    return div;
  }
  function controls(root) { return add(root, "div", null, "gd-actions"); }
  function roundLabel(root, index, total) { return add(root, "p", `Round ${index + 1} of ${total}`, "sp-round"); }
  function heading(root, title) { return add(root, "h3", title, "sp-game-prompt"); }
  function input(form, label) {
    const wrap = add(form, "label", label, "sp-entry");
    const box = add(wrap, "input");
    box.type = "text";
    box.autocapitalize = "none";
    box.spellcheck = false;
    box.autocomplete = "off";
    box.maxLength = 24;
    return box;
  }
  function submit(form, label) {
    add(form, "button", label).type = "submit";
  }
  const showWord = word => word.toUpperCase();

  const crossing = [
    {across:"CAT", down:"ANT", at:1, tiles:"TNU", clue:"A tiny insect. It often walks in a line.", jp:"小さなアリ。Aから始めます。"},
    {across:"DOG", down:"OWL", at:1, tiles:"LWB", clue:"A bird with big eyes. It can fly at night.", jp:"夜に飛ぶフクロウ。Oから始めます。"},
    {across:"SUN", down:"SEA", at:0, tiles:"AFE", clue:"A large area of salt water.", jp:"海。Sから始めます。"},
    {"across":"PEN","down":"PET","at":0,"tiles":"XET","clue":"A pet lives with people.","jp":"ペット。Pから始まります。"},
    {"across":"MAP","down":"MAN","at":0,"tiles":"NXA","clue":"An adult male person.","jp":"男性。Mから始まります。"},
    {"across":"BED","down":"BEE","at":0,"tiles":"XEE","clue":"An insect that makes honey.","jp":"ハチ。Bから始まります。"},
    {"across":"HAT","down":"HEN","at":0,"tiles":"NEX","clue":"A female chicken.","jp":"めんどり。Hから始まります。"},
    {"across":"PIG","down":"PIN","at":0,"tiles":"XNI","clue":"A small piece of metal with a sharp point.","jp":"ピン。Pから始まります。"},
    {"across":"TEA","down":"TEN","at":0,"tiles":"XEN","clue":"The number after nine.","jp":"10。Tから始まります。"},
    {"across":"CUP","down":"COW","at":0,"tiles":"XWO","clue":"A farm animal that says “moo”.","jp":"牛。Cから始まります。"}
  ];

  function crossTiles({root, hint}) {
    let round = 0;
    function start() {
      root.replaceChildren();
      const r = crossing[round], entered = [];
      roundLabel(root, round, crossing.length);
      heading(root, r.clue);
      add(root, "p", "Read across. Use one letter from that word to start the word down. Tap two letter tiles.");
      const grid = board(root, 3, "Crossing word board");
      const end = [];
      for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
        if (y === 0) {
          const cell = add(grid, "span", r.across[x], `sp-cell ${x === r.at ? "sp-cross" : ""}`);
          if (x === r.at) cell.setAttribute("aria-label", `Shared letter ${r.across[x]}`);
        } else if (x === r.at) {
          end.push(add(grid, "output", "·", "sp-cell sp-blank"));
        } else add(grid, "span", "", "sp-void");
      }
      const tray = controls(root), letters = [...r.tiles].map((ch, i) => button(tray, ch, () => {
        if (entered.length === end.length) return;
        entered.push(i); redraw();
      }, "sp-letter"));
      const actions = controls(root);
      button(actions, "Undo", () => { entered.pop(); redraw(); });
      button(actions, "Check", () => {
        if (entered.length !== end.length) return status("Fill both spaces first.");
        const assembled = r.across[r.at] + entered.map(i => r.tiles[i]).join("");
        status(assembled === r.down ? `Well done! ${assembled} crosses ${r.across}.` : "Not yet. Read the clue and try a different order.",assembled===r.down?"correct":"retry");
      });
      button(actions, "Next round", () => { round = (round + 1) % crossing.length; start(); });
      const status = notice(root);
      function redraw() {
        end.forEach((node, i) => { node.textContent = entered[i] === undefined ? "·" : r.tiles[entered[i]]; });
        letters.forEach((node, i) => { node.disabled = entered.includes(i); });
        status("");
      }
      hint([`The shared letter is ${r.down[0]}. Read down from there.`, `Try putting ${r.down[1]} in the first empty space.`], r.jp);
    }
    start();
  }

  const grids = [
    {rows:["CATS","RNDH","OPGE","WTEN"], sample:["cat",[0,1,2]], jp:"左上の C から右に進むと、ねこを表す単語になります。"},
    {rows:["FISH","ROAP","GERD","UNET"], sample:["fish",[0,1,2,3]], jp:"左上の F から横に読むと、魚を表す単語になります。"},
    {rows:["BOOK","MAPS","TIRE","CANE"], sample:["book",[0,1,2,3]], jp:"左上の B から横に読むと、本を表す単語になります。"},
    {"rows":["BIRD","GFSC","SPPW","AFNH"],"sample":["bird",[0,1,2,3]],"jp":"左上から右へ進むと鳥を表す単語になります。"},
    {"rows":["CAKE","PURO","FBSO","EMPN"],"sample":["cake",[0,1,2,3]],"jp":"左上から右へ進むとケーキを表す単語になります。"},
    {"rows":["SHIP","CPPP","MLGD","LBIU"],"sample":["ship",[0,1,2,3]],"jp":"左上から右へ進むと船を表す単語になります。"},
    {"rows":["TREE","MRPG","WRSA","CMUT"],"sample":["tree",[0,1,2,3]],"jp":"左上から右へ進むと木を表す単語になります。"},
    {"rows":["MILK","DUMR","IGUO","IHEM"],"sample":["milk",[0,1,2,3]],"jp":"左上から右へ進むと牛乳を表す単語になります。"},
    {"rows":["LION","BTNA","AHSG","DUEB"],"sample":["lion",[0,1,2,3]],"jp":"左上から右へ進むとライオンを表す単語になります。"},
    {"rows":["RAIN","OFBP","SHOM","NDHE"],"sample":["rain",[0,1,2,3]],"jp":"左上から右へ進むと雨を表す単語になります。"}
  ];
  function letterGrid({root, hint}) {
    let round = 0;
    function start() {
      root.replaceChildren();
      const r = grids[round], letters = r.rows.join(""), path = [], found = new Set();
      roundLabel(root, round, grids.length);
      add(root, "p", "Tap nearby letters, even diagonally. Use each square once per word. Find words with at least three letters.");
      const grid = board(root, 4, "Letter search board");
      const cells = [...letters].map((ch, i) => {
        const cell = button(grid, ch, () => choose(i), "sp-cell");
        cell.setAttribute("aria-label", `Row ${Math.floor(i/4)+1}, column ${i%4+1}: ${ch}`);
        return cell;
      });
      const current = add(root, "p", "Your word: —", "sp-current");
      const list = add(root, "p", "Words found: 0");
      const actions = controls(root);
      button(actions, "Undo", () => { path.pop(); render(); });
      button(actions, "Clear word", () => { path.length = 0; render(); });
      button(actions, "Add word", () => save(false));
      const teacher = add(root,"details");
      add(teacher,"summary","Teacher check");
      add(teacher,"p","This demo uses a small word list. A teacher can accept another real English word.");
      button(teacher, "Accept current word", () => save(true));
      button(actions, "Next round", () => { round = (round+1)%grids.length; start(); });
      const status = notice(root);
      function spell() { return path.map(i=>letters[i]).join(""); }
      function render() {
        cells.forEach((node, i) => node.setAttribute("aria-pressed", String(path.includes(i))));
        current.textContent = `Your word: ${spell() || "—"}`;
        status("");
      }
      function choose(i) {
        const last = path.at(-1);
        if (last === i) { path.pop(); return render(); }
        if (path.includes(i)) return status("Use each square only once.");
        if (last !== undefined && Math.max(Math.abs(Math.floor(i/4)-Math.floor(last/4)),Math.abs(i%4-last%4)) !== 1) return status("Choose a square next to your last letter.");
        path.push(i); render();
      }
      function save(override) {
        const word=spell().toLowerCase();
        if (word.length<3) return status("Choose at least three letters.");
        if (found.has(word)) return status("You already found that word.");
        if (!override&&!words.has(word)) return status("That is not in the demo word list. Try another word or ask your teacher.","review");
        found.add(word);path.length=0;render();
        list.textContent=`Words found (${found.size}): ${[...found].map(showWord).join(", ")}`;
        status(`Nice find: ${showWord(word)}!`,"correct");
      }
      render();
      hint([ `Start in the top left with ${r.sample[0][0].toUpperCase()}.`, `Go right. The first two letters are ${r.sample[0].slice(0,2).toUpperCase()}.` ], r.jp);
    }
    start();
  }

  const tileRounds = [
    {tiles:"NTACT", first:"CAT", second:"ANT", jp:"CAT（ねこ）と ANT（アリ）は A を共通にできます。"},
    {tiles:"WLDOG", first:"DOG", second:"OWL", jp:"DOG（いぬ）と OWL（フクロウ）は O を共通にできます。"},
    {tiles:"YNSKU", first:"SUN", second:"SKY", jp:"SUN（太陽）と SKY（空）は S を共通にできます。"},
    {"tiles":"TENPE","first":"PEN","second":"PET","jp":"PEN（ペン）と PET（ペット）は P を共通にできます。"},
    {"tiles":"APMAN","first":"MAP","second":"MAN","jp":"MAP（地図）と MAN（男性）は M を共通にできます。"},
    {"tiles":"EEDEB","first":"BED","second":"BEE","jp":"BED（ベッド）と BEE（ハチ）は B を共通にできます。"},
    {"tiles":"HEATN","first":"HAT","second":"HEN","jp":"HAT（帽子）と HEN（めんどり）は H を共通にできます。"},
    {"tiles":"PNGII","first":"PIG","second":"PIN","jp":"PIG（ブタ）と PIN（ピン）は P を共通にできます。"},
    {"tiles":"EANET","first":"TEA","second":"TEN","jp":"TEA（お茶）と TEN（10）は T を共通にできます。"},
    {"tiles":"CPWUO","first":"CUP","second":"COW","jp":"CUP（カップ）と COW（牛）は C を共通にできます。"}
  ];
  function tileDash({root, hint}) {
    let round=0;
    function start() {
      root.replaceChildren();
      const r=tileRounds[round], letters=[...r.tiles], cells=Array(25).fill(null);
      let selected=null;
      roundLabel(root,round,tileRounds.length);
      add(root,"p","Use all five tiles. Make two or more words. Join them in one crossword.");
      add(root,"p","Tap a letter, then tap an empty square. Tap a tile on the board to take it back.");
      const tray=controls(root);
      const tiles=letters.map((ch,i)=>button(tray,ch,()=>{selected = selected===i ? null : i;render();},"sp-letter"));
      const grid=board(root,5,"Your crossword board");
      const squares=cells.map((_,i)=>button(grid,"·",()=>place(i),"sp-cell"));
      const actions=controls(root);
      button(actions,"Check board",()=>check(false));
      button(actions,"Clear board",()=>{cells.fill(null);selected=null;render();});
      button(actions,"Next round",()=>{round=(round+1)%tileRounds.length;start();});
      const teacher=add(root,"details");
      add(teacher,"summary","Teacher check");
      add(teacher,"p","This demo uses a small word list. Check every word before accepting.");
      button(teacher,"Accept words on this board",()=>check(true));
      const status=notice(root);
      function render() {
        tiles.forEach((node,i)=>{node.disabled=cells.includes(i);node.setAttribute("aria-pressed",String(i===selected));});
        squares.forEach((node,i)=>{
          const ch=cells[i]===null?"":letters[cells[i]];
          node.textContent=ch||"·";node.setAttribute("aria-label",`Row ${Math.floor(i/5)+1}, column ${i%5+1}: ${ch||"empty"}`);
        });
        status(selected===null?"":`Selected: ${letters[selected]}. Choose a square.`);
      }
      function place(i) {
        if(cells[i]!==null){selected=cells[i];cells[i]=null;}
        else if(selected!==null){cells[i]=selected;selected=null;}
        else return status("Choose a letter first.");
        render();
      }
      function check(override) {
        const occupied=cells.map((v,i)=>v===null?-1:i).filter(i=>i>=0);
        if(occupied.length!==letters.length)return status("Place all five letters.");
        const used=new Set(), found=[];
        for(const axis of [0,1]) for(let row=0;row<5;row++) {
          let segment=[];
          const flush=()=>{
            if(segment.length>=2){
              found.push(segment.map(i=>letters[cells[i]]).join(""));
              segment.forEach(i=>used.add(i));
            }
            segment=[];
          };
          for(let col=0;col<5;col++){
            const i=axis===0?row*5+col:col*5+row;
            if(cells[i]===null)flush(); else segment.push(i);
          }
          flush();
        }
        if(found.length<2||used.size!==occupied.length)return status("Make two or more words. Every tile must be part of a word.","retry");
        const checked=new Set([occupied[0]]), queue=[occupied[0]];
        while(queue.length){
          const i=queue.shift(), row=Math.floor(i/5),col=i%5;
          for(const [y,x] of [[row-1,col],[row+1,col],[row,col-1],[row,col+1]]){
            const n=y*5+x;
            if(y>=0&&y<5&&x>=0&&x<5&&cells[n]!==null&&!checked.has(n)){checked.add(n);queue.push(n);}
          }
        }
        if(checked.size!==occupied.length)return status("Join the words so they share a letter.","retry");
        const unknown=found.filter(w=>!words.has(w.toLowerCase()));
        if(unknown.length&&!override)return status(`Check these words: ${unknown.join(", ")}. The demo list is small; a teacher can accept real words.`,"review");
        status(`Nice crossword: ${found.join(" + ")}!`,"correct");
      }
      render();
      const shared=[...r.first].find(ch=>r.second.includes(ch));
      hint([`Try making two three-letter words. They can share ${shared}.`, `For one possible crossword, start with ${r.first} and try ${r.second[0]} for the other word.`],r.jp);
    }
    start();
  }

  const races=[
    {letter:"B", cats:[
      ["Food",["banana","bread","broccoli","butter","bean","beans","bacon","burger","beef","berry","biscuit"]],
      ["Animal",["bear","bird","bee","bat","butterfly","bunny","buffalo","beetle"]],
      ["Thing at school",["book","bag","board","binder","bench","bin","bell","basketball"]]],
      guide:["Think of a yellow fruit.","Think of a big animal with thick fur.","Think of something you read."], jp:"食べ物：バナナ、動物：クマ、学校の物：本。"},
    {letter:"S", cats:[
      ["Food",["salad","soup","sandwich","spaghetti","sushi","sausage","strawberry","salt","sugar"]],
      ["Animal",["snake","sheep","shark","seal","spider","snail","swan","squirrel"]],
      ["Thing at school",["scissors","seat","shelf","stapler","screen","speaker","sticker","student desk"]]],
      guide:["Think of vegetables mixed in a bowl.","Think of a long animal with no legs.","Think of something you use to cut paper."],jp:"食べ物：サラダ、動物：ヘビ、学校の物：はさみ。"},
    {letter:"P", cats:[
      ["Food",["pizza","pasta","peach","pear","potato","pie","pancake","popcorn","pudding"]],
      ["Animal",["pig","penguin","panda","parrot","pony","puppy","pigeon","panther"]],
      ["Thing at school",["pen","pencil","paper","poster","projector","paint","paintbrush","pencil case"]]],
      guide:["Think of a round food with cheese.","Think of a farm animal that says oink.","Think of something you write with."],jp:"食べ物：ピザ、動物：ブタ、学校の物：ペン。"},
    {"letter":"A","cats":[["Food",["apple","avocado","apricot","almond","asparagus"]],["Animal",["ant","ape","alligator","antelope"]],["Thing at school",["atlas","apron","art book","art paper"]]],"guide":["A red or green fruit.","A tiny insect.","A book of maps."],"jp":"食べ物：リンゴ、動物：アリ、学校の物：地図帳。"},
    {"letter":"C","cats":[["Food",["cake","carrot","cheese","cookie","corn","cabbage","curry","chicken","chocolate","cereal"]],["Animal",["cat","cow","camel","crocodile","crab","cheetah"]],["Thing at school",["chair","clock","chalk","computer","calculator","calendar","crayon","cup"]]],"guide":["A sweet birthday food.","A pet that says meow.","You sit on it."],"jp":"食べ物：ケーキ、動物：ネコ、学校の物：椅子。"},
    {"letter":"D","cats":[["Food",["donut","date","dumpling","doughnut","duck","dessert"]],["Animal",["dog","duck","deer","dolphin","donkey","dinosaur"]],["Thing at school",["desk","dictionary","door","drum","duster"]]],"guide":["A sweet ring-shaped food.","A pet that barks.","You work at it."],"jp":"食べ物：ドーナツ、動物：イヌ、学校の物：机。"},
    {"letter":"M","cats":[["Food",["mango","melon","mushroom","meat","milk","muffin","macaroni","mayonnaise"]],["Animal",["monkey","mouse","moose","mole","moth","mosquito"]],["Thing at school",["map","marker","monitor","mat","mirror","microscope"]]],"guide":["A tropical fruit.","An animal that climbs trees.","It shows places."],"jp":"食べ物：マンゴー、動物：サル、学校の物：地図。"},
    {"letter":"R","cats":[["Food",["rice","radish","raisin","raspberry","ramen","roll","radicchio"]],["Animal",["rabbit","rat","rhino","raccoon","reindeer"]],["Thing at school",["ruler","rubber","recorder","rack","radio"]]],"guide":["A grain often eaten in Japan.","An animal with long ears.","You draw straight lines with it."],"jp":"食べ物：米、動物：ウサギ、学校の物：定規。"},
    {"letter":"T","cats":[["Food",["tomato","toast","tofu","tuna","turkey","taco","tangerine"]],["Animal",["tiger","turtle","toucan","turkey","toad","tapir"]],["Thing at school",["table","textbook","tablet","tape","tissue","timer"]]],"guide":["A red fruit used in salads.","A big cat with stripes.","A book for a lesson."],"jp":"食べ物：トマト、動物：トラ、学校の物：教科書。"},
    {"letter":"L","cats":[["Food",["lemon","lettuce","lime","lentil","lamb","lasagna","lollipop"]],["Animal",["lion","lizard","leopard","llama","ladybug","lobster"]],["Thing at school",["light","laptop","locker","lunchbox","lamp","label"]]],"guide":["A sour yellow fruit.","A big cat with a mane.","You can keep your school things in it."],"jp":"食べ物：レモン、動物：ライオン、学校の物：ロッカー。"}
  ];
  function categoryRace({root,hint}) {
    let round=0;
    function start() {
      root.replaceChildren();
      const r=races[round];
      roundLabel(root,round,races.length);
      heading(root,`Start with ${r.letter}`);
      add(root,"p","Write one English word in each category.");
      const form=add(root,"form",null,"gd-stack");
      const boxes=r.cats.map(([label])=>input(form,label));
      submit(form,"Check words");
      const answer=add(root,"ul",null,"sp-feedback");
      const status=notice(root);
      form.addEventListener("submit",e=>{e.preventDefault();check(false);});
      const actions=controls(root);
      button(actions,"Next round",()=>{round=(round+1)%races.length;start();});
      const teacher=add(root,"details");
      add(teacher,"summary","Teacher check");
      add(teacher,"p","The list is small. Make sure every word fits its category before accepting.");
      button(teacher,"Accept valid words",()=>check(true));
      function check(override){
        answer.replaceChildren();
        let points=0;
        boxes.forEach((box,i)=>{
          const value=normalize(box.value), [label,accepted]=r.cats[i];
          let feedback, state="partial";
          if(!value)feedback="Write a word.";
          else if(!/^[a-z]+(?: [a-z]+)*$/.test(value)){feedback="Use English letters.";state="retry";}
          else if(value[0]!==r.letter.toLowerCase()){feedback=`Start with ${r.letter}.`;state="retry";}
          else if(accepted.includes(value)||override){points++;feedback=`OK: ${value}`;state="correct";}
          else {feedback="Not in the demo list. Ask your teacher if it fits the category.";state="review";}
          showResult(add(answer,"li"),`${label}: ${feedback}`,state);
        });
        status(`Score: ${points} / ${boxes.length}.`,points===boxes.length?"correct":"partial");
      }
      hint([r.guide.join(" "),`Try these starts: ${r.cats.map(x=>x[1][0].slice(0,2).toUpperCase()).join(" / ")}.`],r.jp);
    }
    start();
  }

  const chainRounds=[
    {seed:"cat", guide:["tiger","rabbit","tree","egg","goat","train","nest","top","pen","nose","eat","tea"]},
    {seed:"book", guide:["kite","egg","goat","tree","ear","rain","nose","eat","train","net","tea","ant"]},
    {seed:"fish", guide:["hat","tree","egg","goat","toy","yak","kite","ear","rain","nest","top","pen"]},
    {"seed":"apple","guide":["egg","goat","tree","ear","rain","nest","top","pen","nose","eat","tea"]},
    {"seed":"dog","guide":["goat","train","notebook","kite","egg","gold","desk","key","yak"]},
    {"seed":"sun","guide":["net","tea","ant","tree","elephant","tiger","rabbit","train","nest"]},
    {"seed":"pen","guide":["nose","egg","goat","tree","ear","rain","nest","top","pig"]},
    {"seed":"milk","guide":["kite","egg","goat","train","notebook","key","yak","king"]},
    {"seed":"boat","guide":["tiger","rabbit","train","notebook","kite","egg","goat","tree","ear"]},
    {"seed":"school","guide":["lion","nose","egg","goat","train","notebook","kite","ear","rain","nest"]}
  ];
  ["tiger","rabbit","goat","train","ear","notebook","elephant","school","pin","hen","man"].forEach(w=>words.add(w));
  function wordChain({root,hint}) {
    let round=0;
    function start() {
      root.replaceChildren();
      const r=chainRounds[round], chain=[r.seed];
      roundLabel(root,round,chainRounds.length);
      add(root,"p","Look at the last letter. Type a new English word that starts with it. Do not repeat a word.");
      const path = add(root,"p",null,"sp-current");
      const next = heading(root,"");
      const form = add(root,"form",null,"gd-stack");
      const box=input(form,"Your next word");
      submit(form,"Add word");
      const status=notice(root);
      form.addEventListener("submit", event=>{event.preventDefault();save(false);});
      const actions=controls(root);
      button(actions,"Start again",start);
      button(actions,"Next round",()=>{ round=(round+1)%chainRounds.length; start(); });
      const teacher=add(root,"details");
      add(teacher,"summary","Teacher check");
      add(teacher,"p","A teacher can accept an English word outside this demo’s small word list.");
      button(teacher,"Accept current word",()=>save(true));
      function render(){
        const letter=chain.at(-1).at(-1);
        path.textContent=chain.map(showWord).join(" → ");
        next.textContent=`Start with ${letter.toUpperCase()}`;
        const unused=w=>w[0]===letter&&!chain.includes(w);
        const suggest=r.guide.find(unused)||[...words].find(unused);
        const hints=suggest?[`The last letter of ${showWord(chain.at(-1))} is ${letter.toUpperCase()}.`,`Try a word with ${suggest.length} letters. It begins with ${suggest.slice(0,2).toUpperCase()}.`]:["Try any English word that begins with that letter.","If you are stuck, try a new round."];
        hint(hints,suggest?`たとえば ${suggest.toUpperCase()}。前の単語の最後の文字から始めます。`:"前の単語の最後の文字から始めます。思いつかなければ新しいラウンドを選んでください。");
      }
      function save(override){
        const word=normalize(box.value), last=chain.at(-1).at(-1);
        if(!alpha(word)||word.length<2)return status("Type an English word with at least two letters.");
        if(word[0]!==last)return status(`Your word needs to start with ${last.toUpperCase()}.`,"retry");
        if(chain.includes(word))return status("That word is already in the chain.");
        if(!words.has(word)&&!override)return status("Not in the demo word list. Try a different word or ask your teacher.","review");
        chain.push(word);box.value="";render();status(`Good link! ${chain.length-1} ${chain.length===2?"word":"words"} added.`,"correct");
      }
      render();
    }
    start();
  }

  Object.assign(window.GameDemos ??= {},{
    crossTiles:{title:"Cross Tiles",desc:"Use a shared letter to make a word across and down.",group:"words",mount:crossTiles},
    letterGrid:{title:"Letter Grid",desc:"Link nearby letters and find English words.",group:"words",mount:letterGrid},
    tileDash:{title:"Tile Dash",desc:"Build your own small crossword with five loose tiles.",group:"words",mount:tileDash},
    categoryRace:{title:"Category Race",desc:"One letter, three categories. What words can you think of?",group:"words",mount:categoryRace},
    wordChain:{title:"Word Chain",desc:"Use the last letter to start your next word.",group:"words",mount:wordChain},
  });
})();
