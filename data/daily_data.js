// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-15",
    "title": {
      "es": "Penélope Cruz recuerda las burlas por su inglés en sus inicios en Hollywood: \"Me iba al baño, lloraba y volvía fingiendo\"",
      "en": "Penélope Cruz remembers the ridicule for her English in her early days in Hollywood: \"I would go to the bathroom, cry and come back pretending\"",
      "cn": "01. 佩内洛普·克鲁兹 (Penélope Cruz) 记得她早年在好莱坞时因英语而受到的嘲笑：“我会去洗手间，哭泣，然后回来假装”"
    },
    "intro": "这位女演员与佩德罗·帕斯卡一起在《综艺》中回忆起她因英国口音而遭受的嘲笑，并为那些捍卫她的人辩护",
    "sentences": [
      {
        "id": 1,
        "es": "La actriz recuerda en 'Variety', junto a Pedro Pascal, las burlas que sufrió por su acento en inglés y defiende a quienes trabajan en un segundo idioma.",
        "en": "The actress remembers in 'Variety', along with Pedro Pascal, the ridicule she suffered for her English accent and defends those who work in a second language.",
        "cn": "这位女演员与佩德罗·帕斯卡一起在《综艺》中回忆起她因英国口音而遭受的嘲笑，并为那些使用第二语言工作的人辩护。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Penélope Cruz recuerda las burlas por su inglés en sus inicios en Hollywood: \"Me iba al baño, lloraba y volvía fingiendo\"",
        "en": "Penélope Cruz remembers the ridicule for her English in her early days in Hollywood: \"I would go to the bathroom, cry and come back pretending\"",
        "cn": "佩内洛普·克鲁兹 (Penélope Cruz) 记得她早年在好莱坞时因英语而受到的嘲笑：“我会去洗手间，哭泣，然后回来假装”",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "penélope",
        "pos": "voc.",
        "cn": "佩内洛普",
        "en": "Penelope",
        "example": "La actriz recuerda en 'Variety', junto a Pedro Pascal, las burlas que sufrió por su acento en inglés y defiende a quienes trabajan en un segundo idioma.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "recuerda",
        "pos": "voc.",
        "cn": "记住",
        "en": "remember",
        "example": "Penélope Cruz recuerda las burlas por su inglés en sus inicios en Hollywood: \"Me iba al baño, lloraba y volvía fingiendo\"",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「penélope」在文中的表达",
      "detail": "「penélope」在本文语境下表示“佩内洛普”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「penélope」在文中的中文含义是？",
      "options": [
        "A. 佩内洛普",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「penélope」在此处意为：佩内洛普。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-15",
    "title": {
      "es": "La Fiscalía pide para José Luis Moreno 56 años y medio de cárcel por usar su fama para generar confianza en los bancos y defraudar",
      "en": "The Prosecutor's Office requests 56 and a half years in prison for José Luis Moreno for using his fame to generate trust in banks and defraud",
      "cn": "02. 检察官办公室请求对何塞·路易斯·莫雷诺判处 56 年半监禁，罪名是利用自己的名声赢得银行信任并进行诈骗"
    },
    "intro": "就这样，商人获得了“诈骗融资”。他们还指控 H. 涉嫌诈骗数百万美元。",
    "sentences": [
      {
        "id": 1,
        "es": "De este modo, el empresario conseguía \"financiación fraudulenta\".",
        "en": "In this way, the businessman obtained \"fraudulent financing.\"",
        "cn": "就这样，商人获得了“诈骗融资”。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "También le acusan de un supuesto fraude millonario a Hacienda.",
        "en": "They also accuse him of alleged million-dollar fraud against the Treasury.",
        "cn": "他们还指控他涉嫌对财政部进行数百万美元的欺诈。",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "fiscalía",
        "pos": "voc.",
        "cn": "检察官办公室",
        "en": "prosecutor's office",
        "example": "De este modo, el empresario conseguía \"financiación fraudulenta\".",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "moreno",
        "pos": "voc.",
        "cn": "黑暗的",
        "en": "dark",
        "example": "También le acusan de un supuesto fraude millonario a Hacienda.",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「fiscalía」在文中的表达",
      "detail": "「fiscalía」在本文语境下表示“检察官办公室”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「fiscalía」在文中的中文含义是？",
      "options": [
        "A. 检察官办公室",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「fiscalía」在此处意为：检察官办公室。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-15",
    "title": {
      "es": "Tania Llasera saca su lado más creativo y se monta un 'Art Attack' navideño con plastilina",
      "en": "Tania Llasera brings out her most creative side and sets up a Christmas 'Art Attack' with plasticine",
      "cn": "03. 塔尼亚·拉塞拉 (Tania Llasera) 发挥出她最具创意的一面，用橡皮泥发起圣诞“艺术攻击”"
    },
    "intro": "主持人在社交网络上分享了一个用红白橡皮泥自制的小窍门，不用花钱就能吃到圣诞棒棒糖",
    "sentences": [
      {
        "id": 1,
        "es": "La presentadora comparte en redes un truco casero con plastilina roja y blanca para tener piruletas navideñas sin gastar apenas.",
        "en": "The presenter shares on social networks a homemade trick with red and white plasticine to have Christmas lollipops without spending much.",
        "cn": "主持人在社交网络上分享了一个用红白橡皮泥自制的小窍门，不用花太多钱就能吃到圣诞棒棒糖。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Tania Llasera saca su lado más creativo y se monta un 'Art Attack' navideño con plastilina",
        "en": "Tania Llasera brings out her most creative side and sets up a Christmas 'Art Attack' with plasticine",
        "cn": "塔尼亚·拉塞拉 (Tania Llasera) 发挥出她最具创意的一面，用橡皮泥发起圣诞“艺术攻击”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "tania",
        "pos": "voc.",
        "cn": "塔尼娅",
        "en": "tanya",
        "example": "La presentadora comparte en redes un truco casero con plastilina roja y blanca para tener piruletas navideñas sin gastar apenas.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "llasera",
        "pos": "voc.",
        "cn": "激光",
        "en": "laser",
        "example": "Tania Llasera saca su lado más creativo y se monta un 'Art Attack' navideño con plastilina",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「tania」在文中的表达",
      "detail": "「tania」在本文语境下表示“塔尼娅”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「tania」在文中的中文含义是？",
      "options": [
        "A. 塔尼娅",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「tania」在此处意为：塔尼娅。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-15",
    "title": {
      "es": "España pierde su quinta final del Mundial sub-17: Italia conquista el título",
      "en": "Spain loses its fifth final of the U-17 World Cup: Italy wins the title",
      "cn": "04. 西班牙队第五次输掉U-17世界杯决赛：意大利队夺冠"
    },
    "intro": "进球后，西班牙足球队再次濒临失去展示柜上唯一一座奖杯的边缘",
    "sentences": [
      {
        "id": 1,
        "es": "La selección española de fútbol volvió a quedarse a las puertas del único trofeo que falta en sus vitrinas tras los goles de Jacopo Landi, Diego Perillo y Tomasso Casagrande.",
        "en": "The Spanish soccer team once again fell short of the only trophy missing from its showcases after the goals of Jacopo Landi, Diego Perillo and Tomasso Casagrande.",
        "cn": "继雅科波·兰迪、迭戈·佩里洛和托马索·卡萨格兰德的进球后，西班牙足球队再次与展示中唯一缺失的奖杯失之交臂。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "España pierde su quinta final del Mundial sub-17: Italia conquista el título",
        "en": "Spain loses its fifth final of the U-17 World Cup: Italy wins the title",
        "cn": "西班牙队第五次输掉U-17世界杯决赛：意大利队夺冠",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "españa",
        "pos": "voc.",
        "cn": "西班牙",
        "en": "Spain",
        "example": "La selección española de fútbol volvió a quedarse a las puertas del único trofeo que falta en sus vitrinas tras los goles de Jacopo Landi, Diego Perillo y Tomasso Casagrande.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "pierde",
        "pos": "voc.",
        "cn": "失去",
        "en": "lose",
        "example": "España pierde su quinta final del Mundial sub-17: Italia conquista el título",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-15",
    "title": {
      "es": "Festival de goles del Real Madrid ante Osasuna para seguir vivo en la pelea por LaLiga",
      "en": "Festival of Real Madrid goals against Osasuna to stay alive in the fight for LaLiga",
      "cn": "05. 皇家马德里队对阵奥萨苏纳队的进球让他们在西甲联赛中保持活力"
    },
    "intro": "何塞·穆里尼奥的球队淘汰了罗希略斯队（5-0），尤其是在面对p的下半场非常有效的情况下",
    "sentences": [
      {
        "id": 1,
        "es": "Los de José Mourinho borraron a los rojillos (5-0), sobre todo en una segunda parte de muchísima efectividad de cara a puerta, para volver a sumar tres puntos en el campeonato doméstico.",
        "en": "José Mourinho's men eliminated the rojillos (5-0), especially in a very effective second half in front of goal, to once again add three points in the domestic championship.",
        "cn": "何塞·穆里尼奥的球队以 5-0 击败了罗希略斯队，尤其是下半场在球门前的高效表现，再次在国内联赛中加分三分。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Festival de goles del Real Madrid ante Osasuna para seguir vivo en la pelea por LaLiga",
        "en": "Festival of Real Madrid goals against Osasuna to stay alive in the fight for LaLiga",
        "cn": "皇家马德里队对阵奥萨苏纳队的进球让他们在西甲联赛中保持活力",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "festival",
        "pos": "voc.",
        "cn": "节日",
        "en": "festival",
        "example": "Los de José Mourinho borraron a los rojillos (5-0), sobre todo en una segunda parte de muchísima efectividad de cara a puerta, para volver a sumar tres puntos en el campeonato doméstico.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "goles",
        "pos": "voc.",
        "cn": "目标",
        "en": "goals",
        "example": "Festival de goles del Real Madrid ante Osasuna para seguir vivo en la pelea por LaLiga",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「festival」在文中的表达",
      "detail": "「festival」在本文语境下表示“节日”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「festival」在文中的中文含义是？",
      "options": [
        "A. 节日",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「festival」在此处意为：节日。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-15",
    "title": {
      "es": "El Atlético no pasa del empate ante un combativo Valencia y vuelve a tropezar en Liga",
      "en": "Atlético does not go beyond a draw against a combative Valencia and stumbles again in the League",
      "cn": "06. 马竞仅与斗志旺盛的瓦伦西亚战成平局，联赛中再次失利"
    },
    "intro": "红白队本周日在大都会球场以2-2战平切队。",
    "sentences": [
      {
        "id": 1,
        "es": "El conjunto rojiblanco empató por 2-2 ante el conjunto che este domingo en el Metropolitano.",
        "en": "The red and white team drew 2-2 against the Che team this Sunday at the Metropolitano.",
        "cn": "红白队本周日在大都会球场以2-2战平切队。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Atlético no pasa del empate ante un combativo Valencia y vuelve a tropezar en Liga",
        "en": "Atlético does not go beyond a draw against a combative Valencia and stumbles again in the League",
        "cn": "马竞仅与斗志旺盛的瓦伦西亚战成平局，联赛中再次失利",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "atlético",
        "pos": "voc.",
        "cn": "运动的",
        "en": "athletic",
        "example": "El conjunto rojiblanco empató por 2-2 ante el conjunto che este domingo en el Metropolitano.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "empate",
        "pos": "voc.",
        "cn": "画",
        "en": "draw",
        "example": "El Atlético no pasa del empate ante un combativo Valencia y vuelve a tropezar en Liga",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「atlético」在文中的表达",
      "detail": "「atlético」在本文语境下表示“运动的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「atlético」在文中的中文含义是？",
      "options": [
        "A. 运动的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「atlético」在此处意为：运动的。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-15",
    "title": {
      "es": "Los Premios Nacionales de Cultura reconocen y aplauden a la compositora fallecida en el tren de Urda, Marisa Manchado",
      "en": "The National Culture Awards recognize and applaud the composer who died on the Urda train, Marisa Manchado",
      "cn": "07. 国家文化奖表彰并赞扬在乌尔达火车上去世的作曲家玛丽莎·曼查多"
    },
    "intro": "国王们颁发了 60 个奖项，其中包括作家曼努埃尔·里瓦斯 (Manuel Rivas)、哲学家雷梅迪奥斯·扎夫拉 (Remedios Zafra)、主持人乔尔 (Jor)",
    "sentences": [
      {
        "id": 1,
        "es": "Los reyes han dado 60 galardones, entre ellos al escritor Manuel Rivas, a la filósofa Remedios Zafra, al presentador Jordi Hurtado y a la periodista deportiva Paloma del Río.",
        "en": "The kings have given 60 awards, including the writer Manuel Rivas, the philosopher Remedios Zafra, the presenter Jordi Hurtado and the sports journalist Paloma del Río.",
        "cn": "国王们颁发了 60 个奖项，其中包括作家曼努埃尔·里瓦斯、哲学家雷梅迪奥斯·扎夫拉、主持人乔迪·乌尔塔多和体育记者帕洛玛·德尔·里奥。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los Premios Nacionales de Cultura reconocen y aplauden a la compositora fallecida en el tren de Urda, Marisa Manchado",
        "en": "The National Culture Awards recognize and applaud the composer who died on the Urda train, Marisa Manchado",
        "cn": "国家文化奖表彰并赞扬在乌尔达火车上去世的作曲家玛丽莎·曼查多",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "premios",
        "pos": "voc.",
        "cn": "奖项",
        "en": "awards",
        "example": "Los reyes han dado 60 galardones, entre ellos al escritor Manuel Rivas, a la filósofa Remedios Zafra, al presentador Jordi Hurtado y a la periodista deportiva Paloma del Río.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "nacionales",
        "pos": "voc.",
        "cn": "国家的",
        "en": "national",
        "example": "Los Premios Nacionales de Cultura reconocen y aplauden a la compositora fallecida en el tren de Urda, Marisa Manchado",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「premios」在文中的表达",
      "detail": "「premios」在本文语境下表示“奖项”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「premios」在文中的中文含义是？",
      "options": [
        "A. 奖项",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「premios」在此处意为：奖项。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-15",
    "title": {
      "es": "Inés Fernández-Ordóñez, directora de la RAE: \"No me dejaré presionar por ser la primera mujer, pero sé que me examinarán con lupa\"",
      "en": "Inés Fernández-Ordóñez, director of the RAE: \"I will not let myself be pressured to be the first woman, but I know that they will examine me closely\"",
      "cn": "08. RAE 主任伊内斯·费尔南德斯-奥尔多涅斯 (Inés Fernández-Ordóñez)：“我不会让自己承受成为第一位女性的压力，但我知道他们会仔细检查我”"
    },
    "intro": "语言教授，嫁给了一位外科医生，两个女儿的母亲，方言、植物和小说爱好者",
    "sentences": [
      {
        "id": 1,
        "es": "Catedrática de Lengua, casada con un cirujano, madre de dos hijas, amante de los dialectos, de las plantas y de la novela.",
        "en": "Professor of Language, married to a surgeon, mother of two daughters, lover of dialects, plants and novels.",
        "cn": "语言教授，嫁给了一位外科医生，两个女儿的母亲，方言、植物和小说的爱好者。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Así es la responsable de la alta institución.",
        "en": "This is the person in charge of the high institution.",
        "cn": "这是高等学府的负责人。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "fernández",
        "pos": "voc.",
        "cn": "费尔南德斯",
        "en": "fernandez",
        "example": "Catedrática de Lengua, casada con un cirujano, madre de dos hijas, amante de los dialectos, de las plantas y de la novela.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "ordóñez",
        "pos": "voc.",
        "cn": "奥尔多涅斯",
        "en": "ordóñez",
        "example": "Así es la responsable de la alta institución.",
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
    "date": "2026-12-15",
    "title": {
      "es": "La Audiencia condena a 12 años de cárcel al exministro Jorge Fernández Díaz y a su ex número dos en Interior por la Kitchen",
      "en": "The Court sentences former Minister Jorge Fernández Díaz and his former number two in the Interior to 12 years in prison for the Kitchen",
      "cn": "09. 法院因厨房罪判处前部长豪尔赫·费尔南德斯·迪亚斯和他的前内政二号人物 12 年监禁"
    },
    "intro": "法院将发现和泄露秘密罪归咎于拉霍伊的前内政部长，他是",
    "sentences": [
      {
        "id": 1,
        "es": "El tribunal atribuye al exministro del Interior de Rajoy delitos de descubrimiento y revelación de secretos, uno de encubrimiento y otro de malversación.",
        "en": "The court attributes crimes of discovery and disclosure of secrets to Rajoy's former Minister of the Interior, one of concealment and another of embezzlement.",
        "cn": "法院将拉霍伊的前内政部长认定为发现和泄露秘密罪，其中一项是隐瞒罪，另一项是贪污罪。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "La Audiencia condena a 12 años de cárcel al exministro Jorge Fernández Díaz y a su ex número dos en Interior por la Kitchen",
        "en": "The Court sentences former Minister Jorge Fernández Díaz and his former number two in the Interior to 12 years in prison for the Kitchen",
        "cn": "法院因厨房罪判处前部长豪尔赫·费尔南德斯·迪亚斯和他的前内政二号人物 12 年监禁",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "audiencia",
        "pos": "voc.",
        "cn": "观众",
        "en": "audience",
        "example": "El tribunal atribuye al exministro del Interior de Rajoy delitos de descubrimiento y revelación de secretos, uno de encubrimiento y otro de malversación.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "condena",
        "pos": "voc.",
        "cn": "定罪",
        "en": "conviction",
        "example": "La Audiencia condena a 12 años de cárcel al exministro Jorge Fernández Díaz y a su ex número dos en Interior por la Kitchen",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「audiencia」在文中的表达",
      "detail": "「audiencia」在本文语境下表示“观众”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「audiencia」在文中的中文含义是？",
      "options": [
        "A. 观众",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「audiencia」在此处意为：观众。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-15",
    "title": {
      "es": "El ciberataque a Redsys afecta a medio millón de tarjetas: cómo saber si la tuya está en riesgo",
      "en": "The cyberattack on Redsys affects half a million cards: how to know if yours is at risk",
      "cn": "10. Redsys 上的网络攻击影响了 50 万张卡：如何知道您的卡是否面临风险"
    },
    "intro": "Redsys 已启动所有行动协议，并加强了其监控、预防和检测系统。",
    "sentences": [
      {
        "id": 1,
        "es": "Redsys ha activado todos los protocolos de actuación y ha reforzado sus sistemas de monitorización, prevención y detección.",
        "en": "Redsys has activated all action protocols and has reinforced its monitoring, prevention and detection systems.",
        "cn": "Redsys 已启动所有行动协议，并加强了其监控、预防和检测系统。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "El ciberataque a Redsys afecta a medio millón de tarjetas: cómo saber si la tuya está en riesgo",
        "en": "The cyberattack on Redsys affects half a million cards: how to know if yours is at risk",
        "cn": "Redsys 上的网络攻击影响了 50 万张卡：如何知道您的卡是否面临风险",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "ciberataque",
        "pos": "voc.",
        "cn": "网络攻击",
        "en": "cyber attack",
        "example": "Redsys ha activado todos los protocolos de actuación y ha reforzado sus sistemas de monitorización, prevención y detección.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "redsys",
        "pos": "voc.",
        "cn": "红系统",
        "en": "redsys",
        "example": "El ciberataque a Redsys afecta a medio millón de tarjetas: cómo saber si la tuya está en riesgo",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「ciberataque」在文中的表达",
      "detail": "「ciberataque」在本文语境下表示“网络攻击”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「ciberataque」在文中的中文含义是？",
      "options": [
        "A. 网络攻击",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「ciberataque」在此处意为：网络攻击。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
