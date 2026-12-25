(() => {
'use strict';
const groups=[];
const add=(tag,title,items)=>items.forEach(([prompt,answers,key,explain,material],i)=>{
 const question={id:tag+'-'+(i+1),prompt,tag,pts:1,explain};
 if(answers)Object.assign(question,{options:answers,answer:key});
 else if(Array.isArray(key))question.key=key;
 else Object.assign(question,key);
 groups.push({title, ...material, questions:[question]});
});
const sources=(...items)=>({passages:items.map(([title,text])=>({title,text}))});
add('dialogue','返事を選ぶ',[
['Hana: I can help until four, but I can’t stay any longer.\nDiego: The first group arrives at three. The last group leaves at half past four.\nHana: ___（4時までに終わる役割を申し出る。）',['I’ll take the last group around.','Can I greet the first group at the door?','Can I come after the last group leaves?','I’ll wait until everyone has left.'],1,'最初のグループは3時に来るので、4時までに入口で迎えられます。'],
['A: Could you send me the picture we took today?\nB: ___（明日送ると伝え、遅れる理由も言う。）',['Yes, I sent it yesterday.','I can take your picture tomorrow.','Sorry, I forgot to bring the picture today.','Sure. I’ll send it tomorrow because my phone isn’t working now.'],3,'いつ送るかと、今送れない理由の両方を伝えています。'],
['A: Would you like to join us for lunch?\nB: ___（誘いを断り、その理由も伝える。）',['I’d love to, but I have a club meeting at lunch.','Yes. Let’s meet in front of the gym.','I ate with you yesterday, right?','I haven’t chosen what to eat.'],0,'I’d love to, but … は理由を伝えながら丁寧に断る表現です。'],
['A: There are two maps on the table. Which one shows the new bus stop?\nB: ___','The one with a green cover. / It took about twenty minutes. / At the stop near your house. / I’ll come by bus tomorrow.'.split(' / '),0,'Which one? に、地図を特定する The one … で答えます。']
]);
add('order','文の語順',[
['「私はいつその店が開くか知っています。」全語句を使いなさい。\n（opens / know / the shop / when / I）',null,['I know when the shop opens'],'間接疑問は疑問詞 when のあとに主語 the shop、動詞 opens が続きます。'],
['「これはアンが描いた絵です。」全語句を使いなさい。\n（a picture / this / Ann / that / drew / is）',null,['This is a picture that Ann drew'],'that Ann drew が a picture を説明します。'],
['「私は彼に私を手伝ってもらいたいです。」全語句を使いなさい。\n（him / I / to / help / me / want）',null,['I want him to help me'],'want＋人＋to＋動詞の原形です。'],
['「外が暗かったので、私は明かりをつけました。」全語句を使いなさい。\n（turned on / I / the light / because it was dark outside）',null,['I turned on the light because it was dark outside','Because it was dark outside, I turned on the light'],'理由の because 節は前にも後ろにも置けます。']
]);
add('cross','二つの資料を比べる',[
['当日に選ぶ部屋とその理由はどれですか。',['図書室。本の紹介だから','美術室。ポスターを使うから','音楽室。唯一、全員が入れるから','図書室。空き時間が最も長いから'],2,'音楽室は20人までで、参加予定18人を収容できます。',sources(['校内メモ','Library: 12 seats. Art room: 16 seats. Music room: 20 seats. All three rooms are free at two.'],['担当生徒の連絡','Eighteen people will come to our book talk. Please choose one room. We will not split the visitors into groups.'])],
['質問に答えてください。Mayaは何を変える必要がありますか。',['集合場所','集合時刻','帰りの交通手段','持参する物'],0,'時刻は同じですが、集合場所は西口から東口へ変わりました。',sources(['最初の案内','Meet at the West Gate at 9:30. Bring a bottle of water.'],['Mayaへの連絡','The West Gate is closed. Meet at the East Gate instead. The time has not changed.'])],
['Kaiが参加できるのはどの回ですか。',['10:00だけ','11:00だけ','どちらも','どちらも参加できない'],1,'10時30分までは別の活動があり、11時に参加できます。',sources(['実験教室','Choose one 30-minute session. A: 10:00. B: 11:00. You must arrive before the session begins.'],['Kaiのメッセージ','I will play in a game until 10:30. I can get to the science room at 10:50.'])],
['お知らせの変更後、無料で受け取れるのは何ですか。',['紙の地図だけ','カードだけ','両方','どちらも無料ではない'],0,'更新で無料配布の対象からポストカードが外れ、地図は無料のままです。',sources(['元の案内','A map and a postcard are free at the entrance.'],['更新','We do not have enough postcards to give them away. They will be sold for 100 yen each. You can still get a free map.'])]
]);
add('reading','英文の根拠を探す',[
['部員が時間を変更した理由はどれですか。',['それまでの時間では、バスを利用する生徒が参加できなかった','教室に時計がなかった','新入部員の希望で練習時間を長くした','先生が先に帰るため'],0,'The only bus … と decided to begin … のつながりが根拠です。',sources(['放課後の練習','At first, the art club began working at four. The only bus that Hana and Joel could use left at fifteen past four. The club listened to them and decided to begin at three thirty, so they could paint for half an hour.'])],
['実験の結果だけから言えることはどれですか。',['すべての植物には同量の水が必要だ','窓辺の植物に水は必要なかった','今回、同じ水量でも窓辺の植物が高く育った','箱の大きさが植物の成長を変えた'],2,'条件は同じ水量と同種の植物。結果をすべての植物に広げることはできません。',sources(['二つの植木鉢','Rika put two plants of the same kind in pots of the same size. She gave them the same amount of water. One stood by a window and one in a darker corner. After two weeks, the plant by the window was taller.'])],
['The bike was not damaged. Who found the bicycle?',['the reporter','a mechanic','the owner','a student'],3,'A student found … が直接の根拠です。持ち主は後で受け取りました。',sources(['公園にあった自転車','A student found a bike hidden behind a bench and told a park worker. The worker called the owner. A mechanic checked the bicycle later, but there was nothing to fix.'])],
['What did Mina do after her friend’s advice?',['She added spoken directions.','She added a clearer sign to the map.','She took the map away.','She asked her friend to lead the tour.'],1,'友達の助言を受けて、地図に矢印を加えました。',sources(['校内の道案内','Mina made a map for new students. Her friend said people could see the library on the map but might not know which door to use. Mina marked the correct door with a large arrow.'])]
]);
add('chart','図表と条件',[
['Daichiが選べる活動はどれですか。',['Bus tour','Flower tour','Town walk','どの活動にも参加できない'],2,'2時以降に始まり、無料で、4時より前に終わるのは Town walk です。',{...sources(['Daichiの条件','I can start at two or later. I have no money with me and I must leave before four.']),table:{headers:['Event','Start','End','Fee'],rows:[['Bus tour','2:00','3:00','200 yen'],['Flower tour','1:45','3:00','Free'],['Town walk','2:30','3:30','Free']]}}],
['Which activity had more students in June than in May, but had fewer than 20 in June?',['Art','Drama','Chess','None'],1,'Dramaは12人から18人に増え、6月も20人未満です。',{table:{headers:['Club','May','June'],rows:[['Art','22','24'],['Drama','12','18'],['Chess','15','14']]}}],
['If three students buy a one-day pass each, how much do they pay in total?',['300 yen','750 yen','900 yen','1,350 yen'],1,'1日券は一人250円。250 × 3 で750円です。',{table:{headers:['Pass','Price per person'],rows:[['One ride','100 yen'],['One day','250 yen'],['Two days','450 yen']]}}],
['Nanaの条件に合う返却場所はどれですか。',['Front desk on Sunday','Front desk on Monday','Return box on Saturday','Return box on Sunday'],3,'日曜日に利用でき、係の人に会う必要がないのは返却箱です。', {...sources(['Nanaの条件','I can go only on Sunday. I want to put my book somewhere and leave without talking to a librarian.']),table:{headers:['Place','Available days'],rows:[['Front desk (talk to a librarian)','Monday to Saturday'],['Return box (no staff)','Monday to Sunday']]}}]
]);
add('short-write','指定に沿って短く書く',[
['「私は去年、祖父に会いました。」英単語 visited, my grandfather, last year を使い、Iを主語に書きなさい。',null,['I visited my grandfather last year','Last year, I visited my grandfather'],'過去の出来事なので visited。last year は文頭・文末どちらも可能です。'],
['「放課後、図書室へ行きましょう。」Let’sで始め、go to the library と after school をこの順で使いなさい。',null,["Let's go to the library after school",'Let’s go to the library after school'],'Let’sの後には動詞 go の原形を置きます。'],
['「あなたはこの歌が好きですか。」指定の語句 Do you と like this song を続けて英文を完成させなさい。',null,['Do you like this song?'],'一般動詞の疑問文は Do＋主語＋動詞の原形。'],
['「私はその試合を見ていません。」I did not で始め、watch the game を使って、過去の否定文にしなさい。',null,['I did not watch the game',"I didn't watch the game"],'did not の後は過去形でなく原形 watch を使います。']
]);
const essay=(prompt,model,explain)=>[prompt,null,{model,minWords:30,rubrics:['問いに直接答えている','理由と具体例がある','英語で30語以上書いた']},explain];
add('essay','意見を30語以上で書く',[
essay('Some students want a quiet table at lunch. Would you make one? Answer in 30 or more English words. Give a reason and an example.','I would make a quiet table because some students need a break from noise. My friend often reads during lunch. A quiet place would help her enjoy reading before the next class starts.','賛否どちらでも構いません。誰に役立つかと休み時間の場面を組み合わせると理由が具体的になります。'),
essay('Your class can make a wall newspaper or a short radio program. Choose one, and explain why in 30 or more English words. Give one example.','I would make a wall newspaper because students can read it when they have time. We could draw a map of the school festival, so visitors could find the rooms and choose what to see.','選択を示してから、実際に何を掲載・放送するかを書きます。'),
essay('Which is better for your class, reading the same book or choosing different books? Explain your choice with an example in 30 or more English words.','I think choosing different books is better because our interests are not the same. One student may like animals while another likes sports. After reading, students can tell the class about books that others have not read.','選ばなかった方法を否定する必要はありません。選ぶ理由を、友達と共有する場面などで説明します。'),
essay('A friend is coming to your town for the first time. Recommend one place, explain why, and tell your friend what you can do there together. Write 30 or more English words.','I recommend the small park near the station because it is easy to find and has a nice view. We can take pictures by the river and then eat lunch on a bench together.','場所・理由・一緒にできることの3点を確認します。架空の場所でも構いません。')
]);
window.ET_FOCUSED_PRACTICE=groups;
})();
// Short practice for each listening-related skill. These are script-reading drills,
// not a measurement of listening unless a teacher reads them aloud.
(()=>{
'use strict';
const data=[
 ['listen-reply','疑問詞・応答','How long does it take to walk from here to the gym?',['About ten minutes.','Three days ago.','Every Tuesday.','At the gym.'],0,'How long は時間の長さを聞く。'],
 ['listen-reply','疑問詞・応答','Would you mind closing the door?',['I opened it yesterday.','No, not at all.','Yes, it is a door.','It takes five minutes.'],1,'Would you mind ...? に対し、No, not at all. は快く引き受ける返事。'],
 ['listen-reply','疑問詞・応答','Which bag is yours?',['I bought it on Sunday.','I have two bags.','The one next to the window.','It costs ten dollars.'],2,'Which bag? にはどのバッグか特定できる返事を選ぶ。'],
 ['listen-reply','疑問詞・応答','Have you finished your homework yet?',['I will do it yesterday.','I finished at the library tomorrow.','My homework is English.','Yes, I have.'],3,'Have you ...? に Yes, I have. で応答する。'],
 ['listen-table','条件と表','Mina can come at 3:20. She wants a class that starts later than 3:20 and lasts no more than thirty minutes. Which class can she take?',['A','B','C','D'],2,'Cだけが開始時刻（3:30）と所要時間（30分）の両方を満たす。',{headers:['Class','Start','Length'],rows:[['A','3:00','20 min'],['B','3:30','45 min'],['C','3:30','30 min'],['D','3:20','30 min']]}],
 ['listen-table','条件と表','Kai has 500 yen. He wants to buy a notebook and a pencil. Which set can he buy with at least 50 yen left?',['A','B','C','D'],0,'Aは合計430円で残り70円。Bは残り30円、Cは520円、Dは残り40円。',{headers:['Set','Notebook','Pencil'],rows:[['A','350 yen','80 yen'],['B','350 yen','120 yen'],['C','400 yen','120 yen'],['D','400 yen','60 yen']]}],
 ['listen-table','条件と表','Sara needs a bus that reaches the station before 9:30. She can only leave after 8:50. Which bus should she take?',['A','B','C','D'],1,'Bは8:55発、9:25着。Aは早すぎ、C・Dは9:30より前に着かない。',{headers:['Bus','Leaves','Arrives'],rows:[['A','8:50','9:10'],['B','8:55','9:25'],['C','9:00','9:30'],['D','9:10','9:35']]}],
 ['listen-table','条件と表','Leo wants to borrow a book about science in English. It must be available today. Which book should he choose?',['A','B','C','D'],3,'Dだけが科学・英語・本日利用可能のすべての条件を満たす。',{headers:['Book','Topic','Language','Available'],rows:[['A','Science','Japanese','Yes'],['B','Art','English','Yes'],['C','Science','English','No'],['D','Science','English','Yes']]}],
 ['listen-dialog','会話の結論','Aya: Shall we meet at the station at nine?\nBen: I have practice until nine thirty. Could we meet at ten?\nAya: OK, but at the bus stop near the station.\nQuestion: Where and when will they meet?',['At the station at nine.','At the bus stop at ten.','At the gym at nine thirty.','At the station at ten.'],1,'途中で時刻と場所の案が変わる。最後に決めた内容はバス停・10時。'],
 ['listen-dialog','会話の結論','Ken: Did you send the letter yesterday?\nMia: I wrote it, but the office was closed. I will send it this afternoon.\nQuestion: What has Mia done?',['She has sent it.','She has opened the office.','She has written it.','She has received a letter.'],2,'書いたがまだ送っていない。現在までに完了したことは書いたこと。'],
 ['listen-dialog','話の理由','A: Why are you carrying two umbrellas?\nB: My sister forgot hers. I am going to meet her at the station.\nQuestion: Why does B have two umbrellas?',['To sell one at the station.','Because both umbrellas are broken.','To take two trains.','To give one to B’s sister.'],3,'妹が傘を忘れたため、駅まで届ける。'],
 ['listen-dialog','複数の情報','Mai: Our meeting was going to be in Room 3, but it is being cleaned.\nOwen: Room 4 is free after lunch.\nMai: Then let’s meet there at one.\nQuestion: Which is true about the meeting?',['It will be in Room 4 at one.','It is in Room 3 before lunch.','It was canceled because Owen is busy.','It will begin when the cleaning starts.'],0,'清掃による変更。Room 4、at one が最終決定。'],
 ['listen-talk','短い話の読み取り','When I first joined the cooking club, I always asked my teacher what to do next. Later, I learned to read the recipe before starting. Now I can make soup without help.\nQuestion: What helped the speaker work alone?',['Buying soup at a store.','Reading the recipe before starting.','Asking a friend to cook.','Joining another club.'],1,'手順を先に読むことで、自力で作れるようになった。'],
 ['listen-talk','短い話の読み取り','Last month our team practiced in the morning. This month we will practice after school because several members have to take a bus in the morning.\nQuestion: Why will the practice time change?',['The coach bought a bus.','The gym is closed after school.','Several members cannot come in the morning.','The team has more members at lunch.'],2,'朝にバスを利用するメンバーがいて、練習時間を放課後に変更する。'],
 ['listen-talk','要点を選ぶ','I asked my grandmother to teach me her special recipe. At first I wrote only the names of the food. When I tried to make it, I did not know how much to use. I called her again and added the amounts.\nQuestion: What information was missing at first?',['The amount of each ingredient.','The name of her grandmother.','The phone number of the store.','The price of the meal.'],0,'名前だけでは作れず、量を追加したことがポイント。'],
 ['listen-talk','要点を選ぶ','Our class made posters for a river cleanup. We first put them inside our classroom. Few people saw them, so we moved them to the school entrance. More students asked when the cleanup would be.\nQuestion: What made more students ask about the cleanup?',['Changing the day.','Making the classroom larger.','Buying more cleaning tools.','Putting the posters where more people could see them.'],3,'掲示場所をみんなが通る入口に変えた。']
];
window.ET_FOCUSED_PRACTICE.push(...data.map(([tag,title,transcript,options,answer,explain,table],i)=>({title,transcript,...(table?{table}:{}),questions:[{id:'listen-extra-'+(i+1),tag,pts:1,prompt:'英文に合う答えを一つ選びなさい。',options,answer,explain}]})));
})();
