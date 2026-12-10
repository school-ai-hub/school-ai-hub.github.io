/* Original English questions and audio. See official source links on the site for format only. */
window.ET_LISTEN = [
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/01-1.mp3",
        "transcript": "問題1：各問1回\n(1) How often do you practice the piano?\n　ア (A) Last Sunday.\n　イ (B) Three times a week.\n　ウ (C) For two hours.\n　エ (D) At seven in the morning.\n(2) May I use this chair?\n　ア (A) I would like a desk.\n　イ (B) It's behind the door.\n　ウ (C) Of course. Go ahead.\n　エ (D) Yes, I used it.\n(3) Whose glasses are on the table?\n　ア (A) They are on the table.\n　イ (B) I found them this morning.\n　ウ (C) They're my father's.\n　エ (D) They're blue.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 1,
            "explain": "応答：Three times a week.\nHow often は頻度を聞く表現です。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：Of course. Go ahead.\nMay I ...? は許可を求めています。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：They're my father's.\nWhose は持ち主を聞いています。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/01-2.mp3",
        "transcript": "問題2：各問2回\n(1) Olivia has a tennis game on Saturday. She gets to the center at five on Friday. She wants a class that starts after five. Which class can she take?\n(2) Leon wants to learn to make food. He has time on Saturday morning. Which room should he go to?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Music"
            ],
            "explain": "金曜日で5時より後に始まるのは Music だけです。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Willow"
            ],
            "explain": "Cooking は土曜午前で、部屋は Willow です。"
          }
        ],
        "table": {
          "caption": "Classes at Green Center",
          "headers": [
            "Class",
            "Day",
            "Starts",
            "Room"
          ],
          "rows": [
            [
              "Dance",
              "Friday",
              "4:00",
              "Pine"
            ],
            [
              "Music",
              "Friday",
              "5:30",
              "Cedar"
            ],
            [
              "Cooking",
              "Saturday",
              "10:00",
              "Willow"
            ],
            [
              "Art",
              "Saturday",
              "1:30",
              "Maple"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/01-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nKate: Ryan, did you go to the library on Tuesday to get the book about stars?\nRyan: I planned to, but I stayed at school to finish a science poster. I went on Wednesday instead.\nKate: Did the library have the book?\nRyan: Someone had taken it, but I found a DVD about the night sky. I watched it with my brother. He said that bright city lights make it hard to see many stars.\nKate: That sounds useful. We could look at the sky from Hill Park because it's quite dark there.\nRyan: Great idea. Let's check the weather before we choose a day. If it's cloudy, we won't see much.\nKate: Good point. I can bring a small notebook to write down what we see.\n\nQuestion 1. Did Ryan go to the library on Tuesday?\nQuestion 2. What did Ryan's brother tell him?\nQuestion 3. What will they check before choosing a day?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Yes, he did.",
              "Yes, he was.",
              "No, he didn't.",
              "No, he wasn't."
            ],
            "answer": 2,
            "explain": "水曜日に行った（on Wednesday instead）と言っています。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "City lights make some stars hard to see.",
              "Many stars are easy to see on cloudy days.",
              "The DVD was already at their school.",
              "The park is closed at night."
            ],
            "answer": 0,
            "explain": "bright city lights make it hard to see many stars が根拠です。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "The weather.",
              "The name of the DVD.",
              "The opening time of the library.",
              "The cost of a notebook."
            ],
            "answer": 0,
            "explain": "Let's check the weather before we choose a day と提案しています。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/01-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nI work at a small history museum. Last year, our museum started a new tour for children. At first, the visitors walked through six rooms, and I told them many dates and names. Some children stopped listening. One girl asked me if she could touch anything. We couldn't let her touch the old things, but her question gave me an idea. I made copies of three objects from the museum. In the new tour children can hold the copies and try to guess how people used them. We give them the names only after they share their ideas. Now children ask us more questions. I learned that giving people time to think can be more helpful than giving them every answer.\n\n〈問2〉：質問を2回\nWhat would you like to see at a history museum?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) How many rooms did children visit in the first tour?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "Four.",
              "Six.",
              "Three.",
              "Eight."
            ],
            "answer": 1,
            "explain": "最初の見学では six rooms を回ったと言っています。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the speaker make for the new tour? The speaker (　) (　) of three museum objects.　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "made"
              ],
              [
                "copies"
              ]
            ],
            "explain": "I made copies of three objects と聞こえます。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) When do the guides tell the children the names of the objects?　（英語4語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "They tell them after the children share their ideas.",
            "explain": "after they share their ideas が名前を教える時を表します。",
            "minWords": 4,
            "rubrics": [
              "子どもたちが自分の考えを伝えた後、と説明できている。",
              "4語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I would like to see old maps of my town.",
            "explain": "放送の質問：What would you like to see at a history museum?",
            "minWords": 5,
            "rubrics": [
              "博物館で見たい物を具体的に書く。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/02-1.mp3",
        "transcript": "問題1：各問1回\n(1) Did you send the message yesterday?\n　ア (A) Yes, I will.\n　イ (B) Yes, I did.\n　ウ (C) Yes, I do.\n　エ (D) Yes, I am.\n(2) What should I bring to the picnic?\n　ア (A) Bring something to drink.\n　イ (B) We can start it at noon.\n　ウ (C) I went there by bike.\n　エ (D) It was very sunny.\n(3) Would you like a larger box?\n　ア (A) Yes, it was heavy.\n　イ (B) Yes, there are.\n　ウ (C) No, I wasn't there.\n　エ (D) No, this one is fine.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 1,
            "explain": "応答：Yes, I did.\nDid で始まる過去の質問には did で応答します。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 0,
            "explain": "応答：Bring something to drink.\nWhat should I bring は持ち物についての質問です。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：No, this one is fine.\n小さい箱で十分なので大きい箱は不要、という応答です。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/02-2.mp3",
        "transcript": "問題2：各問2回\n(1) Emma cannot leave before nine. Someone will meet her across the river at ten, so she must arrive before ten. Which boat should she take?\n(2) Jack wants to leave after ten and spend no more than four hundred and fifty yen. How much is his ticket?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Wave"
            ],
            "explain": "9時以降に出て10時前に着く船は Wave です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "400",
              "400 yen",
              "400yen",
              "400円"
            ],
            "explain": "10時より後に出る Moon の運賃は400円です。"
          }
        ],
        "table": {
          "caption": "Ferry tickets",
          "headers": [
            "Boat",
            "Leaves",
            "Arrives",
            "Price"
          ],
          "rows": [
            [
              "Cloud",
              "8:40",
              "9:25",
              "400 yen"
            ],
            [
              "Wave",
              "9:10",
              "9:55",
              "560 yen"
            ],
            [
              "Star",
              "10:00",
              "10:35",
              "450 yen"
            ],
            [
              "Moon",
              "10:25",
              "11:05",
              "400 yen"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/02-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nNoah: Hi, Maya. How did your class do in the cooking contest?\nMaya: We didn't win, but I had a good time. We were going to make green vegetable soup, but our teacher told us there would be only one pot.\nNoah: Did that change your plan?\nMaya: Yes. A boy in our group suggested making sandwiches instead. We brought pictures of different sandwiches and chose a simple one with eggs and apples.\nNoah: Apples in a sandwich? I haven't tried that.\nMaya: Neither had I. The apples made it a little sweet. My grandmother liked the idea when I told her about it later.\nNoah: Will you enter the next contest?\nMaya: I hope so. Next time, I'm going to ask about the cooking tools before we make our plan.\n\nQuestion 1. Did Maya's class win the contest?\nQuestion 2. Why did her group change its plan?\nQuestion 3. What will Maya do differently next time?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Yes, it does.",
              "No, it didn't.",
              "No, it doesn't.",
              "Yes, it did."
            ],
            "answer": 1,
            "explain": "We didn't win が答えです。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "They couldn't find any apples.",
              "There would be only one pot.",
              "Nobody liked to eat eggs.",
              "Maya's grandmother told them to make sandwiches."
            ],
            "answer": 1,
            "explain": "道具が鍋1つと聞き、メニューを変えています。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "She will bring three pots from home.",
              "She will ask about the tools in advance.",
              "She will call her grandmother during the contest.",
              "She will make the same soup."
            ],
            "answer": 1,
            "explain": "before we make our plan と条件をつけて、道具を聞くと言っています。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/02-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nI used to play soccer with my friends every afternoon. Then I hurt my leg and had to stay at home for about a month. At first I felt that I could do nothing for my team. One day our coach called me. He said, 'Some of the younger players do not know the rules yet. Can you make something for them?' I recorded short videos with toy players on a desk. I showed what players could and could not do without using many words. Two of the young players told me that they watched the videos more than once. After my leg got better, I asked them to show the rules to the new members. I was surprised at how clearly they could explain them.\n\n〈問2〉：質問を2回\nHow could you help a team when you cannot play?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) How long did the speaker have to stay at home?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "About one month.",
              "About one week.",
              "About one year.",
              "About two months."
            ],
            "answer": 0,
            "explain": "for about a month が答えです。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the speaker record? The speaker recorded (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "short"
              ],
              [
                "videos"
              ]
            ],
            "explain": "I recorded short videos がそのまま根拠です。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) What did the speaker ask the two young players to do after getting better?　（英語4語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "The speaker asked them to show the rules to the new members.",
            "explain": "後半の I asked them to show ... に注目します。",
            "minWords": 4,
            "rubrics": [
              "若い選手たちが新しいメンバーにルールを教える、という内容。",
              "4語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I could give them water during practice.",
            "explain": "放送の質問：How could you help a team when you cannot play?",
            "minWords": 5,
            "rubrics": [
              "自分でできるチームのための行動を一つ挙げる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/03-1.mp3",
        "transcript": "問題1：各問1回\n(1) When will the school festival begin?\n　ア (A) At the gym.\n　イ (B) About sixty students.\n　ウ (C) This Saturday.\n　エ (D) It was exciting.\n(2) How much was the red bag?\n　ア (A) I got it at the station.\n　イ (B) I bought three bags.\n　ウ (C) It was twenty dollars.\n　エ (D) It wasn't very big.\n(3) Could you speak a little more slowly?\n　ア (A) Yes, I spoke to her.\n　イ (B) This is a new speaker.\n　ウ (C) I'm glad you could come.\n　エ (D) Sure. I'll slow down.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：This Saturday.\nWhen は時を聞きます。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：It was twenty dollars.\nHow much はここでは値段を尋ねます。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：Sure. I'll slow down.\nスピードを落としてほしいという依頼です。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/03-2.mp3",
        "transcript": "問題2：各問2回\n(1) Liam wants to pick up plastic. His father will take him there. Where should they meet his group?\n(2) Ivy wants to work outdoors with flowers. She needs to tell her family when her group will finish. What time will it finish?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "River Bridge",
              "the River Bridge"
            ],
            "explain": "Pick up plastic の行にある集合場所は River Bridge です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "11:30",
              "11.30",
              "eleven thirty",
              "11:30 a.m.",
              "11:30 am"
            ],
            "explain": "Plant flowers はDで、終了は11:30です。"
          }
        ],
        "table": {
          "caption": "Town clean-up groups",
          "headers": [
            "Group",
            "Meeting place",
            "Work",
            "Ends"
          ],
          "rows": [
            [
              "A",
              "Park Gate",
              "Pick up paper",
              "11:00"
            ],
            [
              "B",
              "Bus Stop",
              "Wash signs",
              "12:30"
            ],
            [
              "C",
              "River Bridge",
              "Pick up plastic",
              "12:00"
            ],
            [
              "D",
              "City Hall",
              "Plant flowers",
              "11:30"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/03-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nLeo: Anna, why are you making a second sign for the school garden?\nAnna: Yesterday a visitor asked me if she could enter. Our first sign said only 'Garden,' so she didn't know if it was open to everyone.\nLeo: Could we add a picture of an open gate?\nAnna: That's a good idea. I asked my little sister to look at our new sign. She understood the gate picture, but she couldn't read the small letters.\nLeo: Then let's make the letters bigger. Which words are most important?\nAnna: Probably 'Welcome' and 'Please stay on the path.' If visitors walk between the plants, they may hurt them without knowing.\nLeo: I'll cut the new letters. Can you draw the picture again?\nAnna: Yes, I'll draw it before lunch.\n\nQuestion 1. What did the visitor want to know?\nQuestion 2. What problem did Anna's sister have?\nQuestion 3. What is Leo going to do?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "When the plants would grow.",
              "How to cut out letters.",
              "Who took the gate away.",
              "Whether she could enter the garden."
            ],
            "answer": 3,
            "explain": "見学者は入ってよいか（if she could enter）を尋ねました。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "She couldn't find the garden.",
              "She didn't understand the picture.",
              "She couldn't draw an open gate.",
              "The letters were too small for her to read."
            ],
            "answer": 3,
            "explain": "文字が小さすぎ、読めなかったと言っています。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Open the garden after lunch.",
              "Draw the gate again.",
              "Cut the new letters.",
              "Water the plants."
            ],
            "answer": 2,
            "explain": "Leo の I'll cut the new letters が根拠です。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/03-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nOur town has a small library on a bus. Every Wednesday it stops near the river and then goes to two other places. I thought I knew why people used it: they wanted to borrow books. One rainy Wednesday, I visited it to ask people about it for a school report. A man told me he was waiting to return a book, but he also wanted to talk with his neighbor. They had both lived in the town for a long time, but they had first met on the library bus. It gave them something to talk about. My report changed that day. I wrote about how the bus brings people together, not just how it carries books.\n\n〈問2〉：質問を2回\nWhat kind of books would you borrow from a library bus?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) How often does the library bus stop near the river?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "Once a month.",
              "Only on rainy days.",
              "Every day.",
              "Every Wednesday."
            ],
            "answer": 3,
            "explain": "Every Wednesday ... stops near the river が答えです。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did a man want to do with his neighbor? He wanted to (　) (　) his neighbor.　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "talk"
              ],
              [
                "with",
                "to"
              ]
            ],
            "explain": "talk with his neighbor が放送中にあります。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) What did the speaker write about in the report?　（英語4語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "The speaker wrote about how the bus brings people together.",
            "explain": "最後の I wrote about how ... を探します。",
            "minWords": 4,
            "rubrics": [
              "図書館バスが人と人をつなぐこと。",
              "4語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I would borrow books about the sea.",
            "explain": "放送の質問：What kind of books would you borrow from a library bus?",
            "minWords": 5,
            "rubrics": [
              "図書館バスで借りたい本の種類や内容を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/04-1.mp3",
        "transcript": "問題1：各問1回\n(1) Which train goes to West Station?\n　ア (A) I go there every day.\n　イ (B) For about twenty minutes.\n　ウ (C) The blue one on platform two.\n　エ (D) At West Station yesterday.\n(2) Why are you wearing a coat today?\n　ア (A) Because it's cold outside.\n　イ (B) I have two coats.\n　ウ (C) It's my brother's coat.\n　エ (D) In front of the classroom.\n(3) Shall we carry these boxes together?\n　ア (A) Yes. I'll take this one.\n　イ (B) Yes, it was a gift.\n　ウ (C) No, I can't find it.\n　エ (D) I carried them next week.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：The blue one on platform two.\nWhich train は特定の列車を尋ねます。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 0,
            "explain": "応答：Because it's cold outside.\nWhy への理由の応答は Because です。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 0,
            "explain": "応答：Yes. I'll take this one.\nShall we は一緒にする提案です。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/04-2.mp3",
        "transcript": "問題2：各問2回\n(1) Nina is fourteen and can come only on Sunday afternoon. She is too young for one of the afternoon workshops. Which workshop can she join?\n(2) Luke wants to try the workshop for children who are ten or older. On what day does he have to visit?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Clay"
            ],
            "explain": "日曜午後のうち14歳で参加できるのは Clay です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Sunday",
              "Sun",
              "Sun."
            ],
            "explain": "10歳以上の Paper は日曜日です。"
          }
        ],
        "table": {
          "caption": "Museum workshops",
          "headers": [
            "Workshop",
            "Day",
            "Start",
            "Age"
          ],
          "rows": [
            [
              "Paper",
              "Sunday",
              "10:00",
              "10+ years"
            ],
            [
              "Wood",
              "Saturday",
              "1:00",
              "12+ years"
            ],
            [
              "Clay",
              "Sunday",
              "2:00",
              "12+ years"
            ],
            [
              "Glass",
              "Sunday",
              "3:00",
              "15+ years"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/04-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nDylan: Sophie, did you finish the video for your sister's birthday?\nSophie: Yes, but it's not the video I first planned. I was going to film our whole family at dinner. My brother had to work that night, though.\nDylan: So did you wait for him to come home?\nSophie: No. I asked everyone to record a short message about one thing they remembered doing with my sister.\nDylan: What did your brother say?\nSophie: He talked about the first cake they made together. It looked terrible, but it was delicious. I had never heard that story.\nDylan: How did your sister feel about the video?\nSophie: She laughed when she saw it. Then she asked me to send it to her so she could watch it again later.\n\nQuestion 1. Did Sophie film the whole family at dinner?\nQuestion 2. What story surprised Sophie?\nQuestion 3. What did Sophie's sister ask for?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "No, she didn't.",
              "Yes, she does.",
              "No, she doesn't.",
              "Yes, she did."
            ],
            "answer": 0,
            "explain": "家族で夕食を撮る最初の案を変更しました。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Her brother and sister made a cake together.",
              "Her brother had a birthday while working.",
              "Her family never ate dinner together.",
              "Her sister bought a cake for the dinner."
            ],
            "answer": 0,
            "explain": "ケーキの話について I had never heard that story と述べます。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "A new cake.",
              "A copy of the video.",
              "A longer message from their brother.",
              "Another birthday dinner."
            ],
            "answer": 1,
            "explain": "後で見られるよう動画を送ってと頼みました。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/04-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nIn our town, new students often wait for the school bus without knowing if it is late. Last spring, the student council tried to help. First, we put a new sign at the biggest bus stop. We thought everyone could just read it, but some students had already waited for a bus at one of the smaller stops. Then we spoke to the drivers. Now, on rainy mornings, one driver calls our school office if a bus will be late. The school can tell the families who need to know. I learned that the biggest stop was not the only place to think about. The best idea started when we listened to the people who worked on the buses every day.\n\n〈問2〉：質問を2回\nWhat could make waiting for a bus easier for you?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What did the council do first?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "They got a second bus.",
              "They put up a sign.",
              "They spoke to the families.",
              "They changed the school day."
            ],
            "answer": 1,
            "explain": "First, we put a new sign が最初の行動です。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) When might a driver call the school office? A driver might call if a bus (　) (　) late.　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "will"
              ],
              [
                "be"
              ]
            ],
            "explain": "if a bus will be late に注目します。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) Why was one sign not enough?　（英語4語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "Some students waited at one of the smaller stops.",
            "explain": "but some students ... smaller stops が見落としていた点です。",
            "minWords": 4,
            "rubrics": [
              "大きな停留所の掲示では、小さな停留所で待つ生徒に届かなかった。",
              "4語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "A roof at my bus stop could help when it rains.",
            "explain": "放送の質問：What could make waiting for a bus easier for you?",
            "minWords": 5,
            "rubrics": [
              "バスを待ちやすくする具体的な工夫を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/05-1.mp3",
        "transcript": "問題1：各問1回\n(1) Where can we put our bags?\n　ア (A) On Friday morning.\n　イ (B) After the meeting.\n　ウ (C) They're not heavy.\n　エ (D) Under that table.\n(2) How long have you lived here?\n　ア (A) For about five years.\n　イ (B) I'll go home by bus.\n　ウ (C) I live near the post office.\n　エ (D) I was five.\n(3) What does your aunt do?\n　ア (A) She is my mother's sister.\n　イ (B) She went out an hour ago.\n　ウ (C) She is reading now.\n　エ (D) She works at a hospital.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：Under that table.\nWhere は場所を聞いています。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 0,
            "explain": "応答：For about five years.\nHow long はここでは居住期間です。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：She works at a hospital.\nWhat does ... do? は仕事を問うときに使います。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/05-2.mp3",
        "transcript": "問題2：各問2回\n(1) Grace wants to watch birds. She knows that the activity starts at nine, but she doesn't know where to meet. Where should she go?\n(2) Henry joins the activity that starts at ten thirty. He has a towel in his bag, but he needs to bring something else. What should he bring?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Park Office",
              "the Park Office"
            ],
            "explain": "Bird walk の集合場所は Park Office です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Pencil",
              "a pencil"
            ],
            "explain": "10:30の Plant study の持ち物は Pencil です。"
          }
        ],
        "table": {
          "caption": "School field days",
          "headers": [
            "Activity",
            "Meet",
            "Starts",
            "Bring"
          ],
          "rows": [
            [
              "Hiking",
              "North Gate",
              "8:30",
              "Water"
            ],
            [
              "Bird walk",
              "Park Office",
              "9:00",
              "Notebook"
            ],
            [
              "Beach art",
              "West Gate",
              "10:00",
              "Towel"
            ],
            [
              "Plant study",
              "Boat House",
              "10:30",
              "Pencil"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/05-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nEthan: Ruby, did you make these paper stars for the winter festival?\nRuby: Some of them. I taught people how to make the little stars, but none of us knew how to make the large ones.\nEthan: Who made those?\nRuby: A woman at the craft shop saw what we were doing and showed us how to join five pieces of paper. She lent us some strong paper, too.\nEthan: That was kind of her. Did she come to see the festival?\nRuby: She wanted to, but she was working that day. So after we put up the stars, we sent her a picture.\nEthan: Did you use all the paper she gave you?\nRuby: No. We still have enough to teach next year's group. I'd like them to learn the large stars before the next festival.\n\nQuestion 1. Did Ruby teach others how to make little stars?\nQuestion 2. Why couldn't the woman come to the festival?\nQuestion 3. What does Ruby want next year's group to do?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "No, she won't.",
              "No, she didn't.",
              "Yes, she will.",
              "Yes, she did."
            ],
            "answer": 3,
            "explain": "I taught people how to make the little stars と述べています。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "She had no more paper.",
              "She was making little stars at a school.",
              "The festival was at another shop.",
              "She had to work that day."
            ],
            "answer": 3,
            "explain": "she was working that day が理由です。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Learn how to make the large stars.",
              "Take down all the little stars.",
              "Join another town's winter festival.",
              "Buy new paper from the shop."
            ],
            "answer": 0,
            "explain": "最後の I'd like them to learn the large stars が根拠です。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/05-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nI began to study cooking because my father often worked late and I wanted to help. The first dish I tried was rice with vegetables. I cut everything before looking at the directions. When I put all the vegetables in the pan together, some pieces were still hard and others were too soft. My neighbor taught me to cook the hard ones first and add the softer ones later. The next time, I put two plates beside the stove: one for the vegetables that needed more time and one for the others. The food turned out much better. Now I read a recipe to the end before I start. It's easier to change a plan before the pan gets hot.\n\n〈問2〉：質問を2回\nWhat dish would you like to learn to cook?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What did the speaker make first?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "Soup with chicken.",
              "Fish with beans.",
              "Rice with vegetables.",
              "Bread with cheese."
            ],
            "answer": 2,
            "explain": "The first dish I tried was rice with vegetables とあります。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) Which vegetables did the neighbor say to cook first? The neighbor said to cook the (　) (　) first.　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "hard",
                "harder"
              ],
              [
                "ones",
                "vegetables"
              ]
            ],
            "explain": "cook the hard ones first が放送中の表現です。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) What does the speaker do before starting to cook now?　（英語4語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "The speaker reads the whole recipe before starting to cook.",
            "explain": "Now I read a recipe to the end before I start が根拠です。",
            "minWords": 4,
            "rubrics": [
              "調理前にレシピを最後まで読むこと。",
              "4語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I would like to learn to cook fish with vegetables.",
            "explain": "放送の質問：What dish would you like to learn to cook?",
            "minWords": 5,
            "rubrics": [
              "覚えたい料理や料理の種類を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/06-1.mp3",
        "transcript": "問題1：各問1回\n(1) Have you ever made bread before?\n　ア (A) Yes, I was.\n　イ (B) Yes, I make.\n　ウ (C) Yes, I will.\n　エ (D) Yes, I have.\n(2) How did you get to school this morning?\n　ア (A) At eight fifteen.\n　イ (B) For about an hour.\n　ウ (C) I walked here.\n　エ (D) I'm coming tomorrow.\n(3) It's very dark in here. Will you turn on the light?\n　ア (A) A little after ten.\n　イ (B) No, it wasn't dark.\n　ウ (C) Sure, I'll do it now.\n　エ (D) Yes, the light is off.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：Yes, I have.\nHave you ever ...? には have で答えます。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：I walked here.\nHow did you get ...? は移動方法を尋ねています。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：Sure, I'll do it now.\nWill you ...? はこの場面では依頼です。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/06-2.mp3",
        "transcript": "問題2：各問2回\n(1) Lily will rent a racket for one hour. She has a five-hundred-yen coin. How much does the racket cost?\n(2) Owen wants to rent something he can ride outside. At which rental desk can he get it?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "200",
              "200 yen",
              "200yen",
              "200円"
            ],
            "explain": "Racket の1時間あたりの料金は200円です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "D",
              "Desk D"
            ],
            "explain": "乗れる Bike はデスクDです。"
          }
        ],
        "table": {
          "caption": "Sports equipment rental",
          "headers": [
            "Item",
            "For one hour",
            "Return by",
            "Desk"
          ],
          "rows": [
            [
              "Ball",
              "100 yen",
              "5 p.m.",
              "A"
            ],
            [
              "Skates",
              "300 yen",
              "4 p.m.",
              "B"
            ],
            [
              "Racket",
              "200 yen",
              "6 p.m.",
              "C"
            ],
            [
              "Bike",
              "500 yen",
              "4 p.m.",
              "D"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/06-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nMax: Ivy, your class's birdhouse looks different from the others. Why did you give it such a small door?\nIvy: The first door was large, but we watched a big bird push a smaller bird away. We made a smaller hole that only the smallest birds can enter.\nMax: Where will you put it?\nIvy: We first chose the main gate. But there are always many students there, so we're going to put it by the big tree behind the gym.\nMax: That's the quietest part of the school. Do you think birds will move in today?\nIvy: I don't know. We're going to watch from far away on Fridays for a few weeks. We don't want to scare the birds.\nMax: I'd like to come watch with you next Friday.\n\nQuestion 1. Why did the class make the door smaller?\nQuestion 2. Where will they put the birdhouse?\nQuestion 3. How will the class observe the birdhouse?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "To let only the smallest birds enter.",
              "To stop all the birds from coming.",
              "To make it easier for children to see inside.",
              "To put more birdhouses in the gym."
            ],
            "answer": 0,
            "explain": "only the smallest birds can enter となるよう穴を小さくしました。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Inside the gym.",
              "By a tree behind the gym.",
              "Next to the main gate.",
              "Under a window in a classroom."
            ],
            "answer": 1,
            "explain": "元の案 main gate と変更後の場所を区別します。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "They will move it every Friday.",
              "They will look inside it every day.",
              "They will watch from far away on Fridays.",
              "They will catch a bird on Friday."
            ],
            "answer": 2,
            "explain": "watch from far away on Fridays が観察方法です。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/06-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nI run a shop that repairs pens and bags. Most customers ask me to make their things look new again. One afternoon, a girl brought an old blue bag. There was a small line of red paint on the front. I told her that I could remove it, but she asked me to leave it. She said her cousin had made the mark years ago when they painted their first picture together. All she wanted was for me to fix the broken handle. After she left, I looked at the marks on my own work table. There were many things I wanted to remember, too. Now I listen first when people bring something old to my shop.\n\n〈問2〉：質問を2回\nWhat old thing is important to you?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What color was the mark on the bag?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "Green.",
              "White.",
              "Blue.",
              "Red."
            ],
            "answer": 3,
            "explain": "赤いペンキの筋（a small line of red paint）です。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the girl want the speaker to fix? She wanted the speaker to fix the (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "broken"
              ],
              [
                "handle"
              ]
            ],
            "explain": "fix the broken handle が根拠です。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) Why did the girl want to keep the mark?　（英語6語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "It reminded her of painting with her cousin.",
            "explain": "印は、いとこと初めて絵を描いた思い出につながっています。",
            "minWords": 6,
            "rubrics": [
              "印がいとこと一緒に描いた絵の思い出だったこと。",
              "6語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "My grandfather's clock is important to me.",
            "explain": "放送の質問：What old thing is important to you?",
            "minWords": 5,
            "rubrics": [
              "自分にとって大切な古い物を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/07-1.mp3",
        "transcript": "問題1：各問1回\n(1) Who helped you with your homework?\n　ア (A) It was not difficult.\n　イ (B) Yes, I helped him.\n　ウ (C) My older sister did.\n　エ (D) At the kitchen table.\n(2) Do you mind if I open the window?\n　ア (A) No, it didn't open.\n　イ (B) I'll be outside at noon.\n　ウ (C) Yes, it has two windows.\n　エ (D) Not at all. Please do.\n(3) What will you do if it rains?\n　ア (A) I like the sound of rain.\n　イ (B) The rain stopped last night.\n　ウ (C) I'll read a book at home.\n　エ (D) It's sunny in my town.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：My older sister did.\nWho は助けた人を尋ねています。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：Not at all. Please do.\nNot at all. はこの場面では『構いません』です。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：I'll read a book at home.\n雨が降る場合に何をするか、予定を尋ねています。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/07-2.mp3",
        "transcript": "問題2：各問2回\n(1) Eva leaves school at ten to five. She wants a club that finishes before she leaves. Which club should she join?\n(2) George will go to the club that starts last. Which room should he go to?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Chess"
            ],
            "explain": "4:50より前に終了するのは Chess だけです。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Room 8",
              "8",
              "room eight"
            ],
            "explain": "最も遅く始まる Science は Room 8 です。"
          }
        ],
        "table": {
          "caption": "Meetings after school",
          "headers": [
            "Club",
            "Place",
            "Starts",
            "Ends"
          ],
          "rows": [
            [
              "Photo",
              "Room 2",
              "4:00",
              "5:00"
            ],
            [
              "Drama",
              "Room 4",
              "3:30",
              "5:15"
            ],
            [
              "Chess",
              "Room 6",
              "3:50",
              "4:40"
            ],
            [
              "Science",
              "Room 8",
              "4:10",
              "5:10"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/07-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nBen: Clara, are you still making a map of our walking route to school?\nClara: Yes. It shows places where we must be careful. I first put a red mark beside every busy road.\nBen: Was that useful?\nClara: A group of younger students tried to use the map. They didn't know which side of a road had a place to cross.\nBen: Then maybe we should draw the crossings, too. Did they tell you anything else?\nClara: One student wanted a picture of the corner store. I had only written the name, and he couldn't read it yet.\nBen: Let's take a picture of it with my camera after school.\nClara: OK. When we've changed the map, we'll ask the same students to try it again.\n\nQuestion 1. What did Clara mark first?\nQuestion 2. Why did one student want a picture of the store?\nQuestion 3. What will they do after changing the map?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Corner stores.",
              "Buildings at school.",
              "Places to cross.",
              "Busy roads."
            ],
            "answer": 3,
            "explain": "I first put a red mark beside every busy road に注目します。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "He didn't know the color of the road.",
              "He had never seen the map.",
              "He lost his own camera.",
              "He couldn't read its name yet."
            ],
            "answer": 3,
            "explain": "I had only written the name, and he couldn't read it yet が理由です。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Move the corner store.",
              "Stop showing it to the younger students.",
              "Ask the same group to try it again.",
              "Make a map for another town first."
            ],
            "answer": 2,
            "explain": "ask the same students to try it again と言っています。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/07-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nLast year I helped in a class for children who had never used a computer. Their first job was to make a birthday card. I told them where to move the mouse and when to click. A girl finished her card, but the next week she couldn't open a new page without my help. I realized I was doing too much of the thinking for her. I made a simple guide with pictures of the computer buttons. Instead of telling her each step, I showed her where she could look for help. She used the guide to open a page and added a picture of a dog. Then she showed a friend how to do it. I learned that the best help can make itself less necessary.\n\n〈問2〉：質問を2回\nWhat skill could you teach a friend for the first time?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What did the children make in the first class?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "A movie of a dog.",
              "A photo of their school.",
              "A paper map.",
              "A birthday card."
            ],
            "answer": 3,
            "explain": "Their first job was to make a birthday card が答えです。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the guide have pictures of? It had pictures of the (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "computer"
              ],
              [
                "buttons"
              ]
            ],
            "explain": "ガイドはコンピューターのボタンの写真入りです。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) How did the girl help a friend?　（英語6語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "She showed a friend how to open a page and add a picture.",
            "explain": "最後に、自分でできるようになった操作を友達に見せています。",
            "minWords": 6,
            "rubrics": [
              "友達にページを開いたり画像を加えたりする操作を見せた。",
              "6語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I could teach a friend how to play chess.",
            "explain": "放送の質問：What skill could you teach a friend for the first time?",
            "minWords": 5,
            "rubrics": [
              "友達に教えることができる技術や活動を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/08-1.mp3",
        "transcript": "問題1：各問1回\n(1) Which of these two jackets is yours?\n　ア (A) It's still raining.\n　イ (B) There are four jackets.\n　ウ (C) I bought it last week.\n　エ (D) The one with white buttons.\n(2) Are you going to visit the new park?\n　ア (A) No, I don't have one.\n　イ (B) No, she wasn't.\n　ウ (C) Yes, on Sunday.\n　エ (D) Yes, I do yesterday.\n(3) Thank you for showing me how to use this machine.\n　ア (A) Yes, I am.\n　イ (B) You're welcome.\n　ウ (C) I have been there.\n　エ (D) It's blue.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：The one with white buttons.\nどちらの上着かを見分ける特徴が答えです。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：Yes, on Sunday.\n主語と時の両方が質問に合う返答を選びます。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 1,
            "explain": "応答：You're welcome.\nお礼には You're welcome. で返せます。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/08-2.mp3",
        "transcript": "問題2：各問2回\n(1) Meg wants to buy fruit before she meets her friend at ten. Which stall sells what she wants?\n(2) Alex gets to the market at a quarter to one. He wants something to eat, not a drink. Which stall is still open and sells food?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Blue",
              "Blue Stall",
              "Stall Blue"
            ],
            "explain": "10時までに開いて果物を売っているのは Blue です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Clover",
              "Clover Stall",
              "Stall Clover"
            ],
            "explain": "12:45に営業中なのは Clover と Daisy で、食べ物は Clover です。"
          }
        ],
        "table": {
          "caption": "Market stalls",
          "headers": [
            "Stall",
            "Sells",
            "Opens",
            "Closes"
          ],
          "rows": [
            [
              "Acorn",
              "Soup",
              "9:00",
              "12:00"
            ],
            [
              "Blue",
              "Fruit",
              "9:30",
              "12:30"
            ],
            [
              "Clover",
              "Bread",
              "10:00",
              "1:00"
            ],
            [
              "Daisy",
              "Tea",
              "10:30",
              "2:00"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/08-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nOwen: Lily, how was your first time at the community radio station?\nLily: I was nervous when the host asked me to talk about the art club. I had written a long answer, but he gave me only thirty seconds.\nOwen: Did you read your whole answer quickly?\nLily: No. I said just why I joined the club, and I told listeners where our pictures would be on Saturday.\nOwen: Did anyone hear you?\nLily: My neighbor did. She came to the show and asked me which picture was mine. Before that, I didn't know that she liked art.\nOwen: Are you going to speak on the radio again?\nLily: Maybe. If I do, I'll prepare a few key words instead of writing every sentence first.\n\nQuestion 1. Did Lily read her whole answer quickly?\nQuestion 2. How did Lily learn that her neighbor liked art?\nQuestion 3. How would Lily prepare another time?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Yes, she did.",
              "No, she won't.",
              "No, she didn't.",
              "Yes, she will."
            ],
            "answer": 2,
            "explain": "No. I said just why ... と、内容を絞ったことがわかります。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Her neighbor wrote a long answer for her.",
              "Her neighbor gave the show a picture.",
              "Her neighbor heard the radio and came to the show.",
              "Her neighbor spoke first on the radio."
            ],
            "answer": 2,
            "explain": "ラジオを聞いた近所の人が作品展に来たことがきっかけです。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Write a few key words.",
              "Read her old words more quickly.",
              "Write a longer answer.",
              "Practice with no preparation at all."
            ],
            "answer": 0,
            "explain": "a few key words instead of writing every sentence が根拠です。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/08-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nMy grandfather taught me to repair shoes in his small shop. When I was younger, I was more interested in drawing and didn't want to learn. One day, however, he asked me to draw a picture of a shoe in a shop window. I drew the shape but left out the lines that showed how the pieces were joined. He showed me one of his old shoes and asked me to take it apart. After I took it apart, I could see each piece. I put the shoe back together and drew it again. Now I understood how every piece had a purpose. Now I draw a quick picture whenever I want to learn how something works. For me, drawing is a way of asking questions.\n\n〈問2〉：質問を2回\nWhat is something you would like to learn how to repair?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What did the grandfather ask the speaker to draw?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "A shop worker.",
              "A shoe.",
              "A cap.",
              "A window in a house."
            ],
            "answer": 1,
            "explain": "a picture of a shoe が目的です。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the speaker do before drawing the old shoe again? The speaker put the shoe (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "back"
              ],
              [
                "together"
              ]
            ],
            "explain": "put ... back together は分解した物を元どおりに組み立てることです。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) What does the speaker do now to learn how something works?　（英語6語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "The speaker draws a quick picture of it.",
            "explain": "最後の Now I draw a quick picture whenever ... が根拠です。",
            "minWords": 6,
            "rubrics": [
              "仕組みを学びたい物の絵を簡単に描くこと。",
              "6語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I would like to learn how to repair my bike.",
            "explain": "放送の質問：What is something you would like to learn how to repair?",
            "minWords": 5,
            "rubrics": [
              "直し方を覚えたい物を具体的に挙げる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/09-1.mp3",
        "transcript": "問題1：各問1回\n(1) How many people came to the science show?\n　ア (A) At eight o'clock.\n　イ (B) For eighty minutes.\n　ウ (C) At the city museum.\n　エ (D) About eighty.\n(2) Can I help you with these bags?\n　ア (A) Yes, please take the small one.\n　イ (B) I put them in a bag.\n　ウ (C) I bought a new bag yesterday.\n　エ (D) Yes, I can carry them.\n(3) What were you doing at seven last night?\n　ア (A) I study every night.\n　イ (B) I'll study at seven.\n　ウ (C) I was studying for a test.\n　エ (D) I'm doing it now.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：About eighty.\nHow many people は人数を聞きます。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 0,
            "explain": "応答：Yes, please take the small one.\n相手が手伝いを申し出ているので、お願いする応答が自然です。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：I was studying for a test.\n過去のある時刻の行動には was studying が合います。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/09-2.mp3",
        "transcript": "問題2：各問2回\n(1) Zoe's study group has eight members. They need a board and want to finish at five fifteen. Which room can they use?\n(2) Finn has three friends with him. They need a room with a board. What is the latest time the four students can stay in a room?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Lake",
              "Lake Room",
              "Room Lake"
            ],
            "explain": "8人、ボードあり、17:15まで使える条件を満たすのは Lake です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "6:00",
              "6",
              "six",
              "six o'clock",
              "6 p.m.",
              "6 pm",
              "6:00 p.m.",
              "6:00 pm"
            ],
            "explain": "ボードがあり4人で使える部屋のうち、最も遅いのは Ocean の6:00です。"
          }
        ],
        "table": {
          "caption": "Study rooms",
          "headers": [
            "Room",
            "Seats",
            "Board",
            "Available until"
          ],
          "rows": [
            [
              "Ocean",
              "4",
              "Yes",
              "6:00"
            ],
            [
              "Hill",
              "8",
              "No",
              "6:30"
            ],
            [
              "Lake",
              "8",
              "Yes",
              "5:30"
            ],
            [
              "Forest",
              "12",
              "Yes",
              "5:00"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/09-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nSam: Jade, did you get to try the old camera you found at your house?\nJade: I took it out to the park. It has no screen, so I thought I wouldn't like it. But I could only take twelve pictures, and I looked at each thing for longer before I took its picture.\nSam: What was the best picture?\nJade: It was of my dog sitting by the pond. I waited until he looked at me.\nSam: Could you see the pictures right away?\nJade: No. My uncle took the film to a shop, and I got the pictures a week later. That's much slower than using my phone.\nSam: Which camera will you take to the beach tomorrow?\nJade: My phone. But I want to look more carefully before I take pictures with my phone, too.\n\nQuestion 1. Where did Jade try the old camera?\nQuestion 2. Why did Jade look longer before taking each picture?\nQuestion 3. What will Jade do next time she uses her phone to take pictures?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "In a camera shop.",
              "At the beach.",
              "In her uncle's house.",
              "At the park."
            ],
            "answer": 3,
            "explain": "I took it out to the park と話しています。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "The camera showed each picture on a large screen.",
              "She could only take twelve pictures.",
              "She got the pictures quickly.",
              "She was taking pictures for the camera shop."
            ],
            "answer": 1,
            "explain": "撮れる枚数が12枚しかなかったため、前よりよく見ました。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Wait one week to look at the pictures.",
              "Take the phone to her uncle's shop.",
              "Look more carefully first.",
              "Take exactly twelve pictures."
            ],
            "answer": 2,
            "explain": "最後の I want to look more carefully が答えです。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/09-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nWe asked visitors to our school concert to tell us what they liked. Many wrote about the music. One person wrote that she had almost missed it because she couldn't read the signs from her wheelchair. I checked them and found that we had put them high on the wall. We wanted to fix the problem for our second concert. I spoke to our school office, and then our club made new signs. We put them lower down and made the arrows larger. This helped people find both the concert room and a place to rest. After the second concert I asked for comments again. I wanted to know what else we could do to help people enjoy the show.\n\n〈問2〉：質問を2回\nWhat change could make a school event easier for visitors to enjoy?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) Why did one visitor almost miss the first concert?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "She couldn't hear the sound outside.",
              "She went to the second concert instead.",
              "The music ended before she reached the school.",
              "She couldn't read the signs from her wheelchair."
            ],
            "answer": 3,
            "explain": "she couldn't read the signs from her wheelchair と書いています。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) What did the students do to the arrows? They made the (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "arrows"
              ],
              [
                "larger",
                "bigger"
              ]
            ],
            "explain": "made the arrows larger が該当します。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) Why did the speaker ask for comments after the second concert?　（英語6語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "The speaker wanted to find other ways to help visitors enjoy the show.",
            "explain": "最後の I wanted to know what else ... が理由です。",
            "minWords": 6,
            "rubrics": [
              "来場者が楽しめるよう、他の改善点を知りたかったこと。",
              "6語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "We could show visitors a simple map before the event.",
            "explain": "放送の質問：What change could make a school event easier for visitors to enjoy?",
            "minWords": 5,
            "rubrics": [
              "学校行事を来場者が楽しみやすくする工夫を一つ挙げる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  },
  {
    "groups": [
      {
        "title": "問題1｜短い質問と応答",
        "intro": "質問と4つの応答をそれぞれ1回放送します。音声で聞こえる A・B・C・D は、画面のア・イ・ウ・エに対応します。",
        "audio": "./audio/10-1.mp3",
        "transcript": "問題1：各問1回\n(1) Is there a grocery store near your house?\n　ア (A) I like the store at night.\n　イ (B) No, there wasn't a grocery bag.\n　ウ (C) Yes, there's one across the street.\n　エ (D) Yes, I often go home.\n(2) When did you get your first bicycle?\n　ア (A) I got a blue one.\n　イ (B) On my way to school.\n　ウ (C) At the bicycle shop.\n　エ (D) On my tenth birthday.\n(3) Can you tell me the way to the bank?\n　ア (A) The bank bought a new sign.\n　イ (B) I went to the bank yesterday.\n　ウ (C) I have some money.\n　エ (D) Go straight and turn left.",
        "questions": [
          {
            "id": "l11",
            "prompt": "(1) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 2,
            "explain": "応答：Yes, there's one across the street.\nIs there ...? は有無を尋ねています。"
          },
          {
            "id": "l12",
            "prompt": "(2) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：On my tenth birthday.\n初めて自転車を入手した時を尋ねています。"
          },
          {
            "id": "l13",
            "prompt": "(3) 放送を聞き、最も適切な応答を選びなさい。",
            "pts": 1,
            "tag": "listen-reply",
            "options": [
              "ア",
              "イ",
              "ウ",
              "エ"
            ],
            "answer": 3,
            "explain": "応答：Go straight and turn left.\n道順を尋ねる表現です。"
          }
        ]
      },
      {
        "title": "問題2｜資料を見て聞き取る",
        "intro": "表を見ながら、聞こえてくる2つの質問に答えます。表にある語句や数字を解答欄に記入します。質問はそれぞれ2回ずつ流れます。",
        "audio": "./audio/10-2.mp3",
        "transcript": "問題2：各問2回\n(1) Ava likes folk music. Her bus leaves at three, so she wants to see the earlier show. What time does it begin?\n(2) Joe wants to arrive after half past three and hear a show. At which stage should he wait?",
        "questions": [
          {
            "id": "l21",
            "prompt": "(1) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "11:00",
              "11",
              "eleven",
              "eleven o'clock",
              "11 a.m.",
              "11 am",
              "11:00 a.m.",
              "11:00 am"
            ],
            "explain": "Folk の早い回は11:00です。"
          },
          {
            "id": "l22",
            "prompt": "(2) 表から、質問に合う語句や数字を書き抜きなさい。",
            "pts": 1,
            "tag": "listen-table",
            "key": [
              "Garden",
              "Garden Stage",
              "Stage Garden"
            ],
            "explain": "15:30より後に始まるのは Garden の16:00の回です。"
          }
        ],
        "table": {
          "caption": "Music on Sunday",
          "headers": [
            "Stage",
            "Music",
            "First show",
            "Last show"
          ],
          "rows": [
            [
              "Tree",
              "Jazz",
              "10:30",
              "2:30"
            ],
            [
              "Gate",
              "Folk",
              "11:00",
              "3:30"
            ],
            [
              "Garden",
              "Rock",
              "12:00",
              "4:00"
            ],
            [
              "Lake",
              "Pop",
              "11:30",
              "3:00"
            ]
          ]
        }
      },
      {
        "title": "問題3｜2人の対話",
        "intro": "対話の後、英語で質問が3つ流れます。答えとして最も適切なものを1つずつ選びます。対話と質問は2回流れます。",
        "audio": "./audio/10-3.mp3",
        "transcript": "問題3：対話と質問を2回\n\nTom: Eva, are you taking the class plants home over the summer?\nEva: I wanted to, but my cat tries to eat the leaves. So I asked the bookshop on our street if it would keep the plants in its front window.\nTom: Did they agree?\nEva: Yes, but the window gets very hot in the afternoon. The owner put the plants on a table farther back from the glass.\nTom: Who will give them water?\nEva: The owner's son will. I made him a small card that says how much water each plant needs. One plant needs water only once a week.\nTom: Does he know which plant that is?\nEva: Yes, I drew a picture of each plant beside the directions. He can check the card if he forgets.\n\nQuestion 1. Why didn't Eva take the plants home?\nQuestion 2. Where did the bookshop owner put the plants?\nQuestion 3. What did Eva put beside the directions?",
        "questions": [
          {
            "id": "l31",
            "prompt": "(1) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "The bookshop asked to buy the plants.",
              "Her home gets no light.",
              "Her cat tries to eat their leaves.",
              "She can't find any water at home."
            ],
            "answer": 2,
            "explain": "my cat tries to eat the leaves が理由です。"
          },
          {
            "id": "l32",
            "prompt": "(2) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "Outside beside the bookshop door.",
              "On a table farther from the glass.",
              "At the owner's son's school.",
              "Against the hot window glass."
            ],
            "answer": 1,
            "explain": "farther back from the glass と位置を移しました。"
          },
          {
            "id": "l33",
            "prompt": "(3) 放送の質問に対する答えを1つ選びなさい。",
            "pts": 2,
            "tag": "listen-dialog",
            "options": [
              "A picture of each plant.",
              "A note about her cat.",
              "The owner's phone number.",
              "The price of each plant."
            ],
            "answer": 0,
            "explain": "I drew a picture of each plant が根拠です。"
          }
        ]
      },
      {
        "title": "問題4｜まとまりのある話・英語で記述",
        "intro": "問1はトークを2回聞き、3つの質問に答えます。問2は、英語で2回流れる質問に英語で答えます。問2の質問は画面に表示されません。",
        "audio": "./audio/10-4.mp3",
        "transcript": "問題4〈問1〉：トークを2回\nOne winter, my class wanted to help at a home for older people. We planned to sing twice and leave after lunch. When we arrived, a worker told us that some people had already had lunch and others were resting. We had only thought about our own schedule. The worker asked if we could talk with people in small groups instead. I sat with a woman who had grown up by the sea. She described the small boats that her family repaired when she was young. I thought I was there to give people something, but she gave me a story I'll never forget. The next time we went, we asked the workers about the people's schedule before making our own plan.\n\n〈問2〉：質問を2回\nWhat story would you like to hear from an older person?",
        "questions": [
          {
            "id": "l41",
            "prompt": "問1 (1) What did the class originally plan to do twice?",
            "pts": 1,
            "tag": "listen-talk",
            "options": [
              "Eat lunch.",
              "Sing.",
              "Repair boats.",
              "Ask questions."
            ],
            "answer": 1,
            "explain": "We planned to sing twice が該当します。"
          },
          {
            "id": "l42",
            "prompt": "問1 (2) How did the worker ask the students to talk with people? They were asked to talk in (　) (　).　（空欄ごとに英語1語）",
            "pts": 2,
            "tag": "listen-talk",
            "key": [
              [
                "small"
              ],
              [
                "groups"
              ]
            ],
            "explain": "talk with people in small groups が答えです。",
            "blanks": true
          },
          {
            "id": "l43",
            "prompt": "問1 (3) What did the students do differently before their next visit?　（英語6語以上）",
            "pts": 3,
            "tag": "listen-talk",
            "model": "They asked the workers about the people's schedule first.",
            "explain": "最後に、事前に相手側の予定を尋ねたと言っています。",
            "minWords": 6,
            "rubrics": [
              "次の訪問前に、職員に利用者の予定を確認したこと。",
              "6語以上の英語を書いている。",
              "質問に合う英文で、意味が伝わる。"
            ]
          },
          {
            "id": "l44",
            "prompt": "問2　放送で聞こえる英語の質問に、自分の考えや経験を英語5語以上で答えなさい。",
            "pts": 3,
            "tag": "listen-talk",
            "model": "I would like to hear about their first school trip.",
            "explain": "放送の質問：What story would you like to hear from an older person?",
            "minWords": 5,
            "rubrics": [
              "年上の人から聞きたい話題を述べる。",
              "5語以上の英語を書いている。",
              "自分の答えを、相手に伝わる意味の通った英文で書いている。"
            ]
          }
        ]
      }
    ]
  }
];
