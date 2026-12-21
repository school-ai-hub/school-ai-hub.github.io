/* Site-authored junior-high foundation practice; existing menus and question IDs stay unchanged. */
(()=>{
const grammar=[[7,0,"be動詞","These are my new shoes.","これらは私の新しい靴です。","are","am","is","These は複数なので are を使います。"],
[7,0,"一般動詞","I wash my hands before lunch.","私は昼食の前に手を洗います。","wash","washes","washing","主語が I の現在形は wash です。"],
[7,0,"助動詞","My sister can draw a horse.","姉は馬の絵を描くことができます。","draw","draws","drawing","can の後ろは動詞の原形です。"],
[7,0,"疑問文","Where is your new classroom?","あなたの新しい教室はどこですか。","Where","When","Who","場所をたずねるので Where です。"],
[7,1,"一般動詞","My brother brushes his teeth after breakfast.","兄は朝食後に歯をみがきます。","brushes","brush","brushing","主語が兄一人で現在の習慣なので、brush に es を付けます。"],
[7,1,"否定文","Yui does not eat breakfast at school.","ユイは学校で朝食を食べません。","does","do","is","三人称単数の現在の否定は does not と動詞の原形です。"],
[7,1,"進行形","The children are waiting for the bus.","子どもたちはバスを待っています。","waiting","wait","waited","are waiting は今している動作を表します。"],
[7,1,"過去形","Last night I wrote a letter to Emi.","昨夜、私はエミに手紙を書きました。","wrote","write","writes","write の過去形は wrote です。"],
[7,2,"疑問文","Which bag did Ken buy yesterday?","ケンは昨日どのかばんを買いましたか。","buy","bought","buys","did の後ろの一般動詞は原形です。"],
[7,2,"過去形","We found a small bird near the gate.","私たちは門の近くで小さな鳥を見つけました。","found","find","finding","find の過去形は found です。"],
[7,2,"場所","The bakery is next to the library.","パン屋は図書館の隣です。","to","at","on","next to は「〜の隣に」です。"],
[7,2,"否定文","The players did not use this ball.","選手たちはこのボールを使いませんでした。","use","used","uses","did not の後ろは動詞の原形です。"],
[8,0,"過去進行形","I was reading when the phone rang.","電話が鳴ったとき、私は読書をしていました。","was","am","were","過去のある時点の動作を I was reading で表します。"],
[8,0,"比較","This bag is heavier than mine.","このかばんは私のものより重いです。","heavier","heaviest","heavy","比べる相手を than で続け、heavy は heavier になります。"],
[8,0,"未来","I am going to join the art club.","私は美術部に入るつもりです。","to","for","at","be going to の後ろに動詞の原形を置きます。"],
[8,0,"助動詞","You must wear a helmet here.","ここではヘルメットを着用しなければなりません。","wear","wears","wearing","must の後ろは動詞の原形です。"],
[8,1,"接続詞","I stayed home because I had a fever.","熱があったので、私は家にいました。","because","if","although","because は後ろに理由を続けます。"],
[8,1,"過去進行形","Rina was cooking while I was cleaning.","私が掃除をしている間、リナは料理をしていました。","cooking","cook","cooked","was cooking でそのとき進行中だった動作を表します。"],
[8,1,"比較","Mari can run as fast as Aya.","マリはアヤと同じくらい速く走れます。","fast","faster","fastest","as と as の間には fast の原級を入れます。"],
[8,1,"文構造","I showed my friend the photo.","私は友達にその写真を見せました。","showed","saw","looked","show＋人＋物で「人に物を見せる」です。"],
[8,2,"接続詞","If you need help, please call me.","助けが必要なら私に電話してください。","If","Although","Because","If はここでは「もし〜なら」という条件を表します。"],
[8,2,"比較","This is the most useful app on my phone.","これは私のスマホの中でいちばん役に立つアプリです。","most","more","much","useful の最上級は most useful です。"],
[8,2,"文構造","The warm soup made me sleepy.","温かいスープを飲んで私は眠くなりました。","sleepy","sleep","sleeps","make＋人＋形容詞で「人をある状態にする」です。"],
[8,2,"助動詞","You do not have to bring lunch tomorrow.","明日は昼食を持参する必要はありません。","have","must","ought","do not have to は「〜する必要はない」です。"],
[9,0,"受け身","The window was broken by the wind.","その窓は風で割れました。","broken","broke","breaking","受け身は be 動詞＋過去分詞。break の過去分詞は broken です。"],
[9,0,"現在完了","I have just finished my homework.","私はたった今、宿題を終えました。","finished","finish","finishing","have just の後ろに過去分詞を置きます。"],
[9,0,"不定詞","We went to the park to watch birds.","私たちは鳥を見るために公園へ行きました。","watch","watched","watching","目的を表す to の後ろは動詞の原形です。"],
[9,0,"動名詞","She enjoys taking pictures of flowers.","彼女は花の写真を撮ることを楽しんでいます。","taking","take","takes","enjoy の後ろに動作を置くときは -ing 形です。"],
[9,1,"現在完了","We have known each other since April.","私たちは4月からの知り合いです。","since","for","during","続いていることの起点を since で表します。"],
[9,1,"関係代名詞","The boy who helped us is my cousin.","私たちを助けてくれた男の子はいとこです。","who","when","where","人を説明し、その節の主語になる who を選びます。"],
[9,1,"受け身","These bags are made from old clothes.","これらのかばんは古着から作られています。","made","make","making","複数の主語で現在の受け身なので are made です。"],
[9,1,"疑問文","Do you know how this machine works?","この機械がどう動くか知っていますか。","works","work","working","how の後ろは this machine works の語順です。"],
[9,2,"現在完了","Have you ever ridden a horse?","今までに馬に乗ったことはありますか。","ridden","rode","ride","経験をたずねる Have you ever に過去分詞 ridden が続きます。"],
[9,2,"関係代名詞","This is the book that changed my life.","これが私の人生を変えた本です。","that","where","when","本を説明する節の主語として that を使います。"],
[9,2,"文構造","My father asked me to close the door.","父は私にドアを閉めるよう頼みました。","close","closed","closing","ask＋人＋to＋動詞の原形で「人に〜するよう頼む」です。"],
[9,2,"不定詞","This box is too heavy for me to carry.","この箱は私には重すぎて運べません。","carry","carried","carrying","too … for 人 to 動詞で「人には…すぎて〜できない」です。"]];
const words=[[7,0,"場所・学習","eraser:文字を消す消しゴム","ruler:線を引いたり長さを測ったりする定規","subject:学校で学ぶ教科","shelf:物を並べる棚"],
[7,1,"暮らし・動作","fix:こわれたものを直す","lock:鍵をかける","fold:紙などを折りたたむ","drop:手から物を落とす"],
[7,2,"場所・学習","locker:学校などにある鍵付きの収納箱","chapter:本の章","uniform:学校や職場の制服","practice:上達するための練習"],
[8,0,"旅行・仕事・地域","subway:地下鉄","vehicle:自動車などの乗り物","route:ある場所までの道順や経路","tunnel:山や地下を通り抜けるトンネル"],
[8,1,"場所・学習","example:説明の手がかりとなる例","meaning:言葉などの意味","sentence:単語がまとまって内容を伝える文","mistake:間違い"],
[8,2,"旅行・仕事・地域","aboard:船や飛行機などに乗って","cancel:予定した行事などを取りやめる","reserve:席や部屋などを前もって予約する","destination:旅行などの目的地"],
[9,0,"社会・考え方","local:ある地域の、その土地の","fair:かたよりがなく公平な","public:一般の人が利用できる公共の","citizen:ある国や地域の市民"],
[9,1,"学習・社会・デジタル","waste:捨てられるごみや廃棄物","battery:電力をたくわえる電池","screen:端末などで文字や画像を表示する画面","digital:情報を数字で扱うデジタルの"],
[9,2,"社会・考え方","suggest:案や考えを提案する","effective:ねらった効果がある","agree:意見に同意する","share:他の人と情報や物を共有する"]];
const talk=[[7,0,"学校","Is this your pencil case?","これはあなたの筆箱ですか。","自分のものだと答える","Yes, it is mine.","No, it isn't mine.","It's on your desk."],
[7,0,"カフェ","Would you like tea or juice?","紅茶とジュースのどちらがいいですか。","紅茶をお願いする","Tea, please.","Juice, please.","I'd like some water."],
[7,1,"駅","The train leaves from platform two.","列車は2番ホームから出ます。","何時に出るか聞く","What time does it leave?","How much is a ticket?","Where is platform two?"],
[7,1,"図書館","You can borrow two books today.","今日は本を2冊借りられます。","いつ返すか聞く","When should I bring them back?","Where can I buy a book?","May I borrow three books?"],
[7,2,"学校","Our class starts at nine tomorrow.","明日は9時に授業が始まります。","どの教室で始まるか聞く","Which classroom should we go to?","What did we study yesterday?","Does the bus leave at nine?"],
[7,2,"お店","This shirt comes in blue and white.","このシャツは青と白があります。","青を試着したいと伝える","Can I try on the blue one?","How much is the white one?","I'll take the white one."],
[8,0,"電話","Sorry, Isamu isn't home right now.","すみません、イサムは今家にいません。","あとで自分がかけ直すと言う","I'll call again later.","Could you call me right now?","I'm talking to him now."],
[8,0,"保健室","How are you feeling now?","今の具合はどうですか。","少しよくなったと伝える","I feel a little better.","I feel much worse.","I don't have a watch."],
[8,1,"図書館","The study room is full today.","今日は自習室が満員です。","ほかに勉強できる場所を聞く","Is there another place where I can study?","What time did the room open yesterday?","Can I return a book here?"],
[8,1,"天気・予定","It may rain before noon.","正午前に雨が降るかもしれません。","傘を持っていこうと提案する","Let's take an umbrella with us.","Let's leave our umbrellas at home.","Let's check where we parked."],
[8,2,"駅","This train doesn't stop at River Park.","この列車はリバーパークには止まりません。","そこで止まる列車を聞く","Which train stops at River Park?","Does this train have a restroom?","How much did your ticket cost?"],
[8,2,"お店","This notebook has fewer pages than that one.","このノートはあちらよりページが少ないです。","ページが多い方を買うと伝える","I'll buy the one with more pages.","I'll buy the thinner one.","I don't need a notebook."],
[9,0,"学校","I've just sent you the schedule.","ちょうど今、予定表を送りました。","受け取ったので後で確認すると伝える","I got it. I'll check it later.","Please send it again. I didn't get it.","I can't send it until tomorrow."],
[9,0,"公園","The west gate is closed today.","今日は西門が閉まっています。","使える入口を聞く","Which gate is open today?","When did the west gate open yesterday?","Is the park bigger than before?"],
[9,1,"空港","Your flight has been delayed by an hour.","お乗りの便は1時間遅れています。","何時に到着予定か聞く","What time will we arrive now?","Where can I buy a ticket?","How many people are on the plane?"],
[9,1,"学校","We need someone to explain the rules in English.","英語でルールを説明する人が必要です。","自分が説明を引き受ける","I can explain them.","I can write down what you say.","I can bring the equipment."],
[9,2,"図書館","All the copies of that book are out.","その本は全冊貸し出し中です。","返ってきたら知らせてほしいと頼む","Could you let me know when a copy is returned?","Could you show me where to return this book?","Could you lend me this dictionary?"],
[9,2,"スポーツ施設","The gym can only be used by groups with a reservation.","体育館は予約した団体だけが利用できます。","自分たちのグループの予約方法を聞く","How can I make a reservation for our group?","Can our group enter without a reservation?","When was this gym built?"]];
const seq={};
function add(k,g,t,q){
 const difficulty=DIFFICULTIES[t], prefix='foundation26-'+k+'-'+g+'-'+t;
 const id=prefix+'-'+(seq[prefix]=(seq[prefix]||0)+1);
 BANK[k].push({...q,id,level:g-5,practiceGrade:g,practiceTier:difficulty,grade:g,grades:[g],difficulty,difficultyByGrade:{[g]:difficulty},
  skill:GAME_SKILL[k],problem:q.ja||q.prompt,answerMethod:GAME_METHOD[k],correctAnswer:q.answer||q.en,hint:q.hints[0],shortExplanation:q.explain});
}
for(const [g,t,topic,...items] of words)for(const item of items){
 const [en,ja]=item.split(':'),explain=en+' は「'+ja+'」です。';
 for(const k of ['fighter','invaders'])add(k,g,t,{topic,en,ja:ja+'（'+en[0]+'で始まる）',answers:[en],
  hints:[en[0]+' で始まります。',en.length+' 文字です。',en],explain});
}
for(const [g,t,topic,en,ja,answer,b,c,explain] of grammar){
 const marks=en.slice(-1),tokens=en.slice(0,-1).split(' ');
 if(tokens.filter(w=>w===answer).length!==1||new Set([answer,b,c]).size!==3)throw Error('Invalid foundation gap: '+en);
 const q={topic,en,ja,tokens,explain,hints:[explain,'最初の2語：'+tokens.slice(0,2).join(' '),en]};
 add('blocks',g,t,{...q,ja:ja+'（'+tokens[0]+' で始める）'});
 add('jump',g,t,{...q,answer,choices:[answer,b,c],prompt:tokens.map(w=>w===answer?'_____':w).join(' ')+marks});
}
for(const [g,t,scene,npc,npcJa,ja,en,b,c] of talk){
 const sceneIndex=QUEST_SCENES.findIndex(r=>r[0]===scene);
 if(sceneIndex<0)throw Error('Unknown foundation dialogue scene: '+scene);
 const [,label,item]=QUEST_SCENES[sceneIndex];
 // Talk Quest chooses only one response per conversation step.
 const occupied=new Set(BANK.quest.filter(q=>q.grades.includes(g)&&q.difficultyByGrade[g]===DIFFICULTIES[t]&&q.sceneIndex===sceneIndex).map(q=>q.step));
 const step=[0,1,2,3,4,5,6].find(i=>!occupied.has(i));
 if(step===undefined)throw Error('No open dialogue step: '+scene);
 add('quest',g,t,{topic:'会話・'+scene,scene,sceneIndex,label,item,step,npc,npcJa,ja,en,choices:[en,b,c],
  hints:[npcJa,'目的：'+ja,en],explain:'「'+ja+'」には「'+en+'」と答えられます。'});
}
const used=new Set(BANK.maze.map(q=>q.start.join()+':'+q.target.join()));
const all=[];
for(const start of mazeCells)for(const target of mazeCells){
 if(used.has(start.join()+':'+target.join()))continue;
 // Filter by minimum taxicab distance before computing a shortest route.
 const dist=Math.abs(start[0]-target[0])+Math.abs(start[1]-target[1]);
 if(dist<3||dist>12)continue;
 all.push({start,target,dist});
}
const nums=[...NUMBERS,'ten','eleven','twelve','thirteen','fourteen','fifteen'];
const bands=[[3,5],[5,8],[8,12]];
for(const g of [7,8,9])for(const [t,[lo,hi]] of bands.entries()){
 let chosen=null;
 for(let i=0;i<all.length;i++){
  const {start,target,dist}=all[(i+g*193+t*521)%all.length], key=start.join()+':'+target.join();
  if(used.has(key)||dist>hi)continue;
  const route=mazePath(start,target);
  if(!route||route.length<lo||route.length>hi)continue;
  const segments=[];
  for(const dir of route){
   if(segments.at(-1)?.[0]===dir)segments.at(-1)[1]++;
   else segments.push([dir,1]);
  }
  if(segments.length<t+2||segments.length>t+4)continue;
  chosen={start:[...start],target:[...target],route,segments};used.add(key);break;
 }
 if(!chosen)throw Error('Not enough foundation listening routes');
 const {start,target,route,segments}=chosen;
 const en=segments.map(([dir,n],i)=>(i?'Then move ':'Move ')+nums[n]+' '+(n===1?'square':'squares')+' '+(['left','right'].includes(dir)?'to the '+dir:dir)+'.').join(' ');
 const ja=segments.map(([dir,n])=>JA_DIR[dir]+'に'+n+'マス').join('、次に');
 add('maze',g,t,{topic:'順序・指示の聞き取り',start,target,route,en,ja,hints:['square は迷路の「マス」です。','最初の方向は '+JA_DIR[route[0]]+' です。',ja],explain:'出発地点から '+ja+' 進みます。'});
}
})();
