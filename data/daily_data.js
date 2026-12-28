// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-28",
    "title": {
      "es": "Tu horóscopo diario: lunes 28 de diciembre de 2026",
      "en": "Your daily horoscope: Monday, December 28, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 28 日星期一"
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
        "es": "Tu horóscopo diario: lunes 28 de diciembre de 2026",
        "en": "Your daily horoscope: Monday, December 28, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 28 日星期一",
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
        "example": "Tu horóscopo diario: lunes 28 de diciembre de 2026",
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
    "date": "2026-12-28",
    "title": {
      "es": "Las navidades más difíciles de Sonsoles Ónega, las primeras sin su padre, Fernando Ónega: \"Sin ti, pero contigo\"",
      "en": "Sonsoles Ónega's most difficult Christmas, the first without his father, Fernando Ónega: \"Without you, but with you\"",
      "cn": "02. Sonsoles Ónega最艰难的圣诞节，第一个没有父亲的圣诞节，Fernando Ónega：“没有你，但有你”"
    },
    "intro": "主持人对这位于三月去世的记者有一段回忆。",
    "sentences": [
      {
        "id": 1,
        "es": "La presentadora ha tenido un recuerdo para el periodista, fallecido en marzo.",
        "en": "The presenter had a memory for the journalist, who died in March.",
        "cn": "主持人对这位于三月去世的记者有一段回忆。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Las navidades más difíciles de Sonsoles Ónega, las primeras sin su padre, Fernando Ónega: \"Sin ti, pero contigo\"",
        "en": "Sonsoles Ónega's most difficult Christmas, the first without his father, Fernando Ónega: \"Without you, but with you\"",
        "cn": "Sonsoles Ónega最艰难的圣诞节，第一个没有父亲的圣诞节，Fernando Ónega：“没有你，但有你”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "navidades",
        "pos": "voc.",
        "cn": "圣诞节",
        "en": "Christmas",
        "example": "La presentadora ha tenido un recuerdo para el periodista, fallecido en marzo.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "difíciles",
        "pos": "voc.",
        "cn": "难的",
        "en": "difficult",
        "example": "Las navidades más difíciles de Sonsoles Ónega, las primeras sin su padre, Fernando Ónega: \"Sin ti, pero contigo\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「navidades」在文中的表达",
      "detail": "「navidades」在本文语境下表示“圣诞节”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「navidades」在文中的中文含义是？",
      "options": [
        "A. 圣诞节",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「navidades」在此处意为：圣诞节。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-28",
    "title": {
      "es": "Joana Sanz no paraliza su divorcio de Dani Alves pese a su absolución e ironiza con una nueva oportunidad: \"Ya son terceras rebajas\"",
      "en": "Joana Sanz does not paralyze her divorce from Dani Alves despite her acquittal and ironically with a new opportunity: \"They are already third sales\"",
      "cn": "03. 尽管乔安娜·桑斯（Joana Sanz）被无罪释放，但她与丹尼·阿尔维斯（Dani Alves）的离婚并没有瘫痪，讽刺的是，她还得到了一个新机会：“他们已经是第三笔销售了”"
    },
    "intro": "模特对这些圣诞节约会感到很高兴。",
    "sentences": [
      {
        "id": 1,
        "es": "La modelo se muestra feliz por estas fechas navideñas.",
        "en": "The model is happy for these Christmas dates.",
        "cn": "模特对这些圣诞节约会感到很高兴。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Joana Sanz no paraliza su divorcio de Dani Alves pese a su absolución e ironiza con una nueva oportunidad: \"Ya son terceras rebajas\"",
        "en": "Joana Sanz does not paralyze her divorce from Dani Alves despite her acquittal and ironically with a new opportunity: \"They are already third sales\"",
        "cn": "尽管乔安娜·桑斯（Joana Sanz）被无罪释放，但她与丹尼·阿尔维斯（Dani Alves）的离婚并没有瘫痪，讽刺的是，她还得到了一个新机会：“他们已经是第三笔销售了”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "joana",
        "pos": "voc.",
        "cn": "琼",
        "en": "Joan",
        "example": "La modelo se muestra feliz por estas fechas navideñas.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "paraliza",
        "pos": "voc.",
        "cn": "瘫痪",
        "en": "paralyzes",
        "example": "Joana Sanz no paraliza su divorcio de Dani Alves pese a su absolución e ironiza con una nueva oportunidad: \"Ya son terceras rebajas\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「joana」在文中的表达",
      "detail": "「joana」在本文语境下表示“琼”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「joana」在文中的中文含义是？",
      "options": [
        "A. 琼",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「joana」在此处意为：琼。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-28",
    "title": {
      "es": "Lorenzo Musetti ya tilda de \"leyenda\" a Carlos Alcaraz: \"Ha sido el mejor jugador de los últimos meses\"",
      "en": "Lorenzo Musetti already calls Carlos Alcaraz a \"legend\": \"He has been the best player in recent months\"",
      "cn": "04. 洛伦佐·穆塞蒂已经称卡洛斯·阿尔卡拉斯为“传奇”：“他是近几个月来最好的球员”"
    },
    "intro": "意大利网球选手击败丹尼尔·梅后，将在六王大满贯友谊赛的半决赛中对阵西班牙人",
    "sentences": [
      {
        "id": 1,
        "es": "El tenista italiano se medirá al español en las semifinales del torneo amistoso Six Kings Slam tras derrotar a Daniil Medvedev en los cuartos de final.",
        "en": "The Italian tennis player will face the Spaniard in the semifinals of the Six Kings Slam friendly tournament after defeating Daniil Medvedev in the quarterfinals.",
        "cn": "这位意大利网球运动员在四分之一决赛中击败丹尼尔·梅德韦杰夫后，将在六王大满贯友谊赛的半决赛中对阵西班牙人。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lorenzo Musetti ya tilda de \"leyenda\" a Carlos Alcaraz: \"Ha sido el mejor jugador de los últimos meses\"",
        "en": "Lorenzo Musetti already calls Carlos Alcaraz a \"legend\": \"He has been the best player in recent months\"",
        "cn": "洛伦佐·穆塞蒂已经称卡洛斯·阿尔卡拉斯为“传奇”：“他是近几个月来最好的球员”",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lorenzo",
        "pos": "voc.",
        "cn": "洛伦佐",
        "en": "Lorenzo",
        "example": "El tenista italiano se medirá al español en las semifinales del torneo amistoso Six Kings Slam tras derrotar a Daniil Medvedev en los cuartos de final.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "musetti",
        "pos": "voc.",
        "cn": "穆塞蒂",
        "en": "musetti",
        "example": "Lorenzo Musetti ya tilda de \"leyenda\" a Carlos Alcaraz: \"Ha sido el mejor jugador de los últimos meses\"",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lorenzo」在文中的表达",
      "detail": "「lorenzo」在本文语境下表示“洛伦佐”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lorenzo」在文中的中文含义是？",
      "options": [
        "A. 洛伦佐",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lorenzo」在此处意为：洛伦佐。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-28",
    "title": {
      "es": "Carlos Alcaraz ya tiene primer rival en su camino a por los seis millones de dólares: se medirá a Lorenzo Musetti en Arabia Saudí",
      "en": "Carlos Alcaraz already has his first rival on his way to the six million dollars: he will face Lorenzo Musetti in Saudi Arabia",
      "cn": "05. 卡洛斯·阿尔卡拉斯 (Carlos Alcaraz) 在赢得 600 万美元奖金的道路上已经有了第一个对手：他将在沙特阿拉伯迎战洛伦佐·穆塞蒂 (Lorenzo Musetti)"
    },
    "intro": "意大利人击败丹尼尔·梅德韦杰夫，将在六王大满贯半决赛中与西班牙人对决。",
    "sentences": [
      {
        "id": 1,
        "es": "El italiano se impuso a Daniil Medvedev y será el rival del español en las semifinales del Six Kings Slam.",
        "en": "The Italian beat Daniil Medvedev and will be the Spaniard's rival in the semifinals of the Six Kings Slam.",
        "cn": "意大利人击败丹尼尔·梅德韦杰夫，将在六王大满贯半决赛中与西班牙人对决。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Carlos Alcaraz ya tiene primer rival en su camino a por los seis millones de dólares: se medirá a Lorenzo Musetti en Arabia Saudí",
        "en": "Carlos Alcaraz already has his first rival on his way to the six million dollars: he will face Lorenzo Musetti in Saudi Arabia",
        "cn": "卡洛斯·阿尔卡拉斯 (Carlos Alcaraz) 在赢得 600 万美元奖金的道路上已经有了第一个对手：他将在沙特阿拉伯迎战洛伦佐·穆塞蒂 (Lorenzo Musetti)",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "carlos",
        "pos": "voc.",
        "cn": "卡洛斯",
        "en": "Carlos",
        "example": "El italiano se impuso a Daniil Medvedev y será el rival del español en las semifinales del Six Kings Slam.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "alcaraz",
        "pos": "voc.",
        "cn": "阿尔卡拉斯",
        "en": "alcaraz",
        "example": "Carlos Alcaraz ya tiene primer rival en su camino a por los seis millones de dólares: se medirá a Lorenzo Musetti en Arabia Saudí",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-28",
    "title": {
      "es": "Letícia Villar, figura del fútbol playa, extraditada de Rusia tras pasar año y medio encarcelada por contrabando de hachís",
      "en": "Letícia Villar, beach soccer figure, extradited from Russia after spending a year and a half in prison for hashish smuggling",
      "cn": "06. 沙滩足球运动员莱蒂西亚·维拉尔因走私大麻而入狱一年半后被从俄罗斯引渡"
    },
    "intro": "这位巴西足​​球运动员在俄罗斯被判处五年零两个月监禁后返回了这个南美国家。",
    "sentences": [
      {
        "id": 1,
        "es": "La futbolista brasileña ha regresado al país sudamericano tras haber sido condenada en Rusia a cinco años y dos meses de prisión por contrabando y posesión de drogas.",
        "en": "The Brazilian soccer player has returned to the South American country after being sentenced in Russia to five years and two months in prison for drug smuggling and possession.",
        "cn": "这位巴西足​​球运动员因走私和持有毒品在俄罗斯被判处五年零两个月监禁，现已返回南美国家。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Letícia Villar, figura del fútbol playa, extraditada de Rusia tras pasar año y medio encarcelada por contrabando de hachís",
        "en": "Letícia Villar, beach soccer figure, extradited from Russia after spending a year and a half in prison for hashish smuggling",
        "cn": "沙滩足球运动员莱蒂西亚·维拉尔因走私大麻而入狱一年半后被从俄罗斯引渡",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "letícia",
        "pos": "voc.",
        "cn": "莱蒂西亚",
        "en": "letícia",
        "example": "La futbolista brasileña ha regresado al país sudamericano tras haber sido condenada en Rusia a cinco años y dos meses de prisión por contrabando y posesión de drogas.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "villar",
        "pos": "voc.",
        "cn": "维拉尔",
        "en": "villar",
        "example": "Letícia Villar, figura del fútbol playa, extraditada de Rusia tras pasar año y medio encarcelada por contrabando de hachís",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「letícia」在文中的表达",
      "detail": "「letícia」在本文语境下表示“莱蒂西亚”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「letícia」在文中的中文含义是？",
      "options": [
        "A. 莱蒂西亚",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「letícia」在此处意为：莱蒂西亚。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-28",
    "title": {
      "es": "Lo mejor del año 2026: poesía",
      "en": "The best of the year 2026: poetry",
      "cn": "07. 2026 年最佳诗歌：诗歌"
    },
    "intro": "胡斯托·纳瓦罗 (Justo Navarro) 和他的天主教男孩 (Catholic Boy) 的经典昆虫学，2026 年最佳诗集。",
    "sentences": [
      {
        "id": 1,
        "es": "La entomología canónica de Justo Navarro y su Chico católico, mejor poemario de 2026.",
        "en": "The canonical entomology of Justo Navarro and his Catholic Boy, best collection of poems of 2026.",
        "cn": "胡斯托·纳瓦罗 (Justo Navarro) 和他的天主教男孩 (Catholic Boy) 的经典昆虫学，2026 年最佳诗集。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lo mejor del año 2026: poesía",
        "en": "The best of the year 2026: poetry",
        "cn": "2026 年最佳诗歌：诗歌",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "mejor",
        "pos": "voc.",
        "cn": "更好的",
        "en": "better",
        "example": "La entomología canónica de Justo Navarro y su Chico católico, mejor poemario de 2026.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "poesía",
        "pos": "voc.",
        "cn": "诗",
        "en": "poetry",
        "example": "Lo mejor del año 2026: poesía",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「mejor」在文中的表达",
      "detail": "「mejor」在本文语境下表示“更好的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「mejor」在文中的中文含义是？",
      "options": [
        "A. 更好的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「mejor」在此处意为：更好的。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-28",
    "title": {
      "es": "Polvo, Nebraska y misterio en 'La antídoto' de Karen Russell",
      "en": "Dust, Nebraska and mystery in 'The Antidote' by Karen Russell",
      "cn": "08. 凯伦·拉塞尔《解毒剂》中的灰尘、内布拉斯加和神秘"
    },
    "intro": "四个人物沉浸在内布拉斯加州的尘土飞扬、大萧条和散落的魔力中。 “愤怒的葡萄”被发现",
    "sentences": [
      {
        "id": 1,
        "es": "Cuatro personajes sumidos en el polvo de Nebraska, la gran depresión y la magia dispersa.",
        "en": "Four characters immersed in the dust of Nebraska, the great depression and scattered magic.",
        "cn": "四个人物沉浸在内布拉斯加州的尘土飞扬、大萧条和散落的魔力中。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "'Las uvas de la ira' se encuentra con 'Carrie'.",
        "en": "'The Grapes of Wrath' meets 'Carrie'.",
        "cn": "“愤怒的葡萄”遇见“嘉莉”。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "polvo",
        "pos": "voc.",
        "cn": "灰尘",
        "en": "dust",
        "example": "Cuatro personajes sumidos en el polvo de Nebraska, la gran depresión y la magia dispersa.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "nebraska",
        "pos": "voc.",
        "cn": "内布拉斯加州",
        "en": "Nebraska",
        "example": "'Las uvas de la ira' se encuentra con 'Carrie'.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「polvo」在文中的表达",
      "detail": "「polvo」在本文语境下表示“灰尘”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「polvo」在文中的中文含义是？",
      "options": [
        "A. 灰尘",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「polvo」在此处意为：灰尘。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-28",
    "title": {
      "es": "Feijóo pide a los partidos que no irán a la ronda del Rey que rectifiquen: \"No pueden disfrazar de rebeldía lo que es mala educación\"",
      "en": "Feijóo asks the parties that will not go to the King's round to rectify: \"They cannot disguise what is bad manners as rebellion\"",
      "cn": "09. 费乔要求不参加国王巡演的各方进行纠正：“他们不能将不礼貌行为伪装成叛乱”"
    },
    "intro": "Adelante Andalucía、EH Bildu、ERC、Junts 和 BNG 已宣布，他们不会参加君主就职前的磋商。",
    "sentences": [
      {
        "id": 1,
        "es": "Adelante Andalucía, EH Bildu, ERC, Junts y BNG han anunciado que no acudirán a las consultas del monarca previas a la investidura.",
        "en": "Adelante Andalucía, EH Bildu, ERC, Junts and BNG have announced that they will not attend the monarch's consultations prior to the investiture.",
        "cn": "Adelante Andalucía、EH Bildu、ERC、Junts 和 BNG 已宣布，他们不会参加君主授勋前的磋商。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Feijóo pide a los partidos que no irán a la ronda del Rey que rectifiquen: \"No pueden disfrazar de rebeldía lo que es mala educación\"",
        "en": "Feijóo asks the parties that will not go to the King's round to rectify: \"They cannot disguise what is bad manners as rebellion\"",
        "cn": "费乔要求不参加国王巡演的各方进行纠正：“他们不能将不礼貌行为伪装成叛乱”",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "feijóo",
        "pos": "voc.",
        "cn": "费乔",
        "en": "feijoo",
        "example": "Adelante Andalucía, EH Bildu, ERC, Junts y BNG han anunciado que no acudirán a las consultas del monarca previas a la investidura.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "partidos",
        "pos": "voc.",
        "cn": "比赛",
        "en": "matches",
        "example": "Feijóo pide a los partidos que no irán a la ronda del Rey que rectifiquen: \"No pueden disfrazar de rebeldía lo que es mala educación\"",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-28",
    "title": {
      "es": "El traspaso de poderes en Moncloa se encamina a un cierre en falso: dos reuniones, escasos avances y sin citas a la vista",
      "en": "The transfer of powers in Moncloa is heading towards a false closure: two meetings, little progress and no appointments in sight",
      "cn": "10. 蒙克洛亚的权力移交正走向虚假结束：两次会议，进展甚微，看不到任何任命"
    },
    "intro": "这是她作为国会主席在第十六届立法议会宪法中的第一次讲话中阐述的",
    "sentences": [
      {
        "id": 1,
        "es": "Así lo ha manifestado en su primer discurso como presidenta del Congreso en la constitución de las Cortes de la XVI Legislatura.",
        "en": "This was stated in her first speech as president of Congress in the constitution of the Cortes of the XVI Legislature.",
        "cn": "这是她在第十六届立法机关议会宪法中作为国会主席的第一次讲话中阐述的。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "El traspaso de poderes en Moncloa se encamina a un cierre en falso: dos reuniones, escasos avances y sin citas a la vista",
        "en": "The transfer of powers in Moncloa is heading towards a false closure: two meetings, little progress and no appointments in sight",
        "cn": "蒙克洛亚的权力移交正走向虚假结束：两次会议，进展甚微，看不到任何任命",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "traspaso",
        "pos": "voc.",
        "cn": "转移",
        "en": "transfer",
        "example": "Así lo ha manifestado en su primer discurso como presidenta del Congreso en la constitución de las Cortes de la XVI Legislatura.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "poderes",
        "pos": "voc.",
        "cn": "权力",
        "en": "powers",
        "example": "El traspaso de poderes en Moncloa se encamina a un cierre en falso: dos reuniones, escasos avances y sin citas a la vista",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「traspaso」在文中的表达",
      "detail": "「traspaso」在本文语境下表示“转移”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「traspaso」在文中的中文含义是？",
      "options": [
        "A. 转移",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「traspaso」在此处意为：转移。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
