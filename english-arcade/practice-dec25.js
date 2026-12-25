/* Site-authored expansion. Additions only: no changes to existing IDs, categories or save data. */
(()=>{
'use strict';
// Grade and tier headers; vocabulary answers are one playable word (ASCII letters).
const vocabulary=`
3 0
drum|ばちや手でたたくドラム
panda|白黒のパンダ
sock|片方のくつ下
truck|荷物を運ぶトラック
tent|キャンプで使うテント
fox|キツネ
seal|海の動物アザラシ
swan|ハクチョウ
crab|カニ
grape|ぶどう一粒
3 1
skirt|服のスカート
peach|果物のモモ
lemon|レモン
goat|ヤギ
sheep|ヒツジ
shark|サメ
whale|クジラ
camel|ラクダ
doll|人の形をした遊び用の人形
swing|公園のブランコ
3 2
crayon|絵をかくクレヨン
balloon|ふくらませて遊ぶ風船
guitar|弦をはじくギター
turtle|カメ
zebra|しま模様のシマウマ
koala|木の上で暮らすコアラ
dolphin|イルカ
kangaroo|カンガルー
helmet|頭を守るヘルメット
scarf|首に巻くスカーフ
4 0
bean|豆一粒
plum|果物のスモモ
glue|ものを貼り付けるのり
fork|食事用のフォーク
bowl|深めの食器のおわん
flag|風になびく旗
goose|鳥のガチョウ
mole|土の中にすむモグラ
toad|ヒキガエル
deer|シカ
4 1
tulip|花のチューリップ
ribbon|飾りに結ぶリボン
ladder|上り下りするはしご
glove|片方の手袋
pearl|貝にできる真珠
mango|果物のマンゴー
towel|水気をふくタオル
tooth|歯1本
snail|殻を背負ったカタツムリ
basket|物を入れるバスケット
4 2
pancake|フライパンで焼くパンケーキ
penguin|鳥のペンギン
triangle|三角形
snowman|雪だるま
cucumber|野菜のキュウリ
sandwich|具をパンではさんだサンドイッチ
backpack|背負うリュックサック
pineapple|果物のパイナップル
butterfly|チョウ
hamster|動物のハムスター
5 0
claw|動物の鋭い爪
fin|魚のひれ
fur|動物の毛皮
moth|チョウに似たガ
twig|木の小枝
nest|鳥が卵を産む巣
clay|工作などで使う粘土
tape|貼り付けに使うテープ
bark|木の表面をおおう樹皮
root|植物の根
5 1
branch|木の枝
stem|草花の茎
petal|花びら一枚
wasp|細い腰のあるハチ
lizard|トカゲ
beetle|甲虫
moss|コケ
leash|犬などにつける引きひも
cloth|素材としての布
chick|鳥のひな
5 2
squirrel|木に上るリス
peacock|尾羽を広げるオスのクジャク
jellyfish|海にすむクラゲ
dragonfly|トンボ
starfish|星の形に似たヒトデ
octopus|海の動物タコ
hedgehog|針のような毛で体を守るハリネズミ
lobster|大型の海のエビの仲間のロブスター
spider|八本足のクモ
cactus|サボテン
6 0
wave|別れやあいさつで手を振る
pack|荷物をかばんなどに詰める
peel|果物などの皮をむく
stir|スプーンなどでかき混ぜる
clip|クリップで留める
sort|種類ごとに分ける
brush|ブラシをかける
weigh|重さを量る
point|指でさし示す
collect|物を集める
6 1
polish|表面を磨いてつやを出す
cheer|声を出して応援する
share|物などを分け合う
mend|破れた布などを縫って直す
stack|物を上に重ねて積む
pour|液体を注ぐ
clap|拍手する
strum|弦をかき鳴らす
guess|はっきり分からないことを推測する
rinse|水ですすぐ
6 2
rebuild|建物などを建て直す
prepare|あらかじめ準備する
decorate|飾りつける
practice|技能を身につけるため練習する（米語）
explain|分かりやすく説明する
balance|バランスをとる
stretch|手足などを伸ばす
improve|今よりよくする
compare|違いや共通点を比べる
describe|どんなものか言葉で説明する
7 0
locker|荷物を入れるロッカー
chapter|本や教材の章
page|本やノートの1ページ
folder|書類をまとめるフォルダー
pupil|学校で学ぶ児童・生徒
score|テストや競技の得点
quiz|小テスト・クイズ
grade|学校での学年
label|中身や名前を示すラベル
chalk|黒板に書くチョーク
7 1
complete|最後まで仕上げる
invite|人を行事などに誘う
happen|出来事が起こる
find|探していたものを見つける
become|ある状態になる
leave|ある場所を出発する
carry|物を持って運ぶ
discover|知られていなかったことを見つける
receive|届けられたものを受け取る
decide|どうするか決める
7 2
practice|技能を上げるための練習（名詞）
project|一定の目的を持つ計画や活動
partner|一緒に活動する相手
topic|話題・題目
speech|人前でするスピーチ
schedule|時刻や予定を記した計画表
entrance|建物などの入口
member|グループの一員
pronounce|語や音を発音する
rehearse|本番前に通して練習する
8 0
passenger|乗り物に乗っている乗客
luggage|旅行かばんなどの手荷物（総称）
journey|ある場所から別の場所への旅
subway|地下鉄（米語）
suitcase|旅行用のスーツケース
tourist|観光で訪れる人
reception|ホテルなどの受付
booking|乗車や宿泊などの予約
baggage|旅行などの荷物（不可算名詞）
border|国や地域を隔てる境界
8 1
capacity|部屋などに入れる最大人数
entrance|建物に入るための入口
available|利用できる状態の
confirm|内容や予定が確かなものか確認する
deliver|品物を相手に届ける
handout|授業などで配るプリント
chapter|本の内容を分けた章
poster|壁などに掲示するポスター
workshop|実習や共同作業を行う講習会
presentation|資料などを使った発表
8 2
accommodation|旅行中に泊まる宿泊施設
appointment|日時を決めて人に会う約束
postpone|予定をあとに延ばす
delay|予定より遅らせる
direction|進む方向（単数）
location|物や場所がある位置
receptionist|受付を担当する人
vehicle|人や物を運ぶ車両
connection|別の列車などへの乗り継ぎ
reservation|席などを確保する予約
9 0
issue|社会などで話し合うべき問題
cause|出来事を起こした原因
effect|ある行動から生じる影響
choice|選択肢または選ぶこと
right|人が持つ権利（単数）
volunteer|自分から進んで活動に参加する人
concern|心配に思うこと
aim|達成したい目的
solution|問題を解決する方法
audience|発表や公演を聞いたり見る人々
9 1
evidence|考えを裏づける証拠
average|いくつかの数をならした平均
trend|時間とともに見える変化の傾向
result|実験や取り組みの結果
chart|数値や情報をまとめた図表
contrast|異なる点に注目して対比する
attitude|物事に対する考え方や態度
policy|組織などがとる方針
response|質問などに対する応答
factor|ある結果に影響する要因
9 2
estimate|正確な数が分からないときにおおよその値を見積もる
compare|共通点や違いを見つけるために比べる
preserve|価値あるものを失わないよう保存する
reduce|量や数を減らす
avoid|望ましくないことを避ける
recommend|よいと思うものを勧める
benefit|あることから得られる利益や利点
alternative|もとの案に代えて選べる方法（名詞）
perspective|物事を見る立場や視点
responsibility|引き受けたことを果たす責任
`;
// Topic | English (complete) | Japanese | missing word | two distractors | focused hint
const sentences=`
3 0
日常表現|Hello, little fox!|こんにちは、小さなキツネさん！|Hello,|Goodbye,|Sorry,|こんにちはは Hello。
日常表現|Good evening.|こんばんは。|evening|morning|afternoon|夜のあいさつは Good evening。
日常表現|Blue, please.|青をください。|Blue,|Red,|Pink,|青は blue です。
日常表現|Bye for now.|では、またね。|Bye|Thanks|Hello|Bye for now は別れのあいさつです。
3 1
日常表現|I like grapes.|私はぶどうが好きです。|grapes|plums|dogs|ぶどうは grape。好きな物を伝えるときは複数形も使えます。
日常表現|It is a goat.|それはヤギです。|goat|fox|bird|ヤギは goat です。
日常表現|Point to pink.|ピンクを指さして。|pink|black|white|pink はピンク色です。
日常表現|A red drum.|赤いドラム。|red|blue|green|色は物の名前の前。赤は red。
3 2
日常表現|I see three crabs.|カニが3匹見えます。|three|two|four|three は3。crabs はカニが複数です。
日常表現|Show me the doll.|その人形を見せて。|doll|sock|cup|Show me は「私に見せて」。doll は人形です。
日常表現|A scarf for you.|あなたにスカーフをどうぞ。|you|me|us|for you は「あなたに」です。
日常表現|Where is my drum?|私のドラムはどこですか。|Where|What|Who|場所を聞くときの決まり文句は Where is ...?。
4 0
日常表現|Go to the door.|ドアのところへ行って。|door|desk|window|door はドア、desk は机です。
日常表現|Open the box.|箱を開けて。|Open|Close|Point|open は開ける、close は閉めるです。
日常表現|I want a fork.|フォークが欲しいです。|fork|spoon|plate|fork はフォークです。
日常表現|What color is it?|それは何色ですか。|color|day|time|What color ...? は色を聞く表現。
4 1
日常表現|I have two towels.|私はタオルを2枚持っています。|two|three|five|two は2。タオルは towels と表します。
日常表現|Can you clap?|手をたたけますか。|clap|swim|dance|clap は手をたたく動きです。
日常表現|How many beans?|豆はいくつ？|many|old|much|数えられる豆の数は How many ...? で聞けます。
日常表現|Let's draw a triangle.|三角形をかこう。|triangle|circle|square|triangle は三角形、square は正方形です。
4 2
日常表現|I want the yellow ribbon.|その黄色いリボンが欲しいです。|yellow|blue|red|yellow は黄色です。
日常表現|A dolphin can swim.|イルカは泳ぐことができます。|swim|fly|clap|can swim は「泳げる」です。
日常表現|Is that your scarf?|あれはあなたのスカーフですか。|your|my|our|your は「あなたの」、my は「私の」です。
日常表現|We like sunny days.|私たちは晴れの日が好きです。|sunny|snowy|rainy|sunny は晴れた様子です。
5 0
日常表現|I want a green notebook.|緑のノートが欲しいです。|green|pink|gray|green は緑。色を表す語は notebook の前です。
日常表現|We can make a kite.|私たちはたこを作れます。|make|makes|made|can の次には動詞のもとの形が来ます。
日常表現|That is a nest.|あれは鳥の巣です。|nest|leaf|fish|鳥の巣は a nest です。
日常表現|Do you like mangoes?|マンゴーは好きですか。|like|likes|liking|Do you like ...? は好みをたずねる形。
5 1
日常表現|I see a long branch.|長い木の枝が見えます。|branch|root|petal|branch は木の枝です。root は根です。
日常表現|What time is lunch?|昼食は何時ですか。|time|color|food|時刻を聞くときは What time ...? を使います。
日常表現|I get up at seven.|私は7時に起きます。|at|on|from|「7時に」と時刻を指定するときは at seven。
日常表現|This is my favorite song.|これは私のお気に入りの歌です。|favorite|first|last|お気に入りの曲は my favorite song。
5 2
日常表現|Where is the yellow bus?|黄色いバスはどこですか。|Where|When|Who|Where is ...? は場所をたずねます。
日常表現|Can you show me the way?|道を教えてくれますか。|show|shows|showed|show me the way で「私に道を教える」。
日常表現|The bed is under the window.|ベッドは窓の下にあります。|under|above|behind|位置の「下に」は under。
日常表現|Our class starts on Monday.|私たちのクラスは月曜日に始まります。|on|at|from|何曜日に、は on Monday の形です。
6 0
日常表現|I have a small red bag.|私は小さな赤いかばんを持っています。|small|big|new|small red bag の順で、大きさのあとに色を言います。
日常表現|We live near a park.|私たちは公園の近くに住んでいます。|near|in|across|near は「〜の近くに」です。
日常表現|Can you carry this box?|この箱を運べますか。|carry|carries|carried|Can you のあとはもとの形 carry。
日常表現|This box has three handles.|この箱には取っ手が3つあります。|has|have|is|物が一つで「〜を持っている」なら This box has ...。
6 1
日常表現|I watched a movie yesterday.|私は昨日映画を見ました。|watched|watch|watches|yesterday は昨日なので watched。
日常表現|We went to town by bus.|私たちはバスで町へ行きました。|by|to|on|乗り物での移動は by bus。
日常表現|What did you find there?|あなたはそこで何を見つけましたか。|find|found|finds|思い出を質問するとき、did のあとは find の形です。
日常表現|She likes art and music.|彼女は美術と音楽が好きです。|likes|like|liking|主語が She の「好き」は likes。
6 2
日常表現|I want to help my team.|私はチームの役に立ちたいです。|to|at|with|want to help は「助けたい」。
日常表現|The children are playing outside.|子どもたちは外で遊んでいます。|playing|play|played|今していることは are playing と言えます。
日常表現|My brother does not like rain.|兄は雨が好きではありません。|does|do|is|三人称で「好きではない」は does not like。
日常表現|My birthday is in July.|私の誕生日は7月です。|in|at|on|月の「〜に」は in July。
7 0
be動詞|Those are our classroom maps.|あれらは私たちの教室の地図です。|are|is|am|Those は複数なので are。
一般動詞|Mika practices the drums on Fridays.|ミカは毎週金曜日にドラムの練習をします。|practices|practice|practicing|一人の人 Mika が主語の習慣なので practices。
助動詞|My cousin can make paper boxes.|いとこは紙の箱を作れます。|make|makes|made|can のあとは動詞の原形 make。
場所|The notice is above the clock.|お知らせは時計の上のほうにあります。|above|under|behind|above はすぐ接していなくても「上のほうに」。
7 1
否定文|Ken does not eat lunch here.|ケンはここで昼食を食べません。|does|do|is|一人が主語の現在の否定文は does not。
疑問文|When do they clean this room?|彼らはいつこの部屋を掃除しますか。|When|How|Why|時を聞く疑問詞は When。
進行形|A student is drawing a bird.|一人の生徒が鳥をかいています。|drawing|draw|draws|今の動作は is ＋ ing 形。
過去形|I lost my blue cap yesterday.|私は昨日、青い帽子をなくしました。|lost|lose|loses|lose の過去形は lost。
7 2
過去形|Nana took this picture last Friday.|ナナは先週の金曜日にこの写真を撮りました。|took|takes|take|先週なので、take の過去形 took を使います。
疑問文|Which notebook did Min use?|ミンはどのノートを使いましたか。|use|uses|used|疑問文の did のあとは原形 use を使います。
未来|We will meet before the show.|私たちは公演の前に会うつもりです。|will|did|were|未来の予定は will ＋ 動詞の原形。
否定文|My parents did not read the note.|両親はそのメモを読みませんでした。|did|do|were|過去の否定は did not ＋ 原形。
8 0
過去進行形|The twins were reading at noon.|双子は正午に本を読んでいました。|were|was|are|主語が複数で、過去の正午の途中の動作なので were。
比較|This river is wider than that one.|この川はあの川より幅が広いです。|wider|wide|widest|「より広い」は wide に r を足して wider。
接続詞|We stayed inside because it was windy.|風が強かったので私たちは中にいました。|because|before|although|風が強いことが理由なので because。
助動詞|You should check the new timetable.|あなたは新しい時刻表を確認するとよいです。|should|will|cannot|助言の「〜するとよい」は should。
8 1
比較|Mio runs as fast as her sister.|ミオは姉と同じくらい速く走ります。|fast|faster|fastest|同じ程度を比べる as ... as の中は元の形。
文構造|The message made us happy.|その知らせで私たちはうれしくなりました。|happy|happily|happiness|made us happy では us が happy になりました。
接続詞|I checked the map before I left.|出発する前に地図を確認しました。|before|after|because|before は「〜する前に」。
過去進行形|I was cooking at that time.|その時、私は料理をしていました。|cooking|cooked|cook|was と ing 形で、その時にしていたことを表します。
8 2
比較|The red one is the lightest of these bikes.|これらの自転車の中では赤いものが最も軽いです。|lightest|lighter|light|三つ以上の中で「いちばん軽い」は the lightest。
助動詞|You must not touch this button.|このボタンに触ってはいけません。|must|can|will|must not は「〜してはいけない」。
文構造|The story sounds interesting.|その話はおもしろそうです。|interesting|interest|interests|sounds の後ろに形容詞 interesting を置きます。
接続詞|If you arrive early, we can talk.|早く着いたら話ができます。|If|While|Although|条件を表す「〜なら」は If。
9 0
現在完了|I have finished my science project.|理科の課題をもう終えました。|finished|finish|finishing|have と過去分詞 finished で、完了を表します。
受け身|These bags were made in Japan.|これらのかばんは日本で作られました。|made|make|making|受け身は be 動詞と過去分詞 made。
不定詞|Maya wants to study abroad.|マヤは留学したいです。|to|at|for|want to ＋ 原形で「〜したい」。
動名詞|Rina enjoys reading short stories.|リナは短い物語を読むのを楽しみます。|reading|read|reads|enjoy の後ろの「〜すること」は動詞の ing 形。
9 1
関係代名詞|The girl who found the key is Hana.|鍵を見つけた女の子はハナです。|who|where|when|人を説明する who。関係節の中では主語になります。
現在完了|We have lived here since April.|私たちは4月からずっとここに住んでいます。|since|for|at|継続が始まった4月なので since。
受け身|The window was broken by the storm.|窓は嵐で壊されました。|broken|broke|break|was の後ろは break の過去分詞 broken。
不定詞|We need something to drink.|私たちには何か飲むものが必要です。|to|on|by|to drink が「飲むための」と前の something を説明。
9 2
関係代名詞|Here is the camera that I bought.|ここに私が買ったカメラがあります。|that|who|where|物を説明する that。関係節の中では目的語になります。
現在完了|Have you ever seen a shooting star?|流れ星を見たことがありますか。|seen|saw|see|経験は Have you ever ＋ 過去分詞。
接続詞|Although the path was long, we enjoyed it.|道のりは長かったけれど、私たちは楽しみました。|Although|Because|If|反対方向の内容を結ぶ「〜だけれど」は Although。
文構造|Do you know where the meeting starts?|会議がどこで始まるか知っていますか。|where|when|why|場所なので where。続く語順は the meeting starts。
`;
// Existing scene | NPC line | Japanese | target intent | best response | alternatives
const dialogue=`
3 0
カフェ|Hi! Apple juice or milk?|こんにちは。りんごジュース、それとも牛乳？|牛乳をお願いする|Milk, please.|Apple juice, please.|Good night.
学校|Good evening, Mai.|こんばんは、マイ。|「こんばんは」と返す|Good evening.|Good morning.|See you.
公園|Look! What is that?|見て。あれは何？|キツネだと伝える|A fox.|A whale.|A guitar.
3 1
お店|Red or blue?|赤、それとも青？|赤がよいと伝える|Red, please.|Blue, please.|Thank you, Dad.
駅|Can you see the bus?|バスが見える？|「はい、見えます」と答える|Yes, I can.|No, I can't.|It's Sunday.
家|Is this your doll?|これはあなたの人形？|「ちがいます」と答える|No, it isn't.|Yes, it is.|This is my room.
3 2
水族館|Do you like turtles?|カメが好きですか。|「はい、好きです」と答える|Yes, I do.|No, I don't.|It's a fish.
天気・予定|It's windy today.|今日は風が強いね。|たこをあげようと誘う|Let's fly a kite.|Let's read a book.|Let's eat lunch.
図書館|One book or two books?|本を1冊、それとも2冊？|2冊をお願いする|Two books, please.|One book, please.|It's a pencil.
4 0
レストラン|Would you like a fork?|フォークはいりますか。|フォークをお願いする|Yes, a fork, please.|No, a spoon, please.|Green, please.
学校|What color is your bag?|あなたのかばんは何色？|黄色だと答える|It's yellow.|It's white.|It's a map.
公園|How many ducks can you see?|アヒルが何羽見える？|3羽だと答える|Three ducks.|Two ducks.|It's a leaf.
4 1
家|Can you find the blue towel?|青いタオルを見つけられる？|いすの上にあると知らせる|It's on the chair.|It's in the box.|It's by the door.
スポーツ施設|Let's play a game. Soccer or tennis?|ゲームをしよう。サッカー、それともテニス？|テニスにしようと伝える|Let's play tennis.|Let's play soccer.|Let's draw a circle.
カフェ|Here's your water.|お水をどうぞ。|お礼を言う|Thank you very much.|Good evening.|I'm in Class Four.
4 2
図書館|Do you want this book or that one?|この本とあの本、どちらが欲しい？|手元のこの本が欲しいと言う|This one, please.|That one, please.|It's ten o'clock.
お店|Is this your favorite color?|これがあなたの一番好きな色？|緑が一番好きだと答える|I like green best.|I like pink best.|I have a green cup.
水族館|Where is the little fish?|小さな魚はどこ？|岩の下にいると伝える|It's under the rock.|It's above the rock.|It's behind the rock.
5 0
カフェ|Do you want some cake?|ケーキはいりますか。|「いいえ、結構です」と断る|No, thank you.|Yes, please.|It's on the table.
学校|Can you draw an animal for us?|動物の絵をかいてくれますか。|リスならかけると伝える|I can draw a squirrel.|I can draw a horse.|I can't draw a squirrel.
駅|Do you need a ticket?|切符はいりますか。|切符を1枚お願いする|One ticket, please.|Two tickets, please.|I have my ticket.
5 1
天気・予定|It's sunny now. What do you want to do?|今は晴れています。何をしたいですか。|公園へ行きたいと伝える|I want to go to the park.|I want to stay here.|I want to go to the library.
スポーツ施設|What sport do you like?|どんなスポーツが好きですか。|バレーボールが好きと伝える|I like volleyball.|I like basketball.|I play volleyball on Fridays.
図書館|Where is your library card?|図書カードはどこですか。|かばんの中と答える|It's in my bag.|It's on my desk.|It's under my book.
5 2
家|What time do you usually get up?|たいてい何時に起きるの？|6時半と答える|I get up at six thirty.|I get up at six.|I go to bed at six thirty.
お店|How can I help you today?|今日は何をお探しですか。|その白い帽子が欲しいと言う|I'd like that white hat.|I'd like that black hat.|I'd like that white shirt.
公園|The blue gate is closed.|青い門は閉まっています。|黄色の門が使えるか聞く|Can we use the yellow gate?|Can we use the blue gate?|Is the blue gate big?
6 0
レストラン|Can I take your order?|ご注文をお伺いします。|スープと水を注文する|Soup and water, please.|Soup and tea, please.|Salad and water, please.
駅|The train is here. Are you ready?|電車が来ました。準備はできていますか。|「はい。行きましょう」と答える|Yes. Let's go.|No. Wait a minute, please.|Yes. Let's buy tomorrow's tickets.
ホテル|Do you have a bag with you?|かばんはお持ちですか。|小さいかばんを1つ持っていると答える|Yes, I have one small bag.|Yes, I have two small bags.|No, I have no bags.
6 1
カフェ|What did you do last Sunday?|先週の日曜日に何をしましたか。|友だちとケーキを作ったと答える|I made a cake with my friend.|I ate a cake with my family.|I'll make a cake with my friend.
駅|Which bus goes past the school?|どのバスが学校の前を通りますか。|3番のバスと伝える|Bus number three.|Bus number five.|It's three o'clock.
学校|What are you making?|何を作っているのですか。|花のカードを作っていると答える|I'm making a card with flowers.|I made a card with flowers.|I'm drawing a map of our school.
6 2
図書館|This book is about trees.|この本は木についてです。|1週間借りられるか聞く|Can I borrow it for a week?|Can I borrow it for a day?|Can I buy it for my friend?
天気・予定|We can go to the park after lunch.|昼食のあと公園に行けます。|何時に出るか聞く|What time do we leave?|What do we need to take?|What time is lunch?
電話|Hello. This is the science club.|こんにちは。科学クラブです。|明日活動があるか聞く|Do we have club practice tomorrow?|What did we do today?|Can I call my teacher tonight?
7 0
学校|Whose English notebook is this?|この英語のノートはだれのものですか。|ミナのものだと答える|It's Mina's.|It's about Mina.|Mina has a red bag.
お店|Can I help you find something?|何かお探しですか。|短い鉛筆を探していると答える|I'm looking for a short pencil.|I'm looking for a long ruler.|I'm using a short pencil.
カフェ|Do you drink coffee every day?|毎日コーヒーを飲むのですか。|「いいえ、毎日は飲みません」と答える|No, I don't drink it every day.|Yes, I do drink it every day.|No, I don't drink it at night.
7 1
図書館|Did you leave this umbrella here?|この傘をここに置いていきましたか。|自分が置いていったと答える|Yes, I left it here.|No, I bought it here.|Yes, I'll leave it tomorrow.
公園|Why are you taking a picture?|なぜ写真を撮っているのですか。|写真を姉に見せたいからと答える|I want to show this place to my sister.|My sister took this picture.|My sister is taking a picture of me.
スポーツ施設|What time does the pool close?|プールは何時に閉まりますか。|夕方6時に閉まると答える|It closes at six in the evening.|It opens at six in the evening.|It closes at six in the morning.
7 2
駅|The next bus leaves at ten past three.|次のバスは3時10分に出ます。|乗り場を聞く|Where can I catch that bus?|How much was your ticket?|Did it leave at half past three?
家|What did you buy for the party?|パーティーのために何を買いましたか。|ジュースを3本買ったと答える|I bought three bottles of juice.|I will buy three bottles of juice.|I bought two bottles of water.
天気・予定|It will be cold tomorrow morning.|明日の朝は寒くなるそうです。|上着を持って行くと伝える|I'll take a jacket with me.|I left my jacket at school.|I won't take a jacket.
8 0
保健室|When did your head start to hurt?|いつ頭が痛くなりましたか。|昼食を食べている時に痛くなったと答える|It started while I was eating lunch.|It stopped while I was eating lunch.|I had lunch after I got home.
駅|Which route is faster?|どっちの経路が速いですか。|川沿いの経路の方が速いと伝える|The route along the river is faster.|The route along the river is longer.|The route through town is faster.
学校|Why didn't you go to the meeting?|なぜ会議に行かなかったのですか。|先生を手伝っていたからと伝える|I was helping my teacher.|I helped the students at the meeting.|I will help my teacher next week.
8 1
図書館|The desk near the window is free.|窓の近くの席が空いています。|使ってよいか確認する|May I use that desk?|May I close the window?|What time is the next class?
レストラン|This sandwich has eggs in it.|このサンドイッチには卵が入っています。|卵の入っていない物があるか聞く|Do you have anything without eggs?|Do you put eggs in all your salads?|Can I have some more eggs?
お店|This bag is smaller than the green one.|このかばんは緑色のものより小さいです。|大きい方を試せるか聞く|Can I try the larger one?|How much is this smaller one?|Do you have a smaller bag?
8 2
天気・予定|The forecast says it may snow later.|あとで雪が降るかもしれないそうです。|出かける前に天気を確認しようと提案する|Let's check the weather before we leave.|Let's check the weather when we get back.|Let's leave our coats at home.
ホテル|Breakfast starts at seven on weekdays.|平日の朝食は7時からです。|土曜日も同じ時間か尋ねる|Does it start at the same time on Saturday?|What time does it finish on weekdays?|Does it start earlier on weekdays?
道案内|Oak Street is closed today.|オーク通りは今日は通れません。|図書館に行く別の道を尋ねる|Is there another way to the library?|How long is Oak Street?|Is Oak Street near the library?
9 0
公園|The east path has just been repaired.|東の小道は修理されたばかりです。|もう通ってよいかを尋ねる|Is it open to visitors now?|When was the west path repaired?|How many paths need repairs?
学校|Have you read the notice about the meeting?|会議のお知らせは読みましたか。|まだ読んでいないと答える|No, I haven't read it yet.|Yes, I've already read it.|No, I didn't write it.
カフェ|This cup is made from recycled paper.|このコップは再生紙でできています。|どこで作られたかを尋ねる|Where was it made?|Who brought it here?|Where can I recycle it?
9 1
図書館|Many students asked for a quieter room.|多くの生徒がもっと静かな部屋を望みました。|どの部屋が使えるかを尋ねる|Could you tell me which room we can use?|Could you tell me how many students asked?|Can we move these books to a shelf?
学校|Which student made this poster?|どの生徒がこのポスターを作ったのですか。|先週発表した生徒だと答える|The student who gave a talk last week.|The student who is absent today.|The student who will talk tomorrow.
駅|Your train has already left.|あなたの列車はもう出発しました。|次に乗れる列車を尋ねる|Could you tell me which train I can take next?|Could you tell me which train just left?|Could you tell me where I bought this ticket?
9 2
図書館|Your book has been reserved by another reader.|あなたが借りている本には別の人の予約が入っています。|いつまでに返すべきかを尋ねる|Could you tell me when I should return it?|Could you tell me what I borrowed last month?|Could you tell me who wrote the book?
学校|Our survey reached only one class.|調査の回答が集まったのは1クラスだけでした。|ほかのクラスにも調査を広げようと提案する|We should ask students in other classes, too.|We should read the same answers again.|We should ask fewer students in that class.
お店|We don't have the size that you ordered.|ご注文のサイズは在庫がありません。|そのサイズが入荷したら知らせてほしいと頼む|Could you let me know when that size is back in stock?|Could you show me a smaller size right now?|Could you cancel my order and give me a refund?
`;
const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[’]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').trim();
const rows=raw=>{
 let grade,tier;
 return raw.trim().split('\n').flatMap(l=>{
  if(/^[3-9] [0-2]$/.test(l)){[grade,tier]=l.split(' ').map(Number);return [];}
  return [[grade,tier,...l.split('|')]];
 });
};
const elementaryWord=['基本のもの・色','基本のもの・色','身の回り・体・生き物','動作・状態・気持ち'];
const juniorWord={7:['場所・学習','暮らし・動作','場所・学習'],8:['旅行・仕事・地域','場所・学習','旅行・仕事・地域'],9:['社会・考え方','学習・社会・デジタル','社会・考え方']};
const usedTopic={};
const counters={};
for(const [game,list] of Object.entries(BANK))for(const g of [3,4,5,6,7,8,9]){
 const items=list.filter(q=>q.grades.includes(g));
 usedTopic[game+g]={topics:new Set(items.map(q=>q.topic)), entries:new Set(items.map(q=>normalize(q.en)))};
}
function add(k,g,t,q){
 if(!usedTopic[k+g].topics.has(q.topic))throw Error('Unknown existing topic: '+[k,g,q.topic].join('/'));
 const difficulty=DIFFICULTIES[t],prefix='hol25-'+k+'-'+g+'-'+t;
 const id=prefix+'-'+(counters[prefix]=(counters[prefix]||0)+1);
 BANK[k].push({...q,id,level:t+1,practiceGrade:g,practiceTier:difficulty,grade:g,grades:[g],difficulty,difficultyByGrade:{[g]:difficulty},
  skill:GAME_SKILL[k],problem:q.ja||q.prompt,answerMethod:GAME_METHOD[k],correctAnswer:q.answer||q.en,hint:q.hints[0],shortExplanation:q.explain});
 usedTopic[k+g].entries.add(normalize(q.en));
}
for(const [g,t,en,meaning] of rows(vocabulary)){
 const topic=g<7?elementaryWord[g-3]:juniorWord[g][t];
 if(!/^[a-z]+$/.test(en))throw Error('Unplayable spelling: '+en);
 // The meaning and first letter together tell the learner which synonym to spell.
 const label=meaning+'（'+en[0]+'から始まる'+en.length+'文字）';
 const q={topic,en,ja:label,answers:[en],hints:[en[0]+' で始まります。',en.length+' 文字です。',en],explain:en+' は「'+meaning+'」です。'};
 for(const k of ['fighter','invaders'])if(!usedTopic[k+g].entries.has(normalize(en)))add(k,g,t,q);
}
for(const [g,t,topic,en,ja,key,b,c,explain] of rows(sentences)){
 const mark=en.slice(-1),tokens=en.slice(0,-1).split(' ');
 if(tokens.filter(w=>w===key).length!==1||new Set([key,b,c]).size!==3)throw Error('Invalid sentence gap: '+en);
 const masked=tokens.map(w=>w===key?'_____':w).join(' ')+mark;
 const q={topic,en,ja,tokens,explain,hints:[explain,'最初の語句：'+tokens.slice(0,2).join(' '),en]};
 if(!usedTopic['blocks'+g].entries.has(normalize(en)))
  add('blocks',g,t,{...q,ja:ja+'（'+tokens[0].replace(/,$/,'')+' で始める）'});
 if(!usedTopic['jump'+g].entries.has(normalize(en)))add('jump',g,t,{...q,answer:key,choices:[key,b,c],prompt:masked});
}
for(const [g,t,scene,npc,npcJa,ja,en,b,c] of rows(dialogue)){
 const sceneIndex=QUEST_SCENES.findIndex(x=>x[0]===scene);
 if(sceneIndex<0||new Set([en,b,c]).size!==3)throw Error('Invalid dialogue: '+npc);
 const [,label,item]=QUEST_SCENES[sceneIndex];
 const gradeScene=BANK.quest.filter(q=>q.sceneIndex===sceneIndex&&q.grades.includes(g));
 const key=normalize(npc+' '+en);
 if(gradeScene.some(q=>normalize(q.npc+' '+q.en)===key))continue;
 const occupied=new Set(gradeScene.filter(q=>q.difficultyByGrade[g]===DIFFICULTIES[t]).map(q=>q.step));
 // Each normal conversation takes only one item per step, so use an empty step.
 const step=[0,1,2,3,4,5,6].find(x=>!occupied.has(x));
 if(step===undefined)continue;
 const topic=gradeScene.find(q=>q.topic===scene)?.topic||gradeScene[0]?.topic;
 add('quest',g,t,{topic,scene,sceneIndex,label,item,step,npc,npcJa,ja,en,choices:[en,b,c],
  hints:[npcJa,'目的：'+ja,en],explain:'「'+ja+'」には「'+en+'」と答えられます。'});
}

const pairKey=(start,target)=>start.join()+':'+target.join();
const usedPairs=new Set(BANK.maze.map(q=>pairKey(q.start,q.target)));
const nums=[...NUMBERS,'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen'];
const directions=d=>['left','right'].includes(d)?'to the '+d:d;
const groupRoute=route=>{
 const segments=[];
 for(const dir of route){
  if(segments.at(-1)?.[0]===dir)segments.at(-1)[1]++;
  else segments.push([dir,1]);
 }
 return segments;
};
const candidates=[];
for(const start of mazeCells)for(const target of mazeCells){
 if(start===target||usedPairs.has(pairKey(start,target)))continue;
 const distance=Math.abs(start[0]-target[0])+Math.abs(start[1]-target[1]);
 if(distance>15)continue;
 const route=mazePath(start,target);
 if(!route||route.length>15)continue;
 candidates.push({start,target,route,segments:groupRoute(route)});
}
const balance=(g,t)=>{
 if(g<=4)return [[2,4,1,2],[3,5,2,3],[4,7,2,3]][t];
 if(g<=6)return [[3,5,2,3],[4,7,2,4],[5,9,3,5]][t];
 return [[4,6,2,3],[5,9,3,5],[7,12,4,7]][t];
};
for(const g of [3,4,5,6,7,8,9]){
 const newPatterns=new Set();
 for(let t=0;t<3;t++){
  const [min,max,minSegments,maxSegments]=balance(g,t);
  const available=candidates.filter(q=>q.route.length>=min&&q.route.length<=max&&q.segments.length>=minSegments&&q.segments.length<=maxSegments);
  let added=0;
  // Deterministic offsets spread start/target coordinates over the existing maze.
  for(let i=0;i<available.length&&added<4;i++){
   const {start,target,route,segments}=available[(i+g*97+t*61)%available.length];
   const key=pairKey(start,target),pattern=route.join();
   if(usedPairs.has(key)||newPatterns.has(pattern))continue;
   let en;
   if(g<=4)en=segments.map(([d,n])=>'Go '+nums[n]+' '+(n===1?'step':'steps')+' '+directions(d)+'.').join(' ');
   else if(g<=6)en=segments.map(([d,n],i)=>(i?'Then move ':'Move ')+nums[n]+' '+(n===1?'square':'squares')+' '+directions(d)+'.').join(' ');
   else en=segments.map(([d,n],i)=>(i?'After that, move ':'First, move ')+nums[n]+' '+(n===1?'square':'squares')+' '+directions(d)+'.').join(' ');
   const ja=segments.map(([d,n])=>JA_DIR[d]+'に'+n+'マス').join('、次に');
   const unit=g<=4?'step':'square';
   const topic=g<=5?'方向・数の聞き取り':'順序・指示の聞き取り';
   add('maze',g,t,{topic,start:[...start],target:[...target],route,en,ja,
    hints:[unit+' は迷路の「マス」です。','最初の方向：'+JA_DIR[route[0]],ja],explain:'出発地点から '+ja+' 進みます。'});
   usedPairs.add(key);newPatterns.add(pattern);added++;
  }
  if(added!==4)throw Error('Maze tier does not have enough new routes: '+g+'/'+t);
 }
}
})();
