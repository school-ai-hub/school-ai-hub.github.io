(() => {
  'use strict';
  const C=(id,prompt,options,answer,explain,tag='dialogue',pts=2)=>({id,prompt,options,answer,explain,tag,pts});
  const O=(id,number,context,bank,key,explain)=>({id,prompt:`問1 ${number}\n${context}\n次の5語から4語を選び、正しい順に並べて書きなさい。\n`,wordBank:bank,key:typeof key==='string'?[key]:key,explain,tag:'order',pts:2});
  const S=(id,prompt,model,rubrics,explain,tag,pts,minWords=0,extra={})=>({id,prompt,model,rubrics,explain,tag,pts,...(minWords?{minWords}:{}),...extra});
  const build=(d)=>({name:d.name,groups:[
    {title:'筆記 1｜対話を完成させる',intro:'対話を読み、［A］〜［D］に入る最も適切なものを、それぞれ4つの中から1つ選びなさい。CとDは同じ場面です。',questions:d.dialogs.map(([scene,opt,ans,why],i)=>C('w1'+(i+1),`空所 ${'ABCD'[i]}\n${scene}`,opt,ans,why))},
    {title:'筆記 2｜会話とレポート',intro:'会話と、その活動を振り返ったレポートを読み、各問に答えなさい。',passages:[{title:'会話',text:d.talk},{title:'振り返りレポート',text:d.report}],questions:[
      O('w21','①',...d.order[0]), O('w22','②',...d.order[1]),
      C('w23','問2　会話の［X］には何が入りますか。',...d.cross[0],'cross'),
      C('w24','問3 (1)　レポートの［Y］には何が入りますか。',...d.cross[1],'cross'),
      C('w25','問3 (2)　次の質問に対する最も適切な答えを1つ選びなさい。\n'+d.main,...d.cross[2],'cross'),
    ]},
    {title:'筆記 3｜長文を読んで考える',intro:'次の英文を読み、各問に答えなさい。［A］〜［D］は文を入れる候補の位置です。',passages:[{title:d.readTitle,text:d.passage+'\n\n（語句） '+d.gloss}],questions:[
      S('w31','問1　4語以上の英語で答えなさい。\n'+d.short[0],d.short[1],['2点：本文に合う答えを4語以上の英文で明確に書いている。','1点：本文に合う要素はあるが、語数や英文の形に不足がある。','0点：本文と合わない、または無解答。'],d.short[2],'reading',2,4),
      C('w32','問2　次の文が自然に入る位置を［A］〜［D］から1つ選びなさい。\n'+d.insert[0],['A','B','C','D'],d.insert[1],d.insert[2],'reading'),
      S('w33','問3　本文の《'+d.ref[0]+'》が具体的に指す内容を日本語で説明しなさい。',d.ref[1],['3点：必要な要素をそろえて、何を指すか具体的に書いている。','1〜2点：正しい要素はあるが、要素や関係の説明が不足している。','0点：本文と合わない、または無解答。'],d.ref[2],'japanese',3),
      {id:'w34',prompt:'問4　本文の内容と一致するものを、次の6つから2つ選びなさい。',options:d.match[0],answer:d.match[1],explain:d.match[2],tag:'reading',pts:4,multi:true},
      S('w35','問5　あなたならどう答えますか。6語以上の英語で書きなさい。\n'+d.open[0],d.open[1],['3点：問いに対して、6語以上の英語で具体的に伝えている。','1〜2点：問いへの答えは読み取れるが、語数・内容・伝わりやすさに不足がある。','0点：問いと関係がない、または無解答。'],'例と立場が違っても、問いに合い、意味が通ればよい。','short-write',3,6),
    ]},
    {title:'筆記 4｜意見と理由を書く',intro:'海外の友人から届いたメッセージを読んで、あなたの考えを書きましょう。',passages:[{title:'友人からのメール',text:d.essay[0]}],questions:[
      S('w41','最初に I agree. または I don’t agree. と書きなさい。その最初の文を語数に含めず、意見と理由を30語以上の英語で続けて書きなさい。',d.essay[1],['2点：冒頭の指定を守り、立場を明確にしている。','1点：冒頭の文を除いて30語以上ある。','3点：立場に合った理由があり、例や説明で理由を具体化している。','2点：文の順序やつながりが自然で、英語で考えが伝わる。'],'これは練習用の観点・点の目安です。正解は一つではありません。理由のあとに具体例を足すと伝わりやすくなります。','essay',8,30,{excludeFirstSentence:true}),
    ]},
  ]});
  const sets=[];
  {
    const cd='Mother: Did the science club give you any instructions for Saturday?\nKai: Yes. The paper is on the kitchen table.\nMother: [C]\nKai: It says we should bring a notebook and a small ruler.\nMother: Have you put those things in your bag?\nKai: [D]\nMother: Good. If you put it next to your shoes, you’ll see it before you leave.';
    sets.push({
      name:'放課後の図書館と小さな工夫',
      dialogs:[
        ['May: Could you take a picture of us in front of the school gate?\nDan: [A]\nMay: Thanks. This button takes the picture.', ['Sorry, I don’t have a camera with me.','Of course. Can I use your phone?','No, I haven’t seen your picture.','Yes, I took a picture yesterday.'],1,'「このボタン」という案内に続くため、May の端末を借りて撮る返事が自然。'],
        ['Rei: Did you get anything for your brother at the market?\nElla: I wanted to buy a blue bag, but they only had red ones.\nRei: [B]\nElla: Actually, I did. I’ll give him the book tonight.', ['You went there with your brother, right?','Maybe he can use the red bag today.','Did you choose a book instead?','Did he ask you to look for his bag?'],2,'the book が受けるのは代わりに本を選んだかという問い。'],
        [cd,['What do you need to take?','Why did you join the club?','Have you read the rule before?','Where did you find your bag?'],0,'次の発言は持ち物2つの具体的な説明。'],
        [cd,['I looked near my shoes, but it wasn’t there.','I’ll ask another member to bring a ruler.','No, the paper is still on the table.','Yes, and I’ll leave my bag by the door.'],3,'it は荷物を入れたかばん。「靴のそばに置けば見える」と続く。'],
      ],
      talk:`Hana: The school library is open after class, but not many first-year students come. I wonder why.
Lucas: My younger sister says she doesn't know where to find books that are easy to read.
Hana: Then we can ① [　　　　] books to try first with a simple map.
Lucas: Let’s put short notes near the books. If a student likes animals, the note can show where to go.
Hana: We should ask the library committee to help. Mr. Mori said ② [　　　　] after school today.
Lucas: [X] 
Hana: Good idea. Then we can change the map before we put it on the wall.`,
      report:`We did not start out planning to make a map. We first asked why younger students did not come to the library. We discovered that some did not know where to begin. [Y] Two of them looked at the example we made at lunch the next day. One could find an animal book quickly, but the other did not notice the notes. We made the notes bigger. I learned that watching someone use an idea can help us make it better.`,
      order:[
        ['Then we can ① [　　　　] books to try first with a simple map.',['find','has','them','help','some'],'help them find some','help＋人＋動詞の原形。「本を見つける手助けをする」という話。'],
        ['Mr. Mori said ② [　　　　] after school today.',['we','see','could','him','had'],'we could see him','said の後には we could see him が続き、放課後に森先生に会えるという意味。'],
      ],
      cross:[
        [['We should close the library after school.','Let’s test a small example with first-year students.','Why don’t we make fewer books for the library?','I can write a report about a book I bought.'],1,'before we put it on the wall は正式に掲示する前に試すという提案を受ける。'],
        [['The committee thought only older students used the library.','We decided not to show our map to students.','So we made a sample map to see if it would help them.','Everyone could use the map as soon as they saw it.'],2,'困りごとを調べた直後で、次文に the example we made とある。'],
        [['How to read books about animals quickly','Why students should use the library at lunch','Why the library committee must buy more books','How trying out an idea helped the group improve it'],3,'最後の文に、試して利用者を観察することで改善できるという学びがある。'],
      ],
      main:'What is the main idea of the report?',
      readTitle:'A Place for All Voices',
      gloss:'audience：観客 / concert：演奏会 / comment：意見・感想 / hall：ホール',
      passage:`Mia liked singing, but she almost stopped giving ideas at music club meetings. Whenever the members talked about a concert, the older students usually spoke first. Mia had ideas for songs, but by the time she was ready to say something, the group was already talking about another thing. Before meetings, she sometimes wrote a few words in her notebook so she would not forget the songs. At home she could give all her reasons easily, but imagining the same conversation at school made her feel nervous. She thought music club meetings would always be like this. [A]

One day, a new teacher named Ms. Brown visited their meeting. While she was waiting for the club leader, she gave everyone a small piece of paper. “Write one idea for our winter concert,” she said. “Please do not write your name.” Mia wrote that the club could invite the audience to sing the last line of a song. Another student put all the pieces of paper on the desk. The group read them and talked about each one before choosing a plan. [B]

During the next practice, the members tried singing the song with the audience's part. The leader said it was a good way to end the concert. Mia was proud, but she still worried that paper was the only way she could speak. She wanted to say more clearly why she liked the plan. At the next meeting, she raised her hand right after an older student finished speaking. Everyone waited for her. After the meeting, a friend explained that the older students had decided to wait for other people’s comments before speaking again. Mia was glad to hear 《that》. [C] At later meetings the pieces of paper stayed on the desk, but the members also left time to hear someone who had not spoken. This turned out to be useful even for some of the older students.

At the concert, the audience listened quietly at first. When Mia held up a card with the last line on it, voices began to come from all parts of the hall. She had been worried that children in the back could not see it, so two members held up larger copies there. On the way home, she started thinking about something else: What would help every member share a new idea at the next meeting? [D]`,
      short:['Why did Mia almost stop giving ideas at music club meetings?','The group often moved on before she could speak.','第1段落：彼女が話す準備ができるころには、もう別の話題だった。'],
      insert:['They chose the idea on Mia’s piece of paper.',1,'全案を読んで選ぶ場面の直後であり、次の練習で観客が歌う案を試している。'],
      ref:['that','上級生たちが、再び話す前にほかの人の意見を待つことに決めたこと。','第3段落末の友人が伝えた内容。「上級生」「ほかの人の意見を待つ」が要点。'],
      match:[['Mia did not like singing before Ms. Brown visited.','Ms. Brown told the club members not to sign their notes.','Mia suggested that the oldest members sing by themselves.','Nobody listened to Mia when she raised her hand.','Some members used larger copies for people at the back of the hall.','After the concert, Mia decided never to write down her ideas again.'],[1,4],'第2段落で無記名の指示があり、最終段落で後方の観客にも見えるように大きいカードを使った。'],
      open:['What would you do to help people share ideas in a group?','I would give everyone some time to think first.'],
      essay:['Yesterday, only a few members talked at our club meeting. One person said every member should write one idea before the meeting starts. Do you agree with that idea?','I agree. Some members need time to think before they speak. If everyone writes one idea first, we can hear different suggestions. In my art club, a quiet member once shared a useful plan this way.'],
    });
  }
  {
    const cd='Mika: We’ve collected ten old coats for the winter clothing drive.\nJo: [C]\nMika: Only clean clothes without holes. The blue poster lists the rules.\nJo: One coat has a hole in its pocket.\nMika: [D]\nJo: I’ll try that now. There is a needle and some thread at home.';
    sets.push({
      name:'ものを長く使うということ',
      dialogs:[
        ['Nina: I’ve made two signs for the school event. Which one is easier to see?\nYuki: [A]\nNina: You’re right. I’ll use bigger letters on the second one, too.', ['The first one, because its letters are larger.','The event will be held on Friday.','Both signs are already on the door.','The second one is written in English.'],0,'大きい文字を2枚目にも使うという反応を引き出すのは、大きさを理由とする答え。'],
        ['Leo: You look busy. Are you waiting for the printer?\nSora: Yes, but it has stopped again.\nLeo: [B]\nSora: Thanks. Could you take this file with you?', ['I printed my homework yesterday.','Don’t forget to turn it off when you leave.','How many pages have you read?','I’m going to the office. Shall I print it there?'],3,'ファイルを持って行くよう頼んでいるので、別の場所で印刷する提案につながる。'],
        [cd,['When is the shop closed?','Which clothes can we give?','How many coats did you find at my house?','Why was the blue poster removed?'],1,'clean clothes without holes は受け付ける服の条件。'],
        [cd,['Let’s cut off the pocket to use it for a poster.','You can give it away even with the hole.','See if you can sew the hole before we take the coat.','Put it at the bottom of the box so no one sees it.'],2,'針と糸を使うので、穴を縫えるか試す提案が自然。'],
      ],
      talk:`Mr. Park: Our class will have a repair day. Don’t bring all kinds of things at first. Choose one kind we can work on safely.
Kota: What about cloth bags? We can learn ① [　　　　] small holes with a needle and thread.
Mei: Great. We should show students ② [　　　　] a bag. It could help them try again at home.
Kota: [X]
Mei: Right. Then each person can stop at a picture and work at their own speed.
Mr. Park: Make the first version, and then have another student try the steps without your help.`,
      report:`Before repair day, Kota and I made a card with four pictures. We watched a student read it and work on a cloth bag. She started well, but she stopped when she had to tie the thread. [Y] On repair day, most people used the card without asking what to do at that step. The pictures helped, but the real difference came from finding a small problem while we still had time to change the card.`,
      order:[
        ['We can learn ① [　　　　] small holes with a needle and thread.',['close','how','the','to','can'],'how to close the','how to＋動詞で「～のやり方」。the small holes が close の目的語。'],
        ['We should show students ② [　　　　] a bag.',['can','how','they','fix','did'],'how they can fix','show＋人＋how they can fix a bag で「かばんの直し方を教える」。疑問文の語順にしない。'],
      ],
      cross:[
        [['Should we let students take a new bag home?','Why do people buy many bags?','Let’s make a card with one picture for each step.','We should ask the teacher to fix every bag.'],2,'「写真・イラストのところで一度止めて、自分のペースで作業」という後ろの発言が手がかり。'],
        [['We added a close-up picture of that step.','So we took out every picture on the card.','She tied the thread easily on her first try.','We decided not to teach anyone to fix a bag.'],0,'that step は糸を結ぶ場面。そこで止まったため、手元の拡大図を付け足した。'],
        [['Why a classroom needs a sewing machine','How the group learned to tie a thread','Why everyone should make a new bag','How a trial helped the group make better instructions'],3,'本番前の試行から、小さなつまずきを見つけて説明を改善したことが中心。'],
      ],
      main:'What is the report mainly about?',
      readTitle:'A Repair Table',
      gloss:'adjust：調整する / the hands of a clock：時計の針 / second hand：秒針 / elastic：ゴムひも',
      passage:`There was one old clock in the entrance of Ren’s apartment building. Nobody knew exactly how long it had been there, but the clock suddenly stopped before the summer vacation. Most people passed it without looking at it. An older neighbor called Mrs. Hill said she always looked at it on her way to the bus. “It makes the entrance feel like home,” she told Ren. [A]

Ren thought the clock needed a new battery. He tried one, but the hands did not move. At the library he found a notice for a repair event where people could bring small broken things. He took the clock there with Mrs. Hill. A volunteer did not immediately open the back. Instead he asked Ren to look at the hands closely. The longer hand touched the shorter one near the number twelve. It could not continue to move. [B]

The volunteer let Ren watch while he got a small tool. He showed him what part of the clock he should be careful not to touch, and waited until Ren had looked at the hands from the side. Then they adjusted the hands carefully. The volunteer asked Ren to put the battery back in and wait. They watched the second hand move for a full minute. Mrs. Hill laughed and said she had not expected to hear the little sound again. Before they left, Ren asked why the volunteer had not repaired the clock by himself. “People remember better if they help with the repair,” he said. Ren remembered 《those words》. [C]

A month later, Ren helped organize a simple repair table at their building’s summer event. He made a sign that said the table was for safe, small repairs done with an adult. They had no money to buy new tools, but several neighbors brought simple things from home. One brought an old towel to protect the table, and another wrote the sign in large letters. A girl came with a notebook that did not stay closed. Ren showed her how to look for the problem, but he did not fix it for her. After she attached a new piece of elastic, she opened and closed it three times. Then she ran to show her grandmother. Ren smiled when he saw the girl teaching her grandmother how to check the next notebook. [D]`,
      short:['Why was the clock special to Mrs. Hill?','It made the entrance feel like home.','第1段落の Mrs. Hill の発言が答え。時刻を知るためとは書かれていない。'],
      insert:['Now Ren knew why a new battery had not helped.',1,'針がぶつかって止まるとわかるため、電池だけでは直らなかった理由に続けられる。'],
      ref:['those words','自分も修理に関わると、修理のしかたをよりよく覚えられるという言葉。','直前に修理を教えたボランティアの発言。誰かのために全部直すこととは違う。'],
      match:[['The clock had been installed at the beginning of the summer vacation.','Ren fixed the clock by putting in a new battery at home.','Mrs. Hill went with Ren to the repair event.','The hands of the clock did not touch each other.','Ren fixed the girl’s notebook without showing her how.','The girl showed her grandmother how to check another notebook.'],[2,5],'第2段落で2人が修理会へ行き、最後に少女が祖母に教えている。'],
      open:['What is one thing you would like to learn to repair?','I would like to learn to repair my school bag.'],
      essay:['My school is thinking about having one day a month when students bring things to repair instead of throwing them away. Some students think it is a good idea. Do you agree?','I agree. A repair day would help us use our things longer and save money. For example, I stopped using a pencil case when the zipper broke, but a friend showed me how to fix it.'],
    });
  }
  {
    const cd='Miki: We’ll show visitors around the school at ten.\nSam: [C]\nMiki: In front of the gym, not at the main gate. I’ll put up a sign there.\nSam: The weather report says it may rain at ten.\nMiki: [D]\nSam: That will keep the visitors dry until the tour starts.';
    sets.push({
      name:'案内する相手の目線で',
      dialogs:[
        ['Nora: How long have you played the guitar?\nRyo: [A]\nNora: No wonder you can play so many songs now.', ['Only for a few minutes this afternoon.','Next Friday, if I have time.','I usually practice in the living room.','For about four years.'],3,'how long（期間）と現在完了の問いに、4年ほどと答えると、たくさんの曲を弾ける理由にもなる。'],
        ['Yui: I’m making a cake for my teacher. I don’t have enough sugar.\nLuis: [B]\nYui: Thanks, but I’ve already tried adding fruit instead. It didn’t work well.', ['Could you make it sweeter with a banana?','Do you want to buy some paper?','Why don’t you give the cake to your brother?','I bought a sweet cake last week.'],0,'adding fruit instead は砂糖の代わりにバナナを使う提案を受ける。'],
        [cd,['Have they already been inside the gym?','How many people will show them around?','Where should we meet them?','What will they see after they leave the gym?'],2,'場所を示す In front of the gym が自然な答え。'],
        [cd,['We should start the tour at nine on sunny days.','Let’s have them wait just inside the gym instead.','We’ll ask them to stand at the main gate without umbrellas.','They can wait on the bench outside until it stops.'],1,'雨にぬれずに待てるのは体育館の中で待つとき。'],
      ],
      talk:`Rina: The English class will make a guide for visitors to our sports center. Where should we start?
David: Let’s ask a person who has never been there. We should find out ① [　　　　] to know first.
Rina: My cousin will come this weekend. She can tell us what information she needs.
David: Good. Yesterday our teacher ② [　　　　] short directions on a practice map.
Rina: [X]
David: Yes. People who cannot see the colors well may still read the words.
Rina: I’ll make the changes and show the guide to my cousin on Saturday.`,
      report:`I thought a map with many colored lines would be easy to use. David and I put a word next to each colored line on our practice map. [Y] When my cousin used the guide on Saturday, she found the meeting place with the words, but she looked for a door on the wrong side of the building. We had not shown which doors were open on Saturdays. We added that information. It was helpful to see the building from the visitor’s point of view.`,
      order:[
        ['We should find out ① [　　　　] to know first.',['what','needs','does','the','person'],'what the person needs','find out の後の疑問節は、what＋主語＋動詞となる。'],
        ['Yesterday our teacher ② [　　　　] short directions on a practice map.',['showed','to','how','put','did'],'showed how to put','showed how to put は「どう載せるかを示した」という意味。'],
      ],
      cross:[
        [['We should remove every word from our guide.','Let’s use only one color and no words.','Can we print the teacher’s photo on the map?','Could we add words to each colored line?'],3,'色が見えにくくても文字を読める、と続く。'],
        [['We decided never to ask a visitor to use the map.','However, words and colors were not enough for every part of the guide.','On Saturday every door of the building was open.','So the meeting point was not shown on the map.'],1,'語と色を用いた工夫を述べた後、次の文で案内にまだ足りない情報があったとわかる。'],
        [['Why an English class needs more colors','How a building’s meeting place was moved','How a visitor helped the group make directions clearer','Why the school started opening all doors on Saturdays'],2,'初めて来る人に使ってもらい、案内の不足を改善したことが中心。'],
      ],
      main:'What is the main topic of the report?',
      readTitle:'From the Bus Stop to the Gate',
      gloss:'announcement：お知らせ / arrow：矢印 / route：道順 / athlete：運動選手',
      passage:`A school art festival was coming, and Keiko’s class wanted families to see their paintings. Keiko made an announcement with bright pictures and the words “Everyone is welcome!” She felt ready until her grandfather asked how he should walk to the school from the bus stop. Keiko walked to school every day, but she had never used the bus stop. She had put the opening time and the room numbers on her announcement. It had never occurred to her that something outside the school might be just as important as what was happening in it. She told him she would check the way after school. [A]

The school gate was easy to see from the main road. In her first note to her grandfather, Keiko wrote, “Walk straight toward the gate.” When she tried the walk with her friend Amelia, however, she found that people had to use a bridge with many steps. Next to the steps was a sign showing another way without stairs. The other way was longer, and the sign had only a small arrow on it. Amelia nearly passed it without seeing it. [B]

The next day, they walked the longer way and wrote down three things they could see: a bakery door, a small clock, and the hospital entrance. These became signs in the new directions. Keiko asked the art teacher if they could add a simple picture of the route to the announcement. The teacher agreed. They also wrote that the bridge was the shorter route for people who wanted to take the steps. Keiko hoped that 《this choice》 would help different people decide how to come. [C] On the final version, both ways went to the same gate. Amelia suggested using the same picture of the gate at the end of each set of directions so nobody would think they had to reach a different building.

On festival day, Keiko’s grandfather arrived with a friend before lunch. They had stopped in front of the bakery to look at the picture again. An athlete who came with her sister said that they had used the shorter way because they had only a few minutes to look at the paintings. At the end of the day, Keiko put both notes in her folder. Next year’s class, she thought, should see how their first plan changed. [D]`,
      short:['What did Keiko tell her grandfather she would do after school?','She would check the way to the school.','第1段落末。祖父が聞いたのはバス停からの歩き方。'],
      insert:['They decided to find out where the arrow actually led.',1,'矢印が見逃されそうだった場面と「次の日、その別ルートを歩いた」をつなぐ。'],
      ref:['this choice','階段を使う近道と、階段なしで遠回りする道の双方を案内し、来場者がどちらか選べるようにしたこと。','第3段落。短い階段ルートと、長い階段なしルートが選択肢。'],
      match:[['Keiko had never walked to school before she made the announcement.','Keiko and Amelia used three things along the longer route in the directions.','The picture on the announcement only showed the stairs.','Keiko’s grandfather found the bakery closed during the festival.','An athlete chose the shorter route because she did not have much time.','Keiko threw away both notes because the festival was finished.'],[1,4],'長い道の目印3つを記録。選手は時間があまりなかったので近道を選んだ。'],
      open:['What would you add to a map for people who are new to your town?','I would add clear pictures of places near each bus stop.'],
      essay:['We have a school event next month. A student says our event map should show two ways to get to each building when possible. Do you agree with this idea?','I agree. Visitors do not all need the same route. Some want the shortest way, but others cannot use steps easily. A map with two routes can help each person choose a way that works.'],
    });
  }
  {
    const cd='Ken: Our class will record a message for the school radio.\nMia: [C]\nKen: Not yet. I want to practice it once without the other students.\nMia: The school office is quiet after four.\nKen: [D]\nMia: All right. I’ll check with the office first.';
    sets.push({
      name:'学校放送とことばの力',
      dialogs:[
        ['Hiro: I thought this class began at two. Why is everyone here already?\nAnna: [A]\nHiro: Oh, I didn’t see that message. I’m glad I came early.', ['I didn’t watch the class last week.','You’re in the wrong room. This class begins at three.','The teacher sent a note that we should start fifteen minutes earlier.','Most people will be late because the bus is slow.'],2,'that message から連絡を受けて早く始まる説明が必要。'],
        ['Lina: I have to return these books, but the library looks closed.\nTaichi: [B]\nLina: Great. I’ll use that box so I don’t have to come again tomorrow.', ['The library opens at nine tomorrow.','There’s a return box just to the left of the entrance.','You can ask the librarian to lend you another book.','I brought a box of books yesterday.'],1,'that box は閉館時に返せる返却箱を指す。'],
        [cd,['Have you recorded your message?','Where is the school radio?','Which message did the students like?','Were the other students in the office?'],0,'Not yet と、一度練習したいという答えから、録音が済んだかを尋ねている。'],
        [cd,['Then the radio will have no listeners.','I must go home before three today.','The office was not open yesterday.','Could we ask if I can use a corner of the office at four?'],3,'事務室に最初に確認するという返答につながる。'],
      ],
      talk:`Noa: We need to make a one-minute school radio message about the lost and found. How should we introduce it?
Haru: My brother says he cannot always hear the radio from the gym. We should ① [　　　　] in the hall, too.
Noa: Good idea. In the message, first tell everyone ② [　　　　] their things. Put the place before the hours.
Haru: [X]
Noa: Yes. Students may only remember one thing if they hear the message while they are doing something else.
Haru: I’ll record a short trial. Could you listen once and tell me what you remember?`,
      report:`I recorded a test message and asked Noa to listen just once while putting books away. [Y] I had said the place quietly and the opening hours more loudly. For the final message, I said the place twice: once at the beginning and once at the end. I also put the information on a poster. I learned that the person making a message and the person hearing it do not always notice the same things.`,
      order:[
        ['We should ① [　　　　] in the hall, too.',['on','put','a','up','sign'],['put up a sign','put a sign up'],'put up a sign と put a sign up のどちらも「掲示を出す」。放送を聞き取りにくい場所にも知らせる。'],
        ['First tell everyone ② [　　　　] their things.',['can','where','before','get','they'],'where they can get','tell＋人＋疑問詞節。where の後は主語 they、助動詞 can、動詞 get。'],
      ],
      cross:[
        [['So should we make the message shorter and repeat the place?','Do students need more time to put books away?','Why don’t we use our time to talk about the gym?','Should we put the opening hours before the place?'],0,'ほかのことをしながら聞くと覚えられる情報が少ない、という返答につながる。'],
        [['Noa said she often found books on the floor.','Noa was able to write down every word after listening once.','She could tell me the opening hours, but not the place.','She said the poster was already on the wall.'],2,'続く文に、場所より時間を強く読んだことと、改善の理由が書かれている。'],
        [['When the school radio room should be opened','How Haru changed a message after seeing what a listener remembered','Why students need to put their books away quickly','How Noa found a lost radio in the gym'],1,'聞き手の記憶と送り手の想定との違いから、伝え方を変えた話。'],
      ],
      main:'Which best describes the report?',
      readTitle:'A Story for the Morning',
      gloss:'character：登場人物 / scene：場面 / pause：間・休止 / picture：ここでは「思い浮かべる」',
      passage:`June was good at writing stories. She sometimes wrote two or three pages in a day, and her school’s writing club read her work at its meetings. When the school asked each club for a short message for the morning radio, June offered to read her favorite story. It usually took her four minutes to read by herself. The teacher told her she could have only two minutes on the radio. [A]

June first tried reading twice as fast. She timed herself and finished just before the bell rang. Then she asked her friend Toby to listen. Toby could repeat the name of the main character, but he could not say what problem the character had. June was upset. She had spent a long time on the story and did not want to lose any part of it. Her favorite description was about the morning the boy first found the pencil. She liked the words she had chosen, although the events in that scene did not change what the boy did at school. [B]

Toby asked her which moment she most wanted the listeners to remember. June chose the moment when the main character gave his only pencil to another student. She took out two scenes and wrote one sentence to connect the parts that remained. She also practiced making a short pause before the important moment. On the next try, Toby said he could picture the boy’s empty hand and understood why he gave the pencil away. June was pleased with 《this result》. [C] She kept a copy of the longer story in her bag. The new version, she thought, was not a replacement for the other one; it was written for a different situation and for people who could not stop to read.

On Friday morning she read the shorter story over the school radio. Some students spoke to her after class. They did not all say the same thing about the boy. One thought he was kind. Another wondered if it was hard for him to give away the pencil. Neither student had read the longer version, but each had something to say about the part June most wanted to share. She realized that keeping fewer details could sometimes leave more room for people to think. [D]`,
      short:['Why could June not simply read her original story at her usual speed on the school radio?','She had only two minutes on the radio.','第1段落。いつもの速さでは4分だが、放送は2分だけ。'],
      insert:['Instead of telling her to read faster again, Toby asked her to think about the story itself.',1,'Toby の次の質問「どの場面を残したいか」につながる。'],
      ref:['this result','短くして読み方も工夫した結果、トビーが少年の空の手を思い浮かべ、なぜ鉛筆を渡したかも理解できたこと。','第3段落末。聞き手が重要な場面を想像し、行動の意味を理解した。'],
      match:[['The school let June read her whole story for four minutes.','Toby understood the character’s problem on the first try.','June kept every scene and read faster for the final radio message.','June put a short pause just before an important moment.','Different students had different thoughts about the main character.','Both students had already read the longer version of the story.'],[3,4],'第3段落の short pause と第4段落の二人の異なる感想が根拠。'],
      open:['What is one thing you do to make your speech easy to understand?','I pause before I say the most important part.'],
      essay:['We can share school news with long written notices or short audio messages. A friend says we should use a short audio message for every important announcement. Do you agree?','I don’t agree. Some students cannot hear the school radio clearly when they are in a noisy place. A short audio message is useful, but a written notice helps students check important dates and places later.'],
    });
  }
  {
    const cd='Yoko: We want to make lunch at the youth center on Sunday. Can I use the kitchen?\nManager: [C]\nYoko: Five. We’ll bring all our own food.\nManager: That’s fine. The kitchen is free from eleven, but a cooking class starts at two.\nYoko: [D]\nManager: Yes, as long as everything is clean when you leave at that time.';
    sets.push({
      name:'町の活動を続ける工夫',
      dialogs:[
        ['Lia: Our classmates are cleaning the riverside this Sunday. Can you come?\nYuto: [A]\nLia: Thank you. We’ll need them to carry the empty bottles.', ['Yes, and I can bring some strong bags.','I saw some bottles there yesterday.','Sorry, I expect to be away until next week.','No, I don’t go to that river bank very often.'],0,'them がごみを入れる丈夫な袋を指す。'],
        ['Aki: I was sure you would ride your bike here today.\nSara: [B]\nAki: Really? There’s a bicycle shop next to the station if you need help fixing it.', ['I found a faster bike route to the station.','I rode here and left my bike at the entrance.','I have never wanted to get a bike.','I walked because one of my tires went flat.'],3,'修理が必要な理由はタイヤの空気が抜けたこと。'],
        [cd,['What time is the cooking class?','How many people are coming?','What kind of lunch do you want to make?','Which day did you come before?'],1,'Five は参加者の人数を答えている。'],
        [cd,['Is it OK to start at ten?','Can we stay there until three?','May we use it from eleven until one thirty?','Would you like to start the class at one?'],2,'11時から空き、2時から教室が始まるため、指定内の11時〜1時半が適切。'],
      ],
      talk:`Toma: We have one month to help with the riverside project. I think we should clean the park every afternoon.
Sofia: Most members have other activities. We should choose ① [　　　　] for everyone.
Toma: What if people choose one short job each week instead of coming every day?
Sofia: I like that. We could make a weekly sign that ② [　　　　] do.
Toma: [X]
Sofia: Yes. A person who arrives late can read the sign and find something useful to do right away.`,
      report:`We chose four jobs for the first week and named each job on a sign. Some members collected bottles, while others counted empty spaces where the bins should go. [Y] One member who had not come before joined for only ten minutes. She took photos of the places where there was no bin. A short job still gave her a useful way to join the project. I want us to keep several kinds of jobs so more people can take part.`,
      order:[
        ['We should choose ① [　　　　] for everyone.',['that','a','plan','does','works'],'a plan that works','that works が a plan を説明する。みんなに無理なくできる計画を選ぶという意味。'],
        ['We could make a weekly sign that ② [　　　　] do.',['what','to','shows','people','when'],'shows people what to','show＋人＋what to do で「何をすべきか人に示す」。この場面では作業開始時刻ではなく、仕事の内容を示す。'],
      ],
      cross:[
        [['Then can we make everyone start in the same place at the same time?','Should we put the jobs on the sign before people arrive?','Could we take the sign home before we begin?','Should we tell new members to go home if they are late?'],1,'遅れて到着した人でも看板を読んで仕事を見つけられるという答え。'],
        [['However, we did not finish making the sign at all.','Only members who could stay for an hour could get a job.','Everyone had to do exactly the same job.','We included a few jobs that took very little time.'],3,'直後に、10分だけ参加したメンバーが写真を撮ったという例が示される。'],
        [['How to count all the bottles in one hour','Why the park should keep every bin in the same place','How different jobs helped more people take part','Why a new member decided to stop coming to the park'],2,'最後の文に、いろいろな仕事を用意して参加しやすくしたいとある。'],
      ],
      main:'What did Toma learn from the project?',
      readTitle:'The Garden After School',
      gloss:'student council：生徒会 / row：列 / insect：昆虫 / unused：使われていない',
      passage:`A small piece of land behind Mei’s school was covered with dry grass. One spring, the student council decided to make a garden there. Mei volunteered because she liked flowers and wanted to see something colorful from the classroom window. On the first day, she and her friends carried tools outside and worked until five. They were tired, but they were happy with the first row of plants. [A]

The next Friday, only three students came. Some wanted to help, but they could not stay after school because they needed to take a bus. Mei thought the garden might not last until summer. Every plant needed water several times a week, not just on the day the students put it in the ground. Some members offered to come on weekends, but other school activities sometimes took place in the same area then. She told Mr. Silva, the school office worker, about the problem. He said a job did not have to take a whole afternoon. He asked her to list what the garden needed during a normal week. [B]

Mei kept a notebook for several days. She wrote down small jobs: fill a water bottle, count the plants, or check leaves for insects. She noticed that most jobs took five minutes or less. With her friends, she made small cards and put each job on a different card. Students could choose a card and help during lunch, the morning break, or after school. Mei saw several students doing jobs before their bus arrived. She had not expected 《this change》 so soon. [C] After two weeks, the group added a space on each card for the date. That way, someone who came later could see which job was already done. A student told Mei that this also made it easier to work without waiting for her.

At the end of the term, people from other classes asked if they could grow vegetables in an unused corner. Some of them had never visited the garden before they picked up a card. Mei agreed, but she asked them to make new cards for their own plants. She had started the project because she wanted to see flowers. Now the thing she liked best was seeing students who had little time still find a place to help. [D]`,
      short:['Why did Mei join the garden project at first?','She wanted to see colorful flowers from her classroom.','第1段落。花が好きで、教室の窓から色のあるものを見たかった。'],
      insert:['She decided not to guess and went to the garden every day to check.',1,'1週間に必要な仕事を書き出す提案と、数日間記録した行動をつなぐ。'],
      ref:['this change','作業を短い仕事に分けたことで、放課後に長く残れない生徒たちもバスが来る前に作業するようになったこと。','第3段落末。自由にカードを選び、バスを待つ短い時間でも参加できた。'],
      match:[['Mei did not want to see flowers from her classroom.','Everyone who wanted to help could stay after school.','Mr. Silva suggested thinking about what jobs the garden needed.','Mei made cards for jobs that each took more than an hour.','Students from other classes asked about growing vegetables.','Mei turned down the request to use the empty corner.'],[2,4],'第2段落の職員の助言と、最後の段落の他クラスからの野菜づくりの提案が根拠。'],
      open:['What kind of short job could you do to help your school?','I could put away sports equipment during the lunch break.'],
      essay:['Young people want to help at a town event, but some have only a little time. A friend says the organizers should let each volunteer choose a job that takes just ten minutes. Do you agree?','I agree. A short job makes it possible for busy people to help. At my school, we used short jobs to clean a park. Many students joined, and each person could choose something useful to do.'],
    });
  }
  window.ET_WRITTEN8=sets.map(build);
})();
