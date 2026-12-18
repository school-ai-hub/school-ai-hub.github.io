(() => {
"use strict";
const make=(title,a,b,grammar,order,write,qa,qb)=>({
 title,reading:{
 11:{title:"問12〜16の英文："+a[0],text:a[1]},
 16:{title:"問17〜20の英文："+b[0],text:b[1]}
 },
 q:[...grammar.map(x=>[...x,"文法"]),...order.map(x=>[x[0],null,x[1],x[2],"語句整序"]),...write.map(x=>[x[0],null,x[1],x[2],"英作文"]),...qa.map(x=>[...x,"長文読解"]),...qb.map(x=>[...x,"長文読解"])]
});
window.ET_KINDAI_7_10=[
make("第7回｜直す工夫と小さな工作",["A Tool for the Right Job",`When Saki joined a Saturday class at a small car workshop, she expected to spend the morning using new machines. Instead, her teacher, Ms. Diaz, showed the class a model with a wheel that shook as it turned. “A bigger tool doesn’t always make a better repair,” she said.

Saki wanted to change the wheel at once. Her partner, Jun, put a pencil mark on the wheel and turned it slowly. He noticed that the wheel moved to one side each time the mark reached the same place. They removed the wheel and found a small piece of dirt where it touched the model. After cleaning that spot, they put the same wheel back, and it turned smoothly.

Later, another group had a similar problem. This time there was no dirt. A part was bent and had to be replaced. Saki and Jun did not simply tell them to clean it. They showed them how to make a mark and watch the wheel first.

On the way home, Saki wrote three words in her notebook: watch, test, repair. At first she had thought that the last word was the important one. Now she thought the first two could save both time and materials.`],["From a Heavy Box to a Useful Case",`A group of students at Hill School wanted to carry brushes to their art room without damaging the soft tips. They made wooden cases in class. The first case protected the brushes, but it was too heavy for the smallest students to carry. Taking away the top made it lighter, but then the brushes fell out when someone walked up the stairs.

Liam suggested using strong cloth instead of wood. The group made a case that could be rolled up. They asked students to try it for three days. The brushes did not fall out, but after painting class some were still wet. When the cloth was rolled tightly, the wet brushes touched one another, and their tips changed shape.

A teacher showed the group a coat with a row of small pockets inside. The students added separate pockets to the cloth and made a strap so the case could hang open to dry. Students could roll it up only after all the brushes were dry.

At the next art class, the group left both the old and new cases on a table. Visitors were allowed to try carrying them and explain which changes mattered most. The group wanted to find out not only whether the case worked, but also whether someone else could use it without help.`],[
["If the wheel (　) freely, check it before you ride.",["isn’t turn","doesn’t turn","didn’t turn","hasn’t turning"],1,"一般的な条件では if 節を現在形にする。"],
["The boy (　) fixed this chair is my cousin.",["where","whose","what","who"],3,"関係代名詞が人を先行詞とし、主語になる。"],
["This box is (　) than the one on the desk.",["heavier","heaviest","as heavy","more heavier"],0,"than の前は比較級 heavier。"],
["We have waited here (　) twenty minutes.",["since","at","for","by"],2,"時間の長さには for を使う。"],
["The sign (　) by two members of the club yesterday.",["makes","was making","was made","has made"],2,"昨日作られた、は過去の受け身。"]
],[
["『どの道具を使えばよいか教えてください』 (tool / me / to / which / tell / use / please)",["please tell me which tool to use","tell me which tool to use please","Tell me, please, which tool to use"],"which tool to use は「どの道具を使えばよいか」。please は文頭・文末や、Tell me のあとにも置ける。"],
["『私は彼が鍵を探すのを手伝いました』 (find / him / helped / key / I / the)",["i helped him find the key"],"help + 人 + 動詞の原形。"],
["『これは父が昨日直した椅子です』 (fixed / this / yesterday / the / father / is / my / chair)",["this is the chair my father fixed yesterday"],"目的格の関係代名詞を省いた文。"],
["『私が帰ったとき、弟は机を作っていました』 (making / when / desk / my / got / home / I / a / brother / was)",["my brother was making a desk when i got home","when i got home my brother was making a desk"],"was making は過去のある時点で進行中。"]
],[
["『私はまだその機械を使ったことがありません』never を用いて。",["i have never used that machine","i've never used that machine","i have never used the machine","i've never used the machine"],"経験は have never + 過去分詞。"],
["『この箱はその箱ほど重くありません』as を2回用いて。",["this box is not as heavy as that one","this box isn't as heavy as that one","this box is not as heavy as that box","this box isn't as heavy as that box"],"not as + 形容詞 + as で程度を比較する。"]
],[
["What did Saki expect before the class?",["She would clean the floor.","She would change a real wheel.","She would work with new machines.","She would work alone."],2,"冒頭の expected ... using new machines。"],
["Why did Jun mark the wheel?",["To see when it moved sideways.","To find out its price.","To make it look newer.","To show its correct color."],0,"印が同じ位置に来るたびに動きが変わることを確認した。"],
["What made the wheel turn smoothly?",["A stronger machine.","A new wheel.","A different model.","Cleaning the place where the wheel touched the model."],3,"汚れを取り除いて同じ車輪を戻した。"],
["How was the second group’s problem different?",["Their wheel did not turn at all.","One part was bent.","There was more dirt than before.","They had no way to watch the wheel."],1,"二組目は汚れでなく部品の曲がりが原因。"],
["Which best matches what Saki learned?",["Always change the wheel first.","A tool is useful only if it is new.","Looking for the cause can prevent unnecessary work.","Write nothing until everything is repaired."],2,"watch と test が時間・材料の節約につながる。"]
],[
["Why was the case without a top not suitable?",["It was too hard to roll.","Some brushes fell out on the stairs.","The wood became wet.","The students could not open it."],1,"ふたを取ると階段で筆が落ちた。"],
["What was the problem after the group tried the cloth case?",["No one could carry it.","The straps were too short.","It could not hold even one brush.","Some wet brushes touched and changed shape."],3,"布に替えても湿った筆同士が触れた。"],
["How did a coat help the students?",["Its pockets gave them an idea for keeping brushes apart.","They cut up the coat to make brushes.","They decided to paint coats instead.","It showed that a case should be made of wood."],0,"コートの内側に並んだポケットが発想のもと。"],
["What did the final visitors help check?",["Which brushes cost less.","Who bought the old case.","Whether people could use the new case on their own.","How long an art class lasted."],2,"作った人の助けなしでも使えるかを調べた。"]
]),
make("第8回｜まちの音を地図にする",["A Map You Can Listen To",`At the start of a school project, Leon put a red mark on every place where he heard a loud sound. He expected busy roads to have the most marks. His friend Mei suggested adding blue marks for sounds that people liked. Leon thought the map would be confusing, but he agreed to ask people at several places.

Outside a shop, one visitor liked the sound of bicycles passing because it reminded her of her old street. A man sitting near a station did not like a bell that rang often, even though each ring was short. In the town square, a gardener liked the sound of people talking in the morning, but found the same sound tiring late in the afternoon. The students realized that a sound could not always be called good or bad.

They made a new map. For each place, they wrote what the sound was, when they heard it, and what different people said. The students also wrote their own opinions on separate cards so that the cards would not hide any other views.

When they showed the map in class, one student wanted to keep all the places quiet. Another wanted to listen to the town before changing anything. Leon was proud that both students used the map to explain their ideas.`],["Quiet Time at the Market",`Every Saturday morning, Ava helped her uncle sell fruit at a small outdoor market. There was usually music near the entrance. Some visitors liked it because it made the market feel lively. Others said it was difficult to ask questions when the music played at the same time as the sellers called out.

The market manager decided to try a “quiet half hour.” During the first half hour of one morning, the music stopped. This time was chosen because most sellers were ready, but the market was not yet crowded. Ava thought the change would make the market empty. Instead, a few people arrived early so that they could talk with sellers. A visitor told Ava that she was happy to ask about a fruit that she had never seen before.

After a month, the manager checked the results. On some Saturdays, few people came early because of rain. He did not count those days when comparing the numbers. On dry days, the number of early visitors was a little higher than it had been before the change. Still, the manager did not make a rule for every hour. He kept the early time quiet and invited visitors to give their opinions again before winter.`],[
["「次のバスがいつ来るのか知りたいです。」 I want to know (　) the next bus arrives.",["that","what","when","which"],2,"到着する時刻を聞く間接疑問。"],
["Have you ever (　) the sound of a fox?",["heard","hear","hearing","hears"],0,"have + 過去分詞で経験を表す。"],
["「音楽が大きすぎたので、ガイドの声が聞こえませんでした。」 We couldn’t hear the guide (　) the music was too loud.",["before","unless","though","because"],3,"音楽が大きすぎたことが理由。"],
["The park (　) by many families every weekend.",["visit","is visited","has visiting","visited"],1,"公園は訪れる側でなく訪れられる側。"],
["This is the best place (　) the school band.",["hearing","hear","heard","to hear"],3,"to hear が place の用途を説明する。"]
],[
["『私は彼がどこに住んでいるか知っています』 (he / I / lives / where / know)",["i know where he lives"],"間接疑問では主語 he を動詞より前に置く。"],
["『私の家は駅から遠くありません』 (is / my / from / house / the / far / not / station)",["my house is not far from the station"],"be far from を使う。"],
["『駅で待っている男の人を見てください』 (man / at / the / look / the / waiting / station / at)",["look at the man waiting at the station"],"waiting at the station が man を修飾。"],
["『音が小さかったので、私たちはそれを聞き取れませんでした』 (quiet / because / we / was / hear / it / not / could / it)",["we could not hear it because it was quiet","because it was quiet we could not hear it"],"could not + 原形で、because は理由を示す。"]
],[
["『どうして昨日早く出たのですか』Why と leave を使う。",["why did you leave early yesterday","why did you leave early yesterday?"],"過去の疑問文は did + 主語 + 原形。"],
["『私にその写真を見せてくれませんか』Could you で始め、me と picture を使う。",["could you show me the picture","could you show me that picture","could you show the picture to me","could you show that picture to me"],"show + 人 + 物、または show + 物 + to + 人。"]
],[
["What did a red mark show on Leon’s first map?",["A nice sound.","A place with a loud sound.","A shop that was closed.","A place where people felt tired."],1,"最初は大きい音を聞いた場所に赤をつけた。"],
["What do we learn about the gardener?",["He disliked every sound in the square.","He only worked at a station.","His feelings about talking in the square changed with the time of day.","He wanted the students to remove the blue marks."],2,"朝の話し声は好きでも、午後は疲れると述べた。"],
["Why did the students put their opinions on separate cards?",["To keep different people’s views easy to see.","To give fewer people a chance to speak.","To make the map lighter.","To hide when the sounds were heard."],0,"自分たちの意見が他の意見を隠さないようにした。"],
["What did Leon like about the class discussion?",["The two students agreed to remove every sound.","The map was never used.","The class asked only one question.","People used the same map to explain different ideas."],3,"最後に、意見の異なる二人がどちらも地図を使った。"],
["Which would best improve the map?",["Erase all the opinions in one day.","Add observations at different times and from more people.","Mark only roads whether or not they are loud.","Leave out the time of each sound."],1,"音と評価は時刻や聞き手によって異なるため。"]
],[
["Why did the manager try a quiet period?",["To close some fruit shops.","To make it easier for visitors to talk with sellers.","To play new songs earlier.","To keep sellers from coming."],1,"音楽と呼び声が重なり、質問しにくいという意見があった。"],
["How did the quiet period change some people’s visits?",["They came early to talk with sellers.","They stopped buying all fruit.","They only came when it rained.","They went to the market after it closed."],0,"売り手と会話がしやすい早めの時間を選んだ。"],
["Why were rainy days not used in the comparison?",["The market never opened in the rain.","The manager had forgotten those dates.","Rain could itself reduce the number of early visitors.","Music was louder on dry days."],2,"雨という別の条件で人数が変わるため。"],
["What did the manager decide after a month?",["To stop the trial at once.","To play music at every hour.","To make the market quiet all day.","To keep the early period quiet and ask again later."],3,"早い時間を静かに保ち、冬の前にまた意見を聞くことにした。"]
]),
make("第9回｜食べ物を大切にする",["Why the Bread Stayed on the Shelf",`Every Friday, Hana helped her grandfather at his bread shop after school. She noticed that several rolls were still on the shelf at closing time. Her grandfather said it was difficult to know how many people would buy bread after work. He wanted everyone to find something they could buy, but he did not want good food to be thrown away.

Hana first suggested making fewer rolls every day. Her grandfather agreed to try, but on the first rainy Friday, several customers came just after the bus arrived. They found no rolls left. Then Hana decided to look at the shop's sales notes. She saw that some rolls were more popular on Fridays than on other days. Sun or rain alone did not explain the differences.

The next month, the shop began to take orders for the last hour. Customers could call by three o’clock and collect the rolls later. The shop still kept some bread on the shelf for people who had not ordered it. Hana kept track of the bread that was left. There was less waste, and most late visitors could still buy bread. She learned that solving a problem can mean keeping two goals in mind, rather than making one number as small as possible.`],["Learning from Leftovers",`In the spring, students in Class 2 helped plan a lunch event in their school hall. They wanted visitors to try dishes made by the school cooking club. At the last event there had been too much rice at the end of lunch, but there had not been enough soup. This time the club decided to offer small first servings and let people return for more.

The students did not know whether people would enjoy being served in this way. Two volunteers stood near the door and wrote down when lines became long. They found that the longest line was not at the soup table. It was at the rice table, because students had to wait for clean bowls. The cooks had brought enough rice, but they had forgotten to bring enough bowls to use during the busiest ten minutes.

The next day the group wrote a plan for the following event. They wrote that offering small servings may prevent waste, but that visitors need to know they can ask for more. They also decided to place extra bowls near the table before lunch began. One of the volunteers explained, “If we only look at what is left, we will miss what happened while people were eating.”`],[
["There (　) fewer rolls on the shelf today than yesterday.",["is","are","has","been"],1,"複数の rolls を受ける。"],
["Ken asked me (　) some soup to the table.",["bringing","brought","to bring","bring"],2,"ask + 人 + to 不定詞。"],
["I didn't know (　) to make bread until I joined the class.",["how","what","whose","who"],0,"how to + 原形で方法を表す。"],
["The bread (　) this morning is ready to sell.",["making","make","makes","made"],3,"made this morning が bread を後ろから修飾する。"],
["Would you like (　) one more piece of cake?",["to have","have","having","had"],0,"Would you like to …? で希望をたずねる。"]
],[
["『食べたいだけご飯を取ってください』 (want / take / you / as / rice / as / much)",["take as much rice as you want"],"as much + 数えられない名詞 + as。"],
["『私はまだ宿題を終えていません』 (finished / not / yet / have / my / I / homework)",["i have not finished my homework yet","i have not yet finished my homework"],"haven't finished … yet は未完了。yet は過去分詞の前にも置ける。"],
["『あなたが作ったスープはとてもおいしい』 (very / the / made / good / is / soup / you)",["the soup you made is very good"],"the soup を you made が後ろから説明。"],
["『店が何時に閉まるか知っていますか』 (closes / time / do / the / what / know / you / shop)",["do you know what time the shop closes","do you know what time the shop closes?"],"what time に続くのは主語 + 動詞。"]
],[
["『私はその肉を食べるための皿が必要です』a plate、eat、on を用い、不定詞で用途を示す。",["i need a plate to eat the meat on","i need a plate to eat that meat on"],"皿の上で食べるので on を残す。"],
["『この箱には牛乳がまったく入っていません』no と there を使う。",["there is no milk in this box"],"There is no + 数えられない名詞。"]
],[
["What two goals did Hana’s grandfather have?",["Use more flour and sell cheaper bread.","Close earlier and take more holidays.","Have bread for customers and waste as little as possible.","Sell bread only to people who called first."],2,"客が必要な分を買え、食べ物を捨てずに済むこと。"],
["What happened on the first Friday of the trial?",["Some people found that all the rolls were gone.","Everyone ordered bread by three o’clock.","The bus did not arrive because of rain.","The shop sold more rolls before lunch."],0,"数を減らした結果、バスの後に来た人が買えなかった。"],
["What did Hana find by checking the sales notes?",["The shop was always busier on sunny days.","The last customers never bought rolls.","The bread always sold before work ended.","Some rolls were more popular on Fridays."],3,"金曜日の売れ筋の違いが分かった。"],
["What could a customer do during the new trial?",["Buy only the bread that was available yesterday.","Call by three o’clock to order rolls for later.","Collect any order after the shop had closed.","Order only on rainy days."],1,"3時までに電話して後で受け取れる。"],
["What is Hana’s main lesson?",["A good plan can reduce waste and still serve late visitors.","A good shop should never rely on sales notes.","Making less bread is the only way to reduce waste.","Rain tells a shop exactly how much bread to bake."],0,"廃棄と品切れの両方を考えた予約方法。"]
],[
["How did the club change the way it served food?",["It asked people to bring rice from home.","It offered a small amount at first and allowed more later.","It served only soup to avoid waste.","It put all food on one plate before visitors arrived."],1,"small first servings と return for more。"],
["Why did the longest line form at the rice table?",["The rice needed to cook for ten more minutes.","Too few people were allowed in the hall.","The soup table was not open yet.","People had to wait for clean bowls."],3,"米は足りたが器が足りなかった。"],
["What did the students plan to do before the next lunch?",["Prepare extra bowls near the table.","Remove the rice table.","Give each visitor a larger first serving.","Move the event outside."],0,"始まる前に予備の器を近くに置く。"],
["What is the volunteer’s point in the last sentence?",["Only the amount of soup is worth recording.","The table with the longest line always has the most waste.","It is important to watch the event as well as count what remains.","Visitors should report everything they eat."],2,"残った量だけでなく提供中の様子も観察する。"]
]),
make("第10回｜多言語でつながる学校行事",["The First-Day Guide",`On the day of an open school event, Min and her friends stood at the entrance to welcome visitors. They had made a booklet in Japanese, English, and two other languages. The booklet looked useful, but several visitors read only the first page. They still asked where to leave their umbrellas. Each answer was inside the booklet, but it was on a different page for each language.

Min offered to print four separate booklets. Her friend Kei suggested a simpler test first. They put signs by the door, with one picture and a few words for each separate job: leave an umbrella, pick up a map, and walk to the hall. They kept the original booklet indoors for longer explanations. Then they watched the next group arrive. Most visitors went to the right places, but two still turned toward the gym rather than the hall.

Min remembered that the group could not see the hall from the entrance, so she put up another sign after the first turn. This change helped the next visitors. At the end of the day she wrote a note for next year’s team. It was not enough to translate instructions correctly. The instructions had to be available when people needed them.`],["One Story in Many Voices",`For a school event, Maria’s class wanted to share a story in different languages. At first each group was going to read a full translation, one after the other. The students tried the plan during class. It took longer than expected, and some listeners stopped following the story while they waited for their own language.

One group suggested changing the plan. They would use a large picture for each scene and repeat one important line in several languages. They kept the other sentences short. They also put a small symbol in the corner of each picture to show which characters were speaking. The class practiced the new plan once before a group of younger students.

Afterward, Ms. Mori asked the younger students to put three pictures in story order. Almost everyone put the first and last pictures in the right places. But about half the students missed the middle one. When Maria asked what was confusing, one child said that the two characters in that scene looked too much alike. The class then changed the color of one character's hat and practiced again. Maria had first thought their main problem was language. Now she knew that the design of a picture could also change how much someone understood.`],[
["「ショーのあと、どこで集まるか教えてください。」 Please tell us (　) we should meet after the show.",["who","what","which","where"],3,"会う場所をたずねるので where。"],
["I have a friend (　) family speaks three languages.",["whose","whom","which","what"],0,"friend と family の所有関係には whose。"],
["The visitors looked (　) when they found the correct room.",["happily","happy","more happily","happiness"],1,"look + 形容詞 で「〜に見える」。"],
["「今朝、私は先生にその写真を送りました。」 I sent the picture (　) our teacher this morning.",["with","at","to","from"],2,"send + 物 + to + 相手 の形。"],
["You can use this card (　) you don’t know the word.",["if","before","while to","than"],0,"「その単語を知らなければ」という条件。"]
],[
["『これは私たちが使った地図です』 (is / map / this / used / the / we)",["this is the map we used"],"the map の後ろに we used を置く。"],
["『この写真を壁に貼ってもいいですか』 (I / the / put / may / this / wall / picture / on)",["may i put this picture on the wall","may i put this picture on the wall?"],"許可を求める May I …?。"],
["『これは英語で何と呼ばれていますか』 (called / English / is / this / what / in)",["what is this called in english","what is this called in english?"],"be called で「呼ばれている」。"],
["『彼女は私たちに部屋の場所を教えてくれました』 (she / was / where / the / us / room / told)",["she told us where the room was"],"told us に間接疑問 where the room was を続ける。"]
],[
["『この標識は誰が作りましたか』（made, signを用い、能動態で。）",["who made this sign","who made this sign?"],"who が主語の場合、did を重ねない。"],
["『道に迷ったら、私に声をかけてください』（if, lost, talk to を用いる。）",["if you get lost please talk to me","please talk to me if you get lost","if you are lost please talk to me","please talk to me if you are lost","if you're lost please talk to me","please talk to me if you're lost"],"if 節で条件を置き、please + 原形で依頼する。"]
],[
["What problem did people have with the first booklet?",["The booklet had no information about umbrellas.","It was available only in English.","They did not find the information when they needed it.","The school gave it only to teachers."],2,"答えは冊子にあったが、入口ですぐ探せなかった。"],
["What did Kei suggest before printing new booklets?",["Use simple signs at the entrance.","Close the entrance until noon.","Ask visitors to translate the guide.","Put every visitor's name in the booklet."],0,"絵と短い語を使うサインを試した。"],
["Where was the first booklet kept during the trial?",["Beside each umbrella.","In the gym only.","Outside at the last turn.","Inside, for detailed explanations."],3,"長い説明を知りたい人用に室内に置いた。"],
["Why did Min put a sign after the first turn?",["The entrance map was already missing.","Some visitors still went toward the gym.","The hall had moved to another school.","Visitors asked for a fifth language."],1,"入口からホールが見えず、体育館へ向かう人がいた。"],
["Which follows Min’s advice?",["Remove directions once the words are translated.","Ask everyone to read the entire booklet before arriving.","Put an instruction where a visitor must decide what to do.","Use only long sentences on signs."],2,"行動の判断が必要な場所とタイミングに案内を置く。"]
],[
["Why did the first reading plan not work as expected?",["Each group read a different story.","The class prepared no translation.","It was too short for younger students.","It took too long, and some listeners stopped following."],3,"時間がかかり、自分の言語を待つ間に話を追わなくなる人がいた。"],
["What did the students repeat in different languages?",["One important line.","The name of every character on every page.","Each whole translation.","The directions for leaving the room."],0,"場面ごとに絵を見せ、重要な一行を複数言語で繰り返す。"],
["Why did some students misunderstand the middle picture?",["Nobody had shown the middle picture.","Two characters looked too similar.","The picture was printed upside down.","They could not hear the final line."],1,"子どもが登場人物の見た目が似すぎていると答えた。"],
["What changed Maria’s understanding of the challenge?",["The class learned that translation could replace pictures.","The audience told her that the story was too long to remember.","A detail in a picture affected what the audience understood.","The teacher taught her an entirely new language."],2,"帽子の色を変えるきっかけとなった観察で、絵の設計も大事だと分かった。"]
])
];
})();
