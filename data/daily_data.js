// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-21",
    "title": {
      "es": "Tu horóscopo diario: lunes 21 de diciembre de 2026",
      "en": "Your daily horoscope: Monday, December 21, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 21 日星期一"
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
        "es": "Tu horóscopo diario: lunes 21 de diciembre de 2026",
        "en": "Your daily horoscope: Monday, December 21, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 21 日星期一",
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
        "example": "Tu horóscopo diario: lunes 21 de diciembre de 2026",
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
    "date": "2026-12-21",
    "title": {
      "es": "Melissa Jiménez, \"muy feliz\", habla con orgullo de Fernando Alonso como padre primerizo: \"Toca disfrutar de los cuatro\"",
      "en": "Melissa Jiménez, \"very happy\", speaks with pride about Fernando Alonso as a first-time father: \"It's time to enjoy the four of them\"",
      "cn": "02. 梅丽莎·希门尼斯“非常高兴”，自豪地谈到费尔南多·阿隆索作为第一次父亲：“是时候享受他们四个人的时光了”"
    },
    "intro": "“我们非常高兴，”这位记者谈到她与这位运动员组建的家庭时说道。",
    "sentences": [
      {
        "id": 1,
        "es": "\"Estamos muy felices\", asegura la periodista sobre la familia que ha formado junto al deportista.",
        "en": "\"We are very happy,\" says the journalist about the family she has formed with the athlete.",
        "cn": "“我们非常高兴，”这位记者谈到她与这位运动员组建的家庭时说道。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Melissa Jiménez, \"muy feliz\", habla con orgullo de Fernando Alonso como padre primerizo: \"Toca disfrutar de los cuatro\"",
        "en": "Melissa Jiménez, \"very happy\", speaks with pride about Fernando Alonso as a first-time father: \"It's time to enjoy the four of them\"",
        "cn": "梅丽莎·希门尼斯“非常高兴”，自豪地谈到费尔南多·阿隆索作为第一次父亲：“是时候享受他们四个人的时光了”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "melissa",
        "pos": "voc.",
        "cn": "梅丽莎",
        "en": "melissa",
        "example": "\"Estamos muy felices\", asegura la periodista sobre la familia que ha formado junto al deportista.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "jiménez",
        "pos": "voc.",
        "cn": "希门尼斯",
        "en": "jimenez",
        "example": "Melissa Jiménez, \"muy feliz\", habla con orgullo de Fernando Alonso como padre primerizo: \"Toca disfrutar de los cuatro\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「melissa」在文中的表达",
      "detail": "「melissa」在本文语境下表示“梅丽莎”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「melissa」在文中的中文含义是？",
      "options": [
        "A. 梅丽莎",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「melissa」在此处意为：梅丽莎。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-21",
    "title": {
      "es": "Carlos Areces, tras trabajar con Georgina Rodríguez: \"Con la plebe se juntó poco\"",
      "en": "Carlos Areces, after working with Georgina Rodríguez: \"He had little contact with the masses\"",
      "cn": "03. 卡洛斯·阿雷塞斯在与乔治娜·罗德里格斯合作后表示：“他与群众接触很少”"
    },
    "intro": "最近，《LOL：如果你笑了，你就输了》第三季让他们走到了一起。",
    "sentences": [
      {
        "id": 1,
        "es": "La tercera temporada de 'LOL: Si te ríes, pierdes' les ha juntado recientemente.",
        "en": "The third season of 'LOL: If you laugh, you lose' has recently brought them together.",
        "cn": "最近，《LOL：如果你笑了，你就输了》第三季让他们走到了一起。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Carlos Areces, tras trabajar con Georgina Rodríguez: \"Con la plebe se juntó poco\"",
        "en": "Carlos Areces, after working with Georgina Rodríguez: \"He had little contact with the masses\"",
        "cn": "卡洛斯·阿雷塞斯在与乔治娜·罗德里格斯合作后表示：“他与群众接触很少”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "carlos",
        "pos": "voc.",
        "cn": "卡洛斯",
        "en": "Carlos",
        "example": "La tercera temporada de 'LOL: Si te ríes, pierdes' les ha juntado recientemente.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "areces",
        "pos": "voc.",
        "cn": "阿雷塞斯",
        "en": "areces",
        "example": "Carlos Areces, tras trabajar con Georgina Rodríguez: \"Con la plebe se juntó poco\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-21",
    "title": {
      "es": "El Atleti vence al Celta con goles de Llorente y Hancko y sale de su crisis en Liga",
      "en": "Atleti beats Celta with goals from Llorente and Hancko and emerges from its crisis in the League",
      "cn": "04. 马竞凭借略伦特和汉科的进球击败塞尔塔，摆脱联赛危机"
    },
    "intro": "凭借略伦特和汉科的进球，科尔科内罗斯队以 0-2 击败加利西亚队。",
    "sentences": [
      {
        "id": 1,
        "es": "Los colchoneros vencieron al conjunto gallego por 0-2, tras los tantos de Llorente y Hancko.",
        "en": "The colchoneros beat the Galician team 0-2, after goals from Llorente and Hancko.",
        "cn": "凭借略伦特和汉科的进球，科尔科内罗斯队以 0-2 击败加利西亚队。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Atleti vence al Celta con goles de Llorente y Hancko y sale de su crisis en Liga",
        "en": "Atleti beats Celta with goals from Llorente and Hancko and emerges from its crisis in the League",
        "cn": "马竞凭借略伦特和汉科的进球击败塞尔塔，摆脱联赛危机",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "atleti",
        "pos": "voc.",
        "cn": "运动员",
        "en": "athlete",
        "example": "Los colchoneros vencieron al conjunto gallego por 0-2, tras los tantos de Llorente y Hancko.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "vence",
        "pos": "voc.",
        "cn": "过期",
        "en": "expires",
        "example": "El Atleti vence al Celta con goles de Llorente y Hancko y sale de su crisis en Liga",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「atleti」在文中的表达",
      "detail": "「atleti」在本文语境下表示“运动员”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「atleti」在文中的中文含义是？",
      "options": [
        "A. 运动员",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「atleti」在此处意为：运动员。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-21",
    "title": {
      "es": "El Real Madrid golea al Dépor con un Mbappé demoledor y acaba el año a 8 puntos del Barça en Liga",
      "en": "Real Madrid thrashes Dépor with a devastating Mbappé and ends the year 8 points behind Barça in the League",
      "cn": "05. 皇马凭借毁灭性的姆巴佩大胜德波尔，赛季结束时联赛积分落后巴萨 8 分"
    },
    "intro": "在姆巴佩的梅开二度和贝林厄姆的进球后，白色俱乐部以0-3击败加利西亚队。",
    "sentences": [
      {
        "id": 1,
        "es": "El club blanco venció al equipo gallego por 0-3, tras el doblete de Mbappé y el tanto de Bellingham.",
        "en": "The white club beat the Galician team 0-3, after Mbappé's double and Bellingham's goal.",
        "cn": "在姆巴佩的梅开二度和贝林厄姆的进球后，白色俱乐部以0-3击败加利西亚队。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Real Madrid golea al Dépor con un Mbappé demoledor y acaba el año a 8 puntos del Barça en Liga",
        "en": "Real Madrid thrashes Dépor with a devastating Mbappé and ends the year 8 points behind Barça in the League",
        "cn": "皇马凭借毁灭性的姆巴佩大胜德波尔，赛季结束时联赛积分落后巴萨 8 分",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "madrid",
        "pos": "voc.",
        "cn": "马德里",
        "en": "Madrid",
        "example": "El club blanco venció al equipo gallego por 0-3, tras el doblete de Mbappé y el tanto de Bellingham.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "golea",
        "pos": "voc.",
        "cn": "戈莱亚",
        "en": "golea",
        "example": "El Real Madrid golea al Dépor con un Mbappé demoledor y acaba el año a 8 puntos del Barça en Liga",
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
    "date": "2026-12-21",
    "title": {
      "es": "Marcos Llorente, sobre los pitos de la afición del Celta: \"Supongo que serían gente de izquierdas\"",
      "en": "Marcos Llorente, on the whistles of the Celta fans: \"I suppose they would be left-wing people\"",
      "cn": "06. 马科斯·略伦特在塞尔塔球迷的口哨声中说道：“我想他们会是左翼人士”"
    },
    "intro": "在马竞战胜塞尔塔（0-2）后，这位红白边后卫出现在混合区。",
    "sentences": [
      {
        "id": 1,
        "es": "El lateral rojiblanco compareció en zona mixta tras el triunfo del Atleti ante el Celta (0-2).",
        "en": "The red-and-white full-back appeared in the mixed zone after Atleti's victory against Celta (0-2).",
        "cn": "在马竞战胜塞尔塔（0-2）后，这位红白边后卫出现在混合区。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Marcos Llorente, sobre los pitos de la afición del Celta: \"Supongo que serían gente de izquierdas\"",
        "en": "Marcos Llorente, on the whistles of the Celta fans: \"I suppose they would be left-wing people\"",
        "cn": "马科斯·略伦特在塞尔塔球迷的口哨声中说道：“我想他们会是左翼人士”",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "marcos",
        "pos": "voc.",
        "cn": "框架",
        "en": "frames",
        "example": "El lateral rojiblanco compareció en zona mixta tras el triunfo del Atleti ante el Celta (0-2).",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "llorente",
        "pos": "voc.",
        "cn": "哭",
        "en": "crying",
        "example": "Marcos Llorente, sobre los pitos de la afición del Celta: \"Supongo que serían gente de izquierdas\"",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「marcos」在文中的表达",
      "detail": "「marcos」在本文语境下表示“框架”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「marcos」在文中的中文含义是？",
      "options": [
        "A. 框架",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「marcos」在此处意为：框架。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-21",
    "title": {
      "es": "Crestas como el fuego: Birds Are Enough de Antxon Corcuera en La Vía Láctea",
      "en": "Crests like fire: Birds Are Enough by Antxon Corcuera in The Milky Way",
      "cn": "07. 波峰如火：银河系中的鸟儿足够了"
    },
    "intro": "Antxon Corcuera（基辅下雪时）的新项目，演绎鸟类流行音乐和精致图像",
    "sentences": [
      {
        "id": 1,
        "es": "Un recital de pop aviar e imágenes delicadas, el nuevo proyecto de Antxon Corcuera (Kiev cuando nieva).",
        "en": "A recital of avian pop and delicate images, the new project by Antxon Corcuera (kyiv when it snows).",
        "cn": "Antxon Corcuera（基辅下雪时）的新项目，演绎了鸟类流行音乐和精致图像。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Crestas como el fuego: Birds Are Enough de Antxon Corcuera en La Vía Láctea",
        "en": "Crests like fire: Birds Are Enough by Antxon Corcuera in The Milky Way",
        "cn": "波峰如火：银河系中的鸟儿足够了",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "crestas",
        "pos": "voc.",
        "cn": "山脊",
        "en": "ridges",
        "example": "Un recital de pop aviar e imágenes delicadas, el nuevo proyecto de Antxon Corcuera (Kiev cuando nieva).",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "fuego",
        "pos": "voc.",
        "cn": "火",
        "en": "fire",
        "example": "Crestas como el fuego: Birds Are Enough de Antxon Corcuera en La Vía Láctea",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「crestas」在文中的表达",
      "detail": "「crestas」在本文语境下表示“山脊”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「crestas」在文中的中文含义是？",
      "options": [
        "A. 山脊",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「crestas」在此处意为：山脊。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-21",
    "title": {
      "es": "Supersubmarina traslada su dolor por los \"insultos\" y mensajes de \"odio\" recibidos: \"Nada justifica esa crueldad\"",
      "en": "Supersubmarina expresses her pain for the \"insults\" and messages of \"hate\" received: \"Nothing justifies this cruelty\"",
      "cn": "08. Supersubmarina对收到的“侮辱”和“仇恨”信息表示痛苦：“没有任何理由证明这种残忍行为是正当的”"
    },
    "intro": "乐队在一份声明中打破沉默，试图澄清有关门票销售的争议，并要求“",
    "sentences": [
      {
        "id": 1,
        "es": "La banda rompe su silencio en un comunicado que busca aclarar la polémica sobre la venta de entradas y por la que pide \"disculpas\".",
        "en": "The band breaks its silence in a statement that seeks to clarify the controversy over ticket sales and for which it apologizes.",
        "cn": "乐队在一份声明中打破了沉默，试图澄清有关门票销售的争议，并为此道歉。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Supersubmarina traslada su dolor por los \"insultos\" y mensajes de \"odio\" recibidos: \"Nada justifica esa crueldad\"",
        "en": "Supersubmarina expresses her pain for the \"insults\" and messages of \"hate\" received: \"Nothing justifies this cruelty\"",
        "cn": "Supersubmarina对收到的“侮辱”和“仇恨”信息表示痛苦：“没有任何理由证明这种残忍行为是正当的”",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "supersubmarina",
        "pos": "voc.",
        "cn": "超级潜艇",
        "en": "supersubmarine",
        "example": "La banda rompe su silencio en un comunicado que busca aclarar la polémica sobre la venta de entradas y por la que pide \"disculpas\".",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "traslada",
        "pos": "voc.",
        "cn": "转移",
        "en": "transfer",
        "example": "Supersubmarina traslada su dolor por los \"insultos\" y mensajes de \"odio\" recibidos: \"Nada justifica esa crueldad\"",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「supersubmarina」在文中的表达",
      "detail": "「supersubmarina」在本文语境下表示“超级潜艇”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「supersubmarina」在文中的中文含义是？",
      "options": [
        "A. 超级潜艇",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「supersubmarina」在此处意为：超级潜艇。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-21",
    "title": {
      "es": "El Gobierno indultará al ex fiscal general Álvaro García Ortiz en el Consejo de Ministros",
      "en": "The Government will pardon the former attorney general Álvaro García Ortiz in the Council of Ministers",
      "cn": "09. 政府将在部长会议上赦免前总检察长阿尔瓦罗·加西亚·奥尔蒂斯"
    },
    "intro": "列入部长会议议程的赦免提案将取消资格处罚减至一个月",
    "sentences": [
      {
        "id": 1,
        "es": "La propuesta de indulto incluida en el orden del día del Consejo de Ministros reduce a un mes la pena de inhabilitación que le queda por cumplir a García Ortiz.",
        "en": "The pardon proposal included in the agenda of the Council of Ministers reduces the disqualification sentence that García Ortiz has left to serve to one month.",
        "cn": "部长会议议程中的赦免提案将加西亚·奥尔蒂斯的取消资格刑期减少至一个月。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Gobierno indultará al ex fiscal general Álvaro García Ortiz en el Consejo de Ministros",
        "en": "The Government will pardon the former attorney general Álvaro García Ortiz in the Council of Ministers",
        "cn": "政府将在部长会议上赦免前总检察长阿尔瓦罗·加西亚·奥尔蒂斯",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "gobierno",
        "pos": "voc.",
        "cn": "政府",
        "en": "government",
        "example": "La propuesta de indulto incluida en el orden del día del Consejo de Ministros reduce a un mes la pena de inhabilitación que le queda por cumplir a García Ortiz.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "indultará",
        "pos": "voc.",
        "cn": "会原谅",
        "en": "will pardon",
        "example": "El Gobierno indultará al ex fiscal general Álvaro García Ortiz en el Consejo de Ministros",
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
    "date": "2026-12-21",
    "title": {
      "es": "PP y Gobierno chocan por el traspaso de poder y Génova afea a Moncloa no comunicar su decisión sobre el indulto a García Ortiz",
      "en": "PP and Government clash over the transfer of power and Genoa disgraces Moncloa for not communicating its decision on the pardon for García Ortiz",
      "cn": "10. 人民党和政府在权力移交问题上发生冲突，热那亚因没有传达赦免加西亚·奥尔蒂斯的决定而蒙克洛亚蒙羞"
    },
    "intro": "PP消息人士批评知识转移“减少到24页和一个excel”，而Vox则称",
    "sentences": [
      {
        "id": 1,
        "es": "Fuentes del PP han reprochado que la transferencia de conocimiento \"se reduce a 24 páginas y un excel\", mientras Vox califica la documentación recibida de \"tomadura de pelo y una pérdida de tiempo\".",
        "en": "PP sources have criticized that the transfer of knowledge \"is reduced to 24 pages and an Excel\", while Vox describes the documentation received as \"a joke and a waste of time.\"",
        "cn": "PP 消息人士批评知识转移“被缩减为 24 页和一个 Excel”，而 Vox 则将收到的文档描述为“一个笑话，浪费时间”。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "PP y Gobierno chocan por el traspaso de poder y Génova afea a Moncloa no comunicar su decisión sobre el indulto a García Ortiz",
        "en": "PP and Government clash over the transfer of power and Genoa disgraces Moncloa for not communicating its decision on the pardon for García Ortiz",
        "cn": "人民党和政府在权力移交问题上发生冲突，热那亚因没有传达赦免加西亚·奥尔蒂斯的决定而蒙克洛亚蒙羞",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "gobierno",
        "pos": "voc.",
        "cn": "政府",
        "en": "government",
        "example": "Fuentes del PP han reprochado que la transferencia de conocimiento \"se reduce a 24 páginas y un excel\", mientras Vox califica la documentación recibida de \"tomadura de pelo y una pérdida de tiempo\".",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "chocan",
        "pos": "voc.",
        "cn": "他们碰撞",
        "en": "they collide",
        "example": "PP y Gobierno chocan por el traspaso de poder y Génova afea a Moncloa no comunicar su decisión sobre el indulto a García Ortiz",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
