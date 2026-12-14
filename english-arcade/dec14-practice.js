/* Original additions; no new menu, existing question IDs and filters unchanged. */
(()=>{
const words={
 3:['基本のもの・色','mat:床に敷くマット','tray:食べ物などを運ぶお盆','tag:持ち物などに付ける札'],
 4:['基本のもの・色','bin:ごみを入れる箱','lid:びんや箱のふた','jug:取っ手と注ぎ口がある水差し'],
 5:['身の回り・体・生き物','antler:シカなどの枝分かれした角','gill:魚が呼吸するときに使うえら','hoof:馬などのひづめ'],
 6:['動作・状態・気持ち','frown:眉をひそめる','sneeze:くしゃみをする','sigh:ため息をつく'],
 7:['場所・学習','hallway:建物の中の廊下','worksheet:授業用のワークシート','heading:文章や表の見出し','dictionary:辞書','bookmark:本にはさむしおり','footnote:ページの下にある注釈（脚注）'],
 8:['旅行・仕事・地域','crosswalk:横断歩道（米語）','timetable:時刻表','detour:迂回路・回り道','itinerary:旅行の旅程表','commute:定期的に通勤・通学する','intersection:道路の交差点'],
 9:['学習・社会・デジタル','verify:事実かどうか確かめる','accessible:利用したり入ったりしやすい','respondent:調査などに答える人','assumption:証明せずに置いた前提','discrepancy:二つの記録や説明の食い違い','replicate:研究・実験などを再現する']
};
// Topic | sentence (standard punctuation) | Japanese | gap key | two distractors | concise explanation.
const grammar={
 3:[
 'be動詞|It is a red cup.|それは赤いカップです。|is|am|are|It のあとには is を使います。',
 '一般動詞|I like green apples.|私は青りんごが好きです。|like|likes|liking|I のあとには like を使います。',
 '場所|The pen is inside the box.|ペンは箱の中にあります。|inside|under|beside|inside は「中に」、under は「下に」、beside は「横に」です。'],
 4:[
 '助動詞|I can make a kite.|私はたこを作れます。|make|makes|making|can のあとには動詞の原形が来ます。',
 '疑問文|What is in this box?|この箱の中には何がありますか。|What|Where|Who|物を尋ねるので What を使います。',
 '進行形|Mio is feeding a rabbit.|ミオはウサギにえさをやっています。|feeding|feeds|feed|is feeding は「えさをやっているところ」です。'],
 5:[
 '一般動詞|My aunt grows tomatoes.|私のおばはトマトを育てます。|grows|grow|growing|my aunt が主語なので現在形は grows です。',
 '疑問文|What sport do you play?|あなたは何のスポーツをしますか。|What|When|Where|何のスポーツかを尋ねるときに What sport を使います。',
 '過去形|I heard a bird this morning.|私は今朝、鳥の声を聞きました。|heard|hearing|hears|hear の過去形は heard です。'],
 6:[
 '過去形|We took a photo outside.|私たちは外で写真を撮りました。|took|take|takes|take の過去形は took です。',
 '未来|I will check the map tonight.|私は今夜、地図を確認するつもりです。|will|did|was|will と動詞の原形でこれからの予定を伝えます。',
 '否定文|They do not need tickets.|彼らにはチケットは必要ありません。|not|now|always|do not need は「必要としない」です。'],
 7:[
 '一般動詞|Nana collects old postcards.|ナナは古いはがきを集めます。|collects|collect|collecting|Nana が主語の現在形では collects です。',
 '疑問文|Does the store open at nine?|その店は9時に開きますか。|Does|Do|Is|単数の店が主語で open が原形なので Does を使います。',
 '否定文|I did not bring my umbrella.|私は傘を持ってきませんでした。|did|do|was|過去の否定は did not と動詞の原形です。',
 '進行形|The players are tying their shoes.|選手たちは靴ひもを結んでいます。|tying|tie|ties|現在進行形は are tying。tie の ing 形は tying です。',
 '過去形|Sora chose the smaller bag.|ソラは小さい方のかばんを選びました。|chose|chooses|choosing|choose の過去形は chose です。',
 '未来|We will return these books tomorrow.|私たちは明日これらの本を返すつもりです。|will|did|were|will return でこれから返す予定を表します。'],
 8:[
 '比較|The east gate is closer than the west gate.|東門は西門より近いです。|closer|closest|close|than の前には比較級 closer を使います。',
 '過去進行形|I was carrying chairs when you arrived.|あなたが着いたとき、私は椅子を運んでいました。|carrying|carry|carried|was carrying で過去の進行中の動作を表します。',
 '接続詞|We left early because the road was icy.|道が凍っていたので、私たちは早く出発しました。|because|before|although|理由を表す because が日本語と一致します。',
 '文構造|The news made everyone happy.|その知らせでみんながうれしくなりました。|made|hoped|said|make＋人＋形容詞で、その人をある状態にする意味です。',
 '比較|This road is narrower than that one.|この道はあの道より狭いです。|narrower|narrowest|narrow|狭さを二つの道で比べるので narrower です。',
 '助動詞|You should keep a copy of the form.|その用紙の控えを取っておくといいです。|should|might|did|should はここでは助言を表します。'],
 9:[
 '現在完了|Rui has lived here for six years.|ルイは6年間ここに住んでいます。|has|have|did|単数主語の継続には has lived を使います。',
 '受け身|The posters were printed yesterday.|ポスターは昨日印刷されました。|printed|print|printing|were printed のように be 動詞と過去分詞を使います。',
 '関係代名詞|I met the cyclist who won the race.|私はそのレースで優勝した自転車選手に会いました。|who|where|when|人を説明する節なので who が選択肢の中で合います。',
 '不定詞|We saved money to repair the roof.|私たちは屋根を修理するためにお金をためました。|to|for|by|to repair はお金をためた目的を表します。',
 '動名詞|My brother finished washing the dishes.|弟は皿を洗い終えました。|washing|wash|washed|finish のあとで行動を表すときは動名詞 washing です。',
 '現在完了|We have already sent the invitations.|私たちはすでに招待状を送りました。|sent|sending|send|have already sent の sent は send の過去分詞です。']
};
const talk={
 3:[
 'カフェ|Would you like milk or juice?|牛乳とジュース、どちらがいいですか。|牛乳を選ぶ|Milk, please.|Juice, please.|Two tickets, please.',
 'お店|Do you need a bag?|袋は必要ですか。|袋が必要だと伝える|Yes, please.|No, thanks.|It is five.',
 '学校|What color is your notebook?|あなたのノートは何色ですか。|黄色だと答える|It is yellow.|It is purple.|It is Monday.'],
 4:[
 '保健室|Do you need some water?|水は必要ですか。|水は必要ないと答える|No, thank you.|Yes, please.|I am nine.',
 '駅|Is this your ticket?|これはあなたの切符ですか。|自分のものだと答える|Yes, it is mine.|No, it is not mine.|I have a sandwich.',
 '公園|Would you like to play catch?|キャッチボールをしませんか。|遊びたいと答える|Yes, let us play.|No, I am going home.|It is in the box.'],
 5:[
 '図書館|Which book do you want to borrow?|どの本を借りたいですか。|宇宙の本を選ぶ|The book about space, please.|The book about food, please.|I will not borrow a book.',
 '水族館|The turtle is in the next room.|カメは次の部屋にいます。|次の部屋へ行こうと誘う|Let us go to the next room.|Let us stay here.|We saw a turtle yesterday.',
 '学校|When do you practice the piano?|いつピアノの練習をしますか。|日曜日だと答える|I practice on Sundays.|I practice after school on Mondays.|I play the guitar.'],
 6:[
 'カフェ|We have apple pie and lemon cake.|アップルパイとレモンケーキがあります。|レモンケーキを注文する|I would like the lemon cake.|I would like the apple pie.|I do not want anything to eat.',
 '保健室|How do you feel now?|今はどんな具合ですか。|少しよくなったと伝える|I feel a little better.|I feel much worse.|It will rain this afternoon.',
 '家|What did you do after dinner?|夕食のあと何をしましたか。|食器を洗ったと答える|I washed the dishes.|I cooked dinner.|I will wash the dishes tomorrow.'],
 7:[
 '図書館|These books are for use in the library only.|これらの本は図書館内でのみ利用できます。|館内のどこで読めるか聞く|Where can I read them here?|Can I take them home today?|How much does a notebook cost?',
 '駅|The next train stops at Hill Park.|次の電車はヒル・パークに停車します。|出発時刻を聞く|What time does it leave?|How many stops are there?|Where is Hill Park?',
 '保健室|I can call your family if you want.|よければ家の人に電話できます。|電話してほしいと頼む|Yes, could you call them, please?|No, please do not call them.|I will get a new notebook.'],
 8:[
 '学校|The meeting begins at four, but the classroom has changed.|会合は4時に始まりますが、教室は変わりました。|新しい教室を尋ねる|Which classroom should we go to?|What time did it start yesterday?|Could we finish the meeting at three?',
 'お店|This battery is cheaper, but it does not fit your camera.|この電池は安いですが、あなたのカメラには合いません。|合う電池を見せてほしいと頼む|Could you show me one that fits?|Could you make this one cheaper?|Could you repair the camera?',
 '天気・予定|It should clear up after lunch.|昼食後には晴れる見込みです。|昼食後に出発しようと提案する|Why do we not leave after lunch?|Why do we not leave before breakfast?|I think it rained all day yesterday.'],
 9:[
 '空港|Your flight has been delayed, but it will still leave from Gate Four.|便は遅れていますが、出発ゲートは4番のままです。|新しい出発予定時刻を尋ねる|What is the new departure time?|Which gate did the flight move to?|When does the airport close?',
 '図書館|The room can be reserved only by groups of four or more.|その部屋を予約できるのは4人以上の団体だけです。|3人で使える別の部屋を尋ねる|Is there another room that three of us can use?|Can I reserve this room for one person?|Could you cancel the reservation for our group of five?',
 '電話|Mika will be back at five. Would you like to leave a message?|ミカは5時に戻ります。伝言を残しますか。|自分が5時過ぎにかけ直すと伝える|I will call back after five.|Please ask Mika to call me before five.|I left my phone at home yesterday.']
};
const tiers=DIFFICULTIES;
function meta(k,g,i,n,q){
 const difficulty=tiers[Math.floor(i*tiers.length/n)];
 return {...q,level:Math.min(4,Math.max(1,g-3)),practiceGrade:g,practiceTier:difficulty,grade:g,grades:[g],difficulty,difficultyByGrade:{[g]:difficulty},
  skill:GAME_SKILL[k],problem:q.ja||q.prompt,answerMethod:GAME_METHOD[k],correctAnswer:q.answer||q.en,hint:q.hints[0],shortExplanation:q.explain};
}
const add=(k,g,i,n,q)=>BANK[k].push(meta(k,g,i,n,{...q,id:`practice26-${k}-${g}-${i}`}));
for(const {grade:g} of GRADE_LEVELS){
 const [wordTopic,...vocab]=words[g];
 vocab.forEach((item,i)=>{
  const [en,ja]=item.split(':');const explain=`${en} は「${ja}」です。`;
  for(const k of ['fighter','invaders']) add(k,g,i,vocab.length,{topic:wordTopic,en,ja:`${ja}（${en[0]}で始まる）`,answers:[en],
   hints:[`${en[0]} で始まります。`,`${en.length} 文字です。`,en],explain});
 });
 grammar[g].forEach((row,i)=>{
  const [topic,en,ja,answer,b,c,explain]=row.split('|'),tokens=en.slice(0,-1).split(' ');
  const q={topic:g<=6?'日常表現':topic,en,ja,tokens,explain,hints:[explain,`最初の2語：${tokens.slice(0,2).join(' ')}`,en]};
  add('blocks',g,i,grammar[g].length,{...q,ja:`${ja}（${tokens[0]} で始める）`});
  if(tokens.filter(w=>w===answer).length!==1||new Set([answer,b,c]).size!==3)throw Error('Invalid practice gap: '+en);
  add('jump',g,i,grammar[g].length,{...q,answer,choices:[answer,b,c],prompt:tokens.map(w=>w===answer?'_____':w).join(' ')+en.slice(-1)});
 });
 talk[g].forEach((row,i)=>{
  const [scene,npc,npcJa,ja,en,b,c]=row.split('|'),sceneIndex=QUEST_SCENES.findIndex(r=>r[0]===scene);
  if(sceneIndex<0)throw Error('Unknown dialogue scene: '+scene);
  const [,label,item]=QUEST_SCENES[sceneIndex];
  add('quest',g,i,talk[g].length,{topic:'会話・'+scene,scene,sceneIndex,label,item,step:i,npc,npcJa,ja,en,choices:[en,b,c],
   hints:[npcJa,`目的：${ja}`,en],explain:`「${ja}」には「${en}」と答えられます。`});
 });
 const used=new Set(BANK.maze.map(q=>q.start.join()+':'+q.target.join()));
 const options=[],limit=6;
 const [low,high]=g<=4?[2,6]:g<=6?[3,8]:g<=8?[5,12]:[7,15];
 for(let a=0;a<mazeCells.length && options.length<limit;a++)for(let b=0;b<mazeCells.length && options.length<limit;b++){
  const start=mazeCells[(a*13+g*3)%mazeCells.length],target=mazeCells[(b*17+g*11+a)%mazeCells.length];
  const key=start.join()+':'+target.join(), route=mazePath(start,target);
  if(used.has(key)||!route||route.length<low||route.length>high)continue;
  used.add(key); options.push({start:[...start],target:[...target],route});
 }
 if(options.length!==limit)throw Error('Not enough valid listening paths: '+g);
 options.sort((a,b)=>a.route.length-b.route.length);
 options.forEach(({start,target,route},i)=>{
  const parts=[];
  for(const dir of route){
   if(parts.at(-1)?.[0]===dir)parts.at(-1)[1]++;
   else parts.push([dir,1]);
  }
  const nums=NUMBERS.concat(['ten','eleven','twelve','thirteen','fourteen','fifteen']);
  const en=parts.map(([dir,n],j)=>(j?'Then move ':'Move ')+nums[n]+' '+(n===1?'square':'squares')+' '+(dir==='left'||dir==='right'?'to the '+dir:dir)+'.').join(' ');
  const ja=parts.map(([dir,n])=>JA_DIR[dir]+'に'+n+'マス').join('、次に');
  const topic=g<=5?'方向・数の聞き取り':'順序・指示の聞き取り';
  add('maze',g,i,limit,{topic,start,target,route,en,ja,hints:['square は迷路の「マス」です。',`最初の方向は ${JA_DIR[route[0]]} です。`,ja],explain:'出発地点から '+ja+' 進みます。'});
 });
}
})();
