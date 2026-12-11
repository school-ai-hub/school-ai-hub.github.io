/* Fill only empty ordinary grade/topic tiers. Existing records and assignments stay intact. */
(()=>{
const vocab={
 '暮らし・動作':['plug:コンセントに差し込む（pで始まる）','rinse:水でさっとすすぐ（rで始まる）','stack:ものを積み重ねる（sで始まる）'],
 '動作・状態・気持ち':['relaxed:緊張がとけてくつろいだ（rで始まる）','worried:心配している（wで始まる）','proud:誇りに思っている（pで始まる）'],
 '色と身の回りのもの':['scarf:首に巻くマフラー（sで始まる）','belt:ズボンなどのベルト（bで始まる）','comb:髪をとかすくし（cで始まる）']
};
// A complete sentence, meaning, target, two distinct distractors. Alternatives
// in a gap are either ungrammatical here or do not match the Japanese.
const grammar={
 'be動詞':[
 ['These keys are not mine.','この鍵は私のものではありません。','are','am','is'],
 ['The doors are open.','そのドアは開いています。','are','is','am'],
 ['My lunch is in this bag.','私の昼食はこのかばんに入っています。','is','are','am']],
 '場所':[
 ['The bike is behind the shed.','自転車は物置の後ろにあります。','behind','inside','under'],
 ['My bag is under the desk.','私のかばんは机の下にあります。','under','on','behind'],
 ['The kite is above the tree.','たこは木より上にあります。','above','under','behind']],
 '進行形':[
 ['The baby is sleeping now.','赤ちゃんは今、眠っています。','sleeping','sleeps','sleep'],
 ['They are painting a sign.','彼らは看板を塗っています。','painting','paints','paint'],
 ['I am looking for my keys.','私は鍵を探しています。','looking','looks','look']],
 '過去形':[
 ['We found a small shell.','私たちは小さな貝殻を見つけました。','found','finding','finds'],
 ['I made this card.','私はこのカードを作りました。','made','making','makes'],
 ['Their bus left at noon.','彼らのバスは正午に出発しました。','left','leaves','leaving']],
 '未来':[
 ['Miki will visit us next week.','ミキは来週、私たちを訪ねます。','will','did','was'],
 ['We will meet at the gate.','私たちはその門で会う予定です。','will','did','were'],
 ['I will bring two towels.','私はタオルを二枚持っていきます。','will','was','did']],
 '日常表現':[
 ['Please have a seat.','どうぞおかけください。','seat','drink','look'],
 ['Can you wait a minute?','少し待ってくれますか。','wait','run','read'],
 ['Thank you for the card.','カードをありがとう。','for','on','under']],
 '否定文':[
 ["Mina does not play chess.",'ミナはチェスをしません。','does','do','is'],
 ["I did not lose my pass.",'私は定期券をなくしませんでした。','did','was','am'],
 ["These boxes are not empty.",'これらの箱は空ではありません。','not','very','always']],
 '一般動詞':[
 ['Aki brings two pencils.','アキは鉛筆を二本持ってきます。','brings','bring','bringing'],
 ['Dad washes the cups.','お父さんはカップを洗います。','washes','wash','washing'],
 ['This bus stops at Oak Park.','このバスはオーク公園に停まります。','stops','stop','stopping']],
 '比較':[
 ['My ruler is longer than yours.','私の定規はあなたのより長いです。','longer','shorter','longest'],
 ['This box is heavier than that one.','この箱はあの箱より重いです。','heavier','lighter','heaviest'],
 ['June is warmer than May here.','ここでは6月は5月より暖かいです。','warmer','cooler','warmest']],
 '過去進行形':[
 ['We were planting flowers at noon.','正午に私たちは花を植えていました。','were','was','did'],
 ['At noon I was washing the car.','私は正午に車を洗っていました。','was','were','am'],
 ['Ken was drawing a map then.','そのときケンは地図を描いていました。','drawing','drew','draw']],
 '接続詞':[
 ['I took an umbrella because it was raining.','雨が降っていたので、私は傘を持っていきました。','because','before','until'],
 ['I wanted tea but ordered juice.','紅茶が欲しかったのですが、ジュースを注文しました。','but','because','if'],
 ['Call me when you get home.','家に着いたときに電話してください。','when','before','until']],
 '文構造':[
 ['The soup smells good.','スープはいいにおいがします。','smells','sees','hears'],
 ['She gave me a map.','彼女は私に地図をくれました。','gave','wrote','told'],
 ['I found the door open.','ドアが開いていることに気づきました。','open','opens','opening']],
 '助動詞':[
 ['You may use this desk.','この机を使ってもかまいません。','may','must','did'],
 ['You must wear a helmet.','ヘルメットをかぶらなければなりません。','must','may','did'],
 ['May I borrow your pen?','あなたのペンを借りてもよいですか。','May','Must','Did']],
 '疑問文':[
 ['Which book did you choose?','どの本を選びましたか。','Which','When','Who'],
 ['Does Riku live on this street?','リクはこの通りに住んでいますか。','Does','Do','Is'],
 ['Where did you find the key?','どこでその鍵を見つけましたか。','Where','Why','When']],
 '不定詞':[
 ['We went out to buy milk.','私たちは牛乳を買いに外出しました。','to','at','in'],
 ['I hope to see you soon.','近いうちに会えたらと思います。','to','at','under'],
 ['I have a letter to write.','私は書かなければならない手紙があります。','to','at','from']],
 '動名詞':[
 ['She enjoys making models.','彼女は模型を作るのを楽しみます。','making','make','makes'],
 ['Reading helps me relax.','読書は私がくつろぐのに役立ちます。','Reading','Reads','Read'],
 ['We talked about visiting Kyoto.','私たちは京都を訪ねることについて話しました。','visiting','visit','visited']],
 '受け身':[
 ['These bags were made in Japan.','これらのかばんは日本で作られました。','made','make','makes'],
 ['This bridge was built in 1990.','この橋は1990年に建てられました。','built','build','building'],
 ['The windows were cleaned at noon.','窓は正午に掃除されました。','cleaned','cleans','cleaning']],
 '関係代名詞':[
 ['I know a girl who plays drums.','私はドラムを演奏する女の子を知っています。','who','where','when'],
 ['This is a book that explains clouds.','これは雲を説明する本です。','that','where','when'],
 ['Do you know the man who called?','電話してきた男性を知っていますか。','who','where','when']]
};
// English cue | Japanese cue | explicit reply goal | correct answer | two wrong replies.
const scenes={
'カフェ':[
'Can I get you a drink?|お飲み物はいかがですか。|水を頼む|Water, please.|A cookie, please.|I have a ticket.',
'Would you like ice in your tea?|紅茶に氷は入れますか。|氷なしの紅茶を頼む|No ice, please.|Yes, lots of ice.|I do not want any tea.',
'Is this seat taken?|この席は、だれか使っていますか。|空いていると答える|No, you can sit here.|Yes, my friend is sitting here.|I ordered tea.'],
'お店':[
'Would you like paper or plastic?|紙袋とビニール袋のどちらがいいですか。|紙袋を選ぶ|A paper bag, please.|A plastic bag, please.|I brought my own bag.',
'We are out of red notebooks.|赤いノートは売り切れです。|青があるか尋ねる|Do you have any blue ones?|How much is the red one?|I do not need a notebook.',
'Would you like the receipt?|レシートは必要ですか。|レシートを受け取る|Yes, please.|No, keep it, please.|I would like to buy a pen.'],
'図書館':[
'This book is due on Tuesday.|この本の返却期限は火曜日です。|火曜日までに返すと伝える|I will bring it back by Tuesday.|I will bring it back on Friday.|I bought it on Tuesday.',
'The reading room is full.|閲覧室は満員です。|外で待ってよいか尋ねる|May I wait outside?|Can I sit at that desk now?|I am leaving for home.',
'Do you need a quiet place to study?|静かに勉強できる場所が必要ですか。|必要だと伝える|Yes, I need a quiet place.|No, I am going home.|I do not need to study.'],
'駅':[
'The next train is at nine.|次の電車は9時です。|その列車のホームを尋ねる|Which platform does it leave from?|How far is the bus stop?|The train left at eight.',
'This ticket is for one person.|この切符は一人分です。|もう一枚必要だと伝える|I need another ticket, please.|One ticket is enough.|I bought a bus ticket.',
'The train is ten minutes late.|電車は10分遅れです。|まだ時間があると友達に伝える|We still have time.|We have already missed it.|We must get off here.'],
'公園':[
'Can we play here?|ここで遊べますか。|芝生の上で遊べると伝える|Yes, we can play on the grass.|No, the grass is closed.|We can swim across the river.',
'Would you like to join our game?|いっしょにゲームをしませんか。|参加したいと伝える|Yes, I would love to join you.|No, I want to go home.|I lost my pencil at school.',
'Did you find my cap?|私の帽子を見つけましたか。|ベンチの上にあったと伝える|Yes, it was on the bench.|No, I did not see it.|I saw a bus.'],
'保健室':[
'Where does it hurt?|どこが痛いですか。|ひざが痛いと伝える|My knee hurts.|I feel great.|I like this room.',
'Would you like to sit down?|座りますか。|座りたいと答える|Yes, please.|No, I can stand.|I sat here yesterday.',
'Can you tell me what happened?|何があったか教えてくれますか。|走っていて転んだと伝える|I fell while I was running.|I am going to run tomorrow.|I was reading in the library.'],
'ホテル':[
'Here is your room key.|こちらが部屋の鍵です。|お礼を言う|Thank you.|Two tickets, please.|I live here.',
'Would you like a map?|地図はいりますか。|地図がほしいと答える|Yes, please.|No, I have a map.|At seven.',
'Your room is on the third floor.|お部屋は3階です。|エレベーターの場所を聞く|Where is the elevator?|Where can I buy a snack?|Is my room on the first floor?'],
'学校':[
'Did you bring your notebook?|ノートは持ってきましたか。|持ってきたと答える|Yes, I did.|No, I forgot it.|I have a red bag.',
'Can you see the board from there?|そこから黒板は見えますか。|見えないと答える|No, I cannot see it.|Yes, I can see it well.|I wrote it yesterday.',
'The school trip is next week.|遠足は来週です。|集合時間を尋ねる|What time should we meet?|Are we at the school now?|I took the bus yesterday.'],
'道案内':[
'Are you looking for the park?|公園を探していますか。|公園を探していると答える|Yes, I am.|No, I need the station.|I am playing soccer.',
'Go straight and turn left.|まっすぐ進んで左へ曲がってください。|左か確認する|Left, right?|Turn right, right?|Should I stop here?',
'It is next to the bank.|銀行の隣にあります。|案内にお礼を言う|Thank you for your help.|No, I do not have any money.|I work at the bank.'],
'空港':[
'Where are you going?|どこへ行きますか。|札幌へ行くと答える|Sapporo.|By bus.|At ten.',
'Can I see your ticket?|航空券を見せてもらえますか。|券を渡す|Here you are.|I do not have it.|It is next to a bank.',
'Your flight leaves from gate five.|出発ゲートは5番です。|5番だったか確認する|Gate five, right?|Gate three, right?|The train left.'],
'水族館':[
'What would you like to see?|何が見たいですか。|クラゲが見たいと答える|I want to see the jellyfish.|I want to see the seals.|The show ends at five.',
'The seal show starts at two.|アザラシのショーは2時に始まります。|開始時刻を確かめる|It starts at two, right?|It starts at three, right?|I saw a big turtle.',
'Did you enjoy the show?|ショーは楽しめましたか。|アザラシが好きだったと答える|Yes, I liked the seals.|No, I missed the show.|I will take a bus.'],
'家':[
'What should we make for lunch?|昼ご飯は何を作りましょうか。|スープを提案する|Let us make soup.|Let us make sandwiches.|It is my blue bag.',
'Could you set the table?|食卓の準備をしてくれますか。|すぐにすると答える|Sure, I will do it now.|Sorry, I cannot do it.|I washed the table yesterday.',
'Is the window open?|窓は開いていますか。|閉まっていると答える|No, it is closed.|Yes, it is open.|It is by the door.'],
'電話':[
'Hello. Is this Kai?|もしもし、カイさんですか。|自分がカイだと答える|Yes, this is Kai.|No, this is Rui.|I called Kai yesterday.',
'May I speak to Aya?|アヤさんをお願いします。|今電話を代わると伝える|One moment, please.|Aya is not here.|Call back tomorrow.',
'May I take a message?|伝言をお預かりしますか。|折り返し電話を頼む|Please ask her to call me back.|Please do not call me.|I already spoke to her.'],
'天気・予定':[
'It may rain this afternoon.|午後は雨が降るかもしれません。|傘を持っていくと伝える|I will take an umbrella.|I will leave my umbrella at home.|I will buy a pen.',
'It is very hot today.|今日はとても暑いです。|日陰で休むことを提案する|Let us rest in the shade.|Let us run in the sun.|It was snowing yesterday.',
'What will you do if it snows?|雪が降ったら何をしますか。|家で本を読むと答える|I will read at home.|I will swim outside.|I bought a book yesterday.'],
'スポーツ施設':[
'Do you need a ball?|ボールは必要ですか。|借りたいと答える|Yes, may I borrow one?|No, I brought my own ball.|Can I return the shoes?',
'The gym closes at six.|体育館は6時に閉まります。|6時までに出ると伝える|I will leave before six.|I will get here after six.|I need a tennis racket.',
'Where would you like to practice?|どこで練習したいですか。|コートで練習したいと答える|I would like to practice on the court.|I would like to practice in the pool.|I played for an hour.']
};
const counts=(game,g,t,topic)=>questionsFor(game,g,DIFFICULTIES[t],topic).length;
function decorate(game,grade,t,q){
 const difficulty=DIFFICULTIES[t];
 return {...q,level:Math.min(4,Math.max(1,grade-3)),practiceGrade:grade,practiceTier:difficulty,
  grades:[grade],grade,difficulty,difficultyByGrade:{[grade]:difficulty},skill:GAME_SKILL[game],
  problem:q.ja||q.prompt,answerMethod:GAME_METHOD[game],correctAnswer:q.answer||q.en,
  hint:q.hints[0],shortExplanation:q.explain};
}
for(const game of ['fighter','invaders','blocks','jump']){
 for(const {grade:g} of GRADE_LEVELS){
  const topics=[...new Set(BANK[game].filter(q=>q.grades.includes(g)).map(q=>q.topic))];
  topics.forEach((topic,ti)=>DIFFICULTIES.forEach((_,t)=>{
   if(counts(game,g,t,topic))return;
   const wordGame=game==='fighter'||game==='invaders',rows=(wordGame?vocab:grammar)[topic];
   if(!rows)return;
   rows.forEach((row,i)=>{
    const id=['tier26',game,g,ti,t,i].join('-');
    const source=wordGame?row.split(':')[0]:row[0], en=source;
    if(wordGame){
     const ja=row.split(':')[1],explain=en+' は「'+ja.split('（')[0]+'」です。';
     BANK[game].push(decorate(game,g,t,{id,topic,en,ja,answers:[en],hints:[en[0]+' で始まります。',en.length+'文字です。',en],explain}));
    }else{
     const [,ja,answer,b,c]=row,tokens=en.replace(/[.?]$/,'').split(' ');
     const explain='解答例：'+en+' ｜ '+ja;
     const q={id,en,ja:game==='blocks'?ja+'（'+tokens[0]+' で始める）':ja,topic,tokens,hints:['日本語と英文の意味を照らし合わせよう。','英文の出だし：'+tokens.slice(0,2).join(' '),en],explain};
     if(game==='jump'){q.answer=answer;q.choices=[answer,b,c];q.prompt=tokens.map(w=>w===answer?'_____':w).join(' ')+en.slice(-1);}
     BANK[game].push(decorate(game,g,t,q));
    }
   });
  }));
 }
}
for(const {grade:g} of GRADE_LEVELS)QUEST_SCENES.forEach(([scene,label,item],si)=>DIFFICULTIES.forEach((_,t)=>{
 if(counts('quest',g,t,'scene:'+si))return;
 const rows=scenes[scene];
 if(!rows)return;
 rows.forEach((row,i)=>{
  const [npc,npcJa,ja,en,b,c]=row.split('|'),topic='会話・'+scene;
  const explain='この場面では「'+en+'」と答えられます。';
  BANK.quest.push(decorate('quest',g,t,{id:['tier26','quest',g,si,t,i].join('-'),scene,sceneIndex:si,label,item,step:i,topic,npc,npcJa,ja,en,choices:[en,b,c],
    hints:['相手：「'+npcJa+'」','目的：'+ja,en],explain}));
 });
}));
})();
