// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-03",
    "title": {
      "es": "La canción de Carlo Costanzia en defensa de sus hermanos: \"Free Rocco, Free Pietro\"",
      "en": "Carlo Costanzia's song in defense of his brothers: \"Free Rocco, Free Pietro\"",
      "cn": "01. 卡洛·科斯坦齐亚（Carlo Costanzia）为捍卫兄弟而唱的歌曲：“自由罗科，自由彼得罗”"
    },
    "intro": "亚历杭德拉·卢比奥(Alejandra Rubio)的搭档展示了他们在音乐界“重生”的努力。",
    "sentences": [
      {
        "id": 1,
        "es": "La pareja de Alejandra Rubio demostró sus esfuerzos por \"renacer\" en la industria musical.",
        "en": "Alejandra Rubio's partner demonstrated their efforts to be \"reborn\" in the music industry.",
        "cn": "亚历杭德拉·卢比奥(Alejandra Rubio)的搭档展示了他们在音乐界“重生”的努力。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "La canción de Carlo Costanzia en defensa de sus hermanos: \"Free Rocco, Free Pietro\"",
        "en": "Carlo Costanzia's song in defense of his brothers: \"Free Rocco, Free Pietro\"",
        "cn": "卡洛·科斯坦齐亚（Carlo Costanzia）为捍卫兄弟而唱的歌曲：“自由罗科，自由彼得罗”",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "canción",
        "pos": "voc.",
        "cn": "歌曲",
        "en": "song",
        "example": "La pareja de Alejandra Rubio demostró sus esfuerzos por \"renacer\" en la industria musical.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "carlo",
        "pos": "voc.",
        "cn": "卡洛",
        "en": "carlo",
        "example": "La canción de Carlo Costanzia en defensa de sus hermanos: \"Free Rocco, Free Pietro\"",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「canción」在文中的表达",
      "detail": "「canción」在本文语境下表示“歌曲”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「canción」在文中的中文含义是？",
      "options": [
        "A. 歌曲",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「canción」在此处意为：歌曲。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-03",
    "title": {
      "es": "Juls Janeiro se crea un canal de Youtube: \"Nos va a contar todo sobre su vida\"",
      "en": "Juls Janeiro creates a YouTube channel: \"He is going to tell us everything about his life\"",
      "cn": "02. Juls Janeiro 创建了一个 YouTube 频道：“他将告诉我们有关他生活的一切”"
    },
    "intro": "Beatriz Trapote 在《下午行动》中透露了这一点。",
    "sentences": [
      {
        "id": 1,
        "es": "Beatriz Trapote lo ha revelado en 'La tarde se mueve'.",
        "en": "Beatriz Trapote has revealed it in 'The afternoon moves'.",
        "cn": "Beatriz Trapote 在《下午行动》中透露了这一点。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Juls Janeiro se crea un canal de Youtube: \"Nos va a contar todo sobre su vida\"",
        "en": "Juls Janeiro creates a YouTube channel: \"He is going to tell us everything about his life\"",
        "cn": "Juls Janeiro 创建了一个 YouTube 频道：“他将告诉我们有关他生活的一切”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "janeiro",
        "pos": "voc.",
        "cn": "贾内罗",
        "en": "janeiro",
        "example": "Beatriz Trapote lo ha revelado en 'La tarde se mueve'.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "canal",
        "pos": "voc.",
        "cn": "渠道",
        "en": "channel",
        "example": "Juls Janeiro se crea un canal de Youtube: \"Nos va a contar todo sobre su vida\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「janeiro」在文中的表达",
      "detail": "「janeiro」在本文语境下表示“贾内罗”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「janeiro」在文中的中文含义是？",
      "options": [
        "A. 贾内罗",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「janeiro」在此处意为：贾内罗。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-03",
    "title": {
      "es": "La queja de Elisa Mouliaá sobre su denuncia a Errejón: \"Apuesto a que vamos a juicio y lo sacan el viernes para que no se entere nadie\"",
      "en": "Elisa Mouliaá's complaint about her complaint to Errejón: \"I bet we go to trial and they take it out on Friday so that no one finds out\"",
      "cn": "03. Elisa Mouliaá 对她向 Errejón 的投诉的抱怨：“我打赌我们会去审判，他们会在周五把它拿出来，这样就没有人发现了”"
    },
    "intro": "这位女演员认为，有关她的消息是有策略地发布的，以免引起注意。",
    "sentences": [
      {
        "id": 1,
        "es": "La actriz considera que las noticias sobre ella salen estratégicamente para que no llamen la atención.",
        "en": "The actress believes that news about her comes out strategically so as not to attract attention.",
        "cn": "这位女演员认为，有关她的消息是有策略地发布的，以免引起注意。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "La queja de Elisa Mouliaá sobre su denuncia a Errejón: \"Apuesto a que vamos a juicio y lo sacan el viernes para que no se entere nadie\"",
        "en": "Elisa Mouliaá's complaint about her complaint to Errejón: \"I bet we go to trial and they take it out on Friday so that no one finds out\"",
        "cn": "Elisa Mouliaá 对她向 Errejón 的投诉的抱怨：“我打赌我们会去审判，他们会在周五把它拿出来，这样就没有人发现了”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "queja",
        "pos": "voc.",
        "cn": "抱怨",
        "en": "complaint",
        "example": "La actriz considera que las noticias sobre ella salen estratégicamente para que no llamen la atención.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "elisa",
        "pos": "voc.",
        "cn": "酶联免疫吸附试验",
        "en": "Elisa",
        "example": "La queja de Elisa Mouliaá sobre su denuncia a Errejón: \"Apuesto a que vamos a juicio y lo sacan el viernes para que no se entere nadie\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「queja」在文中的表达",
      "detail": "「queja」在本文语境下表示“抱怨”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「queja」在文中的中文含义是？",
      "options": [
        "A. 抱怨",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「queja」在此处意为：抱怨。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-03",
    "title": {
      "es": "Laporta carga contra el Real Madrid por sus quejas tras la polémica con Bellingham: \"Que se ocupen de lo suyo\"",
      "en": "Laporta charges against Real Madrid for his complaints after the controversy with Bellingham: \"Let them take care of their own business\"",
      "cn": "04. 拉波尔塔在与贝林汉姆发生争议后对皇马提出指控：“让他们管好自己的事吧”"
    },
    "intro": "巴塞罗那足球俱乐部主席在赛前谈到了皇马对裁判的抱怨",
    "sentences": [
      {
        "id": 1,
        "es": "El presidente del FC Barcelona ha hablado sobre las quejas del Real Madrid por el arbitraje en la previa del partido contra el Atlético de Madrid.",
        "en": "The president of FC Barcelona has spoken about Real Madrid's complaints about the refereeing in the run-up to the match against Atlético de Madrid.",
        "cn": "巴塞罗那足球俱乐部主席谈到了皇家马德里在对阵马德里竞技队的比赛前对裁判的抱怨。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Laporta carga contra el Real Madrid por sus quejas tras la polémica con Bellingham: \"Que se ocupen de lo suyo\"",
        "en": "Laporta charges against Real Madrid for his complaints after the controversy with Bellingham: \"Let them take care of their own business\"",
        "cn": "拉波尔塔在与贝林汉姆发生争议后对皇马提出指控：“让他们管好自己的事吧”",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "laporta",
        "pos": "voc.",
        "cn": "拉波尔塔",
        "en": "laporta",
        "example": "El presidente del FC Barcelona ha hablado sobre las quejas del Real Madrid por el arbitraje en la previa del partido contra el Atlético de Madrid.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "carga",
        "pos": "voc.",
        "cn": "负担",
        "en": "burden",
        "example": "Laporta carga contra el Real Madrid por sus quejas tras la polémica con Bellingham: \"Que se ocupen de lo suyo\"",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「laporta」在文中的表达",
      "detail": "「laporta」在本文语境下表示“拉波尔塔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「laporta」在文中的中文含义是？",
      "options": [
        "A. 拉波尔塔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「laporta」在此处意为：拉波尔塔。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-03",
    "title": {
      "es": "Real Sociedad - Real Madrid de LaLiga, en directo: partido con aroma a final para los blancos",
      "en": "Real Sociedad - Real Madrid from LaLiga, live: match with the scent of a final for the whites",
      "cn": "05. 皇家社会 - 西甲皇家马德里，直播：比赛充满了白人决赛的气息"
    },
    "intro": "白队在上一次受挫后在阿诺埃塔寻求胜利，再次逼近巴塞罗那队",
    "sentences": [
      {
        "id": 1,
        "es": "El conjunto blanco busca la victoria en Anoeta tras el último tropiezo y acercarse de nuevo a un FC Barcelona que recibe al Atlético de Madrid.",
        "en": "The white team is looking for victory in Anoeta after the last setback and to get closer again to a FC Barcelona that receives Atlético de Madrid.",
        "cn": "白队在上一次受挫后正在寻求阿诺埃塔的胜利，并再次接近接收马德里竞技队的巴塞罗那足球俱乐部。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Real Sociedad - Real Madrid de LaLiga, en directo: partido con aroma a final para los blancos",
        "en": "Real Sociedad - Real Madrid from LaLiga, live: match with the scent of a final for the whites",
        "cn": "皇家社会 - 西甲皇家马德里，直播：比赛充满了白人决赛的气息",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "sociedad",
        "pos": "voc.",
        "cn": "社会",
        "en": "society",
        "example": "El conjunto blanco busca la victoria en Anoeta tras el último tropiezo y acercarse de nuevo a un FC Barcelona que recibe al Atlético de Madrid.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "madrid",
        "pos": "voc.",
        "cn": "马德里",
        "en": "Madrid",
        "example": "Real Sociedad - Real Madrid de LaLiga, en directo: partido con aroma a final para los blancos",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「sociedad」在文中的表达",
      "detail": "「sociedad」在本文语境下表示“社会”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「sociedad」在文中的中文含义是？",
      "options": [
        "A. 社会",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「sociedad」在此处意为：社会。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-03",
    "title": {
      "es": "Federer responde a Djokovic: \"Rafa Nadal va dándose cuenta de ello, pero Novak aún no\"",
      "en": "Federer responds to Djokovic: \"Rafa Nadal is realizing it, but Novak is not yet\"",
      "cn": "06. 费德勒回应德约科维奇：“拉法·纳达尔正在意识到这一点，但诺瓦克还没有”"
    },
    "intro": "这位前瑞士网球运动员谈到了他与塞尔维亚人在场外的关系。",
    "sentences": [
      {
        "id": 1,
        "es": "El extenista suizo ha hablado sobre su relación con el serbio fuera de las pistas.",
        "en": "The former Swiss tennis player has spoken about his relationship with the Serbian off the court.",
        "cn": "这位前瑞士网球运动员谈到了他与塞尔维亚人在场外的关系。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Federer responde a Djokovic: \"Rafa Nadal va dándose cuenta de ello, pero Novak aún no\"",
        "en": "Federer responds to Djokovic: \"Rafa Nadal is realizing it, but Novak is not yet\"",
        "cn": "费德勒回应德约科维奇：“拉法·纳达尔正在意识到这一点，但诺瓦克还没有”",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "federer",
        "pos": "voc.",
        "cn": "费德勒",
        "en": "federer",
        "example": "El extenista suizo ha hablado sobre su relación con el serbio fuera de las pistas.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "responde",
        "pos": "voc.",
        "cn": "回复",
        "en": "reply",
        "example": "Federer responde a Djokovic: \"Rafa Nadal va dándose cuenta de ello, pero Novak aún no\"",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「federer」在文中的表达",
      "detail": "「federer」在本文语境下表示“费德勒”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「federer」在文中的中文含义是？",
      "options": [
        "A. 费德勒",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「federer」在此处意为：费德勒。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-03",
    "title": {
      "es": "La magia de la Navidad, a ritmo de rock and roll con Loquillo y Ruslana",
      "en": "The magic of Christmas, to the rhythm of rock and roll with Loquillo and Ruslana",
      "cn": "07. 圣诞节的魔力，与 Loquillo 和 Ruslana 一起伴随着摇滚节奏"
    },
    "intro": "Aena 汇集了两代摇滚乐人士，让这个时代的魔力“通过我们的机场”传播开来。",
    "sentences": [
      {
        "id": 1,
        "es": "Aena reúne a dos generaciones de rock para que la magia de esta época llegue \"a través de nuestros aeropuertos\".",
        "en": "Aena brings together two generations of rock so that the magic of this era reaches \"through our airports.\"",
        "cn": "Aena 汇集了两代摇滚乐人士，让这个时代的魔力“通过我们的机场”传播开来。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "La magia de la Navidad, a ritmo de rock and roll con Loquillo y Ruslana",
        "en": "The magic of Christmas, to the rhythm of rock and roll with Loquillo and Ruslana",
        "cn": "圣诞节的魔力，与 Loquillo 和 Ruslana 一起伴随着摇滚节奏",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "magia",
        "pos": "voc.",
        "cn": "魔法",
        "en": "magic",
        "example": "Aena reúne a dos generaciones de rock para que la magia de esta época llegue \"a través de nuestros aeropuertos\".",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "navidad",
        "pos": "voc.",
        "cn": "圣诞节",
        "en": "Christmas",
        "example": "La magia de la Navidad, a ritmo de rock and roll con Loquillo y Ruslana",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「magia」在文中的表达",
      "detail": "「magia」在本文语境下表示“魔法”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「magia」在文中的中文含义是？",
      "options": [
        "A. 魔法",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「magia」在此处意为：魔法。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-03",
    "title": {
      "es": "Spotify Wrapped 2026 ya está aquí: Bad Bunny reina, Quevedo conquista España y estas son las canciones más escuchadas",
      "en": "Spotify Wrapped 2026 is here: Bad Bunny reigns, Quevedo conquers Spain and these are the most listened to songs",
      "cn": "08. Spotify Wrapped 2026 来了：坏兔子统治，克维多征服西班牙，这些是收听次数最多的歌曲"
    },
    "intro": "这位波多黎各人连续第二年被评为全球复制品最多的艺术家，超过",
    "sentences": [
      {
        "id": 1,
        "es": "Por segundo año consecutivo, el puertorriqueño se ha coronado como el artista más reproducido a nivel global, con más de 19.",
        "en": "For the second consecutive year, the Puerto Rican has been crowned the most reproduced artist globally, with more than 19.",
        "cn": "这位波多黎各人连续第二年被评为全球复制品最多的艺术家，作品数量超过 19 件。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "500 millones de escuchas.",
        "en": "500 million listens.",
        "cn": "5亿人收听。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "spotify",
        "pos": "voc.",
        "cn": "重点词汇",
        "en": "spotify",
        "example": "Por segundo año consecutivo, el puertorriqueño se ha coronado como el artista más reproducido a nivel global, con más de 19.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "wrapped",
        "pos": "voc.",
        "cn": "包裹着",
        "en": "wrapped",
        "example": "500 millones de escuchas.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「spotify」在文中的表达",
      "detail": "「spotify」在本文语境下表示“重点词汇”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「spotify」在文中的中文含义是？",
      "options": [
        "A. 重点词汇",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「spotify」在此处意为：重点词汇。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-03",
    "title": {
      "es": "La UCO ve indicios de que Sánchez tuvo un \"papel relevante\" y de responsabilidad en la \"organización criminal\" del caso Leire",
      "en": "The UCO sees indications that Sánchez had a \"relevant role\" and responsibility in the \"criminal organization\" of the Leire case",
      "cn": "09. UCO认为有迹象表明桑切斯在莱雷案的“犯罪组织”中发挥了“相关作用”和责任"
    },
    "intro": "中央行动组看到了他参与其中的“大量证据”，并指出他是此次事件的主要“受益者”。",
    "sentences": [
      {
        "id": 1,
        "es": "La Unidad Central Operativa ve \"evidencias numerosas\" de su implicación, señala que era el principal \"beneficiario\" de la trama, conocía sus actividades y asistió a \"reuniones de especial relevancia\".",
        "en": "The Central Operational Unit sees \"numerous evidence\" of his involvement, notes that he was the main \"beneficiary\" of the plot, knew of its activities and attended \"meetings of special relevance.\"",
        "cn": "中央行动小组看到了他参与其中的“大量证据”，指出他是该阴谋的主要“受益者”，了解该阴谋的活动并参加了“特别相关的会议”。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "La UCO ve indicios de que Sánchez tuvo un \"papel relevante\" y de responsabilidad en la \"organización criminal\" del caso Leire",
        "en": "The UCO sees indications that Sánchez had a \"relevant role\" and responsibility in the \"criminal organization\" of the Leire case",
        "cn": "UCO认为有迹象表明桑切斯在莱雷案的“犯罪组织”中发挥了“相关作用”和责任",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "indicios",
        "pos": "voc.",
        "cn": "线索",
        "en": "clues",
        "example": "La Unidad Central Operativa ve \"evidencias numerosas\" de su implicación, señala que era el principal \"beneficiario\" de la trama, conocía sus actividades y asistió a \"reuniones de especial relevancia\".",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "sánchez",
        "pos": "voc.",
        "cn": "桑切斯",
        "en": "sanchez",
        "example": "La UCO ve indicios de que Sánchez tuvo un \"papel relevante\" y de responsabilidad en la \"organización criminal\" del caso Leire",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「indicios」在文中的表达",
      "detail": "「indicios」在本文语境下表示“线索”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「indicios」在文中的中文含义是？",
      "options": [
        "A. 线索",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「indicios」在此处意为：线索。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-03",
    "title": {
      "es": "Una ley de Zapatero permitirá a Sánchez permanecer aforado con un sueldo de 134.000 euros al año en el Consejo de Estado",
      "en": "A Zapatero law will allow Sánchez to remain qualified with a salary of 134,000 euros per year in the Council of State",
      "cn": "10. 萨帕特罗法律将允许桑切斯保持在国务委员会的资格，年薪为134,000欧元"
    },
    "intro": "2004 年批准的规则允许前总统作为当然顾问进入咨询机构。阿斯纳尔和职业选手",
    "sentences": [
      {
        "id": 1,
        "es": "La norma aprobada en 2004 permite a los expresidentes acceder como consejeros natos al órgano consultivo.",
        "en": "The rule approved in 2004 allows former presidents to access the advisory body as ex-officio advisors.",
        "cn": "2004 年批准的规则允许前总统作为当然顾问进入咨询机构。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Aznar y el propio Zapatero han aprovechado esta oportunidad durante periodos breves.",
        "en": "Aznar and Zapatero himself have taken advantage of this opportunity for short periods.",
        "cn": "阿斯纳尔和萨帕特罗本人曾短暂利用过这个机会。",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "zapatero",
        "pos": "voc.",
        "cn": "鞋匠",
        "en": "shoemaker",
        "example": "La norma aprobada en 2004 permite a los expresidentes acceder como consejeros natos al órgano consultivo.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "permitirá",
        "pos": "voc.",
        "cn": "将允许",
        "en": "will allow",
        "example": "Aznar y el propio Zapatero han aprovechado esta oportunidad durante periodos breves.",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「zapatero」在文中的表达",
      "detail": "「zapatero」在本文语境下表示“鞋匠”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「zapatero」在文中的中文含义是？",
      "options": [
        "A. 鞋匠",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「zapatero」在此处意为：鞋匠。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
