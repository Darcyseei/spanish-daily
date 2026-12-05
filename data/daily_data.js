// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-05",
    "title": {
      "es": "Tu horóscopo diario: sábado 5 de diciembre de 2026",
      "en": "Your daily horoscope: Saturday, December 5, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 5 日星期六"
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
        "es": "Tu horóscopo diario: sábado 5 de diciembre de 2026",
        "en": "Your daily horoscope: Saturday, December 5, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 5 日星期六",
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
        "example": "Tu horóscopo diario: sábado 5 de diciembre de 2026",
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
    "date": "2026-12-05",
    "title": {
      "es": "Las reinas Letizia y Sofía celebrarán juntas el 40 aniversario de Fad Juventud",
      "en": "Queens Letizia and Sofía will celebrate together the 40th anniversary of Fad Juventud",
      "cn": "02. 莱蒂齐亚王后和索菲亚王后将共同庆祝 Fad Juventud 成立 40 周年"
    },
    "intro": "活动期间，将推出“Valientes”活动，解决住房、就业和健康等挑战。",
    "sentences": [
      {
        "id": 1,
        "es": "Durante el acto se presentará la campaña 'Valientes', que aborda retos como el acceso a la vivienda, el empleo y la salud mental.",
        "en": "During the event, the 'Brave' campaign will be presented, which addresses challenges such as access to housing, employment and mental health.",
        "cn": "活动期间，将推出“勇敢”活动，解决住房、就业和心理健康等挑战。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Las reinas Letizia y Sofía celebrarán juntas el 40 aniversario de Fad Juventud",
        "en": "Queens Letizia and Sofía will celebrate together the 40th anniversary of Fad Juventud",
        "cn": "莱蒂齐亚王后和索菲亚王后将共同庆祝 Fad Juventud 成立 40 周年",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "reinas",
        "pos": "voc.",
        "cn": "皇后区",
        "en": "queens",
        "example": "Durante el acto se presentará la campaña 'Valientes', que aborda retos como el acceso a la vivienda, el empleo y la salud mental.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "letizia",
        "pos": "voc.",
        "cn": "莱蒂齐亚",
        "en": "letizia",
        "example": "Las reinas Letizia y Sofía celebrarán juntas el 40 aniversario de Fad Juventud",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「reinas」在文中的表达",
      "detail": "「reinas」在本文语境下表示“皇后区”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「reinas」在文中的中文含义是？",
      "options": [
        "A. 皇后区",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「reinas」在此处意为：皇后区。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-05",
    "title": {
      "es": "Lucía Sánchez anuncia que está embarazada de su segundo hijo: \"Vamos viento en popa\"",
      "en": "Lucía Sánchez announces that she is pregnant with her second child: \"We are going from strength to strength\"",
      "cn": "03. 卢西亚·桑切斯宣布她怀上了第二个孩子：“我们正在不断壮大”"
    },
    "intro": "这位《诱惑岛》的前参与者一年前宣布她想成为一名单身母亲。",
    "sentences": [
      {
        "id": 1,
        "es": "La exparticipante de La isla de las tentaciones anunció hace un año su deseo de ser madre en solitario.",
        "en": "The former participant of Temptation Island announced a year ago her desire to be a solo mother.",
        "cn": "这位《诱惑岛》的前参与者一年前宣布她想成为一名单身母亲。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lucía Sánchez anuncia que está embarazada de su segundo hijo: \"Vamos viento en popa\"",
        "en": "Lucía Sánchez announces that she is pregnant with her second child: \"We are going from strength to strength\"",
        "cn": "卢西亚·桑切斯宣布她怀上了第二个孩子：“我们正在不断壮大”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lucía",
        "pos": "voc.",
        "cn": "露西娅",
        "en": "lucia",
        "example": "La exparticipante de La isla de las tentaciones anunció hace un año su deseo de ser madre en solitario.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "sánchez",
        "pos": "voc.",
        "cn": "桑切斯",
        "en": "sanchez",
        "example": "Lucía Sánchez anuncia que está embarazada de su segundo hijo: \"Vamos viento en popa\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lucía」在文中的表达",
      "detail": "「lucía」在本文语境下表示“露西娅”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lucía」在文中的中文含义是？",
      "options": [
        "A. 露西娅",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lucía」在此处意为：露西娅。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-05",
    "title": {
      "es": "Tenerife y Andorra vuelven a cruzarse en Copa del Rey tras la tragedia de Jesús de Miguel",
      "en": "Tenerife and Andorra meet again in the Copa del Rey after the tragedy of Jesús de Miguel",
      "cn": "04. 在耶稣·德·米格尔的悲剧之后，特内里费岛和安道尔队在国王杯上再次相遇"
    },
    "intro": "比赛将于12月中旬15日至17日在安道尔主场举行。",
    "sentences": [
      {
        "id": 1,
        "es": "El choque se disputará a mediados del mes de diciembre, entre el día 15 y el 17, en el feudo del Andorra.",
        "en": "The match will be played in mid-December, between the 15th and 17th, at Andorra's home ground.",
        "cn": "比赛将于12月中旬15日至17日在安道尔主场举行。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Tenerife y Andorra vuelven a cruzarse en Copa del Rey tras la tragedia de Jesús de Miguel",
        "en": "Tenerife and Andorra meet again in the Copa del Rey after the tragedy of Jesús de Miguel",
        "cn": "在耶稣·德·米格尔的悲剧之后，特内里费岛和安道尔队在国王杯上再次相遇",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "tenerife",
        "pos": "voc.",
        "cn": "特内里费岛",
        "en": "Tenerife",
        "example": "El choque se disputará a mediados del mes de diciembre, entre el día 15 y el 17, en el feudo del Andorra.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "andorra",
        "pos": "voc.",
        "cn": "安道尔",
        "en": "andorra",
        "example": "Tenerife y Andorra vuelven a cruzarse en Copa del Rey tras la tragedia de Jesús de Miguel",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「tenerife」在文中的表达",
      "detail": "「tenerife」在本文语境下表示“特内里费岛”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「tenerife」在文中的中文含义是？",
      "options": [
        "A. 特内里费岛",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「tenerife」在此处意为：特内里费岛。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-05",
    "title": {
      "es": "Los 'gordos' visitarán Arosa, Reus, Ávila y Zaragoza: Real Madrid, Barça, Atlético y la Real ya conocen a sus rivales en la Copa",
      "en": "The 'fats' will visit Arosa, Reus, Ávila and Zaragoza: Real Madrid, Barça, Atlético and Real already know their rivals in the Cup",
      "cn": "05. “胖子”将造访阿罗萨、罗伊斯、阿维拉和萨拉戈萨：皇马、巴萨、马竞和皇马已经知道了他们在杯赛上的对手"
    },
    "intro": "本周五，国王杯 32 强抽签仪式在拉斯罗萨斯足球城举行。",
    "sentences": [
      {
        "id": 1,
        "es": "Este viernes se ha celebrado el sorteo de los dieciseisavos de la Copa del Rey en la Ciudad del Fútbol de Las Rozas.",
        "en": "This Friday the draw for the round of 32 of the Copa del Rey was held in the Ciudad del Fútbol of Las Rozas.",
        "cn": "本周五，国王杯 32 强抽签仪式在拉斯罗萨斯足球城举行。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los 'gordos' visitarán Arosa, Reus, Ávila y Zaragoza: Real Madrid, Barça, Atlético y la Real ya conocen a sus rivales en la Copa",
        "en": "The 'fats' will visit Arosa, Reus, Ávila and Zaragoza: Real Madrid, Barça, Atlético and Real already know their rivals in the Cup",
        "cn": "“胖子”将造访阿罗萨、罗伊斯、阿维拉和萨拉戈萨：皇马、巴萨、马竞和皇马已经知道了他们在杯赛上的对手",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "gordos",
        "pos": "voc.",
        "cn": "胖的",
        "en": "fat",
        "example": "Este viernes se ha celebrado el sorteo de los dieciseisavos de la Copa del Rey en la Ciudad del Fútbol de Las Rozas.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "visitarán",
        "pos": "voc.",
        "cn": "将访问",
        "en": "will visit",
        "example": "Los 'gordos' visitarán Arosa, Reus, Ávila y Zaragoza: Real Madrid, Barça, Atlético y la Real ya conocen a sus rivales en la Copa",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「gordos」在文中的表达",
      "detail": "「gordos」在本文语境下表示“胖的”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「gordos」在文中的中文含义是？",
      "options": [
        "A. 胖的",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「gordos」在此处意为：胖的。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-05",
    "title": {
      "es": "Felipe VI recibirá a Marc Márquez para rendir homenaje a una temporada que ya es historia: título mundial y retirada por todo lo alto",
      "en": "Felipe VI will receive Marc Márquez to pay tribute to a season that is now history: world title and retirement in style",
      "cn": "06. 费利佩六世将接见马克·马尔克斯，向已成为历史的赛季致敬：世界冠军和时尚退役"
    },
    "intro": "据王室称，该活动将于本周四下午 4:30 举行。",
    "sentences": [
      {
        "id": 1,
        "es": "El acto se realizará este próximo jueves a las 16:30 horas, según informó la Casa Real.",
        "en": "The event will take place this coming Thursday at 4:30 p.m., according to the Royal Family.",
        "cn": "据王室称，该活动将于本周四下午 4:30 举行。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Felipe VI recibirá a Marc Márquez para rendir homenaje a una temporada que ya es historia: título mundial y retirada por todo lo alto",
        "en": "Felipe VI will receive Marc Márquez to pay tribute to a season that is now history: world title and retirement in style",
        "cn": "费利佩六世将接见马克·马尔克斯，向已成为历史的赛季致敬：世界冠军和时尚退役",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "felipe",
        "pos": "voc.",
        "cn": "菲利普",
        "en": "Philip",
        "example": "El acto se realizará este próximo jueves a las 16:30 horas, según informó la Casa Real.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "recibirá",
        "pos": "voc.",
        "cn": "将收到",
        "en": "will receive",
        "example": "Felipe VI recibirá a Marc Márquez para rendir homenaje a una temporada que ya es historia: título mundial y retirada por todo lo alto",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「felipe」在文中的表达",
      "detail": "「felipe」在本文语境下表示“菲利普”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「felipe」在文中的中文含义是？",
      "options": [
        "A. 菲利普",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「felipe」在此处意为：菲利普。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-05",
    "title": {
      "es": "De La Ghetto anuncia 'Trilogy Tour 2027', su primera gira de salas por España",
      "en": "De La Ghetto announces 'Trilogy Tour 2027', its first theater tour in Spain",
      "cn": "07. De La Ghetto 宣布“Trilogy Tour 2027”，这是其在西班牙的首次剧院巡演"
    },
    "intro": "这位艺术家将于明年三月登陆西班牙六个城市，举办他最热门歌曲的巡演",
    "sentences": [
      {
        "id": 1,
        "es": "El artista aterrizará el próximo mes de marzo en seis ciudades españolas para ofrecer un recorrido por sus grandes éxitos.",
        "en": "The artist will land next March in six Spanish cities to offer a tour of his greatest hits.",
        "cn": "这位艺术家将于明年三月登陆西班牙六个城市，举办他最热门歌曲的巡演。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "De La Ghetto anuncia 'Trilogy Tour 2027', su primera gira de salas por España",
        "en": "De La Ghetto announces 'Trilogy Tour 2027', its first theater tour in Spain",
        "cn": "De La Ghetto 宣布“Trilogy Tour 2027”，这是其在西班牙的首次剧院巡演",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "ghetto",
        "pos": "voc.",
        "cn": "贫民窟",
        "en": "ghetto",
        "example": "El artista aterrizará el próximo mes de marzo en seis ciudades españolas para ofrecer un recorrido por sus grandes éxitos.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "anuncia",
        "pos": "voc.",
        "cn": "宣布",
        "en": "announces",
        "example": "De La Ghetto anuncia 'Trilogy Tour 2027', su primera gira de salas por España",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「ghetto」在文中的表达",
      "detail": "「ghetto」在本文语境下表示“贫民窟”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「ghetto」在文中的中文含义是？",
      "options": [
        "A. 贫民窟",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「ghetto」在此处意为：贫民窟。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-05",
    "title": {
      "es": "Isabel Allende ya es 'best-seller' con su premio Planeta: en un mes, 'La hora antes del alba' arrasa en España y Latinoamérica",
      "en": "Isabel Allende is already a 'best-seller' with her Planeta award: in one month, 'The Hour Before Dawn' sweeps Spain and Latin America",
      "cn": "08. 伊莎贝尔·阿连德 (Isabel Allende) 已荣获 Planeta 奖，成为“畅销书”：一个月内，《黎明前一小时》席卷西班牙和拉丁美洲"
    },
    "intro": "上一届获奖的小说单月销量已达到第四版。它出来时有一卷",
    "sentences": [
      {
        "id": 1,
        "es": "La novela premiada en la última edición ha alcanzado en un solo mes de venta su cuarta edición.",
        "en": "The novel awarded in the last edition has reached its fourth edition in a single month of sales.",
        "cn": "上一届获奖的小说单月销量已达到第四版。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Salió con una tirada de 200.",
        "en": "It came out with a circulation of 200.",
        "cn": "它的发行量为200份。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "isabel",
        "pos": "voc.",
        "cn": "伊莎贝尔",
        "en": "Isabel",
        "example": "La novela premiada en la última edición ha alcanzado en un solo mes de venta su cuarta edición.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "allende",
        "pos": "voc.",
        "cn": "超过",
        "en": "beyond",
        "example": "Salió con una tirada de 200.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「isabel」在文中的表达",
      "detail": "「isabel」在本文语境下表示“伊莎贝尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「isabel」在文中的中文含义是？",
      "options": [
        "A. 伊莎贝尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「isabel」在此处意为：伊莎贝尔。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-05",
    "title": {
      "es": "El PSOE arrebata el último escaño de A Coruña al BNG y va ganando al PP en el recuento de votos en la mayoría de provincias escrutadas",
      "en": "The PSOE snatches the last seat in A Coruña from the BNG and is winning over the PP in the vote count in the majority of provinces counted",
      "cn": "09. 西班牙社会党从国民党手中夺取了拉科鲁尼亚的最后一个席位，并在大多数省份的计票中击败了人民党"
    },
    "intro": "有关省选举委员会 CERA 计票的突发新闻。",
    "sentences": [
      {
        "id": 1,
        "es": "Última hora sobre el recuento del voto CERA en las juntas electorales provinciales.",
        "en": "Breaking news on the CERA vote count in the provincial electoral boards.",
        "cn": "有关省选举委员会 CERA 计票的突发新闻。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El PSOE arrebata el último escaño de A Coruña al BNG y va ganando al PP en el recuento de votos en la mayoría de provincias escrutadas",
        "en": "The PSOE snatches the last seat in A Coruña from the BNG and is winning over the PP in the vote count in the majority of provinces counted",
        "cn": "西班牙社会党从国民党手中夺取了拉科鲁尼亚的最后一个席位，并在大多数省份的计票中击败了人民党",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "arrebata",
        "pos": "voc.",
        "cn": "抢夺",
        "en": "snatches",
        "example": "Última hora sobre el recuento del voto CERA en las juntas electorales provinciales.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "último",
        "pos": "voc.",
        "cn": "最后的",
        "en": "last",
        "example": "El PSOE arrebata el último escaño de A Coruña al BNG y va ganando al PP en el recuento de votos en la mayoría de provincias escrutadas",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「arrebata」在文中的表达",
      "detail": "「arrebata」在本文语境下表示“抢夺”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「arrebata」在文中的中文含义是？",
      "options": [
        "A. 抢夺",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「arrebata」在此处意为：抢夺。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-05",
    "title": {
      "es": "Los escaños de cinco provincias, aún en vilo por el CERA más abultado de la historia",
      "en": "The seats of five provinces, still in suspense due to the largest CERA in history",
      "cn": "10. 五省议席因史上最大规模CERA仍悬而未决"
    },
    "intro": "海外西班牙人的投票将于本周末合并，可能会修改选举结果",
    "sentences": [
      {
        "id": 1,
        "es": "El voto de los españoles en el extranjero se incorpora este fin de semana y puede modificar el resultado de las elecciones generales del 29N.",
        "en": "The vote of Spaniards abroad is incorporated this weekend and can modify the result of the general elections on 29N.",
        "cn": "海外西班牙人的投票将于本周末合并，可能会修改29日的大选结果。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los escaños de cinco provincias, aún en vilo por el CERA más abultado de la historia",
        "en": "The seats of five provinces, still in suspense due to the largest CERA in history",
        "cn": "五省议席因史上最大规模CERA仍悬而未决",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "escaños",
        "pos": "voc.",
        "cn": "座位",
        "en": "seats",
        "example": "El voto de los españoles en el extranjero se incorpora este fin de semana y puede modificar el resultado de las elecciones generales del 29N.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "cinco",
        "pos": "voc.",
        "cn": "五",
        "en": "five",
        "example": "Los escaños de cinco provincias, aún en vilo por el CERA más abultado de la historia",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「escaños」在文中的表达",
      "detail": "「escaños」在本文语境下表示“座位”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「escaños」在文中的中文含义是？",
      "options": [
        "A. 座位",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「escaños」在此处意为：座位。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
