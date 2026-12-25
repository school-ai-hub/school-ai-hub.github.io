(() => {
'use strict';
const $=id=>document.getElementById(id), root=$('workspace'), home=$('home');
const iizuka=new URLSearchParams(location.search).get('school')==='iizuka';
const maxScore=iizuka?40:60, schoolLabel=iizuka?'飯塚高校向け筆記練習':'一般入試';
const L=window.ET_LISTEN||[], W=[...(window.ET_WRITTEN8||[]),...(window.ET_WRITTEN7||[])];
const sets=W.map((w,i)=>({name:w.name,n:i+1,groups:[...(L[i]?.groups||[]),...w.groups]}));
const tags={
 'listen-reply':['短い質問への応答','最初の疑問詞と時制に印を付け、答えの種類を絞る。','question-words.html'],
 'listen-table':['英文と図表','表の見出しを確認し、人・場所・時刻のどれを問われているかを考える。','time.html'],
 'listen-dialog':['対話の読み取り','最初の案と最後に決まったことを分けて読む。','everyday-english.html'],
 'listen-talk':['話の内容と英語記述','何が起きたか、なぜか、その後どうしたかの順で短くメモする。'],
 dialogue:['会話の表現','空欄の前後を読み、相手の目的に合う返事を選ぶ。','everyday-english.html'],
 order:['語順','主語と動詞を先に決め、語群を一つずつ当てはめる。','sentence-building.html'],
 cross:['複数の資料の読み取り','会話で出た疑問が、メールやレポートのどこで解決したかを探す。'],
 reading:['長文の内容理解','問題のキーワードを探し、答えを決めた文の前後も読む。'],
 chart:['図表と長文','グラフの凡例と単位を読んでから、文中の比較と照らし合わせる。','numbers.html'],
 japanese:['指示語・日本語説明','下線の前まで戻り、だれが何をしたかを日本語の一文にする。'],
 'short-write':['短い英語記述','疑問詞に合わせて、主語＋動詞の短い文を作る。','question-words.html'],
 essay:['30語以上の英作文','意見 → 理由 → 具体例の順で組み立て、足りない語数を具体例で補う。','sentence-building.html']
};
const focused=(window.ET_FOCUSED_PRACTICE||[]).flatMap(group=>group.questions.map(q=>({group,q,set:null}))).filter(({q})=>!iizuka||!q.tag.startsWith('listen-'));
const focusedFor=tag=>focused.filter(({q})=>q.tag===tag);
const groupQs=set=>set.groups.flatMap((g,gi)=>iizuka&&gi<4?[]:g.questions.map((q,qi)=>({...q,gi,qi})));
const sum=(a,fn)=>a.reduce((s,o)=>s+fn(o),0);
const fmt=n=>String(n).padStart(2,'0'), choiceMark=i=>'アイウエオカキクケコ'[i]||String(i+1);
const storeKey=iizuka?'english-test.iizuka.scores.v1':'english-test.scores.v3';
const archivedKey='english-test.scores.v1', priorKey='english-test.scores.v2';
function readScores(key){
 try {
  const raw=JSON.parse(localStorage.getItem(key)||'{}');
  return Object.fromEntries(Object.entries(raw||{}).filter(([k,v])=>Number(k)>=1&&Number(k)<=10&&v&&typeof v.auto==='number'&&Array.isArray(v.missed)));
 } catch{return {};}
}
let scores=readScores(storeKey),archive=iizuka?{}:Object.fromEntries([...Object.entries(readScores(archivedKey)).map(([n,s])=>['旧音声版 第'+n+'回',s]),...Object.entries(readScores(priorKey)).map(([n,s])=>['旧スクリプト版 第'+n+'回',s])]);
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
 const history=$('prior-results-list');history.replaceChildren();
 for(const [n,sc] of Object.entries(archive))history.append(el('li',n+'：'+(sc.total==null?'暫定 '+(sc.auto+sc.written):sc.total)+' / 60 点'));
 $('prior-results').hidden=!history.children.length;
 for(let i=0;i<10;i++){
   const s=sets[i], ready=!!s&&validSet(s), card=btn('',()=>showIntro(i),'test-card');
   const t=el('span',fmt(i+1),'number'); t.lang='en';const theme=el('span',s?.name||'読み込みできません','theme');
   card.append(t,theme,el('span',iizuka?'筆記45分・40点（練習用）':i<5?'令和8年度形式':'令和7年度形式','level'));
   if(scores[i+1]){const sc=scores[i+1];card.append(el('span',sc.total==null?'記述の採点未完了':sc.total+' / '+maxScore+' 点'+(sc.mode==='teacher'?'（聞き取り）':sc.mode==='script'?'（スクリプト）':''),'score-chip'));}
   card.disabled=!ready;grid.append(card);
 }
}
function showHome(){clearInterval(tickID);tickID=0;state=null;root.replaceChildren();root.hidden=true;home.hidden=false;renderHome();$('general-heading').tabIndex=-1;$('general-heading').focus({preventScroll:true});$('general').scrollIntoView({behavior:'instant'});}
function display(p){home.hidden=true;root.hidden=false;root.replaceChildren(p);goToTop();}
function showIntro(i){
 const s=sets[i];if(!validSet(s))return;
 const p=appPanel(schoolLabel,'第'+s.n+'回｜'+s.name);
 p.append(txt(iizuka?'県立向けの筆記4題を45分で練習します。40点満点はこのサイト独自の配点です。':'リスニング4題（20点）、筆記4題（40点）。最後にまとめて採点します。'));
 p.append(txt('ページを閉じたり移動したりすると、入力中の解答は消えます。','notice'));
 if(!iizuka){const teacher=link('先生用｜読み上げ原稿を別の端末・画面で開く','./teacher-listening.html?set='+s.n);teacher.target='_blank';teacher.rel='noopener';p.append(teacher,txt('聞き取り練習では原稿を生徒画面に表示しません。先生に別端末から読んでもらってください。音声再生はありません。','muted'));}
 const modes=el('div',null,'mode-grid');const choices=iizuka?[['時間を計って解く','筆記45分',true,false],['時間を計らずに解く','時間制限なし',false,false]]:[['スクリプト読解で解く','読解15分 → 筆記40分',true,false],['先生の読み上げで解く','聞き取り15分 → 筆記40分',true,true],['時間を計らずに解く','スクリプト読解・時間制限なし',false,false],['先生の読み上げ（時間制限なし）','原稿を生徒画面に表示しない',false,true]];
 for(const [name,note,isTimed,teacher] of choices){
  const b=btn('',()=>start(i,isTimed,teacher),isTimed?'primary':'');b.append(el('strong',name),el('small',note));modes.append(b);
 }
 p.append(modes);display(p);
}
function start(i,timed,teacher=false){
 const s=sets[i];state={i,s,timed,teacher,part:iizuka?1:0,active:iizuka?4:0,ans:{},manual:{},started:true,deadline:Date.now()+(iizuka?45:15)*60*1000};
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
function material(g, box, listening=false){
 if(g.intro)box.append(txt(listening?g.intro.replace(/読み、/g,'聞き、').replace(/読んで/g,'聞いて'):g.intro));
 for(const p of g.passages||[]){
   const b=el('div',null,'passage'), t=txt(p.text);t.lang=p.lang||'en';b.append(el('h3',p.title),t);box.append(b);
 }
 showDiagram(g,box); showGraph(g,box); showTable(g,box);
}
function showDiagram(g,box){
 if(g.diagram?.type!=='routes')return;
 const figure=el('figure',null,'data-graph');figure.append(el('figcaption',g.diagram.title));
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 360 220');svg.setAttribute('role','img');svg.setAttribute('aria-label','Bus stopから平日ルートはDoor Aへ3分、土曜ルートはDoor Bへ6分。両方のドアからMeeting placeへ行く案内図。');svg.style.width='100%';svg.style.maxWidth='500px';
 // Original vector diagram; the route is differentiated by line style as well as text.
 const draw=(tag,attrs,content)=>{const child=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>child.setAttribute(k,v));if(content)child.textContent=content;svg.append(child);};
 draw('rect',{x:135,y:32,width:205,height:140,fill:'#fff',stroke:'#222','stroke-width':2});
 draw('text',{x:218,y:52,'font-size':12},'Sports center');
 draw('rect',{x:244,y:86,width:82,height:38,fill:'#e1f3fa',stroke:'#222'});
 draw('text',{x:285,y:102,'font-size':10,'text-anchor':'middle'},'Meeting');
 draw('text',{x:285,y:115,'font-size':10,'text-anchor':'middle'},'place');
 draw('rect',{x:9,y:95,width:61,height:32,fill:'#fff',stroke:'#222'});
 draw('text',{x:39,y:114,'font-size':11,'text-anchor':'middle'},'Bus stop');
 draw('path',{d:'M70 106 H135 H242',fill:'none',stroke:'#202020','stroke-width':3});
 draw('path',{d:'M70 121 H91 V201 H220 V172 V138 H285 V124',fill:'none',stroke:'#23718d','stroke-width':3,'stroke-dasharray':'7 5'});
 draw('text',{x:85,y:88,'font-size':12},'3 min');
 draw('text',{x:103,y:195,'font-size':12},'6 min');
 draw('rect',{x:129,y:99,width:12,height:14,fill:'#fff',stroke:'#222'});
 draw('text',{x:145,y:96,'font-size':11},'Door A');
 draw('rect',{x:213,y:165,width:14,height:12,fill:'#fff',stroke:'#222'});
 draw('text',{x:230,y:163,'font-size':11},'Door B');
 draw('path',{d:'M8 20h28',stroke:'#222','stroke-width':3});
 draw('text',{x:42,y:24,'font-size':11},'Weekdays');
 draw('path',{d:'M155 20h28',stroke:'#23718d','stroke-width':3,'stroke-dasharray':'7 5'});
 draw('text',{x:189,y:24,'font-size':11},'Saturday');
 figure.append(svg);box.append(figure);
}
function showGraph(g, box){
 if(!g.graph||!g.table)return;
 const {headers,rows}=g.table;
 const numeric=headers.map((h,j)=>({h,j,vals:rows.map(r=>String(r[j]).match(/^(\d+(?:\.\d+)?)(?:\s*(m|min))?$/))})).filter(x=>x.j>0&&x.vals.every(Boolean));
 if(!numeric.length)return;
 const graph=el('figure',null,'data-graph');graph.append(el('figcaption','資料（数値の比較）'));
 for(const {h,j,vals} of numeric){
 const series=el('div',null,'graph-series');series.append(el('strong',h));const max=Math.max(...vals.map(v=>Number(v[1])));
 rows.forEach((r,i)=>{const line=el('div',null,'bar-line'), lab=el('span',r[0]+' '+r[1]), bar=el('div',null,'bar-track'), fill=el('span',null,'bar-fill');fill.style.width=(Number(vals[i][1])/max*100)+'%';bar.append(fill);line.append(lab,bar,el('span',r[j]));series.append(line);});graph.append(series);
 }
 box.append(graph);
}
function addScript(g, box){
 if(!g.transcript)return;
 const wrap=el('div',null,'passage script');
 const body=txt(g.transcript);body.lang='en';
 wrap.append(el('h3','英文スクリプト'),body);box.append(wrap);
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
 
 state.part=1;state.active=4;state.deadline=Date.now()+40*60*1000;renderExam();refreshClock();
}
function renderExam(){
 const s=state.s,g=s.groups[state.active], gi=state.active;
 const wrapper=el('div');
 const header=el('div',null,'workspace-head');header.append(appTitle(schoolLabel,'第'+s.n+'回｜'+s.name),btn('中断',()=>{if(confirm('入力中の解答を消して、模試一覧に戻りますか？'))showHome();}));wrapper.append(header);
 const strip=el('div',null,'exam-bar'), part=el('strong',(state.part?'筆記':state.teacher?'聞き取り':'スクリプト読解')+' / '+(state.timed?'時間あり':'時間なし'));
 const done=el('span',groupQs(s).filter(q=>filled(state.ans[q.id])).length+' / '+groupQs(s).length+' 入力済み');done.id='answer-count';
 const clock=el('span',state.timed?'00:00':'時間制限なし','clock');clock.id='time-left';strip.append(part,clock,done);wrapper.append(strip);
 const nav=el('nav',null,'tabbar');nav.setAttribute('aria-label','大問を選ぶ');
 const firstGroup=iizuka||state.timed&&state.part?4:0;
 for(let j=firstGroup;j<(state.part?8:4);j++){const label=j<4?(state.teacher?'聞 ':'読 ')+(j+1):'筆 '+(j-3);
  const b=btn(label,()=>{state.active=j;renderExam();});b.setAttribute('aria-current',String(j===gi));b.dataset.examNav='1';nav.append(b);
 }wrapper.append(nav);
 const p=el('div',null,'panel'),h=el('h2',g.title);p.append(h);material(g,p,state.teacher&&gi<4);if(!(state.teacher&&gi<4))addScript(g,p);
 g.questions.forEach((q,qi)=>p.append(answerField({...q,qi,prompt:state.teacher&&gi<4?q.prompt.replace(/スクリプトを読み/g,'英文を聞き').replace(/スクリプトの/g,'読み上げられた'):q.prompt},state.ans[q.id],v=>saveAnswer(q,v))));
 const control=el('div',null,'toolbar');
 const navButton=(t,fn,cls)=>{const a=btn(t,fn,cls);a.dataset.examNav='1';return a;};
 if(gi>firstGroup)control.append(navButton('前の大問',()=>{state.active=gi-1;renderExam();}));
 if(gi<(state.part?7:3))control.append(navButton('次の大問 →',()=>{state.active=gi+1;renderExam();},'primary'));
 else if(!state.part)control.append(navButton('筆記へ進む →',()=>{if(!state.timed||confirm('筆記の40分を開始しますか？ リスニングの問題には戻れません。'))moveWritten();},'primary'));
 else control.append(navButton('提出して答え合わせ',()=>submit(false),'primary'));
 if(state.part&&gi!==7)control.append(navButton('提出して答え合わせ',()=>submit(false)));
 p.append(control);wrapper.append(p);display(wrapper);refreshClock();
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
 state.started=false;state.timedOut=auto;clearInterval(tickID);tickID=0;
 groupQs(state.s).forEach(q=>{const v=state.ans[q.id];if(scoreOne(q,v)===null&&(!filled(v)||(q.starters&&!v?.body?.trim())))state.manual[q.id]=0;});
 showResult();
}
function tally(){
 const all=groupQs(state.s), autoItems=all.filter(q=>scoreOne(q,state.ans[q.id])!==null&&state.manual[q.id]==null), manualItems=all.filter(q=>scoreOne(q,state.ans[q.id])===null||state.manual[q.id]!=null);
 const awarded=q=>state.manual[q.id]??scoreOne(q,state.ans[q.id])??0;
 const pending=manualItems.filter(q=>state.manual[q.id]==null);
 const sc={
  auto:sum(autoItems,awarded),maxAuto:sum(autoItems,q=>q.pts),
  written:sum(manualItems,awarded),maxWritten:sum(manualItems,q=>q.pts),
  total:pending.length?null:sum(all,awarded),
  missed:all.filter(q=> scoreOne(q,state.ans[q.id])!==null?awarded(q)<q.pts:state.manual[q.id]!=null&&awarded(q)<q.pts).map(q=>q.id),
  listening:sum(all.filter(q=>q.gi<4),awarded), reading:sum(all.filter(q=>q.gi>=4),awarded), mode:iizuka?'written':state.teacher?'teacher':'script'
 };
 return {sc,pending};
}
function showResult(){
 const s=state.s, p=appPanel('採点','第'+s.n+'回｜答え合わせ');
 if(state.timedOut)p.append(txt('時間になったため、自動で提出しました。','notice'));
 p.append(txt('選択・決まった答えは自動採点。自由記述は例と基準を見ながら点を選ぼう。語句解答が例と異なっていても正しい場合は、先生と確認して採点を調整できます。'));
 const board=el('div',null,'scoreboard'), scoreValue=el('div',null,'score-value'), scoreBreak=el('div'), pendingText=el('div');board.append(scoreValue,scoreBreak,pendingText);p.append(board);
 const nav=el('div',null,'result-nav');const weak=btn('弱点対策へ →',()=>openReview(s.n),'primary');nav.append(weak,btn('模試一覧へ戻る',showHome));p.append(nav);
 const storage=txt('','muted');storage.setAttribute('role','status');p.append(storage);
 function sync(){
  const {sc,pending}=tally();const reached=Object.keys(scores).length===10;
  scores[s.n]=sc;
  scoreValue.textContent=sc.total==null?'暫定 '+(sc.auto+sc.written)+' / '+maxScore+' 点':sc.total+' / '+maxScore+' 点';
  scoreBreak.textContent='自動採点 '+sc.auto+' / '+sc.maxAuto+' 点　｜　自己採点 '+sc.written+' / '+sc.maxWritten+' 点';
  pendingText.textContent=pending.length?'自己採点が残り '+pending.length+' 問です。未採点は暫定得点に含みません。':iizuka?'筆記 '+sc.reading+' / 40 点（練習用）':(state.teacher?'聞き取り ':'スクリプト読解 ')+sc.listening+' / 20 点　｜　筆記 '+sc.reading+' / 40 点';
  storage.textContent=persist()?'成績と復習する問題番号を、このブラウザに記録しました。':'この環境では成績を端末に記録できません。ページを閉じると消えます。';
  if(reached||Object.keys(scores).length===10)weak.textContent='10回分の総仕上げへ →';
 }
 s.groups.forEach((g,gi)=>{
  if(iizuka&&gi<4)return;
  const details=el('details'),summary=el('summary',g.title);details.append(summary);
  material(g,details);addScript(g,details);
  let hasManual=false;
  g.questions.forEach((qu,qi)=>{
   const q={...qu,qi},v=state.ans[q.id],earned=scoreOne(q,v);
   const row=el('article',null,'result-item');row.append(el('h3',(q.label||'問 '+(qi+1))+' ／ '+q.pts+'点'),txt(q.prompt));
   row.append(resultInfo(q,g,v,earned));
   if(earned===null){
    hasManual=true;const l=el('label','自分でつける点数','text-field'),sel=el('select');
    sel.append(new Option('未採点',''));for(let j=0;j<=q.pts;j++)sel.append(new Option(j+' / '+q.pts+' 点',String(j)));
    sel.value=state.manual[q.id]==null?'':String(state.manual[q.id]);sel.addEventListener('change',()=>{if(sel.value==='')delete state.manual[q.id];else state.manual[q.id]=+sel.value;sync();});l.append(sel);row.append(l);
   }else{
    const points=txt('この問題：'+earned+' / '+q.pts+'点','muted');row.append(points);
    if(q.key&&filled(v)&&earned<q.pts){
      const alt=el('label','解答例と同じ意味・指定条件か確認（先生と確認して点を変更できます）','text-field'),sel=el('select');
      sel.append(new Option('自動採点の点数のまま',''));for(let j=0;j<=q.pts;j++)sel.append(new Option(j+' / '+q.pts+' 点',String(j)));
      sel.value=state.manual[q.id]==null?'':String(state.manual[q.id]);sel.addEventListener('change',()=>{if(sel.value==='')delete state.manual[q.id];else state.manual[q.id]=+sel.value;points.textContent='この問題：'+(state.manual[q.id]??earned)+' / '+q.pts+'点';sync();});alt.append(sel);row.append(alt);
    }
   }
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
 const p=appPanel('復習',filter?'第'+filter+'回｜次に練習すること':'弱点対策・総仕上げ',filter&&prev?'採点結果へ戻る':'模試一覧へ戻る',filter&&prev?()=>{state=prev;showResult();}:showHome);
 const entries=Object.entries(collected(filter)).sort((a,b)=>b[1].length-a[1].length);
 const n=Object.keys(scores).length;
 if(filter)p.append(txt('今回、満点にならなかった問題を種類別に並べました。多いものから練習してみよう。'),btn('全回の成績・弱点を見る',()=>openReview()));
 else{
  p.append(txt(n===10?'10回の予行練習を完了。全回の間違いから苦手な型を選び、もう一度解いて仕上げよう。':'受験済み '+n+' / 10 回。1回目から弱点を復習できます。10回終わると全回の結果をまとめて仕上げに使えます。'));
  if(n){const t=el('table',null,'attempt-list'),thead=el('thead'),r=el('tr');['模試','得点','復習する問題'].forEach(x=>{const th=el('th',x);th.scope='col';r.append(th);});thead.append(r);t.append(thead);const body=el('tbody');
   Object.entries(scores).forEach(([num,sc])=>{const tr=el('tr');tr.append(el('td','第'+num+'回'),el('td',(sc.total==null?'暫定 '+(sc.auto+sc.written):joinNumber(sc.total))+' / '+maxScore),el('td',sc.missed.length+' 問'));body.append(tr);});t.append(body);
   const wrap=el('div',null,'table-wrap');wrap.append(t);p.append(wrap);
  }
 }
 if(n===10&&!filter){
  const assessed=Object.values(scores).filter(x=>Number.isFinite(x.total));
  const closing=el('div',null,'notice');closing.append(el('strong','本番前の仕上げ'));
  if(assessed.length)closing.append(txt('自己採点まで済んだ '+assessed.length+' 回の平均：'+(sum(assessed,x=>x.total)/assessed.length).toFixed(1)+' / '+maxScore+' 点'));
  const steps=el('ol');['復習する問題が多い分野を1つ選び、根拠を言えるまで解き直す。','英作文は意見・理由・具体例をそろえ、最初の指定文を除いて30語以上あるか確認する。','最後に時間を計って解き、時間配分を確かめる。'].forEach(s=>steps.append(el('li',s)));closing.append(steps);p.append(closing);
 }
 if(entries.length){
  const cards=el('div',null,'review-grid');
  for(const [key,items] of entries){const [label,tip,reference]=tags[key]||['その他の問題','根拠を見つけて解き直そう。'];const card=el('article',null,'review-card');
   card.append(el('h3',label+' ｜ '+items.length+'問'),txt(tip),btn('この種類を解き直す →',()=>openDrill(key,items,0,filter),'primary'));
   const extra=focusedFor(key);if(extra.length)card.append(btn('新しい練習問題 '+extra.length+'問 →',()=>openDrill(key,extra,0,filter)));
   if(reference)card.append(txt(''),link('English Referenceで確認する','../english-reference/'+reference));
   cards.append(card);
  }
  p.append(cards);
 }else p.append(txt(n?'成績から選ばれた復習問題はありません。未採点の記述を確認するか、次の模試を選ぼう。':'まずは模試を1回解くと、間違いに合わせた練習がここに出ます。','notice'));
 if(!filter&&focused.length){
  const d=el('details'),u=el('div',null,'toolbar');d.append(el('summary','分野を選んで追加練習（全'+focused.length+'問）'),txt('模試の受験前でも利用できます。追加練習は模試の得点に入りません。'));
  for(const [tag,[label]] of Object.entries(tags)){const items=focusedFor(tag);if(items.length)u.append(btn(label+'（'+items.length+'問）',()=>openDrill(tag,items,0)));}
  d.append(u);p.append(d);
 }
 if(n===10&&!filter){
  const d=el('details'),u=el('div',null,'toolbar');d.append(el('summary','分野を選んで総仕上げする'));
  for(const [tag,[label]] of Object.entries(tags)){
    const items=[];for(const set of sets){const q=groupQs(set).find(x=>x.tag===tag);if(q)items.push({set,q,group:set.groups[q.gi]});if(items.length>=3)break;}
    if(items.length)u.append(btn(label,()=>openDrill(tag,items,0)));
  }d.append(u);p.append(d);
 }
 display(p);
}
function openDrill(key,items,index,filter){
 const p=appPanel((index+1)+' / '+items.length+' 問',tags[key]?.[0]||'解き直し','弱点対策へ戻る',()=>openReview(filter));const {set,q,group}=items[index];
 p.append(txt((set?'第'+set.n+'回':'追加練習')+'｜'+group.title,'muted'));material(group,p);addScript(group,p);
 let value;const field=answerField(q,undefined,v=>{value=v;},'drill');p.append(field);
 const feedback=el('div');feedback.setAttribute('role','status');
 const row=el('div',null,'toolbar'),check=btn('答え合わせ',()=>{
  if(!filled(value)){feedback.replaceChildren(txt('答えを書いたり、選んだりしてから確認しよう。','notice'));return;}
  feedback.replaceChildren(resultInfo(q,group,value,scoreOne(q,value)));field.disabled=true;check.disabled=true;fwd.hidden=false;
 },'primary');
 const fwd=btn(index+1<items.length?'次を解く →':'弱点対策に戻る',()=>{if(index+1<items.length)openDrill(key,items,index+1,filter);else openReview(filter);});fwd.hidden=true;
 row.append(check,fwd);p.append(row,feedback);display(p);
}
window.addEventListener('beforeunload',event=>{if(state?.started){event.preventDefault();event.returnValue='';}});
$('erase').addEventListener('click',()=>{if((!Object.keys(scores).length&&!Object.keys(archive).length)||!confirm('表示中の学校向けの模試成績を消しますか？'))return;scores={};archive={};try{localStorage.removeItem(storeKey);if(!iizuka){localStorage.removeItem(archivedKey);localStorage.removeItem(priorKey);}}catch{}renderHome();});
$('show-review').addEventListener('click',()=>openReview());
if(iizuka){
 document.title='飯塚高校向け筆記練習｜English Test';
 $('schools').replaceChildren(link('English Test トップへ','./'));
 $('fukuoka').querySelector('.kicker').textContent='飯塚高校';
 $('general-heading').textContent='筆記45分｜英語の練習';
 $('general').querySelector('p:not(.kicker)').textContent='県立高校の筆記問題を用いた45分・40点のオリジナル演習です。飯塚高校の過去問・配点の再現ではありません。令和9年度募集要項では英語45分、リスニングの記載なし。実施の有無は学校に確認してください。';
 $('shared-note').replaceChildren(link('飯塚高校｜令和9年度募集要項','https://iizuka.ed.jp/wp-content/uploads/2026/10/R9_Student_Application_Guidelines.pdf'),txt('聞き取り練習が必要な場合は、English Test トップの県立高校向けから利用できます。'),link('令和8年度募集要項（一般入試はリスニングを含む）','https://iizuka.ed.jp/wp-content/uploads/2025/09/R8_bosyuyoukou.pdf'));
 $('kindai').hidden=true;$('iizuka').hidden=true;
}
renderHome();
})();
