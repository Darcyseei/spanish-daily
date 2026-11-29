// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-11-29",
    "title": {
      "es": "Tu horóscopo diario: domingo 29 de noviembre de 2026",
      "en": "Your daily horoscope: Sunday, November 29, 2026",
      "cn": "01. 您的每日星座运势：2026 年 11 月 29 日星期日"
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
        "es": "Tu horóscopo diario: domingo 29 de noviembre de 2026",
        "en": "Your daily horoscope: Sunday, November 29, 2026",
        "cn": "您的每日星座运势：2026 年 11 月 29 日星期日",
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
        "example": "Tu horóscopo diario: domingo 29 de noviembre de 2026",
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
    "date": "2026-11-29",
    "title": {
      "es": "Muere Georges Pierre Santa-Maria, impulsor de Aqualandia, Mundomar y Terra Mítica",
      "en": "Georges Pierre Santa-Maria, promoter of Aqualandia, Mundomar and Terra Mítica, dies",
      "cn": "02. Aqualandia、Mundomar 和 Terra Mítica 的发起人 Georges Pierre Santa-Maria 去世"
    },
    "intro": "这位去世享年 93 岁的商人是贝尼多姆旅游业发展的关键人物，他推动了贝尼多姆的项目",
    "sentences": [
      {
        "id": 1,
        "es": "El empresario, fallecido a los 93 años, fue una figura clave del desarrollo turístico de Benidorm, donde impulsó proyectos de ocio y hoteleros durante más de cuatro décadas.",
        "en": "The businessman, who died at the age of 93, was a key figure in the tourism development of Benidorm, where he promoted leisure and hotel projects for more than four decades.",
        "cn": "这位去世享年93岁的商人是贝尼多姆旅游业发展的关键人物，四十多年来他一直在贝尼多姆推动休闲和酒店项目。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Muere Georges Pierre Santa-Maria, impulsor de Aqualandia, Mundomar y Terra Mítica",
        "en": "Georges Pierre Santa-Maria, promoter of Aqualandia, Mundomar and Terra Mítica, dies",
        "cn": "Aqualandia、Mundomar 和 Terra Mítica 的发起人 Georges Pierre Santa-Maria 去世",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "muere",
        "pos": "voc.",
        "cn": "死",
        "en": "die",
        "example": "El empresario, fallecido a los 93 años, fue una figura clave del desarrollo turístico de Benidorm, donde impulsó proyectos de ocio y hoteleros durante más de cuatro décadas.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "georges",
        "pos": "voc.",
        "cn": "乔治",
        "en": "George",
        "example": "Muere Georges Pierre Santa-Maria, impulsor de Aqualandia, Mundomar y Terra Mítica",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「muere」在文中的表达",
      "detail": "「muere」在本文语境下表示“死”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「muere」在文中的中文含义是？",
      "options": [
        "A. 死",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「muere」在此处意为：死。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-11-29",
    "title": {
      "es": "La hija mayor de Bruce Willis comparte una foto con su padre después de que su hermana borrara otra por ser demasiado \"íntima\"",
      "en": "Bruce Willis' eldest daughter shares photo with her father after her sister deleted another for being too 'intimate'",
      "cn": "03. 布鲁斯·威利斯的大女儿与父亲分享了一张照片，此前她的姐姐因过于“亲密”而删除了另一张照片"
    },
    "intro": "鲁默·威利斯 (Rumer Willis) 在他的 Instagram 帐户上发布了这张照片，并附上了一条信息：“感激不尽。”",
    "sentences": [
      {
        "id": 1,
        "es": "Rumer Willis acompaña la foto, publicada en su cuenta de Instagram, con un mensaje: \"Agradecida\".",
        "en": "Rumer Willis accompanies the photo, published on his Instagram account, with a message: \"Grateful.\"",
        "cn": "鲁默·威利斯 (Rumer Willis) 在他的 Instagram 帐户上发布了这张照片，并附上了一条信息：“感激不尽。”",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "La hija mayor de Bruce Willis comparte una foto con su padre después de que su hermana borrara otra por ser demasiado \"íntima\"",
        "en": "Bruce Willis' eldest daughter shares photo with her father after her sister deleted another for being too 'intimate'",
        "cn": "布鲁斯·威利斯的大女儿与父亲分享了一张照片，此前她的姐姐因过于“亲密”而删除了另一张照片",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "mayor",
        "pos": "voc.",
        "cn": "老年",
        "en": "elderly",
        "example": "Rumer Willis acompaña la foto, publicada en su cuenta de Instagram, con un mensaje: \"Agradecida\".",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "bruce",
        "pos": "voc.",
        "cn": "布鲁斯",
        "en": "Bruce",
        "example": "La hija mayor de Bruce Willis comparte una foto con su padre después de que su hermana borrara otra por ser demasiado \"íntima\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「mayor」在文中的表达",
      "detail": "「mayor」在本文语境下表示“老年”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「mayor」在文中的中文含义是？",
      "options": [
        "A. 老年",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「mayor」在此处意为：老年。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-11-29",
    "title": {
      "es": "Carlos Alcaraz y Rafa Jódar sellan el pase a la final de la Copa Davis y España buscará la revancha ante Italia",
      "en": "Carlos Alcaraz and Rafa Jódar seal the pass to the Davis Cup final and Spain will seek revenge against Italy",
      "cn": "04. 卡洛斯·阿尔卡拉斯和拉法·霍达尔锁定戴维斯杯决赛资格，西班牙将向意大利复仇"
    },
    "intro": "阿尔卡拉斯和霍达尔的胜利让西班牙队进入戴维斯杯决赛。",
    "sentences": [
      {
        "id": 1,
        "es": "Los triunfos de Alcaraz y Jódar dan el pase a la final de la Davis a España.",
        "en": "The triumphs of Alcaraz and Jódar give Spain a pass to the Davis Cup final.",
        "cn": "阿尔卡拉斯和霍达尔的胜利让西班牙队进入戴维斯杯决赛。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Carlos Alcaraz y Rafa Jódar sellan el pase a la final de la Copa Davis y España buscará la revancha ante Italia",
        "en": "Carlos Alcaraz and Rafa Jódar seal the pass to the Davis Cup final and Spain will seek revenge against Italy",
        "cn": "卡洛斯·阿尔卡拉斯和拉法·霍达尔锁定戴维斯杯决赛资格，西班牙将向意大利复仇",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "carlos",
        "pos": "voc.",
        "cn": "卡洛斯",
        "en": "Carlos",
        "example": "Los triunfos de Alcaraz y Jódar dan el pase a la final de la Davis a España.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "alcaraz",
        "pos": "voc.",
        "cn": "阿尔卡拉斯",
        "en": "alcaraz",
        "example": "Carlos Alcaraz y Rafa Jódar sellan el pase a la final de la Copa Davis y España buscará la revancha ante Italia",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「carlos」在文中的表达",
      "detail": "「carlos」在本文语境下表示“卡洛斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「carlos」在文中的中文含义是？",
      "options": [
        "A. 卡洛斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「carlos」在此处意为：卡洛斯。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-11-29",
    "title": {
      "es": "Real Madrid - Alavés de LaLiga, en directo: última hora, goles y resultado de la jornada 14",
      "en": "Real Madrid - Alavés from LaLiga, live: last minute, goals and result of matchday 14",
      "cn": "05. 皇家马德里 - 来自西甲的阿拉维斯，直播：第 14 场比赛最后一分钟、进球和结果"
    },
    "intro": "桑切斯·弗洛雷斯的球队以 1-2 击败了白人俱乐部。",
    "sentences": [
      {
        "id": 1,
        "es": "El combinado de Sánchez Flores venció al club blanco por 1-2.",
        "en": "Sánchez Flores' team beat the white club 1-2.",
        "cn": "桑切斯·弗洛雷斯的球队以 1-2 击败了白人俱乐部。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Real Madrid - Alavés de LaLiga, en directo: última hora, goles y resultado de la jornada 14",
        "en": "Real Madrid - Alavés from LaLiga, live: last minute, goals and result of matchday 14",
        "cn": "皇家马德里 - 来自西甲的阿拉维斯，直播：第 14 场比赛最后一分钟、进球和结果",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "madrid",
        "pos": "voc.",
        "cn": "马德里",
        "en": "Madrid",
        "example": "El combinado de Sánchez Flores venció al club blanco por 1-2.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "alavés",
        "pos": "voc.",
        "cn": "阿拉维斯",
        "en": "Alaves",
        "example": "Real Madrid - Alavés de LaLiga, en directo: última hora, goles y resultado de la jornada 14",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「madrid」在文中的表达",
      "detail": "「madrid」在本文语境下表示“马德里”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「madrid」在文中的中文含义是？",
      "options": [
        "A. 马德里",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「madrid」在此处意为：马德里。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-11-29",
    "title": {
      "es": "Horario y dónde ver por TV y online la última carrera en MotoGP de Marc Márquez en el GP Valencia",
      "en": "Schedule and where to watch Marc Márquez's last MotoGP race at the Valencia GP on TV and online",
      "cn": "06. 时间表以及在哪里通过电视和在线观看马克·马尔克斯在巴伦西亚大奖赛上的最后一场 MotoGP 比赛"
    },
    "intro": "了解西班牙人在 MotoGP 上最后一场比赛的时间和日期。",
    "sentences": [
      {
        "id": 1,
        "es": "Descubre el horario y el día de la última carrera del español en MotoGP.",
        "en": "Discover the time and day of the Spaniard's last race in MotoGP.",
        "cn": "了解西班牙人在 MotoGP 上最后一场比赛的时间和日期。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Horario y dónde ver por TV y online la última carrera en MotoGP de Marc Márquez en el GP Valencia",
        "en": "Schedule and where to watch Marc Márquez's last MotoGP race at the Valencia GP on TV and online",
        "cn": "时间表以及在哪里通过电视和在线观看马克·马尔克斯在巴伦西亚大奖赛上的最后一场 MotoGP 比赛",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "horario",
        "pos": "voc.",
        "cn": "日程",
        "en": "schedule",
        "example": "Descubre el horario y el día de la última carrera del español en MotoGP.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "dónde",
        "pos": "voc.",
        "cn": "在哪里",
        "en": "where",
        "example": "Horario y dónde ver por TV y online la última carrera en MotoGP de Marc Márquez en el GP Valencia",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「horario」在文中的表达",
      "detail": "「horario」在本文语境下表示“日程”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「horario」在文中的中文含义是？",
      "options": [
        "A. 日程",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「horario」在此处意为：日程。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-11-29",
    "title": {
      "es": "Tremendismo español desde el siglo XXI",
      "en": "Spanish tremendousism from the 21st century",
      "cn": "07. 21世纪的西班牙巨大主义"
    },
    "intro": "我们的每日面包作者 Domingo Alberto Martínez（PRAMES，2026）",
    "sentences": [
      {
        "id": 1,
        "es": "El pan nuestro de cada día autor de Domingo Alberto Martínez (PRAMES, 2026).",
        "en": "Our daily bread author of Domingo Alberto Martínez (PRAMES, 2026).",
        "cn": "我们的每日面包作者 Domingo Alberto Martínez（PRAMES，2026）。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Tremendismo español desde el siglo XXI",
        "en": "Spanish tremendousism from the 21st century",
        "cn": "21世纪的西班牙巨大主义",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "tremendismo",
        "pos": "voc.",
        "cn": "巨大性",
        "en": "tremendousness",
        "example": "El pan nuestro de cada día autor de Domingo Alberto Martínez (PRAMES, 2026).",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "español",
        "pos": "voc.",
        "cn": "西班牙语",
        "en": "Spanish",
        "example": "Tremendismo español desde el siglo XXI",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「tremendismo」在文中的表达",
      "detail": "「tremendismo」在本文语境下表示“巨大性”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「tremendismo」在文中的中文含义是？",
      "options": [
        "A. 巨大性",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「tremendismo」在此处意为：巨大性。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-11-29",
    "title": {
      "es": "Aitana cumple uno de sus sueños: la cantante debuta en Nueva York con su gira 'Cuarto Azul World Tour'",
      "en": "Aitana fulfills one of her dreams: the singer debuts in New York with her 'Cuarto Azul World Tour'",
      "cn": "08. 艾塔娜 (Aitana) 实现了她的梦想之一：这位歌手在纽约首次亮相“Cuarto Azul 世界巡演”"
    },
    "intro": "这位歌手分享了一些与她母亲在机场的照片，她的母亲将陪伴她度过这段旅程",
    "sentences": [
      {
        "id": 1,
        "es": "La cantante ha compartido unas imágenes en el aeropuerto junto a su madre, quien va a acompañarla durante esta travesía americana.",
        "en": "The singer has shared some images at the airport with her mother, who will accompany her during this American journey.",
        "cn": "这位歌手与她的母亲分享了一些在机场的照片，她的母亲将陪伴她度过这次美国之旅。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Aitana cumple uno de sus sueños: la cantante debuta en Nueva York con su gira 'Cuarto Azul World Tour'",
        "en": "Aitana fulfills one of her dreams: the singer debuts in New York with her 'Cuarto Azul World Tour'",
        "cn": "艾塔娜 (Aitana) 实现了她的梦想之一：这位歌手在纽约首次亮相“Cuarto Azul 世界巡演”",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "aitana",
        "pos": "voc.",
        "cn": "艾塔纳",
        "en": "aitana",
        "example": "La cantante ha compartido unas imágenes en el aeropuerto junto a su madre, quien va a acompañarla durante esta travesía americana.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "cumple",
        "pos": "voc.",
        "cn": "遇见",
        "en": "meets",
        "example": "Aitana cumple uno de sus sueños: la cantante debuta en Nueva York con su gira 'Cuarto Azul World Tour'",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「aitana」在文中的表达",
      "detail": "「aitana」在本文语境下表示“艾塔纳”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「aitana」在文中的中文含义是？",
      "options": [
        "A. 艾塔纳",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「aitana」在此处意为：艾塔纳。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-11-29",
    "title": {
      "es": "Los 'feudos' que pueden decidir este 29N: la batalla en Cataluña y Madrid... y el peso del alza de Vox en provincias pequeñas",
      "en": "The 'fiefdoms' that can decide this 29N: the battle in Catalonia and Madrid... and the weight of the rise of Vox in small provinces",
      "cn": "09. 决定这个 29N 的“领地”：加泰罗尼亚和马德里的战斗……以及 Vox 在小省份崛起的分量"
    },
    "intro": "过去的结果和民意调查概述了一些可能决定选举的关键选区。",
    "sentences": [
      {
        "id": 1,
        "es": "Los resultados pasados y las encuestas dibujan algunas circunscripciones clave que podrían decidir las elecciones.",
        "en": "Past results and polls outline some key constituencies that could decide the elections.",
        "cn": "过去的结果和民意调查概述了一些可能决定选举的关键选区。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los 'feudos' que pueden decidir este 29N: la batalla en Cataluña y Madrid... y el peso del alza de Vox en provincias pequeñas",
        "en": "The 'fiefdoms' that can decide this 29N: the battle in Catalonia and Madrid... and the weight of the rise of Vox in small provinces",
        "cn": "决定这个 29N 的“领地”：加泰罗尼亚和马德里的战斗……以及 Vox 在小省份崛起的分量",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "feudos",
        "pos": "voc.",
        "cn": "封地",
        "en": "fiefdoms",
        "example": "Los resultados pasados y las encuestas dibujan algunas circunscripciones clave que podrían decidir las elecciones.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "pueden",
        "pos": "voc.",
        "cn": "他们可以",
        "en": "they can",
        "example": "Los 'feudos' que pueden decidir este 29N: la batalla en Cataluña y Madrid... y el peso del alza de Vox en provincias pequeñas",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「feudos」在文中的表达",
      "detail": "「feudos」在本文语境下表示“封地”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「feudos」在文中的中文含义是？",
      "options": [
        "A. 封地",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「feudos」在此处意为：封地。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-11-29",
    "title": {
      "es": "Feijóo cumple su promesa a Juan Vivas y pasa el día de reflexión junto a él en Ceuta",
      "en": "Feijóo keeps his promise to Juan Vivas and spends the day of reflection with him in Ceuta",
      "cn": "10. Feijóo 履行了对 Juan Vivas 的承诺，并在休达与他一起度过了反思的一天"
    },
    "intro": "人民党候选人参观了非洲圣母朝圣地，走过了自治区市中心",
    "sentences": [
      {
        "id": 1,
        "es": "El candidato del PP ha visitado el santuario de Nuestra Señora de África, ha paseado por el centro de la ciudad autónoma y se ha tomado un café.",
        "en": "The PP candidate visited the sanctuary of Our Lady of Africa, walked through the center of the autonomous city and had a coffee.",
        "cn": "人民党候选人参观了非洲圣母圣殿，步行穿过自治城市中心并喝了咖啡。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Feijóo cumple su promesa a Juan Vivas y pasa el día de reflexión junto a él en Ceuta",
        "en": "Feijóo keeps his promise to Juan Vivas and spends the day of reflection with him in Ceuta",
        "cn": "Feijóo 履行了对 Juan Vivas 的承诺，并在休达与他一起度过了反思的一天",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "feijóo",
        "pos": "voc.",
        "cn": "费乔",
        "en": "feijoo",
        "example": "El candidato del PP ha visitado el santuario de Nuestra Señora de África, ha paseado por el centro de la ciudad autónoma y se ha tomado un café.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "cumple",
        "pos": "voc.",
        "cn": "遇见",
        "en": "meets",
        "example": "Feijóo cumple su promesa a Juan Vivas y pasa el día de reflexión junto a él en Ceuta",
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
