(() => {
'use strict';
const $=id=>document.getElementById(id), root=$('workspace'), home=$('home');
const L=window.ET_LISTEN||[], W=[...(window.ET_WRITTEN8||[]),...(window.ET_WRITTEN7||[])];
const sets=W.map((w,i)=>({name:w.name,n:i+1,groups:[...(L[i]?.groups||[]),...w.groups]}));
const tags={
 'listen-reply':['短い質問への応答','最初の疑問詞と時制をメモし、答えの種類を絞る。','question-words.html'],
 'listen-table':['音声と図表','聞く前に表の見出しを確認し、人・場所・時刻だけをメモする。','time.html'],
 'listen-dialog':['対話の聞き取り','最初の案と最後に決まったことを分けて聞く。','everyday-english.html'],
 'listen-talk':['まとまりのある音声','何が起きたか、なぜか、その後どうしたかの順で短くメモする。'],
 dialogue:['会話の表現','空欄の前後を読み、相手の目的に合う返事を選ぶ。','everyday-english.html'],
 order:['語順','主語と動詞を先に決め、語群を一つずつ当てはめる。','sentence-building.html'],
 cross:['複数の資料の読み取り','会話で出た疑問が、メールやレポートのどこで解決したかを探す。'],
 reading:['長文の内容理解','問題のキーワードを探し、答えを決めた文の前後も読む。'],
 chart:['図表と長文','グラフの凡例と単位を読んでから、文中の比較と照らし合わせる。','numbers.html'],
 japanese:['指示語・日本語説明','下線の前まで戻り、だれが何をしたかを日本語の一文にする。'],
 'short-write':['短い英語記述','疑問詞に合わせて、主語＋動詞の短い文を作る。','question-words.html'],
 essay:['30語以上の英作文','意見 → 理由 → 具体例の順で組み立て、足りない語数を具体例で補う。','sentence-building.html']
};
const groupQs=set=>set.groups.flatMap((g,gi)=>g.questions.map((q,qi)=>({...q,gi,qi})));
const sum=(a,fn)=>a.reduce((s,o)=>s+fn(o),0);
const fmt=n=>String(n).padStart(2,'0'), choiceMark=i=>'アイウエオカキクケコ'[i]||String(i+1);
const storeKey='english-test.scores.v1';
let scores={};try{const raw=JSON.parse(localStorage.getItem(storeKey)||'{}');scores=Object.fromEntries(Object.entries(raw||{}).filter(([k,v])=>Number(k)>=1&&Number(k)<=10&&v&&typeof v.auto==='number'&&Array.isArray(v.missed)));}catch{}
let state=null, tickID=0;
const el=(tag,txt, cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
const txt=(s,cls)=>el('p',s,cls);
const btn=(s,fn,cls)=>{const b=el('button',s,cls);b.type='button';b.addEventListener('click',fn);return b;};
const link=(s, href,cls)=>{const a=el('a',s,cls);a.href=href;return a;};
const goToTop=()=>{window.scrollTo({top:0,behavior:'instant'});root.querySelector('h1')?.focus({preventScroll:true});};
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(scores));return true;}catch{return false;}};
const joinNumber=n=>Number.isFinite(n)?String(n):'―';
const appTitle=(k,title)=>{const d=el('div');d.append(txt(k,'kicker'));const h=el('h1',title);h.tabIndex=-1;d.append(h);return d;};
function appPanel(k,title,back='模試一覧へ戻る',fn=showHome){
 const p=el('div',null,'panel'),h=el('div',null,'workspace-head');h.append(appTitle(k,title),btn(back,fn));p.append(h);return p;
}
function validSet(s){
 return s.groups.length===8 && sum(s.groups.slice(0,4),g=>sum(g.questions,q=>q.pts))===20 &&
 sum(s.groups.slice(4),g=>sum(g.questions,q=>q.pts))===40 && new Set(groupQs(s).map(q=>q.id)).size===groupQs(s).length;
}
function renderHome(){
 const grid=$('test-cards');grid.replaceChildren();$('home-progress').textContent=Object.keys(scores).length+' / 10 回 受験済み';
 for(let i=0;i<10;i++){
   const s=sets[i], ready=!!s&&validSet(s), card=btn('',()=>showIntro(i),'test-card');
   const t=el('span',fmt(i+1),'number'); t.lang='en';const theme=el('span',s?.name||'読み込みできません','theme');
   card.append(t,theme,el('span',i<5?'令和8年度形式':'令和7年度形式','level'));
   if(scores[i+1]){const sc=scores[i+1];card.append(el('span',sc.total==null?'記述の採点未完了':sc.total+' / 60 点','score-chip'));}
   card.disabled=!ready;grid.append(card);
 }
}
function closeAudio(){root.querySelectorAll('audio').forEach(a=>a.pause());}
function showHome(){clearInterval(tickID);tickID=0;closeAudio();state=null;root.replaceChildren();root.hidden=true;home.hidden=false;renderHome();$('general-heading').tabIndex=-1;$('general-heading').focus({preventScroll:true});$('general').scrollIntoView({behavior:'instant'});}
function display(p){home.hidden=true;root.hidden=false;root.replaceChildren(p);goToTop();}
function showIntro(i){
 const s=sets[i];if(!validSet(s))return;
 const p=appPanel('MOCK EXAM / '+fmt(s.n),'第'+s.n+'回｜'+s.name);
 p.append(txt('まずリスニング4題（20点）、次に筆記4題（40点）。最後にまとめて採点します。本番モードではリスニング・筆記それぞれに制限時間があります。'));
 p.append(txt('音声の途中停止や巻き戻しをしたいときは、練習モードを使ってください。試験中はページを閉じたり移動したりすると、入力内容が消えます。','notice'));
 const modes=el('div',null,'mode-grid');for(const [name,note,isTimed] of [['本番モード','リスニング15分 → 筆記40分。各大問の放送は途中で戻せません。',true],['練習モード','時間制限なし。音声を繰り返し聞いて練習できます。',false]]){
  const b=btn('',()=>start(i,isTimed),isTimed?'primary':'');b.append(el('strong',name),el('small',note));modes.append(b);
 }
 p.append(modes);display(p);
}
function start(i,timed){
 const s=sets[i];state={i,s,timed,part:0,active:0,ans:{},played:new Set(),audioCache:{},manual:{},started:true,deadline:Date.now()+15*60*1000};
 renderExam();if(timed)tickID=setInterval(refreshClock,350);refreshClock();
}
function refreshClock(){
 if(!state?.started||!state.timed)return;
 const sec=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
 const cl=$('time-left');if(cl)cl.textContent=fmt(Math.floor(sec/60))+':'+fmt(sec%60);
 if(!sec){if(!state.part)moveWritten();else submit(true);}
}
function saveAnswer(q,value){
 if(!state)return;state.ans[q.id]=value;
 const count=$('answer-count');if(count)count.textContent=groupQs(state.s).filter(x=>filled(state.ans[x.id])).length+' / '+groupQs(state.s).length+' 入力済み';
}
const wordCount=s=>(String(s||'').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)||[]).length;
function answerWords(q,v){
 if(q.starters)return wordCount(v?.body);
 const st=String(v||'');
 if(q.excludeFirstSentence)return wordCount(st.replace(/^\s*I\s+(?:agree|don['’]t\s+agree|do not agree)\s*[.!?]\s*/i,''));
 return wordCount(st);
}
function filled(v){if(Array.isArray(v))return v.some(x=>x!==''&&x!=null);if(v&&typeof v==='object')return !!v.body?.trim()||!!v.starter;return v!=null&&String(v).trim()!=='';}
function showTable(g, box){
 if(!g.table?.headers?.length)return;
 const tw=el('div',null,'table-wrap');
 const table=el('table'), h=el('thead'), headrow=el('tr');g.table.headers.forEach(v=>{const c=el('th',v);c.scope='col';headrow.append(c);});h.append(headrow);table.append(h);
 if(g.table.caption)table.prepend(el('caption',g.table.caption));
 const body=el('tbody');g.table.rows.forEach(row=>{const r=el('tr');row.forEach((v,i)=>{const c=el(i?'td':'th',v);if(!i)c.scope='row';r.append(c);});body.append(r);});table.append(body);tw.append(table);box.append(tw);
}
function material(g, box){
 if(g.intro)box.append(txt(g.intro));
 for(const p of g.passages||[]){
   const b=el('div',null,'passage'), t=txt(p.text);t.lang=p.lang||'en';b.append(el('h3',p.title),t);box.append(b);
 }
 showTable(g,box);
}
function addAudio(g,box,gi,{practice=false}={}){
 if(!g.audio)return;
 if(!practice&&state.part){box.append(txt('本番モードでは筆記に進んだあと、リスニングの解答は直せますが、音声は再生できません。','muted'));return;}
 if(practice){
  const a=el('audio');a.controls=true;a.preload='none';a.src=g.audio;a.setAttribute('aria-label',g.title+'の音声');box.append(a);
  a.addEventListener('error',()=>a.after(txt('音声が開けません。接続を確認してから、もう一度この問題を開いてください。','notice')),{once:true});
  return;
 }
 if(!state.audioCache[gi]){const a=el('audio');a.preload='none';a.src=g.audio;state.audioCache[gi]=a;}
 const a=state.audioCache[gi], l=txt('','muted');l.setAttribute('role','status');
 const b=btn(state.played.has(gi)?'再生済み':'音声を再生 ▶',async()=>{
  if(state.played.has(gi))return;
  const activeState=state;
  b.disabled=true;l.textContent='音声を読み込み中…';
  root.querySelectorAll('[data-exam-nav]').forEach(x=>x.disabled=true);
  try{
   await a.play();if(state!==activeState||state.part||!state.started){a.pause();return;}
   state.played.add(gi);b.textContent='再生中 ▶';l.textContent='放送が終わるまでこの大問を開いておこう。';
  }catch{b.disabled=false;l.textContent='音声を再生できませんでした。接続・音量を確認して再試行してください。';root.querySelectorAll('[data-exam-nav]').forEach(x=>x.disabled=false);}
 },'primary');
 b.disabled=state.played.has(gi);
 a.onended=()=>{b.textContent='再生済み';l.textContent='この大問の放送は終わりました。次の大問に進めます。';root.querySelectorAll('[data-exam-nav]').forEach(x=>x.disabled=false);};
 a.onerror=()=>{state?.played.delete(gi);b.disabled=false;b.textContent='音声を再試行 ▶';l.textContent='音声を読み込めませんでした。接続を確かめてください。';root.querySelectorAll('[data-exam-nav]').forEach(x=>x.disabled=false);};
 box.append(b,a,l);
}
function answerField(q, got, update, idPrefix='q'){
 const box=el('fieldset',null,'question');box.id=idPrefix+'-'+q.id;
 box.append(el('legend',(q.label||'問 '+(q.qi+1))+' ／ '+q.pts+'点'));
 const p=txt(q.prompt);p.id=box.id+'-prompt';box.append(p);
 if(q.wordBank?.length)box.append(txt('語群：'+q.wordBank.join(' ／ '),'notice'));
 const describe=input=>input.setAttribute('aria-describedby',p.id);
 if(q.options){
  for(let i=0;i<q.options.length;i++){
   const l=el('label',null,'choice'),input=el('input');input.type=q.multi?'checkbox':'radio';input.name=box.id;input.value=i;describe(input);input.checked=q.multi?(Array.isArray(got)&&got.includes(i)):got===i;
   input.addEventListener('change',()=>{
    if(!q.multi){if(input.checked)update(i);return;}
    const choices=Array.from(box.querySelectorAll('input:checked'));const cap=q.answer.length;
    if(choices.length>cap){input.checked=false;message.textContent=cap+'つまで選べます。選び直すときは先にチェックを外そう。';return;}
    update(choices.map(x=>+x.value));message.textContent=choices.length+' / '+cap+'つ 選択中';
   });
   l.append(input,el('span',(q.options[i]===choiceMark(i)?'':choiceMark(i)+'　')+q.options[i]));box.append(l);
  }
  const message=txt(q.multi?(Array.isArray(got)?got.length:0)+' / '+q.answer.length+'つ 選択中':'','muted');
  if(q.multi){message.setAttribute('aria-live','polite');box.append(message);}
 }else if(q.blanks){
  const wrap=el('div',null,'field-pair');const a=Array.isArray(got)?got.slice():q.key.map(()=> '');
  q.key.forEach((_,i)=>{const label=el('label','空欄 '+(i+1),'text-field'),input=el('input');input.type='text';input.value=a[i]||'';input.maxLength=200;describe(input);input.addEventListener('input',()=>{a[i]=input.value;update(a.slice());});label.append(input);wrap.append(label);});box.append(wrap);
 }else{
  let starter;
  if(q.starters){
   const label=el('label','書き出しを選ぶ','text-field');starter=el('select');starter.append(new Option('選んでください',''));q.starters.forEach(s=>starter.append(new Option(s,s)));starter.value=got?.starter||'';label.append(starter);box.append(label);
  }
  const label=el('label',q.starters?'続きの英文（書き出しは入力しない）':'解答を記入','text-field');
  const input=el(q.key?'input':'textarea');if(q.key)input.type='text';input.autocomplete='off';input.spellcheck=false;input.value=q.starters?got?.body||'':got||'';input.maxLength=q.minWords>=30?3000:900;describe(input);label.append(input);box.append(label);
  const counter=el('span',null,'words');
  const value=()=>q.starters?{starter:starter.value,body:input.value}:input.value;
  const refresh=()=>{if(q.minWords)counter.textContent=answerWords(q,value())+' 語 / '+q.minWords+'語以上';};
  input.addEventListener('input',()=>{refresh();update(value());});starter?.addEventListener('change',()=>update(value()));
  if(q.minWords){box.append(counter);refresh();}
 }
 return box;
}
function moveWritten(){
 if(!state?.started)return;
 closeAudio();for(const a of Object.values(state.audioCache))a.pause();
 state.part=1;state.active=4;state.deadline=Date.now()+40*60*1000;renderExam();refreshClock();
}
function renderExam(){
 const s=state.s,g=s.groups[state.active], gi=state.active;
 const wrapper=el('div');
 const header=el('div',null,'workspace-head');header.append(appTitle('MOCK EXAM / '+fmt(s.n),'第'+s.n+'回｜'+s.name),btn('中断',()=>{if(confirm('入力中の解答を消して、模試一覧に戻りますか？'))showHome();}));wrapper.append(header);
 const strip=el('div',null,'exam-bar'), part=el('strong',(state.part?'筆記':'リスニング')+' / '+(state.timed?'本番':'練習'));
 const done=el('span',groupQs(s).filter(q=>filled(state.ans[q.id])).length+' / '+groupQs(s).length+' 入力済み');done.id='answer-count';
 const clock=el('span',state.timed?'00:00':'時間制限なし','clock');clock.id='time-left';strip.append(part,clock,done);wrapper.append(strip);
 const nav=el('nav',null,'tabbar');nav.setAttribute('aria-label','大問を選ぶ');
 for(let j=0;j<(state.part?8:4);j++){const label=j<4?'聴 '+(j+1):'筆 '+(j-3);
  const b=btn(label,()=>{state.active=j;renderExam();});b.setAttribute('aria-current',String(j===gi));b.dataset.examNav='1';nav.append(b);
 }wrapper.append(nav);
 const p=el('div',null,'panel'),h=el('h2',g.title);p.append(h);material(g,p);
 addAudio(g,p,gi,{practice:!state.timed});
 g.questions.forEach((q,qi)=>p.append(answerField({...q,qi},state.ans[q.id],v=>saveAnswer(q,v))));
 const control=el('div',null,'toolbar');
 const navButton=(t,fn,cls)=>{const a=btn(t,fn,cls);a.dataset.examNav='1';return a;};
 if(gi>0)control.append(navButton('前の大問',()=>{state.active=gi-1;renderExam();}));
 if(gi<(state.part?7:3))control.append(navButton('次の大問 →',()=>{state.active=gi+1;renderExam();},'primary'));
 else if(!state.part)control.append(navButton('筆記へ進む →',()=>{if(!state.timed||confirm('筆記の40分を開始しますか？ リスニングの音声は再生できません。'))moveWritten();},'primary'));
 else control.append(navButton('提出して答え合わせ',()=>submit(false),'primary'));
 if(state.part&&gi!==7)control.append(navButton('提出して答え合わせ',()=>submit(false)));
 p.append(control);wrapper.append(p);closeAudio();display(wrapper);refreshClock();
}
function norm(a){
 return String(a??'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[。．.!?？！、,]/g,'').replace(/\s+/g,' ').trim();
}
function scoreOne(q,v){
 if(q.options){
  if(q.multi){const a=Array.isArray(v)?v:[];if(a.length!==q.answer.length)return 0;
    const n=q.answer.filter(x=>a.includes(x)).length;return q.allOrNothing?(n===q.answer.length?q.pts:0):q.pts*n/q.answer.length;
  }
  return q.answer===v?q.pts:0;
 }
 if(q.key){
  if(q.blanks){const a=Array.isArray(v)?v:[];return q.key.every((options,i)=>[options].flat().some(x=>norm(x)===norm(a[i])))?q.pts:0;}
  if(q.minWords&&answerWords(q,v)<q.minWords)return 0;
  return [q.key].flat().some(x=>norm(x)===norm(v))?q.pts:0;
 }
 return null;
}
function solution(q){
 if(q.options)return [q.answer].flat().map(i=>(q.options[i]===choiceMark(i)?'':choiceMark(i)+'　')+q.options[i]).join(' ／ ');
 if(q.model)return q.model;
 if(q.blanks)return q.key.map((k,i)=>'空欄'+(i+1)+'：'+[k].flat().join(' / ')).join(' ／ ');
 return [q.key||[]].flat().join(' / ');
}
function response(q,v){
 if(!filled(v))return '未解答';
 if(q.options)return [v].flat().map(i=>(q.options[i]===choiceMark(i)?'':choiceMark(i)+'　')+q.options[i]).join(' ／ ');
 if(q.starters)return [v.starter,v.body].filter(Boolean).join(' ');
 if(Array.isArray(v))return v.join(' ／ ');
 return String(v);
}
function resultInfo(q, group, v, earned){
 const content=el('div');content.append(txt('あなたの解答：'+response(q,v)));
 const mark=el('span',earned===null?'自己採点':earned===q.pts?'正解':(earned?'一部正解':'不正解・未解答'), 'badge '+(earned===null||!!earned&&earned<q.pts?'partial':earned===q.pts?'good':'wrong'));content.append(mark);
 const model=el('div',null,'review-model');model.append(el('h4',earned===null?'解答例・採点の目安':'正解・解答例'),txt(solution(q)));
 if(q.explain)model.append(txt(q.explain));
 if(q.rubrics?.length){const ul=el('ul',null,'rubric');q.rubrics.forEach(x=>ul.append(el('li',x)));model.append(ul);}
 if(q.minWords){model.append(txt('あなたの英語：'+answerWords(q,v)+'語（条件：'+q.minWords+'語以上）','muted'));}
 content.append(model);return content;
}
function submit(auto){
 if(!state?.started)return;
 const missing=groupQs(state.s).filter(q=>!filled(state.ans[q.id])).length;
 if(!auto&&!confirm((missing?missing+'問が未入力です。':'解答を確認しました。')+'提出して答え合わせをしますか？'))return;
 state.started=false;state.timedOut=auto;clearInterval(tickID);tickID=0;closeAudio();for(const a of Object.values(state.audioCache))a.pause();
 groupQs(state.s).forEach(q=>{const v=state.ans[q.id];if(scoreOne(q,v)===null&&(!filled(v)||(q.starters&&!v?.body?.trim())))state.manual[q.id]=0;});
 showResult();
}
function tally(){
 const all=groupQs(state.s), autoItems=all.filter(q=>scoreOne(q,state.ans[q.id])!==null), manualItems=all.filter(q=>scoreOne(q,state.ans[q.id])===null);
 const awarded=q=>scoreOne(q,state.ans[q.id])??state.manual[q.id]??0;
 const pending=manualItems.filter(q=>state.manual[q.id]==null);
 const sc={
  auto:sum(autoItems,awarded),maxAuto:sum(autoItems,q=>q.pts),
  written:sum(manualItems,awarded),maxWritten:sum(manualItems,q=>q.pts),
  total:pending.length?null:sum(all,awarded),
  missed:all.filter(q=> scoreOne(q,state.ans[q.id])!==null?awarded(q)<q.pts:state.manual[q.id]!=null&&awarded(q)<q.pts).map(q=>q.id),
  listening:sum(all.filter(q=>q.gi<4),awarded), reading:sum(all.filter(q=>q.gi>=4),awarded)
 };
 return {sc,pending};
}
function showResult(){
 const s=state.s, p=appPanel('RESULT / '+fmt(s.n),'第'+s.n+'回｜答え合わせ');
 if(state.timedOut)p.append(txt('時間になったため、自動で提出しました。','notice'));
 p.append(txt('選択・決まった答えは自動採点。自由記述は例と基準を見ながら点を選ぼう。言い換えなどで正誤が異なるときは先生にも確認してください。'));
 const board=el('div',null,'scoreboard'), scoreValue=el('div',null,'score-value'), scoreBreak=el('div'), pendingText=el('div');board.append(scoreValue,scoreBreak,pendingText);p.append(board);
 const nav=el('div',null,'result-nav');const weak=btn('弱点対策へ →',()=>openReview(s.n),'primary');nav.append(weak,btn('模試一覧へ戻る',showHome));p.append(nav);
 const storage=txt('','muted');storage.setAttribute('role','status');p.append(storage);
 function sync(){
  const {sc,pending}=tally();const reached=Object.keys(scores).length===10;
  scores[s.n]=sc;
  scoreValue.textContent=sc.total==null?'暫定 '+(sc.auto+sc.written)+' / 60 点':sc.total+' / 60 点';
  scoreBreak.textContent='自動採点 '+sc.auto+' / '+sc.maxAuto+' 点　｜　自己採点 '+sc.written+' / '+sc.maxWritten+' 点';
  pendingText.textContent=pending.length?'自己採点が残り '+pending.length+' 問です。未採点は暫定得点に含みません。':'リスニング '+sc.listening+' / 20 点　｜　筆記 '+sc.reading+' / 40 点';
  storage.textContent=persist()?'成績と復習する問題番号を、このブラウザに記録しました。':'この環境では成績を端末に記録できません。ページを閉じると消えます。';
  if(reached||Object.keys(scores).length===10)weak.textContent='10回分の総仕上げへ →';
 }
 s.groups.forEach((g,gi)=>{
  const details=el('details'),summary=el('summary',g.title);details.append(summary);
  if(g.transcript){const t=el('details'), sum=el('summary','音声の台本を読む'),text=el('div',null,'passage');text.append(txt(g.transcript));t.append(sum,text);details.append(t);}
  addAudio(g,details,gi,{practice:true});material(g,details);
  let hasManual=false;
  g.questions.forEach((qu,qi)=>{
   const q={...qu,qi},v=state.ans[q.id],earned=scoreOne(q,v);
   const row=el('article',null,'result-item');row.append(el('h3',(q.label||'問 '+(qi+1))+' ／ '+q.pts+'点'),txt(q.prompt));
   row.append(resultInfo(q,g,v,earned));
   if(earned===null){
    hasManual=true;const l=el('label','自分でつける点数','text-field'),sel=el('select');
    sel.append(new Option('未採点',''));for(let j=0;j<=q.pts;j++)sel.append(new Option(j+' / '+q.pts+' 点',String(j)));
    sel.value=state.manual[q.id]==null?'':String(state.manual[q.id]);sel.addEventListener('change',()=>{if(sel.value==='')delete state.manual[q.id];else state.manual[q.id]=+sel.value;sync();});l.append(sel);row.append(l);
   }else row.append(txt('この問題：'+earned+' / '+q.pts+'点','muted'));
   details.append(row);
  });details.open=hasManual;p.append(details);
 });
 sync();display(p);
}
function collected(filter){
 const m={};for(const [num,rec] of Object.entries(scores)){if(filter&&Number(num)!==filter)continue;
   const set=sets[+num-1];if(!set)continue;
   for(const q of groupQs(set)){if(!rec.missed.includes(q.id))continue;(m[q.tag]??=[]).push({set,q,group:set.groups[q.gi]});}
 }return m;
}
function openReview(filter){
 const prev=state?.s&&state.started===false?state:null;
 const p=appPanel('REVIEW / 弱点対策',filter?'第'+filter+'回｜次に練習すること':'弱点対策・総仕上げ',filter&&prev?'採点結果へ戻る':'模試一覧へ戻る',filter&&prev?()=>{state=prev;showResult();}:showHome);
 const entries=Object.entries(collected(filter)).sort((a,b)=>b[1].length-a[1].length);
 const n=Object.keys(scores).length;
 if(filter)p.append(txt('今回、満点にならなかった問題を種類別に並べました。多いものから練習してみよう。'),btn('全回の成績・弱点を見る',()=>openReview()));
 else{
  p.append(txt(n===10?'10回の予行練習を完了。全回の間違いから苦手な型を選び、もう一度解いて仕上げよう。':'受験済み '+n+' / 10 回。1回目から弱点を復習できます。10回終わると全回の結果をまとめて仕上げに使えます。'));
  if(n){const t=el('table',null,'attempt-list'),thead=el('thead'),r=el('tr');['模試','得点','復習する問題'].forEach(x=>{const th=el('th',x);th.scope='col';r.append(th);});thead.append(r);t.append(thead);const body=el('tbody');
   Object.entries(scores).forEach(([num,sc])=>{const tr=el('tr');tr.append(el('td','第'+num+'回'),el('td',(sc.total==null?'暫定 '+(sc.auto+sc.written):joinNumber(sc.total))+' / 60'),el('td',sc.missed.length+' 問'));body.append(tr);});t.append(body);
   const wrap=el('div',null,'table-wrap');wrap.append(t);p.append(wrap);
  }
 }
 if(n===10&&!filter){
  const assessed=Object.values(scores).filter(x=>Number.isFinite(x.total));
  const closing=el('div',null,'notice');closing.append(el('strong','本番前の仕上げ'));
  if(assessed.length)closing.append(txt('自己採点まで済んだ '+assessed.length+' 回の平均：'+(sum(assessed,x=>x.total)/assessed.length).toFixed(1)+' / 60 点'));
  const steps=el('ol');['復習する問題が多い分野を1つ選び、根拠を言えるまで解き直す。','英作文は意見・理由・具体例をそろえ、最初の指定文を除いて30語以上あるか確認する。','最後にもう一度、本番モードで時間配分を確かめる。'].forEach(s=>steps.append(el('li',s)));closing.append(steps);p.append(closing);
 }
 if(entries.length){
  const cards=el('div',null,'review-grid');
  for(const [key,items] of entries){const [label,tip,reference]=tags[key]||['その他の問題','根拠を見つけて解き直そう。'];const card=el('article',null,'review-card');
   card.append(el('h3',label+' ｜ '+items.length+'問'),txt(tip),btn('この種類を解き直す →',()=>openDrill(key,items,0,filter),'primary'));
   if(reference)card.append(txt(''),link('English Referenceで確認する','../english-reference/'+reference));
   cards.append(card);
  }
  p.append(cards);
 }else p.append(txt(n?'成績から選ばれた復習問題はありません。未採点の記述を確認するか、次の模試を選ぼう。':'まずは模試を1回解くと、間違いに合わせた練習がここに出ます。','notice'));
 if(n===10&&!filter){
  const d=el('details'),u=el('div',null,'toolbar');d.append(el('summary','分野を選んで総仕上げする'));
  for(const [tag,[label]] of Object.entries(tags)){
    const items=[];for(const set of sets){const q=groupQs(set).find(x=>x.tag===tag);if(q)items.push({set,q,group:set.groups[q.gi]});if(items.length>=3)break;}
    if(items.length)u.append(btn(label,()=>openDrill(tag,items,0)));
  }d.append(u);p.append(d);
 }
 closeAudio();display(p);
}
function openDrill(key,items,index,filter){
 const p=appPanel('DRILL / '+(index+1)+' OF '+items.length,tags[key]?.[0]||'解き直し','弱点対策へ戻る',()=>openReview(filter));const {set,q,group}=items[index];
 p.append(txt('第'+set.n+'回｜'+group.title,'muted'));material(group,p);addAudio(group,p,q.gi,{practice:true});
 let value;const field=answerField(q,undefined,v=>{value=v;},'drill');p.append(field);
 const feedback=el('div');feedback.setAttribute('role','status');
 const row=el('div',null,'toolbar'),check=btn('答え合わせ',()=>{
  if(!filled(value)){feedback.replaceChildren(txt('答えを書いたり、選んだりしてから確認しよう。','notice'));return;}
  feedback.replaceChildren(resultInfo(q,group,value,scoreOne(q,value)));field.disabled=true;check.disabled=true;fwd.hidden=false;
 },'primary');
 const fwd=btn(index+1<items.length?'次を解く →':'弱点対策に戻る',()=>{if(index+1<items.length)openDrill(key,items,index+1,filter);else openReview(filter);});fwd.hidden=true;
 row.append(check,fwd);p.append(row,feedback);closeAudio();display(p);
}
window.addEventListener('beforeunload',event=>{if(state?.started){event.preventDefault();event.returnValue='';}});
$('erase').addEventListener('click',()=>{if(!Object.keys(scores).length||!confirm('このブラウザに保存した模試成績をすべて消しますか？'))return;scores={};try{localStorage.removeItem(storeKey);}catch{}renderHome();});
$('show-review').addEventListener('click',()=>openReview());
const vol=$('volume-audio');vol.src='./audio/sound-check.mp3';vol.addEventListener('error',()=>{$('volume-error').hidden=false;});
renderHome();
})();
