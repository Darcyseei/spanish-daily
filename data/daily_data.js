// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-23",
    "title": {
      "es": "Tu horóscopo diario: miércoles 23 de diciembre de 2026",
      "en": "Your daily horoscope: Wednesday, December 23, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 23 日星期三"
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
        "es": "Tu horóscopo diario: miércoles 23 de diciembre de 2026",
        "en": "Your daily horoscope: Wednesday, December 23, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 23 日星期三",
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
        "example": "Tu horóscopo diario: miércoles 23 de diciembre de 2026",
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
    "date": "2026-12-23",
    "title": {
      "es": "El cantante Michael Bolton comparte una foto con David Foster tras los rumores sobre su muerte",
      "en": "Singer Michael Bolton shares a photo with David Foster after rumors about his death",
      "cn": "02. 歌手迈克尔·博尔顿在去世传闻后与大卫·福斯特分享了一张照片"
    },
    "intro": "这位73岁的艺术家在家中接待了他的朋友，并在他的网络上回忆起他表演《Th》的音乐会。",
    "sentences": [
      {
        "id": 1,
        "es": "El artista, de 73 años, ha recibido en casa a su amigo y ha recordado en sus redes el concierto en el que interpretó 'The Prayer' junto a Lara Fabian.",
        "en": "The artist, 73, received his friend at home and recalled on his networks the concert in which he performed 'The Prayer' with Lara Fabian.",
        "cn": "这位 73 岁的艺术家在家中接待了他的朋友，并在他的网络上回忆起他与拉拉·法比安 (Lara Fabian) 一起表演《祈祷》的音乐会。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "El cantante Michael Bolton comparte una foto con David Foster tras los rumores sobre su muerte",
        "en": "Singer Michael Bolton shares a photo with David Foster after rumors about his death",
        "cn": "歌手迈克尔·博尔顿在去世传闻后与大卫·福斯特分享了一张照片",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "cantante",
        "pos": "voc.",
        "cn": "歌手",
        "en": "singer",
        "example": "El artista, de 73 años, ha recibido en casa a su amigo y ha recordado en sus redes el concierto en el que interpretó 'The Prayer' junto a Lara Fabian.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "michael",
        "pos": "voc.",
        "cn": "迈克尔",
        "en": "Michael",
        "example": "El cantante Michael Bolton comparte una foto con David Foster tras los rumores sobre su muerte",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「cantante」在文中的表达",
      "detail": "「cantante」在本文语境下表示“歌手”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「cantante」在文中的中文含义是？",
      "options": [
        "A. 歌手",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「cantante」在此处意为：歌手。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-23",
    "title": {
      "es": "Mounir Nasraoui, padre de Lamine Yamal, dice que ha ganado la Lotería de Navidad: \"Me han tocado 60.000 euros\"",
      "en": "Mounir Nasraoui, father of Lamine Yamal, says he has won the Christmas Lottery: \"I got 60,000 euros\"",
      "cn": "03. 拉明·亚马尔 (Lamine Yamal) 的父亲穆尼尔·纳斯拉维 (Mounir Nasraoui) 表示，他赢得了圣诞彩票：“我赢得了 60,000 欧元”"
    },
    "intro": "这位足球运动员的父亲分享了一段视频，视频中他因赢得第五个奖项而流露出幸福的表情。",
    "sentences": [
      {
        "id": 1,
        "es": "El padre del futbolista ha compartido un vídeo en el que derrocha felicidad al haber conseguido uno de los quintos premios ganadores.",
        "en": "The footballer's father has shared a video in which he exudes happiness at having won one of the fifth winning prizes.",
        "cn": "这位足球运动员的父亲分享了一段视频，视频中他因赢得第五个获奖奖项而流露出幸福的表情。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Mounir Nasraoui, padre de Lamine Yamal, dice que ha ganado la Lotería de Navidad: \"Me han tocado 60.000 euros\"",
        "en": "Mounir Nasraoui, father of Lamine Yamal, says he has won the Christmas Lottery: \"I got 60,000 euros\"",
        "cn": "拉明·亚马尔 (Lamine Yamal) 的父亲穆尼尔·纳斯拉维 (Mounir Nasraoui) 表示，他赢得了圣诞彩票：“我赢得了 60,000 欧元”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "mounir",
        "pos": "voc.",
        "cn": "穆尼尔",
        "en": "mounir",
        "example": "El padre del futbolista ha compartido un vídeo en el que derrocha felicidad al haber conseguido uno de los quintos premios ganadores.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "nasraoui",
        "pos": "voc.",
        "cn": "纳斯拉维",
        "en": "nasraoui",
        "example": "Mounir Nasraoui, padre de Lamine Yamal, dice que ha ganado la Lotería de Navidad: \"Me han tocado 60.000 euros\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「mounir」在文中的表达",
      "detail": "「mounir」在本文语境下表示“穆尼尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「mounir」在文中的中文含义是？",
      "options": [
        "A. 穆尼尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「mounir」在此处意为：穆尼尔。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-23",
    "title": {
      "es": "Condenado a entre ocho y diez años de prisión por homicidio el equipo médico de Maradona en el juicio por su muerte",
      "en": "Maradona's medical team sentenced to between eight and ten years in prison for homicide in the trial for his death",
      "cn": "04. 马拉多纳的医疗团队在马拉多纳死亡审判中因杀人罪被判处八至十年监禁"
    },
    "intro": "家庭医生莱奥波尔多·卢克（Leopoldo Luque）将在监狱中度过十年，而医疗保健协调员南希·福里尼（Nancy Forlini）将在监狱中度过十年",
    "sentences": [
      {
        "id": 1,
        "es": "Leopoldo Luque, médico de cabecera, pasará diez años entre rejas, mientras que Nancy Forlini, coordinadora de cuidados domiciliarios y Agustina Cosachov, psiquiatra, nueve años.",
        "en": "Leopoldo Luque, a family doctor, will spend ten years behind bars, while Nancy Forlini, home care coordinator, and Agustina Cosachov, a psychiatrist, will spend nine years.",
        "cn": "家庭医生莱奥波尔多·卢克（Leopoldo Luque）将在监狱服刑十年，而家庭护理协调员南希·弗利尼（Nancy Forlini）和精神科医生阿古斯蒂娜·科萨霍夫（Agustina Cosachov）将服刑九年。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Condenado a entre ocho y diez años de prisión por homicidio el equipo médico de Maradona en el juicio por su muerte",
        "en": "Maradona's medical team sentenced to between eight and ten years in prison for homicide in the trial for his death",
        "cn": "马拉多纳的医疗团队在马拉多纳死亡审判中因杀人罪被判处八至十年监禁",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "condenado",
        "pos": "voc.",
        "cn": "谴责",
        "en": "condemned",
        "example": "Leopoldo Luque, médico de cabecera, pasará diez años entre rejas, mientras que Nancy Forlini, coordinadora de cuidados domiciliarios y Agustina Cosachov, psiquiatra, nueve años.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "entre",
        "pos": "voc.",
        "cn": "之间",
        "en": "between",
        "example": "Condenado a entre ocho y diez años de prisión por homicidio el equipo médico de Maradona en el juicio por su muerte",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「condenado」在文中的表达",
      "detail": "「condenado」在本文语境下表示“谴责”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「condenado」在文中的中文含义是？",
      "options": [
        "A. 谴责",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「condenado」在此处意为：谴责。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-23",
    "title": {
      "es": "El Tribunal Supremo ratifica la condena a Rubiales por agresión sexual por el beso a Jenni Hermoso",
      "en": "The Supreme Court ratifies Rubiales' conviction for sexual assault for kissing Jenni Hermoso",
      "cn": "05. 最高法院批准鲁维亚莱斯因亲吻珍妮·埃尔莫索而犯下的性侵犯罪"
    },
    "intro": "刑事法庭驳回西班牙皇家足球联合会（RFEF）前主席提出的上诉",
    "sentences": [
      {
        "id": 1,
        "es": "La Sala de lo Penal desestima el recurso interpuesto por el expresidente de la Real Federación Española de Fútbol (RFEF).",
        "en": "The Criminal Court rejects the appeal filed by the former president of the Royal Spanish Football Federation (RFEF).",
        "cn": "刑事法院驳回西班牙皇家足球联合会（RFEF）前主席提出的上诉。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Tribunal Supremo ratifica la condena a Rubiales por agresión sexual por el beso a Jenni Hermoso",
        "en": "The Supreme Court ratifies Rubiales' conviction for sexual assault for kissing Jenni Hermoso",
        "cn": "最高法院批准鲁维亚莱斯因亲吻珍妮·埃尔莫索而犯下的性侵犯罪",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "tribunal",
        "pos": "voc.",
        "cn": "法庭",
        "en": "court",
        "example": "La Sala de lo Penal desestima el recurso interpuesto por el expresidente de la Real Federación Española de Fútbol (RFEF).",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "supremo",
        "pos": "voc.",
        "cn": "最高",
        "en": "supreme",
        "example": "El Tribunal Supremo ratifica la condena a Rubiales por agresión sexual por el beso a Jenni Hermoso",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「tribunal」在文中的表达",
      "detail": "「tribunal」在本文语境下表示“法庭”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「tribunal」在文中的中文含义是？",
      "options": [
        "A. 法庭",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「tribunal」在此处意为：法庭。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-23",
    "title": {
      "es": "Óscar Freire permanecerá en prisión provisional y será juzgado por un jurado popular",
      "en": "Óscar Freire will remain in provisional prison and will be tried by a popular jury",
      "cn": "06. 奥斯卡·弗莱雷将继续被关押在临时监狱中，并将由受欢迎的陪审团进行审判"
    },
    "intro": "托雷拉韦加地方法官在周二的听证会上决定延长对这位前自行车手的临时拘留。",
    "sentences": [
      {
        "id": 1,
        "es": "El magistrado de Torrelavega ha decidido prorrogar en la vista de este martes la prisión provisional del exciclista tras la supuesta agresión a su mujer y al otro hombre.",
        "en": "The Torrelavega magistrate has decided to extend the provisional detention of the former cyclist after the alleged attack on his wife and the other man at this Tuesday's hearing.",
        "cn": "在周二的听证会上，这名前自行车手的妻子和另一名男子涉嫌遭到袭击，托雷拉韦加地方法官决定延长对他的临时拘留。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Óscar Freire permanecerá en prisión provisional y será juzgado por un jurado popular",
        "en": "Óscar Freire will remain in provisional prison and will be tried by a popular jury",
        "cn": "奥斯卡·弗莱雷将继续被关押在临时监狱中，并将由受欢迎的陪审团进行审判",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "óscar",
        "pos": "voc.",
        "cn": "奥斯卡",
        "en": "oscar",
        "example": "El magistrado de Torrelavega ha decidido prorrogar en la vista de este martes la prisión provisional del exciclista tras la supuesta agresión a su mujer y al otro hombre.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "freire",
        "pos": "voc.",
        "cn": "弗莱雷",
        "en": "freire",
        "example": "Óscar Freire permanecerá en prisión provisional y será juzgado por un jurado popular",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「óscar」在文中的表达",
      "detail": "「óscar」在本文语境下表示“奥斯卡”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「óscar」在文中的中文含义是？",
      "options": [
        "A. 奥斯卡",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「óscar」在此处意为：奥斯卡。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-23",
    "title": {
      "es": "La poesía también es para la Navidad: los mejores versos para entendidos e inexpertos",
      "en": "Poetry is also for Christmas: the best verses for experts and inexperienced",
      "cn": "07. 诗歌也适合圣诞节：专家和新手的最佳诗句"
    },
    "intro": "随着“27 一代”一百周年的临近，这一类型在经典和奖项之间不断更新。",
    "sentences": [
      {
        "id": 1,
        "es": "El género se renueva entre clásicos y premios, con el centenario de la Generación del 27 en puertas.",
        "en": "The genre is renewed between classics and awards, with the centenary of the Generation of '27 approaching.",
        "cn": "随着“27 一代”一百周年的临近，这一类型在经典和奖项之间不断更新。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "La poesía también es para la Navidad: los mejores versos para entendidos e inexpertos",
        "en": "Poetry is also for Christmas: the best verses for experts and inexperienced",
        "cn": "诗歌也适合圣诞节：专家和新手的最佳诗句",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "poesía",
        "pos": "voc.",
        "cn": "诗",
        "en": "poetry",
        "example": "El género se renueva entre clásicos y premios, con el centenario de la Generación del 27 en puertas.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "navidad",
        "pos": "voc.",
        "cn": "圣诞节",
        "en": "Christmas",
        "example": "La poesía también es para la Navidad: los mejores versos para entendidos e inexpertos",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「poesía」在文中的表达",
      "detail": "「poesía」在本文语境下表示“诗”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「poesía」在文中的中文含义是？",
      "options": [
        "A. 诗",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「poesía」在此处意为：诗。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-23",
    "title": {
      "es": "España será el país invitado en la Feria del Libro de Monterrey, México, con la Generación del 27 como bandera",
      "en": "Spain will be the guest country at the Monterrey Book Fair, Mexico, with the Generation of '27 as the flag",
      "cn": "08. 西班牙将成为墨西哥蒙特雷书展主宾国，以“27一代”为旗帜"
    },
    "intro": "文学大赛将于2027年9月25日至10月3日举行。",
    "sentences": [
      {
        "id": 1,
        "es": "El certamen literario tendrá lugar del 25 de septiembre al 3 de octubre de 2027.",
        "en": "The literary contest will take place from September 25 to October 3, 2027.",
        "cn": "文学大赛将于2027年9月25日至10月3日举行。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "España será el país invitado en la Feria del Libro de Monterrey, México, con la Generación del 27 como bandera",
        "en": "Spain will be the guest country at the Monterrey Book Fair, Mexico, with the Generation of '27 as the flag",
        "cn": "西班牙将成为墨西哥蒙特雷书展主宾国，以“27一代”为旗帜",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "españa",
        "pos": "voc.",
        "cn": "西班牙",
        "en": "Spain",
        "example": "El certamen literario tendrá lugar del 25 de septiembre al 3 de octubre de 2027.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "invitado",
        "pos": "voc.",
        "cn": "客人",
        "en": "guest",
        "example": "España será el país invitado en la Feria del Libro de Monterrey, México, con la Generación del 27 como bandera",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「españa」在文中的表达",
      "detail": "「españa」在本文语境下表示“西班牙”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「españa」在文中的中文含义是？",
      "options": [
        "A. 西班牙",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「españa」在此处意为：西班牙。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-23",
    "title": {
      "es": "El 11076 lleva el Gordo a Aranda y desata la locura",
      "en": "11076 takes Gordo to Aranda and unleashes madness",
      "cn": "09. 11076 将戈多带到阿兰达并释放疯狂"
    },
    "intro": "一等奖在阿兰达杜罗 (Aranda de Duero) 留下了超过 8 亿的奖金，其中 11,076 个系列中的近 202 个系列已售出，",
    "sentences": [
      {
        "id": 1,
        "es": "El primer premio deja más de 800 millones en Aranda de Duero, donde se han vendido prácticamente 202 series del 11.",
        "en": "The first prize leaves more than 800 million in Aranda de Duero, where practically 202 series of 11 have been sold.",
        "cn": "首奖在 Aranda de Duero 售出超过 8 亿美元，该系列 11 件已售出近 202 件。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "076, dotado con cuatro millones de euros a la serie (400.",
        "en": "076, endowed with four million euros to the series (400.",
        "cn": "076，为该系列捐赠了 400 万欧元（400.",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lleva",
        "pos": "voc.",
        "cn": "携带",
        "en": "carry",
        "example": "El primer premio deja más de 800 millones en Aranda de Duero, donde se han vendido prácticamente 202 series del 11.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "gordo",
        "pos": "voc.",
        "cn": "胖的",
        "en": "fat",
        "example": "076, dotado con cuatro millones de euros a la serie (400.",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lleva」在文中的表达",
      "detail": "「lleva」在本文语境下表示“携带”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lleva」在文中的中文含义是？",
      "options": [
        "A. 携带",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lleva」在此处意为：携带。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-23",
    "title": {
      "es": "Pedro Barrios, el héroe de Aranda de Duero: eligió el décimo del Gordo... por la fecha de su cumpleaños",
      "en": "Pedro Barrios, the hero of Aranda de Duero: he chose the tenth of Gordo... because of his birthday",
      "cn": "10. 阿兰达·德·杜罗的英雄佩德罗·巴里奥斯：他选择了戈多的第十个……因为他的生日"
    },
    "intro": "中奖号码对应的是 1976 年 10 月 1 日，即小米工厂工人佩德罗·巴里奥斯 (Pedro Barrios) 的出生日期。",
    "sentences": [
      {
        "id": 1,
        "es": "El número premiado corresponde al 1 de octubre de 1976, día en que nació Pedro Barrios, un trabajador de la planta de Michelin que pidió al sindicato USO que reservara esa combinación para jugarla en el sorteo.",
        "en": "The winning number corresponds to October 1, 1976, the day Pedro Barrios was born, a worker at the Michelin plant who asked the USO union to reserve that combination to play in the draw.",
        "cn": "中奖号码对应于 1976 年 10 月 1 日，即米其林工厂工人佩德罗·巴里奥斯 (Pedro Barrios) 出生的那一天，他要求 USO 工会保留该组合参加抽奖。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Pedro Barrios, el héroe de Aranda de Duero: eligió el décimo del Gordo... por la fecha de su cumpleaños",
        "en": "Pedro Barrios, the hero of Aranda de Duero: he chose the tenth of Gordo... because of his birthday",
        "cn": "阿兰达·德·杜罗的英雄佩德罗·巴里奥斯：他选择了戈多的第十个……因为他的生日",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "pedro",
        "pos": "voc.",
        "cn": "彼得",
        "en": "peter",
        "example": "El número premiado corresponde al 1 de octubre de 1976, día en que nació Pedro Barrios, un trabajador de la planta de Michelin que pidió al sindicato USO que reservara esa combinación para jugarla en el sorteo.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "barrios",
        "pos": "voc.",
        "cn": "街区",
        "en": "neighborhoods",
        "example": "Pedro Barrios, el héroe de Aranda de Duero: eligió el décimo del Gordo... por la fecha de su cumpleaños",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「pedro」在文中的表达",
      "detail": "「pedro」在本文语境下表示“彼得”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「pedro」在文中的中文含义是？",
      "options": [
        "A. 彼得",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「pedro」在此处意为：彼得。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
