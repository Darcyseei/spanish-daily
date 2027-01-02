// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2027-01-02",
    "title": {
      "es": "Tu horóscopo diario: sábado 2 de enero de 2027",
      "en": "Your daily horoscope: Saturday, January 2, 2027",
      "cn": "01. 您的每日星座运势：2027 年 1 月 2 日星期六"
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
        "es": "Tu horóscopo diario: sábado 2 de enero de 2027",
        "en": "Your daily horoscope: Saturday, January 2, 2027",
        "cn": "您的每日星座运势：2027 年 1 月 2 日星期六",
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
        "example": "Tu horóscopo diario: sábado 2 de enero de 2027",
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
    "date": "2027-01-02",
    "title": {
      "es": "Taylor Swift, los hermanos Williams, Aitana... Así han pasado la Nochevieja los famosos",
      "en": "Taylor Swift, the Williams brothers, Aitana... This is how celebrities spent New Year's Eve",
      "cn": "02. 泰勒·斯威夫特、威廉姆斯兄弟、艾塔娜……名人就是这样度过除夕夜的"
    },
    "intro": "许多人把大海放在中间，就像心的伴侣一样，她前往洛杉矶看望她的女儿安",
    "sentences": [
      {
        "id": 1,
        "es": "Muchos han puesto mar de por medio, como la contertulia del corazón, que ha viajado a Los Angeles a visitar a su hija Andrea.",
        "en": "Many have put the sea in the middle, like the heart's companion, who has traveled to Los Angeles to visit her daughter Andrea.",
        "cn": "许多人把大海放在中间，就像心的伴侣一样，她前往洛杉矶看望她的女儿安德里亚。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Otros se han quedado en casa y con la familia.",
        "en": "Others have stayed at home and with family.",
        "cn": "其他人则留在家里与家人在一起。",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "taylor",
        "pos": "voc.",
        "cn": "泰勒",
        "en": "taylor",
        "example": "Muchos han puesto mar de por medio, como la contertulia del corazón, que ha viajado a Los Angeles a visitar a su hija Andrea.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "swift",
        "pos": "voc.",
        "cn": "迅速",
        "en": "swift",
        "example": "Otros se han quedado en casa y con la familia.",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「taylor」在文中的表达",
      "detail": "「taylor」在本文语境下表示“泰勒”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「taylor」在文中的中文含义是？",
      "options": [
        "A. 泰勒",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「taylor」在此处意为：泰勒。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2027-01-02",
    "title": {
      "es": "Shakira pasa su Navidad más entrañable con su padre, muy delicado de salud, y su madre",
      "en": "Shakira spends her most endearing Christmas with her father, in very poor health, and her mother",
      "cn": "03. 夏奇拉与健康状况不佳的父亲和母亲度过了最可爱的圣诞节"
    },
    "intro": "这位歌手对这一年的出色工作和艺术表现表示感谢，并展示了她在 202 年经历的伟大时刻",
    "sentences": [
      {
        "id": 1,
        "es": "La cantante da las gracias por un año laboral y artístico excepcional y enseña los grandes momentos que ha vivido en 2026.",
        "en": "The singer gives thanks for an exceptional work and artistic year and shows the great moments she has experienced in 2026.",
        "cn": "这位歌手对这一年的出色工作和艺术表现表示感谢，并展示了她在 2026 年经历的伟大时刻。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Shakira pasa su Navidad más entrañable con su padre, muy delicado de salud, y su madre",
        "en": "Shakira spends her most endearing Christmas with her father, in very poor health, and her mother",
        "cn": "夏奇拉与健康状况不佳的父亲和母亲度过了最可爱的圣诞节",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "shakira",
        "pos": "voc.",
        "cn": "夏奇拉",
        "en": "shakira",
        "example": "La cantante da las gracias por un año laboral y artístico excepcional y enseña los grandes momentos que ha vivido en 2026.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "navidad",
        "pos": "voc.",
        "cn": "圣诞节",
        "en": "Christmas",
        "example": "Shakira pasa su Navidad más entrañable con su padre, muy delicado de salud, y su madre",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「shakira」在文中的表达",
      "detail": "「shakira」在本文语境下表示“夏奇拉”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「shakira」在文中的中文含义是？",
      "options": [
        "A. 夏奇拉",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「shakira」在此处意为：夏奇拉。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2027-01-02",
    "title": {
      "es": "Neymar acude al velatorio de Diógenes Vinicius, fallecido tras sufrir un gravísimo accidente de lancha",
      "en": "Neymar attends the wake of Diógenes Vinicius, who died after suffering a very serious boat accident",
      "cn": "04. 内马尔参加第欧根尼·维尼修斯的追悼会，他在一场严重的船难中丧生"
    },
    "intro": "1 月 1 日星期五，一位在悲惨事故中丧生的足球运动员的灵柩举行。",
    "sentences": [
      {
        "id": 1,
        "es": "El velatorio del futbolista fallecido en un trágico accidente se desarrolló este viernes 1 de enero.",
        "en": "The wake of the footballer who died in a tragic accident took place this Friday, January 1.",
        "cn": "1 月 1 日星期五，一位在悲惨事故中丧生的足球运动员的灵柩举行。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Neymar acude al velatorio de Diógenes Vinicius, fallecido tras sufrir un gravísimo accidente de lancha",
        "en": "Neymar attends the wake of Diógenes Vinicius, who died after suffering a very serious boat accident",
        "cn": "内马尔参加第欧根尼·维尼修斯的追悼会，他在一场严重的船难中丧生",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "neymar",
        "pos": "voc.",
        "cn": "内马尔",
        "en": "neymar",
        "example": "El velatorio del futbolista fallecido en un trágico accidente se desarrolló este viernes 1 de enero.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "acude",
        "pos": "voc.",
        "cn": "来",
        "en": "come",
        "example": "Neymar acude al velatorio de Diógenes Vinicius, fallecido tras sufrir un gravísimo accidente de lancha",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「neymar」在文中的表达",
      "detail": "「neymar」在本文语境下表示“内马尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「neymar」在文中的中文含义是？",
      "options": [
        "A. 内马尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「neymar」在此处意为：内马尔。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2027-01-02",
    "title": {
      "es": "Lluvia de críticas a Marcos Alonso por felicitar el 2027 con un \"Arriba España\": \"Lo quiero fuera del Celta\"",
      "en": "Rain of criticism against Marcos Alonso for congratulating 2027 with a \"Up Spain\": \"I want him out of Celta\"",
      "cn": "05. 马科斯·阿隆索以“西班牙向上”来祝贺2027年，遭到了批评：“我希望他离开塞尔塔”"
    },
    "intro": "这位西班牙后卫在“Instagram”上发表了一条有争议的信息，祝贺新年。",
    "sentences": [
      {
        "id": 1,
        "es": "El defensor español felicitó el año nuevo con un mensaje polémico en 'Instagram'.",
        "en": "The Spanish defender congratulated the new year with a controversial message on 'Instagram'.",
        "cn": "这位西班牙后卫在“Instagram”上发表了一条有争议的信息，祝贺新年。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lluvia de críticas a Marcos Alonso por felicitar el 2027 con un \"Arriba España\": \"Lo quiero fuera del Celta\"",
        "en": "Rain of criticism against Marcos Alonso for congratulating 2027 with a \"Up Spain\": \"I want him out of Celta\"",
        "cn": "马科斯·阿隆索以“西班牙向上”来祝贺2027年，遭到了批评：“我希望他离开塞尔塔”",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lluvia",
        "pos": "voc.",
        "cn": "雨",
        "en": "rain",
        "example": "El defensor español felicitó el año nuevo con un mensaje polémico en 'Instagram'.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "críticas",
        "pos": "voc.",
        "cn": "评论",
        "en": "reviews",
        "example": "Lluvia de críticas a Marcos Alonso por felicitar el 2027 con un \"Arriba España\": \"Lo quiero fuera del Celta\"",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lluvia」在文中的表达",
      "detail": "「lluvia」在本文语境下表示“雨”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lluvia」在文中的中文含义是？",
      "options": [
        "A. 雨",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lluvia」在此处意为：雨。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2027-01-02",
    "title": {
      "es": "Un 2026 inolvidable para el fútbol español: el año de la segunda estrella y el dominio y la consagración de un equipo insuperable",
      "en": "An unforgettable 2026 for Spanish football: the year of the second star and the dominance and consecration of an unbeatable team",
      "cn": "06. 对于西班牙足球来说，难忘的2026年：第二颗球星的一年，以及一支不可战胜的球队的统治和奉献"
    },
    "intro": "7月19日，西班牙队历史上第二次夺得世界杯冠军，创下传奇纪录",
    "sentences": [
      {
        "id": 1,
        "es": "La selección española conquistó el 19 de julio la segunda Copa del Mundo de su historia, con unos registros legendarios y un fútbol insuperable.",
        "en": "On July 19, the Spanish team won the second World Cup in its history, with legendary records and unsurpassed football.",
        "cn": "7月19日，西班牙队以传奇的战绩和无与伦比的足球夺得了历史上第二座世界杯冠军。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Un 2026 inolvidable para el fútbol español: el año de la segunda estrella y el dominio y la consagración de un equipo insuperable",
        "en": "An unforgettable 2026 for Spanish football: the year of the second star and the dominance and consecration of an unbeatable team",
        "cn": "对于西班牙足球来说，难忘的2026年：第二颗球星的一年，以及一支不可战胜的球队的统治和奉献",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "inolvidable",
        "pos": "voc.",
        "cn": "难忘",
        "en": "unforgettable",
        "example": "La selección española conquistó el 19 de julio la segunda Copa del Mundo de su historia, con unos registros legendarios y un fútbol insuperable.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "fútbol",
        "pos": "voc.",
        "cn": "足球",
        "en": "soccer",
        "example": "Un 2026 inolvidable para el fútbol español: el año de la segunda estrella y el dominio y la consagración de un equipo insuperable",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「inolvidable」在文中的表达",
      "detail": "「inolvidable」在本文语境下表示“难忘”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「inolvidable」在文中的中文含义是？",
      "options": [
        "A. 难忘",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「inolvidable」在此处意为：难忘。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2027-01-02",
    "title": {
      "es": "El Centro Dramático Nacional suspende la venta de entradas por un incidente de ciberseguridad",
      "en": "The National Dramatic Center suspends ticket sales due to a cybersecurity incident",
      "cn": "07. 国家话剧中心因网络安全事件暂停售票"
    },
    "intro": "该事件影响了门票销售提供商公司。",
    "sentences": [
      {
        "id": 1,
        "es": "El incidente afecta a la empresa proveedora de venta de entradas.",
        "en": "The incident affects the ticket sales provider company.",
        "cn": "该事件影响了门票销售提供商公司。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Centro Dramático Nacional suspende la venta de entradas por un incidente de ciberseguridad",
        "en": "The National Dramatic Center suspends ticket sales due to a cybersecurity incident",
        "cn": "国家话剧中心因网络安全事件暂停售票",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "centro",
        "pos": "voc.",
        "cn": "中心",
        "en": "center",
        "example": "El incidente afecta a la empresa proveedora de venta de entradas.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "dramático",
        "pos": "voc.",
        "cn": "戏剧性",
        "en": "dramatic",
        "example": "El Centro Dramático Nacional suspende la venta de entradas por un incidente de ciberseguridad",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「centro」在文中的表达",
      "detail": "「centro」在本文语境下表示“中心”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「centro」在文中的中文含义是？",
      "options": [
        "A. 中心",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「centro」在此处意为：中心。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2027-01-02",
    "title": {
      "es": "Así ha sido concierto de Año Nuevo: polémica, sonó dos veces la Marcha Radetzky, las niñas Cantoras de Viena y un director letón en 2028",
      "en": "This is what the New Year's concert has been like: controversy, the Radetzky March played twice, the Vienna Girls Singers and a Latvian conductor in 2028",
      "cn": "08. 这就是新年音乐会的样子：争议，拉德茨基进行曲演奏了两次，2028年维也纳女歌手和拉脱维亚指挥"
    },
    "intro": "乌克兰前驻奥地利大使上周表现出不满，因为乐团由一名辞职的俄罗斯人指挥。",
    "sentences": [
      {
        "id": 1,
        "es": "El exembajador ucranio en Austria mostró su malestar la pasada semana porque la orquesta la dirija un ruso, que renunció a sus cargos cuando comenzó la invasión.",
        "en": "The former Ukrainian ambassador to Austria expressed his discomfort last week that the orchestra is directed by a Russian, who resigned from his positions when the invasion began.",
        "cn": "乌克兰前驻奥地利大使上周对乐团由俄罗斯人指挥表示不满，俄罗斯人在入侵开始时辞去了职务。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Así ha sido concierto de Año Nuevo: polémica, sonó dos veces la Marcha Radetzky, las niñas Cantoras de Viena y un director letón en 2028",
        "en": "This is what the New Year's concert has been like: controversy, the Radetzky March played twice, the Vienna Girls Singers and a Latvian conductor in 2028",
        "cn": "这就是新年音乐会的样子：争议，拉德茨基进行曲演奏了两次，2028年维也纳女歌手和拉脱维亚指挥",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "concierto",
        "pos": "voc.",
        "cn": "音乐会",
        "en": "concert",
        "example": "El exembajador ucranio en Austria mostró su malestar la pasada semana porque la orquesta la dirija un ruso, que renunció a sus cargos cuando comenzó la invasión.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "nuevo",
        "pos": "voc.",
        "cn": "新的",
        "en": "new",
        "example": "Así ha sido concierto de Año Nuevo: polémica, sonó dos veces la Marcha Radetzky, las niñas Cantoras de Viena y un director letón en 2028",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「concierto」在文中的表达",
      "detail": "「concierto」在本文语境下表示“音乐会”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「concierto」在文中的中文含义是？",
      "options": [
        "A. 音乐会",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「concierto」在此处意为：音乐会。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2027-01-02",
    "title": {
      "es": "EEUU e Israel lanzan una nueva ofensiva a gran escala contra Irán",
      "en": "The US and Israel launch a new large-scale offensive against Iran",
      "cn": "09. 美国和以色列对伊朗发起新一轮大规模攻势"
    },
    "intro": "伊朗媒体报道了德黑兰和该国其他城市发生的多起爆炸事件。目标之一是",
    "sentences": [
      {
        "id": 1,
        "es": "Los medios iraníes han informado de numerosas explosiones en Teherán y en otras ciudades del país.",
        "en": "Iranian media have reported numerous explosions in Tehran and other cities in the country.",
        "cn": "伊朗媒体报道了德黑兰和该国其他城市发生的多起爆炸事件。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Entre los objetivos del ataque estaría el líder supremo iraní, Mojtaba Jamenei.",
        "en": "Among the targets of the attack would be the Iranian supreme leader, Mojtaba Khamenei.",
        "cn": "袭击的目标包括伊朗最高领袖莫杰塔巴·哈梅内伊。",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "israel",
        "pos": "voc.",
        "cn": "以色列",
        "en": "Israel",
        "example": "Los medios iraníes han informado de numerosas explosiones en Teherán y en otras ciudades del país.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "lanzan",
        "pos": "voc.",
        "cn": "他们扔",
        "en": "they throw",
        "example": "Entre los objetivos del ataque estaría el líder supremo iraní, Mojtaba Jamenei.",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「israel」在文中的表达",
      "detail": "「israel」在本文语境下表示“以色列”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「israel」在文中的中文含义是？",
      "options": [
        "A. 以色列",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「israel」在此处意为：以色列。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2027-01-02",
    "title": {
      "es": "Los líderes demócratas del Congreso de EEUU critican los ataques contra Irán e impulsarán una ley para frenarlos",
      "en": "Democratic leaders in the US Congress criticize the attacks against Iran and will promote a law to stop them",
      "cn": "10. 美国国会民主党领导人批评针对伊朗的袭击，并将推动制定一项法律来制止袭击"
    },
    "intro": "美国众议院民主党领袖哈基姆·杰弗里斯 (Hakeem Jeffries) 宣布了这一消息，",
    "sentences": [
      {
        "id": 1,
        "es": "Así lo ha anunciado Hakeem Jeffries, líder de los demócratas en la Cámara de Representantes de Estados Unidos, para poner fin a la ofensiva militar tras la \"Operación Verdadera Alianza\".",
        "en": "This was announced by Hakeem Jeffries, leader of the Democrats in the United States House of Representatives, to end the military offensive after \"Operation True Alliance.\"",
        "cn": "这是美国众议院民主党领袖哈基姆·杰弗里斯宣布的，旨在结束“真正联盟行动”后的军事攻势。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los líderes demócratas del Congreso de EEUU critican los ataques contra Irán e impulsarán una ley para frenarlos",
        "en": "Democratic leaders in the US Congress criticize the attacks against Iran and will promote a law to stop them",
        "cn": "美国国会民主党领导人批评针对伊朗的袭击，并将推动制定一项法律来制止袭击",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "líderes",
        "pos": "voc.",
        "cn": "领导者",
        "en": "leaders",
        "example": "Así lo ha anunciado Hakeem Jeffries, líder de los demócratas en la Cámara de Representantes de Estados Unidos, para poner fin a la ofensiva militar tras la \"Operación Verdadera Alianza\".",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "demócratas",
        "pos": "voc.",
        "cn": "民主党人",
        "en": "democrats",
        "example": "Los líderes demócratas del Congreso de EEUU critican los ataques contra Irán e impulsarán una ley para frenarlos",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「líderes」在文中的表达",
      "detail": "「líderes」在本文语境下表示“领导者”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「líderes」在文中的中文含义是？",
      "options": [
        "A. 领导者",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「líderes」在此处意为：领导者。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
