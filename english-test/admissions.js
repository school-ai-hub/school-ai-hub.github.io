(() => {
'use strict';
const $ = (s, root = document) => root.querySelector(s);
const byId = id => document.getElementById(id);
const d = (tag, txt, props={}) => {
  const el=document.createElement(tag);
  if(txt!==null) el.textContent=txt;
  Object.assign(el,props);
  return el;
};
const btn=(title,props={})=>d('button',title,{type:'button',...props});
function jump(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});}
const routes=['private','feature','recommend'];
function switchRoute(focus=false){
  const anchor=location.hash.slice(1);
  if(focus&&anchor&&!routes.includes(anchor))return;
  const route=routes.includes(anchor)?anchor:routes[0];
  for(const key of routes){
    byId(key).hidden=key!==route;
    const link=$('.hero a[href="#'+key+'"]');
    if(key===route)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  if(focus&&routes.includes(anchor))jump(byId(route+'-title'));
}
addEventListener('hashchange',()=>switchRoute(true));
switchRoute();

const mc=(prompt,choices,key,why,skill)=>[prompt,choices,key,why,skill];
const fill=(prompt,key,why,skill)=>[prompt,null,key,why,skill];
const grammar=(p,c,k,w)=>mc(p,c,k,w,'文法');
const order=(p,k,w)=>fill(p,k,w,'語句整序');
const write=(p,k,w)=>fill(p,k,w,'英作文');
const read=(p,c,k,w)=>mc(p,c,k,w,'長文読解');
const tests=[
{title:'第1回｜学校の菜園と修理イベント',
reading:{
  11:{title:'問12〜16の英文：A Quiet Corner',text:`Last spring, students at Midori Junior High School wanted to make a garden. They chose a sunny place beside the entrance because many people could see it. They bought plants with money from the school festival and put them in six large boxes. For the first two weeks, many students came to help. By June, however, only Yui and Noah were still watering the plants. Some of the plants died.

At first, Yui thought that her classmates were no longer interested. Noah asked several of them instead. A student said, “I wanted to help, but I didn't know when it was my turn.” Another said there was no place to leave a message when she had to go home early. The two students made a weekly list and put it near the classroom door. Each pair chose one day, and anyone who could not help could write a note. This made the work easier, but the boxes near the entrance still became too hot in the afternoon.

Their science teacher suggested moving two boxes to a quiet corner behind the gym. The students decided to compare the two places for a month. They used the same kind of plant in both places and gave each box the same amount of water. The plants behind the gym grew better. The corner got morning sun, but it stayed cooler later in the day.

The class moved the other boxes in July. Fewer visitors walked past the new garden, but the students put up a small sign to show the way. Yui was pleased with the plants, but she was more pleased that many classmates had started working together again.`},
  16:{title:'問17〜20の英文：Repair Day',text:`The town library will hold a Repair Day next Saturday. Volunteers will help visitors repair small bags and clothes. The first session begins at 10:00 and ends at 11:30. The second session runs from 1:00 to 2:30. You may come to only one session, and you must bring just one item. If you are under twelve, an adult must stay with you. You can use our tools, but you should bring any extra buttons or cloth that you want to use.

There is no fee. However, places are limited. Book by Thursday evening and tell us which item you will bring. If you cannot come, please cancel online by Friday noon so we can offer your place to another person.

The library will not repair phones or other things that use electricity. This event is about learning, so you will work with a volunteer rather than leave your item and come back for it later.`}
},
q:[
 grammar('空欄に入る最も適切な語は？　We have used this room ___ the new library opened.',['for','until','since','during'],2,'後ろは「新しい図書館が開いた」という継続の起点。since が合う。'),
 grammar('空欄に入る最も適切な語は？　The pictures ___ by my sister will be shown at the festival.',['drawing','drawn','drew','draw'],1,'pictures を後ろから説明する過去分詞。「姉（妹）によって描かれた写真・絵」。'),
 grammar('空欄に入る最も適切な語は？　The bag was ___ heavy for me to carry by myself.',['so','enough','such','too'],3,'too ＋ 形容詞 ＋ to で「…するには〜すぎる」。'),
 grammar('空欄に入る最も適切な語は？　Do you know why the train ___ late this morning?',['was','did','was it','did it'],0,'why から後ろは文の一部。the train was late の順にする。'),
 grammar('空欄に入る最も適切な語は？　If it ___ tomorrow, the team will practice in the gym.',['will rain','rains','rained','is raining yesterday'],1,'未来の条件を表す if の節では、ここでは現在形 rains を用いる。'),
 order('「彼女は私にそのポスターをどこに置けばよいか教えてくれました。」　語をすべて1回ずつ使う。（me / put / where / to / she / the poster / told）',['She told me where to put the poster'],'tell ＋人のあとに where to put（どこに置けばよいか）を続ける。'),
 order('「これは私が昨日見つけた鍵です。」　語をすべて1回ずつ使う。（the key / found / yesterday / I / this / that / is）',['This is the key that I found yesterday','This is the key that yesterday I found'],'the key の後ろの that I found ... が、その鍵を説明する。'),
 order('「私はその質問にどう答えてよいか分かりませんでした。」　語をすべて1回ずつ使う。（the question / did not / answer / know / I / to / how）',['I did not know how to answer the question',"I didn't know how to answer the question"],'did not のあとは原形 know。how to answer が「どう答えるか」。'),
 order('「その店は朝早く開いていたので、私たちは水を買うことができました。」　語をすべて1回ずつ使う。（opened / water / the shop / we / because / could / early / buy）',['We could buy water because the shop opened early','Because the shop opened early, we could buy water'],'could のあとに原形 buy。理由の because は文の前にも後ろにも置ける。'),
 write('「私たちが駅に着いたとき、雨が降っていました。」を英語にしなさい。arrive, rain, station を用い、雨の部分は過去進行形にすること。',['It was raining when we arrived at the station','When we arrived at the station, it was raining'],'到着は arrived、進行中だった雨は it was raining。雨の主語には it を用いる。'),
 write('「この町を訪れたことがありますか。」を英語にしなさい。ever, visit, town を用い、現在完了で書くこと。',['Have you ever visited this town?'],'経験を表す疑問文は Have you ever ＋ 過去分詞 …?。'),
 read('クラスは、なぜ最初に入口付近を選んだか。',['日当たりと人目につきやすさ','先生に勧められたから','入口は午後涼しかったから','自由に水道が使えたから'],0,'第1段落で sunny place と many people could see it の両方が示される。'),
 read('Noah が話を聞いた生徒たちについて、本文に合うものはどれか。',['園芸に飽きていた','当番や連絡の仕方が分かりにくかった','全員が早く帰宅する必要があった','家から植物を持って来られなかった'],1,'当番がいつか分からない、早く帰る日に連絡する場所がない、という二つの声を確認する。'),
 read('二つの場所を比べる際、同じにした条件として本文にあるものはどれか。',['午後の日光と気温','箱の置き場所と水の量','植物の種類と各箱への水の量','訪れる人の数と植物の種類'],2,'第3段落の the same kind of plant と the same amount of water。'),
 read('本文の流れに合う順序はどれか。A：当番の表を作る　B：箱の一部を移す　C：残りの箱を移す　D：植物が枯れる。',['A → B → D → C','B → D → C → A','D → C → A → B','D → A → B → C'],3,'6月に植物が枯れ、原因を聞いて当番表を作る。その後、比較のため一部を移し、結果を見て残りを移した。'),
 read('本文の結びで、Yuiが特にうれしく感じたことはどれか。',['植物が学校祭に間に合った','見学者が以前より増えた','生徒たちが再び協力し始めた','自分とNoahだけで庭を維持できた'],2,'最終文の more pleased that many classmates had started working together again が理由。'),
 read('11歳の子が午後の回に参加するとき、必要なことはどれか。',['自分の道具を全て持っていく','大人にその場にいてもらう','午前の回にも参加する','二つの物を持っていく'],1,'under twelve では大人が付き添う。道具は使え、参加は一回、持参品は一つ。'),
 read('予約を取り消す場合の締切はどれか。',['Thursday evening','Friday evening','Saturday morning','Friday noon'],3,'予約は木曜の夜まで、取り消しは金曜正午まで。二つの締切を区別する。'),
 read('イベントでできることはどれか。',['ボランティアと一緒に修理する','スマートフォンを直してもらう','荷物を預けて夕方取りに来る','午前と午後の両方に参加する'],0,'本文後半は work with a volunteer として、預ける方式と区別している。'),
 read('木曜日までの予約で伝える必要があることはどれか。',['困っている作業を手伝える人の数','家で使える電気機器の種類','持って行く物','図書館へ着く交通手段'],2,'tell us which item you will bring が予約時の指示。')
]},
{title:'第2回｜橋の写真展と英語ガイド',
reading:{
  11:{title:'問12〜16の英文：One Bridge, Many Stories',text:`In October, Emi's class began a project about old places in their town. Everyone had to choose one place and prepare something for a public exhibition at the library. Emi chose a narrow bridge over a small river. She crossed it every week on her way to basketball practice, but she had never stopped to look at it carefully.

Emi's first plan was to make a poster with dates from an old book. At home, however, her grandmother showed her a photograph. It was taken in the 1980s, and children were standing on the bridge with small bags. “We were going to a market,” her grandmother said. “There was no bus in our part of town then.” Emi realized that the bridge had meant different things to different people.

She decided to talk to people who used it today. A runner told her it was a quiet place to exercise. A worker said he took another road because the bridge was not wide enough for his work van. Two elementary school students used it as a place to wait for their friends. Emi wrote down these different uses, but she did not write anyone's name on her poster. She asked each person if she could use the story before she put it in the exhibition.

The library asked the students to add one question for visitors. Emi wrote, “What is one place in town that has changed for you?” At first, she expected people to name only buildings that had changed. Instead, some wrote about a place that looked the same but felt different after they made a new friend or stopped going there every day. Emi understood that the meaning of a place can change even when the place itself does not.`},
  16:{title:'問17〜20の英文：Youth Museum Guide',text:`To: Aya and Lewis
From: Ms. Patel
Subject: Sunday museum visit

Thank you for offering to be student guides. Please arrive at the east entrance at 9:20. The museum opens to visitors at 10:00. You will take a short practice walk before that. You don't need to learn the whole speech by heart. Use your notes for important names and dates, but try to look at the visitors as you speak.

Aya, please show the first group the map at the entrance. Lewis, please meet the second group at the old clock. If there are more than fifteen visitors in one group, do not move to the small room. Use the large hall instead. In the hall, start with the model train and show the old photographs at the end.

The last tour finishes at noon. Bring your lunch only if you plan to stay for the afternoon workshop. There will be water, but there will not be a place to buy food.`}
},
q:[
 grammar('空欄に入る最も適切な語は？　Could you tell me ___ younger students can join this club?',['whose','whether','which','what'],1,'whether は「〜かどうか」。後ろには younger students can join の語順。'),
 grammar('空欄に入る最も適切な語は？　The boy ___ my brother a pencil is from another class.',['gave','was giving','giving','give'],2,'giving ... が直前の boy を説明し、文全体の動詞は is。'),
 grammar('空欄に入る最も適切な語は？　This is the first time I ___ a star through a telescope.',['have seen','see yesterday','have seeing','am seen'],0,'This is the first time … は「…するのは初めて」。今までの経験なので have seen。'),
 grammar('空欄に入る最も適切な語は？　I would go to the library with you if I ___ time now.',['will have','have had','has','had'],3,'今は時間がない想定の if 節で、仮定の過去形 had を使う。'),
 grammar('「この机はあの机ほど重くありません。」　This desk is not as heavy ___ that one.',['than','from','as','to'],2,'not as ＋形容詞＋ as で「…ほど〜ではない」。'),
 order('「読書は私たちが世界について学ぶ助けになります。」　語をすべて1回ずつ使う。（learn / reading / about the world / helps / us）',['Reading helps us learn about the world'],'help ＋人＋原形で「人が〜するのを助ける」。'),
 order('「駅まで歩いていくのに何分かかりますか。」　語をすべて1回ずつ使う。（does / walk / it / take / how many minutes / to / to the station）',['How many minutes does it take to walk to the station?'],'How many minutes does it take to ...? の順。二つの to の働きに注目する。'),
 order('「私たちが先週話した女性は科学の先生です。」　語をすべて1回ずつ使う。（a science teacher / talked / the woman / last week / is / who / we / to）',['The woman who we talked to last week is a science teacher'],'who we talked to last week が the woman を説明する。'),
 order('「私が帰宅するまでドアを開けないでください。」　語をすべて1回ずつ使う。（the door / home / until / I / please / do not / come / open）',['Please do not open the door until I come home','Do not open the door until I come home please',"Please don't open the door until I come home","Don't open the door until I come home please"],'until は「…するまで」。please は文頭のほか、間を置いて文末にも置ける。'),
 write('「この写真は私の祖父によって撮られました。」を英語にしなさい。photo, take, grandfather を用い、過去の受け身で書くこと。',['This photo was taken by my grandfather'],'was taken（撮られた）と by my grandfather（私の祖父によって）。'),
 write('「もし私があなたなら、そのことを先生に尋ねるでしょう。」を英語にしなさい。If I were you で始め、would, ask, teacher, about it を用いること。',['If I were you, I would ask a teacher about it','If I were you, I would ask the teacher about it','If I were you, I would ask my teacher about it','If I were you, I’d ask a teacher about it','If I were you, I’d ask the teacher about it','If I were you, I’d ask my teacher about it'],'仮定法 If I were you の主節は I would ＋動詞の原形。ask 人 about it の語順。'),
 read('Emiは展覧会の準備をする前、橋を何のために使っていたか。',['練習場所への通り道','写真撮影の場所','市場で買った荷物を置く場所','ランニングをする場所'],0,'第1段落の on her way to basketball practice。ランニングは別の人の話。'),
 read('祖母の写真を見て、Emiは何に気づいたか。',['橋は1980年代に建て直された','橋を渡る人の目的はいつも同じだった','同じ橋でも人によって意味が違った','当時の子どもはバスで市場へ行った'],2,'第2段落の最後の different things to different people。'),
 read('今日の橋の利用について、本文に合うものはどれか。',['運動する人は橋が騒がしいと感じた','仕事用の車には橋の幅が足りなかった','小学生は橋で買い物をした','Emiの祖母が現在も毎日橋を渡る'],1,'仕事用の van が通るには not wide enough とある。'),
 read('Emiが展示のために行ったことはどれか。',['話を使う前に本人の許可を得た','話してくれた人全員の名前を公開した','聞いた話は使わず、本にある日付だけを使った','来場者が答える質問を三つ作った'],0,'第3段落の asked each person if she could use the story。ポスターには名前を書かなかった。'),
 read('訪問者の答えからEmiが学んだことはどれか。',['昔からある場所は大切にされなくなる','建物そのものが変わらなければ意味も変わらない','場所の歴史を知るには写真だけでよい','場所が変わらなくても、自分にとっての意味は変わることがある'],3,'最終段落の具体例と最後の文が同じ考えを示している。'),
 read('生徒ガイドが最初にすることはどれか。',['時計の前で来館者に会う','東入口に集合する','大ホールで電車の模型を見せる','午後の実習に参加する'],1,'9:20 に east entrance に着くように、という最初の指示。'),
 read('案内をするときにMs. Patelが勧めているのはどれか。',['原稿を全部覚えてから話す','大切な名前でもメモは見ない','メモを使うが来館者にも目を向ける','メモだけを読んで来館者を見ない'],2,'Use your notes のあとに look at the visitors とある。'),
 read('17人のグループを案内する場合、どこで何から始めるか。',['小さな部屋で古い写真','小さな部屋で電車の模型','大ホールで古い写真','大ホールで電車の模型'],3,'15人を超えるので large hall を使用し、model train から始める。'),
 read('午後の実習にも残る生徒への指示はどれか。',['昼食を持参する','飲料水を買う','正午より前に帰る','入館前に売店で食事を注文する'],0,'午後まで残る場合は Bring your lunch。水は用意されるが、食べ物は買えない。')
]}];
tests.push(...(window.ET_KINDAI_3_6||[]),...(window.ET_KINDAI_7_10||[]));
const setPicker=$('#private-set');
setPicker.replaceChildren(...tests.map((test,index)=>new Option(test.title,String(index))));
$('#kindai-count').textContent=tests.length===10?'全10回・各20問。答え合わせのあと、間違いを分野別に確認できます。':'一部の問題を読み込めませんでした。ページを開き直してください。';
const school=new URLSearchParams(location.search).get('school');
const recommendNotes={
 kindai:['近大福岡｜専願・特別推薦生','特別推薦生には専願入試で出願します。以下は志望理由・面接の練習で、近大福岡の提出書類や指定作文ではありません。','https://www.fhs.kindai.ac.jp/scholarship/'],
 iizuka:['飯塚高校｜推薦','令和9年度の推薦入試は作文と集団面接です。以下で志望理由を整理し、作文と面接を練習できます。実際の推薦基準や書式は募集要項を確認してください。','https://iizuka.ed.jp/wp-content/uploads/2026/10/R9_Student_Application_Guidelines.pdf']
};
if(school==='kindai'||school==='iizuka'){
 const [title,note,url]=recommendNotes[school];
 byId('school-context-title').textContent=title;
 byId('school-context-note').textContent=note;
 byId('school-context-link').href=url;
 byId('school-context').hidden=false;
}
const format=secs=>String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?。、！？]/g,'').replace(/\s+/g,' ').trim();
let examTimer;
$('#private-setup').addEventListener('submit',event=>{
  event.preventDefault();
  const mount=$('#private-work'), test=tests[Number($('#private-set').value)], mins=Number($('#private-min').value);
  clearInterval(examTimer);mount.replaceChildren();
  const top=d('div',null,{className:'exam-top'}), title=d('h4',test.title), time=d('span',mins?'制限時間 '+format(mins*60):'時間制限なし',{className:'timer'});
  time.setAttribute('role','timer');top.append(title,time);
  const groups={0:'1．文法',5:'2．語句整序',9:'3．英作文',11:'4．長文読解'};
  const form=d('form',null,{autocomplete:'off'}), fields=[], result=d('section');
  result.hidden=true;
  for(const [i,[prompt,choices]] of test.q.entries()){
    if(groups[i])form.append(d('h5',groups[i],{className:'test-group'}));
    if(test.reading[i]){const reading=test.reading[i], passage=d('div',reading.text,{className:'passage',lang:'en'});form.append(d('h6',reading.title,{className:'passage-title'}),passage);}
    const field=d('fieldset',null,{className:'test-question'}),legend=d('legend',String(i+1)+'．'+prompt);
    field.append(legend);
    if(choices)choices.forEach((choice,j)=>{
      const label=d('label',null,{className:'option'}), control=d('input',null,{type:'radio',name:'private-'+i,value:String(j)});
      label.append(control,d('span',String.fromCharCode(65+j)+'. '+choice,/^[A-Za-z]/.test(choice)?{lang:'en'}:{}));field.append(label);
    });
    else{const input=d('input',null,{type:'text',name:'private-'+i,maxLength:160,lang:'en',autocapitalize:'off',spellcheck:false});input.setAttribute('aria-label','問'+(i+1)+'の解答');field.append(input);}
    fields.push(field);form.append(field);
  }
  const grade=d('button','答え合わせ',{type:'submit'});form.append(grade);
  mount.append(top,d('p','全20問、1問5点（この練習の配点）。時間切れの場合は、そこまでの解答で採点します。英作文で画面の解答例以外の言い方をした場合は、採点後に解説と照らし合わせてください。',{className:'small'}),form,result);
  jump(title);
  let finished=false;
  function finish(expired=false){
    if(finished)return;finished=true;clearInterval(examTimer);
    if(expired)time.textContent='時間終了';
    const answer=new FormData(form), results=new Map(), list=d('ol',null,{className:'grading'});
    let points=0;
    test.q.forEach(([prompt,choices,key,why,skill],i)=>{
      const value=answer.get('private-'+i)??'';
      const right=choices?value===String(key):key.map(normal).includes(normal(value));
      const record=results.get(skill)||{got:0,total:0};record.total+=5;if(right){record.got+=5;points+=5;}results.set(skill,record);
      const summary=choices?choices[key]:key[0], review=d('li');
      review.append(d('strong',right?'正解':'見直そう',{className:right?'correct':'incorrect'}),document.createTextNode(' ｜ '+prompt),d('p','あなたの答え：'+(value?(choices?choices[Number(value)]:value):'未記入')+' ／ 正解例：'+summary+'。 '+why));list.append(review);
      fields[i].disabled=true;
    });
    grade.disabled=true;
    const advice={'文法':'解説で空欄の前後の形を確認し、同じ文法を使う別の文を1文作る。','語句整序':'日本語の主語と動詞から骨組みを作り、残った語を意味のまとまりごとに加える。','英作文':'元の日本語と指定語に線を引き、時制・語順・伝え忘れがないか1点ずつ見直す。','長文読解':'選択肢を読む前に、本文のどの文が根拠かを探し、答えを日本語で一言にまとめる。'};
    const score=d('h4',points+' / '+(test.q.length*5)+' 点'), feedback=d('div',null,{className:'feedback'});
    const skills=d('ul',null,{className:'skills'});
    [...results.entries()].forEach(([skill,{got,total}])=>skills.append(d('li',skill+'：'+got+' / '+total+'点')));
    const weak=[...results].filter(([,r])=>r.got<r.total).sort((x,y)=>x[1].got/x[1].total-y[1].got/y[1].total);
    if(weak.length){feedback.append(d('strong','次に練習すること'));for(const [key] of weak)feedback.append(d('p',key+'：'+advice[key]));}
    else feedback.append(d('p','全問正解。次は別のセットを時間内に解いてみよう。'));
    const review=d('details');review.open=true;review.append(d('summary','各問の解答と解説'),list);
    result.replaceChildren(score,skills,feedback,review);
    result.hidden=false;jump(score);
  }
  form.addEventListener('submit',event=>{event.preventDefault();finish();});
  if(mins){
    const end=Date.now()+mins*60000;
    examTimer=setInterval(()=>{
      const left=Math.ceil((end-Date.now())/1000);
      if(left<=0)finish(true);else time.textContent='残り '+format(left);
    },200);
  }
});
const workshops={
feature:{
 title:'特色化選抜',
 intro:'その学校・学科で学びたいことを、これまでの関心や行動とつなげよう。',
 fields:[
  ['学校・学科の気になる特色','公開されている授業、活動、学び方から一つ選ぶ。','例：地域の課題をデータで考える授業'],
  ['関心を持ったきっかけ','中学校や地域で、自分から疑問を持った場面を思い出す。','例：雨の日に図書館へ行きにくいという声を聞いた'],
  ['実際にとった行動と気づき','自分が何をして、何を知ったかを書く。','例：利用者に聞き取りをし、時間と移動手段に違いがあると気づいた'],
  ['入学後に試したいこと','その学校・学科で、次にどんなことを試したいか。','例：アンケートと地図を使い、移動しやすい案を考えたい']
 ],
 example:'架空例：地域の課題を調べる授業に魅力を感じ、志望しました。中学校では、雨の日に図書館へ行きにくいという声を聞き、利用者に困る場面を尋ねました。その結果、移動手段だけでなく、利用する時間にも違いがあると分かりました。入学後は、アンケートと地図を組み合わせ、地域の人が移動しやすい方法を考えたいです。',
 questions:[
 ['この学科を選んだ理由を一つ教えてください。','同じ分野を学べる学校もある中で、どんな授業にひかれましたか？'],
 ['その分野に関心を持ったきっかけは何ですか？','関心を持ったあと、誰かに言われる前に自分で何をしましたか？'],
 ['中学校で自分から調べたり試したりした経験はありますか？','一度うまくいかなかったとき、どこを変えましたか？'],
 ['高校でどんなことを学んでみたいですか？','入学して最初の一か月で、何から始めますか？'],
 ['学校・地域で気になる課題を一つ教えてください。','その課題について、まず誰に何を尋ねたいですか？'],
 ['グループで意見が分かれたら、どう進めますか？','他の人の意見で、自分の考えを変えた経験はありますか？']
 ],
 essays:[
  ['学校や地域で気づいた課題を一つ挙げ、その解決に向けて高校で学びたいことを書きなさい。','気づいた場面 → 課題の理由 → 高校で調べる方法 → 最初の一歩'],
  ['中学校で興味を持ったテーマを、志望学科の学びとどうつなげたいか書きなさい。','きっかけ → 自分の行動 → 志望学科の授業 → 深めたい問い'],
  ['初めてのことに挑戦した経験と、その経験を高校でどう生かすかを書きなさい。','挑戦前 → 工夫 → 学び → 次の挑戦']
 ]
},
recommend:{
 title:'推薦',
 intro:'強みの名前だけでなく、続けた行動と、他の人や自分にどんな変化があったのかを整理しよう。',
 fields:[
  ['伝えたい強みと役割','「責任感」のような言葉だけでなく、何を任されていたかを書く。','例：委員としてメンバーの意見を聞き、当番をまとめた'],
  ['困った場面','何が課題だったか、他の人にも分かるように具体的に書く。','例：昼休みの当番が重なり、教室を離れにくい人がいた'],
  ['続けた行動と結果','自分の工夫と、結果・学びを書く。','例：交代の決め方を相談し、次の週も確認を続けた'],
  ['志望校での学びと生かし方','学校の学び・活動と、自分が取り組みたいことを結びつける。','例：探究活動で、役割や進み具合を話し合う方法を生かしたい']
 ],
 example:'架空例：私の強みは、意見が違うときも話を聞いて続けられることです。委員会の当番が重なったとき、困っている人から話を聞き、交代の決め方を提案しました。翌週も確認したところ、欠ける当番が減りました。志望校の探究活動では、この経験を生かし、役割や進み具合を話し合えるグループにしたいです。',
 questions:[
 ['中学校で力を入れて続けたことは何ですか？','続けにくい時期に、どんな工夫をしましたか？'],
 ['あなたの強みと、それを生かした経験を教えてください。','その経験の中で、あなたが実際にしたことは何ですか？'],
 ['中学校で人と協力した経験を教えてください。','話し合う前とあとで、何が変わりましたか？'],
 ['どんなところをこれから伸ばしたいですか？','今すぐ始められる小さい行動を一つ挙げてください。'],
 ['この学校を志望した理由を教えてください。','学校の公開資料で印象に残った活動は何ですか？'],
 ['今までの経験を高校生活でどう生かしますか？','自分だけでなく、周りにもどんな良い変化を起こしたいですか？']
 ],
 essays:[
  ['中学校生活で続けてきた活動から学んだことと、高校生活での生かし方を書きなさい。','何を続けたか → 難しさ → 自分の工夫 → 高校で生かす場面'],
  ['周りの人と協力して問題を解決した経験と、そこで考えが変わったことを書きなさい。','課題 → 意見の違い → 自分の行動 → 考えの変化'],
  ['長所を一つ挙げ、それが実際に表れた経験を通して説明しなさい。','長所を一文で → その時の役割 → 具体的な行動 → 結果と次の課題']
 ]
}
};
function addChecklist(items,mount,label){
  const field=d('fieldset',null,{className:'test-question checks'}), status=d('p','0 / '+items.length+' 項目',{className:'small'});
  field.append(d('legend',label));status.setAttribute('role','status');
  const controls=items.map(item=>{
    const check=d('input',null,{type:'checkbox'}), l=d('label');
    l.append(check,d('span',item));field.append(l);return check;
  });
  field.addEventListener('change',()=>status.textContent=controls.filter(c=>c.checked).length+' / '+items.length+' 項目');
  mount.append(field,status);
  return ()=>{controls.forEach(c=>c.checked=false);status.textContent='0 / '+items.length+' 項目';};
}
function exportRow(title, textarea){
  const actions=d('div',null,{className:'actions'}),seen=d('p','',{className:'small'});
  seen.setAttribute('role','status');
  const copy=btn('コピー'),print=btn('印刷 / PDF');
  const check=()=>{if(textarea.value.trim())return true;seen.textContent='先に文章を書いてください。';textarea.focus();return false;};
  copy.addEventListener('click',async()=>{
    if(!check())return;
    try{await navigator.clipboard.writeText(textarea.value);seen.textContent='コピーしました。';}
    catch{textarea.focus();textarea.select();seen.textContent='文章を選びました。端末のコピー操作で保存できます。';}
  });
  print.addEventListener('click',()=>{
    if(!check())return;
    const sheet=byId('print-sheet');
    sheet.replaceChildren(d('h1',title),d('p',textarea.value,{className:'print-shadow'}));
    document.body.classList.add('printing');window.print();
  });
  actions.append(copy,print);
  const div=d('div');div.append(actions,seen);return div;
}
addEventListener('afterprint',()=>{document.body.classList.remove('printing');byId('print-sheet').replaceChildren();});
function field(id,label, placeholder='',description=''){
  const wrap=d('div',null,{className:'field'}),l=d('label',label,{htmlFor:id}), area=d('textarea',null,{id,placeholder,maxLength:1600,autocomplete:'off'});
  wrap.append(l);
  if(description){const hint=d('small',description,{id:id+'-hint'});wrap.append(hint);area.setAttribute('aria-describedby',hint.id);}
  wrap.append(area);
  return [wrap,area];
}
function makeWorkshop(key, spec){
  const mount=byId(key+'-work');
  const cards=[];
  const makeCard=(step, title)=>{
    const card=d('section',null,{className:'card',id:key+'-step-'+step}), h=d('h3',String(step).padStart(2,'0')+' '+title);
    card.append(h);cards.push([card,h]);return card;
  };
  const c1=makeCard(1,'自己分析・志望理由');
  c1.append(d('p',spec.intro));
  const grid=d('div',null,{className:'twocol'}),notes=spec.fields.map(([title,hint,eg],i)=>{
    const [wrap, area]=field(key+'-note-'+i,title,eg,hint);grid.append(wrap);return area;
  });
  const build=btn('入力した内容を下書きにまとめる',{className:'primary'});
  const [draftField,draft]=field(key+'-draft','練習用の志望理由（編集できます）','','自分の言葉でつなぎ、提出用の様式・字数は志望校と中学校の指示を確認しましょう。');
  const sample=d('details',null,{className:'example'}), buildState=d('p','',{className:'small'});
  buildState.setAttribute('role','status');
  sample.append(d('summary','架空の生徒の記入例を見る'),d('p',spec.example));
  build.addEventListener('click',()=>{
    if(!notes.some(n=>n.value.trim())){buildState.textContent='まず自己分析の欄を一つ以上入力しよう。';notes[0].focus();return;}
    if(draft.value.trim()&&!confirm('いまの下書きを、自己分析から作り直しますか？'))return;
    draft.value=notes.map((n,i)=>n.value.trim()?spec.fields[i][0]+'：'+n.value.trim():'').filter(Boolean).join('\n\n');
    buildState.textContent='材料を順に整理しました。メモをつないで文章に直しましょう。';draft.focus();
  });
  c1.append(grid,build,buildState,draftField,exportRow(spec.title+'｜志望理由メモ',draft),sample);
  const c2=makeCard(2,'面接練習');
  c2.append(d('p','まず答えを声に出す。次に、掘り下げ質問で具体的な場面を説明してみよう。録音は行いません。'));
  const setup=d('div',null,{className:'twocol'}),duration=d('select',null,{id:key+'-seconds'}), questionPick=d('select',null,{id:key+'-questions'});
  for(const secs of [30,60,90])duration.append(d('option',secs+'秒',{value:String(secs),selected:secs===60}));
  spec.questions.forEach(([q],i)=>questionPick.append(d('option',(i+1)+'. '+q,{value:String(i)})));
  for(const [title,control] of [['練習する質問',questionPick],['回答の目安',duration]]){
    const w=d('div');w.append(d('label',title,{htmlFor:control.id}),control);setup.append(w);
  }
  const q=d('p',spec.questions[0][0],{className:'prompt'}), follow=d('p','',{className:'prompt'}), clock=d('span','01:00',{className:'timer'}), announce=d('p','',{className:'small'});
  clock.setAttribute('role','timer');announce.setAttribute('role','status');follow.hidden=true;follow.id=key+'-follow-up';
  const ib=d('div',null,{className:'actions'}),start=btn('回答タイマーを開始',{className:'primary'}),next=btn('次の質問'), show=btn('掘り下げ質問を表示');
  show.setAttribute('aria-controls',follow.id);show.setAttribute('aria-expanded','false');
  ib.append(start,show,next,clock);
  c2.append(setup,q,ib,follow,announce);
  const clearInterview=addChecklist(['質問への答えを最初の一文で伝えた','「いつ・何を・どうした」を一つ具体的に話した','経験から学んだこと、または高校での行動を添えた'],c2,'話したあとに確認');
  let interviewTimer;
  function resetTimer(){
    clearInterval(interviewTimer);clock.textContent=format(Number(duration.value));start.textContent='回答タイマーを開始';announce.textContent='';
  }
  function changeQuestion(){q.textContent=spec.questions[Number(questionPick.value)][0];follow.hidden=true;show.textContent='掘り下げ質問を表示';show.setAttribute('aria-expanded','false');resetTimer();clearInterview();}
  questionPick.addEventListener('change',changeQuestion);duration.addEventListener('change',resetTimer);
  start.addEventListener('click',()=>{
    clearInterval(interviewTimer);const secs=Number(duration.value),end=Date.now()+secs*1000;
    clock.textContent=format(secs);start.textContent='タイマーを最初から';announce.textContent='回答を始めてください。';
    interviewTimer=setInterval(()=>{
      const left=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=format(left);
      if(!left){clearInterval(interviewTimer);start.textContent='回答タイマーを開始';announce.textContent='時間です。話し方を振り返りましょう。';}
    },150);
  });
  show.addEventListener('click',()=>{
    follow.hidden=!follow.hidden;show.setAttribute('aria-expanded',String(!follow.hidden));
    if(!follow.hidden){follow.textContent='掘り下げ：'+spec.questions[Number(questionPick.value)][1];jump(follow);}
    show.textContent=follow.hidden?'掘り下げ質問を表示':'掘り下げ質問を閉じる';
  });
  next.addEventListener('click',()=>{
    questionPick.value=String((Number(questionPick.value)+1)%spec.questions.length);
    changeQuestion();jump(q);
  });
  const c3=makeCard(3,'作文練習');
  c3.append(d('p','問いに答える結論を決めてから、理由や経験を一つずつ書こう。学校が作文を課す場合は、実際の時間・字数・書式を確かめてください。'));
  const essayPick=d('select',null,{id:key+'-essay-picks'});
  spec.essays.forEach((_,i)=>essayPick.append(d('option','練習テーマ '+(i+1),{value:String(i)})));
  const topic=d('p',spec.essays[0][0],{className:'prompt'}), hint=d('p','構成のヒント：'+spec.essays[0][1],{className:'small'});
  const target=d('select',null,{id:key+'-target'});
  for(const n of [0,200,400,600,800])target.append(d('option',n?n+'字':'指定しない',{value:String(n),selected:n===400}));
  const [essayField,essay]=field(key+'-essay','作文の下書き','まず、問いに対する自分の考えを一文で。');
  essay.maxLength=4000;
  const count=d('p','0 / 400字（空白・改行を除く）',{className:'small'});
  count.setAttribute('aria-live','off');essay.setAttribute('aria-describedby',key+'-count');count.id=key+'-count';
  function showCount(){
    const size=Array.from(essay.value.replace(/\s/g,'')).length, limit=Number(target.value);
    count.textContent=(limit?size+' / '+limit+'字':size+'字')+'（空白・改行を除く）'+(limit&&size>limit?' ／ 目安を'+(size-limit)+'字超えています':'');
  }
  essayPick.addEventListener('change',()=>{
    const [prompt,structure]=spec.essays[Number(essayPick.value)];
    topic.textContent=prompt;hint.textContent='構成のヒント：'+structure;clearEssay();
  });
  essay.addEventListener('input',showCount);target.addEventListener('change',showCount);
  c3.append(d('label','練習するテーマ',{htmlFor:essayPick.id}),essayPick,topic,hint,d('label','練習用の字数の目安',{htmlFor:target.id}),target,essayField,count,exportRow(spec.title+'｜作文の下書き',essay));
  const clearEssay=addChecklist(['問いで求められたことに答えている','経験や理由が、初めて読む人にも分かる','結びが最初の考えとつながっている','誤字、句読点、学校指定の書き方を見直した'],c3,'読み直しチェック');
  const menu=d('nav',null,{className:'workshop-nav'});
  menu.setAttribute('aria-label',spec.title+'の練習メニュー');
  for(const [card,h] of cards){const control=btn(h.textContent);control.addEventListener('click',()=>jump(h));menu.append(control);}
  mount.append(menu,c1,c2,c3);
}
for(const [key,spec] of Object.entries(workshops))makeWorkshop(key,spec);
})();
