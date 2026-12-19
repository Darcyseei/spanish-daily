// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-20",
    "title": {
      "es": "Raphael convierte su concierto en Madrid en una noche de leyenda: \"¡Les amo tanto!\"",
      "en": "Raphael turns his concert in Madrid into a night of legend: \"I love you so much!\"",
      "cn": "01. 拉斐尔将他在马德里的音乐会变成了一个传奇之夜：“我非常爱你！”"
    },
    "intro": "这位资深艺术家在马德里与热心观众一起结束了他的“拉斐尔西莫之旅 2026”巡演。",
    "sentences": [
      {
        "id": 1,
        "es": "El veterano artista oncluye en Madrid su gira 'Raphaelísimo Tour 2026' con un público entregado.",
        "en": "The veteran artist concludes his 'Raphaelísimo Tour 2026' tour in Madrid with a dedicated audience.",
        "cn": "这位资深艺术家在马德里与热心观众一起结束了他的“拉斐尔西莫之旅 2026”巡演。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Raphael convierte su concierto en Madrid en una noche de leyenda: \"¡Les amo tanto!\"",
        "en": "Raphael turns his concert in Madrid into a night of legend: \"I love you so much!\"",
        "cn": "拉斐尔将他在马德里的音乐会变成了一个传奇之夜：“我非常爱你！”",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "raphael",
        "pos": "voc.",
        "cn": "拉斐尔",
        "en": "raphael",
        "example": "El veterano artista oncluye en Madrid su gira 'Raphaelísimo Tour 2026' con un público entregado.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "convierte",
        "pos": "voc.",
        "cn": "皈依者",
        "en": "converts",
        "example": "Raphael convierte su concierto en Madrid en una noche de leyenda: \"¡Les amo tanto!\"",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「raphael」在文中的表达",
      "detail": "「raphael」在本文语境下表示“拉斐尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「raphael」在文中的中文含义是？",
      "options": [
        "A. 拉斐尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「raphael」在此处意为：拉斐尔。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-20",
    "title": {
      "es": "Tu horóscopo diario: domingo 20 de diciembre de 2026",
      "en": "Your daily horoscope: Sunday, December 20, 2026",
      "cn": "02. 您的每日星座运势：2026 年 12 月 20 日星期日"
    },
    "intro": "在 20minutos.es 中查看昨天、今天和明天的星座运势",
    "sentences": [
      {
        "id": 1,
        "es": "Consultar el horóscopo de ayer, hoy y mañana en 20minutos.",
        "en": "Consult the horoscope for yesterday, today and tomorrow in 20 minutes.",
        "cn": "20 分钟内查看昨天、今天和明天的星座运势。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Tu horóscopo diario: domingo 20 de diciembre de 2026",
        "en": "Your daily horoscope: Sunday, December 20, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 20 日星期日",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "horóscopo",
        "pos": "voc.",
        "cn": "星座运势",
        "en": "horoscope",
        "example": "Consultar el horóscopo de ayer, hoy y mañana en 20minutos.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "diario",
        "pos": "voc.",
        "cn": "日记",
        "en": "diary",
        "example": "Tu horóscopo diario: domingo 20 de diciembre de 2026",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-20",
    "title": {
      "es": "La joven que atentó contra la cantante Rihanna y disparó en su mansión consultó a ChatGPT cómo llevar a cabo el ataque",
      "en": "The young woman who attacked the singer Rihanna and shot in her mansion consulted ChatGPT how to carry out the attack",
      "cn": "03. 袭击歌手蕾哈娜并在其豪宅中开枪的年轻女子咨询 ChatGPT 如何实施袭击"
    },
    "intro": "35 岁的言语治疗师伊万娜·奥尔蒂斯 (Ivanna Ortiz) 对这位流行歌星产生了痴迷，并坚信",
    "sentences": [
      {
        "id": 1,
        "es": "Ivanna Ortiz, una logopeda de 35 años, había desarrollado una obsesión con la estrella del pop y estaba convencida de que formaba parte de una \"conspiración satánica\".",
        "en": "Ivanna Ortiz, a 35-year-old speech therapist, had developed an obsession with the pop star and was convinced she was part of a \"satanic conspiracy.\"",
        "cn": "35 岁的言语治疗师伊万娜·奥尔蒂斯 (Ivanna Ortiz) 对这位流行歌星产生了痴迷，并确信她是“撒旦阴谋”的一部分。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "La joven que atentó contra la cantante Rihanna y disparó en su mansión consultó a ChatGPT cómo llevar a cabo el ataque",
        "en": "The young woman who attacked the singer Rihanna and shot in her mansion consulted ChatGPT how to carry out the attack",
        "cn": "袭击歌手蕾哈娜并在其豪宅中开枪的年轻女子咨询 ChatGPT 如何实施袭击",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "joven",
        "pos": "voc.",
        "cn": "年轻的",
        "en": "young",
        "example": "Ivanna Ortiz, una logopeda de 35 años, había desarrollado una obsesión con la estrella del pop y estaba convencida de que formaba parte de una \"conspiración satánica\".",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "atentó",
        "pos": "voc.",
        "cn": "细心",
        "en": "attentive",
        "example": "La joven que atentó contra la cantante Rihanna y disparó en su mansión consultó a ChatGPT cómo llevar a cabo el ataque",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「joven」在文中的表达",
      "detail": "「joven」在本文语境下表示“年轻的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「joven」在文中的中文含义是？",
      "options": [
        "A. 年轻的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「joven」在此处意为：年轻的。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-20",
    "title": {
      "es": "Histórico Simeone: recibe un reconocimiento de Javier Tebas y LaLiga por sus 345 victorias con el Atlético de Madrid",
      "en": "Historic Simeone: receives recognition from Javier Tebas and LaLiga for his 345 victories with Atlético de Madrid",
      "cn": "04. 历史性西蒙尼：随马德里竞技取得 345 场胜利，获得哈维尔·特巴斯和西甲的认可"
    },
    "intro": "这位阿根廷教练在带领球队取得了 345 场胜利后，得到了西甲联赛及其主席哈维尔·特巴斯的认可。",
    "sentences": [
      {
        "id": 1,
        "es": "El técnico argentino recibió un reconocimiento de LaLiga y su presidente, Javier Tebas, tras lograr 345 victorias con el club rojiblanco.",
        "en": "The Argentine coach received recognition from LaLiga and its president, Javier Tebas, after achieving 345 victories with the red and white club.",
        "cn": "这位阿根廷教练在带领红白俱乐部取得了 345 场胜利后，得到了西甲联赛及其主席哈维尔·特巴斯的认可。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Histórico Simeone: recibe un reconocimiento de Javier Tebas y LaLiga por sus 345 victorias con el Atlético de Madrid",
        "en": "Historic Simeone: receives recognition from Javier Tebas and LaLiga for his 345 victories with Atlético de Madrid",
        "cn": "历史性西蒙尼：随马德里竞技取得 345 场胜利，获得哈维尔·特巴斯和西甲的认可",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "histórico",
        "pos": "voc.",
        "cn": "历史的",
        "en": "historical",
        "example": "El técnico argentino recibió un reconocimiento de LaLiga y su presidente, Javier Tebas, tras lograr 345 victorias con el club rojiblanco.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "simeone",
        "pos": "voc.",
        "cn": "西蒙尼",
        "en": "simeone",
        "example": "Histórico Simeone: recibe un reconocimiento de Javier Tebas y LaLiga por sus 345 victorias con el Atlético de Madrid",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「histórico」在文中的表达",
      "detail": "「histórico」在本文语境下表示“历史的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「histórico」在文中的中文含义是？",
      "options": [
        "A. 历史的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「histórico」在此处意为：历史的。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-20",
    "title": {
      "es": "El Barça pasa por encima de la Real Sociedad con un Raphinha imperial y cierra el año como líder indiscutible de LaLiga",
      "en": "Barça surpasses Real Sociedad with an imperial Raphinha and closes the year as the undisputed leader of LaLiga",
      "cn": "05. 巴萨凭借皇家拉芬哈超越皇家社会，以无可争议的西甲领头羊身份结束这一年"
    },
    "intro": "凭借拉菲尼亚 (Raphinha) (2) 和坎塞洛 (Cancelo) 的进球，汉西·弗利克 (Hansi Flick) 的球队以 3-0 击败特苏里-乌尔丁 (Txuri-Urdin) 队。",
    "sentences": [
      {
        "id": 1,
        "es": "El equipo de Hansi Flick venció al combinado txuri-urdin, por 3-0, tras los goles de Raphinha (2) y Cancelo.",
        "en": "Hansi Flick's team beat the Txuri-Urdin team, 3-0, after goals from Raphinha (2) and Cancelo.",
        "cn": "凭借拉菲尼亚 (Raphinha) (2) 和坎塞洛 (Cancelo) 的进球，汉西·弗利克 (Hansi Flick) 的球队以 3-0 击败特苏里-乌尔丁 (Txuri-Urdin) 队。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Barça pasa por encima de la Real Sociedad con un Raphinha imperial y cierra el año como líder indiscutible de LaLiga",
        "en": "Barça surpasses Real Sociedad with an imperial Raphinha and closes the year as the undisputed leader of LaLiga",
        "cn": "巴萨凭借皇家拉芬哈超越皇家社会，以无可争议的西甲领头羊身份结束这一年",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "encima",
        "pos": "voc.",
        "cn": "在",
        "en": "on",
        "example": "El equipo de Hansi Flick venció al combinado txuri-urdin, por 3-0, tras los goles de Raphinha (2) y Cancelo.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "sociedad",
        "pos": "voc.",
        "cn": "社会",
        "en": "society",
        "example": "El Barça pasa por encima de la Real Sociedad con un Raphinha imperial y cierra el año como líder indiscutible de LaLiga",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「encima」在文中的表达",
      "detail": "「encima」在本文语境下表示“在”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「encima」在文中的中文含义是？",
      "options": [
        "A. 在",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「encima」在此处意为：在。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-20",
    "title": {
      "es": "Carles Puigdemont regresa al palco del Camp Nou nueve años después: la afición y Laporta lo recibieron con 'El Cant de la Senyera'",
      "en": "Carles Puigdemont returns to the Camp Nou box nine years later: the fans and Laporta welcomed him with 'El Cant de la Senyera'",
      "cn": "06. 九年后，卡莱斯·普伊格德蒙特重返诺坎普包厢：球迷和拉波尔塔用“El Cant de la Senyera”欢迎他"
    },
    "intro": "这位前政府主席于12月12日返回加泰罗尼亚后首次访问诺坎普球场。",
    "sentences": [
      {
        "id": 1,
        "es": "El expresidente de la Generalitat visitó por primera vez el Camp Nou después de regresar a Cataluña el pasado 12 de diciembre, con la amnistía aplicada.",
        "en": "The former president of the Generalitat visited the Camp Nou for the first time after returning to Catalonia on December 12, with the amnesty applied.",
        "cn": "12月12日，这位前政府主席在申请特赦后返回加泰罗尼亚后首次访问诺坎普球场。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Carles Puigdemont regresa al palco del Camp Nou nueve años después: la afición y Laporta lo recibieron con 'El Cant de la Senyera'",
        "en": "Carles Puigdemont returns to the Camp Nou box nine years later: the fans and Laporta welcomed him with 'El Cant de la Senyera'",
        "cn": "九年后，卡莱斯·普伊格德蒙特重返诺坎普包厢：球迷和拉波尔塔用“El Cant de la Senyera”欢迎他",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "carles",
        "pos": "voc.",
        "cn": "卡尔斯",
        "en": "carles",
        "example": "El expresidente de la Generalitat visitó por primera vez el Camp Nou después de regresar a Cataluña el pasado 12 de diciembre, con la amnistía aplicada.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "puigdemont",
        "pos": "voc.",
        "cn": "普伊格德蒙特",
        "en": "puigdemont",
        "example": "Carles Puigdemont regresa al palco del Camp Nou nueve años después: la afición y Laporta lo recibieron con 'El Cant de la Senyera'",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「carles」在文中的表达",
      "detail": "「carles」在本文语境下表示“卡尔斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「carles」在文中的中文含义是？",
      "options": [
        "A. 卡尔斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「carles」在此处意为：卡尔斯。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-20",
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
    "date": "2026-12-20",
    "title": {
      "es": "Terror cósmico en El ensanche, La guardiana de Eloy Cebrián",
      "en": "Cosmic terror in El Ensanche, The Guardian by Eloy Cebrián",
      "cn": "08. 《卫报》《El Ensanche》中的宇宙恐怖，埃洛伊·塞布里安 (Eloy Cebrián) 着"
    },
    "intro": "我们附近的宇宙恐怖，《卫报》，埃洛伊·M·塞布里安 (Eloy M. Cebrián)",
    "sentences": [
      {
        "id": 1,
        "es": "El terror cósmico en nuestro barrio, La guardiana de Eloy M.",
        "en": "Cosmic terror in our neighborhood, The Guardian by Eloy M.",
        "cn": "我们附近的宇宙恐怖，埃洛伊·M·《卫报》",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Terror cósmico en El ensanche, La guardiana de Eloy Cebrián",
        "en": "Cosmic terror in El Ensanche, The Guardian by Eloy Cebrián",
        "cn": "《卫报》《El Ensanche》中的宇宙恐怖，埃洛伊·塞布里安 (Eloy Cebrián) 着",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "terror",
        "pos": "voc.",
        "cn": "恐怖",
        "en": "terror",
        "example": "El terror cósmico en nuestro barrio, La guardiana de Eloy M.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "cósmico",
        "pos": "voc.",
        "cn": "宇宙的",
        "en": "cosmic",
        "example": "Terror cósmico en El ensanche, La guardiana de Eloy Cebrián",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「terror」在文中的表达",
      "detail": "「terror」在本文语境下表示“恐怖”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「terror」在文中的中文含义是？",
      "options": [
        "A. 恐怖",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「terror」在此处意为：恐怖。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-20",
    "title": {
      "es": "El Gobierno aprobará el lunes una prórroga del blindaje antiquiebra para empresas y estudiará ampliar el escudo social",
      "en": "The Government will approve on Monday an extension of the anti-bankruptcy shield for companies and will study expanding the social shield",
      "cn": "09. 政府将于周一批准延长企业反破产保护范围，并将研究扩大社会保护范围"
    },
    "intro": "部长会议还希望扩大战略部门的反收购保护范围，该保护范围将于 12 月 31 日到期",
    "sentences": [
      {
        "id": 1,
        "es": "El Consejo de Ministros también quiere ampliar el escudo antiopas para sectores estratégicos, que decae el próximo 31 de diciembre.",
        "en": "The Council of Ministers also wants to expand the anti-takeover shield for strategic sectors, which expires on December 31.",
        "cn": "部长会议还希望扩大战略行业的反收购保护范围，该保护范围将于 12 月 31 日到期。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Gobierno aprobará el lunes una prórroga del blindaje antiquiebra para empresas y estudiará ampliar el escudo social",
        "en": "The Government will approve on Monday an extension of the anti-bankruptcy shield for companies and will study expanding the social shield",
        "cn": "政府将于周一批准延长企业反破产保护范围，并将研究扩大社会保护范围",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "gobierno",
        "pos": "voc.",
        "cn": "政府",
        "en": "government",
        "example": "El Consejo de Ministros también quiere ampliar el escudo antiopas para sectores estratégicos, que decae el próximo 31 de diciembre.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "aprobará",
        "pos": "voc.",
        "cn": "将批准",
        "en": "will approve",
        "example": "El Gobierno aprobará el lunes una prórroga del blindaje antiquiebra para empresas y estudiará ampliar el escudo social",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「gobierno」在文中的表达",
      "detail": "「gobierno」在本文语境下表示“政府”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「gobierno」在文中的中文含义是？",
      "options": [
        "A. 政府",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「gobierno」在此处意为：政府。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-20",
    "title": {
      "es": "Los presidentes autonómicos ya ponen deberes a Feijóo y conforman su 'lista de deseos': reforma de la financiación y PGE",
      "en": "The regional presidents already assign duties to Feijóo and make up their 'wish list': financing reform and PGE",
      "cn": "10. 地区主席已经向 Feijóo 分配了职责，并列出了他们的“愿望清单”：融资改革和 PGE"
    },
    "intro": "领导人承诺与佩德罗·桑切斯一样的“坚定”，并指出基础设施建设。",
    "sentences": [
      {
        "id": 1,
        "es": "Los líderes prometen la misma \"firmeza\" que con Pedro Sánchez y también apuntan a las infraestructuras.",
        "en": "The leaders promise the same \"firmness\" as with Pedro Sánchez and also point to infrastructure.",
        "cn": "领导人承诺与佩德罗·桑切斯一样的“坚定”，并指出基础设施建设。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los presidentes autonómicos ya ponen deberes a Feijóo y conforman su 'lista de deseos': reforma de la financiación y PGE",
        "en": "The regional presidents already assign duties to Feijóo and make up their 'wish list': financing reform and PGE",
        "cn": "地区主席已经向 Feijóo 分配了职责，并列出了他们的“愿望清单”：融资改革和 PGE",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "presidentes",
        "pos": "voc.",
        "cn": "总统",
        "en": "presidents",
        "example": "Los líderes prometen la misma \"firmeza\" que con Pedro Sánchez y también apuntan a las infraestructuras.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "autonómicos",
        "pos": "voc.",
        "cn": "自主",
        "en": "autonomous",
        "example": "Los presidentes autonómicos ya ponen deberes a Feijóo y conforman su 'lista de deseos': reforma de la financiación y PGE",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「presidentes」在文中的表达",
      "detail": "「presidentes」在本文语境下表示“总统”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「presidentes」在文中的中文含义是？",
      "options": [
        "A. 总统",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「presidentes」在此处意为：总统。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
