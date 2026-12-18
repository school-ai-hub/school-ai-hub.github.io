(() => {
'use strict';
const g=(p,c,k,w)=>[p,c,k,w,'文法'];
const o=(jp,bank,k,w)=>[`「${jp}」　語句をすべて1回ずつ使う。（${bank}）`,null,k,w,'語句整序'];
const e=(p,k,w)=>[p,null,k,w,'英作文'];
const r=(p,c,k,w)=>[p,c,k,w,'長文読解'];
const reading=(a,x,b,y)=>({11:{title:'問12〜16の英文：'+a,text:x},16:{title:'問17〜20の英文：'+b,text:y}});
window.ET_KINDAI_3_6=[
{title:'第3回｜学校新聞と取材',
reading:reading('The Page We Changed',`For the spring issue of their school newspaper, Akari and Miles planned to write about the lunch menu. They asked students to vote for their favorite meal and made a large picture of the results. They expected this picture to fill most of the front page. Then Akari noticed that only students who ate in the main lunch room had voted. Some students ate elsewhere because it was quieter, and others took lunch to a classroom club. The reporters had put their voting box by the wrong door for those students to see it.

Miles wanted to publish the picture without changing it. They had already spent two afternoons drawing it. Akari suggested keeping it but adding a line about who had voted. She then asked four students from different rooms what they liked about lunchtime. Their answers were not only about food. One enjoyed talking with a friend who used to be in her class; another liked having a place to read.

The reporters moved the picture to a smaller place among short comments from the interviews. They did not say that all students liked the same meals or activities. When the teacher read the page, she asked for another copy to share with new students.`,
'From an Editor’s Note',`If you write an interview for Friday's newspaper, ask the person to check any sentence you want to put inside quotation marks. This does not mean that the person can change your whole story. It means we need to get their exact words right. You can show the sentence on a screen or read it back to them. If you cannot contact the person by Wednesday afternoon, do not guess. Use a description of what you observed, or write about something else.

You may use a photo only after choosing a suitable one and getting permission from everyone we can recognize in it. A picture of hands holding a project, without faces or name tags, can sometimes show enough. Photos sent later than Thursday morning will not be used in Friday's issue, even if you have permission.

Bring your finished story to Room 3 by Thursday at four. The editor will check the dates, words and names you give. If you have an idea for the next issue, leave it on the desk near the door. Do not put contact details on that sheet. We do not need them to discuss an idea.`),
q:[
g('The story ___ we read in class was about a young reporter.',['who','whose','what','that'],3,'関係代名詞 that は先行詞 The story を説明し、read の目的語。'),
g('I forgot ___ my key this morning, so I couldn’t open the door.',['to bring','bringing yesterday','bring','brought'],0,'「持ってくるのを忘れた」は forget to bring。'),
g('Emi has ___ lunch already.',['eat','eating','eaten','ate'],2,'現在完了 has の後は過去分詞 eaten。'),
g('This book is ___ than that one.',['easy','easier','easiest','most easy'],1,'easy の標準的な比較級は easier。than と合わせる。'),
g('English ___ in many countries.',['speaks','is speaking','spoke','is spoken'],3,'「話される」の受け身。単数扱いなので is spoken。'),
o('この窓を開けていただけますか。','you / this window / could / open',['Could you open this window?'],'依頼は Could you ＋原形。'),
o('私たちは何時に出発すべきか知りません。','leave / know / what time / we / to / do not',['We do not know what time to leave',"We don't know what time to leave"],'what time to leave が know の内容。'),
o('このかばんは私のものほど大きくありません。','as / mine / this bag / big / is / not / as',['This bag is not as big as mine',"This bag isn't as big as mine"],'not as big as で「〜ほど大きくない」。'),
o('私にはカナダに住んでいる友人がいます。','who / in Canada / have / I / a friend / lives',['I have a friend who lives in Canada'],'who の後ろが friend を説明する。'),
e('「リオは3年間ずっとそのクラブに入っています。」Rio, be, in the club, for three years を使い、現在完了で答えなさい。',['Rio has been in the club for three years','For three years, Rio has been in the club'],'期間 for three years と継続 has been。'),
e('「私は鍵を机の上に置くつもりです。」I will で始め、put the key と on the desk を用いなさい。',['I will put the key on the desk'],'will の後に原形 put、目的語と場所を続ける。'),
r('投票結果に偏りがあった理由はどれか。',['投票箱が一部の生徒に見つかりにくい場所にあった','質問が生徒に難しすぎた','静かな部屋は投票の日に閉まっていた','投票箱が途中で空にされた'],0,'投票箱は主に食堂を利用する生徒の通る扉の近くにあった。'),
r('なぜ Miles は図をそのまま載せたかったか。',['投票数を書き間違えていなかったから','先に教員が了承したから','図を描くのに時間を使っていたから','ほかに新聞の記事がなかったから'],2,'They had already spent two afternoons drawing it が理由。'),
r('Akari が投票結果を扱ううえで提案したことはどれか。',['もう一度全員で投票する','回答者の範囲を書き添える','人気の低い料理の票を省く','食堂を使わない人の票を推定する'],1,'adding a line about who had voted とある。'),
r('取材で分かったことはどれか。',['静かな部屋の生徒は昼食をとらない','料理への感想は4人とも同じだった','ほとんどの生徒が読書をしていた','昼休みの楽しみは食べ物以外にもあった'],3,'友達と話すことや読書の場所も挙げられた。'),
r('最終的な紙面について本文に合うものはどれか。',['図を小さめに扱い、取材した人の声と一緒に載せた','投票結果を最初の計画より大きく載せた','聞き取った意見を図の数字だけに置き換えた','教員の判断で紙面のすべてを作り直した'],0,'第3段落で図を小さめの場所に移し、取材コメントを並べた。'),
r('かぎ括弧に入れる文について、編集者は何を求めているか。',['取材相手に記事の構成を決めてもらう','取材相手に文の言葉が正確か確かめてもらう','原稿の記者名を取材相手に決めてもらう','取材相手だけが見られるページにする'],1,'記事全体の修正ではなく、引用する正確な言葉の確認。'),
r('水曜の午後までに取材相手と連絡が取れない場合、取れる対応はどれか。',['本人が言いそうな言葉を書く','後で確認すると書き添え、そのまま引用する','確認しないまま引用文の長さを短くする','自分が観察したことを説明する'],3,'Use a description of what you observed とある。'),
r('写真について、金曜号に使える可能性があるのはどれか。',['木曜の夕方に届いた集合写真','許可をとっていない人の顔が写る写真','人が特定できず、木曜の朝までに届いた活動の写真','全員の許可はあるが金曜朝に届いた写真'],2,'特定できる人には許可が必要。木曜朝より遅い写真は使えない。'),
r('次の号の記事の案を書くときの指示はどれか。',['連絡先を書かず、入口近くの机に置く','連絡先を添えて木曜4時までに原稿と一緒に提出する','編集者の名前を記入して掲示板に貼る','金曜までに取材相手の許可を得る'],0,'最終段落で案は入口近くの机へ、連絡先は記載不要。')
]},
{title:'第4回｜みんなが参加できるスポーツ',
reading:reading('The Third Way to Pass',`At a sports club open day, Lila and Jun put a basket in the middle of a court. They planned to have teams move a soft ball around a circle before throwing it into the basket. A player could stand or sit. However, when they tried their first rule, the players could only pass the ball through the air. Jun noticed that some people moved back when a ball came quickly toward them. Another player asked if she could roll it instead.

Lila worried that rolling would make the game too easy. She timed a practice round and was surprised. The standing players had to move to get a rolled ball and were often slower than the sitting players. Different passes helped different people, so the club decided that players could pass in the air, roll the ball, or place it on a low table for the next player to take.

At the open day, each team had to try every kind of pass before making a final throw. One team won without anyone throwing the ball very far. Lila had expected to make only a few small changes. Instead, she learned a new game with new ways to play well.`,
'A Message to Saturday Players',`Thank you for signing up for the community sports morning. The activity is in the small hall near the bus stop, not in the large hall next to the pool. Please arrive at nine thirty so the volunteers can show you the rooms. The first activity begins at ten. Anyone who arrives after ten should wait outside the court until a volunteer explains the activity.

You do not have to bring a ball or a racket. We have everything you need for the games. Bring a drink and clean shoes that you can wear inside. You can bring your usual aids if you need them to move or play. There is a quiet room next to the court. Tell a volunteer before you go there so they know when to start the next round.

At the end of the morning, we will ask which instructions were clear and what could be better. You can tell a volunteer, draw an idea, or write it on a card without your name. You do not have to try every game before you can give us a suggestion.`),
q:[
g('I ___ my homework when you called me.',['will do','was doing','am doing','have done'],1,'過去の電話があった時に進行中だったので was doing。'),
g('There are three children ___ soccer in the park.',['playing','played','were playing','play'],0,'現在分詞 playing が three children を後ろから説明する。'),
g('I have never ___ to that museum.',['be','went','was','been'],3,'経験の現在完了には been to。'),
g('The next bus will come ___ twenty minutes.',['during','since','in','for'],2,'未来の「20分後に」は in twenty minutes。'),
g('This question is too difficult for me ___ without help.',['answering','answered','to answer','answer'],2,'too difficult for me to answer で「私には難しすぎて答えられない」。'),
o('私は公園で走ることを楽しみます。','enjoy / in the park / running / I',['I enjoy running in the park'],'enjoy の目的語は動名詞 running。'),
o('あなたはこの箱がどれくらい重いか知っていますか。','how heavy / is / this box / do / know / you',['Do you know how heavy this box is?'],'間接疑問の中は this box is の語順。'),
o('このチームは、ほかのどのチームよりも速く走りました。','ran / than / any other team / faster / this team',['This team ran faster than any other team'],'比較級 faster と than any other team。'),
o('昼休みに彼は私にその写真を見せました。','he / me / at lunchtime / the photo / showed',['At lunchtime, he showed me the photo','He showed me the photo at lunchtime'],'showed＋相手＋もの。時を表す at lunchtime は前後どちらでもよい。'),
e('「この机は私の父によって作られました。」This desk で始め、make, by my father を使い、過去の受け身で書きなさい。',['This desk was made by my father'],'過去の受け身 was made。'),
e('「あなたは早起きする必要はありません。」You で始め、do not have to と get up early を使いなさい。',['You do not have to get up early',"You don't have to get up early"],'do not have to は「する必要はない」。'),
r('最初のルールで起きた問題はどれか。',['投げる方向で毎回言い争いになった','座る場所が足りなかった','速く飛んでくる球をよける人がいた','試合中にボールを見失った'],2,'Some people moved back when a ball came quickly toward them.'),
r('転がす練習の結果、Lila は何に驚いたか。',['練習をした誰も球を受け取れなかった','球を転がす方法は全員にとって簡単だった','転がすときも座ったままの人の方が遅かった','立っている人は転がる球に対して必ずしも速く動けなかった'],3,'立っている人は取りに動く必要があり、座っている人より遅い場合があった。'),
r('採用された三つ目のパス方法はどれか。',['低い台に球を置いて次の人に取ってもらう','壁に球を当てて次の人に渡す','球を一度かごに入れて渡す','長い棒で球を押して次の人に渡す'],0,'place it on a low table が三つ目。'),
r('当日、最終のシュートの前に必要だったことはどれか。',['立ってから球を受け取る','すべてのパスの種類を試す','毎回違うかごを使う','かごをチームで移動させる'],1,'try every kind of pass before making a final throw。'),
r('Lila の考えの変化を最もよく表すものはどれか。',['ルールを戻したため、最も遠く投げた人が勝った','方法を変えても、勝つ理由は最初と同じだった','方法を増やすうちに、もともと想定しなかった活躍の仕方が生まれた','勝ち負けをなくすことだけが成功だと分かった'],2,'最後の段落で、少し直すと思っていたが新しい活躍の仕方を発見した。'),
r('10時15分に着いた場合、どうすればよいか。',['コート外で説明を待つ','プール横の大きなホールへ行く','すぐ班に加わる','片付けまで静かな部屋で待つ'],0,'10時を過ぎたら、説明を受けるまでコートの外で待つ。'),
r('持ってくるよう全員に求めているものはどれか。',['競技用の球とラケット','補助用具と記名カード','予備のラケットと飲み物','飲み物と室内で履けるきれいな靴'],3,'bring a drink and clean shoes。競技の道具は主催者が用意する。'),
r('静かな部屋を使う際に伝えるのはなぜか。',['利用料を払うため','次の試合の開始を調整するため','室内履きを共有するため','昼食を予約するため'],1,'so they know when to start the next round と説明されている。'),
r('改善案について案内が示すことはどれか。',['全てのゲームに参加した人だけが言える','名前を書いた文章しか受け付けない','ことばでも絵でも伝えられる','カードだけで、口頭は禁止されている'],2,'話す・描く・無記名カードで書く選択肢がある。')
]},
{title:'第5回｜小川を守る工夫',
reading:reading('After the Rain',`Tom noticed that the water under the school footbridge looked brown after several days of rain. His science group wanted to find out whether this was true of the whole stream. The next day, they went to three bridges with their teacher. From each bridge, the teacher used a cup on a long line to collect a little water. The group looked at the cups in front of the same white card.

The water from the bridge nearest the school was the darkest. Further up the stream, near a small forest, the water looked much clearer. At the third bridge there was a field with very little grass along the bank. They saw brown water flowing off the field into the stream. The students thought the rain had carried soil into the water. Their teacher said that one morning of work could not show what happened every time.

The group returned after a week without rain and repeated the test at the same places. All three cups now looked clear. They made a report that included the two dates and the weather, but did not say the field was always the cause. They planned to repeat their work after the next heavy rain.`,
'Notes for Stream Watch',`Our neighborhood group will meet near the east footbridge this Sunday. Volunteers will work in pairs on the path, not in the stream. Please wear shoes you can walk in on soft ground. We have gloves, bags, and pencils for everyone. You should bring water to drink. If there has been heavy rain, we will send a message at eight in the morning to say whether the meeting will happen.

On the path, one person will carry a bag. The other will mark on a map where the pair found each piece of litter. If you see a large object or anything sharp, leave it where it is and tell an adult. Do not try to move it yourself, even if you are wearing gloves.

At eleven thirty, each pair will return to the meeting point. We will use the maps to see where to put signs next month. The group has only two signs, so we may not choose the places with the most pieces of litter. For example, we might choose a place where a sign is easy to see from both directions.`),
q:[
g('「激しい雨が降っていたので、私たちは家にいました。」 We stayed at home ___ it was raining hard.',['because','before','although','until'],0,'外出せず家にいた理由を導く because。'),
g('___ of the two notebooks is yours?',['Whose','Who','Where','Which'],3,'二つのうちどちらかを尋ねる Which。'),
g('My uncle has taught science ___ 2019.',['for','since','during','at'],1,'2019年は起点なので since。'),
g('There ___ a lot of people at the station yesterday.',['is','was','were','are'],2,'過去を表す yesterday と複数 people に合わせて were。'),
g('The red bike is one of the ___ bikes in this shop.',['light','lighter','more light','lightest'],3,'one of the＋最上級＋複数名詞で「最も〜な…の一つ」。'),
o('川で何を見つけましたか。','find / you / in the river / what / did',['What did you find in the river?'],'疑問詞 What で始め、did you find の順。'),
o('水が澄んでいるとき、私たちは水の中の石を見ることができます。','we / the stones in the water / when the water is clear / see / can',['We can see the stones in the water when the water is clear','When the water is clear, we can see the stones in the water'],'can の後は原形 see。when のかたまりは文頭・文末とも可能。'),
o('私が開け方を教えましょう。','you / I / it / how / will / to / show / open',['I will show you how to open it',"I'll show you how to open it"],'show＋人＋how to open it。'),
o('私たちが昨日見た犬は白かったです。','we / the dog / white / saw yesterday / that / was',['The dog that we saw yesterday was white'],'that we saw yesterday が犬を説明。文の主な動詞は was。'),
e('「明日晴れれば、私たちはそこでテニスをします。」If it is sunny tomorrow で書き始め、we will, play tennis, there を使いなさい。',['If it is sunny tomorrow, we will play tennis there',"If it's sunny tomorrow, we'll play tennis there","If it is sunny tomorrow, we'll play tennis there","If it's sunny tomorrow, we will play tennis there"],'条件の if 節は現在形、主節は will＋原形。'),
e('「あなたはもうその川を見ましたか。」Have you で書き始め、see, the river, yet を使いなさい。',['Have you seen the river yet?','Have you yet seen the river?'],'現在完了の疑問文。see の過去分詞は seen。'),
r('採取した水を同じ白いカードの前で見た利点はどれか。',['白い紙で水を濾過できた','水の色を同じ背景で見比べられた','雨が降る前に水を測れた','水の温度を測れた'],1,'同じ白い背景にそろえることが色の比較になる。'),
r('森に近い地点の水は、学校に近い地点と比べてどう見えたか。',['同じくらい濁っていた','量は多かったが色は同じだった','もっと澄んでいた','さらに濃い茶色だった'],2,'near a small forest, the water looked much clearer。'),
r('学校近くの水の色について、その時点で考えたことはどれか。',['雨水が畑から土を運んだのかもしれない','森の葉が毎回色を変えたと断定した','橋に塗った色が原因と分かった','1回目から原因は特定できないため何も考えなかった'],0,'畑から茶色い水が流れ込むのを見て、雨が土を運んだと考えた。'),
r('2回の観察から作った報告に合うものはどれか。',['畑は必ず原因だと書いた','晴天が続くと3地点とも水が暗くなったと書いた','採水の時刻と水温だけを書いた','二つの日付と天気を含め、断定はしなかった'],3,'included the two dates and the weather, but did not say the field was always the cause。'),
r('次の調査計画はどれか。',['橋ではなく全ての畑で水を集める','大雨のあとにもう一度同様の調査をする','森を切り開いて水を採る','晴れた日だけを選ぶ'],1,'returned after dry weather に続き、次は after the next heavy rain とある。'),
r('今朝の雨で活動が不確実な場合、何をすればよいか。',['8時の知らせを確認する','雨でも必ず触って水温を測る','午後に直接集合場所へ行く','全員に雨具を配りに行く'],0,'大雨後は8時に実施するか知らせる。'),
r('片方が袋を持つ間、もう一人は何をするか。',['集合場所に看板を描く','ゴミを全て分類して重さを測る','見つけた場所を地図に記録する','川の中で落とし物を探す'],2,'mark on a map where the pair found each piece。'),
r('先のとがったゴミを見つけた場合、どうするか。',['手袋をすれば自分で拾ってよい','動かさず、大人に知らせる','他のペアの袋に入れる','軍手を買いに行ってから拾う'],1,'leave it where it is and tell an adult。'),
r('看板を置く場所で検討することはどれか。',['雨の予報が出ないこと','道の片側からしか見えないこと','参加者の家に近いこと','両方向から見やすいこと'],3,'ゴミの多さだけでなく、両方向からの見やすさも検討する。')
]},
{title:'第6回｜地域の図書館',
reading:reading('Books in Useful Places',`The library in Suki's town received a box of books from people in the neighborhood. Some were nearly new and others were worn, but all were still useful. The librarian could have placed them all on one shelf under a sign that said “New Books.” Instead, she asked Suki's volunteer group to move some books next to older books on the same subject. She wanted to see which arrangement helped readers find more titles.

Suki put a new picture book about birds next to an older guide to the local park. A father picked up the new book. His child then opened the old guide and saw a drawing of the same bird in it. They borrowed both books. Another visitor looked for new books only, said they were hard to find, and left without borrowing one.

The group asked readers how they looked for books rather than simply counting how many books were borrowed. They found that a few readers began with a topic while others began with books they had not seen before. At the end of the month, they left the books where they were but added a list of new titles by the door, with a shelf number for each.`,
'Preparing for the Story Walk',`We will put eight pages of a short picture book at places along the path behind the library. Start at the west door to get your first page and a map. Then walk clockwise. If a station is busy, you can go to the next one and return later. Each page has a large number, so you can check where it belongs in the story.

On each page, one word will appear in a box. Copy it into the space with the same page number on your map. When you reach the library again, show your finished words to a volunteer. If you are missing a page, do not guess the word. Tell the volunteer which page number is missing. There are copies of every page at the end table.

Please do not take the display pages from the path. Families who would rather read inside can get the whole story at the same end table. The outside walk closes at three, but the indoor table will stay open until four. No library card is necessary for reading at either location; you only need one if you want to borrow another book to take home.`),
q:[
g('Please speak ___ so that everyone can hear you.',['clear','more clear','clearest','clearly'],3,'動詞 speak を修飾する副詞 clearly。'),
g('I don’t know ___ she will come with us.',['whose','whether','which','whom'],1,'whether は「…かどうか」。'),
g('When I was seven, I ___ read this book by myself.',['could','can','will can','have been able to'],0,'過去時点にできたことは could。'),
g('I want something cold ___ after practice.',['drink','drank','to drink','drinking'],2,'to drink が something cold を後ろから説明する。'),
g('A new library ___ next to our school last year.',['builds','was built','is built tomorrow','built'],1,'last year の過去・図書館が建てられた受け身なので was built。'),
o('どの本を買うべきか彼女は私に教えました。','which / me / to / she / book / told / buy',['She told me which book to buy'],'told＋人＋which book to buy。'),
o('今週は先週よりも本を多く読みました。','more books / than last week / I / this week / read',['I read more books this week than last week','This week, I read more books than last week'],'more books と than last week で冊数を比較。'),
o('彼女が英語で書いた手紙を読みました。','the letter / in English / read / she / wrote / I / that',['I read the letter that she wrote in English'],'that she wrote in English が手紙を説明する。'),
o('子どもたちに走らないよう言ってください。','not / tell / run / please / the children / to',['Please tell the children not to run','Tell the children not to run please','Tell the children, please, not to run'],'tell＋人＋not to＋原形。please は文頭・文末だけでなく、途中に挿入する言い方もある。'),
e('「私は一度も海外に行ったことがありません。」I で始め、never, be, abroad を使い、現在完了で書きなさい。',['I have never been abroad',"I've never been abroad"],'経験の現在完了 have been。never は have と been の間。'),
e('「この本を明日返さなくてはなりません。」I で始め、must, return this book, tomorrow の順に使ってください。',['I must return this book tomorrow'],'must に動詞の原形 return を続ける。'),
r('司書が新しい本を話題別にも並べた目的はどれか。',['古い本しか借りられないようにするため','古い本を売る値段を決めるため','読者が本を見つけやすい並べ方を調べるため','寄贈された本の所有者を推定するため'],2,'which arrangement helped readers find more titles を確かめようとした。'),
r('鳥の本の例で実際に起きたことはどれか。',['一緒に並べた新旧2冊を親子がどちらも借りた','子どもは鳥に興味を失った','古い本だけ借りて新しい本を戻した','鳥が絵にないため親子は何も借りなかった'],0,'They borrowed both books。'),
r('本を借りずに帰った人が困っていたことはどれか。',['新しい本はすべて貸出中だった','どの本も高価で買えなかった','本棚の番号が重複していた','新しい本だけを探すと見つけにくかった'],3,'looked for new books only, said they were hard to find。'),
r('来館者の探し方について分かったことはどれか。',['全員が題名を覚えてから来る','話題から選ぶ人と未読の本から選ぶ人がいる','古い本から選ぶ人しかいない','借りた冊数以外の情報は聞けなかった'],1,'began with a topic と began with books they had not seen before。'),
r('最終的にどうしたか。',['元の本を全て外して新しい本の棚を作った','新しい本は全て入口のそばに移した','配置は変えず、棚番号を示す新しい本の一覧を追加した','入口の案内を廃止した'],2,'left the books where they were / added a list with shelf numbers。'),
r('途中の場所が混雑しているとき、どうすることができるか。',['先に次の場所へ行き、あとで戻る','表示ページを外して持っていく','そのページの単語を想像して書く','道を逆回りして最初に戻る必要がある'],0,'go to the next one and return later。'),
r('最後に読むことができなかったページがある場合、何を伝えるか。',['空欄の数だけを記録する','推測した単語を伝える','戻った時刻を知らせる','読めなかったページ番号を伝える'],3,'which page number is missing を伝えれば、最後の机に全ページ分の写しがある。'),
r('午後3時半に到着して物語を読みたいときにできることはどれか。',['閉館時刻まで外のコースに参加する','館内の最後の机で一冊分を読む','地図を受け取り、新しい巡回を始める','池の周りの道を別に回る'],1,'外は3時、館内の机は4時まで。'),
r('図書館カードが必要になるのはどのような場合か。',['外で表示された話を読む場合','館内で同じ話を読む場合','別の本を借りて持ち帰る場合','ボランティアにページ番号を伝える場合'],2,'最後の文の only need one if you want to borrow another book。')
]}
];
})();
