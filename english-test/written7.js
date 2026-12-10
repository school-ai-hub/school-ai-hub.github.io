(() => {
"use strict";
const labels = {w11:"A",w12:"B",w13:"C",w14:"D",w21:"問1",w22a:"問2①",w22b:"問2②",w23a:"問3(1)",w23b:"問3(2)",w31:"問1",w32:"問2",w33:"問3",w34:"問4",w35:"問5",w41:"英作文"};
const pick=(id,tag,prompt,options,answer,explain,pts=2) => ({id,label:labels[id],tag,prompt,options,answer,explain,pts});
const several=(id,tag,prompt,options,answer,explain,pts=2) => ({...pick(id,tag,prompt,options,answer,explain,pts),multi:true});
const exact=(id,tag,prompt,key,explain) => ({id,label:labels[id],tag,prompt,key,explain,pts:2});
const open=(id,tag,prompt,pts,model,rubrics,explain,minWords) => ({id,label:labels[id],tag,prompt,pts,model,rubrics,explain,...(minWords?{minWords}:{})});
let sequence=0;
const glosses=[
  ["entrance：入口　staff：職員　route：経路　roof：屋根", "volunteer：ボランティア　drawing：絵を描くこと　back：ここでは背もたれ　front desk：受付"],
  ["audio guide：音声ガイド　band：楽団　imagine：想像する　point of view：見方", "speaker：スピーカー　recording：録音　pause：間　slip of paper：紙切れ　listener：聞き手"],
  ["courtyard：中庭　station：ここでは給水所　measure：測る　measurement：測定値", "permission：許可　shade：日陰　metal：金属　location：場所　condition：条件・その場所の状態"],
  ["rule：規則　round：ゲームのひと区切り　regular：普通の", "instructions：作り方の説明　tape：テープ　fold：折る　edge：端　average：平均　material：材料"],
  ["teammate：チームの仲間　task：作業　compete：競う　manager：責任者", "trade：交換する　arrangement：配置　narrow：狭い　wheelchair：車いす　available：手に入る"]
];
function set(name, contexts, cross, reading, essay) {
  const [crossNotes, longNotes]=glosses[sequence++];

  return {name,groups:[
    {title:"筆記 1｜短い対話",intro:"1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",questions:contexts.map(([p,o,i,e],j)=>pick("w1"+(j+1),"dialogue",p,o,i,e))},
    {title:"筆記 2｜会話とメール",intro:"会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",passages:[{title:"会話",text:cross.dialog},{title:"メール",text:cross.mail},{title:"語注",text:crossNotes,lang:"ja"}],questions:[
      pick("w21","dialogue","問1　会話の［空欄］に入る最も適当な文を選びなさい。",...cross.fill),
      exact("w22a","order","問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",...cross.order[0]),
      exact("w22b","order","問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",...cross.order[1]),
      pick("w23a","cross","問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",...cross.links[0]),
      pick("w23b","cross","問3(2)　"+cross.finish,...cross.links[1])]},
    {title:"筆記 3｜長文と資料",intro:"英文と資料を読み、各問いに答えなさい。",passages:[{title:reading.title,text:reading.text},{title:"語注",text:longNotes,lang:"ja"}],table:reading.table,questions:[
      open("w31","reading","問1　"+reading.english[0]+"　3語以上の英語で答えなさい。",2,...reading.english.slice(1),3),
      open("w32","japanese","問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",3,...reading.japanese),
      {...several("w33","chart","問3　本文と資料から、②に当てはまるものを二つ選びなさい。",["A","B","C","D"],...reading.chart),allOrNothing:true},
      several("w34","reading","問4　本文の内容に合う文を、六つから二つ選びなさい。",...reading.read,4),
      open("w35","short-write","問5　"+reading.opinion[0]+"　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",3,...reading.opinion.slice(1),5)]},
    {title:"筆記 4｜意見英作文",intro:essay.scene,questions:[
      {...open("w41","essay",essay.prompt+"\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",8,essay.model,["最初の文を選び、本文がその選択と一致している（2点）","選択した理由に具体例や説明があり、設問を満たす（3点）","文と文のつながりがよく、内容が相手に伝わる（2点）","書き出しを除いて30語以上（1点）"],"最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",30),starters:essay.starters}]}
  ]};
}
window.ET_WRITTEN7=[
set("まちの案内をつくる",[
 ["対話1　空欄 A\nNami: I found this scarf next to the piano.\nBen: [ A ]\nNami: Near the piano in the music room.",["When did you practice?","Where exactly was it?","Whose piano was it?","Why are you cold?"],1,"返事が場所なので where の質問が合う。"],
 ["対話2　空欄 B\nJun: Would you like to go to the art show on Sunday?\nMia: I have a tennis match in the morning. [ B ]\nJun: Yes, it stays open until five.",["Will the show be open after lunch?","Are you also in the match?","Where did you play tennis?","Did the show open early?"],0,"午後も開いているかに対し、5時まで開くと答えている。"],
 ["対話3　空欄 C\nEmi: We need two more volunteers for tomorrow.\nLeo: [ C ]\nEmi: Please ask them. Then we can finish the signs.\nLeo: I’ll ask them now, but I’m not sure [ D ].\nEmi: If they can’t come, I’ll ask the art club.",["I have already put the signs outside.","The art club finished all the signs.","I know two people who may be able to help.","Nobody needs to come early."],2,"them が指す二人を提案する文が合う。"],
 ["対話3　空欄 D（上の対話）",["why you made the signs","where I bought the paper","that they have come here yesterday","whether they are free tomorrow"],3,"If they can’t come が、明日の都合が分からないことを受ける。"]
],{
 dialog:`Aya: Our class is making an English map for visitors. I wrote the names of six places on this map. [空欄]
Noah: Yes, I can find the river and the two stations, but I can’t find the entrance to the small museum. Is it on the east side?
Aya: The door on that side is for staff. Visitors should use the door near the bus stop.
Noah: I see. ① Your note ( me / helps / where / can / see ) to go.
Aya: I also put a star next to the hill. We can watch the sunset from there. However, it takes thirty minutes to walk up from the station.
Noah: Do all the visitors have thirty minutes? Some may come just before dinner.
Aya: You’re right. ② We ( show / them / should / also / ours ) the garden behind the station. It is only five minutes away.
Noah: Good idea. Please show which places have a roof, too. It may rain this weekend.`,
 mail:`Hi Noah,
Thank you for testing the map. I marked the museum door by the bus stop, and I added a short route to the garden. The ticket office by the garden has a roof, so people can wait there in the rain. After talking with you, I learned that a good map [　]. I’ll show our class both the first map and the changed one tomorrow. I want our next map to be useful for people who visit a place for the first time.
Aya`,
 fill:[["Do you use the staff door at work?","Can you find your way on it?","Where have you seen the museum staff?","Could you build a station near the river?"],1,"Noah は地図で見つけられる場所と、見つけられない入口を答えている。"],
 order:[[["helps me see where"],"help + 人 + 動詞の原形。where to go をつなぐ。"],[["should also show them","also should show them"],"should を使い、show + 人 + 場所の語順にする。"]],
 links:[[
  ["has more places than visitors can see","needs to show only well-known places","gives people details they need in real situations","may be less useful when it shows entrances"],2,"入口・所要時間・雨よけを加え、実際の困り事に答えている。"],
  [["An Art Show at the Museum","How to Draw Every Road in Town","Why Visitors Should Always Walk to the Hill","Making a Map Easier for New Visitors to Use"],3,"最初の地図と修正版を比べ、初めての人に役立つ地図を考える。"]],
 finish:"会話とメールを踏まえ、Aya がクラスで話す内容の題として最も適当なものを選びなさい。"
},{
 title:"Seats for the Reading Corner",
 text:`Riko often visited the public library near her house. The library had a small reading corner for younger children. On Saturday afternoons, a volunteer read picture books there, but some children stood at the back because there were not enough seats. Riko wanted to help. She told her teacher, Mr. Cole, that she was going to ask her class for ideas. Mr. Cole then suggested visiting the library together to learn what the children and volunteers needed.

At the library, they met Ms. Reed, who worked at the front desk. She explained that the reading corner was also used by a drawing group on Tuesdays. Its tables needed a lot of space. If they put too many big chairs there, the drawing group could not move them easily. Ms. Reed asked them to find a way to solve ① this problem. Riko thought that all the new seats should be the same, but her friend Dan asked whether small children and older visitors really needed the same kind of seat.

Their class borrowed four kinds of seats and tested them. They decided that the large chair and the bench were both too heavy to move. The light seat without a back was easy to carry, and there was space for four of them near the front. The light seat with a back was better for people who wanted to rest their backs. They chose ② these two kinds of seats. They put one of each kind at the library first and asked visitors to try them before buying more.

A few weeks later, Ms. Reed told the class that she saw an older visitor sitting beside a child and looking at a picture book with her. The two had never met. The new seats did not just make more room for readers; they also gave people a new way to sit together. Riko wrote a short message about the project for the school paper. “Next time,” she added, “I want to ask more people what they need before we start making plans.”`,
 table:{headers:["記号","Seat","Weight","Back"],rows:[["A","Low seat","Light","No"],["B","Bench","Heavy","No"],["C","Large chair","Heavy","Yes"],["D","Small chair","Light","Yes"]]},
 english:["Who suggested visiting the library together?","Mr. Cole did.",["Mr. Cole が主語で、彼が提案したことを示している。","3語以上の英文で意味が通る。"],"冒頭に Mr. Cole then suggested とある。"],
 japanese:["大きな椅子を増やすと動かしにくく、火曜の絵のグループが机を置く場所を確保できなくなること。",["火曜のグループは机のため場所が必要（1点）","大きな椅子は動かしにくい（1点）","両方が同じ場所を使うため問題になる（1点）"],"①の直前にある drawing group と big chairs の関係を読む。"],
 chart:[[0,3],"軽くて背もたれなしがA、軽くて背もたれありがD。"],
 read:[["Riko first heard about the library from Dan.","Mr. Cole suggested going to see what people at the library needed.","Both heavy kinds of seats had a back.","The class bought many of each seat before asking visitors.","An older visitor looked at a picture book with a child.","Riko decided never to ask other people about their needs."],[1,4],"最初と最後の段落が根拠。重いBには背もたれがない。"],
 opinion:["What do you want to improve in a place you often visit? — I want to …","make our school library easier to use.",["場所を改善したい具体的な行動である（1点）","書き出し I want to に続く動詞の形でつながる（1点）","空欄に5語以上書けている（1点）"],"I want to + 動詞の原形。場所と改善内容を具体的に。"]
},{
 scene:"海外の交流校から、初めて学校を訪ねる生徒のために何を用意するか、意見を聞かれました。",
 prompt:"Which will you prepare for the visitors: a school map, a short video, or a list of useful words?",
 starters:["I will prepare a school map.","I will prepare a short video.","I will prepare a list of useful words."],
 model:"A school map will help our visitors find their classrooms on the first day. I can mark the library and the gym, too. They will be able to walk around the school without getting lost."
}),
set("音で伝える地域の物語",[
 ["対話1　空欄 A\nKai: My camera won’t turn on. [ A ]\nZoe: Yes. I used it this morning, so it should work.",["How many photos did you take?","Where did you leave the bag?","Could I borrow yours?","What kind of camera is this?"],2,"Yes と答え、今朝使ったから使えるはずと言っている。借りる依頼が合う。"],
 ["対話2　空欄 B\nRui: Why are you bringing two umbrellas?\nBea: [ B ]\nRui: Thanks! Mine is still at home.",["I wanted to show you my new bag.","One of them is for you.","I found it on the bus yesterday.","I won’t go out in the rain."],1,"Rui は自分の傘を置いてきたので、貸してもらえることにお礼を言う。"],
 ["対話3　空欄 C\nLuca: Did you go to the book sale?\nHana: I tried, but the doors were closed.\nLuca: [ C ]\nHana: Oh, then I’ll go this afternoon. [ D ]\nLuca: Yes, but take a bag. They don’t give you one.",["They will open at one.","The sale finished last month.","The store is further away than I thought.","The doors were blue then."],0,"午後に行くと言う理由は、1時に開くこと。"],
 ["対話3　空欄 D（上の対話）",["Will the doors close before noon?","Can I return my library books here?","Would you like me to open the doors?","Can I buy more than one book?"],3,"袋を持っていくよう答えているので、買う冊数についての質問が自然。"]
],{
 dialog:`Mio: I want to make a short audio guide about the old bridge. I found a newspaper story about the day the bridge opened.
Sam: That sounds useful. [空欄]
Mio: It was opened in spring. There was a band by the river that day. I’d like to tell visitors how people felt about it.
Sam: My aunt was there. I can ask her to tell us what she remembers.
Mio: Great. ① Her story might ( us / to / help / understand / why ) people were so happy.
Sam: She knows the words to a song that the band played. Do you think she should sing in the guide?
Mio: ② We ( should / them / some / students / ask ) what will help them imagine that day. How about recording the street and river as well?
Sam: Good idea. We can show the old picture while the guide is playing. Then students can listen and look at the picture at the same time.
Mio: Let’s ask the teacher if we can try the guide in class next Thursday.`,
 mail:`Hello Sam,
I talked to the teacher. She will let us spend the last ten minutes of class on the guide next Thursday. Before we visit your aunt, let’s write questions together. I think the guide should [　]. The newspaper gives us dates, but I want our classmates to imagine the day from a real person’s point of view. I will bring the old picture, too.
Mio`,
 fill:[["When was the bridge opened?","Who wrote the song?","Are you going to build a bridge?","Did you read my aunt’s book?"],0,"It was opened in spring. が時期の答えになる。"],
 order:[[["help us understand why"],"might の後は原形 help。help us understand why ... と続く。"],[["should ask some students"],"should ask some students とつなぐ。"]],
 links:[
 [["spend most of its time on dates","be played only by the river","include memories as well as dates","show an old picture without any sound"],2,"日付に加え、実際にその場にいた人の記憶を伝えたい。"],
 [["To learn the words to every song his aunt knows","To see whether the guide helps students imagine the bridge’s past","To stay at school until the library closes","To build a new bridge for visitors"],1,"授業での試聴の目的は、当日の様子が伝わるかを確かめること。"]],
 finish:"会話とメールから、クラスで音声を聞いてもらう目的として最も適当なものを選びなさい。"
},{
 title:"A Radio Club for Everyone",
 text:`On the day her school radio club began, Sora had a big smile. She and three friends were going to make a program that everyone could hear during lunch. Their first program was about sports, and they practiced it many times. It sounded clear in the club room, especially when everyone was quiet. On Friday, they played it for the first time.

When Sora went back to her classroom, her teacher, Ms. Lee, asked her what the club had said about the football game. Sora was surprised. Ms. Lee had been standing just below a speaker, but she still could not hear every word. Plates were moving and many students were talking. Sora told the others about ① the problem. One friend wanted to turn up the sound. Another said that louder sound might make it more difficult to have a conversation during lunch.

The next week, the club asked four classmates to read one short story in four ways. They played each recording to ten students while a group of volunteers made the usual lunch sounds. The club had two rules: at least seven listeners needed to understand the story, and at least six needed to feel that the sound was not too loud. Only ② two recordings met both rules. After listening to them again, Sora preferred the one that was shorter. She used it to show other club members that a short pause between sentences could make the next idea easier to hear.

At their next meeting, the members decided to change more than the way people spoke. They invited listeners to send in questions on slips of paper, and they set up a box near the office. Many questions were about events outside school. The club soon made a program on free weekend activities near the station. Sora used to think that radio meant talking into a microphone. Now she also thought about hearing what listeners wanted to know. At the end of the month, she invited two students who had written questions to help plan the next show.`,
 table:{headers:["記号","Recordings","Understood the story","Sound not too loud"],rows:[["A","Slow reading","8","7"],["B","Fast reading","5","9"],["C","Loud reading","9","3"],["D","Reading with pauses","7","6"]]},
 english:["Who asked Sora about the football game?","Ms. Lee did.",["Ms. Lee が答えになっている。","3語以上の英文で意味が通る。"],"2段落冒頭の Ms. Lee, asked her が根拠。"],
 japanese:["昼食中に食器の音や話し声があり、スピーカーのすぐ下でも放送が全部は聞き取れなかったこと。",["昼食中の放送（1点）","食器や話し声（1点）","言葉を全部は聞き取れない（1点）"],"部室では明瞭だったが、昼食時の教室では違った。"],
 chart:[[0,3],"理解7人以上、音量が大きすぎない6人以上の両方を満たすのがAとD。"],
 read:[["The first program was about sports.","Ms. Lee asked the club to stop making programs.","Three recordings met the club’s two rules.","Sora preferred the longer of the two successful recordings.","The radio club asked listeners to send questions on paper.","All questions were only about events inside the school."],[0,4],"第1段落と最後の段落。録音は二つだけ、好まれたのは短い方。"],
 opinion:["How can a school share news clearly with students? — We can …","show important dates on a board.",["具体的な伝え方になっている（1点）","We can に続く原形から始まる（1点）","5語以上（1点）"],"方法とそれで伝える情報を結び付けよう。"]
},{
 scene:"英語の授業で、海外の学校と一緒に作る短い番組について希望を聞かれました。",
 prompt:"Which program will you make: a music program, a sports program, or a school news program?",
 starters:["I will make a music program.","I will make a sports program.","I will make a school news program."],
 model:"A sports program is my choice because many students in both schools like sports. I will ask players about their favorite games and share two easy ways to try a new sport with friends."
}),
set("暑い日に使える休憩場所",[
 ["対話1　空欄 A\nAoi: I can’t see the stage from here.\nKim: [ A ]\nAoi: Yes, please. I think I’ll be able to see it better there.",["Can you turn on the lights?","Do you want to sit in the front row?","Did you already see the show?","Who is sitting next to you?"],1,"there と返すので、別の場所に移る提案が合う。"],
 ["対話2　空欄 B\nTim: These flowers look different from the ones we saw last week.\nYui: They are paper flowers.\nTim: [ B ]\nYui: My sister made them.",["When will you water them?","Why are they growing so fast?","Where did your teacher buy the paper?","Who made them?"],3,"My sister が答えなので、作り手をたずねる疑問文。"],
 ["対話3　空欄 C\nHiro: I need a black pen to make this sign.\nElla: [ C ]\nHiro: Thanks. I’ll give it back after lunch.\nElla: Keep it until you finish. Can you show me [ D ]?\nHiro: Of course. Our class will put the signs on its page this evening.",["Here’s one you can use.","I forgot mine, too.","I already returned your pen.","I don’t think the store sells pens."],0,"返すと言っているため、Ella が貸し出す発言をしている。"],
 ["対話3　空欄 D（上の対話）",["what you bought for lunch","what the finished sign looks like","why you didn’t come to school","how many pens you need to buy"],1,"完成した掲示物をクラスのページに載せるという返事が合う。"]
],{
 dialog:`Maki: Our school wants to put a water station in the courtyard. We have to choose a good place.
Alex: [空欄]
Maki: At noon. That's when many students go outside to play. The station should be near the main path.
Alex: I see. I took some pictures there yesterday. ① They ( tell / show / where / us / can ) students usually stand.
Maki: In your first picture they stand by the south gate. There is a roof over the path near it. But the gate itself is very narrow.
Alex: The path in the second picture is wider. When it rains, students use it to get to the gym.
Maki: Right. ② I ( more / it / will / think / has ) space for a line of students. Maybe the station should go beside that path.
Alex: Let's measure the space after school. We should leave enough room for people who are walking to the gym.`,
 mail:`Hi Alex,
Thanks for measuring the paths with me. The south gate path is just one meter wide. The gym path is three meters wide by the wall, and it is covered from the door to the steps. I can see why the gym path works better. We shouldn’t pick a place only because it is popular. A good place [　]. I'll bring the pictures and measurements to the meeting.
Maki`,
 fill:[["Which school club has a meeting this week?","Where are you going after the meeting?","When will most students use it?","How many stations were there last year?"],2,"At noon はいつ使うかの答え。"],
 order:[[["can show us where"],"show 人 where ... で、人に場所を示す。"],[["think it has more"],"I think に it has more space と続ける。"]],
 links:[
 [["lets people use the station without blocking others","should always be next to a narrow gate","should be as far from the gym as possible","does not need to be useful on rainy days"],0,"幅と屋根を確認し、体育館へ行く人の通り道も考えている。"],
 [["Buy a water bottle for every student","Build a new south gate next to the station","Choose a place by the gym path with space for people to pass","Remove the roof from the main path"],2,"メールの3メートルという測定値と通行スペースを合わせて判断する。"]],
 finish:"二人が会議で出す提案として最も適当なものを選びなさい。"
},{
 title:"A Place in the Shade",
 text:`Last July, Eri and her cousin walked to a community garden near the station. They wanted to help their grandfather take care of the flowers. Before they reached the garden, their grandfather stopped under a tree to rest. There was no bench along the last part of the path. Eri thought about people who walked there when it was hot. She decided to ask the garden group for permission to make a small rest area.

At its next meeting, Mr. Grant, the leader of the group, told her that the garden could have two new seats. Eri wanted to put them next to the gate. She checked the spot after lunch on two sunny days. The gate was easy to find, but the ground beside it had no shade. She touched the old metal seat there and quickly took her hand away. The group did not want visitors to sit on a hot seat, so ① this situation made the plan difficult. Mr. Grant asked Eri to test other places instead of choosing the first one she saw.

Eri and two friends recorded the conditions in four places. Everyone agreed on two rules: each new location needed shade at three in the afternoon, and each seat had to be less than ten meters from a path. Two places, ② the ones that met both rules, became their choices. One was quiet and near flowers. The other was beside a large work area. They put a wooden seat at each and walked from the entrance with another volunteer to make sure the new seats were easy to find.

In August, Eri saw a woman reading near the flowers and two gardeners resting by the work area. Her grandfather usually rested in the quiet spot. One afternoon, a child asked him what flowers were growing nearby. He smiled and showed her. Eri wrote about the project for her class. The best part was not just having somewhere to rest. People who had not known each other could stop, talk, and learn something about the garden.`,
 table:{headers:["記号","Location","Shade at 3 p.m.","Distance from a path"],rows:[["A","Beside the gate","No","2 m"],["B","Near the flowers","Yes","7 m"],["C","Behind the toolshed","Yes","13 m"],["D","Beside the work area","Yes","4 m"]]},
 english:["Who asked Eri to test other places?","Mr. Grant did.",["Mr. Grant が答えになっている。","3語以上の英文で意味が通る。"],"第2段落最後の Mr. Grant asked が根拠。"],
 japanese:["門の横は午後の日陰がなく、古い金属の座席が熱くなっていたこと。",["門の横（1点）","日陰がない（1点）","金属の座席が熱い（1点）"],"①の前で門は見つけやすい一方、日陰がないと説明されている。"],
 chart:[[1,3],"午後3時に日陰があり、道から10メートル未満なのはBとD。"],
 read:[["Eri’s grandfather got tired on their way to the garden.","Eri’s grandfather wanted the only seat to be at the gate.","Mr. Grant asked Eri to stop looking for a place.","The group used a different kind of seat in each place.","Eri saw people using both new seats in August.","No one talked to other visitors near the new seats."],[0,4],"最初の段落は祖父が途中で休んだこと、最後は両方の場所が使われたことを示す。"],
 opinion:["What can you do to make a hot day easier for visitors? — I can …","show visitors a cool place to rest.",["暑い日に役立つ具体的な行動（1点）","I can に続く原形（1点）","空欄に5語以上（1点）"],"誰に何をできるかが分かる答えにしよう。"]
},{
 scene:"学校の係が、暑い日に来校する人のための案内を作ります。最初に伝えることを英語で提案します。",
 prompt:"Which will you tell visitors about first: drinking water, places to rest, or how to get help?",
 starters:["I will tell them about drinking water first.","I will tell them about places to rest first.","I will tell them about how to get help first."],
 model:"Visitors should know where to get drinking water. Some people may walk a long way to our school in hot weather. I want to show the nearest water station on a map near the school gate."
}),
set("練習をもっと伝わりやすく",[
 ["対話1　空欄 A\nEna: The store opens at ten, right?\nRyan: No, it opens at eleven today.\nEna: [ A ]\nRyan: Yes. We can have something to drink there while we wait.",["Will you close the store at ten?","Did the store open early yesterday?","How much is it to get in?","Shall we go to the cafe across the street?"],3,"there で飲むと言うので、喫茶店に行く提案。"],
 ["対話2　空欄 B\nRei: Your bag looks lighter than yesterday.\nAna: [ B ]\nRei: Good idea. We don't need them until Monday.",["I put my math books in my locker.","I brought more books to read.","I found your pencils on the floor.","I bought this bag online."],0,"them は月曜まで使わない複数の物。教科書をロッカーに置いたのが自然。"],
 ["対話3　空欄 C\nHugo: We should practice our play in the gym.\nAya: [ C ]\nHugo: Then what about the music room?\nAya: Fine. Let’s meet there as soon as [ D ].\nHugo: OK. It's our last class and finishes at four.",["It's easy to hear everyone in the gym.","The basketball team is using the gym now.","I have brought our clothes to the gym.","The gym is next to the music room."],1,"別室を提案する理由は、体育館を使えないこと。"],
 ["対話3　空欄 D（上の対話）",["the gym has a new floor","the music room gets colder","our science class ends","you finish dinner"],2,"最後の授業は4時終了という返事と一致する。"]
],{
 dialog:`Lina: I'm going to show exchange students how to play a card game. I have written all the rules in English.
Jo: [空欄]
Lina: Yes, there are twelve rules. Some of them are long, so it might take a while to understand them.
Jo: When I learned the game, I watched my brother play one round. ① It ( learn / during / me / helped / when ) to use each card.
Lina: I see. We could show the students a short example before we give them the rules.
Jo: At first, give them just five cards. Then they can learn the rest of the rules as they play.
Lina: ② That ( make / easier / did / will / it ) for them to start. Can you help me make example cards?
Jo: Sure. I'll use red for cards that do something special. The regular ones can be blue.`,
 mail:`Hi Jo,
The new cards are ready. I marked the special cards in red, and I put one short example on the back of each card. I think our first plan had a problem: it asked new players to remember everything before playing. Now we can [　]. Let's try the new plan with a person who has never seen the game.
Lina`,
 fill:[["Are there many rules?","Where will you buy the game?","Can I take the English test now?","Did you lose your cards?"],0,"Yes と答え、規則は12あると言っている。"],
 order:[[["helped me learn when"],"helped me learn + when to use ... とつながる。"],[["will make it easier"],"will make it easier for them to ... で、始めやすくする。"]],
 links:[
 [["make them learn more rules at once","show them the cards after the game ends","start with a simple example and let them learn as they play","stop using different colors for different cards"],2,"短い実演から入り、遊ぶ中で他の規則を知る案。"],
 [["What helps new players start the game","Which student can memorize twelve rules first","Where to buy red cards near school","Who plays most card games at home"],0,"まだ見たことがない人に試す理由は、初めての人が入りやすいか確認すること。"]],
 finish:"新しい計画を試して確認したいこととして、最も適当なものを選びなさい。"
},{
 title:"Instructions for a Paper Toy",
 text:`Every winter, Lily's school held a meeting for children who would enter the school the next year. Lily's science club planned to show them how to make a paper toy that turned like a small fan. The club had used the same instructions for years. They gave each child a sheet of paper, some tape, and a list of steps. Lily made her own toy in one minute. She was sure that the children could make one, too.

A week before the meeting, Lily and her teacher, Mr. Park, asked a group of younger children to try the old instructions. Most of them stopped at the second step, even though they could read all the words. The sheet said to fold the paper, but it did not show which edge should go over which. Some children tried the wrong way and had to start over. Lily had made the toy many times, so she had not noticed ① this difficulty. Mr. Park asked her to listen to the children before explaining the answer.

The club made four new sets of instructions. They invited ten new children to try each set on another day. Their goal was to have at least eight of the ten children finish the toy by themselves. They also hoped that each set would take less than three minutes on average. Only ② two sets of instructions met both goals. Lily chose the set with pictures of hands, because it did not need a screen or batteries. The club put that set beside each pile of materials on the day of the meeting.

One child at the meeting finished and then asked whether she could use wider paper to make a bigger toy. Lily did not know the answer, but the child had time to try it herself. Soon several children were comparing toys of different sizes. Lily had wanted to teach them the right steps. After watching their experiments, she saw another purpose: when everyone can start, more people can find their own questions and try to answer them.`,
 table:{headers:["記号","Instructions","Children who finished","Average time"],rows:[["A","Color photos","7","2 min"],["B","Short video","9","2 min"],["C","Pictures of hands","8","2.5 min"],["D","Longer text","8","4 min"]]},
 english:["Who asked Lily to listen to the children first?","Mr. Park did.",["Mr. Park が答えになっている。","3語以上の意味の通る英文。"],"第2段落の最後に書いてある。"],
 japanese:["指示には紙を折るとあっても、どちらの端をどちらの上に重ねるかが示されず、子どもたちが2番目の手順で迷ったこと。",["紙を折る2番目の手順（1点）","端の向きが示されない（1点）","子どもが進めなかった（1点）"],"読めなかったのではなく、具体的な折り方が分からなかった。"],
 chart:[[1,2],"8人以上が完成し、平均3分未満を満たすのはBとC。"],
 read:[["The club had used its old instructions for years.","Lily noticed the problem even before the children tried the old instructions.","The club tested the four new sets with one child.","Lily chose a set that needed a screen.","A child wanted to try making a larger paper toy.","The children never compared their toys."],[0,4],"第1段落の years と、最後の段落の wider paper / bigger toy が根拠。"],
 opinion:["How would you help a new student learn a school rule? — I would …","show how we follow the rule at school.",["新入生に学校のきまりを伝える方法である（1点）","I would の直後に原形を置く（1点）","5語以上（1点）"],"Explain, show, give などから具体的な行動を述べる。"]
},{
 scene:"交流会の係として、新しい活動のやり方をどう知らせるか、先生に答えます。",
 prompt:"Which will you use first: pictures, a short video, or a live example?",
 starters:["I will use pictures first.","I will use a short video first.","I will use a live example first."],
 model:"Pictures are useful because everyone can look at them at their own speed. We can put one next to each table. If someone forgets the next step, they can check the picture without waiting for a teacher."
}),
set("だれもが参加しやすいイベント",[
 ["対話1　空欄 A\nNao: I remember this painting. My dad showed me a picture of it.\nLuis: [ A ]\nNao: No, it’s my first time seeing the real one.",["Have you seen it here before?","Did your dad show you a picture?","Does your dad own a camera?","Is this your first time seeing it?"],0,"No と答えて初めて本物を見たと言うため、以前ここで見たかという質問。"],
 ["対話2　空欄 B\nSara: Two trains go to the park. Which one should we take?\nYuto: [ B ]\nSara: Good. That gives us ten minutes to buy our tickets.",["We bought our tickets ten minutes ago.","The train from the park is full.","Let's take the one that leaves in ten minutes.","We missed both trains."],2,"切符を用意する10分があるのは、10分後に出る便を選んだから。"],
 ["対話3　空欄 C\nNao: The children’s race starts at nine. But the ground is very wet.\nLena: [ C ]\nNao: I'll check. The club often posts changes there.\nLena: Great. Please tell me [ D ].\nNao: Sure. I’ll send you the new time if there is one.",["I ran faster today than yesterday.","Could you check the club’s notice board?","Did you lend me your running shoes?","There are no other races this year."],1,"there はクラブが変更を掲示する場所。"],
 ["対話3　空欄 D（上の対話）",["who won the race last year","where you bought your shoes","why the children want to run","if they change the starting time"],3,"新しい時刻があれば知らせるという応答につながる。"]
],{
 dialog:`Hana: I’m planning a welcome event at the city gym. Some people told me they don't know anyone on their teams.
Ivan: [空欄]
Hana: Yesterday, after we showed everyone the team list. They asked whether they could talk to their teammates before the first game.
Ivan: How about giving each team a small task to do together before the games?
Hana: ① That ( talk / help / to / players / could ) to one another. What kind of task would work?
Ivan: They could choose a team name or draw a sign. We should allow people to choose how they help.
Hana: Good idea. ② Let's ( find / can / out / each / what ) team needs before we buy anything.
Ivan: I'll visit each group after class. I can show them a few examples if they don't have any ideas.`,
 mail:`Hi Ivan,
I talked to the gym manager. She can open the gym thirty minutes earlier for us. We’ll give each team some paper and pens. They can still decide whether they want to draw a sign or choose a team name. I think people will feel more comfortable if they [　]. Let's ask them on the day which task they chose and how it helped.
Hana`,
 fill:[["Which team won yesterday?","Is the city gym far from school?","Will you play in the last game?","When did they tell you that?"],3,"Yesterday が聞いた時期を答えている。"],
 order:[[["could help players talk"],"could help + 人 + 動詞の原形。後ろの to は talk to に用いる。"],[["find out what each"], "find out what each team needs で、何が必要なのか確かめる。"]],
 links:[
 [["do something together before they compete","arrive after the first game has ended","are told which sign each team must draw","stay away from new teammates"],0,"試合前にチームで共同作業をすることを提案している。"],
 [["To give teams time to work and talk before the games","To finish before anyone from the teams arrives","To make every team draw the same sign","To clean the gym after the games"],0,"30分早く開け、紙とペンを渡して、チームの作業時間をつくる。"]],
 finish:"ジムを早く開けてもらう目的として最も適当なものを選びなさい。"
},{
 title:"The Exchange Fair",
 text:`In April, a group of students in Kasumi’s town planned a fair where guests could bring books and puzzles to trade with other people. At a smaller fair the year before, some guests had walked around holding the things they wanted to trade. They only talked to friends because there were no signs showing where to put things. Ms. Allen, who ran the community center, asked Kasumi to find a way to make the fair easier for new guests.

Kasumi thought guests should place everything on one long table. On a practice day, she asked her friends to set up the table and let several guests try using it. The books and puzzles were placed together. One child who wanted a short book had to look through many puzzle boxes before finding one. Kasumi wrote down ① what happened to the child. She wanted people to see what kind of things were available as soon as they arrived, without having to check every item.

The group tested four arrangements the next week. They gave each guest two small jobs. One job was to find a short book within two minutes. The other was to take a puzzle box to the open area without walking down a narrow path. The plan would pass if at least seven guests could find the right book on time and if guests could carry the box along a wide path. Only ② two arrangements passed. Kasumi asked a guest using a wheelchair to choose between them after testing the paths together. The guest picked the one with books and puzzles on different sides of the room.

On the day of the fair, Kasumi saw many guests walking straight to the things that interested them. Two people who had just met started a puzzle together in the open area. The team decided to give each visitor a paper card to share ideas for the next fair. Kasumi had originally thought that the job was to move tables and chairs, but she learned something else. If she learned how people actually used the room, she could help them spend more time meeting each other.`,
 table:{headers:["記号","Arrangement","Found the book in time","Wide path to open area"],rows:[["A","One mixed table","5","Yes"],["B","Separate sides","8","Yes"],["C","Labeled groups on the same side","7","Yes"],["D","Tables close together","9","No"]]},
 english:["Who asked Kasumi to make the fair easier for new guests?","Ms. Allen did.",["Ms. Allen が答えになっている。","3語以上の英語で意味が通る。"],"第1段落最後の Ms. Allen ... asked が根拠。"],
 japanese:["短い本を探していた子が、短い本を見つけるまでに多くのパズル箱の中や間を調べなければならなかったこと。",["探していたのは短い本（1点）","本とパズルが一緒に置かれていた（1点）","多くのパズル箱を確認してやっと見つけた（1点）"],"①の前の One child の行動に注目する。"],
 chart:[[1,2],"7人以上が時間内に見つけ、かつ通路が広いのはBとC。"],
 read:[["At the first small fair everyone found a place to put books easily.","Kasumi first wanted to use one long table.","All four arrangements passed both tests.","No visitor helped the team choose between the final arrangements.","Two people who had just met started a puzzle together.","The team decided not to collect ideas from guests."],[1,4],"第2段落の最初と、最後の段落の puzzle together が根拠。"],
 opinion:["What could help new visitors join a school event? — I think …","a clear sign would help new visitors.",["初参加の人に役立つ提案である（1点）","I think に続いて文をつくる（1点）","5語以上（1点）"],"I think の後に主語・動詞を置き、何が役立つか述べる。"]
},{
 scene:"地域の交流イベントで、初めて来た人が他の人と話しやすくなる活動を一つ提案します。",
 prompt:"Which activity will you suggest: a simple game, a small team task, or a short tour?",
 starters:["I will suggest a simple game.","I will suggest a small team task.","I will suggest a short tour."],
 model:"A small team task will give people a reason to talk to each other. They can work together to make a welcome sign. Even someone who is shy can help by drawing a picture or choosing a color."
})
];
})();
