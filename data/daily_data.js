// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-22",
    "title": {
      "es": "Tu horóscopo diario: martes 22 de diciembre de 2026",
      "en": "Your daily horoscope: Tuesday, December 22, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 22 日星期二"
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
        "es": "Tu horóscopo diario: martes 22 de diciembre de 2026",
        "en": "Your daily horoscope: Tuesday, December 22, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 22 日星期二",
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
        "example": "Tu horóscopo diario: martes 22 de diciembre de 2026",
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
    "date": "2026-12-22",
    "title": {
      "es": "El expríncipe Andrés declara ante el juez tras recibir amenazas en su finca de Sandringham",
      "en": "Former Prince Andrew testifies before the judge after receiving threats at his Sandringham estate",
      "cn": "02. 前安德鲁王子在桑德灵厄姆庄园受到威胁后在法官面前作证"
    },
    "intro": "卡洛斯三世的兄弟评论说，他当时正在遛狗，当时他看到了一辆车，他首先以为这辆车是属于他的",
    "sentences": [
      {
        "id": 1,
        "es": "El hermano de Carlos III comentó que se encontraba paseando a sus perros cuando vio un coche, que primero pensó que pertenecería a un fotógrafo, pero luego se percató de que el hombre llevaba un pasamontañas.",
        "en": "Carlos III's brother commented that he was walking his dogs when he saw a car, which he first thought belonged to a photographer, but then he realized that the man was wearing a balaclava.",
        "cn": "卡洛斯三世的兄弟评论说，他当时正在遛狗，当时他看到了一辆车，他一开始以为这辆车属于一名摄影师，但后来他意识到该男子戴着巴拉克拉法帽。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "El expríncipe Andrés declara ante el juez tras recibir amenazas en su finca de Sandringham",
        "en": "Former Prince Andrew testifies before the judge after receiving threats at his Sandringham estate",
        "cn": "前安德鲁王子在桑德灵厄姆庄园受到威胁后在法官面前作证",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "expríncipe",
        "pos": "voc.",
        "cn": "前王子",
        "en": "former prince",
        "example": "El hermano de Carlos III comentó que se encontraba paseando a sus perros cuando vio un coche, que primero pensó que pertenecería a un fotógrafo, pero luego se percató de que el hombre llevaba un pasamontañas.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "andrés",
        "pos": "voc.",
        "cn": "安德鲁",
        "en": "Andrew",
        "example": "El expríncipe Andrés declara ante el juez tras recibir amenazas en su finca de Sandringham",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「expríncipe」在文中的表达",
      "detail": "「expríncipe」在本文语境下表示“前王子”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「expríncipe」在文中的中文含义是？",
      "options": [
        "A. 前王子",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「expríncipe」在此处意为：前王子。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-22",
    "title": {
      "es": "Paula Echevarría afronta con su madre sus primeras navidades sin su padre: \"Mami ha venido a verme. Día de chicas\"",
      "en": "Paula Echevarría faces her first Christmas without her father with her mother: \"Mommy has come to see me. Girls' day\"",
      "cn": "03. 保拉·埃切瓦里亚 (Paula Echevarría) 和母亲一起迎接她第一个没有父亲的圣诞节：“妈妈来看我了。女孩节”"
    },
    "intro": "这位女演员的父亲去年夏天去世了。",
    "sentences": [
      {
        "id": 1,
        "es": "El padre de la actriz falleció el pasado verano.",
        "en": "The actress's father died last summer.",
        "cn": "这位女演员的父亲去年夏天去世了。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Paula Echevarría afronta con su madre sus primeras navidades sin su padre: \"Mami ha venido a verme. Día de chicas\"",
        "en": "Paula Echevarría faces her first Christmas without her father with her mother: \"Mommy has come to see me. Girls' day\"",
        "cn": "保拉·埃切瓦里亚 (Paula Echevarría) 和母亲一起迎接她第一个没有父亲的圣诞节：“妈妈来看我了。女孩节”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "paula",
        "pos": "voc.",
        "cn": "保拉",
        "en": "paula",
        "example": "El padre de la actriz falleció el pasado verano.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "echevarría",
        "pos": "voc.",
        "cn": "埃切瓦里亚",
        "en": "echevarria",
        "example": "Paula Echevarría afronta con su madre sus primeras navidades sin su padre: \"Mami ha venido a verme. Día de chicas\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「paula」在文中的表达",
      "detail": "「paula」在本文语境下表示“保拉”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「paula」在文中的中文含义是？",
      "options": [
        "A. 保拉",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「paula」在此处意为：保拉。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-22",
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
    "date": "2026-12-22",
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
    "date": "2026-12-22",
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
    "date": "2026-12-22",
    "title": {
      "es": "Patrimonio Nacional expone los \"raros\" intereses de monarcas: quijadas de cachalote, un olifante o armadura para perro",
      "en": "National Heritage exposes the \"rare\" interests of monarchs: sperm whale jaws, an oliphant or dog armor",
      "cn": "07. 国家遗产揭示了帝王蝶的“罕见”兴趣：抹香鲸下巴、奥利芬特或狗盔甲"
    },
    "intro": "National Heritage 将于本周二在皇家收藏画廊举办展览，展出 338 件藏品",
    "sentences": [
      {
        "id": 1,
        "es": "Patrimonio Nacional inaugura este martes en la Galería de las Colecciones Reales una exposición que reúne 338 piezas para recorrer cinco siglos de la fascinación de los monarcas españoles por las obras más peculiares.",
        "en": "National Heritage inaugurates this Tuesday in the Gallery of the Royal Collections an exhibition that brings together 338 pieces to cover five centuries of the fascination of the Spanish monarchs for the most peculiar works.",
        "cn": "国家遗产中心于本周二在皇家收藏画廊举办了一场展览，汇集了 338 件藏品，涵盖了西班牙君主五个世纪以来对最奇特作品的迷恋。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Patrimonio Nacional expone los \"raros\" intereses de monarcas: quijadas de cachalote, un olifante o armadura para perro",
        "en": "National Heritage exposes the \"rare\" interests of monarchs: sperm whale jaws, an oliphant or dog armor",
        "cn": "国家遗产揭示了帝王蝶的“罕见”兴趣：抹香鲸下巴、奥利芬特或狗盔甲",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "patrimonio",
        "pos": "voc.",
        "cn": "遗产",
        "en": "heritage",
        "example": "Patrimonio Nacional inaugura este martes en la Galería de las Colecciones Reales una exposición que reúne 338 piezas para recorrer cinco siglos de la fascinación de los monarcas españoles por las obras más peculiares.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "nacional",
        "pos": "voc.",
        "cn": "国家的",
        "en": "national",
        "example": "Patrimonio Nacional expone los \"raros\" intereses de monarcas: quijadas de cachalote, un olifante o armadura para perro",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「patrimonio」在文中的表达",
      "detail": "「patrimonio」在本文语境下表示“遗产”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「patrimonio」在文中的中文含义是？",
      "options": [
        "A. 遗产",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「patrimonio」在此处意为：遗产。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-22",
    "title": {
      "es": "Supersubmarina consigue su primer número 1 en España con su disco de homenaje",
      "en": "Supersubmarina achieves its first number 1 in Spain with its tribute album",
      "cn": "08. Supersubmarina 凭借其致敬专辑在西班牙首次获得第一名"
    },
    "intro": "《无限歌曲》同时出现在最成功的专辑列表和最受欢迎的黑胶唱片列表中。",
    "sentences": [
      {
        "id": 1,
        "es": "'De las canciones infinitas' figura tanto en la lista de los álbumes de mayor éxito como en la de los vinilos que más copias han despachado entre el 11 y el 17 de diciembre.",
        "en": "'Of the infinite songs' appears both in the list of the most successful albums and in that of the vinyls that have shipped the most copies between December 11 and 17.",
        "cn": "《无限歌曲》同时出现在最成功的专辑列表和 12 月 11 日至 17 日期间出货量最多的黑胶唱片列表中。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Supersubmarina consigue su primer número 1 en España con su disco de homenaje",
        "en": "Supersubmarina achieves its first number 1 in Spain with its tribute album",
        "cn": "Supersubmarina 凭借其致敬专辑在西班牙首次获得第一名",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "supersubmarina",
        "pos": "voc.",
        "cn": "超级潜艇",
        "en": "supersubmarine",
        "example": "'De las canciones infinitas' figura tanto en la lista de los álbumes de mayor éxito como en la de los vinilos que más copias han despachado entre el 11 y el 17 de diciembre.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "consigue",
        "pos": "voc.",
        "cn": "得到",
        "en": "get",
        "example": "Supersubmarina consigue su primer número 1 en España con su disco de homenaje",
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
    "date": "2026-12-22",
    "title": {
      "es": "El PP presidirá el Congreso y el Senado tras un pacto con Vox",
      "en": "The PP will preside over the Congress and the Senate after an agreement with Vox",
      "cn": "09. 与 Vox 达成协议后，人民党将主持国会和参议院"
    },
    "intro": "与议会的协议是大选后 PP 和 Vox 之间的第一份协议。关于未来的政府。",
    "sentences": [
      {
        "id": 1,
        "es": "El de las Cortes es el primer pacto entre PP y Vox después de las elecciones generales.",
        "en": "The one with the Cortes is the first pact between PP and Vox after the general elections.",
        "cn": "与议会的协议是大选后 PP 和 Vox 之间的第一份协议。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "En lo que respecta al futuro Gobierno, ambos partidos reconocen que aún no hay un acuerdo cerrado.",
        "en": "Regarding the future Government, both parties recognize that there is still no closed agreement.",
        "cn": "关于未来政府，双方都承认尚未达成最终协议。",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "presidirá",
        "pos": "voc.",
        "cn": "将主持",
        "en": "will preside",
        "example": "El de las Cortes es el primer pacto entre PP y Vox después de las elecciones generales.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "congreso",
        "pos": "voc.",
        "cn": "国会",
        "en": "congress",
        "example": "En lo que respecta al futuro Gobierno, ambos partidos reconocen que aún no hay un acuerdo cerrado.",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「presidirá」在文中的表达",
      "detail": "「presidirá」在本文语境下表示“将主持”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「presidirá」在文中的中文含义是？",
      "options": [
        "A. 将主持",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「presidirá」在此处意为：将主持。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-22",
    "title": {
      "es": "Vox apunta a que quedan los puntos de \"más fricción\" para cerrar el acuerdo con el PP pero espera tenerlo listo \"pronto\"",
      "en": "Vox points out that the points of \"most friction\" remain to close the agreement with the PP but hopes to have it ready \"soon\"",
      "cn": "10. Vox 指出，“最大的摩擦”仍然是与人民党达成协议，但希望“尽快”准备好"
    },
    "intro": "艾诺亚·加西亚承认，与人民党就国会委员会的组建进行了“讨论”：“我们甚至不希望",
    "sentences": [
      {
        "id": 1,
        "es": "Ainhoa García reconoce que \"se está hablando\" con el PP de la conformación de la Mesa del Congreso: \"No aspiramos ni a más ni a menos que a lo que nos corresponde como tercera fuerza\".",
        "en": "Ainhoa ​​García acknowledges that \"there is talk\" with the PP about the formation of the Congressional Board: \"We aspire neither more nor less than what corresponds to us as a third force.\"",
        "cn": "艾因霍亚·加西亚承认，与人民党就国会委员会的组建进行了“讨论”：“我们的愿望既不高于也不低于我们作为第三种力量的水平。”",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Vox apunta a que quedan los puntos de \"más fricción\" para cerrar el acuerdo con el PP pero espera tenerlo listo \"pronto\"",
        "en": "Vox points out that the points of \"most friction\" remain to close the agreement with the PP but hopes to have it ready \"soon\"",
        "cn": "Vox 指出，“最大的摩擦”仍然是与人民党达成协议，但希望“尽快”准备好",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "apunta",
        "pos": "voc.",
        "cn": "观点",
        "en": "point",
        "example": "Ainhoa García reconoce que \"se está hablando\" con el PP de la conformación de la Mesa del Congreso: \"No aspiramos ni a más ni a menos que a lo que nos corresponde como tercera fuerza\".",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "quedan",
        "pos": "voc.",
        "cn": "保持",
        "en": "remain",
        "example": "Vox apunta a que quedan los puntos de \"más fricción\" para cerrar el acuerdo con el PP pero espera tenerlo listo \"pronto\"",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「apunta」在文中的表达",
      "detail": "「apunta」在本文语境下表示“观点”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「apunta」在文中的中文含义是？",
      "options": [
        "A. 观点",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「apunta」在此处意为：观点。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
