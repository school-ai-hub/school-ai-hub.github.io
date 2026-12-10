// Elementary entry points. The question engine and existing IDs remain unchanged.
(() => {
 const words = {
  "3": "cat:ねこ|dog:いぬ|pig:ぶた|cow:うし|red:あか|blue:あお|pen:ペン|bag:かばん|bus:バス|sun:たいよう|egg:たまご|car:くるま|fish:さかな|bird:とり|bear:くま|book:ほん|desk:つくえ|door:とびら|milk:ぎゅうにゅう|rice:こめ・ごはん|cake:ケーキ|ball:ボール|pink:ピンク|nose:はな|apple:りんご|banana:バナナ|green:みどり|white:しろ|yellow:きいろ|rabbit:うさぎ|pencil:えんぴつ|window:まど|school:がっこう|orange:オレンジいろ|flower:はな（しょくぶつ）|cookie:クッキー",
  "4": "tree:き|star:ほし|moon:つき|fork:フォーク|cup:カップ|hat:ぼうし|shoe:くつ（かたほう）|sock:くつした（かたほう）|bike:じてんしゃ|hand:て|rain:あめ|snow:ゆき|shirt:シャツ|bread:パン|grape:ぶどう|peach:もも|water:みず|juice:ジュース|lunch:ひるごはん|tiger:トラ|zebra:シマウマ|snake:ヘビ|train:でんしゃ|clock:とけい|animal:どうぶつ|friend:ともだち|school:がっこう|soccer:サッカー|tennis:テニス|summer:なつ|winter:ふゆ|breakfast:あさごはん|umbrella:かさ|notebook:ノート|sandwich:サンドイッチ|hospital:びょういん"
};
 const sentences = {
  "3": [
    [
      "あいさつ",
      "Good {}.",
      "{}。",
      "Good",
      "Bad",
      "Long",
      "morning:おはよう|afternoon:こんにちは|evening:こんばんは"
    ],
    [
      "すきなもの",
      "I like {}.",
      "わたしは{}がすきです。",
      "like",
      "am",
      "is",
      "cats:ねこ|dogs:いぬ|rabbits:うさぎ"
    ],
    [
      "じこしょうかい",
      "I am {}.",
      "わたしは{}です。",
      "am",
      "are",
      "is",
      "Hana:はな|Kota:こうた|Yui:ゆい"
    ],
    [
      "できること",
      "I can {}.",
      "わたしは{}ことができます。",
      "can",
      "am",
      "are",
      "swim:およぐ|run:はしる|jump:ジャンプする"
    ],
    [
      "これはなに？",
      "It is a {}.",
      "それは{}です。",
      "is",
      "am",
      "are",
      "cat:ねこ|dog:いぬ|pig:ぶた"
    ],
    [
      "すきなもの",
      "I like {}.",
      "わたしは{}がすきです。",
      "{}",
      "blue",
      "green",
      "red:あか|pink:ピンク|yellow:きいろ"
    ],
    [
      "あいさつ",
      "See you {}.",
      "{}またあいましょう。",
      "{}",
      "good",
      "blue",
      "later:あとで|tomorrow:あした|soon:ちかいうちに"
    ],
    [
      "かず",
      "I have two {}.",
      "わたしは{}を二つもっています。",
      "two",
      "three",
      "four",
      "pens:ペン|books:ほん|bags:かばん"
    ],
    [
      "これはなに？",
      "This is my {}.",
      "これはわたしの{}です。",
      "my",
      "your",
      "his",
      "bag:かばん|book:ほん|pen:ペン"
    ],
    [
      "すきなもの",
      "Do you like {}?",
      "あなたは{}がすきですか。",
      "Do",
      "Am",
      "Is",
      "milk:ぎゅうにゅう|rice:ごはん|apples:りんご"
    ],
    [
      "できること",
      "Can you {}?",
      "あなたは{}ことができますか。",
      "Can",
      "Am",
      "Is",
      "dance:おどる|sing:うたう|draw:えをかく"
    ],
    [
      "かず",
      "I see three {}.",
      "{}が三つ見えます。",
      "three",
      "two",
      "four",
      "stars:ほし|cars:くるま|balls:ボール"
    ]
  ],
  "4": [
    [
      "あいさつ",
      "How are you? I am {}.",
      "元気ですか。わたしは、{}。",
      "{}",
      "blue",
      "fine:げんきです|happy:うれしいです|hungry:おなかがすいています",
      "fine:げんき|happy:うれしい気分|hungry:おなかがすいている状態"
    ],
    [
      "好きなもの",
      "I like {} very much.",
      "わたしは{}が大すきです。",
      "like",
      "am",
      "is",
      "soccer:サッカー|tennis:テニス|music:音楽"
    ],
    [
      "できること",
      "I can play {}.",
      "わたしは{}ができます。",
      "play",
      "plays",
      "playing",
      "tennis:テニス|soccer:サッカー|baseball:野球"
    ],
    [
      "ほしいもの",
      "A {}, please.",
      "{}を一つください。",
      "please",
      "from",
      "are",
      "pencil:えんぴつ|notebook:ノート|sandwich:サンドイッチ"
    ],
    [
      "曜日・天気",
      "It is {} today.",
      "今日は{}です。",
      "today",
      "yesterday",
      "every",
      "sunny:晴れ|cloudy:くもり|rainy:雨"
    ],
    [
      "曜日・天気",
      "Today is {}.",
      "今日は{}です。",
      "is",
      "am",
      "are",
      "Monday:月曜日|Friday:金曜日|Sunday:日曜日"
    ],
    [
      "ほしいもの",
      "I want a {}.",
      "わたしは{}が一つほしいです。",
      "want",
      "am",
      "are",
      "ticket:チケット|ruler:ものさし|sticker:シール"
    ],
    [
      "身の回り",
      "That is your {}.",
      "あれはあなたの{}です。",
      "your",
      "my",
      "his",
      "umbrella:かさ|bike:自転車|hat:ぼうし"
    ],
    [
      "質問と返事",
      "What color do you like? I like {}.",
      "何色がすきですか。わたしは{}がすきです。",
      "What",
      "Where",
      "Who",
      "purple:むらさき|brown:茶色|orange:オレンジ色"
    ],
    [
      "質問と返事",
      "Do you have a {}?",
      "あなたは{}を一つ持っていますか。",
      "have",
      "has",
      "having",
      "ruler:ものさし|pencil:えんぴつ|crayon:クレヨン"
    ],
    [
      "できること",
      "Can you play the {}?",
      "あなたは{}をえんそうできますか。",
      "the",
      "an",
      "two",
      "piano:ピアノ|guitar:ギター|violin:バイオリン"
    ],
    [
      "身の回り",
      "Where is my {}?",
      "わたしの{}はどこにありますか。",
      "Where",
      "Who",
      "When",
      "jacket:上着|lunch:昼食|cap:ぼうし"
    ]
  ],
  "5": [
    [
      "自己紹介",
      "I am from {}.",
      "私は{}出身です。",
      "from",
      "to",
      "at",
      "Japan:日本|Canada:カナダ|Australia:オーストラリア"
    ],
    [
      "好み・得意",
      "I can play {}.",
      "私は{}ができます。",
      "can",
      "am",
      "is",
      "soccer:サッカー|tennis:テニス|basketball:バスケットボール"
    ],
    [
      "買い物・注文",
      "I would like some {}.",
      "{}を少しください。",
      "some",
      "a",
      "an",
      "rice:ごはん|juice:ジュース|soup:スープ"
    ],
    [
      "時間・曜日",
      "I get up at {}.",
      "私は{}に起きます。",
      "at",
      "on",
      "in",
      "six:6時|seven:7時|eight:8時"
    ],
    [
      "自己紹介",
      "My favorite subject is {}.",
      "好きな教科は{}です。",
      "favorite",
      "want",
      "like",
      "English:英語|science:理科|music:音楽"
    ],
    [
      "時間・曜日",
      "I play soccer on {}.",
      "私は{}にサッカーをします。",
      "on",
      "at",
      "in",
      "Mondays:月曜日|Thursdays:木曜日|Saturdays:土曜日"
    ],
    [
      "買い物・注文",
      "How much is this {}?",
      "この{}はいくらですか。",
      "much",
      "many",
      "long",
      "bag:かばん|cap:帽子|notebook:ノート"
    ],
    [
      "場所・案内",
      "The {} is next to the library.",
      "{}は図書館の隣にあります。",
      "next",
      "down",
      "with",
      "park:公園|station:駅|museum:博物館"
    ],
    [
      "質問と返事",
      "What do you want to {}?",
      "あなたは何を{}たいですか。",
      "to",
      "at",
      "buy:買い|eat:食べ|read:読み",
      "buy:買い|eat:食べ|read:読み"
    ],
    [
      "場所・案内",
      "Turn left at the {}.",
      "{}で左に曲がってください。",
      "at",
      "from",
      "under",
      "bank:銀行|bridge:橋|corner:角"
    ],
    [
      "好み・得意",
      "I like {} and I can cook it.",
      "私は{}が好きで、それを作れます。",
      "and",
      "is",
      "am",
      "curry:カレー|rice:ごはん|soup:スープ"
    ],
    [
      "質問と返事",
      "What time do you {}?",
      "あなたは何時に{}か。",
      "time",
      "color",
      "sport",
      "go home:家に帰ります|go to bed:寝ます|eat dinner:夕食を食べます"
    ]
  ],
  "6": [
    [
      "思い出",
      "I went to the {}.",
      "私は{}に行きました。",
      "went",
      "go",
      "going",
      "zoo:動物園|park:公園|library:図書館"
    ],
    [
      "思い出",
      "I saw {} at the zoo.",
      "動物園で{}を見ました。",
      "saw",
      "see",
      "seeing",
      "lions:ライオン|pandas:パンダ|giraffes:キリン"
    ],
    [
      "将来の夢",
      "I want to be a {}.",
      "私は{}になりたいです。",
      "be",
      "am",
      "is",
      "teacher:先生|doctor:医師|cook:料理人"
    ],
    [
      "学校・友達",
      "We are good at {}.",
      "私たちは{}が得意です。",
      "at",
      "to",
      "from",
      "soccer:サッカー|math:算数|dancing:ダンス"
    ],
    [
      "思い出",
      "I ate {} for lunch yesterday.",
      "私は昨日のお昼に{}を食べました。",
      "ate",
      "eat",
      "eating",
      "curry:カレー|ramen:ラーメン|sushi:すし"
    ],
    [
      "学校・友達",
      "My friend is good at {}.",
      "私の友達は{}が得意です。",
      "is",
      "are",
      "am",
      "singing:歌うこと|drawing:絵を描くこと|running:走ること"
    ],
    [
      "予定・お願い",
      "Let's meet at the {} after school.",
      "放課後に{}で会いましょう。",
      "meet",
      "meets",
      "meeting",
      "gate:門|library:図書館|park:公園"
    ],
    [
      "場所・案内",
      "The {} is across from the bank.",
      "{}は銀行の向かいにあります。",
      "from",
      "with",
      "by",
      "museum:博物館|station:駅|hospital:病院"
    ],
    [
      "予定・お願い",
      "Can you show me the way to the {}?",
      "{}への道を教えてくれますか。",
      "show",
      "shows",
      "showing",
      "museum:博物館|station:駅|park:公園"
    ],
    [
      "将来の夢",
      "I want to study {} in junior high school.",
      "私は中学校で{}を勉強したいです。",
      "study",
      "studied",
      "studies",
      "English:英語|science:理科|history:歴史"
    ],
    [
      "予定・お願い",
      "I want to visit {} someday.",
      "いつか{}を訪れたいです。",
      "visit",
      "visits",
      "visiting",
      "Brazil:ブラジル|Canada:カナダ|India:インド"
    ],
    [
      "学校・友達",
      "I like {} because it is fun.",
      "楽しいから{}が好きです。",
      "because",
      "when",
      "or",
      "reading:読書|math:算数|swimming:水泳"
    ]
  ]
};
 const dialogue = [
  [
    "カフェ",
    "What would you like?",
    "何がいいですか。",
    "水をたのむ",
    "Water, please.",
    "Juice, please.",
    "Milk, please."
  ],
  [
    "カフェ",
    "Tea or juice?",
    "お茶とジュース、どちら？",
    "ジュースをえらぶ",
    "Juice, please.",
    "Tea, please.",
    "Water, please."
  ],
  [
    "カフェ",
    "Here is your drink.",
    "飲みものです。",
    "お礼を言う",
    "Thank you.",
    "Good night.",
    "I'm nine."
  ],
  [
    "お店",
    "Red or blue?",
    "赤と青、どちら？",
    "赤をえらぶ",
    "Red, please.",
    "Blue, please.",
    "Green, please."
  ],
  [
    "お店",
    "How many pencils?",
    "えんぴつは何本？",
    "2本たのむ",
    "Two, please.",
    "Three, please.",
    "One, please."
  ],
  [
    "お店",
    "Do you want a bag?",
    "ふくろはいりますか。",
    "いらないと答える",
    "No, thank you.",
    "Yes, please.",
    "It's a bag."
  ],
  [
    "図書館",
    "What do you want to read?",
    "何を読みたいですか。",
    "ねこの本をたのむ",
    "A book about cats, please.",
    "A book about dogs, please.",
    "A book about birds, please."
  ],
  [
    "図書館",
    "Is this your book?",
    "これはあなたの本ですか。",
    "自分の本だと答える",
    "Yes, it is.",
    "No, it isn't.",
    "I'm fine."
  ],
  [
    "図書館",
    "Here is your book.",
    "本をどうぞ。",
    "お礼を言う",
    "Thanks.",
    "Good night.",
    "I'm eight."
  ],
  [
    "駅",
    "Where are you going?",
    "どこへ行くのですか。",
    "公園に行くと答える",
    "To the park.",
    "To the zoo.",
    "To the library."
  ],
  [
    "駅",
    "One ticket or two?",
    "切符は1枚、それとも2枚？",
    "1枚たのむ",
    "One, please.",
    "Two, please.",
    "Three, please."
  ],
  [
    "駅",
    "This way, please.",
    "こちらへどうぞ。",
    "わかったと答える",
    "OK.",
    "Good night.",
    "It's red."
  ],
  [
    "公園",
    "Can you run?",
    "走れますか。",
    "走れると伝える",
    "Yes, I can.",
    "No, I can't.",
    "I'm nine."
  ],
  [
    "公園",
    "Let's play soccer.",
    "サッカーをしよう。",
    "いいねと伝える",
    "Sounds good!",
    "I'm sorry, I can't.",
    "I'm thirsty."
  ],
  [
    "公園",
    "Is that your ball?",
    "あれはあなたのボールですか。",
    "自分のものではないと答える",
    "No, it isn't.",
    "Yes, it is.",
    "It's a book."
  ],
  [
    "保健室",
    "How do you feel?",
    "気分はどうですか。",
    "おなかがいたいと伝える",
    "My stomach hurts.",
    "My head hurts.",
    "My arm hurts."
  ],
  [
    "保健室",
    "Do you want some water?",
    "お水を飲みますか。",
    "飲むと答える",
    "Yes, please.",
    "No, thank you.",
    "It's raining."
  ],
  [
    "保健室",
    "Sit here, please.",
    "ここにすわってください。",
    "わかったと答える",
    "OK.",
    "See you tomorrow.",
    "I'm from Japan."
  ],
  [
    "ホテル",
    "Hello! Welcome.",
    "こんにちは。ようこそ。",
    "こんにちはと返す",
    "Hello!",
    "Good night!",
    "See you tomorrow!"
  ],
  [
    "ホテル",
    "What is your name?",
    "お名前は何ですか。",
    "はなだと答える",
    "I'm Hana.",
    "I'm fine.",
    "I'm nine."
  ],
  [
    "ホテル",
    "Here is your key.",
    "かぎです。",
    "お礼を言う",
    "Thank you.",
    "Good morning.",
    "No, please."
  ],
  [
    "学校",
    "Good morning!",
    "おはよう！",
    "同じあいさつを返す",
    "Good morning!",
    "Good night!",
    "Good evening!"
  ],
  [
    "学校",
    "Do you like music?",
    "音楽が好きですか。",
    "好きだと答える",
    "Yes, I do.",
    "No, I don't.",
    "Yes, I am."
  ],
  [
    "学校",
    "How old are you?",
    "何さいですか。",
    "9さいと答える",
    "I'm nine.",
    "I'm fine.",
    "I'm eight."
  ],
  [
    "レストラン",
    "What would you like?",
    "何になさいますか。",
    "カレーをたのむ",
    "Curry, please.",
    "Soup, please.",
    "Salad, please."
  ],
  [
    "レストラン",
    "Would you like some water?",
    "お水はいかがですか。",
    "水をもらう",
    "Yes, please.",
    "No, thank you.",
    "It's blue."
  ],
  [
    "レストラン",
    "Is it good?",
    "おいしいですか。",
    "おいしいと答える",
    "Yes, it's good.",
    "No, it isn't.",
    "It's a pencil."
  ],
  [
    "道案内",
    "Go straight.",
    "まっすぐ行ってください。",
    "どちらへ進むか英語で言う",
    "Straight.",
    "Left.",
    "Right."
  ],
  [
    "道案内",
    "Turn left here.",
    "ここで左へ曲がってください。",
    "曲がる方向を英語で言う",
    "Left.",
    "Right.",
    "Straight."
  ],
  [
    "道案内",
    "The park is on the right.",
    "公園は右側です。",
    "公園の側を英語で言う",
    "On the right.",
    "On the left.",
    "Behind you."
  ],
  [
    "空港",
    "Where are you going?",
    "どこに行きますか。",
    "日本に行くと答える",
    "To Japan.",
    "To Canada.",
    "To Australia."
  ],
  [
    "空港",
    "Is this your bag?",
    "これはあなたのかばんですか。",
    "自分のかばんだと答える",
    "Yes, it is.",
    "No, it isn't.",
    "It's a desk."
  ],
  [
    "空港",
    "Please wait here.",
    "ここで待ってください。",
    "わかったと答える",
    "OK.",
    "See you tomorrow.",
    "It's pink."
  ],
  [
    "水族館",
    "What animal do you like?",
    "どの動物が好きですか。",
    "ペンギンが好きと答える",
    "I like penguins.",
    "I like turtles.",
    "I like seals."
  ],
  [
    "水族館",
    "How many fish do you see?",
    "魚が何匹見えますか。",
    "3匹と答える",
    "Three.",
    "Two.",
    "Four."
  ],
  [
    "水族館",
    "Is the turtle big?",
    "カメは大きいですか。",
    "大きいと答える",
    "Yes, it is.",
    "No, it isn't.",
    "Yes, I do."
  ],
  [
    "家",
    "Good night!",
    "おやすみ！",
    "同じあいさつを返す",
    "Good night!",
    "Good morning!",
    "Good afternoon!"
  ],
  [
    "家",
    "Are you hungry?",
    "おなかがすいていますか。",
    "すいていると答える",
    "Yes, I am.",
    "No, I'm not.",
    "Yes, I can."
  ],
  [
    "家",
    "Where is your bag?",
    "かばんはどこですか。",
    "いすの上だと答える",
    "On the chair.",
    "Under the chair.",
    "On the desk."
  ],
  [
    "電話",
    "Hello. Is Hana there?",
    "もしもし、はなさんはいますか。",
    "自分がはなだと答える",
    "This is Hana.",
    "I'm fine.",
    "She's at school."
  ],
  [
    "電話",
    "Can I call you tomorrow?",
    "明日電話していいですか。",
    "いいよと答える",
    "Sure.",
    "No, sorry.",
    "It's sunny."
  ],
  [
    "電話",
    "See you tomorrow!",
    "また明日！",
    "また明日ねと返す",
    "See you tomorrow!",
    "Good morning!",
    "At seven."
  ],
  [
    "天気・予定",
    "How is the weather?",
    "天気はどうですか。",
    "晴れだと答える",
    "It's sunny.",
    "It's rainy.",
    "It's cloudy."
  ],
  [
    "天気・予定",
    "It's raining.",
    "雨が降っています。",
    "かさを持って行こうと言う",
    "Let's take an umbrella.",
    "Let's take a ball.",
    "Let's take a book."
  ],
  [
    "天気・予定",
    "It's sunny. Let's go to the park.",
    "晴れだよ。公園へ行こう。",
    "いいねと答える",
    "Sounds good!",
    "No, thank you.",
    "I'm eight."
  ],
  [
    "スポーツ施設",
    "Can you swim?",
    "泳げますか。",
    "泳げないと答える",
    "No, I can't.",
    "Yes, I can.",
    "Yes, I am."
  ],
  [
    "スポーツ施設",
    "What sport do you like?",
    "どのスポーツが好きですか。",
    "テニスが好きと答える",
    "I like tennis.",
    "I like soccer.",
    "I like baseball."
  ],
  [
    "スポーツ施設",
    "Let's play basketball.",
    "バスケットボールをしよう。",
    "いっしょにやろうと答える",
    "Sure!",
    "No, sorry.",
    "It's Saturday."
  ],
  [
    "道案内・博物館",
    "Where is the museum?",
    "はくぶつかんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・博物館",
    "Where is the museum?",
    "はくぶつかんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・博物館",
    "The museum is on the left.",
    "はくぶつかんは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・図書館",
    "Where is the library?",
    "としょかんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・図書館",
    "Where is the library?",
    "としょかんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・図書館",
    "The library is on the right.",
    "としょかんは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・駅",
    "Where is the station?",
    "えきはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・駅",
    "Where is the station?",
    "えきはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・駅",
    "The station is on the left.",
    "えきは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・公園",
    "Where is the park?",
    "こうえんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・公園",
    "Where is the park?",
    "こうえんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・公園",
    "The park is on the right.",
    "こうえんは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・病院",
    "Where is the hospital?",
    "びょういんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・病院",
    "Where is the hospital?",
    "びょういんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・病院",
    "The hospital is on the left.",
    "びょういんは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・学校",
    "Where is the school?",
    "がっこうはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・学校",
    "Where is the school?",
    "がっこうはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・学校",
    "The school is on the right.",
    "がっこうは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・レストラン",
    "Where is the restaurant?",
    "レストランはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・レストラン",
    "Where is the restaurant?",
    "レストランはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・レストラン",
    "The restaurant is on the left.",
    "レストランは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・ホテル",
    "Where is the hotel?",
    "ホテルはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・ホテル",
    "Where is the hotel?",
    "ホテルはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・ホテル",
    "The hotel is on the right.",
    "ホテルは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・銀行",
    "Where is the bank?",
    "ぎんこうはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・銀行",
    "Where is the bank?",
    "ぎんこうはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・銀行",
    "The bank is on the left.",
    "ぎんこうは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・市場",
    "Where is the market?",
    "いちばはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・市場",
    "Where is the market?",
    "いちばはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・市場",
    "The market is on the right.",
    "いちばは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・劇場",
    "Where is the theater?",
    "げきじょうはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・劇場",
    "Where is the theater?",
    "げきじょうはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・劇場",
    "The theater is on the left.",
    "げきじょうは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・空港",
    "Where is the airport?",
    "くうこうはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・空港",
    "Where is the airport?",
    "くうこうはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・空港",
    "The airport is on the right.",
    "くうこうは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・動物園",
    "Where is the zoo?",
    "どうぶつえんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・動物園",
    "Where is the zoo?",
    "どうぶつえんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・動物園",
    "The zoo is on the left.",
    "どうぶつえんは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・水族館",
    "Where is the aquarium?",
    "すいぞくかんはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・水族館",
    "Where is the aquarium?",
    "すいぞくかんはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・水族館",
    "The aquarium is on the right.",
    "すいぞくかんは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ],
  [
    "道案内・書店",
    "Where is the bookstore?",
    "ほんやはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・書店",
    "Where is the bookstore?",
    "ほんやはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・書店",
    "The bookstore is on the left.",
    "ほんやは左側です。",
    "話に合う方向をえらぶ",
    "On the left.",
    "On the right.",
    "Straight ahead."
  ],
  [
    "道案内・スーパーマーケット",
    "Where is the supermarket?",
    "スーパーマーケットはどこですか。",
    "右へ曲がるように言う",
    "Turn right.",
    "Turn left.",
    "Go straight."
  ],
  [
    "道案内・スーパーマーケット",
    "Where is the supermarket?",
    "スーパーマーケットはどこですか。",
    "まっすぐ進むように言う",
    "Go straight.",
    "Turn left.",
    "Turn right."
  ],
  [
    "道案内・スーパーマーケット",
    "The supermarket is on the right.",
    "スーパーマーケットは右側です。",
    "話に合う方向をえらぶ",
    "On the right.",
    "On the left.",
    "Straight ahead."
  ]
];
 const tiers=['やさしい','ふつう','チャレンジ'];
 const meta=(g,t)=>({level:g<=4?1:2,practiceGrade:g,practiceTier:tiers[t]});
 for(const [g,list] of Object.entries(words)){
  list.split('|').map(item=>item.split(':')).forEach(([en,meaning],i)=>{
   const q={id:`elem-word-${g}-${en}`,...meta(+g,Math.floor(i/12)),topic:'基本のもの・色',en,ja:`${meaning} ｜ お手本：${en}`,answers:[en],
    hints:[`お手本を見ながら、左から順に。最初は ${en[0]}。`,`全部で ${en.length} 文字。`,en],
    explain:`${en} は「${meaning}」です。文字を左から順に確かめよう。`};
   BANK.fighter.push(q); BANK.invaders.push({...q,id:'i-'+q.id});
  });
 }
 for(const [g,rows] of Object.entries(sentences))rows.forEach(([theme,model,meaning,pick,d1,d2,list],row)=>{
  const tier=Math.floor(row/4),grade=+g;
  list.split('|').map(pair=>pair.split(':')).forEach(([piece,translation],i)=>{
   const en=model.replace('{}',piece), jp=meaning.replace('{}',translation);
   const ja=grade<=4||(grade===5&&tier===0)?`${jp} ｜ お手本：${en}`:jp;
   const answer=pick==='{}'?piece:pick, tokens=en.slice(0,-1).split(' '), index=tokens.indexOf(answer);
   if(index<0||new Set([answer,d1,d2]).size!==3)throw Error('Bad elementary gap: '+en);
   const q={id:`elem-order-${g}-${row}-${i}`,...meta(grade,tier),topic:"日常表現",en,ja,tokens,
    explain:`「${jp}」の言い方は ${en} ｜ ${theme}の表現です。`,
    hints:[`「${jp}」の場面を思いうかべよう。`,`最初は ${tokens.slice(0,2).join(' ')}。`,`お手本：${en}`]};
   BANK.blocks.push(q);
   BANK.jump.push({...q,id:`elem-gap-${g}-${row}-${i}`,answer,choices:[answer,d1,d2],prompt:tokens.map((word,j)=>j===index?'_____':word).join(' ')+en.slice(-1),
    hints:[`「${jp}」に合うことばをえらぼう。`,`空らんに入ることばの最初は ${answer[0]}。`,`お手本：${en}`]});
  });
 });
 dialogue.forEach(([scene,npc,npcJa,ja,en,d1,d2],i)=>{
  const sceneIndex=QUEST_SCENES.findIndex(row=>row[0]===scene);
  if(sceneIndex<0)throw Error('Unknown dialogue scene '+scene);
  const [,label,item]=QUEST_SCENES[sceneIndex], tier=i%3;
  BANK.quest.push({id:`elem-talk-3-${sceneIndex}-${tier}`,...meta(3,tier),scene,sceneIndex,label,item,step:tier,topic:`会話・${scene}`,npc,npcJa,ja,en,choices:[en,d1,d2],
   hints:[`相手のことば：「${npcJa}」`,`やること：「${ja}」`,`お手本：${en}`],explain:`この場面では「${en}」と答えられます。`});
 });
})();
