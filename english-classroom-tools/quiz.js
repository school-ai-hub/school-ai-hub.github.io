const screenToggle = document.querySelector("#fullscreen");
const screenRoot = document.documentElement;
function syncScreen() {
  const active = Boolean(document.fullscreenElement) || screenRoot.classList.contains("presentation");
  screenToggle.textContent = active ? "Exit Full Screen" : "Full Screen";
  screenToggle.setAttribute("aria-pressed", String(active));
}
screenToggle.addEventListener("click", async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else if (screenRoot.classList.contains("presentation")) screenRoot.classList.remove("presentation");
  else {
    try {
      if (!screenRoot.requestFullscreen) throw Error("fullscreen unavailable");
      await screenRoot.requestFullscreen();
    } catch { screenRoot.classList.add("presentation"); }
  }
  syncScreen();
});
document.addEventListener("fullscreenchange", syncScreen);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    screenRoot.classList.remove("presentation");
    syncScreen();
  }
});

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
      [["Write 7 in English.","seven"],["Write 13 in English.","thirteen"],["Write 20 in English.","twenty"],["Say this date: May 5.","May fifth"],["Say this time: 8:30.","eight thirty"]],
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
      [["Complete: I ___ to a temple. (go)","went"],["Make a question: You ate sushi.","Did you eat sushi?"],["Complete: I ___ baking a cake now.","am"],["Make a yes–no question: You are decorating the room.","Are you decorating the room?"],["Complete: I ___ shopping at three yesterday. (be)","was"]],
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
      [["Complete: I ___ Busan last week. (visit)","visited"],["Complete: They ___ interested in Japan. (be)","were"],["Join with when: I study Japanese. I have free time.","I study Japanese when I have free time."],["Complete: She looked ___. (happily / happy)","happy"],["Make a question: Your trip was fun.","How was your trip?"]],
      [["Ask about a friend's trip.","How was your trip?"],["Say what you did last Sunday.","I [past verb] last Sunday."],["Say what you do when you have free time.","When I have free time, I [verb]."],["Describe how someone looked.","He/She looked happy."],["Give two details from a short diary entry.","I [past verb]. It was [adjective]."]],
      [["Write 215 in English.","two hundred fifteen"],["Write 1,000 in English.","one thousand"],["Say this date: April 18.","April eighteenth"],["Say this time: 9:25.","nine twenty-five"],["Say the year 2012.","twenty twelve / two thousand twelve"]],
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
      [["Complete: I have lived here ___ 2020.","since"],["Complete: I have studied English ___ three years.","for"],["Complete: I have been ___ since six. (study)","studying"],["Rewrite with how to: how I can use it","how to use it"],["Make a question for duration.","How long have you lived here?"]],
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
  row.replaceChildren(...names.map(name => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = name;
    return cell;
  }));
  const body = board.tBodies[0];
  body.replaceChildren();
  values.forEach((point, level) => {
    const questionRow = body.insertRow();
    names.forEach((name, category) => {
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
  byId("question-title").textContent = names[category] + " / " + point + " points";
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
grade.addEventListener("change", () => {
  if ((active || used.size) && !window.confirm("Changing the grade resets the quiz and scores. Continue?")) {
    grade.value = previousGrade;
    return;
  }
  previousGrade = grade.value;
  fillSetOptions();
  resetGame();
});
let previousSet = "0";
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
