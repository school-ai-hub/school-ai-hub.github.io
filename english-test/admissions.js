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

const tests=[
{title:'A：語順・文法とお知らせの読み取り',
passage:'Riverside Science Fair\nSaturday, June 13  •  Opening: 10:00 a.m.\n10:15  Build a paper bridge (Room 4, ages 12+)\n11:00  Watch a robot show (Main Hall, all ages)\n11:30  Make a solar car (Room 2, ages 12+)\nThe robot show is free. To join either workshop, reserve online by Thursday. Bring a pencil for the solar car workshop.',
q:[
['空欄に入る語は？ I have lived in this town ___ 2022.',['since','for','at','during'],0,'2022は継続が始まった時点なので since。','文法'],
['「昨日、写真を何枚撮りましたか。」に合う文は？',['How many photos you took yesterday?','How many photos did you take yesterday?','How many photo did you take yesterday?','How much photos do you take yesterday?'],1,'How many ＋複数名詞、過去の疑問文は did ＋主語＋動詞の原形。','語順'],
['空欄に入る語は？ This book ___ by a high school student.',['writes','wrote','was written','has writing'],2,'「書かれた」という受け身は be動詞＋過去分詞。','文法'],
['語を並べて「私はいつ出発すればよいか分かりません。」を英文に。（don’t / I / know / leave / to / when）',null,["I don't know when to leave","I do not know when to leave"],'when to leave は「いつ出発すればよいか」。','語順'],
['無料で、年齢制限のない催しは？',['Build a paper bridge','Watch a robot show','Make a solar car','All three events'],1,'Watch a robot show の横に all ages、下に free とある。','資料読み取り'],
['12歳の生徒がソーラーカーを作る。予約はいつまで？',['Wednesday','Thursday','Friday','Saturday'],1,'どちらの工作も reserve online by Thursday（木曜までにオンライン予約）。','資料読み取り'],
['ロボットショーは何時に始まる？（時刻を書く）',null,['11:00','11:00 am','11','11 am','11:00 a.m.','11時','午前11時','11時00分','午前11時00分','eleven','eleven am','eleven o’clock','11 o’clock'],'Watch a robot show の開始時刻は11:00。','資料読み取り'],
['ソーラーカー作りに持参する物は？',['Paper','A robot','A pencil','A bridge'],2,'最後の文 Bring a pencil が手がかり。','資料読み取り']
]},
{title:'B：語彙・会話とメールの読み取り',
passage:'To: Rui\nFrom: Sara\nSubject: Book collection\n\nWe collected 42 books last month. Our goal this month is 60, and 48 books are already here. Please bring English picture books, not textbooks. The collection box is now by the library door. On rainy days, it will be in the school office. The last day is Friday, and we will count the books after school that day. Can you help us count them?',
q:[
['空欄に入る語は？ The sign was so small that I could ___ read it.',['always','hardly','usually','also'],1,'hardly は「ほとんど〜ない」。so small が手がかり。','語彙・会話'],
['会話の続きとして自然なものは？ A: Would you mind closing the window? B: ___',['I have a window.','I closed at six.','Not at all. I’ll close it.','It goes straight.'],2,'Would you mind ～? は丁寧な依頼。Not at all. に続けて行動を伝える。','語彙・会話'],
['空欄に入る語は？ Please ___ me know when you arrive.',['make','let','take','help to'],1,'let me know は「私に知らせる」というまとまり。','語彙・会話'],
['語を並べて「あなたがどこに住んでいるか教えてください。」を英文に。（live / me / please / tell / where / you）',null,['Please tell me where you live','Tell me where you live please'],'where you live では主語 you のあとに動詞 live。','語順'],
['今月の目標まであと何冊？（数を入力）',null,['12','twelve','12冊','12 books','twelve books'],'目標60冊から、すでにある48冊を引く。先月分の42冊は使わない。','資料読み取り'],
['雨の日、箱はどこにある？',['By the library door','In the school office','In Sara’s classroom','Near the school gate'],1,'On rainy days の次に in the school office とある。','資料読み取り'],
['集めている本はどれ？',['English textbooks','Japanese comic books','English picture books','Science magazines'],2,'English picture books, not textbooks と書かれている。','資料読み取り'],
['SaraはRuiに何を手伝ってほしい？',['Read the books on Friday morning','Move the box to the library','Buy more books','Count the books after school on Friday'],3,'最後の2文にいつ、何をしてほしいかが書かれている。','資料読み取り']
]}];
const format=secs=>String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?。、！？]/g,'').replace(/\s+/g,' ').trim();
let examTimer;
$('#private-setup').addEventListener('submit',event=>{
  event.preventDefault();
  const mount=$('#private-work'), test=tests[Number($('#private-set').value)], mins=Number($('#private-min').value);
  clearInterval(examTimer);mount.replaceChildren();
  const top=d('div',null,{className:'exam-top'}), title=d('h4',test.title), time=d('span',mins?'制限時間 '+format(mins*60):'時間制限なし',{className:'timer'});
  time.setAttribute('role','timer');top.append(title,time);
  const form=d('form',null,{autocomplete:'off'}), fields=[], result=d('section');
  result.hidden=true;
  for(const [i,[prompt,choices]] of test.q.entries()){
    if(i===4){const passage=d('div',test.passage,{className:'passage',lang:'en'});form.append(d('h4','問5〜8の資料'),passage);}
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
  mount.append(top,d('p','1問1点。答え合わせを押すまで答えは表示されません。時間切れの場合は、そこまでの解答で採点します。',{className:'small'}),form,result);
  jump(title);
  let finished=false;
  function finish(expired=false){
    if(finished)return;finished=true;clearInterval(examTimer);
    if(expired)time.textContent='時間終了';
    const answer=new FormData(form), misses=new Set(), list=d('ol',null,{className:'grading'});
    let points=0;
    test.q.forEach(([prompt,choices,key,why,skill],i)=>{
      const value=answer.get('private-'+i)??'';
      const right=choices?value===String(key):key.map(normal).includes(normal(value));
      if(right)points++;else misses.add(skill);
      const summary=choices?choices[key]:key[0], review=d('li');
      review.append(d('strong',right?'正解':'見直そう',{className:right?'correct':'incorrect'}),document.createTextNode(' ｜ '+prompt),d('p','あなたの答え：'+(value?(choices?choices[Number(value)]:value):'未記入')+' ／ 正解例：'+summary+'。 '+why));list.append(review);
      fields[i].disabled=true;
    });
    grade.disabled=true;
    const advice={'文法':'長い文でもまず主語と動詞を見つけ、時制や受け身を確認しよう。','語順':'疑問詞・助動詞・主語・動詞の順を確認。文の中の疑問詞には主語＋動詞が続く形も練習しよう。','語彙・会話':'直前の発言で相手が頼んだことを言い換え、自然な返事を選ぼう。','資料読み取り':'質問の条件に線を引いてから資料を探し、曜日・時刻・人数などを照合しよう。'};
    const score=d('h4',points+' / '+test.q.length+' 点'), feedback=d('div',null,{className:'feedback'});
    if(misses.size){feedback.append(d('strong','次に練習すること'));for(const key of misses)feedback.append(d('p',key+'：'+advice[key]));}
    else feedback.append(d('p','全問正解。次は別のセットを時間内に解いてみよう。'));
    const review=d('details');review.open=true;review.append(d('summary','各問の解答と解説'),list);
    result.replaceChildren(score,feedback,review);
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
 title:'推薦入学',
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
