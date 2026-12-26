// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-26",
    "title": {
      "es": "Tu horóscopo diario: sábado 26 de diciembre de 2026",
      "en": "Your daily horoscope: Saturday, December 26, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 26 日星期六"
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
        "es": "Tu horóscopo diario: sábado 26 de diciembre de 2026",
        "en": "Your daily horoscope: Saturday, December 26, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 26 日星期六",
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
        "example": "Tu horóscopo diario: sábado 26 de diciembre de 2026",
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
    "date": "2026-12-26",
    "title": {
      "es": "El discurso de Catalina de Gales en la misa de villancicos: \"El mejor regalo que podemos ofrecer a otra persona es estar ahí\"",
      "en": "Catherine of Wales's speech at the carol mass: \"The best gift we can offer another person is to be there\"",
      "cn": "02. 威尔士的凯瑟琳在颂歌弥撒中的讲话：“我们能为他人提供的最好礼物就是亲临现场”"
    },
    "intro": "威尔士的凯瑟琳在颂歌弥撒中的讲话：“我们可以给予他人的最好礼物就是成为",
    "sentences": [
      {
        "id": 1,
        "es": "El discurso de Catalina de Gales en la misa de villancicos: \"El mejor regalo que podemos ofrecer a otra persona es estar ahí\".",
        "en": "Catherine of Wales's speech at the carol mass: \"The best gift we can offer another person is to be there.\"",
        "cn": "威尔士的凯瑟琳在颂歌弥撒中的讲话：“我们能为另一个人提供的最好的礼物就是在那里。”",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "El discurso de Catalina de Gales en la misa de villancicos: \"El mejor regalo que podemos ofrecer a otra persona es estar ahí\"",
        "en": "Catherine of Wales's speech at the carol mass: \"The best gift we can offer another person is to be there\"",
        "cn": "威尔士的凯瑟琳在颂歌弥撒中的讲话：“我们能为他人提供的最好礼物就是亲临现场”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "discurso",
        "pos": "voc.",
        "cn": "演讲",
        "en": "speech",
        "example": "El discurso de Catalina de Gales en la misa de villancicos: \"El mejor regalo que podemos ofrecer a otra persona es estar ahí\".",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "catalina",
        "pos": "voc.",
        "cn": "凯瑟琳",
        "en": "Catherine",
        "example": "El discurso de Catalina de Gales en la misa de villancicos: \"El mejor regalo que podemos ofrecer a otra persona es estar ahí\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「discurso」在文中的表达",
      "detail": "「discurso」在本文语境下表示“演讲”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「discurso」在文中的中文含义是？",
      "options": [
        "A. 演讲",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「discurso」在此处意为：演讲。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-26",
    "title": {
      "es": "Así han celebrado la Nochebuena famosas como María Pombo, Aitana, Paz Padilla, Laura Escanes y Bárbara Rey",
      "en": "This is how famous people like María Pombo, Aitana, Paz Padilla, Laura Escanes and Bárbara Rey have celebrated Christmas Eve",
      "cn": "03. María Pombo、Aitana、Paz Padilla、Laura Escanes 和 Bárbara Rey 等名人就是这样庆祝平安夜的"
    },
    "intro": "María Pombo、Aitana、Paz Padilla、Laura Escanes 和 Bárbara Rey 等名人就是这样庆祝平安夜的",
    "sentences": [
      {
        "id": 1,
        "es": "Así han celebrado la Nochebuena famosas como María Pombo, Aitana, Paz Padilla, Laura Escanes y Bárbara Rey.",
        "en": "This is how famous people like María Pombo, Aitana, Paz Padilla, Laura Escanes and Bárbara Rey have celebrated Christmas Eve.",
        "cn": "María Pombo、Aitana、Paz Padilla、Laura Escanes 和 Bárbara Rey 等名人就是这样庆祝平安夜的。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Así han celebrado la Nochebuena famosas como María Pombo, Aitana, Paz Padilla, Laura Escanes y Bárbara Rey",
        "en": "This is how famous people like María Pombo, Aitana, Paz Padilla, Laura Escanes and Bárbara Rey have celebrated Christmas Eve",
        "cn": "María Pombo、Aitana、Paz Padilla、Laura Escanes 和 Bárbara Rey 等名人就是这样庆祝平安夜的",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "celebrado",
        "pos": "voc.",
        "cn": "著名",
        "en": "celebrated",
        "example": "Así han celebrado la Nochebuena famosas como María Pombo, Aitana, Paz Padilla, Laura Escanes y Bárbara Rey.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "nochebuena",
        "pos": "voc.",
        "cn": "圣诞节前夕",
        "en": "Christmas Eve",
        "example": "Así han celebrado la Nochebuena famosas como María Pombo, Aitana, Paz Padilla, Laura Escanes y Bárbara Rey",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「celebrado」在文中的表达",
      "detail": "「celebrado」在本文语境下表示“著名”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「celebrado」在文中的中文含义是？",
      "options": [
        "A. 著名",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「celebrado」在此处意为：著名。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-26",
    "title": {
      "es": "Quincy Promes, exjugador del Sevilla, condenado a ocho años de cárcel por tráfico de drogas y agresión con arma blanca",
      "en": "Quincy Promes, former Sevilla player, sentenced to eight years in prison for drug trafficking and assault with a knife",
      "cn": "04. 前塞维利亚球员昆西·普罗梅斯因贩毒和持刀袭击被判入狱八年"
    },
    "intro": "这位前足球运动员于 2025 年被捕，并在几年没有出现在荷兰司法机构面前后被引渡到荷兰。",
    "sentences": [
      {
        "id": 1,
        "es": "El exfutbolista fue detenido en 2025 y extraditado a Países Bajos tras varios años sin comparecer ante la justicia neerlandesa.",
        "en": "The former footballer was arrested in 2025 and extradited to the Netherlands after several years without appearing before Dutch justice.",
        "cn": "这位前足球运动员于 2025 年被捕，并在几年没有出现在荷兰司法机构面前后被引渡到荷兰。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Quincy Promes, exjugador del Sevilla, condenado a ocho años de cárcel por tráfico de drogas y agresión con arma blanca",
        "en": "Quincy Promes, former Sevilla player, sentenced to eight years in prison for drug trafficking and assault with a knife",
        "cn": "前塞维利亚球员昆西·普罗梅斯因贩毒和持刀袭击被判入狱八年",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "quincy",
        "pos": "voc.",
        "cn": "昆西",
        "en": "quincy",
        "example": "El exfutbolista fue detenido en 2025 y extraditado a Países Bajos tras varios años sin comparecer ante la justicia neerlandesa.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "promes",
        "pos": "voc.",
        "cn": "承诺",
        "en": "promises",
        "example": "Quincy Promes, exjugador del Sevilla, condenado a ocho años de cárcel por tráfico de drogas y agresión con arma blanca",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「quincy」在文中的表达",
      "detail": "「quincy」在本文语境下表示“昆西”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「quincy」在文中的中文含义是？",
      "options": [
        "A. 昆西",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「quincy」在此处意为：昆西。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-26",
    "title": {
      "es": "Sale a la luz un detalle clave del caso Freire: no hay grabaciones ni registros de acceso en las cámaras de seguridad",
      "en": "A key detail of the Freire case comes to light: there are no recordings or access logs in the security cameras",
      "cn": "05. 弗莱雷案的一个关键细节曝光：安全摄像头中没有录音或访问记录"
    },
    "intro": "此外，前自行车手的辩方已对被告的监禁提出上诉，认为这是“最后的措施”。",
    "sentences": [
      {
        "id": 1,
        "es": "Además, la defensa del exciclista ha recurrido el ingreso del acusado a prisión por considerarla \"la última de las medidas posibles a adoptar, no la primera\".",
        "en": "Furthermore, the former cyclist's defense has appealed against the defendant's imprisonment, considering it \"the last of the possible measures to be adopted, not the first.\"",
        "cn": "此外，前自行车手的辩方已对被告的监禁提出上诉，认为这是“最后一个可能采取的措施，而不是第一个”。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Sale a la luz un detalle clave del caso Freire: no hay grabaciones ni registros de acceso en las cámaras de seguridad",
        "en": "A key detail of the Freire case comes to light: there are no recordings or access logs in the security cameras",
        "cn": "弗莱雷案的一个关键细节曝光：安全摄像头中没有录音或访问日志",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "detalle",
        "pos": "voc.",
        "cn": "细节",
        "en": "detail",
        "example": "Además, la defensa del exciclista ha recurrido el ingreso del acusado a prisión por considerarla \"la última de las medidas posibles a adoptar, no la primera\".",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "clave",
        "pos": "voc.",
        "cn": "线索",
        "en": "clue",
        "example": "Sale a la luz un detalle clave del caso Freire: no hay grabaciones ni registros de acceso en las cámaras de seguridad",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「detalle」在文中的表达",
      "detail": "「detalle」在本文语境下表示“细节”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「detalle」在文中的中文含义是？",
      "options": [
        "A. 细节",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「detalle」在此处意为：细节。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-26",
    "title": {
      "es": "Jana Maradona, hija de Diego Armando, sobre las condenas del juicio: \"Faltan personas, mi papá tendría que estar aquí\"",
      "en": "Jana Maradona, daughter of Diego Armando, on the convictions of the trial: \"People are missing, my father should be here\"",
      "cn": "06. 迭戈·阿曼多的女儿贾娜·马拉多纳谈及审判定罪：“人们失踪了，我父亲应该在这里”"
    },
    "intro": "阿根廷球星死亡案的审判于周二做出了判决，人们普遍对阿根廷球星的死亡表示满意。",
    "sentences": [
      {
        "id": 1,
        "es": "El juicio sobre la muerte del astro argentino conoció su veredicto este martes entre la satisfacción generalizada por las condenas.",
        "en": "The trial on the death of the Argentine star reached its verdict this Tuesday amid widespread satisfaction with the convictions.",
        "cn": "对这位阿根廷球星死亡的审判于周二做出了判决，人们对定罪普遍感到满意。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Jana Maradona, hija de Diego Armando, sobre las condenas del juicio: \"Faltan personas, mi papá tendría que estar aquí\"",
        "en": "Jana Maradona, daughter of Diego Armando, on the convictions of the trial: \"People are missing, my father should be here\"",
        "cn": "迭戈·阿曼多的女儿贾娜·马拉多纳谈及审判定罪：“人们失踪了，我父亲应该在这里”",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "maradona",
        "pos": "voc.",
        "cn": "马拉多纳",
        "en": "maradona",
        "example": "El juicio sobre la muerte del astro argentino conoció su veredicto este martes entre la satisfacción generalizada por las condenas.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "diego",
        "pos": "voc.",
        "cn": "迭戈",
        "en": "diego",
        "example": "Jana Maradona, hija de Diego Armando, sobre las condenas del juicio: \"Faltan personas, mi papá tendría que estar aquí\"",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「maradona」在文中的表达",
      "detail": "「maradona」在本文语境下表示“马拉多纳”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「maradona」在文中的中文含义是？",
      "options": [
        "A. 马拉多纳",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「maradona」在此处意为：马拉多纳。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-26",
    "title": {
      "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
      "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'",
      "cn": "07. 爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬"
    },
    "intro": "爱尔兰卫兵用令人难忘的《黄金三镖客》音乐向克林特·伊斯特伍德致敬",
    "sentences": [
      {
        "id": 1,
        "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'.",
        "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'.",
        "cn": "爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
        "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'",
        "cn": "爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "irish",
        "pos": "voc.",
        "cn": "爱尔兰语的",
        "en": "irish",
        "example": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "guards",
        "pos": "voc.",
        "cn": "守卫",
        "en": "guards",
        "example": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「irish」在文中的表达",
      "detail": "「irish」在本文语境下表示“爱尔兰语的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「irish」在文中的中文含义是？",
      "options": [
        "A. 爱尔兰语的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「irish」在此处意为：爱尔兰语的。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-26",
    "title": {
      "es": "Lo mejor de la cultura pop en 2026 para Motel Margot",
      "en": "The best of pop culture in 2026 for Motel Margot",
      "cn": "08. 玛戈特汽车旅馆 2026 年最佳流行文化"
    },
    "intro": "在他对小说的探索中，美国、西方、行星……通过海明威的第一部伟大作品《嘉年华》",
    "sentences": [
      {
        "id": 1,
        "es": "En su búsqueda de la novela, americana, occidental, planetaria.",
        "en": "In his search for the novel, American, Western, planetary.",
        "cn": "在他寻找小说时，美国的、西方的、行星的。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "a través de Fiesta, la primera gran obra del Hemingway.",
        "en": "through Fiesta, Hemingway's first great work.",
        "cn": "通过海明威的第一部伟大作品《嘉年华》。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "mejor",
        "pos": "voc.",
        "cn": "更好的",
        "en": "better",
        "example": "En su búsqueda de la novela, americana, occidental, planetaria.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "cultura",
        "pos": "voc.",
        "cn": "文化",
        "en": "culture",
        "example": "a través de Fiesta, la primera gran obra del Hemingway.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-26",
    "title": {
      "es": "El PP califica de \"reconfortante\" el discurso de Navidad del Rey mientras Frente Amplio felicita a \"Steven Spielberg por la dirección\"",
      "en": "The PP describes the King's Christmas speech as \"comforting\" while Frente Amplio congratulates \"Steven Spielberg for his direction\"",
      "cn": "09. 人民党将国王的圣诞演讲描述为“令人欣慰”，而阵线则祝贺“史蒂文·斯皮尔伯格的指导”"
    },
    "intro": "国王的讲话是在与各政党就最终方案进行磋商前三天发表的。",
    "sentences": [
      {
        "id": 1,
        "es": "El discurso del monarca se produce a tan solo tres días de las consultas con los partidos políticos de cara a la eventual investidura del líder del PP, Alberto Núñez Feijóo, como nuevo presidente del Gobierno.",
        "en": "The monarch's speech takes place just three days before the consultations with the political parties regarding the eventual investiture of the leader of the PP, Alberto Núñez Feijóo, as the new President of the Government.",
        "cn": "国王发表讲话的三天前，我们将与各政党就最终任命人民党领导人阿尔贝托·努涅斯·费霍 (Alberto Núñez Feijóo) 担任新政府主席事宜进行磋商。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El PP califica de \"reconfortante\" el discurso de Navidad del Rey mientras Frente Amplio felicita a \"Steven Spielberg por la dirección\"",
        "en": "The PP describes the King's Christmas speech as \"comforting\" while Frente Amplio congratulates \"Steven Spielberg for his direction\"",
        "cn": "人民党将国王的圣诞演讲描述为“令人欣慰”，而阵线则祝贺“史蒂文·斯皮尔伯格的指导”",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "califica",
        "pos": "voc.",
        "cn": "有资格",
        "en": "qualify",
        "example": "El discurso del monarca se produce a tan solo tres días de las consultas con los partidos políticos de cara a la eventual investidura del líder del PP, Alberto Núñez Feijóo, como nuevo presidente del Gobierno.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "reconfortante",
        "pos": "voc.",
        "cn": "安慰的",
        "en": "comforting",
        "example": "El PP califica de \"reconfortante\" el discurso de Navidad del Rey mientras Frente Amplio felicita a \"Steven Spielberg por la dirección\"",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「califica」在文中的表达",
      "detail": "「califica」在本文语境下表示“有资格”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「califica」在文中的中文含义是？",
      "options": [
        "A. 有资格",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「califica」在此处意为：有资格。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-26",
    "title": {
      "es": "Las diez frases clave del discurso de Navidad de Felipe VI",
      "en": "The ten key phrases from Felipe VI's Christmas speech",
      "cn": "10. 费利佩六世圣诞演讲中的十个关键词"
    },
    "intro": "国王同时记得阿达穆斯和乌尔达的事故，以及休达的危机和森林火灾",
    "sentences": [
      {
        "id": 1,
        "es": "El Rey recuerda a los accidentes de Adamuz y Urda, así como la crisis de Ceuta y los incendios forestales, a la par que pide que en la nueva legislatura prevalezcan \"el respeto y la concordia\".",
        "en": "The King remembers the accidents in Adamuz and Urda, as well as the crisis in Ceuta and the forest fires, while asking that \"respect and harmony\" prevail in the new legislature.",
        "cn": "国王记得阿达穆兹和乌尔达的事故，以及休达的危机和森林火灾，同时要求新立法机构盛行“尊重与和谐”。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Las diez frases clave del discurso de Navidad de Felipe VI",
        "en": "The ten key phrases from Felipe VI's Christmas speech",
        "cn": "费利佩六世圣诞演讲中的十个关键词",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "frases",
        "pos": "voc.",
        "cn": "短语",
        "en": "phrases",
        "example": "El Rey recuerda a los accidentes de Adamuz y Urda, así como la crisis de Ceuta y los incendios forestales, a la par que pide que en la nueva legislatura prevalezcan \"el respeto y la concordia\".",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "clave",
        "pos": "voc.",
        "cn": "线索",
        "en": "clue",
        "example": "Las diez frases clave del discurso de Navidad de Felipe VI",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「frases」在文中的表达",
      "detail": "「frases」在本文语境下表示“短语”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「frases」在文中的中文含义是？",
      "options": [
        "A. 短语",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「frases」在此处意为：短语。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
