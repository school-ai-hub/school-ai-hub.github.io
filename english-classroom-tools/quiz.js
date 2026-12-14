const byId = id => document.getElementById(id);
const names = ["Words", "Grammar", "Speaking", "Numbers & Dates", "Word Order", "Writing", "Kanji Challenge"];
const values = [10, 20, 30, 40, 50];

// Grammar order follows the 2025–2028 edition of Mitsumura Tosho's
// Here We Go! English Course. Later sets intentionally include earlier learning.
function makeSet(label, note, words, grammar, speaking, numbers, order, writing) {
  const categories = [
    words.map(([ja, en]) => [`What is the English word for 「${ja}」?`, en]),
    grammar,
    speaking,
    numbers,
    order.map(([mixed, answer]) => [`Put the words in order: ${mixed}`, answer]),
    writing.map(([ja, en]) => [`Write this in English: 「${ja}」`, en])
  ];
  if (categories.some(category => category.length !== 5)) throw Error(`Each category needs five questions: ${label}`);
  return {label, note, categories};
}

const grammarSets = [
  [
    makeSet(
      "I am / I like / I can (Unit 1)",
      "Self-introductions with I am, general verbs, and can.",
      [["生徒","student"],["春","spring"],["太鼓","drums"],["日本","Japan"],["好きな","favorite"]],
      [["Complete: I ___ Eri.","am"],["Make it negative: I like winter.","I don't like winter."],["Complete: I can ___ the drums. (play)","play"],["Make it negative: I can swim.","I can't swim."],["Choose the correct sentence: I am from Japan. / I from Japan.","I am from Japan."]],
      [["Say your name.","I'm [name]."],["Say where you are from.","I'm from [place]."],["Say one thing you like.","I like [thing]."],["Say one thing you can do.","I can [verb]."],["Give a three-sentence self-introduction.","I'm [name]. I like [thing]. I can [verb]."]],
      [["Write 7 in English.","seven"],["Write 13 in English.","thirteen"],["Write 20 in English.","twenty"],["Say this date: May 5.","May fifth"],["Say this time: 8:30.","eight thirty / half past eight"]],
      [["am / I / Ken","I am Ken."],["from / I / Japan / am","I am from Japan."],["like / I / music","I like music."],["can / I / swim","I can swim."],["play / can / the guitar / I","I can play the guitar."]],
      [["私は健です。","I am Ken."],["私は福岡出身です。","I am from Fukuoka."],["私は音楽が好きです。","I like music."],["私は泳げます。","I can swim."],["私は納豆が好きではありません。","I don't like natto."]]
    ),
    makeSet(
      "Are you? / Do you? / Can you? (Unit 2)",
      "Yes–no questions with be, general verbs, and can.",
      [["部活動","club"],["楽器","instrument"],["読む","read"],["新しい","new"],["放課後","after school"]],
      [["Complete: ___ you a new student?","Are"],["Complete: ___ you play tennis?","Do"],["Complete with can: ___ you read it?","Can"],["Answer: Are you a student?","Yes, I am. / No, I'm not."],["Answer negatively: Do you play the piano?","No, I don't."]],
      [["Ask if someone is a new student.","Are you a new student?"],["Ask if someone plays an instrument.","Do you play an instrument?"],["Ask if someone can swim.","Can you swim?"],["Ask what sport someone likes.","What sport do you like?"],["Ask two questions about a classmate's interests.","Do you like [thing]? Can you [verb]?"]],
      [["Write 28 in English.","twenty-eight"],["Write 40 in English.","forty"],["Say this date: June 12.","June twelfth"],["Say this time: 7:15.","seven fifteen"],["Write the day after Monday.","Tuesday"]],
      [["you / are / new / a / student","Are you a new student?"],["play / do / tennis / you","Do you play tennis?"],["can / it / read / you","Can you read it?"],["I / no / not / am","No, I am not."],["don't / I / the piano / play","I don't play the piano."]],
      [["あなたは新入生ですか。","Are you a new student?"],["あなたは楽器を演奏しますか。","Do you play an instrument?"],["あなたは泳げますか。","Can you swim?"],["はい、できます。","Yes, I can."],["いいえ、テニスはしません。","No, I don't play tennis."]]
    ),
    makeSet(
      "This / Who / Where / When (Units 4–5)",
      "Introducing people, asking for places and times, and using commands.",
      [["教室","classroom"],["理科室","science lab"],["階","floor"],["試合","match"],["始める","begin"]],
      [["Complete: ___ is Ms. Ito.","This"],["Complete: Who's that? — ___ is a new student.","He / She"],["Make a question for 'It is on the first floor.'","Where is it?"],["Make a question for 'It is next month.'","When is it?"],["Make a negative command: ___ be shy.","Don't"]],
      [["Introduce your English teacher.","This is my English teacher."],["Ask who a person is.","Who's that?"],["Ask where the library is.","Where is the library?"],["Ask when the next match is.","When is the next match?"],["Tell your team to open their books.","Open your books."]],
      [["Write 1st in words.","first"],["Write 3rd in words.","third"],["Say this date: October 31.","October thirty-first"],["Say this time: 4:50.","four fifty"],["Write the month after September.","October"]],
      [["is / this / teacher / our","This is our teacher."],["that / who / is","Who is that?"],["the library / where / is","Where is the library?"],["practice / when / you / do","When do you practice?"],["your / open / book","Open your book."]],
      [["こちらは私たちの先生です。","This is our teacher."],["あの人は誰ですか。","Who is that?"],["理科室はどこですか。","Where is the science lab?"],["あなたはいつ練習しますか。","When do you practice?"],["恥ずかしがらないで。","Don't be shy."]]
    ),
    makeSet(
      "Third-person singular (Unit 6)",
      "He/She + verb-s, Does ...?, and doesn't.",
      [["家族","family"],["歌う","sing"],["踊る","dance"],["風邪","cold"],["一緒に","together"]],
      [["Complete: She ___ singing. (like)","likes"],["Complete: He ___ English. (study)","studies"],["Make a question: She has a cold.","Does she have a cold?"],["Make it negative: He goes to school.","He doesn't go to school."],["Choose: Does she likes / like music?","Does she like music?"]],
      [["Ask if Ken likes music.","Does Ken like music?"],["Ask what a friend does after school.","What does your friend do after school?"],["Say one thing your teacher likes.","My teacher likes [thing]."],["Say one thing a family member does not do.","My [family member] doesn't [verb]."],["Introduce a friend in three sentences.","This is [name]. He/She likes [thing]. He/She can [verb]."]],
      [["Write 63 in English.","sixty-three"],["Write 100 in English.","one hundred"],["Say this date: November 23.","November twenty-third"],["Say this time: 6:05.","six oh-five"],["Write the month before December.","November"]],
      [["likes / she / music","She likes music."],["English / studies / he","He studies English."],["she / does / tennis / play","Does she play tennis?"],["doesn't / school / he / to / go","He doesn't go to school."],["your friend / what / like / does","What does your friend like?"]],
      [["彼女は音楽が好きです。","She likes music."],["彼は毎日英語を勉強します。","He studies English every day."],["彼女はテニスをしますか。","Does she play tennis?"],["彼は魚が好きではありません。","He doesn't like fish."],["私の兄は上手に泳ぎます。","My brother swims well."]]
    ),
    makeSet(
      "Past tense / Progressive (Units 7–8)",
      "Past events, present progressive, and past progressive.",
      [["寺","temple"],["伝統的な","traditional"],["飾る","decorate"],["買い物をする","shop"],["大みそか","New Year's Eve"]],
      [["Complete: I ___ to a temple last Sunday. (go)","went"],["Make a question: You ate sushi.","Did you eat sushi?"],["Complete: I ___ baking a cake now.","am"],["Make a yes–no question: You are decorating the room.","Are you decorating the room?"],["Complete: I ___ shopping at three yesterday. (be)","was"]],
      [["Ask what someone did yesterday.","What did you do yesterday?"],["Say one thing you did last weekend.","I [past verb] last weekend."],["Ask what someone is doing now.","What are you doing now?"],["Say what you are doing now.","I am [verb]-ing now."],["Ask what someone was doing at eight.","What were you doing at eight?"]],
      [["Write 2026 in English.","two thousand twenty-six"],["Say this date: January 1.","January first"],["Say this time: 3:45.","three forty-five"],["Write 150 in English.","one hundred fifty"],["Say the year 1999.","nineteen ninety-nine"]],
      [["went / I / temple / a / to","I went to a temple."],["you / did / TV / watch","Did you watch TV?"],["a cake / baking / am / I","I am baking a cake."],["doing / what / they / are","What are they doing?"],["was / I / shopping / then","I was shopping then."]],
      [["私は昨日テレビを見ました。","I watched TV yesterday."],["あなたは伝統的な食べ物を食べましたか。","Did you eat any traditional food?"],["私は今ケーキを作っています。","I am making a cake now."],["彼らは部屋を飾っています。","They are decorating the room."],["私はそのとき買い物をしていました。","I was shopping then."]]
    )
  ],
  [
    makeSet(
      "Past / when / look + adjective (Unit 1)",
      "Talking about past events, time, and impressions.",
      [["日記","diary"],["旅行","trip"],["祖父母","grandparents"],["興味を持った","interested"],["うれしそうな","happy"]],
      [["Complete: I ___ Busan last week. (visit)","visited"],["Complete: They ___ interested in Japan. (be)","were"],["Join with when: I study Japanese. I have free time.","I study Japanese when I have free time."],["Complete: She looked ___. (happily / happy)","happy"],["Ask about the trip using How.","How was your trip?"]],
      [["Ask about a friend's trip.","How was your trip?"],["Say what you did last Sunday.","I [past verb] last Sunday."],["Say what you do when you have free time.","When I have free time, I [verb]."],["Describe how someone looked.","He/She looked happy."],["Give two details from a short diary entry.","I [past verb]. It was [adjective]."]],
      [["Write 215 in English.","two hundred fifteen / two hundred and fifteen"],["Write 1,000 in English.","one thousand"],["Say this date: April 18.","April eighteenth"],["Say this time: 9:25.","nine twenty-five"],["Say the year 2012.","twenty twelve / two thousand twelve"]],
      [["visited / I / grandparents / my","I visited my grandparents."],["your trip / how / was","How was your trip?"],["free time / when / have / I / read / I","When I have free time, I read."],["looked / they / happy","They looked happy."],["were / Japan / interested / in / they","They were interested in Japan."]],
      [["私は釜山へ行きました。","I went to Busan."],["旅行はどうでしたか。","How was your trip?"],["時間があるとき、私は本を読みます。","When I have free time, I read books."],["彼女はうれしそうでした。","She looked happy."],["彼らは日本に興味を持っていました。","They were interested in Japan."]]
    ),
    makeSet(
      "Gerunds / Infinitives / that (Unit 2)",
      "-ing as a noun, to + verb, and I think that ....",
      [["大会","tournament"],["合格する・渡す","pass"],["シュートする","shoot"],["大切な","important"],["確信して","sure"]],
      [["Complete: I enjoy ___ basketball. (play)","playing"],["Complete: Hajin wants ___ the ball. (shoot)","to shoot"],["Complete: ___ the ball isn't easy. (pass)","Passing"],["Complete: I think ___ you did a great job. (Use one word.)","that (You can also omit it in ordinary speech.)"],["Choose: I finished to read / reading the book.","I finished reading the book."]],
      [["Say an activity you enjoy.","I enjoy [verb]-ing."],["Say something you want to do.","I want to [verb]."],["Ask what someone likes doing.","What do you like doing?"],["Praise a teammate using 'I think'.","I think you did a great job."],["Say one thing that is not easy for you.","[Verb]-ing isn't easy for me."]],
      [["Write 350 in English.","three hundred fifty"],["Write 2,500 in English.","two thousand five hundred"],["Say this date: June 21.","June twenty-first"],["Say 12.5 in English.","twelve point five"],["Say 8:15 using quarter.","a quarter past eight"]],
      [["playing / like / I / basketball","I like playing basketball."],["to shoot / wants / Hajin","Hajin wants to shoot."],["easy / passing / isn't / the ball","Passing the ball isn't easy."],["think / I / right / you / are / that","I think that you are right."],["reading / finished / the book / I","I finished reading the book."]],
      [["私はバスケットボールをすることが好きです。","I like playing basketball."],["私はもっと練習したいです。","I want to practice more."],["ボールを渡すことは簡単ではありません。","Passing the ball isn't easy."],["あなたはよく頑張ったと思います。","I think that you did a great job."],["私はその本を読み終えました。","I finished reading the book."]]
    ),
    makeSet(
      "be going to / will / if (Unit 3)",
      "Plans, predictions, and if-clauses.",
      [["計画","plan"],["いとこ","cousin"],["訪れる","visit"],["まっすぐに","straight"],["疲れた","tired"]],
      [["Complete: I ___ going to visit Okinawa.","am"],["Make a question: You are going to visit Naha.","Are you going to visit Naha?"],["Complete: It ___ be hot tomorrow.","will"],["Make it negative: It will rain.","It won't rain."],["Complete: ___ you are tired, we can go home.","If"]],
      [["Ask about a friend's weekend plans.","What are you going to do this weekend?"],["Say one plan for tomorrow.","I'm going to [verb] tomorrow."],["Predict tomorrow's weather.","It will be [weather] tomorrow."],["Ask if it will be hot.","Will it be hot?"],["Give an if-sentence about rain.","If it rains, I will stay home."]],
      [["Write 3,600 in English.","three thousand six hundred"],["Say 25% in English.","twenty-five percent"],["Say this date: August 11.","August eleventh"],["Say this time: 10:40.","ten forty"],["Say 0.5 in English.","zero point five"]],
      [["going / visit / am / to / I / Okinawa","I am going to visit Okinawa."],["hot / will / it / be","It will be hot."],["you / going / are / what / do / to","What are you going to do?"],["rains / if / home / stay / it / I'll","If it rains, I'll stay home."],["won't / tomorrow / snow / it","It won't snow tomorrow."]],
      [["私は沖縄を訪れる予定です。","I am going to visit Okinawa."],["明日は暑くなるでしょう。","It will be hot tomorrow."],["あなたは何をする予定ですか。","What are you going to do?"],["疲れているなら、家に帰れます。","If you are tired, you can go home."],["明日は雨が降らないでしょう。","It won't rain tomorrow."]]
    ),
    makeSet(
      "There is / must / have to (Units 4–5)",
      "Places, giving things, necessity, and It is ... to ....",
      [["庭","garden"],["避難所","shelter"],["守る","protect"],["準備する","prepare"],["緊急事態","emergency"]],
      [["Complete: There ___ a garden near here.","is"],["Complete: There ___ several parks.","are"],["Complete: You ___ check the map. (strong rule)","must"],["Make it unnecessary: You have to go.","You don't have to go."],["Complete: It is important ___ prepare well.","to"]],
      [["Ask if there is a park nearby.","Is there a park near here?"],["Tell a partner to show you a map.","Show me your map."],["State one safety rule with must.","You must [verb]."],["Say one thing people have to prepare.","We have to prepare [thing]."],["Say why preparation matters.","It is important to prepare for emergencies."]],
      [["Write 10,000 in English.","ten thousand"],["Say 75% in English.","seventy-five percent"],["Say this date: September 1.","September first"],["Say 6:45 using quarter.","a quarter to seven"],["Say 2.75 in English.","two point seven five"]],
      [["a garden / there / is / near here","There is a garden near here."],["me / show / guidebook / your","Show me your guidebook."],["must / location / check / you / the","You must check the location."],["have / protect / to / ourselves / we","We have to protect ourselves."],["important / prepare / it / to / is","It is important to prepare."]],
      [["近くに大きな庭があります。","There is a big garden near here."],["私にあなたの地図を見せてください。","Show me your map."],["あなたは避難所を確認しなければなりません。","You must check the shelters."],["私たちは自分自身を守らなければなりません。","We have to protect ourselves."],["緊急事態に備えることは大切です。","It is important to prepare for emergencies."]]
    ),
    makeSet(
      "Infinitives / Comparison / Passive (Units 6–8)",
      "Reasons and purposes, comparison, object complements, and passive voice.",
      [["盲導犬","guide dog"],["必要不可欠な","essential"],["比較する","compare"],["公演・演技","performance"],["受け入れる","receive"]],
      [["Complete: I study English ___ travel abroad.","to"],["Complete: I stayed home ___ it was raining.","because"],["Complete: This festival is ___ than that one. (big)","bigger"],["Complete: I want you ___ help me.","to"],["Use the passive: Everyone received it well.","It was well received by everyone."]],
      [["Explain why you study English.","I study English because [reason]."],["Say a purpose using to.","I [verb] to [purpose]."],["Compare two school events.","[Event A] is bigger than [Event B]."],["Ask someone to help you using want.","I want you to help me."],["Say what a familiar object is made of.","It is made of [material]."]],
      [["Write 125,000 in English.","one hundred twenty-five thousand"],["Say 3/4 in English.","three quarters"],["Say 1.25 in English.","one point two five"],["Say this date: December 31.","December thirty-first"],["Say 11:30 using half.","half past eleven"]],
      [["to travel / English / study / I","I study English to travel."],["because / stayed / raining / home / it was / I","I stayed home because it was raining."],["than / bigger / this / that / is","This is bigger than that."],["you / want / help / I / me / to","I want you to help me."],["made / chocolate / it / of / is","It is made of chocolate."]],
      [["私は海外旅行をするために英語を勉強します。","I study English to travel abroad."],["雨が降っていたので、家にいました。","I stayed home because it was raining."],["この祭りはあの祭りより大きいです。","This festival is bigger than that one."],["私はあなたに手伝ってほしいです。","I want you to help me."],["これはチョコレートで作られています。","It is made of chocolate."]]
    )
  ],
  [
    makeSet(
      "Passive / let, help / tell ... that (Unit 1)",
      "Reviewing passive voice and using causative-style patterns.",
      [["公用語","official language"],["足跡","footprint"],["象","elephant"],["準備する","prepare"],["公演","performance"]],
      [["Complete: English ___ spoken here.","is"],["Complete: Let me ___ you something. (show)","show"],["Complete: This will help us ___ the elephant. (find)","find / to find"],["Complete: She told me ___ the tour was exciting. (Use one word.)","that (You can also omit it in ordinary speech.)"],["Change to passive: People speak English here.","English is spoken here."]],
      [["Ask permission to show something.","Let me show you something."],["Say how a tool helps you.","This helps me [verb]."],["Report information with told me that.","He/She told me that [information]."],["Explain where English is spoken.","English is spoken in [place]."],["Describe how teachers help students.","Teachers help students [verb]."]],
      [["Write 1,500,000 in English.","one million five hundred thousand"],["Say 15% in English.","fifteen percent"],["Say 3.14 in English.","three point one four"],["Say 1/2 in English.","one half / a half"],["Say this date: March 14.","March fourteenth"]],
      [["spoken / English / is / here","English is spoken here."],["show / let / you / me","Let me show you."],["us / this / find / will / help / it","This will help us find it."],["told / she / that / me / was safe / it","She told me that it was safe."],["by students / prepared / was / it","It was prepared by students."]],
      [["英語は公用語として話されています。","English is spoken as an official language."],["あなたに面白いものを見せましょう。","Let me show you something interesting."],["これは私たちが象を見つけるのに役立ちます。","This will help us find the elephant."],["彼女はそのツアーが安全だと私に言いました。","She told me that the tour was safe."],["その行事は生徒によって準備されました。","The event was prepared by students."]]
    ),
    makeSet(
      "Present perfect: completion / experience (Unit 2)",
      "have + past participle with already, yet, ever, and never.",
      [["ついに","finally"],["到着する","reach"],["まだ・もう","yet"],["今までに","ever"],["一度も〜ない","never"]],
      [["Complete: We have ___ reached the temple. (final)","finally"],["Complete: Have you ___ your photos yet? (check)","checked"],["Make it negative: The bus has left already.","The bus hasn't left yet."],["Complete: Have you ___ seen a whale?","ever"],["Complete: I have ___ been abroad.","never"]],
      [["Ask if someone has finished homework.","Have you finished your homework yet?"],["Say that you have already eaten.","I have already eaten."],["Ask about an experience in Kyoto.","Have you ever been to Kyoto?"],["Say something you have never done.","I have never [past participle]."],["Give a short answer to 'Have you ever seen snow?'","Yes, I have. / No, I haven't."]],
      [["Write 2,750,000 in English.","two million seven hundred fifty thousand"],["Say 62% in English.","sixty-two percent"],["Say 2/3 in English.","two thirds"],["Say 0.125 in English.","zero point one two five"],["Say the year 2040.","twenty forty"]],
      [["finished / I / have / homework / my","I have finished my homework."],["you / checked / have / photos / your","Have you checked your photos?"],["left / hasn't / bus / the / yet","The bus hasn't left yet."],["ever / Kyoto / been / you / have / to","Have you ever been to Kyoto?"],["never / seen / I / it / have","I have never seen it."]],
      [["私は宿題を終えました。","I have finished my homework."],["あなたはもう写真を確認しましたか。","Have you checked your photos yet?"],["バスはまだ出発していません。","The bus hasn't left yet."],["あなたは今までに京都へ行ったことがありますか。","Have you ever been to Kyoto?"],["私は一度もクジラを見たことがありません。","I have never seen a whale."]]
    ),
    makeSet(
      "Present perfect: continuation / how to (Unit 3)",
      "Continuing situations, present perfect progressive, and question word + to.",
      [["平和","peace"],["〜以来","since"],["〜の間","for"],["続ける","continue"],["方法","way"]],
      [["Complete: I have lived here ___ 2020.","since"],["Complete: I have studied English ___ three years.","for"],["Complete: I have been ___ since six. (study)","studying"],["Rewrite with how to: how I can use it","how to use it"],["Ask about the length of time. Start with How long: I have lived here for three years.","How long have you lived here?"]],
      [["Ask how long someone has lived here.","How long have you lived here?"],["Say how long you have studied English.","I have studied English for [time]."],["Say what you have been doing since morning.","I have been [verb]-ing since this morning."],["Ask how to use something.","Could you tell me how to use this?"],["Explain what to see in your town.","I know what to see in my town."]],
      [["Write 8,400,000 in English.","eight million four hundred thousand"],["Say 87.5% in English.","eighty-seven point five percent"],["Say 5/8 in English.","five eighths"],["Say 0.03 in English.","zero point zero three"],["Say this date: May 8, 1945.","May eighth, nineteen forty-five"]],
      [["lived / have / here / I / 2020 / since","I have lived here since 2020."],["for / studied / she / has / years / three","She has studied for three years."],["waiting / have / been / we","We have been waiting."],["use / know / how / I / to / it","I know how to use it."],["long / you / have / here / how / lived","How long have you lived here?"]],
      [["私は2020年からここに住んでいます。","I have lived here since 2020."],["彼女は3年間英語を勉強しています。","She has studied English for three years."],["私たちは朝からずっと待っています。","We have been waiting since this morning."],["私はそれの使い方を知っています。","I know how to use it."],["あなたはどのくらいここに住んでいますか。","How long have you lived here?"]]
    ),
    makeSet(
      "Relative clauses / Postmodification (Units 4–6)",
      "who, which, and that; -ing and past-participle modifiers; indirect questions.",
      [["技術","technology"],["言語","language"],["将来","future"],["合唱","chorus"],["発表","presentation"]],
      [["Complete: I know a girl ___ speaks French.","who / that"],["Complete: This is a robot ___ helps people.","which / that"],["Combine: This is the picture. I found it.","This is the picture which I found. / This is the picture that I found. / This is the picture I found."],["Complete: The boy ___ there is my brother. (run)","running"],["Complete: Do you know ___ she lives?","where"]],
      [["Describe a person who inspires you.","[Name] is a person who inspires me."],["Describe a tool that helps students.","This is a tool that helps students."],["Talk about a book you read.","This is the book I read."],["Identify someone using an -ing phrase.","The student standing there is [name]."],["Ask indirectly where the station is.","Could you tell me where the station is?"]],
      [["Write 12,000,000 in English.","twelve million"],["Say 99.9% in English.","ninety-nine point nine percent"],["Say 7/10 in English.","seven tenths"],["Say 1.618 in English.","one point six one eight"],["Say the year 1964.","nineteen sixty-four"]],
      [["girl / know / a / speaks French / who / I","I know a girl who speaks French."],["robot / this / helps people / is / a / that","This is a robot that helps people."],["picture / found / this / I / the / is","This is the picture I found."],["there / standing / boy / the / is / my brother","The boy standing there is my brother."],["know / where / do / lives / she / you","Do you know where she lives?"]],
      [["私はフランス語を話す女の子を知っています。","I know a girl who speaks French."],["これは人々を助けるロボットです。","This is a robot that helps people."],["これは私が見つけた写真です。","This is the picture I found."],["あそこで歌っている少年は私の弟です。","The boy singing there is my brother."],["彼女がどこに住んでいるか知っていますか。","Do you know where she lives?"]]
    ),
    makeSet(
      "Subjunctive / Full review (Unit 7 + Review)",
      "If I were ..., I would ...; I wish ...; and a full Grade 9 review.",
      [["もし〜なら","if"],["願う","wish"],["平等","equality"],["持続可能な","sustainable"],["機会","opportunity"]],
      [["Complete: If I ___ you, I would try again.","were"],["Complete: If I had time, I ___ help you.","would / could"],["Complete: I wish I ___ speak French.","could"],["Review: I have ___ Kyoto twice. (visit)","visited"],["Review: This is the book ___ I bought.","that / which / (no pronoun)"]],
      [["Give advice using If I were you.","If I were you, I would [verb]."],["Say what you would do with more time.","If I had more time, I would [verb]."],["State one wish.","I wish I could [verb]."],["Ask why someone thinks so.","Could you tell me why you think so?"],["Give a short opinion on a sustainable future.","I think we should [verb] for a sustainable future."]],
      [["Write 100,000,000 in English.","one hundred million"],["Say 1/3 in English.","one third"],["Say 12.75% in English.","twelve point seven five percent"],["Say 0.001 in English.","zero point zero zero one"],["Say the year 2050.","twenty fifty"]],
      [["were / if / you / I / try / would / again / I","If I were you, I would try again."],["time / had / if / more / I / help / could / I","If I had more time, I could help."],["wish / stay / could / I / here / I","I wish I could stay here."],["have / Kyoto / twice / visited / I","I have visited Kyoto twice."],["book / this / bought / is / I / the","This is the book I bought."]],
      [["もし私があなたなら、もう一度挑戦します。","If I were you, I would try again."],["もっと時間があれば、あなたを手伝えるのに。","If I had more time, I could help you."],["ここにいられたらいいのに。","I wish I could stay here."],["私は京都を2回訪れたことがあります。","I have visited Kyoto twice."],["これは私が昨日買った本です。","This is the book I bought yesterday."]]
    )
  ]
];

const kanjiQuestions = [
  [["仏蘭西","フランス","国名"],["海月","クラゲ","海の生き物"],["蒲公英","タンポポ","植物"],["瑞西","スイス","国名"],["百日紅","サルスベリ","樹木"]],
  [["伊太利","イタリア","国名"],["海豚","イルカ","海の哺乳類"],["紫陽花","アジサイ","植物"],["西班牙","スペイン","国名"],["樹懶","ナマケモノ","動物"]],
  [["海豹","アザラシ","海の哺乳類"],["山茶花","サザンカ","樹木"],["葡萄牙","ポルトガル","国名"],["躑躅","ツツジ","植物"],["膃肭臍","オットセイ","海の哺乳類"]]
];
grammarSets.forEach((sets, gradeIndex) => sets.forEach(set => {
  set.categories.push(kanjiQuestions[gradeIndex].map(([word, answer, hint]) => [
    `How do you read 「${word}」?`, answer, hint
  ]));
}));

const scenes = [
  [
    "Music Club",
    "club member",
    "Mika",
    "the music room",
    "Tuesday",
    "4:00",
    "4:40",
    "a notebook",
    "Yuta",
    "play the piano",
    "play the drums",
    "the room is small",
    "I like music.",
    "I can play the piano.",
    "I like the music club because we play songs together.",
    "I can play the piano, but I cannot play the drums.",
    "Join us on Tuesday. We can play music together."
  ],
  [
    "Library Tour",
    "library helper",
    "Aya",
    "the school library",
    "Wednesday",
    "3:20",
    "4:00",
    "a pencil",
    "Leo",
    "read English books",
    "borrow a dictionary",
    "the library closes at four",
    "I am a library helper.",
    "Can you read English books?",
    "I like this library because it has English books.",
    "Do you like adventure stories? We have some here.",
    "Come to the school library on Wednesday. Bring a pencil."
  ],
  [
    "Art Show",
    "guide",
    "Hana",
    "the art room",
    "Thursday",
    "3:30",
    "4:15",
    "an eraser",
    "Dan",
    "draw a bird",
    "make a poster",
    "the hall is in use",
    "This is the art room.",
    "Where is the art show?",
    "This is my favorite picture. It is a picture of a bird.",
    "Who is your favorite artist? I like Ms. Mori.",
    "Come on Thursday. The art show starts at three thirty."
  ],
  [
    "Science Club",
    "club leader",
    "Riku",
    "the science lab",
    "Friday",
    "3:45",
    "4:30",
    "a ruler",
    "Sara",
    "make a paper bridge",
    "test a small boat",
    "the teacher needs the lab after that",
    "Riku leads the science club.",
    "He makes a paper bridge.",
    "He likes science because he enjoys making things.",
    "Sara tests a small boat, but she does not make a bridge.",
    "Our club meets on Friday. The meeting ends at four thirty."
  ],
  [
    "Sports Festival",
    "volunteer",
    "Yui",
    "the school gym",
    "Monday",
    "3:15",
    "4:05",
    "a towel",
    "Sam",
    "practice a dance",
    "count the points",
    "the field is wet",
    "We practiced in the gym.",
    "Sam was counting the points.",
    "We used the gym because the field was wet.",
    "I was practicing a dance when my friend came.",
    "We had fun at the festival. I want to do it again."
  ],
  [
    "Town Walk",
    "guide",
    "Emi",
    "the old station",
    "Tuesday",
    "3:10",
    "3:55",
    "a map",
    "Tom",
    "take photos",
    "talk to a guide",
    "a local guide is coming",
    "We visited the old station.",
    "The station looked old.",
    "When we met the guide, we asked about the station.",
    "I liked the walk because I learned about our town.",
    "The station looked small, but it was an important place."
  ],
  [
    "Reading Circle",
    "organizer",
    "Ren",
    "the reading room",
    "Wednesday",
    "3:25",
    "4:10",
    "a short story",
    "Anna",
    "read a story aloud",
    "share a favorite line",
    "there is a class in the library",
    "I enjoy reading stories aloud.",
    "I want to share a favorite line.",
    "I think that reading aloud helps me understand a story.",
    "I like listening to other students because they notice different things.",
    "I want to join the circle. I enjoy reading short stories."
  ],
  [
    "Park Clean-up",
    "team leader",
    "Saki",
    "the park gate",
    "Thursday",
    "3:35",
    "4:25",
    "a pair of gloves",
    "Noah",
    "pick up litter",
    "sort cans",
    "the park gets busy after that",
    "We are going to clean the park.",
    "If it rains, we will stay inside.",
    "If you come, you will need a pair of gloves.",
    "I will sort cans because I want to help the team.",
    "We are going to meet at the gate. Please bring gloves."
  ],
  [
    "Cooking Day",
    "class helper",
    "Kota",
    "the kitchen",
    "Friday",
    "3:55",
    "4:35",
    "an apron",
    "Lily",
    "wash vegetables",
    "set the table",
    "another class needs the kitchen later",
    "There is a sink near the door.",
    "We have to bring an apron.",
    "You must wash your hands before you touch the food.",
    "I would like to wash vegetables because I can start right away.",
    "Please bring an apron. We have to keep our clothes clean."
  ],
  [
    "Museum Visit",
    "student guide",
    "Aoi",
    "the museum entrance",
    "Monday",
    "3:05",
    "3:50",
    "a sketchbook",
    "Ben",
    "sketch a vase",
    "read an old map",
    "the museum closes early",
    "This map is older than that one.",
    "The vase was made in Japan.",
    "I want to sketch the vase because I like its shape.",
    "This map is easier to read than the one by the entrance.",
    "The vase was made a long time ago. Look at the lines on it."
  ],
  [
    "Repair Café",
    "helper",
    "Mio",
    "the workshop",
    "Tuesday",
    "3:50",
    "4:40",
    "a broken toy",
    "Oscar",
    "repair a toy",
    "make a tool list",
    "the workshop is closed after the event",
    "This toy was repaired by Mio.",
    "The guide helped me repair it.",
    "My teacher told me that we could repair many things.",
    "I would repair a toy because I want to learn how it works.",
    "The guide let me use a tool. My toy was repaired that day."
  ],
  [
    "Book Exchange",
    "student host",
    "Kaho",
    "the school hall",
    "Wednesday",
    "3:40",
    "4:20",
    "a used book",
    "Eva",
    "exchange a book",
    "make a bookmark",
    "the hall is needed for a rehearsal",
    "I have already chosen a book.",
    "Have you ever made a bookmark?",
    "I have never joined a book exchange, so I want to try it.",
    "I have already read my book. I want another student to read it.",
    "I have chosen a story about a dog. Would you like to read it?"
  ],
  [
    "School Garden",
    "project leader",
    "Yuna",
    "the garden gate",
    "Thursday",
    "3:25",
    "4:20",
    "a small bottle",
    "Ali",
    "water the plants",
    "label the seedlings",
    "there is a meeting after the work",
    "I have worked here for two years.",
    "I can show you how to label the plants.",
    "I have worked in the garden since April, so I can help a new member.",
    "I want to find out how to grow plants with less water.",
    "I have watered these plants for a month. Now they have new leaves."
  ],
  [
    "Community Radio",
    "student reporter",
    "Kai",
    "the recording room",
    "Friday",
    "3:35",
    "4:45",
    "a question card",
    "Zoe",
    "interview a guest",
    "check the microphone",
    "the studio has another booking",
    "The person who called us is a teacher.",
    "This is the question that I wrote.",
    "I would interview a person who helps young people in our town.",
    "The recording made by our club tells a story about the town.",
    "This is the question that I wrote. Could you answer it, please?"
  ],
  [
    "School Improvement",
    "student representative",
    "Nana",
    "the meeting room",
    "Monday",
    "3:45",
    "4:25",
    "an idea card",
    "Miles",
    "suggest a quiet space",
    "draw a plan",
    "the teachers have a meeting later",
    "If I were you, I would ask the students.",
    "I wish our school had a quiet room.",
    "If I could change one thing, I would make a quiet room for students.",
    "I wish our school had a quiet room where we could read at lunch.",
    "I would ask my classmates first. Their answers could help us make a better plan."
  ]
];

const grammarNew = [
  [
    "Hello, I ___ Mika. (be)|am",
    "We ___ from Fukuoka. (be)|are",
    "I ___ English songs after school. (like / am)|like",
    "I can ___ three songs. (sing / sings)|sing",
    "I ___ like loud music. (don’t / am not)|don’t"
  ],
  [
    "___ you a library helper? (Are / Do)|Are",
    "___ you read mysteries every week? (Are / Do)|Do",
    "Can Leo ___ this book? (read / reads)|read",
    "Do you have a library card? — Yes, I ___.|do",
    "Are you and Leo in the same class? — No, we ___.|aren’t / are not"
  ],
  [
    "___ is this? — It’s an old picture. (Who / What)|What",
    "___ is that woman? — She’s our art teacher. (Who / Where)|Who",
    "___ is the art show? — In the art room. (Where / When)|Where",
    "___ is the show? — On Thursday. (Where / When)|When",
    "___ touch the paintings, please. (Don’t / Not)|Don’t"
  ],
  [
    "Riku ___ to the science lab every Friday. (go)|goes",
    "Sara ___ a boat after school. (make)|makes",
    "Riku ___ not bring a ruler on Mondays. (do)|does",
    "Does Sara ___ the boat in water? (test)|test",
    "My friends ___ small bridges. Riku makes large ones. (build)|build"
  ],
  [
    "We ___ in the gym yesterday. (be)|were",
    "Yui ___ five points yesterday. (get)|got",
    "Did Sam ___ the points? (count)|count",
    "At three yesterday, I was ___ my shoes. (tie)|tying",
    "Look! The students ___ dancing now. (be)|are"
  ],
  [
    "Emi ___ some photos yesterday. (take)|took",
    "___ we got to the station, Tom opened his map. (When / But)|When",
    "That building looks ___. (old / slowly)|old",
    "We didn’t ___ a taxi on the way home. (take)|take",
    "Yesterday, the guide ___ us how people used the station. (tell)|told"
  ],
  [
    "Ren enjoys ___ short stories. (read)|reading",
    "Anna wants ___ a line from the story. (share)|to share",
    "I think ___ the main character is brave. (that / when)|that",
    "We finished ___ the story at four. (discuss)|discussing",
    "I decided ___ the story again at home. (read)|to read"
  ],
  [
    "Saki ___ going to clean the park. (be)|is",
    "We will ___ gloves for our team. (bring)|bring",
    "If the park ___ wet tomorrow, we will work indoors. (be)|is",
    "Noah is going ___ sort the cans. (one word)|to",
    "If it ___ tomorrow, the clean-up will start later. (rain)|rains"
  ],
  [
    "There ___ two sinks in the kitchen. (be)|are",
    "Kota ___ to bring an apron. (have)|has",
    "We must ___ the vegetables first. (wash)|wash",
    "You must not ___ this hot pan. (touch)|touch",
    "There ___ some rice in this bowl. (be)|is"
  ],
  [
    "This map is ___ than that map. (old)|older",
    "The blue vase was ___ in Japan. (make)|made",
    "I came to the museum ___ (to see / seeing) the new pictures.|to see",
    "This is the ___ painting in the room. (large)|largest",
    "These small cups were ___ by local artists. (design)|designed"
  ],
  [
    "The toy was ___ by a volunteer yesterday. (repair)|repaired",
    "Our guide let us ___ a small tool. (use)|use",
    "Oscar helped me ___ the repair steps. (write)|write / to write",
    "Mio told me ___ the workshop was full. (that / where)|that",
    "The tools are ___ in a box after each event. (keep)|kept"
  ],
  [
    "Kaho has just ___ a used book. (choose)|chosen",
    "Have you ever ___ a book like this? (read)|read",
    "Eva has not finished her bookmark ___. (yet / already)|yet",
    "I have ___ seen this book before. (never / yesterday)|never",
    "The class has already ___ the books on the table. (put)|put"
  ],
  [
    "Yuna has worked here ___ April. (since / for)|since",
    "We have used this garden ___ two years. (since / for)|for",
    "Can you show me how ___ (plant) these seeds?|to plant",
    "How long ___ Ali used this tool? (have)|has",
    "The plants have ___ well since May. (grow)|grown"
  ],
  [
    "The student ___ made this recording is Kai. (who / which)|who",
    "This is the microphone ___ we bought last week. (that / who)|that",
    "The people ___ in the hall are our guests. (wait)|waiting",
    "The song ___ in this room was very short. (record)|recorded",
    "Do you know where the guest ___? (live)|lives"
  ],
  [
    "If I ___ (be) you, I would ask the students first.|were (standard exam form)",
    "I wish we ___ a quieter place to read. (have)|had",
    "If we had another room, I ___ use it for reading. (would / will)|would",
    "I have ___ this plan to my classmates. (show)|shown",
    "The idea ___ Nana suggested was popular. (that / who)|that"
  ]
];

const vocabNew = [
  [
    "I can ___ the piano. (play / open)|play",
    "We practice a new ___ before the concert. (song / card)|song",
    "Mika is a ___ of the music club. (member / floor)|member",
    "Please ___ your notebook with you. (bring / close)|bring",
    "A group of students will ___ on the stage. (perform / borrow)|perform"
  ],
  [
    "You can ___ a book for one week. (borrow / sell)|borrow",
    "Use a ___ to look up a word. (dictionary / pencil case)|dictionary",
    "Give the book back on Friday. What does ‘give back’ mean? (return / choose)|return",
    "If you do not know where the book is, ___ a helper. (ask / take)|ask",
    "You can find books about stars in the ___ section. (science / lunch)|science"
  ],
  [
    "An artist uses a ___ to paint. (brush / clock)|brush",
    "The art show is ___ the music room and the library. (between / under)|between",
    "Please do not ___ the pictures. Just look at them. (touch / teach)|touch",
    "Write your name on the paper ___ the picture. (below / through)|below",
    "A large notice at the school gate can be a ___. (poster / ruler)|poster"
  ],
  [
    "Use a ___ to measure the bridge. (ruler / spoon)|ruler",
    "We used paper to make a ___ across the gap. (bridge / door)|bridge",
    "Predict what will happen, then ___ your idea. (test / forget)|test",
    "The boat does not sink if it can ___. (float / climb)|float",
    "Write down the result of each ___. (experiment / holiday)|experiment"
  ],
  [
    "The race starts when you hear a ___. (whistle / notebook)|whistle",
    "The first team to cross the ___ line wins. (finish / middle)|finish",
    "We played inside because it was ___. (raining / reading)|raining",
    "Both teams had the same score. It was a ___. (tie / goal)|tie",
    "The festival was ___ until Monday because of rain. (postponed / finished)|postponed"
  ],
  [
    "A map can show you the ___ to the station. (way / ticket)|way",
    "A ___ can tell visitors about the town. (guide / wall)|guide",
    "The station was not new. It was ___. (old / empty)|old",
    "A building that people easily recognize can be a ___. (landmark / passenger)|landmark",
    "This photo shows the station as it looked in the ___. (past / future)|past"
  ],
  [
    "Look at the ___ on the front of the book. It tells you its name. (title / ending)|title",
    "Read ___ so the group can hear you. (aloud / alone)|aloud",
    "I like the main ___ in the story. She is brave. (character / page)|character",
    "Tell another student your ___ of the book. (opinion / date)|opinion",
    "Pick one ___ from the story that supports your answer. (line / cover)|line"
  ],
  [
    "Put on ___ to protect your hands. (gloves / boots)|gloves",
    "Pick up the ___ on the grass and put it in the bag. (litter / lake)|litter",
    "Put the cans and bottles into different bags. ___ them. (Sort / Draw)|Sort",
    "Please use the same bag again. What does ‘use again’ mean? (reuse / remove)|reuse",
    "More people can help if they ___ to volunteer. (sign up / sit down)|sign up"
  ],
  [
    "Wear an ___ to keep your clothes clean. (apron / umbrella)|apron",
    "Wash your hands before you ___ the food. (touch / count)|touch",
    "Put the plates on the table before the ___. (meal / map)|meal",
    "This soup is very hot. Wait for it to ___. (cool / cut)|cool",
    "Follow the ___ to see how much water to add. (recipe / menu)|recipe"
  ],
  [
    "A museum shows objects from the ___. (past / middle)|past",
    "A quick drawing is a ___. (sketch / sign)|sketch",
    "We can see old objects in the history ___. (exhibit / entrance)|exhibit",
    "Please meet at the ___ before you go inside. (entrance / exit)|entrance",
    "The sign tells us a vase is ___. We should not touch it because it can break. (fragile / ordinary)|fragile"
  ],
  [
    "To fix something means to ___ it. (repair / replace)|repair",
    "A ___ offers to help without being paid. (volunteer / customer)|volunteer",
    "A screwdriver is a ___. (tool / part)|tool",
    "Put in a new battery to ___ the old one. (replace / repair)|replace",
    "Do not touch the wires. Read the safety ___ first. (instructions / results)|instructions"
  ],
  [
    "Pick one book and ___ it for a different one. (exchange / finish)|exchange",
    "A ___ marks the page where you stopped. (bookmark / cover)|bookmark",
    "This book is not new, but it is in good ___. (condition / direction)|condition",
    "She gave the book to the library for free. She ___ it. (donated / borrowed)|donated",
    "Ask a friend to ___ a book you might like. (recommend / return)|recommend"
  ],
  [
    "Plants need ___ to grow. (sunlight / paper)|sunlight",
    "Put the seed in the ___ and add water. (soil / label)|soil",
    "A seedling is a very young ___. (plant / fruit)|plant",
    "Put a ___ next to each plant so people can read its name. (label / leaf)|label",
    "We ___ how tall the plants are every week and write it down. (measure / cover)|measure"
  ],
  [
    "A ___ asks questions and reports what they learn. (reporter / listener)|reporter",
    "Speak into the ___ so we can hear you. (microphone / screen)|microphone",
    "A person invited to speak on a program is a ___. (guest / station)|guest",
    "Listen to the ___ before we share it with the class. (recording / newspaper)|recording",
    "Check the facts before you ___ the program online. (publish / practice)|publish"
  ],
  [
    "Give a ___ for your idea so people know why it may help. (reason / rule)|reason",
    "A ___ space is a place with little noise. (quiet / crowded)|quiet",
    "Help people improve an idea by giving helpful ___. (feedback / permission)|feedback",
    "A ___ is a suggestion for a plan or change. (proposal / result)|proposal",
    "We can find a ___ to the problem if we listen to everyone. (solution / cause)|solution"
  ]
];

const kanjiExtra = [
  [
    [
      "土筆",
      "ツクシ",
      "春に見かける植物"
    ],
    [
      "雲雀",
      "ヒバリ",
      "鳥"
    ],
    [
      "河馬",
      "カバ",
      "動物"
    ],
    [
      "土竜",
      "モグラ",
      "地中にすむ動物"
    ],
    [
      "朝顔",
      "アサガオ",
      "夏の花"
    ]
  ],
  [
    [
      "雪崩",
      "ナダレ",
      "雪による自然現象"
    ],
    [
      "燕",
      "ツバメ",
      "鳥"
    ],
    [
      "山葵",
      "ワサビ",
      "薬味"
    ],
    [
      "蜻蛉",
      "トンボ",
      "昆虫。カタカナ3文字"
    ],
    [
      "蒟蒻",
      "コンニャク",
      "食品"
    ]
  ],
  [
    [
      "鶯",
      "ウグイス",
      "春によく鳴き声を聞く鳥"
    ],
    [
      "蜥蜴",
      "トカゲ",
      "は虫類"
    ],
    [
      "蒲鉾",
      "カマボコ",
      "魚のすり身を使う食品"
    ],
    [
      "針鼠",
      "ハリネズミ",
      "背にとげのある動物"
    ],
    [
      "鰐",
      "ワニ",
      "は虫類"
    ]
  ]
];

const readingExtra = [
  [
    "Mika likes quiet songs. Yuta likes loud songs. For the school concert, they will choose one song they both like.",
    "What do Mika and Yuta need to choose?",
    "One song they both like."
  ],
  [
    "Leo wants to read about birds. The books near the window are about animals, not sports. Aya says there is also a book about birds next to the desk.",
    "Which place does Aya suggest if Leo wants a book about birds?",
    "Next to the desk."
  ],
  [
    "Dan’s poster says ‘Art Show in the Hall.’ Hana says the show is in the art room this week. Dan takes the poster down and makes a new one.",
    "Why does Dan make a new poster?",
    "The old poster gives the wrong place."
  ],
  [
    "Riku puts five coins on his paper bridge. It breaks. Sara folds her paper into a different shape. Her bridge holds ten coins without breaking.",
    "What change helps Sara’s bridge hold more coins?",
    "She folds the paper into a different shape."
  ],
  [
    "Sam counted the points while Yui was practicing. When her team finished, Sam showed her the scores. The team did not win, but it had more points than last year.",
    "What was better than last year?",
    "Yui’s team got more points."
  ],
  [
    "When the old station closed, some people wanted to take it down. Others collected photos and asked the town to keep it. Now visitors can see those photos in the building.",
    "How did some people try to save the station?",
    "They collected photos and asked the town to keep it."
  ],
  [
    "Ren liked the ending of the story. Anna did not enjoy it at first. After Ren read his favorite line aloud, Anna said it helped her see why the character changed her mind.",
    "What helped Anna understand the character better?",
    "Hearing Ren’s favorite line from the story."
  ],
  [
    "Last year, volunteers put all the litter into one large bag. This year, Saki has three kinds of bags, so volunteers can keep bottles, cans and other litter separate from the start.",
    "How will collecting litter be different this year?",
    "Volunteers will sort it into three kinds of bags as they collect it."
  ],
  [
    "Kota prepared a recipe for four people. Six students joined his group. The teacher told him not to make four portions and then two more. Instead, she helped him change the amounts before cooking.",
    "Why did Kota need to change the amounts?",
    "Six students joined, but the recipe was for four people."
  ],
  [
    "Ben wanted to see a painting he knew from a textbook. When he arrived, it was out on loan. A guide showed him a small sketch by the same artist, and Ben noticed a detail he had never seen in the textbook.",
    "What did Ben get to see instead of the painting?",
    "A small sketch by the same artist."
  ],
  [
    "Oscar brought a toy car that did not move. He wanted to ask a volunteer to fix it for him. Instead, the volunteer showed him how to find the loose wheel and gave him a tool. Oscar fixed the wheel himself. On his way home, Oscar decided to show his younger brother what he had learned.",
    "How did the volunteer help without doing the repair for Oscar?",
    "The volunteer showed him how to find the problem and gave him a tool."
  ],
  [
    "Kaho brought two books to the exchange. Eva wanted one of them, but she did not bring a book. At first she thought she could not choose one. Then Kaho showed her a notice: anyone could take one book from a special table without bringing a book. Eva found a mystery there.",
    "Why could Eva get a book even though she did not bring one?",
    "The special table let people take one without bringing a book."
  ],
  [
    "Yuna has worked in the school garden since April. Over the summer, some plants near the wall grew faster than the others. Ali thought that they got more sun, but Yuna noticed that the soil near the wall stayed wet longer. The students decided to measure both light and soil moisture before explaining the difference.",
    "Why did the students choose to measure two things?",
    "They had different possible explanations and wanted evidence for both."
  ],
  [
    "Kai’s group interviewed a neighbor about an old festival. The neighbor said it used to take place on a Sunday. The group found an old poster that showed it happened on Saturday one year. Rather than saying the neighbor was wrong, they asked another question. They learned that the festival day sometimes changed.",
    "What did the group learn by checking the poster and asking again?",
    "The festival was not always held on the same day of the week."
  ],
  [
    "Nana wished her school had a quiet room at lunch. Some classmates liked the idea, but others wanted a place to talk. Instead of choosing one group’s idea, Nana proposed that the school use one room for quiet reading on some days and for small group talks on others. The class agreed to try both uses and ask for feedback.",
    "How did Nana’s proposal respond to both groups?",
    "It gave the same room different uses on different days."
  ]
];

const essays = [
  [
    "Should students learn to repair simple things at school? Give your opinion and one reason, with an example.",
    "Yes, I think students should learn to repair simple things. For example, if a toy loses a wheel, we can fix it instead of buying another one. This can help us reduce waste."
  ],
  [
    "Should a book exchange have a table for people who did not bring a book? Give your opinion and one reason, with an example.",
    "I think a book exchange should have a table for everyone. A student may want to join but have no books to share. If that student can choose one book, more people can enjoy reading."
  ],
  [
    "Which would help you learn more about plants: working in a garden or reading about plants? Choose one and explain why, with an example.",
    "I would choose to work in a garden. When I grow a plant myself, I can see how it changes each week. For example, I can compare two plants that get different amounts of sunlight."
  ],
  [
    "What local topic would you cover in a school radio program? Explain your choice and give a question you would ask.",
    "I would make a program about our local park. Many students play there, but they do not know who takes care of it. I would ask a park worker, ‘What can students do to help?’"
  ],
  [
    "Should schools have a quiet space at lunch? Give your opinion and one reason, with an example.",
    "I think schools should offer a quiet space at lunch. Some students want to take a short break from noise. For example, they could read a book there before going back to a busy classroom."
  ]
];
function entranceSet(base, index) {
  const [topic, role, host, place, day, start, end, item, guest, taskA, taskB, reason, first, second, writingA, writingB] = scenes[index];
  const level = Math.floor(index / 5);
  const unpack = pair => pair.split("|");
  const title = topic + " | ";
  const stamp = t => Number(t.split(":")[0]) * 60 + Number(t.split(":")[1]);
  const duration = stamp(end) - stamp(start);
  const notice = `${topic} — ${day}\nPlace: ${place} | Time: ${start}–${end} p.m.\nBring: ${item}`;
  const update = `Message from ${host}: We will start at ${start} p.m. Please arrive ten minutes early. We need to finish at ${end} p.m. because ${reason}.`;
  const [hour, minute] = start.split(":").map(Number);
  const arrival = `${minute >= 10 ? hour : hour - 1}:${String((minute + 50) % 60).padStart(2,"0")} p.m.`;
  const [passage, comprehension, evidence] = readingExtra[index];
  const jpEvidence = [
    "ボランティアが故障の見つけ方を教え、工具を貸したから。",
    "本を持ってこなくても、専用のテーブルから1冊取れたから。",
    "成長の違いを説明する別々の仮説があり、両方の根拠を確かめたかったから。",
    "祭りが毎年同じ曜日に開かれたわけではないこと。",
    "同じ部屋を、日によって静かに読む場所と少人数で話す場所にした。"
  ];
  const read = [
    [notice + "\nWhere should students go?", place],
    [notice + "\nWhat should students bring?", item],
    [notice + "\nHow long is the event?", duration + " minutes"],
    [update + "\nWhat time should students arrive?", arrival],
    [passage + "\n" + comprehension, evidence]
  ];
  if (level === 2) read[3] = [passage + "\nAnswer the question in Japanese or English: " + comprehension, evidence + "\n日本語の解答例： " + jpEvidence[index - 10]];
  if (level === 2) read[4] = [update + "\nExplain why the event must end at " + end + " p.m. Use one complete English sentence.", "Example: It must end then because " + reason + "."];
  const dialoguePairs = [
    [`${host}: Hi, ${guest}. Are you coming to ${topic} on ${day}?\n${guest}: ___ (Say yes and ask where.)`, "Yes, I am. Where is it?"],
    [`${guest}: Do I need to bring anything?\n${host}: ___ (Answer using this information: ${item}.)`, `Yes. Please bring ${item}.`],
    [`${guest}: I can ${taskA}, but I can’t ${taskB}.\n${host}: ___ (Give ${guest} a suitable task.)`, `Please ${taskA}.`],
    [`${guest}: I can’t get to ${place} before ${end} p.m.\n${host}: ___ (Explain that the event ends at that time.)`, `Sorry, the event ends at ${end} p.m.`],
    [`${host}: May I use your notes about ${topic} in our class report?\n${guest}: ___ (Agree, but ask ${host} not to include your name.)`, "Sure, but please don’t include my name."]
  ].map(([q,a])=>[q,"Example: " + a]);
  const orderPhrases = [first, second, `${host} can ${taskA}.`, `Please bring ${item} on ${day}.`, `What time does ${topic} end?`];
  const order = orderPhrases.map((line,i)=>{
    const words = line.slice(0,-1).split(/\s+/);
    const split = i % 2 + 1;
    const pieces = [...words.slice(split).reverse(), ...words.slice(0,split).reverse()];
    return [title + "Use all the words once to make a sentence or question: " + pieces.join(" / "), line + " (Accept another natural order with the same meaning.)"];
  });
  const write = [
    [`You are ${host}, a ${role}. Introduce yourself and tell a visitor what you can do. Write two sentences.`, `I’m ${host}. I can ${taskA}.`],
    [`Write a two-sentence invitation to ${topic}. Include ${day} and ${start} p.m.`, `Come to ${topic} on ${day}. It starts at ${start} p.m.`],
    [`Write two sentences recommending a related activity to a friend. Include what you suggest and why.`, writingA + " " + writingB],
    [`Send a short note about ${topic} to a visitor. Write two sentences giving both the meeting place and what to bring.`, `Meet us at ${place}. Please bring ${item}.`],
    ["", ""]
  ];
  // Preserve skill progression without making advanced items compulsory for earlier grades.
  const reportAdvice = (level===2
    ? ["Include a clear opinion or choice, a reason, and the requested detail. Count at least 30 words.", ...essays[index-10]]
    : ["Give a clear invitation and enough information to act on it.", `Invite your friend to ${topic}. Give the day and at least one thing to do. Write two sentences.`, `Come to ${topic} on ${day}. We can ${taskA} together.`]);
  write[4] = [reportAdvice[1] + (level===2 ? " Write at least 30 words in English." : ""), reportAdvice[2]];
  write[2] = [`Write about ${topic} or a related experience. Give your opinion, interest, or what you would do, and one supporting detail. Write two or more sentences.`, writingA + " " + writingB];
  const kanji = kanjiExtra[level].map(([word, answer, hint])=>[`How do you read 「${word}」?`,answer,hint]);
  return {
    label: "Entrance Prep: " + base.label, 
    note: topic + " • Original exam-style practice. Allow more time for reading and writing. Kanji is a bonus, not part of the English exam.",
    names: ["Words in Context", "Grammar", "Dialogue", "Reading", "Word Order", "Writing", "Kanji Challenge"],
    categories: [
      vocabNew[index].map(unpack),
      grammarNew[index].map(pair => {const [q,a] = unpack(pair);return ["Complete: " + q,a]}),
      dialoguePairs, read, order, write.map(([q,a],i)=>[q,"Example: " + a + "\n" + (i===4 ? reportAdvice[0] : "Accept other answers that meet all the instructions.")]), kanji
    ]
  };
}

grammarSets.forEach((sets, gradeIndex) => {
  sets.push(...sets.map((base, index) => entranceSet(base, gradeIndex * 5 + index)));
});

// Original mixed-skill entrance practice; the Kanji Challenge is a bonus.
const mixedEntranceNames = ["Words in Context", "Grammar", "Dialogue", "Reading", "Word Order", "Writing", "Kanji Challenge"];
const mixedEntranceBoards = [
  [
    [
      ["Complete: We put the books back on the ___. (shelf / roof / road)", "shelf"],
      ["Complete: The station is far away, so we will ___ a bus. (take / wear / open)", "take"],
      ["Complete: Please speak more ___. I cannot hear you. (loudly / early / slowly)", "loudly"],
      ["Complete: This bag is too ___ for me to carry. (heavy / sweet / empty)", "heavy"],
      ["Complete: Bring a bottle you can use ___. We do not need a new one each time. (again / outside / yesterday)", "again"]
    ],
    [
      ["Choose the correct form: Aya ___ soccer after school every Tuesday. (plays / play / playing)", "plays"],
      ["Write the negative form with do not: I watch TV before school.", "I do not watch TV before school."],
      ["Complete with the past form of bring: I ___ lunch from home yesterday.", "brought"],
      ["Complete to mean 「机の上に本が2冊あります。」: There ___ two books on the desk. (is / are)", "are"],
      ["Choose the correct form: Look! The children ___ in the park now. (run / ran / are running)", "are running"]
    ],
    [
      ["A: Is this your umbrella?\nB: ___\nSay no, then say it belongs to Mei.", "Example: No, it isn't. It's Mei's."],
      ["A: When do you practice the piano?\nB: ___\nSay after dinner.", "Example: I practice the piano after dinner."],
      ["A: The library opens at nine.\nB: ___\nAsk what time it closes.", "Example: What time does it close?"],
      ["A: Can I try this game?\nB: ___\nSay yes and ask A to wait one minute.", "Example: Yes, you can. Please wait a minute."],
      ["A: I don't know where to put this box.\nB: ___\nSay you can help and tell A to put it by the door.", "Example: I can help. Please put it by the door."]
    ],
    [
      ["Art Club: Tuesday, 4:00 p.m. Bring a pencil. Meet in Room 3.\nWhere do club members meet?", "They meet in Room 3."],
      ["Store notice: Open from 10 a.m. to 6 p.m. Closed on Monday.\nOn which day is the store closed?", "It is closed on Monday."],
      ["Kenji and Mina planned to play outside. Then it started to rain. Kenji found a deck of cards, and they played a game indoors.\nWhat did they do after it started to rain?", "They played a card game indoors."],
      ["Hi, Eli. I have your blue notebook. I will give it to you at lunch. Please come to the library at 12:40. — Maki\nWhy does Maki want to meet Eli?", "Maki wants to give Eli the blue notebook back."],
      ["Nao went to the gym to meet her sister. A sign said the gym was closed. Then Nao saw her sister's message: 'I'm by the school gate. Please come here.'\nWhere should Nao go next?", "She should go to the school gate."]
    ],
    [
      ["Put all the words in order: under / the / is / cat / the / chair\nStart with The cat.", "The cat is under the chair."],
      ["Put all the words in order: play / can / your / guitar / brother / the\nMake a yes-or-no question.", "Can your brother play the guitar?"],
      ["Put all the words in order: does / home / time / what / she / get\nMake a question.", "What time does she get home?"],
      ["Put all the words in order: not / lunch / they / eating / are\nStart with They.", "They are not eating lunch."],
      ["Put all the words in order: yesterday / you / the / did / find / key / where\nMake a question.", "Where did you find the key yesterday? (Accept natural placement of 'yesterday'.)"]
    ],
    [
      ["Write one sentence about a food you like. Begin with I like.", "Example: I like strawberries."],
      ["Write one sentence inviting a friend to play a game with you. Begin with Let's.", "Example: Let's play cards."],
      ["Write two sentences about yesterday. Say what you did and where you did it.", "Example: I read a book yesterday. I read it at home."],
      ["Write a two-sentence message to a friend. Say where to meet and what time to meet.", "Example: Let's meet at the bike rack. Please come at three."],
      ["Tell a new classmate about one thing in your classroom. Write two sentences about where it is and how people use it.", "Example: A large map is near the front door. We use it in our geography lessons."]
    ],
    [
      ["How do you read 「木漏れ日」?", "こもれび", "葉の間を通ってさす光"],
      ["How do you read 「一輪車」?", "いちりんしゃ", "車輪が一つの乗り物"],
      ["How do you read 「灯台」?", "とうだい", "海を行く船の目印"],
      ["How do you read 「七夕」?", "たなばた", "短冊に願いを書く行事"],
      ["How do you read 「五月雨」?", "さみだれ", "梅雨のころの雨"]
    ]
  ],
  [
    [
      ["Complete: Please ___ the window before you leave. (close / lend / invite)", "close"],
      ["Complete: The teacher will ___ our group into two teams. (divide / follow / remember)", "divide"],
      ["Complete: It was ___ to read the sign because the room was dark. (difficult / ready / useful)", "difficult"],
      ["Complete: The bus was late, so we did not ___ at the stadium until noon. (arrive / agree / return)", "arrive"],
      ["Complete: The desk was too wide to go ___ the doorway. (through / toward / around)", "through"]
    ],
    [
      ["Choose the correct form: I want ___ how to make bread. (learn / learning / to learn)", "to learn"],
      ["Complete to mean 「この川はあの川より長いです。」: This river is ___ than that one. (longer / longest / as long)", "longer"],
      ["Choose the correct form: You ___ touch this painting. It is against the rules. (mustn't / should / may)", "mustn't"],
      ["Complete: When my father called at seven, I ___ dinner. (was cooking / am cooking / cook)", "was cooking"],
      ["Complete with one word to mean 「駅に行く道を教えてください。」: Please tell me ___ to get to the station.", "how"]
    ],
    [
      ["A: Could you open the window?\nB: ___\nSay yes politely.", "Example: Of course."],
      ["A: I have a stomachache.\nB: ___\nSuggest that A talk to the school nurse.", "Example: You should talk to the school nurse."],
      ["A: Why did you bring two pencils?\nB: ___\nExplain that one is for a friend.", "Example: Because one is for my friend."],
      ["A: Which bus should I take to the sports center?\nB: ___\nTell A to take Bus 2 and get off at North Park.", "Example: Take Bus 2 and get off at North Park."],
      ["A: I can't come to the meeting on Friday.\nB: ___\nTry moving the meeting to Monday, and ask whether that works.", "Example: How about moving the meeting to Monday? Would that work for you?"]
    ],
    [
      ["Museum Workshop: Family tickets are available at the door until 1 p.m. The workshop starts at 1:30 p.m.\nCan you buy a ticket at the door at 1:15 p.m.?", "No. You can buy a ticket at the door only until 1 p.m."],
      ["Riku wanted to buy a sandwich. The shop had none left, so he bought rice balls instead.\nWhat did he buy?", "He bought rice balls."],
      ["Library volunteers check books at 3:15 on Thursday. If you want to volunteer, send an email to Ms. Kim before Wednesday.\nYou want to volunteer. What must you do, and by when?", "Email Ms. Kim before Wednesday."],
      ["Ada was going to draw a map for visitors. Instead, she took photos of the doors on the route. At each turn, she added an arrow to show where to go.\nWhat did Ada use instead of a map?", "She used photos with arrows."],
      ["The club usually practices outside on Fridays. This Friday the field will be wet, so the first team will practice inside from three to four. The second team can enter only after the first team has finished.\nWhat is the earliest time the second team can enter?", "At four o'clock (4 p.m.)."]
    ],
    [
      ["Put all the words in order: to / wants / the / he / join / club / drama", "He wants to join the drama club."],
      ["Put all the words in order: cooking / when / the / was / doorbell / rang / Mika\nStart with Mika.", "Mika was cooking when the doorbell rang."],
      ["Use all the words except one: to / can / help / could / you / me / bus / stop / find / the\nMake a polite question. Start with Could.", "Could you help me to find the bus stop? (Extra word: can.)"],
      ["Put all the words in order: than / this / mine / much / camera / smaller / is\nStart with This.", "This camera is much smaller than mine."],
      ["Put all the words in order: me / where / you / could / the / tell / washroom / is\nStart with Could.", "Could you tell me where the washroom is?"]
    ],
    [
      ["Write one sentence about what you want to learn this year. Begin with I want to.", "Example: I want to learn to cook pasta."],
      ["Write two sentences about a useful thing at home. Say what it is and how you use it.", "Example: We have a calendar in the kitchen. I use it to check my family's plans."],
      ["Tell a friend how to get somewhere in your school. Write two instructions.", "Example: Walk past the main office. Turn right at the stairs."],
      ["Choose a book or a film to recommend to a friend. Write two sentences, with one reason.", "Example: I recommend the book I read last week. The story made me laugh."],
      ["Write at least 20 words to a classmate who missed a club meeting. Include what you decided and what your classmate should do next.", "Example: At today's meeting, we decided to make a poster about recycling. Please bring some old magazines on Tuesday so that we can cut out pictures."]
    ],
    [
      ["How do you read 「雨宿り」?", "あまやどり", "雨がやむまで屋根の下にいること"],
      ["How do you read 「素足」?", "すあし", "靴下などを着けていない足"],
      ["How do you read 「時雨」?", "しぐれ", "秋の終わりから冬の初めにさっと降る雨"],
      ["How do you read 「春雨」? Read it as the weather word.", "はるさめ", "春にしとしと降る雨"],
      ["How do you read 「山車」?", "だし", "祭りで引き回す飾りのある車"]
    ]
  ],
  [
    [
      ["Complete: Could you ___ the difference between the two plans? (explain / spend / forget)", "explain"],
      ["Complete: We did not have enough seats, so we asked the library to ___ six extra chairs. (provide / prevent / protect)", "provide"],
      ["Complete: The instructions were ___, so several people took the wrong path. (unclear / unfair / unusual)", "unclear"],
      ["Complete: The students collected ___ before deciding which design worked best. (evidence / advice / equipment)", "evidence"],
      ["Complete: The meeting is ___: you can attend if you want but do not have to. (optional / necessary / suitable)", "optional"]
    ],
    [
      ["Choose the correct form: I have ___ the same dictionary since April. (use / using / used)", "used"],
      ["Choose the correct form: The letters ___ by our class yesterday. (wrote / were written / have written)", "were written"],
      ["Choose the word that fits: This is the friend ___ helped me find my bike. (who / where / when)", "who"],
      ["Complete the second sentence to keep the same meaning. Use one word.\nThe box is so heavy that I cannot lift it.\nThe box is ___ heavy for me to lift.", "too"],
      ["Complete the question without adding words other than the correct form of leave: Do you know what time the first train usually ___ in the morning?", "leaves"]
    ],
    [
      ["A: How long have you played the guitar?\nB: ___\nAnswer using for and two years.", "Example: I have played it for two years."],
      ["A: I missed what you said about tomorrow's trip.\nB: ___\nOffer to send the schedule and ask for A's email address.", "Example: I can send you the schedule. Could you give me your email address?"],
      ["A: The sign says 'No Food or Drinks.' Is water OK?\nB: ___\nSay you aren't sure and suggest asking a staff member.", "Example: I'm not sure. Let's ask a staff member."],
      ["A: Can we meet at one on Saturday?\nB: I have basketball practice until two. ___\nSuggest three o'clock and ask A if it works.", "Example: How about three? Does that work for you?"],
      ["A: We should put all our posters near the gym.\nB: ___\nSuggest putting some at the main entrance instead and give a reason.", "Example: Let's also put some at the main entrance. Visitors can see them when they arrive."]
    ],
    [
      ["Cycling Workshop: Sign in at the green tent before you go to the practice area. You do not need to bring a bike, but everyone must bring a helmet.\nWhat must participants bring?", "A helmet."],
      ["Sora was going to give up on a paper bridge. It held only two coins. Then her partner folded the edges and showed her that the same sheet could hold eight coins.\nWhat change made the bridge stronger?", "Folding the edges of the sheet."],
      ["Tomo's group first made a video showing every step of their project. Some students who watched it could not find the instructions they needed. The group divided the video into short parts and gave each part a clear title.\nHow did the group make the video easier to use?", "They divided it into short parts and gave each part a clear title."],
      ["A reading club gave new members long novels first, hoping they would enjoy a challenge. Few of them finished. The club began by offering a choice of short stories. More members finished a story, and several later asked to try longer books.\nWhat change helped new members start to read more?", "Offering a choice of short stories first."],
      ["For a science project, Saki compared two seedlings. Both had the same soil and were given the same amount of water at the same time each day. One was placed under a lamp and the other was placed away from it. After two weeks, the plant nearer the lamp was taller.\nWhich condition did Saki change? Explain why she kept the other conditions the same.", "She changed the plants' positions relative to the lamp. Keeping other conditions the same helped her test the effect of that change."]
    ],
    [
      ["Put all the words in order: was / this / made / wood / of / box\nStart with This.", "This box was made of wood."],
      ["Use all the words except one: the / I / book / during / costs / much / need / know / to / how\nStart with I.", "I need to know how much the book costs. (Extra word: during.)"],
      ["Put all the words in order: picture / the / she / took / saw / I\nStart with I and make one sentence.", "I saw the picture she took."],
      ["Put all the words in order: studied / your / has / French / long / sister / how\nAsk about the length of time.", "How long has your sister studied French?"],
      ["Put all the words in order: nobody / was / when / the / posted / message / knows\nStart with Nobody.", "Nobody knows when the message was posted."]
    ],
    [
      ["Write one sentence about a place you have never visited but would like to visit.", "Example: I have never visited Okinawa, but I would like to go there."],
      ["Write a short note to a teacher. Say what you have lost and where you think you left it.", "Example: I have lost my pencil case. I think I left it in the science room."],
      ["Write two sentences suggesting one change to make the school easier for new students to use. Give one reason.", "Example: We should add a simple map at the entrance. It would help new students find their rooms."],
      ["Write at least 25 words to a friend who wants to reduce waste at lunch. Suggest one specific action and explain how it would help.", "Example: You could bring a cloth bag for your lunch instead of using a new plastic bag each day. You can wash it and use it again."],
      ["Should students choose some of the books they read in class? Take a position, give a reason, and add a specific example. Write at least 30 words.", "Example: I think students should choose some of their books. They will find it easier to keep reading if the topic interests them. A student who loves sports could choose a story about a team."]
    ],
    [
      ["How do you read 「海原」?", "うなばら", "広く見渡せる海"],
      ["How do you read 「暁」?", "あかつき", "夜が明けるころ"],
      ["How do you read 「徒然」?", "つれづれ", "することがなく、もの思いにふけるさま"],
      ["How do you read 「名残」?", "なごり", "過ぎたあとに残るもの"],
      ["How do you read 「言質」?", "げんち", "後から証拠となる言葉"]
    ]
  ]
];
mixedEntranceBoards.forEach((categories, gradeIndex) => {
  grammarSets[gradeIndex].push({
    label: "Entrance Prep: Mixed Skills",
    note: "New original review across six English skills. Give teams extra time to read and write. Kanji is a bonus, not part of the English exam.",
    names: mixedEntranceNames,
    categories
  });
});

const scores = [0, 0, 0, 0];
const team = byId("quiz-team");
const grade = byId("quiz-grade");
const setSelect = byId("quiz-set");
const setNote = byId("quiz-set-note");
const hintText = byId("question-hint");
const limit = byId("time-limit");
const timerToggle = byId("timer-toggle");
const timerReset = byId("timer-reset");
const used = new Set();
let active = null;
let deadline = 0;
let remaining = 0;
let clock = null;

function currentSet() {
  return grammarSets[Number(grade.value)][Number(setSelect.value)];
}
function fillSetOptions(selected = 0) {
  const sets = grammarSets[Number(grade.value)];
  setSelect.replaceChildren(...sets.map((set, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = set.label;
    return option;
  }));
  setSelect.value = String(Math.min(selected, sets.length - 1));
  setNote.textContent = currentSet().note;
}
function selectedTeams() {
  return Array.from(team.querySelectorAll("input:checked"), input => Number(input.value));
}
function updateScoringButton() {
  byId("quiz-correct").disabled = !selectedTeams().length;
}
team.addEventListener("change", updateScoringButton);
function showScores() {
  const checked = new Set(selectedTeams());
  team.replaceChildren(...scores.map((_, index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = index;
    input.checked = checked.has(index);
    label.append(input, "Team " + (index + 1));
    return label;
  }));
  updateScoringButton();
  byId("scores").replaceChildren(...scores.map((score, index) => {
    const entry = document.createElement("div");
    const label = document.createElement("dt");
    const value = document.createElement("dd");
    label.textContent = "Team " + (index + 1);
    value.textContent = String(score);
    entry.append(label, value);
    return entry;
  }));
  byId("remove-team").disabled = scores.length <= 4;
}
byId("add-team").addEventListener("click", () => {
  scores.push(0);
  showScores();
});
byId("remove-team").addEventListener("click", () => {
  if (scores.length <= 4) return;
  if (scores.at(-1) && !window.confirm("Remove the last team and its points?")) return;
  scores.pop();
  showScores();
});

function stopClock() {
  if (clock !== null) clearInterval(clock);
  clock = null;
}
function showClock() {
  const seconds = Math.ceil(remaining / 1000);
  byId("timer").textContent = Number(limit.value) === 0 ? "—" :
    Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  timerToggle.textContent = clock === null && remaining < Number(limit.value) * 1000 ? "Resume" : "Pause";
  timerToggle.disabled = !active || byId("reveal").hidden || remaining <= 0 || !Number(limit.value);
  timerReset.disabled = !active || byId("reveal").hidden || !Number(limit.value);
}
function tick() {
  remaining = Math.max(0, deadline - performance.now());
  if (remaining === 0) {
    stopClock();
    byId("timer-status").textContent = "Time’s up!";
  }
  showClock();
}
function startClock() {
  deadline = performance.now() + remaining;
  clock = setInterval(tick, 100);
  showClock();
}
function resetClock(run = false) {
  stopClock();
  remaining = Number(limit.value) * 1000;
  byId("timer-status").textContent = "";
  if (run && remaining > 0) startClock();
  else showClock();
}
limit.addEventListener("change", () => resetClock(Boolean(active && !byId("reveal").hidden)));
timerReset.addEventListener("click", () => resetClock(true));
timerToggle.addEventListener("click", () => {
  if (clock === null) startClock();
  else {
    tick();
    stopClock();
    showClock();
  }
});

function renderBoard() {
  const board = byId("quiz-board");
  const row = board.tHead.rows[0] ?? board.tHead.insertRow();
  const columnNames = currentSet().names ?? names;
  row.replaceChildren(...columnNames.map(name => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = name;
    return cell;
  }));
  const body = board.tBodies[0];
  body.replaceChildren();
  values.forEach((point, level) => {
    const questionRow = body.insertRow();
    columnNames.forEach((name, category) => {
      const key = category + "-" + level;
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.question = key;
      button.textContent = used.has(key) ? "Done" : point;
      button.disabled = used.has(key);
      button.setAttribute("aria-label", name + ", " + point + " points" + (button.disabled ? ", already played" : ""));
      button.addEventListener("click", () => openQuestion(category, level, key, point));
      questionRow.insertCell().append(button);
    });
  });
}

function openQuestion(category, level, key, point) {
  if (active) {
    byId("quiz-status").textContent = "Finish this question first.";
    return;
  }
  const [prompt, answer, hint] = currentSet().categories[category][level];
  active = {key, point};
  grade.disabled = setSelect.disabled = true;
  team.querySelectorAll("input").forEach(input => { input.checked = false; });
  updateScoringButton();
  byId("quiz-status").textContent = "";
  byId("question-title").textContent = (currentSet().names ?? names)[category] + " / " + point + " points";
  const questionText = byId("question-text");
  questionText.replaceChildren(...prompt.split(/(「[^」]+」)/u).map(part => {
    if (!part.startsWith("「")) return document.createTextNode(part);
    const sourceText = document.createElement("span");
    sourceText.lang = "ja";
    sourceText.textContent = part;
    return sourceText;
  }));
  hintText.textContent = hint ? "ヒント： " + hint : "";
  hintText.hidden = !hint;
  byId("quiz-answer").lang = hint ? "ja" : "en";
  byId("quiz-answer").textContent = answer;
  byId("quiz-answer").hidden = byId("grade-quiz").hidden = true;
  byId("reveal").hidden = false;
  byId("question").hidden = false;
  resetClock(true);
  byId("question-title").focus();
}
byId("reveal").addEventListener("click", () => {
  stopClock();
  byId("quiz-answer").hidden = byId("grade-quiz").hidden = false;
  byId("reveal").hidden = true;
  showClock();
  team.querySelector("input")?.focus();
});
function finish(correct) {
  if (!active) return;
  const selected = correct ? selectedTeams() : [];
  if (correct && !selected.length) return;
  selected.forEach(index => { scores[index] += active.point; });
  byId("quiz-status").textContent = selected.length
    ? selected.map(index => "Team " + (index + 1)).join(", ") + ": +" + active.point + " points each."
    : "No points.";
  used.add(active.key);
  active = null;
  grade.disabled = setSelect.disabled = false;
  byId("question").hidden = true;
  renderBoard();
  showScores();
  resetClock();
  (byId("quiz-board").querySelector("button:not(:disabled)") ?? byId("quiz-reset")).focus();
}
byId("quiz-correct").addEventListener("click", () => finish(true));
byId("quiz-pass").addEventListener("click", () => finish(false));
function resetGame() {
  active = null;
  grade.disabled = setSelect.disabled = false;
  used.clear();
  scores.fill(0);
  byId("question").hidden = true;
  byId("quiz-status").textContent = "";
  setNote.textContent = currentSet().note;
  renderBoard();
  showScores();
  resetClock();
}
let previousGrade = grade.value;
let previousSet = "0";
grade.addEventListener("change", () => {
  if ((active || used.size) && !window.confirm("Changing the grade resets the quiz and scores. Continue?")) {
    grade.value = previousGrade;
    return;
  }
  previousGrade = grade.value;
  fillSetOptions();
  previousSet = setSelect.value;
  resetGame();
});
setSelect.addEventListener("change", () => {
  if ((active || used.size) && !window.confirm("Changing the grammar set resets the quiz and scores. Continue?")) {
    setSelect.value = previousSet;
    return;
  }
  previousSet = setSelect.value;
  resetGame();
});
byId("quiz-reset").addEventListener("click", () => {
  if ((active || used.size) && !window.confirm("Reset the quiz and scores?")) return;
  resetGame();
});

fillSetOptions();
resetGame();
