// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-04",
    "title": {
      "es": "Charlie Sheen, de 61 años, revela que lleva nueve sin una relación seria: \"Pasé buena parte de mis cincuenta pidiendo perdón\"",
      "en": "Charlie Sheen, 61, reveals that he has been without a serious relationship for nine years: \"I spent a good part of my fifties asking for forgiveness\"",
      "cn": "01. 61 岁的查理·辛 (Charlie Sheen) 透露，他已经九年没有认真谈恋爱了：“我五十多岁的大部分时间都在寻求原谅”"
    },
    "intro": "这位演员解释说，自从他戒酒后，他就致力于修复被毒瘾破坏的纽带，",
    "sentences": [
      {
        "id": 1,
        "es": "El actor ha explicado que desde que dejó de beber se ha dedicado a reparar los vínculos que las adicciones destruyeron y no ha tenido \"energía\" para más.",
        "en": "The actor has explained that since he stopped drinking he has dedicated himself to repairing the bonds that addictions destroyed and he has not had \"energy\" for more.",
        "cn": "这位演员解释说，自从他戒酒后，他就致力于修复被酒瘾破坏的纽带，但他没有“精力”去做更多。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Charlie Sheen, de 61 años, revela que lleva nueve sin una relación seria: \"Pasé buena parte de mis cincuenta pidiendo perdón\"",
        "en": "Charlie Sheen, 61, reveals that he has been without a serious relationship for nine years: \"I spent a good part of my fifties asking for forgiveness\"",
        "cn": "61 岁的查理·辛 (Charlie Sheen) 透露，他已经九年没有认真谈恋爱了：“我五十多岁的大部分时间都在寻求原谅”",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "charlie",
        "pos": "voc.",
        "cn": "查理",
        "en": "Charlie",
        "example": "El actor ha explicado que desde que dejó de beber se ha dedicado a reparar los vínculos que las adicciones destruyeron y no ha tenido \"energía\" para más.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "sheen",
        "pos": "voc.",
        "cn": "光泽",
        "en": "sheen",
        "example": "Charlie Sheen, de 61 años, revela que lleva nueve sin una relación seria: \"Pasé buena parte de mis cincuenta pidiendo perdón\"",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「charlie」在文中的表达",
      "detail": "「charlie」在本文语境下表示“查理”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「charlie」在文中的中文含义是？",
      "options": [
        "A. 查理",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「charlie」在此处意为：查理。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-04",
    "title": {
      "es": "Sonsoles Ónega explica por qué no hubo tarta en su cumpleaños: \"He cogido 11 kilos al no fumar, mi madre dice que estoy muy gorda\"",
      "en": "Sonsoles Ónega explains why there was no cake on her birthday: \"I have gained 11 kilos by not smoking, my mother says I am very fat\"",
      "cn": "02. Sonsoles Ónega 解释了生日那天没有蛋糕的原因：“不抽烟我体重增加了 11 公斤，我妈妈说我很胖”"
    },
    "intro": "11 月 30 日，这位主持人在节目《现在是 Sonsoles》中庆祝了自己的 49 岁生日。",
    "sentences": [
      {
        "id": 1,
        "es": "La presentadora celebró su 49 cumpleaños, que cumplió el pasado 30 de noviembre, en su programa, 'Y ahora Sonsoles'.",
        "en": "The presenter celebrated her 49th birthday, which she celebrated on November 30, on her program, 'And now Sonsoles'.",
        "cn": "11 月 30 日，这位主持人在节目《现在是 Sonsoles》中庆祝了自己的 49 岁生日。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Sonsoles Ónega explica por qué no hubo tarta en su cumpleaños: \"He cogido 11 kilos al no fumar, mi madre dice que estoy muy gorda\"",
        "en": "Sonsoles Ónega explains why there was no cake on her birthday: \"I have gained 11 kilos by not smoking, my mother says I am very fat\"",
        "cn": "Sonsoles Ónega 解释了生日那天没有蛋糕的原因：“不抽烟我体重增加了 11 公斤，我妈妈说我很胖”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "sonsoles",
        "pos": "voc.",
        "cn": "松索斯",
        "en": "sonsoles",
        "example": "La presentadora celebró su 49 cumpleaños, que cumplió el pasado 30 de noviembre, en su programa, 'Y ahora Sonsoles'.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "ónega",
        "pos": "voc.",
        "cn": "奥涅加",
        "en": "onega",
        "example": "Sonsoles Ónega explica por qué no hubo tarta en su cumpleaños: \"He cogido 11 kilos al no fumar, mi madre dice que estoy muy gorda\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「sonsoles」在文中的表达",
      "detail": "「sonsoles」在本文语境下表示“松索斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「sonsoles」在文中的中文含义是？",
      "options": [
        "A. 松索斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「sonsoles」在此处意为：松索斯。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-04",
    "title": {
      "es": "AuronPlay, TheGreft y otros 'influencers' reaccionan a la polémica de Ester Expósito, ElXokas y Kylian Mbappé: \"Una vergüenza\"",
      "en": "AuronPlay, TheGreft and other 'influencers' react to the controversy of Ester Expósito, ElXokas and Kylian Mbappé: \"A shame\"",
      "cn": "03. AuronPlay、TheGreft 和其他“影响者”对 Ester Expósito、ElXokas 和 Kylian Mbappé 的争议做出反应：“耻辱”"
    },
    "intro": "在姆巴佩为其搭档辩护而引起网络骚动之后，一些人谈到了“流媒体”的言论。",
    "sentences": [
      {
        "id": 1,
        "es": "Tras el revuelo en redes por la defensa de Mbappé a su pareja, varios se han pronunciado sobre las palabras del 'streamer' y sobre el tuit del futbolista.",
        "en": "After the commotion on social media over Mbappé's defense of his partner, several have spoken out about the streamer's words and about the footballer's tweet.",
        "cn": "在社交媒体上因姆巴佩为其搭档辩护而引发骚动后，一些人对主播的言论和这位足球运动员的推文发表了评论。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "AuronPlay, TheGreft y otros 'influencers' reaccionan a la polémica de Ester Expósito, ElXokas y Kylian Mbappé: \"Una vergüenza\"",
        "en": "AuronPlay, TheGreft and other 'influencers' react to the controversy of Ester Expósito, ElXokas and Kylian Mbappé: \"A shame\"",
        "cn": "AuronPlay、TheGreft 和其他“影响者”对 Ester Expósito、ElXokas 和 Kylian Mbappé 的争议做出反应：“耻辱”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "auronplay",
        "pos": "voc.",
        "cn": "奥龙游戏",
        "en": "auronplay",
        "example": "Tras el revuelo en redes por la defensa de Mbappé a su pareja, varios se han pronunciado sobre las palabras del 'streamer' y sobre el tuit del futbolista.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "thegreft",
        "pos": "voc.",
        "cn": "格雷夫特",
        "en": "thegreft",
        "example": "AuronPlay, TheGreft y otros 'influencers' reaccionan a la polémica de Ester Expósito, ElXokas y Kylian Mbappé: \"Una vergüenza\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「auronplay」在文中的表达",
      "detail": "「auronplay」在本文语境下表示“奥龙游戏”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「auronplay」在文中的中文含义是？",
      "options": [
        "A. 奥龙游戏",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「auronplay」在此处意为：奥龙游戏。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-04",
    "title": {
      "es": "Rafa Nadal, sobre si entrenaría a sus hijos para ser tenistas profesionales: \"Quizá yo sea el adecuado para ayudarles\"",
      "en": "Rafa Nadal, on whether he would train his children to be professional tennis players: \"Maybe I am the right one to help them\"",
      "cn": "04. 拉法·纳达尔谈及是否会训练自己的孩子成为职业网球运动员：“也许我是帮助他们的合适人选”"
    },
    "intro": "这位前巴利阿里网球运动员保证，他希望他的孩子们参加一些运动。",
    "sentences": [
      {
        "id": 1,
        "es": "El extenista balear ha asegurado que le gustaría que sus hijos practicaran algún deporte.",
        "en": "The former Balearic tennis player has assured that he would like his children to play some sport.",
        "cn": "这位前巴利阿里网球运动员保证，他希望他的孩子们参加一些运动。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Rafa Nadal, sobre si entrenaría a sus hijos para ser tenistas profesionales: \"Quizá yo sea el adecuado para ayudarles\"",
        "en": "Rafa Nadal, on whether he would train his children to be professional tennis players: \"Maybe I am the right one to help them\"",
        "cn": "拉法·纳达尔谈及是否会训练自己的孩子成为职业网球运动员：“也许我是帮助他们的合适人选”",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "nadal",
        "pos": "voc.",
        "cn": "纳达尔",
        "en": "Nadal",
        "example": "El extenista balear ha asegurado que le gustaría que sus hijos practicaran algún deporte.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "sobre",
        "pos": "voc.",
        "cn": "关于",
        "en": "about",
        "example": "Rafa Nadal, sobre si entrenaría a sus hijos para ser tenistas profesionales: \"Quizá yo sea el adecuado para ayudarles\"",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「nadal」在文中的表达",
      "detail": "「nadal」在本文语境下表示“纳达尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「nadal」在文中的中文含义是？",
      "options": [
        "A. 纳达尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「nadal」在此处意为：纳达尔。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-04",
    "title": {
      "es": "La lesión de Lamine Yamal, algo más que cansancio: dice adiós hasta 2027",
      "en": "Lamine Yamal's injury, more than just fatigue: he says goodbye until 2027",
      "cn": "05. 拉明·亚马尔的受伤，不仅仅是疲劳：他要告别到2027年"
    },
    "intro": "这名巴萨前锋的右大腿股二头肌受了轻伤。",
    "sentences": [
      {
        "id": 1,
        "es": "El delantero azulgrana tiene una pequeña lesión en el bíceps femoral del muslo derecho.",
        "en": "The Barça striker has a small injury to the femoral biceps of his right thigh.",
        "cn": "这名巴萨前锋的右大腿股二头肌受了轻伤。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "La lesión de Lamine Yamal, algo más que cansancio: dice adiós hasta 2027",
        "en": "Lamine Yamal's injury, more than just fatigue: he says goodbye until 2027",
        "cn": "拉明·亚马尔的受伤，不仅仅是疲劳：他要告别到2027年",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lesión",
        "pos": "voc.",
        "cn": "受伤",
        "en": "injury",
        "example": "El delantero azulgrana tiene una pequeña lesión en el bíceps femoral del muslo derecho.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "lamine",
        "pos": "voc.",
        "cn": "层压板",
        "en": "laminate",
        "example": "La lesión de Lamine Yamal, algo más que cansancio: dice adiós hasta 2027",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lesión」在文中的表达",
      "detail": "「lesión」在本文语境下表示“受伤”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lesión」在文中的中文含义是？",
      "options": [
        "A. 受伤",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lesión」在此处意为：受伤。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-04",
    "title": {
      "es": "San Sebastián renuncia a ser sede del Mundial de Fútbol 2030",
      "en": "San Sebastián renounces hosting the 2030 World Cup",
      "cn": "06. 圣塞巴斯蒂安放弃主办 2030 年世界杯"
    },
    "intro": "圣塞巴斯蒂安市市长乔恩·因绍斯蒂（Jon Insausti）确认辞职，原因是“日常生活中的重要问题”",
    "sentences": [
      {
        "id": 1,
        "es": "Jon Insausti, alcalde donostiarra, ha confirmado la renuncia por \"las importantes afecciones en la vida cotidiana\" de la ciudad.",
        "en": "Jon Insausti, mayor of San Sebastián, has confirmed the resignation due to \"the significant effects on daily life\" in the city.",
        "cn": "圣塞巴斯蒂安市市长乔恩·因绍斯蒂（Jon Insausti）确认辞职，原因是该市“对日常生活产生了重大影响”。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "San Sebastián renuncia a ser sede del Mundial de Fútbol 2030",
        "en": "San Sebastián renounces hosting the 2030 World Cup",
        "cn": "圣塞巴斯蒂安放弃主办 2030 年世界杯",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "sebastián",
        "pos": "voc.",
        "cn": "塞巴斯蒂安",
        "en": "sebastian",
        "example": "Jon Insausti, alcalde donostiarra, ha confirmado la renuncia por \"las importantes afecciones en la vida cotidiana\" de la ciudad.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "renuncia",
        "pos": "voc.",
        "cn": "辞职",
        "en": "resignation",
        "example": "San Sebastián renuncia a ser sede del Mundial de Fútbol 2030",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「sebastián」在文中的表达",
      "detail": "「sebastián」在本文语境下表示“塞巴斯蒂安”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「sebastián」在文中的中文含义是？",
      "options": [
        "A. 塞巴斯蒂安",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「sebastián」在此处意为：塞巴斯蒂安。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-04",
    "title": {
      "es": "Luis Miguel, novio de Paloma Cuevas, saca nuevo disco, 'Mi gran amor', nueve años después del último",
      "en": "Luis Miguel, Paloma Cuevas' boyfriend, releases a new album, 'Mi gran amor', nine years after the last one",
      "cn": "07. 帕洛玛·奎瓦斯 (Paloma Cuevas) 的男友路易斯·米格尔 (Luis Miguel) 在上一张专辑九年后发行了一张新专辑《Mi gran amor》"
    },
    "intro": "他的最后一张录音室专辑是 2017 年的“México por siempre!”。",
    "sentences": [
      {
        "id": 1,
        "es": "Su último álbum de estudio fue 2017 '¡México por siempre.",
        "en": "His last studio album was 2017 'Mexico por siempre.",
        "cn": "他的最后一张录音室专辑是 2017 年的《Mexico por siempre》。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Luis Miguel, novio de Paloma Cuevas, saca nuevo disco, 'Mi gran amor', nueve años después del último",
        "en": "Luis Miguel, Paloma Cuevas' boyfriend, releases a new album, 'Mi gran amor', nine years after the last one",
        "cn": "帕洛玛·奎瓦斯 (Paloma Cuevas) 的男友路易斯·米格尔 (Luis Miguel) 在上一张专辑九年后发行了一张新专辑《Mi gran amor》",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "miguel",
        "pos": "voc.",
        "cn": "米格尔",
        "en": "Miguel",
        "example": "Su último álbum de estudio fue 2017 '¡México por siempre.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "novio",
        "pos": "voc.",
        "cn": "男朋友",
        "en": "boyfriend",
        "example": "Luis Miguel, novio de Paloma Cuevas, saca nuevo disco, 'Mi gran amor', nueve años después del último",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「miguel」在文中的表达",
      "detail": "「miguel」在本文语境下表示“米格尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「miguel」在文中的中文含义是？",
      "options": [
        "A. 米格尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「miguel」在此处意为：米格尔。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-04",
    "title": {
      "es": "Inés Fernández-Ordóñez podría ser la primera mujer que dirige la RAE si supera la pugna con Juan Luis Cebrián",
      "en": "Inés Fernández-Ordóñez could be the first woman to lead the RAE if she overcomes the fight with Juan Luis Cebrián",
      "cn": "08. 如果伊内斯·费尔南德斯·奥尔多涅斯战胜与胡安·路易斯·塞布里安的斗争，她可能成为第一位领导 RAE 的女性"
    },
    "intro": "12 月 10 日星期四，将举行第二次投票，以决定谁将领导该机构。",
    "sentences": [
      {
        "id": 1,
        "es": "El jueves 10 de diciembre tendrá lugar la segunda votación que decidirá quién se pondrá al frente de la institución.",
        "en": "On Thursday, December 10, the second vote will take place to decide who will lead the institution.",
        "cn": "12 月 10 日星期四，将举行第二次投票，以决定谁将领导该机构。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Inés Fernández-Ordóñez podría ser la primera mujer que dirige la RAE si supera la pugna con Juan Luis Cebrián",
        "en": "Inés Fernández-Ordóñez could be the first woman to lead the RAE if she overcomes the fight with Juan Luis Cebrián",
        "cn": "如果伊内斯·费尔南德斯·奥尔多涅斯战胜与胡安·路易斯·塞布里安的斗争，她可能成为第一位领导 RAE 的女性",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "fernández",
        "pos": "voc.",
        "cn": "费尔南德斯",
        "en": "fernandez",
        "example": "El jueves 10 de diciembre tendrá lugar la segunda votación que decidirá quién se pondrá al frente de la institución.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "ordóñez",
        "pos": "voc.",
        "cn": "奥尔多涅斯",
        "en": "ordóñez",
        "example": "Inés Fernández-Ordóñez podría ser la primera mujer que dirige la RAE si supera la pugna con Juan Luis Cebrián",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「fernández」在文中的表达",
      "detail": "「fernández」在本文语境下表示“费尔南德斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「fernández」在文中的中文含义是？",
      "options": [
        "A. 费尔南德斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「fernández」在此处意为：费尔南德斯。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-04",
    "title": {
      "es": "Los equilibrios de fiscales y juez: el aforamiento les impide investigar a Sánchez e ir al Supremo exige \"indicios sólidos\"",
      "en": "The balance of prosecutors and judges: the capacity prevents them from investigating Sánchez and going to the Supreme Court requires \"solid evidence\"",
      "cn": "09. 检察官和法官的平衡：能力阻止他们调查桑切斯，上最高法院需要“确凿证据”"
    },
    "intro": "教练将在一月份听取 Santos Cerdán、Leire Díez 和 Javier Pérez Dolset 的陈述，然后再决定 Sánchez 是否",
    "sentences": [
      {
        "id": 1,
        "es": "El instructor tomará declaración a Santos Cerdán, Leire Díez y Javier Pérez Dolset en enero, antes de decidir si Sánchez debe ser imputado por el vínculo con las cloacas que le atribuye la UCO.",
        "en": "The instructor will take statements from Santos Cerdán, Leire Díez and Javier Pérez Dolset in January, before deciding whether Sánchez should be charged for the link with the sewers that the UCO attributes to him.",
        "cn": "教员将于一月份听取 Santos Cerdán、Leire Díez 和 Javier Pérez Dolset 的陈述，然后决定是否应因 UCO 认定桑切斯与下水道的连接而对桑切斯收取费用。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los equilibrios de fiscales y juez: el aforamiento les impide investigar a Sánchez e ir al Supremo exige \"indicios sólidos\"",
        "en": "The balance of prosecutors and judges: the capacity prevents them from investigating Sánchez and going to the Supreme Court requires \"solid evidence\"",
        "cn": "检察官和法官的平衡：能力阻止他们调查桑切斯，上最高法院需要“确凿证据”",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "equilibrios",
        "pos": "voc.",
        "cn": "余额",
        "en": "balances",
        "example": "El instructor tomará declaración a Santos Cerdán, Leire Díez y Javier Pérez Dolset en enero, antes de decidir si Sánchez debe ser imputado por el vínculo con las cloacas que le atribuye la UCO.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "fiscales",
        "pos": "voc.",
        "cn": "检察官",
        "en": "prosecutors",
        "example": "Los equilibrios de fiscales y juez: el aforamiento les impide investigar a Sánchez e ir al Supremo exige \"indicios sólidos\"",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「equilibrios」在文中的表达",
      "detail": "「equilibrios」在本文语境下表示“余额”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「equilibrios」在文中的中文含义是？",
      "options": [
        "A. 余额",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「equilibrios」在此处意为：余额。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-04",
    "title": {
      "es": "El PSOE se divide por la elección de líder: estos son los que quieren hacerlo antes de los comicios de mayo... y los que quieren después",
      "en": "The PSOE is divided over the election of leader: these are those who want to do it before the May elections... and those who want to do it after",
      "cn": "10. 西班牙社会党在领导人选举问题上存在分歧：一些人希望在五月选举之前进行选举……而另一些人则希望在五月选举之后进行选举"
    },
    "intro": "一些人认为联合会的行动是基于他们的选举利益，但另一些人则认为有明确的倾向",
    "sentences": [
      {
        "id": 1,
        "es": "Algunos consideran que que las federaciones se mueven en función de su interés electoral, pero otros ven una clara disputa entre sanchistas y no sanchistas.",
        "en": "Some consider that the federations move based on their electoral interest, but others see a clear dispute between sanchistas and non-sanchistas.",
        "cn": "一些人认为联合会的行动是基于他们的选举利益，但另一些人则认为桑奇斯塔和非桑奇斯塔之间存在明显的争议。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "El PSOE se divide por la elección de líder: estos son los que quieren hacerlo antes de los comicios de mayo... y los que quieren después",
        "en": "The PSOE is divided over the election of leader: these are those who want to do it before the May elections... and those who want to do it after",
        "cn": "西班牙社会党在领导人选举问题上存在分歧：一些人希望在五月选举之前进行选举……而另一些人则希望在五月选举之后进行选举",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "divide",
        "pos": "voc.",
        "cn": "划分",
        "en": "divide",
        "example": "Algunos consideran que que las federaciones se mueven en función de su interés electoral, pero otros ven una clara disputa entre sanchistas y no sanchistas.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "elección",
        "pos": "voc.",
        "cn": "选择",
        "en": "choice",
        "example": "El PSOE se divide por la elección de líder: estos son los que quieren hacerlo antes de los comicios de mayo... y los que quieren después",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「divide」在文中的表达",
      "detail": "「divide」在本文语境下表示“划分”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「divide」在文中的中文含义是？",
      "options": [
        "A. 划分",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「divide」在此处意为：划分。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
