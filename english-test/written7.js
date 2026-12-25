// Original practice questions; revised 2026-12-25.
window.ET_WRITTEN7 = [
  {
    "name": "まちの案内をつくる",
    "groups": [
      {
        "title": "筆記 1｜短い対話",
        "intro": "1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",
        "questions": [
          {
            "id": "w11",
            "label": "A",
            "tag": "dialogue",
            "prompt": "対話1　空欄 A\nNami: I found this scarf next to the piano.\nBen: [ A ]\nNami: Near the piano in the music room.",
            "options": [
              "When did you practice?",
              "Where exactly was it?",
              "Whose piano was it?",
              "Why are you cold?"
            ],
            "answer": 1,
            "explain": "返事が場所なので where の質問が合う。",
            "pts": 2
          },
          {
            "id": "w12",
            "label": "B",
            "tag": "dialogue",
            "prompt": "対話2　空欄 B\nJun: Would you like to go to the art show on Sunday?\nMia: I have a tennis match in the morning. [ B ]\nJun: Yes, it stays open until five.",
            "options": [
              "Will the show be open after lunch?",
              "Are you also in the match?",
              "Where did you play tennis?",
              "Did the show open early?"
            ],
            "answer": 0,
            "explain": "午後も開いているかに対し、5時まで開くと答えている。",
            "pts": 2
          },
          {
            "id": "w13",
            "label": "C",
            "tag": "dialogue",
            "prompt": "対話3　空欄 C\nEmi: We need two more volunteers for tomorrow.\nLeo: [ C ]\nEmi: Please ask them. Then we can finish the signs.\nLeo: I’ll ask them now, but I’m not sure [ D ].\nEmi: If they can’t come, I’ll ask the art club.",
            "options": [
              "I have already put the signs outside.",
              "The art club finished all the signs.",
              "I know two people who may be able to help.",
              "Nobody needs to come early."
            ],
            "answer": 2,
            "explain": "them が指す二人を提案する文が合う。",
            "pts": 2
          },
          {
            "id": "w14",
            "label": "D",
            "tag": "dialogue",
            "prompt": "対話3　空欄 D（上の対話）",
            "options": [
              "why you made the signs",
              "where I bought the paper",
              "that they have come here yesterday",
              "whether they are free tomorrow"
            ],
            "answer": 3,
            "explain": "If they can’t come が、明日の都合が分からないことを受ける。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 2｜会話とメール",
        "intro": "会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",
        "passages": [
          {
            "title": "会話",
            "text": "Aya: Our class is making an English map for visitors. I wrote the names of six places on this map. [空欄]\nNoah: Yes, I can find the river and the two stations, but I can’t find the entrance to the small museum. Is it on the east side?\nAya: The door on that side is for staff. Visitors should use the door near the bus stop.\nNoah: I see. ① Your note ( me / helps / where / can / see ) to go.\nAya: I also put a star next to the hill. We can watch the sunset from there. However, it takes thirty minutes to walk up from the station.\nNoah: Do all the visitors have thirty minutes? Some may come just before dinner.\nAya: You’re right. ② We ( show / them / should / also / ours ) the garden behind the station. It is only five minutes away.\nNoah: Good idea. Please show which places have a roof, too. It may rain this weekend.\nAya: I have the bus times from last month's list.\nNoah: Let's check the date. Last Sunday the bus left earlier than I expected.\nAya: I'll look at the bus company's website tonight. I'll put the Sunday times on a separate line.\n"
          },
          {
            "title": "メール",
            "text": "Hi Noah,\nThank you for testing the map. I marked the museum door by the bus stop, and I added a short route to the garden. The ticket office by the garden has a roof, so people can wait there in the rain. After talking with you, I learned that a good map [　]. I’ll show our class both the first map and the changed one tomorrow. I want our next map to be useful for people who visit a place for the first time.\nAya\n\nP.S. I checked the timetable as we discussed. The bus that leaves the museum at 4:20 runs only on weekdays. On Sunday the last bus leaves at 4:05 instead. I added this note below the museum name, not on another page. "
          },
          {
            "title": "語注",
            "text": "entrance：入口　staff：職員　route：経路　roof：屋根",
            "lang": "ja"
          }
        ],
        "questions": [
          {
            "id": "w21",
            "label": "問1",
            "tag": "dialogue",
            "prompt": "問1　会話の［空欄］に入る最も適当な文を選びなさい。",
            "options": [
              "Do you use the staff door at work?",
              "Can you find your way on it?",
              "Where have you seen the museum staff?",
              "Could you build a station near the river?"
            ],
            "answer": 1,
            "explain": "Noah は地図で見つけられる場所と、見つけられない入口を答えている。",
            "pts": 2
          },
          {
            "id": "w22a",
            "label": "問2①",
            "tag": "order",
            "prompt": "問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "helps me see where"
            ],
            "explain": "help + 人 + 動詞の原形。where to go をつなぐ。",
            "pts": 2
          },
          {
            "id": "w22b",
            "label": "問2②",
            "tag": "order",
            "prompt": "問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "should also show them",
              "also should show them"
            ],
            "explain": "should を使い、show + 人 + 場所の語順にする。",
            "pts": 2
          },
          {
            "id": "w23a",
            "label": "問3(1)",
            "tag": "cross",
            "prompt": "問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",
            "options": [
              "has more places than visitors can see",
              "needs to show only well-known places",
              "gives people details they need in real situations",
              "may be less useful when it shows entrances"
            ],
            "answer": 2,
            "explain": "入口・所要時間・雨よけを加え、実際の困り事に答えている。",
            "pts": 2
          },
          {
            "id": "w23b",
            "label": "問3(2)",
            "tag": "cross",
            "prompt": "問3(2)　日曜日に列車に乗る予定の観光客に、修正した地図が役立つ理由として最も適当なものを選びなさい。",
            "options": [
              "It shows that every bus from the museum leaves at 4:20.",
              "It includes the different Sunday bus time beside the information about the museum.",
              "It tells visitors that the hill takes only five minutes to reach.",
              "It gives the same bus time on every day so visitors need not check."
            ],
            "answer": 1,
            "explain": "会話で曜日別の時刻の確認を提案し、メールで日曜の最終バスを地図に追加した。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 3｜長文と資料",
        "intro": "英文と資料を読み、各問いに答えなさい。",
        "passages": [
          {
            "title": "Seats for the Reading Corner",
            "text": "Riko often visited the public library near her house. The library had a small reading corner for younger children. On Saturday afternoons, a volunteer read picture books there, but some children stood at the back because there were not enough seats. Riko wanted to help. She told her teacher, Mr. Cole, that she was going to ask her class for ideas. Mr. Cole then suggested visiting the library together to learn what the children and volunteers needed.\n\nAt the library, they met Ms. Reed, who worked at the front desk. She explained that the reading corner was also used by a drawing group on Tuesdays. Its tables needed a lot of space. If they put too many big chairs there, the drawing group could not move them easily. Ms. Reed asked them to find a way to solve ① this problem. Riko thought that all the new seats should be the same, but her friend Dan asked whether small children and older visitors really needed the same kind of seat.\n\nTheir class borrowed four kinds of seats and tested them. They decided that the large chair and the bench were both too heavy to move. The light seat without a back was easy to carry, and there was space for four of them near the front. The light seat with a back was better for people who wanted to rest their backs. They chose ② these two kinds of seats. They put one of each kind at the library first and asked visitors to try them before buying more.\n\nA few weeks later, Ms. Reed told the class that she saw an older visitor sitting beside a child and looking at a picture book with her. The two had never met. The new seats did not just make more room for readers; they also gave people a new way to sit together. Riko wrote a short message about the project for the school paper. “Next time,” she added, “I want to ask more people what they need before we start making plans.”"
          },
          {
            "title": "語注",
            "text": "volunteer：ボランティア　drawing：絵を描くこと　back：ここでは背もたれ　front desk：受付",
            "lang": "ja"
          }
        ],
        "table": {
          "headers": [
            "記号",
            "Seat",
            "Weight",
            "Back"
          ],
          "rows": [
            [
              "A",
              "Low seat",
              "Light",
              "No"
            ],
            [
              "B",
              "Bench",
              "Heavy",
              "No"
            ],
            [
              "C",
              "Large chair",
              "Heavy",
              "Yes"
            ],
            [
              "D",
              "Small chair",
              "Light",
              "Yes"
            ]
          ]
        },
        "questions": [
          {
            "id": "w31",
            "label": "問1",
            "tag": "reading",
            "prompt": "問1　Who suggested visiting the library together?　3語以上の英語で答えなさい。",
            "pts": 2,
            "model": "Mr. Cole did.",
            "rubrics": [
              "Mr. Cole が主語で、彼が提案したことを示している。",
              "3語以上の英文で意味が通る。"
            ],
            "explain": "冒頭に Mr. Cole then suggested とある。",
            "minWords": 3
          },
          {
            "id": "w32",
            "label": "問2",
            "tag": "japanese",
            "prompt": "問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",
            "pts": 3,
            "model": "大きな椅子を増やすと動かしにくく、火曜の絵のグループが机を置く場所を確保できなくなること。",
            "rubrics": [
              "火曜のグループは机のため場所が必要（1点）",
              "大きな椅子は動かしにくい（1点）",
              "両方が同じ場所を使うため問題になる（1点）"
            ],
            "explain": "①の直前にある drawing group と big chairs の関係を読む。"
          },
          {
            "id": "w33",
            "label": "問3",
            "tag": "chart",
            "prompt": "問3　本文と資料から、②に当てはまるものを二つ選びなさい。",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "answer": [
              0,
              3
            ],
            "explain": "軽くて背もたれなしがA、軽くて背もたれありがD。",
            "pts": 2,
            "multi": true,
            "allOrNothing": true
          },
          {
            "id": "w34",
            "label": "問4",
            "tag": "reading",
            "prompt": "問4　本文の内容に合う文を、六つから二つ選びなさい。",
            "options": [
              "Riko first heard about the library from Dan.",
              "Mr. Cole suggested going to see what people at the library needed.",
              "Both heavy kinds of seats had a back.",
              "The class bought many of each seat before asking visitors.",
              "An older visitor looked at a picture book with a child.",
              "Riko decided never to ask other people about their needs."
            ],
            "answer": [
              1,
              4
            ],
            "explain": "最初と最後の段落が根拠。重いBには背もたれがない。",
            "pts": 4,
            "multi": true
          },
          {
            "id": "w35",
            "label": "問5",
            "tag": "short-write",
            "prompt": "問5　What do you want to improve in a place you often visit? — I want to …　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",
            "pts": 3,
            "model": "make our school library easier to use.",
            "rubrics": [
              "場所を改善したい具体的な行動である（1点）",
              "書き出し I want to に続く動詞の形でつながる（1点）",
              "空欄に5語以上書けている（1点）"
            ],
            "explain": "I want to + 動詞の原形。場所と改善内容を具体的に。",
            "minWords": 5
          }
        ],
        "graph": true
      },
      {
        "title": "筆記 4｜意見英作文",
        "intro": "海外の交流校から、初めて学校を訪ねる生徒のために何を用意するか、意見を聞かれました。",
        "questions": [
          {
            "id": "w41",
            "label": "英作文",
            "tag": "essay",
            "prompt": "Which will you prepare for the visitors: a school map, a short video, or a list of useful words?\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",
            "pts": 8,
            "model": "A school map will help our visitors find their classrooms on the first day. I can mark the library and the gym, too. They will be able to walk around the school without getting lost.",
            "rubrics": [
              "最初の文を選び、本文がその選択と一致している（2点）",
              "選択した理由に具体例や説明があり、設問を満たす（3点）",
              "文と文のつながりがよく、内容が相手に伝わる（2点）",
              "書き出しを除いて30語以上（1点）"
            ],
            "explain": "最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",
            "minWords": 30,
            "starters": [
              "I will prepare a school map.",
              "I will prepare a short video.",
              "I will prepare a list of useful words."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "音で伝える地域の物語",
    "groups": [
      {
        "title": "筆記 1｜短い対話",
        "intro": "1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",
        "questions": [
          {
            "id": "w11",
            "label": "A",
            "tag": "dialogue",
            "prompt": "対話1　空欄 A\nKai: My camera won’t turn on. [ A ]\nZoe: Yes. I used it this morning, so it should work.",
            "options": [
              "How many photos did you take?",
              "Where did you leave the bag?",
              "Could I borrow yours?",
              "What kind of camera is this?"
            ],
            "answer": 2,
            "explain": "Yes と答え、今朝使ったから使えるはずと言っている。借りる依頼が合う。",
            "pts": 2
          },
          {
            "id": "w12",
            "label": "B",
            "tag": "dialogue",
            "prompt": "対話2　空欄 B\nRui: Why are you bringing two umbrellas?\nBea: [ B ]\nRui: Thanks! Mine is still at home.",
            "options": [
              "I wanted to show you my new bag.",
              "One of them is for you.",
              "I found it on the bus yesterday.",
              "I won’t go out in the rain."
            ],
            "answer": 1,
            "explain": "Rui は自分の傘を置いてきたので、貸してもらえることにお礼を言う。",
            "pts": 2
          },
          {
            "id": "w13",
            "label": "C",
            "tag": "dialogue",
            "prompt": "対話3　空欄 C\nLuca: Did you go to the book sale?\nHana: I tried, but the doors were closed.\nLuca: [ C ]\nHana: Oh, then I’ll go this afternoon. [ D ]\nLuca: Yes, but take a bag. They don’t give you one.",
            "options": [
              "They will open at one.",
              "The sale finished last month.",
              "The store is further away than I thought.",
              "The doors were blue then."
            ],
            "answer": 0,
            "explain": "午後に行くと言う理由は、1時に開くこと。",
            "pts": 2
          },
          {
            "id": "w14",
            "label": "D",
            "tag": "dialogue",
            "prompt": "対話3　空欄 D（上の対話）",
            "options": [
              "Will the doors close before noon?",
              "Can I return my library books here?",
              "Would you like me to open the doors?",
              "Can I buy more than one book?"
            ],
            "answer": 3,
            "explain": "袋を持っていくよう答えているので、買う冊数についての質問が自然。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 2｜会話とメール",
        "intro": "会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",
        "passages": [
          {
            "title": "会話",
            "text": "Mio: I want to make a short audio guide about the old bridge. I found a newspaper story about the day the bridge opened.\nSam: That sounds useful. [空欄]\nMio: It was opened in spring. There was a band by the river that day. I’d like to tell visitors how people felt about it.\nSam: My aunt was there. I can ask her to tell us what she remembers.\nMio: Great. ① Her story might ( us / to / help / understand / why ) people were so happy.\nSam: She knows the words to a song that the band played. Do you think she should sing in the guide?\nMio: ② We ( should / them / some / students / ask ) what will help them imagine that day. How about recording the street and river as well?\nSam: Good idea. We can show the old picture while the guide is playing. Then students can listen and look at the picture at the same time.\nMio: Let’s ask the teacher if we can try the guide in class next Thursday.\nSam: The guide is two minutes long. Real visitors may listen without the picture.\nMio: Then we should not say 'look at the picture' unless the listener actually has it. We can describe what is shown in a few words.\n"
          },
          {
            "title": "メール",
            "text": "Hello Sam,\nI talked to the teacher. She will let us spend the last ten minutes of class on the guide next Thursday. Before we visit your aunt, let’s write questions together. I think the guide should [　]. The newspaper gives us dates, but I want our classmates to imagine the day from a real person’s point of view. I will bring the old picture, too.\nMio\n\nP.S. The teacher has asked us to try the guide twice. The first group will listen with the picture; the second will listen without it. We'll ask both groups to describe what they imagined. This should tell us whether our words are clear even when no picture is available. "
          },
          {
            "title": "語注",
            "text": "audio guide：音声ガイド　band：楽団　imagine：想像する　point of view：見方",
            "lang": "ja"
          }
        ],
        "questions": [
          {
            "id": "w21",
            "label": "問1",
            "tag": "dialogue",
            "prompt": "問1　会話の［空欄］に入る最も適当な文を選びなさい。",
            "options": [
              "When was the bridge opened?",
              "Who wrote the song?",
              "Are you going to build a bridge?",
              "Did you read my aunt’s book?"
            ],
            "answer": 0,
            "explain": "It was opened in spring. が時期の答えになる。",
            "pts": 2
          },
          {
            "id": "w22a",
            "label": "問2①",
            "tag": "order",
            "prompt": "問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "help us understand why"
            ],
            "explain": "might の後は原形 help。help us understand why ... と続く。",
            "pts": 2
          },
          {
            "id": "w22b",
            "label": "問2②",
            "tag": "order",
            "prompt": "問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "should ask some students"
            ],
            "explain": "should ask some students とつなぐ。",
            "pts": 2
          },
          {
            "id": "w23a",
            "label": "問3(1)",
            "tag": "cross",
            "prompt": "問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",
            "options": [
              "spend most of its time on dates",
              "be played only by the river",
              "include memories as well as dates",
              "show an old picture without any sound"
            ],
            "answer": 2,
            "explain": "日付に加え、実際にその場にいた人の記憶を伝えたい。",
            "pts": 2
          },
          {
            "id": "w23b",
            "label": "問3(2)",
            "tag": "cross",
            "prompt": "問3(2)　木曜日に二つのグループに異なる方法で聞いてもらう理由は何か。",
            "options": [
              "To choose which group knows more dates about the bridge.",
              "To make sure each group hears a different story from Sam’s aunt.",
              "To find out whether listeners can imagine the scene without seeing the picture.",
              "To see which students can finish drawing the bridge first."
            ],
            "answer": 2,
            "explain": "川で聞く訪問者は写真が見られないかもしれない。画像なしでも伝わるかを比較する。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 3｜長文と資料",
        "intro": "英文と資料を読み、各問いに答えなさい。",
        "passages": [
          {
            "title": "A Radio Club for Everyone",
            "text": "On the day her school radio club began, Sora had a big smile. She and three friends were going to make a program that everyone could hear during lunch. Their first program was about sports, and they practiced it many times. It sounded clear in the club room, especially when everyone was quiet. On Friday, they played it for the first time.\n\nWhen Sora went back to her classroom, her teacher, Ms. Lee, asked her what the club had said about the football game. Sora was surprised. Ms. Lee had been standing just below a speaker, but she still could not hear every word. Plates were moving and many students were talking. Sora told the others about ① the problem. One friend wanted to turn up the sound. Another said that louder sound might make it more difficult to have a conversation during lunch.\n\nThe next week, the club asked four classmates to read one short story in four ways. They played each recording to ten students while a group of volunteers made the usual lunch sounds. The club had two rules: at least seven listeners needed to understand the story, and at least six needed to feel that the sound was not too loud. Only ② two recordings met both rules. After listening to them again, Sora preferred the one that was shorter. She used it to show other club members that a short pause between sentences could make the next idea easier to hear.\n\nAt their next meeting, the members decided to change more than the way people spoke. They invited listeners to send in questions on slips of paper, and they set up a box near the office. Many questions were about events outside school. The club soon made a program on free weekend activities near the station. Sora used to think that radio meant talking into a microphone. Now she also thought about hearing what listeners wanted to know. At the end of the month, she invited two students who had written questions to help plan the next show."
          },
          {
            "title": "語注",
            "text": "speaker：スピーカー　recording：録音　pause：間　slip of paper：紙切れ　listener：聞き手",
            "lang": "ja"
          }
        ],
        "table": {
          "headers": [
            "記号",
            "Recordings",
            "Understood the story",
            "Sound not too loud"
          ],
          "rows": [
            [
              "A",
              "Slow reading",
              "8",
              "7"
            ],
            [
              "B",
              "Fast reading",
              "5",
              "9"
            ],
            [
              "C",
              "Loud reading",
              "9",
              "3"
            ],
            [
              "D",
              "Reading with pauses",
              "7",
              "6"
            ]
          ]
        },
        "questions": [
          {
            "id": "w31",
            "label": "問1",
            "tag": "reading",
            "prompt": "問1　Who asked Sora about the football game?　3語以上の英語で答えなさい。",
            "pts": 2,
            "model": "Ms. Lee did.",
            "rubrics": [
              "Ms. Lee が答えになっている。",
              "3語以上の英文で意味が通る。"
            ],
            "explain": "2段落冒頭の Ms. Lee, asked her が根拠。",
            "minWords": 3
          },
          {
            "id": "w32",
            "label": "問2",
            "tag": "japanese",
            "prompt": "問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",
            "pts": 3,
            "model": "昼食中に食器の音や話し声があり、スピーカーのすぐ下でも放送が全部は聞き取れなかったこと。",
            "rubrics": [
              "昼食中の放送（1点）",
              "食器や話し声（1点）",
              "言葉を全部は聞き取れない（1点）"
            ],
            "explain": "部室では明瞭だったが、昼食時の教室では違った。"
          },
          {
            "id": "w33",
            "label": "問3",
            "tag": "chart",
            "prompt": "問3　本文と資料から、②に当てはまるものを二つ選びなさい。",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "answer": [
              0,
              3
            ],
            "explain": "理解7人以上、音量が大きすぎない6人以上の両方を満たすのがAとD。",
            "pts": 2,
            "multi": true,
            "allOrNothing": true
          },
          {
            "id": "w34",
            "label": "問4",
            "tag": "reading",
            "prompt": "問4　本文の内容に合う文を、六つから二つ選びなさい。",
            "options": [
              "The first program was about sports.",
              "Ms. Lee asked the club to stop making programs.",
              "Three recordings met the club’s two rules.",
              "Sora preferred the longer of the two successful recordings.",
              "The radio club asked listeners to send questions on paper.",
              "All questions were only about events inside the school."
            ],
            "answer": [
              0,
              4
            ],
            "explain": "第1段落と最後の段落。録音は二つだけ、好まれたのは短い方。",
            "pts": 4,
            "multi": true
          },
          {
            "id": "w35",
            "label": "問5",
            "tag": "short-write",
            "prompt": "問5　How can a school share news clearly with students? — We can …　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",
            "pts": 3,
            "model": "show important dates on a board.",
            "rubrics": [
              "具体的な伝え方になっている（1点）",
              "We can に続く原形から始まる（1点）",
              "5語以上（1点）"
            ],
            "explain": "方法とそれで伝える情報を結び付けよう。",
            "minWords": 5
          }
        ],
        "graph": true
      },
      {
        "title": "筆記 4｜意見英作文",
        "intro": "英語の授業で、海外の学校と一緒に作る短い番組について希望を聞かれました。",
        "questions": [
          {
            "id": "w41",
            "label": "英作文",
            "tag": "essay",
            "prompt": "Which program will you make: a music program, a sports program, or a school news program?\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",
            "pts": 8,
            "model": "A sports program is my choice because many students in both schools like sports. I will ask players about their favorite games and share two easy ways to try a new sport with friends.",
            "rubrics": [
              "最初の文を選び、本文がその選択と一致している（2点）",
              "選択した理由に具体例や説明があり、設問を満たす（3点）",
              "文と文のつながりがよく、内容が相手に伝わる（2点）",
              "書き出しを除いて30語以上（1点）"
            ],
            "explain": "最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",
            "minWords": 30,
            "starters": [
              "I will make a music program.",
              "I will make a sports program.",
              "I will make a school news program."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "暑い日に使える休憩場所",
    "groups": [
      {
        "title": "筆記 1｜短い対話",
        "intro": "1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",
        "questions": [
          {
            "id": "w11",
            "label": "A",
            "tag": "dialogue",
            "prompt": "対話1　空欄 A\nAoi: I can’t see the stage from here.\nKim: [ A ]\nAoi: Yes, please. I think I’ll be able to see it better there.",
            "options": [
              "Can you turn on the lights?",
              "Do you want to sit in the front row?",
              "Did you already see the show?",
              "Who is sitting next to you?"
            ],
            "answer": 1,
            "explain": "there と返すので、別の場所に移る提案が合う。",
            "pts": 2
          },
          {
            "id": "w12",
            "label": "B",
            "tag": "dialogue",
            "prompt": "対話2　空欄 B\nTim: These flowers look different from the ones we saw last week.\nYui: They are paper flowers.\nTim: [ B ]\nYui: My sister made them.",
            "options": [
              "When will you water them?",
              "Why are they growing so fast?",
              "Where did your teacher buy the paper?",
              "Who made them?"
            ],
            "answer": 3,
            "explain": "My sister が答えなので、作り手をたずねる疑問文。",
            "pts": 2
          },
          {
            "id": "w13",
            "label": "C",
            "tag": "dialogue",
            "prompt": "対話3　空欄 C\nHiro: I need a black pen to make this sign.\nElla: [ C ]\nHiro: Thanks. I’ll give it back after lunch.\nElla: Keep it until you finish. Can you show me [ D ]?\nHiro: Of course. Our class will put the signs on its page this evening.",
            "options": [
              "Here’s one you can use.",
              "I forgot mine, too.",
              "I already returned your pen.",
              "I don’t think the store sells pens."
            ],
            "answer": 0,
            "explain": "返すと言っているため、Ella が貸し出す発言をしている。",
            "pts": 2
          },
          {
            "id": "w14",
            "label": "D",
            "tag": "dialogue",
            "prompt": "対話3　空欄 D（上の対話）",
            "options": [
              "what you bought for lunch",
              "what the finished sign looks like",
              "why you didn’t come to school",
              "how many pens you need to buy"
            ],
            "answer": 1,
            "explain": "完成した掲示物をクラスのページに載せるという返事が合う。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 2｜会話とメール",
        "intro": "会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",
        "passages": [
          {
            "title": "会話",
            "text": "Maki: Our school wants to put a water station in the courtyard. We have to choose a good place.\nAlex: [空欄]\nMaki: At noon. That's when many students go outside to play. The station should be near the main path.\nAlex: I see. I took some pictures there yesterday. ① They ( tell / show / where / us / can ) students usually stand.\nMaki: In your first picture they stand by the south gate. There is a roof over the path near it. But the gate itself is very narrow.\nAlex: The path in the second picture is wider. When it rains, students use it to get to the gym.\nMaki: Right. ② I ( more / it / will / think / has ) space for a line of students. Maybe the station should go beside that path.\nAlex: Let's measure the space after school. We should leave enough room for people who are walking to the gym.\nAlex: We can mark where students should wait on the ground.\nMaki: The gym teacher told me that a group of students carries sports equipment along that path after lunch. A line of students must not stop them.\nAlex: Then we should find out how much space the group needs to pass.\nMaki: I'll ask the gym teacher today."
          },
          {
            "title": "メール",
            "text": "Hi Alex,\nThanks for measuring the paths with me. The south gate path is just one meter wide. The gym path is three meters wide by the wall, and it is covered from the door to the steps. I can see why the gym path works better. We shouldn’t pick a place only because it is popular. A good place [　]. I'll bring the pictures and measurements to the meeting.\nMaki\n\nP.S. The gym teacher told me that a clear space of at least two meters is needed along the gym path. The water station and students waiting beside it may use up to one meter. The school can try the new location for a week."
          },
          {
            "title": "語注",
            "text": "courtyard：中庭　station：ここでは給水所　measure：測る　measurement：測定値",
            "lang": "ja"
          }
        ],
        "questions": [
          {
            "id": "w21",
            "label": "問1",
            "tag": "dialogue",
            "prompt": "問1　会話の［空欄］に入る最も適当な文を選びなさい。",
            "options": [
              "Which school club has a meeting this week?",
              "Where are you going after the meeting?",
              "When will most students use it?",
              "How many stations were there last year?"
            ],
            "answer": 2,
            "explain": "At noon はいつ使うかの答え。",
            "pts": 2
          },
          {
            "id": "w22a",
            "label": "問2①",
            "tag": "order",
            "prompt": "問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "can show us where"
            ],
            "explain": "show 人 where ... で、人に場所を示す。",
            "pts": 2
          },
          {
            "id": "w22b",
            "label": "問2②",
            "tag": "order",
            "prompt": "問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "think it has more"
            ],
            "explain": "I think に it has more space と続ける。",
            "pts": 2
          },
          {
            "id": "w23a",
            "label": "問3(1)",
            "tag": "cross",
            "prompt": "問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",
            "options": [
              "lets people use the station without blocking others",
              "should always be next to a narrow gate",
              "should be as far from the gym as possible",
              "does not need to be useful on rainy days"
            ],
            "answer": 0,
            "explain": "幅と屋根を確認し、体育館へ行く人の通り道も考えている。",
            "pts": 2
          },
          {
            "id": "w23b",
            "label": "問3(2)",
            "tag": "cross",
            "prompt": "問3(2)　会話とメールの条件を踏まえ、試験的に給水所を置く際の適切な計画はどれか。",
            "options": [
              "Use the one-meter path by the south gate and let equipment pass there too.",
              "Use two meters of the gym path for the water station and its line.",
              "Place the station away from all paths, even if students cannot find it.",
              "Keep at least two meters of the three-meter gym path clear for people carrying equipment."
            ],
            "answer": 3,
            "explain": "幅3mから給水所・列の最大1mを引くと通行用2mが残る。1mの門前では条件を満たさない。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 3｜長文と資料",
        "intro": "英文と資料を読み、各問いに答えなさい。",
        "passages": [
          {
            "title": "A Place in the Shade",
            "text": "Last July, Eri and her cousin walked to a community garden near the station. They wanted to help their grandfather take care of the flowers. Before they reached the garden, their grandfather stopped under a tree to rest. There was no bench along the last part of the path. Eri thought about people who walked there when it was hot. She decided to ask the garden group for permission to make a small rest area.\n\nAt its next meeting, Mr. Grant, the leader of the group, told her that the garden could have two new seats. Eri wanted to put them next to the gate. She checked the spot after lunch on two sunny days. The gate was easy to find, but the ground beside it had no shade. She touched the old metal seat there and quickly took her hand away. The group did not want visitors to sit on a hot seat, so ① this situation made the plan difficult. Mr. Grant asked Eri to test other places instead of choosing the first one she saw.\n\nEri and two friends recorded the conditions in four places. Everyone agreed on two rules: each new location needed shade at three in the afternoon, and each seat had to be less than ten meters from a path. Two places, ② the ones that met both rules, became their choices. One was quiet and near flowers. The other was beside a large work area. They put a wooden seat at each and walked from the entrance with another volunteer to make sure the new seats were easy to find.\n\nIn August, Eri saw a woman reading near the flowers and two gardeners resting by the work area. Her grandfather usually rested in the quiet spot. One afternoon, a child asked him what flowers were growing nearby. He smiled and showed her. Eri wrote about the project for her class. The best part was not just having somewhere to rest. People who had not known each other could stop, talk, and learn something about the garden."
          },
          {
            "title": "語注",
            "text": "permission：許可　shade：日陰　metal：金属　location：場所　condition：条件・その場所の状態",
            "lang": "ja"
          }
        ],
        "table": {
          "headers": [
            "記号",
            "Location",
            "Shade at 3 p.m.",
            "Distance from a path"
          ],
          "rows": [
            [
              "A",
              "Beside the gate",
              "No",
              "2 m"
            ],
            [
              "B",
              "Near the flowers",
              "Yes",
              "7 m"
            ],
            [
              "C",
              "Behind the toolshed",
              "Yes",
              "13 m"
            ],
            [
              "D",
              "Beside the work area",
              "Yes",
              "4 m"
            ]
          ]
        },
        "questions": [
          {
            "id": "w31",
            "label": "問1",
            "tag": "reading",
            "prompt": "問1　Who asked Eri to test other places?　3語以上の英語で答えなさい。",
            "pts": 2,
            "model": "Mr. Grant did.",
            "rubrics": [
              "Mr. Grant が答えになっている。",
              "3語以上の英文で意味が通る。"
            ],
            "explain": "第2段落最後の Mr. Grant asked が根拠。",
            "minWords": 3
          },
          {
            "id": "w32",
            "label": "問2",
            "tag": "japanese",
            "prompt": "問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",
            "pts": 3,
            "model": "門の横は午後の日陰がなく、古い金属の座席が熱くなっていたこと。",
            "rubrics": [
              "門の横（1点）",
              "日陰がない（1点）",
              "金属の座席が熱い（1点）"
            ],
            "explain": "①の前で門は見つけやすい一方、日陰がないと説明されている。"
          },
          {
            "id": "w33",
            "label": "問3",
            "tag": "chart",
            "prompt": "問3　本文と資料から、②に当てはまるものを二つ選びなさい。",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "answer": [
              1,
              3
            ],
            "explain": "午後3時に日陰があり、道から10メートル未満なのはBとD。",
            "pts": 2,
            "multi": true,
            "allOrNothing": true
          },
          {
            "id": "w34",
            "label": "問4",
            "tag": "reading",
            "prompt": "問4　本文の内容に合う文を、六つから二つ選びなさい。",
            "options": [
              "Eri’s grandfather got tired on their way to the garden.",
              "Eri’s grandfather wanted the only seat to be at the gate.",
              "Mr. Grant asked Eri to stop looking for a place.",
              "The group used a different kind of seat in each place.",
              "Eri saw people using both new seats in August.",
              "No one talked to other visitors near the new seats."
            ],
            "answer": [
              0,
              4
            ],
            "explain": "最初の段落は祖父が途中で休んだこと、最後は両方の場所が使われたことを示す。",
            "pts": 4,
            "multi": true
          },
          {
            "id": "w35",
            "label": "問5",
            "tag": "short-write",
            "prompt": "問5　What can you do to make a hot day easier for visitors? — I can …　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",
            "pts": 3,
            "model": "show visitors a cool place to rest.",
            "rubrics": [
              "暑い日に役立つ具体的な行動（1点）",
              "I can に続く原形（1点）",
              "空欄に5語以上（1点）"
            ],
            "explain": "誰に何をできるかが分かる答えにしよう。",
            "minWords": 5
          }
        ],
        "graph": true
      },
      {
        "title": "筆記 4｜意見英作文",
        "intro": "学校の係が、暑い日に来校する人のための案内を作ります。最初に伝えることを英語で提案します。",
        "questions": [
          {
            "id": "w41",
            "label": "英作文",
            "tag": "essay",
            "prompt": "Which will you tell visitors about first: drinking water, places to rest, or how to get help?\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",
            "pts": 8,
            "model": "Visitors should know where to get drinking water. Some people may walk a long way to our school in hot weather. I want to show the nearest water station on a map near the school gate.",
            "rubrics": [
              "最初の文を選び、本文がその選択と一致している（2点）",
              "選択した理由に具体例や説明があり、設問を満たす（3点）",
              "文と文のつながりがよく、内容が相手に伝わる（2点）",
              "書き出しを除いて30語以上（1点）"
            ],
            "explain": "最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",
            "minWords": 30,
            "starters": [
              "I will tell them about drinking water first.",
              "I will tell them about places to rest first.",
              "I will tell them about how to get help first."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "練習をもっと伝わりやすく",
    "groups": [
      {
        "title": "筆記 1｜短い対話",
        "intro": "1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",
        "questions": [
          {
            "id": "w11",
            "label": "A",
            "tag": "dialogue",
            "prompt": "対話1　空欄 A\nEna: The store opens at ten, right?\nRyan: No, it opens at eleven today.\nEna: [ A ]\nRyan: Yes. We can have something to drink there while we wait.",
            "options": [
              "Will you close the store at ten?",
              "Did the store open early yesterday?",
              "How much is it to get in?",
              "Shall we go to the cafe across the street?"
            ],
            "answer": 3,
            "explain": "there で飲むと言うので、喫茶店に行く提案。",
            "pts": 2
          },
          {
            "id": "w12",
            "label": "B",
            "tag": "dialogue",
            "prompt": "対話2　空欄 B\nRei: Your bag looks lighter than yesterday.\nAna: [ B ]\nRei: Good idea. We don't need them until Monday.",
            "options": [
              "I put my math books in my locker.",
              "I brought more books to read.",
              "I found your pencils on the floor.",
              "I bought this bag online."
            ],
            "answer": 0,
            "explain": "them は月曜まで使わない複数の物。教科書をロッカーに置いたのが自然。",
            "pts": 2
          },
          {
            "id": "w13",
            "label": "C",
            "tag": "dialogue",
            "prompt": "対話3　空欄 C\nHugo: We should practice our play in the gym.\nAya: [ C ]\nHugo: Then what about the music room?\nAya: Fine. Let’s meet there as soon as [ D ].\nHugo: OK. It's our last class and finishes at four.",
            "options": [
              "It's easy to hear everyone in the gym.",
              "The basketball team is using the gym now.",
              "I have brought our clothes to the gym.",
              "The gym is next to the music room."
            ],
            "answer": 1,
            "explain": "別室を提案する理由は、体育館を使えないこと。",
            "pts": 2
          },
          {
            "id": "w14",
            "label": "D",
            "tag": "dialogue",
            "prompt": "対話3　空欄 D（上の対話）",
            "options": [
              "the gym has a new floor",
              "the music room gets colder",
              "our science class ends",
              "you finish dinner"
            ],
            "answer": 2,
            "explain": "最後の授業は4時終了という返事と一致する。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 2｜会話とメール",
        "intro": "会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",
        "passages": [
          {
            "title": "会話",
            "text": "Lina: I'm going to show exchange students how to play a card game. I have written all the rules in English.\nJo: [空欄]\nLina: Yes, there are twelve rules. Some of them are long, so it might take a while to understand them.\nJo: When I learned the game, I watched my brother play one round. ① It ( learn / during / me / helped / when ) to use each card.\nLina: I see. We could show the students a short example before we give them the rules.\nJo: At first, give them just five cards. Then they can learn the rest of the rules as they play.\nLina: ② That ( make / easier / did / will / it ) for them to start. Can you help me make example cards?\nJo: Sure. I'll use red for cards that do something special. The regular ones can be blue.\nJo: Some students may not know what each color means.\nLina: Let's put a small mark on each special card, too. A player can look at the mark when deciding what to do.\nJo: We can give the first example without speaking and see if the players can follow it.\n"
          },
          {
            "title": "メール",
            "text": "Hi Jo,\nThe new cards are ready. I marked the special cards in red, and I put one short example on the back of each card. I think our first plan had a problem: it asked new players to remember everything before playing. Now we can [　]. Let's try the new plan with a person who has never seen the game.\nLina\n\nP.S. I asked our teacher to choose two students who do not know the game. One will first get the cards with the old rules. The other will see the short example and new cards. We will give both the same amount of time and then ask them to show the first move. "
          },
          {
            "title": "語注",
            "text": "rule：規則　round：ゲームのひと区切り　regular：普通の",
            "lang": "ja"
          }
        ],
        "questions": [
          {
            "id": "w21",
            "label": "問1",
            "tag": "dialogue",
            "prompt": "問1　会話の［空欄］に入る最も適当な文を選びなさい。",
            "options": [
              "Are there many rules?",
              "Where will you buy the game?",
              "Can I take the English test now?",
              "Did you lose your cards?"
            ],
            "answer": 0,
            "explain": "Yes と答え、規則は12あると言っている。",
            "pts": 2
          },
          {
            "id": "w22a",
            "label": "問2①",
            "tag": "order",
            "prompt": "問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "helped me learn when"
            ],
            "explain": "helped me learn + when to use ... とつながる。",
            "pts": 2
          },
          {
            "id": "w22b",
            "label": "問2②",
            "tag": "order",
            "prompt": "問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "will make it easier"
            ],
            "explain": "will make it easier for them to ... で、始めやすくする。",
            "pts": 2
          },
          {
            "id": "w23a",
            "label": "問3(1)",
            "tag": "cross",
            "prompt": "問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",
            "options": [
              "make them learn more rules at once",
              "show them the cards after the game ends",
              "start with a simple example and let them learn as they play",
              "stop using different colors for different cards"
            ],
            "answer": 2,
            "explain": "短い実演から入り、遊ぶ中で他の規則を知る案。",
            "pts": 2
          },
          {
            "id": "w23b",
            "label": "問3(2)",
            "tag": "cross",
            "prompt": "問3(2)　先生が選んだ二人に同じ時間を与える理由として最も適切なものはどれか。",
            "options": [
              "To compare the two ways of introducing the game under similar conditions.",
              "To make sure both students memorize all twelve rules first.",
              "To let the second player copy every move of the first.",
              "To decide which player can speak English more quickly."
            ],
            "answer": 0,
            "explain": "説明方法の違いを比べるため、時間という別の条件を同じにしている。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 3｜長文と資料",
        "intro": "英文と資料を読み、各問いに答えなさい。",
        "passages": [
          {
            "title": "Instructions for a Paper Toy",
            "text": "Every winter, Lily's school held a meeting for children who would enter the school the next year. Lily's science club planned to show them how to make a paper toy that turned like a small fan. The club had used the same instructions for years. They gave each child a sheet of paper, some tape, and a list of steps. Lily made her own toy in one minute. She was sure that the children could make one, too.\n\nA week before the meeting, Lily and her teacher, Mr. Park, asked a group of younger children to try the old instructions. Most of them stopped at the second step, even though they could read all the words. The sheet said to fold the paper, but it did not show which edge should go over which. Some children tried the wrong way and had to start over. Lily had made the toy many times, so she had not noticed ① this difficulty. Mr. Park asked her to listen to the children before explaining the answer.\n\nThe club made four new sets of instructions. They invited ten new children to try each set on another day. Their goal was to have at least eight of the ten children finish the toy by themselves. They also hoped that each set would take less than three minutes on average. Only ② two sets of instructions met both goals. Lily chose the set with pictures of hands, because it did not need a screen or batteries. The club put that set beside each pile of materials on the day of the meeting.\n\nOne child at the meeting finished and then asked whether she could use wider paper to make a bigger toy. Lily did not know the answer, but the child had time to try it herself. Soon several children were comparing toys of different sizes. Lily had wanted to teach them the right steps. After watching their experiments, she saw another purpose: when everyone can start, more people can find their own questions and try to answer them."
          },
          {
            "title": "語注",
            "text": "instructions：作り方の説明　tape：テープ　fold：折る　edge：端　average：平均　material：材料",
            "lang": "ja"
          }
        ],
        "table": {
          "headers": [
            "記号",
            "Instructions",
            "Children who finished",
            "Average time"
          ],
          "rows": [
            [
              "A",
              "Color photos",
              "7",
              "2 min"
            ],
            [
              "B",
              "Short video",
              "9",
              "2 min"
            ],
            [
              "C",
              "Pictures of hands",
              "8",
              "2.5 min"
            ],
            [
              "D",
              "Longer text",
              "8",
              "4 min"
            ]
          ]
        },
        "questions": [
          {
            "id": "w31",
            "label": "問1",
            "tag": "reading",
            "prompt": "問1　Who asked Lily to listen to the children first?　3語以上の英語で答えなさい。",
            "pts": 2,
            "model": "Mr. Park did.",
            "rubrics": [
              "Mr. Park が答えになっている。",
              "3語以上の意味の通る英文。"
            ],
            "explain": "第2段落の最後に書いてある。",
            "minWords": 3
          },
          {
            "id": "w32",
            "label": "問2",
            "tag": "japanese",
            "prompt": "問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",
            "pts": 3,
            "model": "指示には紙を折るとあっても、どちらの端をどちらの上に重ねるかが示されず、子どもたちが2番目の手順で迷ったこと。",
            "rubrics": [
              "紙を折る2番目の手順（1点）",
              "端の向きが示されない（1点）",
              "子どもが進めなかった（1点）"
            ],
            "explain": "読めなかったのではなく、具体的な折り方が分からなかった。"
          },
          {
            "id": "w33",
            "label": "問3",
            "tag": "chart",
            "prompt": "問3　本文と資料から、②に当てはまるものを二つ選びなさい。",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "answer": [
              1,
              2
            ],
            "explain": "8人以上が完成し、平均3分未満を満たすのはBとC。",
            "pts": 2,
            "multi": true,
            "allOrNothing": true
          },
          {
            "id": "w34",
            "label": "問4",
            "tag": "reading",
            "prompt": "問4　本文の内容に合う文を、六つから二つ選びなさい。",
            "options": [
              "The club had used its old instructions for years.",
              "Lily noticed the problem even before the children tried the old instructions.",
              "The club tested the four new sets with one child.",
              "Lily chose a set that needed a screen.",
              "A child wanted to try making a larger paper toy.",
              "The children never compared their toys."
            ],
            "answer": [
              0,
              4
            ],
            "explain": "第1段落の years と、最後の段落の wider paper / bigger toy が根拠。",
            "pts": 4,
            "multi": true
          },
          {
            "id": "w35",
            "label": "問5",
            "tag": "short-write",
            "prompt": "問5　How would you help a new student learn a school rule? — I would …　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",
            "pts": 3,
            "model": "show how we follow the rule at school.",
            "rubrics": [
              "新入生に学校のきまりを伝える方法である（1点）",
              "I would の直後に原形を置く（1点）",
              "5語以上（1点）"
            ],
            "explain": "Explain, show, give などから具体的な行動を述べる。",
            "minWords": 5
          }
        ],
        "graph": true
      },
      {
        "title": "筆記 4｜意見英作文",
        "intro": "交流会の係として、新しい活動のやり方をどう知らせるか、先生に答えます。",
        "questions": [
          {
            "id": "w41",
            "label": "英作文",
            "tag": "essay",
            "prompt": "Which will you use first: pictures, a short video, or a live example?\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",
            "pts": 8,
            "model": "Pictures are useful because everyone can look at them at their own speed. We can put one next to each table. If someone forgets the next step, they can check the picture without waiting for a teacher.",
            "rubrics": [
              "最初の文を選び、本文がその選択と一致している（2点）",
              "選択した理由に具体例や説明があり、設問を満たす（3点）",
              "文と文のつながりがよく、内容が相手に伝わる（2点）",
              "書き出しを除いて30語以上（1点）"
            ],
            "explain": "最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",
            "minWords": 30,
            "starters": [
              "I will use pictures first.",
              "I will use a short video first.",
              "I will use a live example first."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "だれもが参加しやすいイベント",
    "groups": [
      {
        "title": "筆記 1｜短い対話",
        "intro": "1〜3の対話が成り立つように、空欄A〜Dに入る最も適当なものを、各問4つから一つ選びなさい。",
        "questions": [
          {
            "id": "w11",
            "label": "A",
            "tag": "dialogue",
            "prompt": "対話1　空欄 A\nNao: I remember this painting. My dad showed me a picture of it.\nLuis: [ A ]\nNao: No, it’s my first time seeing the real one.",
            "options": [
              "Have you seen it here before?",
              "Did your dad show you a picture?",
              "Does your dad own a camera?",
              "Is this your first time seeing it?"
            ],
            "answer": 0,
            "explain": "No と答えて初めて本物を見たと言うため、以前ここで見たかという質問。",
            "pts": 2
          },
          {
            "id": "w12",
            "label": "B",
            "tag": "dialogue",
            "prompt": "対話2　空欄 B\nSara: Two trains go to the park. Which one should we take?\nYuto: [ B ]\nSara: Good. That gives us ten minutes to buy our tickets.",
            "options": [
              "We bought our tickets ten minutes ago.",
              "The train from the park is full.",
              "Let's take the one that leaves in ten minutes.",
              "We missed both trains."
            ],
            "answer": 2,
            "explain": "切符を用意する10分があるのは、10分後に出る便を選んだから。",
            "pts": 2
          },
          {
            "id": "w13",
            "label": "C",
            "tag": "dialogue",
            "prompt": "対話3　空欄 C\nNao: The children’s race starts at nine. But the ground is very wet.\nLena: [ C ]\nNao: I'll check. The club often posts changes there.\nLena: Great. Please tell me [ D ].\nNao: Sure. I’ll send you the new time if there is one.",
            "options": [
              "I ran faster today than yesterday.",
              "Could you check the club’s notice board?",
              "Did you lend me your running shoes?",
              "There are no other races this year."
            ],
            "answer": 1,
            "explain": "there はクラブが変更を掲示する場所。",
            "pts": 2
          },
          {
            "id": "w14",
            "label": "D",
            "tag": "dialogue",
            "prompt": "対話3　空欄 D（上の対話）",
            "options": [
              "who won the race last year",
              "where you bought your shoes",
              "why the children want to run",
              "if they change the starting time"
            ],
            "answer": 3,
            "explain": "新しい時刻があれば知らせるという応答につながる。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 2｜会話とメール",
        "intro": "会話を読み、問1・問2に答えなさい。問3は会話とメールの両方を読み、答えなさい。",
        "passages": [
          {
            "title": "会話",
            "text": "Hana: I’m planning a welcome event at the city gym. Some people told me they don't know anyone on their teams.\nIvan: [空欄]\nHana: Yesterday, after we showed everyone the team list. They asked whether they could talk to their teammates before the first game.\nIvan: How about giving each team a small task to do together before the games?\nHana: ① That ( talk / help / to / players / could ) to one another. What kind of task would work?\nIvan: They could choose a team name or draw a sign. We should allow people to choose how they help.\nHana: Good idea. ② Let's ( find / can / out / each / what ) team needs before we buy anything.\nIvan: I'll visit each group after class. I can show them a few examples if they don't have any ideas.\nIvan: One student wants to write words instead of drawing.\nHana: We shouldn't choose the task for the team.\nIvan: We will open the gym early. What if some students cannot arrive until the usual time?\nHana: Let's save the last five minutes before each game for the whole team to talk."
          },
          {
            "title": "メール",
            "text": "Hi Ivan,\nI talked to the gym manager. She can open the gym thirty minutes earlier for us. We’ll give each team some paper and pens. They can still decide whether they want to draw a sign or choose a team name. I think people will feel more comfortable if they [　]. Let's ask them on the day which task they chose and how it helped.\nHana\n\nP.S. I'll put paper on each team's table. If a student arrives late, a teammate can show what they have done and invite the new person to add one idea. We do not need every team to finish a sign. Our aim is for everyone to speak to someone before the first game."
          },
          {
            "title": "語注",
            "text": "teammate：チームの仲間　task：作業　compete：競う　manager：責任者",
            "lang": "ja"
          }
        ],
        "questions": [
          {
            "id": "w21",
            "label": "問1",
            "tag": "dialogue",
            "prompt": "問1　会話の［空欄］に入る最も適当な文を選びなさい。",
            "options": [
              "Which team won yesterday?",
              "Is the city gym far from school?",
              "Will you play in the last game?",
              "When did they tell you that?"
            ],
            "answer": 3,
            "explain": "Yesterday が聞いた時期を答えている。",
            "pts": 2
          },
          {
            "id": "w22a",
            "label": "問2①",
            "tag": "order",
            "prompt": "問2①　会話の①の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "could help players talk"
            ],
            "explain": "could help + 人 + 動詞の原形。後ろの to は talk to に用いる。",
            "pts": 2
          },
          {
            "id": "w22b",
            "label": "問2②",
            "tag": "order",
            "prompt": "問2②　会話の②の（　）内から4語を選び、正しい語順で書きなさい。",
            "key": [
              "find out what each"
            ],
            "explain": "find out what each team needs で、何が必要なのか確かめる。",
            "pts": 2
          },
          {
            "id": "w23a",
            "label": "問3(1)",
            "tag": "cross",
            "prompt": "問3(1)　会話とメールから考え、メールの［　］に入るものを選びなさい。",
            "options": [
              "do something together before they compete",
              "arrive after the first game has ended",
              "are told which sign each team must draw",
              "stay away from new teammates"
            ],
            "answer": 0,
            "explain": "試合前にチームで共同作業をすることを提案している。",
            "pts": 2
          },
          {
            "id": "w23b",
            "label": "問3(2)",
            "tag": "cross",
            "prompt": "問3(2)　遅れて到着した生徒への対応として、二人の考えに最も合うものはどれか。",
            "options": [
              "Ask the student to finish a separate sign without talking to the team.",
              "Let a teammate explain their work and invite the student to add an idea.",
              "Require the student to arrive thirty minutes earlier next time before taking part.",
              "Ask the team to stop talking and start the game at once."
            ],
            "answer": 1,
            "explain": "全員が何らかの形で会話できることが目的。既に進んだ作業を紹介して一つのアイデアを加えられる。",
            "pts": 2
          }
        ]
      },
      {
        "title": "筆記 3｜長文と資料",
        "intro": "英文と資料を読み、各問いに答えなさい。",
        "passages": [
          {
            "title": "The Exchange Fair",
            "text": "In April, a group of students in Kasumi’s town planned a fair where guests could bring books and puzzles to trade with other people. At a smaller fair the year before, some guests had walked around holding the things they wanted to trade. They only talked to friends because there were no signs showing where to put things. Ms. Allen, who ran the community center, asked Kasumi to find a way to make the fair easier for new guests.\n\nKasumi thought guests should place everything on one long table. On a practice day, she asked her friends to set up the table and let several guests try using it. The books and puzzles were placed together. One child who wanted a short book had to look through many puzzle boxes before finding one. Kasumi wrote down ① what happened to the child. She wanted people to see what kind of things were available as soon as they arrived, without having to check every item.\n\nThe group tested four arrangements the next week. They gave each guest two small jobs. One job was to find a short book within two minutes. The other was to take a puzzle box to the open area without walking down a narrow path. The plan would pass if at least seven guests could find the right book on time and if guests could carry the box along a wide path. Only ② two arrangements passed. Kasumi asked a guest using a wheelchair to choose between them after testing the paths together. The guest picked the one with books and puzzles on different sides of the room.\n\nOn the day of the fair, Kasumi saw many guests walking straight to the things that interested them. Two people who had just met started a puzzle together in the open area. The team decided to give each visitor a paper card to share ideas for the next fair. Kasumi had originally thought that the job was to move tables and chairs, but she learned something else. If she learned how people actually used the room, she could help them spend more time meeting each other."
          },
          {
            "title": "語注",
            "text": "trade：交換する　arrangement：配置　narrow：狭い　wheelchair：車いす　available：手に入る",
            "lang": "ja"
          }
        ],
        "table": {
          "headers": [
            "記号",
            "Arrangement",
            "Found the book in time",
            "Wide path to open area"
          ],
          "rows": [
            [
              "A",
              "One mixed table",
              "5",
              "Yes"
            ],
            [
              "B",
              "Separate sides",
              "8",
              "Yes"
            ],
            [
              "C",
              "Labeled groups on the same side",
              "7",
              "Yes"
            ],
            [
              "D",
              "Tables close together",
              "9",
              "No"
            ]
          ]
        },
        "questions": [
          {
            "id": "w31",
            "label": "問1",
            "tag": "reading",
            "prompt": "問1　Who asked Kasumi to make the fair easier for new guests?　3語以上の英語で答えなさい。",
            "pts": 2,
            "model": "Ms. Allen did.",
            "rubrics": [
              "Ms. Allen が答えになっている。",
              "3語以上の英語で意味が通る。"
            ],
            "explain": "第1段落最後の Ms. Allen ... asked が根拠。",
            "minWords": 3
          },
          {
            "id": "w32",
            "label": "問2",
            "tag": "japanese",
            "prompt": "問2　本文中の①が具体的に何を指すか、日本語で書きなさい。",
            "pts": 3,
            "model": "短い本を探していた子が、短い本を見つけるまでに多くのパズル箱の中や間を調べなければならなかったこと。",
            "rubrics": [
              "探していたのは短い本（1点）",
              "本とパズルが一緒に置かれていた（1点）",
              "多くのパズル箱を確認してやっと見つけた（1点）"
            ],
            "explain": "①の前の One child の行動に注目する。"
          },
          {
            "id": "w33",
            "label": "問3",
            "tag": "chart",
            "prompt": "問3　本文と資料から、②に当てはまるものを二つ選びなさい。",
            "options": [
              "A",
              "B",
              "C",
              "D"
            ],
            "answer": [
              1,
              2
            ],
            "explain": "7人以上が時間内に見つけ、かつ通路が広いのはBとC。",
            "pts": 2,
            "multi": true,
            "allOrNothing": true
          },
          {
            "id": "w34",
            "label": "問4",
            "tag": "reading",
            "prompt": "問4　本文の内容に合う文を、六つから二つ選びなさい。",
            "options": [
              "At the first small fair everyone found a place to put books easily.",
              "Kasumi first wanted to use one long table.",
              "All four arrangements passed both tests.",
              "No visitor helped the team choose between the final arrangements.",
              "Two people who had just met started a puzzle together.",
              "The team decided not to collect ideas from guests."
            ],
            "answer": [
              1,
              4
            ],
            "explain": "第2段落の最初と、最後の段落の puzzle together が根拠。",
            "pts": 4,
            "multi": true
          },
          {
            "id": "w35",
            "label": "問5",
            "tag": "short-write",
            "prompt": "問5　What could help new visitors join a school event? — I think …　書き出しに続く5語以上の英語を入力しなさい。書き出しは入力しなくてよい。",
            "pts": 3,
            "model": "a clear sign would help new visitors.",
            "rubrics": [
              "初参加の人に役立つ提案である（1点）",
              "I think に続いて文をつくる（1点）",
              "5語以上（1点）"
            ],
            "explain": "I think の後に主語・動詞を置き、何が役立つか述べる。",
            "minWords": 5
          }
        ],
        "graph": true
      },
      {
        "title": "筆記 4｜意見英作文",
        "intro": "地域の交流イベントで、初めて来た人が他の人と話しやすくなる活動を一つ提案します。",
        "questions": [
          {
            "id": "w41",
            "label": "英作文",
            "tag": "essay",
            "prompt": "Which activity will you suggest: a simple game, a small team task, or a short tour?\n最初の文を一つ選び、それに続けて理由を含む30語以上の英語を書きなさい。最初の文は語数に含めません。",
            "pts": 8,
            "model": "A small team task will give people a reason to talk to each other. They can work together to make a welcome sign. Even someone who is shy can help by drawing a picture or choosing a color.",
            "rubrics": [
              "最初の文を選び、本文がその選択と一致している（2点）",
              "選択した理由に具体例や説明があり、設問を満たす（3点）",
              "文と文のつながりがよく、内容が相手に伝わる（2点）",
              "書き出しを除いて30語以上（1点）"
            ],
            "explain": "最初の定型文は30語に数えません。選択を示す→理由を述べる→具体的な場面を書く、の順でまとめよう。",
            "minWords": 30,
            "starters": [
              "I will suggest a simple game.",
              "I will suggest a small team task.",
              "I will suggest a short tour."
            ]
          }
        ]
      }
    ]
  }
];
