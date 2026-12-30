// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-30",
    "title": {
      "es": "Tu horóscopo diario: miércoles 30 de diciembre de 2026",
      "en": "Your daily horoscope: Wednesday, December 30, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 30 日星期三"
    },
    "intro": "在 20minutos.es 中查看昨天、今天和明天的星座运势",
    "sentences": [
      {
        "id": 1,
        "es": "Consultar el horóscopo de ayer, hoy y mañana en 20minutos.",
        "en": "Consult the horoscope for yesterday, today and tomorrow in 20 minutes.",
        "cn": "20 分钟内查看昨天、今天和明天的星座运势。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Tu horóscopo diario: miércoles 30 de diciembre de 2026",
        "en": "Your daily horoscope: Wednesday, December 30, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 30 日星期三",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "horóscopo",
        "pos": "voc.",
        "cn": "星座运势",
        "en": "horoscope",
        "example": "Consultar el horóscopo de ayer, hoy y mañana en 20minutos.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "diario",
        "pos": "voc.",
        "cn": "日记",
        "en": "diary",
        "example": "Tu horóscopo diario: miércoles 30 de diciembre de 2026",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「horóscopo」在文中的表达",
      "detail": "「horóscopo」在本文语境下表示“星座运势”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「horóscopo」在文中的中文含义是？",
      "options": [
        "A. 星座运势",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「horóscopo」在此处意为：星座运势。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-30",
    "title": {
      "es": "Russell Brand quiere tener un vis a vis con su mujer, pero la normativa penitenciaria se lo impide",
      "en": "Russell Brand wants to have a meeting with his wife, but prison regulations prevent him from doing so",
      "cn": "02. 拉塞尔·布兰德 (Russell Brand) 想与妻子会面，但监狱规定不允许他这样做"
    },
    "intro": "这位英国演员因强奸和三起性侵犯罪被判十年半徒刑，目前正在服刑。",
    "sentences": [
      {
        "id": 1,
        "es": "El actor británico cumple una condena de diez años y medio de cárcel por una violación y tres agresiones sexuales.",
        "en": "The British actor is serving a ten and a half year prison sentence for rape and three sexual assaults.",
        "cn": "这位英国演员因强奸和三起性侵犯罪被判十年半徒刑，目前正在服刑。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Russell Brand quiere tener un vis a vis con su mujer, pero la normativa penitenciaria se lo impide",
        "en": "Russell Brand wants to have a meeting with his wife, but prison regulations prevent him from doing so",
        "cn": "拉塞尔·布兰德 (Russell Brand) 想与妻子会面，但监狱规定不允许他这样做",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "russell",
        "pos": "voc.",
        "cn": "罗素",
        "en": "russell",
        "example": "El actor británico cumple una condena de diez años y medio de cárcel por una violación y tres agresiones sexuales.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "brand",
        "pos": "voc.",
        "cn": "品牌",
        "en": "brand",
        "example": "Russell Brand quiere tener un vis a vis con su mujer, pero la normativa penitenciaria se lo impide",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「russell」在文中的表达",
      "detail": "「russell」在本文语境下表示“罗素”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「russell」在文中的中文含义是？",
      "options": [
        "A. 罗素",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「russell」在此处意为：罗素。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-30",
    "title": {
      "es": "Marta Peñate responde a las críticas por opinar sobre precio de la vivienda: \"¿No me puedo quejar porque tengo dinero?\"",
      "en": "Marta Peñate responds to criticism for giving her opinion on housing prices: \"Can't I complain because I have money?\"",
      "cn": "03. 玛尔塔·佩纳特(Marta Peñate)回应因发表自己对房价的看法而受到的批评：“我不能因为我有钱而抱怨吗？”"
    },
    "intro": "“幸存者全明星”获奖者证明了年轻人获得个人住房的困难",
    "sentences": [
      {
        "id": 1,
        "es": "La ganadora de 'Supervivientes All Stars' ha reivindicado las dificultades de los jóvenes para acceder a una vivienda pese a su buena situación económica.",
        "en": "The winner of 'Survivors All Stars' has claimed the difficulties of young people in accessing housing despite their good economic situation.",
        "cn": "“幸存者全明星”的获胜者声称，尽管年轻人的经济状况良好，但他们在获得住房方面仍存在困难。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Marta Peñate responde a las críticas por opinar sobre precio de la vivienda: \"¿No me puedo quejar porque tengo dinero?\"",
        "en": "Marta Peñate responds to criticism for giving her opinion on housing prices: \"Can't I complain because I have money?\"",
        "cn": "玛尔塔·佩纳特(Marta Peñate)回应因发表自己对房价的看法而受到的批评：“我不能因为我有钱而抱怨吗？”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "marta",
        "pos": "voc.",
        "cn": "貂",
        "en": "marten",
        "example": "La ganadora de 'Supervivientes All Stars' ha reivindicado las dificultades de los jóvenes para acceder a una vivienda pese a su buena situación económica.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "peñate",
        "pos": "voc.",
        "cn": "佩尼亚特",
        "en": "peñate",
        "example": "Marta Peñate responde a las críticas por opinar sobre precio de la vivienda: \"¿No me puedo quejar porque tengo dinero?\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「marta」在文中的表达",
      "detail": "「marta」在本文语境下表示“貂”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「marta」在文中的中文含义是？",
      "options": [
        "A. 貂",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「marta」在此处意为：貂。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-30",
    "title": {
      "es": "La montaña rusa de Carlos Alcaraz, de tocar fondo a la gloria: seis títulos y nuevos récords en un año marcado por una dura lesión",
      "en": "Carlos Alcaraz's roller coaster, from hitting rock bottom to glory: six titles and new records in a year marked by a tough injury",
      "cn": "04. 卡洛斯·阿尔卡拉斯的过山车，从谷底到辉煌：在重伤的一年里六次夺冠并创造新纪录"
    },
    "intro": "穆尔西亚人在遭受迄今为止最严重的伤病的一个赛季中继续增加他的数据。",
    "sentences": [
      {
        "id": 1,
        "es": "El murciano siguió incrementando sus números en una temporada donde sufrió su lesión más importante hasta la fecha.",
        "en": "The Murcian continued to increase his numbers in a season where he suffered his most important injury to date.",
        "cn": "穆尔西亚人在遭受迄今为止最严重的伤病的一个赛季中继续增加他的数据。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "La montaña rusa de Carlos Alcaraz, de tocar fondo a la gloria: seis títulos y nuevos récords en un año marcado por una dura lesión",
        "en": "Carlos Alcaraz's roller coaster, from hitting rock bottom to glory: six titles and new records in a year marked by a tough injury",
        "cn": "卡洛斯·阿尔卡拉斯的过山车，从谷底到辉煌：在重伤的一年里六次夺冠并创造新纪录",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "montaña",
        "pos": "voc.",
        "cn": "山",
        "en": "mountain",
        "example": "El murciano siguió incrementando sus números en una temporada donde sufrió su lesión más importante hasta la fecha.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "carlos",
        "pos": "voc.",
        "cn": "卡洛斯",
        "en": "Carlos",
        "example": "La montaña rusa de Carlos Alcaraz, de tocar fondo a la gloria: seis títulos y nuevos récords en un año marcado por una dura lesión",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「montaña」在文中的表达",
      "detail": "「montaña」在本文语境下表示“山”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「montaña」在文中的中文含义是？",
      "options": [
        "A. 山",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「montaña」在此处意为：山。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-30",
    "title": {
      "es": "Salen a la luz los mensajes de Óscar Freire a su exmujer: \"Te voy a hacer la vida imposible, eres una egoísta, solo quieres el dinero\"",
      "en": "Óscar Freire's messages to his ex-wife come to light: \"I'm going to make your life impossible, you're selfish, you only want the money\"",
      "cn": "05. 奥斯卡·弗莱雷对前妻的留言曝光：“我会让你的生活变得不可能，你很自私，你只想要钱”"
    },
    "intro": "自上周四以来，这位前自行车手在与前任发生冲突后一直被关进临时监狱。",
    "sentences": [
      {
        "id": 1,
        "es": "El exciclista se encuentra en prisión provisional desde el pasado jueves, tras protagonizar un enfrentamiento con su exmujer, con la que atraviesa un complicado proceso de divorcio, y el hombre que se encontraba con ella.",
        "en": "The former cyclist has been in provisional prison since last Thursday, after starring in a confrontation with his ex-wife, with whom he is going through a complicated divorce process, and the man who was with her.",
        "cn": "这位前自行车手自上周四以来一直被关进临时监狱，此前他与正在经历复杂离婚程序的前妻以及与她在一起的男子发生了冲突。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Salen a la luz los mensajes de Óscar Freire a su exmujer: \"Te voy a hacer la vida imposible, eres una egoísta, solo quieres el dinero\"",
        "en": "Óscar Freire's messages to his ex-wife come to light: \"I'm going to make your life impossible, you're selfish, you only want the money\"",
        "cn": "奥斯卡·弗莱雷对前妻的留言曝光：“我会让你的生活变得不可能，你很自私，你只想要钱”",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "salen",
        "pos": "voc.",
        "cn": "他们出来了",
        "en": "they come out",
        "example": "El exciclista se encuentra en prisión provisional desde el pasado jueves, tras protagonizar un enfrentamiento con su exmujer, con la que atraviesa un complicado proceso de divorcio, y el hombre que se encontraba con ella.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "mensajes",
        "pos": "voc.",
        "cn": "消息",
        "en": "messages",
        "example": "Salen a la luz los mensajes de Óscar Freire a su exmujer: \"Te voy a hacer la vida imposible, eres una egoísta, solo quieres el dinero\"",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「salen」在文中的表达",
      "detail": "「salen」在本文语境下表示“他们出来了”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「salen」在文中的中文含义是？",
      "options": [
        "A. 他们出来了",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「salen」在此处意为：他们出来了。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-30",
    "title": {
      "es": "La antideportiva reacción de los canteranos del PSG tras eliminar al Barça de LaLiga Futures: el árbitro tuvo que intervenir",
      "en": "The unsportsmanlike reaction of the PSG youth players after eliminating Barça from LaLiga Futures: the referee had to intervene",
      "cn": "06. 西甲未来淘汰巴萨后巴黎圣日尔曼青年球员的不符合体育精神的反应：裁判不得不干预"
    },
    "intro": "库勒队在第 XXX 届西甲未来国际锦标赛四分之一决赛中以 2-1 落败，对手是",
    "sentences": [
      {
        "id": 1,
        "es": "El conjunto culé cayó 2-1 en los cuartos de final de la XXX edición del Torneo Internacional LaLiga Futures, que enfrentará en semifinales a Juventus y Real Madrid y PSG y Betis.",
        "en": "The culé team fell 2-1 in the quarterfinals of the XXX edition of the LaLiga Futures International Tournament, which will face Juventus and Real Madrid and PSG and Betis in the semifinals.",
        "cn": "库勒队在第 XXX 届西甲未来国际锦标赛四分之一决赛中以 2-1 落败，半决赛将对阵尤文图斯和皇家马德里，以及巴黎圣日耳曼和贝蒂斯。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "La antideportiva reacción de los canteranos del PSG tras eliminar al Barça de LaLiga Futures: el árbitro tuvo que intervenir",
        "en": "The unsportsmanlike reaction of the PSG youth players after eliminating Barça from LaLiga Futures: the referee had to intervene",
        "cn": "西甲未来淘汰巴萨后巴黎圣日尔曼青年球员的不符合体育精神的反应：裁判不得不干预",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "antideportiva",
        "pos": "voc.",
        "cn": "缺乏体育精神的",
        "en": "unsportsmanlike",
        "example": "El conjunto culé cayó 2-1 en los cuartos de final de la XXX edición del Torneo Internacional LaLiga Futures, que enfrentará en semifinales a Juventus y Real Madrid y PSG y Betis.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "reacción",
        "pos": "voc.",
        "cn": "反应",
        "en": "reaction",
        "example": "La antideportiva reacción de los canteranos del PSG tras eliminar al Barça de LaLiga Futures: el árbitro tuvo que intervenir",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「antideportiva」在文中的表达",
      "detail": "「antideportiva」在本文语境下表示“缺乏体育精神的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「antideportiva」在文中的中文含义是？",
      "options": [
        "A. 缺乏体育精神的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「antideportiva」在此处意为：缺乏体育精神的。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-30",
    "title": {
      "es": "'Sinfónico' de Pablo Alborán arrebata a Quevedo el último número 1 del año",
      "en": "'Symphonic' by Pablo Alborán snatches the last number 1 of the year from Quevedo",
      "cn": "07. 巴勃罗·阿尔博兰 (Pablo Alborán) 的《交响曲》从克维多 (Quevedo) 手中夺走了今年最后一个第一名"
    },
    "intro": "这是这位来自马拉加的歌手自 20 年职业生涯开始以来第八次登上 Promusicae 排行榜专辑第一名。",
    "sentences": [
      {
        "id": 1,
        "es": "Es el octavo número 1 en discos para el cantante malagueño en la lista de Promusicae desde el inicio de su carrera en 2010.",
        "en": "It is the eighth number 1 album for the Malaga singer on the Promusicae list since the start of his career in 2010.",
        "cn": "这是这位马拉加歌手自 2010 年开始职业生涯以来第八张登上 Promusicae 排行榜第一名的专辑。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "'Sinfónico' de Pablo Alborán arrebata a Quevedo el último número 1 del año",
        "en": "'Symphonic' by Pablo Alborán snatches the last number 1 of the year from Quevedo",
        "cn": "巴勃罗·阿尔博兰 (Pablo Alborán) 的《交响曲》从克维多 (Quevedo) 手中夺走了今年最后一个第一名",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "sinfónico",
        "pos": "voc.",
        "cn": "交响乐的",
        "en": "symphonic",
        "example": "Es el octavo número 1 en discos para el cantante malagueño en la lista de Promusicae desde el inicio de su carrera en 2010.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "pablo",
        "pos": "voc.",
        "cn": "巴勃罗",
        "en": "Pablo",
        "example": "'Sinfónico' de Pablo Alborán arrebata a Quevedo el último número 1 del año",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「sinfónico」在文中的表达",
      "detail": "「sinfónico」在本文语境下表示“交响乐的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「sinfónico」在文中的中文含义是？",
      "options": [
        "A. 交响乐的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「sinfónico」在此处意为：交响乐的。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-30",
    "title": {
      "es": "La Nobel de Literatura Elfriede Jelinek anuncia su último texto largo para pasar a ser una 'autora aficionada'",
      "en": "Nobel Prize winner Elfriede Jelinek announces her last long text to become an 'amateur author'",
      "cn": "08. 诺贝尔奖获得者埃尔弗里德·耶利内克宣布她最后一篇长文成为“业余作家”"
    },
    "intro": "这位奥地利作家呼应了人们对丈夫去世的哀悼、日益增长的仇外心理和拒绝移民的情绪。",
    "sentences": [
      {
        "id": 1,
        "es": "La autora austríaca se hace eco del duelo por la muerte de su marido, de la creciente xenofobia y del rechazo a la inmigración en Europa.",
        "en": "The Austrian author echoes the mourning for the death of her husband, the growing xenophobia and the rejection of immigration in Europe.",
        "cn": "这位奥地利作家呼应了人们对她丈夫去世的哀悼、日益增长的仇外心理以及欧洲拒绝移民的情况。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "La Nobel de Literatura Elfriede Jelinek anuncia su último texto largo para pasar a ser una 'autora aficionada'",
        "en": "Nobel Prize winner Elfriede Jelinek announces her last long text to become an 'amateur author'",
        "cn": "诺贝尔奖获得者埃尔弗里德·耶利内克宣布她最后一篇长文成为“业余作家”",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "nobel",
        "pos": "voc.",
        "cn": "诺贝尔",
        "en": "nobel",
        "example": "La autora austríaca se hace eco del duelo por la muerte de su marido, de la creciente xenofobia y del rechazo a la inmigración en Europa.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "literatura",
        "pos": "voc.",
        "cn": "文学",
        "en": "literature",
        "example": "La Nobel de Literatura Elfriede Jelinek anuncia su último texto largo para pasar a ser una 'autora aficionada'",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「nobel」在文中的表达",
      "detail": "「nobel」在本文语境下表示“诺贝尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「nobel」在文中的中文含义是？",
      "options": [
        "A. 诺贝尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「nobel」在此处意为：诺贝尔。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-30",
    "title": {
      "es": "Felipe VI designa como candidato a la Presidencia del Gobierno a Feijóo y el debate de investidura será los días 12 y 13 de enero",
      "en": "Felipe VI appoints Feijóo as a candidate for the Presidency of the Government and the investiture debate will be on January 12 and 13",
      "cn": "09. 费利佩六世任命费霍为政府主席候选人，授职辩论将于 1 月 12 日至 13 日举行"
    },
    "intro": "莫纳已证实，人民党领导人得到了其议会团体 Vox 和 UPN 的支持",
    "sentences": [
      {
        "id": 1,
        "es": "El líder del PP cuenta con los apoyos de su grupo parlamentario, de Vox y de UPN, tal y como ha podido constatar el monarca de lo que le han trasladado los líderes políticos este lunes y martes.",
        "en": "The leader of the PP has the support of his parliamentary group, Vox and UPN, as the monarch has been able to verify from what the political leaders have conveyed to him this Monday and Tuesday.",
        "cn": "人民党领导人得到了其议会团体 Vox 和 UPN 的支持，君主已经从政治领导人周一和周二向他传达的信息中得到了证实。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Felipe VI designa como candidato a la Presidencia del Gobierno a Feijóo y el debate de investidura será los días 12 y 13 de enero",
        "en": "Felipe VI appoints Feijóo as a candidate for the Presidency of the Government and the investiture debate will be on January 12 and 13",
        "cn": "费利佩六世任命费霍为政府主席候选人，授职辩论将于 1 月 12 日至 13 日举行",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "felipe",
        "pos": "voc.",
        "cn": "菲利普",
        "en": "Philip",
        "example": "El líder del PP cuenta con los apoyos de su grupo parlamentario, de Vox y de UPN, tal y como ha podido constatar el monarca de lo que le han trasladado los líderes políticos este lunes y martes.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "designa",
        "pos": "voc.",
        "cn": "指定",
        "en": "designates",
        "example": "Felipe VI designa como candidato a la Presidencia del Gobierno a Feijóo y el debate de investidura será los días 12 y 13 de enero",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「felipe」在文中的表达",
      "detail": "「felipe」在本文语境下表示“菲利普”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「felipe」在文中的中文含义是？",
      "options": [
        "A. 菲利普",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「felipe」在此处意为：菲利普。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-30",
    "title": {
      "es": "Feijóo espera acordar con Vox \"unas bases en política exterior\" aunque discrepen en \"hechos concretos\" como el ataque a Cuba",
      "en": "Feijóo hopes to agree with Vox on \"foreign policy bases\" even though they disagree on \"concrete facts\" such as the attack on Cuba",
      "cn": "10. Feijóo 希望在“外交政策基础”上与 Vox 达成一致，尽管他们在“具体事实”（例如对古巴的袭击）上存在分歧"
    },
    "intro": "关于阿尔贝托·努涅斯·费霍被指定为政府总统候选人的突发新闻。",
    "sentences": [
      {
        "id": 1,
        "es": "Última hora sobre la designación de Alberto Núñez Feijóo como candidato a la presidencia del Gobierno.",
        "en": "Breaking news on the designation of Alberto Núñez Feijóo as a candidate for the presidency of the Government.",
        "cn": "关于阿尔贝托·努涅斯·费霍被指定为政府总统候选人的突发新闻。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Feijóo espera acordar con Vox \"unas bases en política exterior\" aunque discrepen en \"hechos concretos\" como el ataque a Cuba",
        "en": "Feijóo hopes to agree with Vox on \"foreign policy bases\" even though they disagree on \"concrete facts\" such as the attack on Cuba",
        "cn": "Feijóo 希望在“外交政策基础”上与 Vox 达成一致，尽管他们在“具体事实”（例如对古巴的袭击）上存在分歧",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "feijóo",
        "pos": "voc.",
        "cn": "费乔",
        "en": "feijoo",
        "example": "Última hora sobre la designación de Alberto Núñez Feijóo como candidato a la presidencia del Gobierno.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "espera",
        "pos": "voc.",
        "cn": "等待",
        "en": "wait",
        "example": "Feijóo espera acordar con Vox \"unas bases en política exterior\" aunque discrepen en \"hechos concretos\" como el ataque a Cuba",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「feijóo」在文中的表达",
      "detail": "「feijóo」在本文语境下表示“费乔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「feijóo」在文中的中文含义是？",
      "options": [
        "A. 费乔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「feijóo」在此处意为：费乔。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
