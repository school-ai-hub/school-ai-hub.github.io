// Original practice ordered by school grade; keep all existing mode, filter, and save IDs.
const AR_WORDS = {
  "5": "button:服のボタン|shelf:物を置く棚|curtain:窓のカーテン|feather:鳥の羽根（一本）|tail:動物のしっぽ|paw:犬や猫などの足（肉球のある足先）|wing:鳥や昆虫の翼|beak:鳥のくちばし|shell:貝などのかたい殻",
  "6": "whisper:小声でささやく|shake:振る・揺らす|fold:紙などを折りたたむ|stretch:体などを伸ばす|wrap:包む|knock:ドアなどをノックする|blink:まばたきする|sweep:ほうきで掃く|tap:軽くたたく（動詞）",
  "7": "notice:掲示やお知らせ（名詞）|register:申し込みのため登録する（動詞）|discuss:〜について話し合う（動詞）|return:借りた物を返す（動詞）|attend:行事・授業などに出席する|enter:建物などに入る（動詞）|weekday:平日（一日）|visitor:訪問者（名詞）|corner:道の角（名詞）|noon:正午（12時）|sign:場所や指示を知らせる標識（名詞）|press:ボタンなどを押す（動詞）|counter:店で応対するカウンター（名詞）|wrapper:品物を包む包装紙や包み（名詞）|staircase:建物の階段全体（名詞）",
  "8": "platform:鉄道駅の乗り場（名詞）|exhibit:博物館などの展示品（名詞）|equipment:活動に必要な装備・器具の総称|opposite:〜の向かい側に（前置詞の用法）|organize:行事などを企画・運営する|inform:人に正式に知らせる（動詞）|venue:催しを開く会場（名詞）|departure:乗り物の出発（名詞）|arrival:目的地への到着（名詞）|landmark:場所を見つける目印となる建物など（名詞）|directory:施設内の案内一覧（名詞）|transfer:交通機関で乗り換える（動詞）|fare:交通機関の運賃（名詞）|cancellation:予定・予約の取り消し（名詞）|guidebook:旅行先などの案内書（名詞）",
  "9": "survey:質問などで情報を集める調査（名詞）|proposal:提案・提案書（名詞）|measure:量・長さなどを測る（動詞）|conclusion:調査や議論から導かれる結論|claim:根拠の確認が必要な主張（名詞）|source:情報の出どころ（単数名詞）|explanation:理由や仕組みを明らかにする説明（名詞）|method:何かを行う方法・手法（名詞）|detail:全体の中の細かい情報（一つ）|interpret:情報などを解釈する（動詞）|consequence:ある行動の結果・影響（単数名詞）|permission:行動を認める許可（不可算名詞）|hypothesis:検証するための仮説（単数名詞）|criterion:判断の基準（一つ）|reliable:信頼できる（形容詞）"
};

const AR_SENTENCES = {
  "7": [
    [
      "be動詞",
      "The gym is open today.",
      "体育館は今日は開いています。",
      "is",
      "are",
      "am",
      "The gym は単数なので is。"
    ],
    [
      "一般動詞",
      "Mina brings her lunch on Fridays.",
      "ミナは金曜日には昼食を持ってきます。",
      "brings",
      "bring",
      "bringing",
      "主語が三人称単数の現在形では brings。"
    ],
    [
      "疑問文",
      "Does Ken use this computer?",
      "ケンはこのコンピュータを使いますか。",
      "Does",
      "Do",
      "Is",
      "Ken が主語の一般動詞の疑問文は Does。"
    ],
    [
      "場所",
      "The clock is above the door.",
      "時計はドアの上方にあります。",
      "above",
      "under",
      "inside",
      "above は「〜より上方に」。"
    ],
    [
      "助動詞",
      "You can use this room after lunch.",
      "昼食のあとにこの部屋を使えます。",
      "use",
      "uses",
      "using",
      "can のうしろは動詞の原形。"
    ],
    [
      "進行形",
      "We are waiting for the bus.",
      "私たちはバスを待っています。",
      "waiting",
      "wait",
      "waits",
      "今していることは are waiting。"
    ],
    [
      "否定文",
      "I do not have a library card.",
      "私は図書カードを持っていません。",
      "do",
      "am",
      "does",
      "I が主語の一般動詞の否定は do not。"
    ],
    [
      "過去形",
      "We met at the station yesterday.",
      "私たちは昨日、駅で会いました。",
      "met",
      "meet",
      "meeting",
      "meet の過去形は met。"
    ],
    [
      "過去形",
      "Did you see the notice yesterday?",
      "昨日そのお知らせを見ましたか。",
      "see",
      "saw",
      "seen",
      "Did のうしろの動詞は原形。"
    ],
    [
      "日常表現",
      "Please put your bag under the desk.",
      "かばんを机の下に置いてください。",
      "under",
      "above",
      "over",
      "under は「〜の下に」。"
    ],
    [
      "一般動詞",
      "My sister studies English every evening.",
      "私の姉は毎晩英語を勉強します。",
      "studies",
      "study",
      "studying",
      "study は三単現で studies。"
    ],
    [
      "疑問文",
      "Where is the new art room?",
      "新しい美術室はどこですか。",
      "Where",
      "When",
      "Who",
      "場所をたずねる語は Where。"
    ]
  ],
  "8": [
    [
      "過去進行形",
      "I was checking the map at three yesterday.",
      "昨日の3時、私は地図を確認していました。",
      "checking",
      "checked",
      "check",
      "過去のある時点でしていたことは was checking。"
    ],
    [
      "過去進行形",
      "They were practicing when I arrived.",
      "私が着いたとき、彼らは練習をしていました。",
      "were",
      "was",
      "did",
      "They には were を使います。"
    ],
    [
      "比較",
      "This trail is longer than the other one.",
      "この小道はもう一方の小道より長いです。",
      "longer",
      "long",
      "longest",
      "than の前に比較級 longer。"
    ],
    [
      "比較",
      "This is the widest street in town.",
      "ここは町で一番広い通りです。",
      "widest",
      "wider",
      "wide",
      "一番広いを表す最上級は widest。"
    ],
    [
      "接続詞",
      "If it rains tomorrow, we will stay inside.",
      "明日雨が降れば、私たちは屋内にいます。",
      "rains",
      "will",
      "raining",
      "条件を表す If 節で、ここでは未来の条件も現在形 rains。"
    ],
    [
      "接続詞",
      "We left early because the sky looked dark.",
      "空が暗く見えたので、私たちは早く出発しました。",
      "because",
      "but",
      "or",
      "後ろの文は理由なので because。"
    ],
    [
      "未来",
      "We are going to visit the museum.",
      "私たちは博物館を訪れる予定です。",
      "to",
      "at",
      "for",
      "予定を表す形は be going to + 動詞の原形。"
    ],
    [
      "助動詞",
      "You must not touch these paintings.",
      "これらの絵に触ってはいけません。",
      "not",
      "too",
      "only",
      "must not で禁止を表します。"
    ],
    [
      "一般動詞",
      "I enjoy listening to local radio.",
      "私は地元のラジオを聞くのが好きです。",
      "listening",
      "listen",
      "listened",
      "enjoy の後に動作を置くときは動名詞。"
    ],
    [
      "文構造",
      "The guide showed us a picture of the building.",
      "ガイドはその建物の写真を私たちに見せました。",
      "us",
      "we",
      "our",
      "人に物を見せる show + 人 + 物。us は目的格。"
    ],
    [
      "文構造",
      "There are two doors next to the stairs.",
      "階段の隣にはドアが二つあります。",
      "are",
      "is",
      "am",
      "two doors は複数なので There are。"
    ],
    [
      "日常表現",
      "Let us know if you need help.",
      "助けが必要なら私たちに知らせてください。",
      "know",
      "knows",
      "knew",
      "let + 人 + 動詞の原形。"
    ]
  ],
  "9": [
    [
      "受け身",
      "These notebooks are made from recycled paper.",
      "これらのノートは再生紙から作られています。",
      "made",
      "make",
      "making",
      "受け身は are + 過去分詞 made。"
    ],
    [
      "受け身",
      "The survey was shared with our class.",
      "そのアンケートは私たちのクラスに共有されました。",
      "shared",
      "share",
      "sharing",
      "受け身は was shared。"
    ],
    [
      "現在完了",
      "Have you ever written a report in English?",
      "英語で報告書を書いたことがありますか。",
      "written",
      "wrote",
      "write",
      "Have の後は過去分詞 written。"
    ],
    [
      "現在完了",
      "I have kept this notebook since April.",
      "私は4月からこのノートをずっと持っています。",
      "since",
      "for",
      "during",
      "始まった時点 April には since。"
    ],
    [
      "現在完了",
      "She has just sent the file to me.",
      "彼女はちょうど私にファイルを送ったところです。",
      "sent",
      "send",
      "sending",
      "現在完了は has + 過去分詞 sent。"
    ],
    [
      "関係代名詞",
      "I met a student who collects weather data.",
      "私は気象データを集めている生徒に会いました。",
      "who",
      "which",
      "where",
      "人 a student のあとで主語の働きをする who。"
    ],
    [
      "関係代名詞",
      "This is the chart which shows our results.",
      "これが私たちの結果を示すグラフです。",
      "which",
      "who",
      "where",
      "物 the chart を説明する主格の which。"
    ],
    [
      "疑問文",
      "Do you know when the library closes?",
      "図書館がいつ閉まるか知っていますか。",
      "closes",
      "close",
      "closing",
      "間接疑問の中は the library closes の語順。"
    ],
    [
      "不定詞",
      "We need to check the source first.",
      "まず出典を確認する必要があります。",
      "check",
      "checking",
      "checked",
      "need to の直後は動詞の原形。"
    ],
    [
      "動名詞",
      "The group finished collecting the answers.",
      "その班は回答を集め終えました。",
      "collecting",
      "collect",
      "collected",
      "finish の後に動作を置くときは動名詞。"
    ],
    [
      "接続詞",
      "If we had a bigger room, we could invite more people.",
      "もっと広い部屋があれば、もっと多くの人を招待できるのに。",
      "had",
      "have",
      "having",
      "現状と異なる仮定を表す If 節の had。"
    ],
    [
      "文構造",
      "I wish our school had a larger library.",
      "学校にもっと大きな図書館があればいいのに。",
      "had",
      "has",
      "having",
      "今の事実と異なる願いには I wish ... had。"
    ]
  ]
};

const AR_DIALOGUE = {
  "4": [
    [
      "カフェ",
      "Would you like water or juice?",
      "水とジュース、どちらがいいですか。",
      "ジュースを選ぶ",
      "Juice, please.",
      "Water, please.",
      "No, I am not.",
      "please を添えてほしい物を伝えます。"
    ],
    [
      "図書館",
      "Do you have a library card?",
      "図書カードを持っていますか。",
      "持っていると答える",
      "Yes, I do.",
      "No, I don't.",
      "It is blue.",
      "Do you...? には Yes, I do. で答えます。"
    ],
    [
      "公園",
      "Can you catch the ball?",
      "ボールを取れますか。",
      "できると答える",
      "Yes, I can.",
      "No, I can't.",
      "It is Sunday.",
      "can を使ってできると答えます。"
    ]
  ],
  "5": [
    [
      "お店",
      "Which bag do you want, red or blue?",
      "赤と青、どちらのかばんがほしいですか。",
      "青いかばんを選ぶ",
      "The blue one, please.",
      "The red one, please.",
      "I have a pen.",
      "one はここでは bag の代わりです。"
    ],
    [
      "駅",
      "Where do you want to go?",
      "どこへ行きたいですか。",
      "博物館へ行きたいと伝える",
      "I want to go to the museum.",
      "I went to the park.",
      "At four o'clock.",
      "want to go to で行きたい場所を言います。"
    ],
    [
      "学校",
      "What do you do after school?",
      "放課後は何をしますか。",
      "図書館で本を読むと答える",
      "I read books in the library.",
      "It's my pencil.",
      "At seven in the morning.",
      "活動と場所を一緒に答えます。"
    ]
  ],
  "6": [
    [
      "図書館",
      "Which book are you looking for?",
      "どの本を探していますか。",
      "動物についての本を探していると伝える",
      "I'm looking for a book about animals.",
      "I looked at the animals.",
      "I have three books at home.",
      "looking for は「探している」。"
    ],
    [
      "電話",
      "May I speak to Rio?",
      "リオさんをお願いします。",
      "自分がリオだと答える",
      "This is Rio speaking.",
      "Please call me tomorrow.",
      "Rio isn't here.",
      "電話では This is ... speaking. と名乗れます。"
    ],
    [
      "天気・予定",
      "It's raining. What shall we do?",
      "雨です。どうしましょうか。",
      "屋内で遊ぼうと提案する",
      "Let's play inside.",
      "Let's swim in the sea.",
      "It was sunny.",
      "Let's + 動詞の原形で提案します。"
    ]
  ],
  "7": [
    [
      "駅",
      "The train for Midori leaves at 3:20. The next one leaves at 3:50.",
      "みどり行きは3時20分に出ます。次は3時50分です。",
      "3時40分に駅に着く。乗れる便を選ぶ",
      "I'll take the 3:50 train.",
      "I'll take the 3:20 train.",
      "It stops at three stations.",
      "到着時刻より後の便を選びます。"
    ],
    [
      "図書館",
      "You can borrow these books, but this dictionary must stay here.",
      "これらの本は借りられますが、この辞書は館内利用です。",
      "辞書はここで使うと伝える",
      "I'll use the dictionary here.",
      "I'll take the dictionary home.",
      "I won't use any books.",
      "stay here が館内利用の手がかりです。"
    ],
    [
      "学校",
      "The art club meets on Tuesdays, and the music club meets on Thursdays.",
      "美術部は火曜、音楽部は木曜に活動します。",
      "火曜は来られない。参加できるほうを選ぶ",
      "I can go to the music club.",
      "I can go to the art club on Tuesday.",
      "Both clubs meet on Wednesday.",
      "曜日と自分の条件を照らし合わせます。"
    ],
    [
      "カフェ",
      "The sandwich has eggs. The salad doesn't.",
      "サンドイッチには卵が入っています。サラダには入っていません。",
      "卵が入っていない方を注文する",
      "I'll have the salad, please.",
      "I'll have the sandwich, please.",
      "I'll have both, please.",
      "The salad doesn't. は The salad doesn't have eggs. の意味です。"
    ],
    [
      "電話",
      "I'm free after five, but not after seven.",
      "5時を過ぎてからなら空いていますが、7時を過ぎると空いていません。",
      "相手と話せる時間を一つ提案する",
      "Can I call you at six?",
      "Can I call you at four?",
      "Can I call you at eight?",
      "5時と7時の間の時刻を選びます。"
    ],
    [
      "公園",
      "I can't find the entrance. I'm standing next to the bridge.",
      "入口が見つかりません。橋の隣にいます。",
      "橋まで迎えに行くと伝える",
      "I'll come to the bridge.",
      "I'll wait at the entrance.",
      "I'll go home now.",
      "相手が今いる場所は next to the bridge です。"
    ]
  ],
  "8": [
    [
      "天気・予定",
      "If the weather is good, the concert will be in the park. If it rains, it will be in the gym.",
      "天気が良ければ公園で、雨なら体育館でコンサートを行います。",
      "雨の予報を聞いたので会場を確認する",
      "So it will be in the gym if it rains, right?",
      "So it will be in the park even if it rains, right?",
      "So both concerts will be canceled, right?",
      "If 節で示された条件と会場を対応させます。"
    ],
    [
      "スポーツ施設",
      "Lane A is 25 meters long. Lane B is longer, but it's closed until Friday.",
      "Aレーンは25mです。Bはもっと長いですが、金曜日まで使えません。",
      "木曜日に泳げる方を選ぶ",
      "I'll use lane A on Thursday.",
      "I'll use lane B on Thursday.",
      "Both lanes are closed on Thursday.",
      "長さよりも開いている条件が判断の手がかりです。"
    ],
    [
      "道案内",
      "The path by the river is shorter, but there is no light along it after dark.",
      "川沿いは近道ですが、暗くなると道に照明がありません。",
      "夜なので明るさを優先し、別の道を尋ねる",
      "Is there another way with lights?",
      "Can I turn off the lights by the river?",
      "Is the river path the only path with lights?",
      "but の後ろに判断に必要な条件があります。"
    ],
    [
      "レストラン",
      "The set meal comes with soup or salad. Soup takes ten minutes; salad is ready now.",
      "セットはスープかサラダ付きです。スープは10分かかり、サラダは用意できています。",
      "急いでいるので待たずに選べる方を頼む",
      "I'll have the salad because I'm in a hurry.",
      "I'll have the soup because it's ready now.",
      "I'll wait for both because I have plenty of time.",
      "ready now が待たずに注文できる手がかりです。"
    ],
    [
      "空港",
      "You may take this small bag on board. The large bag must be checked.",
      "小さいかばんは機内に持ち込めます。大きいかばんは預ける必要があります。",
      "大きい方をどこで預けるか聞く",
      "Where can I check the large bag?",
      "Can I bring both bags on board?",
      "Where can I buy a small bag?",
      "check a bag は空港で「荷物を預ける」。"
    ],
    [
      "保健室",
      "You should rest here until your headache gets better.",
      "頭痛が良くなるまでここで休んだ方がいいですよ。",
      "良くなったら授業に戻ってよいか尋ねる",
      "May I go back to class when I feel better?",
      "May I go back before I rest?",
      "Can I leave school without telling anyone?",
      "when I feel better が戻る条件を表します。"
    ]
  ],
  "9": [
    [
      "学校",
      "We surveyed twenty students, but all of them were in our class.",
      "20人に調査しましたが、全員が私たちのクラスの生徒でした。",
      "結果を全校に当てはめる前に次の手を提案する",
      "Let's ask students from other classes, too.",
      "Let's say every student in the school agrees.",
      "We don't need any more information.",
      "調査対象と結論の範囲を区別します。"
    ],
    [
      "図書館",
      "This site says the library opened in May, but this old newspaper says June.",
      "このサイトでは図書館は5月開館、古い新聞では6月開館と書いてあります。",
      "食い違いを解決するため、公式記録を調べると提案する",
      "Let's check the library's official records.",
      "Let's choose May because it comes first.",
      "Let's say both dates are definitely wrong.",
      "食い違う情報は出典を確認してから判断します。"
    ],
    [
      "水族館",
      "The display was moved this morning. The map you downloaded yesterday may be out of date.",
      "展示は今朝移されました。昨日ダウンロードした地図は古いかもしれません。",
      "新しい場所がわかる資料を求める",
      "Could I see a map that shows the new location?",
      "Could I have another copy of yesterday's map?",
      "Could you move the display back for me?",
      "that shows ... で必要な地図の条件を伝えます。"
    ],
    [
      "電話",
      "The workshop is full, but two places may open if someone cancels.",
      "講座は満席ですが、キャンセルがあれば2席空くかもしれません。",
      "席が空いたら連絡してほしいと頼む",
      "Could you call me if a place becomes available?",
      "Please cancel the workshop for me.",
      "I'll come now because my seat is confirmed.",
      "if a place becomes available で条件を伝えます。"
    ],
    [
      "空港",
      "Passengers who already have a boarding pass can go straight to security.",
      "搭乗券を持っている人は直接保安検査へ進めます。",
      "搭乗券がないので発行場所を尋ねる",
      "Where can I get a boarding pass?",
      "Which shop sells snacks after security?",
      "Where should I show the pass I already have?",
      "who 以下がすでに搭乗券を持つ人に限定しています。"
    ],
    [
      "ホテル",
      "The online page says breakfast ends at nine, but today's notice says it ends at ten.",
      "ウェブには朝食は9時までとありますが、今日の掲示は10時までと書いています。",
      "今日9時半に朝食を取れるか確かめる",
      "Could you confirm whether I can have breakfast at nine thirty today?",
      "Could you change the menu for tomorrow?",
      "Could you tell me where the room key is?",
      "情報が食い違うときは対象の日を明示して確認します。"
    ]
  ]
};
(() => {
 const tiers=['やさしい','ふつう','チャレンジ'];
 const tierAt=(index,length)=>tiers[Math.min(2,Math.floor(3*index/length))];
 const meta=(grade,i,n)=>({level:Math.min(4,Math.max(1,grade-3)),practiceGrade:grade,practiceTier:tierAt(i,n)});
 const wordTopics={5:'身の回り・体・生き物',6:'動作・状態・気持ち',7:'場所・学習',8:'旅行・仕事・地域',9:'学習・社会・デジタル'};
 const wordAliases={organize:['organise'],neighbor:['neighbour']};
 for(const [g,list] of Object.entries(AR_WORDS)){
  const grade=Number(g);
  const rows=list.split('|').map(row=>row.split(':')).filter(([en])=>!BANK.fighter.some(q=>q.en===en));
  rows.forEach(([en,ja],i)=>{
   const q={id:`exam-vocab-${g}-${en}`,...meta(grade,i,rows.length),topic:wordTopics[g],en,ja,answers:[en,...(wordAliases[en]||[])],
    hints:[`基本のつづりは ${en.length} 文字です。`,`最初の文字は ${en[0]} です。`,en.slice(0,Math.ceil(en.length/2))+'_'.repeat(Math.floor(en.length/2))],
    explain:`${en} は「${ja}」です。`};
   BANK.fighter.push(q);
   BANK.invaders.push({...q,id:'i-'+q.id});
  });
 }
 for(const [g,rows] of Object.entries(AR_SENTENCES))rows.forEach(([topic,en,ja,answer,wrongA,wrongB,explain],i)=>{
  const tokens=en.slice(0,-1).split(' ');
  const index=tokens.indexOf(answer);
  if(index<0 || new Set([answer,wrongA,wrongB]).size!==3) throw Error('Bad practice gap: '+en);
  const q={id:`exam-order-${g}-${i}`,...meta(Number(g),i,rows.length),topic,en,ja,tokens,explain,hints:[explain,`最初の2語：${tokens.slice(0,2).join(' ')}`,`前半：${tokens.slice(0,Math.ceil(tokens.length/2)).join(' ')}`]};
  BANK.blocks.push(en === "We met at the station yesterday." ? {...q, ja: ja + "（yesterday は文の最後）"} : q);
  BANK.jump.push({...q,id:`exam-gap-${g}-${i}`,answer,choices:[answer,wrongA,wrongB],prompt:tokens.map((token,k)=>k===index?'_____':token).join(' ')+en.slice(-1)});
 });
 for(const [g,rows] of Object.entries(AR_DIALOGUE))rows.forEach(([scene,npc,npcJa,ja,en,wrongA,wrongB,explain],i)=>{
  const sceneIndex=QUEST_SCENES.findIndex(entry=>entry[0]===scene);
  if(sceneIndex<0)throw Error('Unknown practice scene: '+scene);
  const [,label,item]=QUEST_SCENES[sceneIndex];
  BANK.quest.push({id:`exam-dialogue-${g}-${i}`,...meta(Number(g),i,rows.length),scene,sceneIndex,label,item,step:i%4,topic:'会話・'+scene,npc,npcJa,ja,en,choices:[en,wrongA,wrongB],hints:[explain,`相手：「${npcJa}」／目的：${ja}`,`返答例：${en}`],explain});
 });
 // Build extra clips from valid routes on the existing listening maze. No new maps.
 const used=new Set(BANK.maze.map(q=>q.start.join()+':'+q.target.join()));
 const nums=NUMBERS.concat(['ten','eleven','twelve','thirteen','fourteen','fifteen']);
 for(let grade=3;grade<=9;grade++){
  const key=grade<=5?'方向・数の聞き取り':'順序・指示の聞き取り';
  const low=grade<=4?2:grade<=6?3:grade<=8?5:7;
  const high=grade<=4?6:grade<=6?8:grade<=8?12:15;
  const found=[];
  for(let a=0;a<mazeCells.length&&found.length<12;a++)for(let b=0;b<mazeCells.length&&found.length<12;b++){
   const start=mazeCells[(a*17+grade*7)%mazeCells.length],target=mazeCells[(b*19+grade*11+a)%mazeCells.length];
   const pair=start.join()+':'+target.join();
   if(used.has(pair))continue;
   const route=mazePath(start,target);
   if(!route||route.length<low||route.length>high)continue;
   used.add(pair);found.push({start:[...start],target:[...target],route});
  }
  if(found.length!==12)throw Error('Listening practice count: '+grade);
  found.sort((a,b)=>a.route.length-b.route.length);
  found.forEach(({start,target,route},i)=>{
   const runs=[];
   for(const d of route){if(runs.at(-1)?.[0]===d)runs.at(-1)[1]++;else runs.push([d,1]);}
   const ja=runs.map(([d,n])=>JA_DIR[d]+'に'+n+'マス').join('、次に');
   const en=runs.map(([d,n],j)=>{
    const count=nums[n]+' '+(n===1?'square':'squares');
    const dir=(d==='left'||d==='right')?'to the '+d:d;
    const cue=grade>=8?(j?'Then, ':'To get to the treasure, '):grade>=6?(j?'Next, ':'First, '):'';
    return cue+(cue?'move':'Move')+' '+count+' '+dir+'.';
   }).join(' ');
   BANK.maze.push({id:`exam-listen-${grade}-${i}`,...meta(grade,i,12),topic:key,start,target,route,en,ja,
    hints:['square は迷路の「マス」。数と方向、指示の順番を聞こう。',`最初の方向は ${JA_DIR[route[0]]} です。`,'文字の指示：'+ja],
    explain:'出発地点から '+ja+' 進みます。'});
  });
 }
})();
