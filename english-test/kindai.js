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
 grammar('年下の生徒がこの部に入れるかどうか、教えていただけますか。　Could you tell me ___ younger students can join this club?',['whose','whether','which','what'],1,'whether は「〜かどうか」。後ろには younger students can join の語順。'),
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
(window.ET_KINDAI_REVISION||[]).forEach((r,i)=>{
 if(!tests[i])return;
 tests[i].reading[11].text+='\n\n'+r.add;
 for(const [j,q] of Object.entries(r.q))tests[i].q[j]=q;
});

const setPicker=$('#private-set');
setPicker.replaceChildren(...tests.map((test,index)=>new Option(test.title,String(index))));
$('#kindai-count').textContent=tests.length===10?'全10回・各20問。答え合わせのあと、間違いを分野別に確認できます。':'一部の問題を読み込めませんでした。ページを開き直してください。';
const resultKey='english-test.kindai.v1';
let history={};
try{const saved=JSON.parse(localStorage.getItem(resultKey)||'{}');history=Object.fromEntries(Object.entries(saved||{}).filter(([k,v])=>/^[0-9]$/.test(k)&&v&&typeof v.points==='number'&&v.fields));}catch{}
const categories=['文法','語句整序','英作文','長文読解'];
function showHistory(){
 const mount=$('#kindai-history'), rows=Object.entries(history);mount.replaceChildren(d('p',rows.length+' / 10 回の成績を記録（自己採点まで完了：'+rows.filter(([,v])=>!v.pending).length+' 回）'));
 if(!rows.length){mount.append(d('p','1回解くと、ここで成績と苦手な分野を確認できます。'));return;}
 const ul=d('ul');rows.sort((a,b)=>Number(a[0])-Number(b[0])).forEach(([k,r])=>ul.append(d('li','第'+(Number(k)+1)+'回：'+(r.pending?'暫定 ':'')+r.points+' / 100点')));mount.append(ul);
 const complete=rows.filter(([,r])=>!r.pending);
 if(!complete.length){mount.append(d('p','記述の自己採点が済むと、分野ごとの傾向が分かります。'));return;}
 const totals=categories.map(k=>({k,got:complete.reduce((n,[,r])=>n+(r.fields[k]?.got||0),0),max:complete.reduce((n,[,r])=>n+(r.fields[k]?.total||0),0)})).filter(x=>x.max>0).sort((a,b)=>a.got/a.max-b.got/b.max);
 const list=d('ul');totals.forEach(r=>list.append(d('li',r.k+'：'+Math.round(r.got/r.max*100)+'%（'+r.got+' / '+r.max+'点）')));mount.append(d('h4',complete.length===10?'10回の総仕上げ':'分野別の得点率（採点済みのみ）'),list);
 const weak=totals.find(x=>x.got<x.max);if(weak){const rec=complete.filter(([,r])=>r.fields[weak.k]).sort((a,b)=>a[1].fields[weak.k].got/a[1].fields[weak.k].total-b[1].fields[weak.k].got/b[1].fields[weak.k].total)[0];
 mount.append(d('p','最優先：'+weak.k+'。最も得点率が低かった第'+(Number(rec[0])+1)+'回を解き直して、解説で根拠を確認しましょう。'));
 const retry=btn('第'+(Number(rec[0])+1)+'回を選ぶ');retry.addEventListener('click',()=>{setPicker.value=rec[0];setPicker.focus();});mount.append(retry);}
 else mount.append(d('p','採点済みの全分野で満点です。時間を計って別の回を練習しましょう。'));
}
$('#kindai-reset').addEventListener('click',()=>{if(confirm('近大福岡の成績をこの端末から消しますか？')){history={};try{localStorage.removeItem(resultKey);}catch{}showHistory();}});
showHistory();
const format=secs=>String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?。、！？]/g,'').replace(/\s+/g,' ').trim();
let examTimer;
$('#private-setup').addEventListener('submit',event=>{
  event.preventDefault();
  const mount=$('#private-work'), setIndex=Number($('#private-set').value), test=tests[setIndex], mins=Number($('#private-min').value);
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
  mount.append(top,d('p','全20問、1問5点（この練習の配点）。時間切れの場合は、そこまでの解答で採点します。自動採点後、語句整序・英作文で解答例以外の言い方をした場合は、指定条件と解説を照らし合わせて採点できます。',{className:'small'}),form,result);
  jump(title);
  let finished=false;
  function finish(expired=false){
    if(finished)return;finished=true;clearInterval(examTimer);
    if(expired)time.textContent='時間終了';
    const answer=new FormData(form), results=new Map(), list=d('ol',null,{className:'grading'});
    const awarded=[], pending=new Set(); let points=0;
    test.q.forEach(([prompt,choices,key,why,skill],i)=>{
      const value=answer.get('private-'+i)??'';
      const right=choices?value===String(key):key.map(normal).includes(normal(value));
      awarded[i]=right?5:0; if(!choices&&value&&!right)pending.add(i);
      const summary=choices?choices[key]:key[0], review=d('li');
      review.append(d('strong',right?'正解':'見直そう',{className:right?'correct':'incorrect'}),document.createTextNode(' ｜ '+prompt),d('p','あなたの答え：'+(value?(choices?choices[Number(value)]:value):'未記入')+' ／ 正解例：'+summary+'。 '+why));list.append(review);
      if(!choices&&value&&!right){
        const label=d('label','解答例と指定条件を確認して採点する：'),sel=d('select',null,{});
        sel.append(new Option('未確認（暫定0点）',''),...Array.from({length:6},(_,j)=>new Option(j+'点',String(j))));
        sel.addEventListener('change',()=>{awarded[i]=sel.value===''?0:Number(sel.value);if(sel.value==='')pending.add(i);else pending.delete(i); refreshSummary();});
        label.append(sel);review.append(label,d('p','5点：条件・意味・文法が正しい。3〜4点：意味は伝わるが軽い誤り。1〜2点：一部の条件・意味が正しい。0点：条件に合わない。語句整序は指定語をすべて使い、同じ意味・正しい語順なら5点（迷うときは先生に確認）。',{className:'small'}));
      }
      fields[i].disabled=true;
    });
    grade.disabled=true;
    const advice={'文法':'解説で空欄の前後の形を確認し、同じ文法を使う別の文を1文作る。','語句整序':'日本語の主語と動詞から骨組みを作り、残った語を意味のまとまりごとに加える。','英作文':'元の日本語と指定語に線を引き、時制・語順・伝え忘れがないか1点ずつ見直す。','長文読解':'選択肢を読む前に、本文のどの文が根拠かを探し、答えを日本語で一言にまとめる。'};
    const score=d('h4',''), feedback=d('div',null,{className:'feedback'});
    const skills=d('ul',null,{className:'skills'});
    function refreshSummary(){
      results.clear();points=0;test.q.forEach((q,i)=>{const rec=results.get(q[4])||{got:0,total:0};rec.got+=awarded[i];rec.total+=5;results.set(q[4],rec);points+=awarded[i];});
      score.textContent=(pending.size?'暫定 ':'')+points+' / '+test.q.length*5+' 点';
      history[setIndex]={points,pending:pending.size,fields:Object.fromEntries(results)};try{localStorage.setItem(resultKey,JSON.stringify(history));}catch{}showHistory();
      skills.replaceChildren(...[...results].map(([skill,{got,total}])=>d('li',skill+'：'+got+' / '+total+'点')));
      feedback.replaceChildren();if(pending.size)feedback.append(d('p','英語記述 '+pending.size+'問の確認が残っています。解答例と条件を確認して採点します。'));
      const weak=[...results].filter(([,r])=>r.got<r.total).sort((x,y)=>x[1].got/x[1].total-y[1].got/y[1].total);
      if(weak.length){feedback.append(d('strong','次に練習すること'));for(const [key] of weak){feedback.append(d('p',key+'：'+advice[key]));
        const items=[];tests.forEach(t=>t.q.forEach((q,j)=>{if(t!==test&&q[4]===key&&items.length<3)items.push({t,q,j});}));
        const practice=d('details');practice.append(d('summary','別の問題で復習（'+items.length+'問）'));items.forEach(({t,q,j})=>{
          if(key==='長文読解'){const material=t.reading[j<16?11:16];practice.append(d('h5',material.title),d('p',material.text,{className:'passage',lang:'en'}));}
          const wrap=d('div',null,{className:'test-question'});wrap.append(d('p',q[0]));const answerBox=d('div','',{className:'small'});
          if(q[1])q[1].forEach((choice,k)=>{const b=btn(choice);b.addEventListener('click',()=>{answerBox.textContent=(k===q[2]?'✓ 正解：':'× 見直し：')+q[1][q[2]]+'。'+q[3];});wrap.append(b);});
          else {const input=d('input',null,{type:'text',lang:'en',maxLength:160});input.setAttribute('aria-label','復習問題の解答');const b=btn('解答を確認');b.addEventListener('click',()=>{answerBox.textContent=(q[2].map(normal).includes(normal(input.value))?'✓ 正解：':'解答例：')+q[2][0]+'。'+q[3];});wrap.append(input,b);}
          wrap.append(answerBox);practice.append(wrap);
        });feedback.append(practice);
      }}
      else feedback.append(d('p','全問正解。次は別のセットを時間内に解いてみよう。'));
    }
    refreshSummary();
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
})();
