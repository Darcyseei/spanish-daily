// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-31",
    "title": {
      "es": "Tu horóscopo diario: jueves 31 de diciembre de 2026",
      "en": "Your daily horoscope: Thursday, December 31, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 31 日，星期四"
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
        "es": "Tu horóscopo diario: jueves 31 de diciembre de 2026",
        "en": "Your daily horoscope: Thursday, December 31, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 31 日，星期四",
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
        "example": "Tu horóscopo diario: jueves 31 de diciembre de 2026",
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
    "date": "2026-12-31",
    "title": {
      "es": "Rocío Carrasco, rotunda sobre su 'no' familia: \"No quiero pertenecer a ellos, solo quiero que me dejen en paz\"",
      "en": "Rocío Carrasco, adamant about her 'no' family: \"I don't want to belong to them, I just want them to leave me alone\"",
      "cn": "02. 罗西奥·卡拉斯科 (Rocío Carrasco) 对她的“不”家庭态度坚决：“我不想属于他们，我只是希望他们别打扰我”"
    },
    "intro": "歌手罗西奥·胡拉多的女儿向《RNE》保证，她不希望任何人有任何不好的事情，但她的家庭是一个“选举产生的家庭”。",
    "sentences": [
      {
        "id": 1,
        "es": "La hija de la cantante Rocío Jurado asegura en RNE que no desea nada malo a nadie, pero que la suya es una \"familia elegida\".",
        "en": "The daughter of the singer Rocío Jurado assures on RNE that she does not wish anything bad on anyone, but that hers is a \"chosen family.\"",
        "cn": "歌手罗西奥·胡拉多 (Rocío Jurado) 的女儿向 RNE 保证，她不希望任何人有任何不好的事情，但她的家庭是一个“选择的家庭”。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Rocío Carrasco, rotunda sobre su 'no' familia: \"No quiero pertenecer a ellos, solo quiero que me dejen en paz\"",
        "en": "Rocío Carrasco, adamant about her 'no' family: \"I don't want to belong to them, I just want them to leave me alone\"",
        "cn": "罗西奥·卡拉斯科 (Rocío Carrasco) 对她的“不”家庭态度坚决：“我不想属于他们，我只是希望他们别打扰我”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "rocío",
        "pos": "voc.",
        "cn": "露",
        "en": "dew",
        "example": "La hija de la cantante Rocío Jurado asegura en RNE que no desea nada malo a nadie, pero que la suya es una \"familia elegida\".",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "carrasco",
        "pos": "voc.",
        "cn": "卡拉斯科",
        "en": "carrasco",
        "example": "Rocío Carrasco, rotunda sobre su 'no' familia: \"No quiero pertenecer a ellos, solo quiero que me dejen en paz\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「rocío」在文中的表达",
      "detail": "「rocío」在本文语境下表示“露”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「rocío」在文中的中文含义是？",
      "options": [
        "A. 露",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「rocío」在此处意为：露。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-31",
    "title": {
      "es": "Patti Smith, la artista que casó literatura con Rock & roll, cumple 80 años en plena lucidez creativa",
      "en": "Patti Smith, the artist who married literature with Rock & roll, turns 80 in full creative lucidity",
      "cn": "03. 将文学与摇滚乐结合起来的艺术家帕蒂·史密斯 (Patti Smith) 80 岁了，创作依然清晰"
    },
    "intro": "这位歌手的生活令人兴奋，她有一个被收养的女儿，和音乐家弗雷德·史密斯有两个女儿，还有一份活跃的工作",
    "sentences": [
      {
        "id": 1,
        "es": "La cantante tiene una apasionante vida, con una hija que dio en adopción, dos con el músico Fred Smith, una labor activista y altruista y un pasado unido a los grandes del rock.",
        "en": "The singer has an exciting life, with a daughter that she gave up for adoption, two with the musician Fred Smith, an activist and altruistic work and a past linked to the greats of rock.",
        "cn": "这位歌手的生活令人兴奋，她有一个被收养的女儿，与音乐家弗雷德·史密斯 (Fred Smith) 育有两个女儿，她是一名积极分子和无私的工作人员，她的过去与摇滚巨星息息相关。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Patti Smith, la artista que casó literatura con Rock & roll, cumple 80 años en plena lucidez creativa",
        "en": "Patti Smith, the artist who married literature with Rock & roll, turns 80 in full creative lucidity",
        "cn": "将文学与摇滚乐结合起来的艺术家帕蒂·史密斯 (Patti Smith) 80 岁了，创作依然清晰",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "patti",
        "pos": "voc.",
        "cn": "小馅饼",
        "en": "patty",
        "example": "La cantante tiene una apasionante vida, con una hija que dio en adopción, dos con el músico Fred Smith, una labor activista y altruista y un pasado unido a los grandes del rock.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "smith",
        "pos": "voc.",
        "cn": "史密斯",
        "en": "Smith",
        "example": "Patti Smith, la artista que casó literatura con Rock & roll, cumple 80 años en plena lucidez creativa",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「patti」在文中的表达",
      "detail": "「patti」在本文语境下表示“小馅饼”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「patti」在文中的中文含义是？",
      "options": [
        "A. 小馅饼",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「patti」在此处意为：小馅饼。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-31",
    "title": {
      "es": "Alcaraz aplasta a Zverev en la final de consolación del Six Kings Slam para cerrar 2026 con un gran tenis",
      "en": "Alcaraz crushes Zverev in the consolation final of the Six Kings Slam to close 2026 with great tennis",
      "cn": "04. 阿尔卡拉斯在六王大满贯安慰决赛中击败兹维列夫，以精彩的网球结束 2026 年"
    },
    "intro": "这位西班牙网球选手在半决赛中输给了洛伦佐·穆塞蒂，他以两盘击败了世界排名第一的选手，并取得了胜利。",
    "sentences": [
      {
        "id": 1,
        "es": "El tenista español, que había caído en semifinales ante Lorenzo Musetti, derrotó al número uno del mundo en dos sets y poco más de una hora de partido.",
        "en": "The Spanish tennis player, who had fallen in the semifinals against Lorenzo Musetti, defeated the world number one in two sets and just over an hour of play.",
        "cn": "这位在半决赛中输给洛伦佐·穆塞蒂的西班牙网球选手，在仅仅一个多小时的比赛中，以两盘击败了世界排名第一的选手。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Alcaraz aplasta a Zverev en la final de consolación del Six Kings Slam para cerrar 2026 con un gran tenis",
        "en": "Alcaraz crushes Zverev in the consolation final of the Six Kings Slam to close 2026 with great tennis",
        "cn": "阿尔卡拉斯在六王大满贯安慰决赛中击败兹维列夫，以精彩的网球结束 2026 年",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "alcaraz",
        "pos": "voc.",
        "cn": "阿尔卡拉斯",
        "en": "alcaraz",
        "example": "El tenista español, que había caído en semifinales ante Lorenzo Musetti, derrotó al número uno del mundo en dos sets y poco más de una hora de partido.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "aplasta",
        "pos": "voc.",
        "cn": "压垮",
        "en": "crushes",
        "example": "Alcaraz aplasta a Zverev en la final de consolación del Six Kings Slam para cerrar 2026 con un gran tenis",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「alcaraz」在文中的表达",
      "detail": "「alcaraz」在本文语境下表示“阿尔卡拉斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「alcaraz」在文中的中文含义是？",
      "options": [
        "A. 阿尔卡拉斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「alcaraz」在此处意为：阿尔卡拉斯。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-31",
    "title": {
      "es": "Lorenzo Musetti se lleva los seis millones de dólares del Six Kings Slam tras imponerse en la final a Novak Djokovic",
      "en": "Lorenzo Musetti wins the six million dollars from the Six Kings Slam after beating Novak Djokovic in the final",
      "cn": "05. 洛伦佐·穆塞蒂在决赛中击败诺瓦克·德约科维奇，赢得六大满贯六百万美元奖金"
    },
    "intro": "这位意大利网球运动员在最赚钱的网球友谊赛决赛中击败了塞尔维亚人，尽管他以",
    "sentences": [
      {
        "id": 1,
        "es": "El tenista italiano se impuso al serbio en la final del torneo amistoso más lucrativo del tenis a pesar de ingresar como sustituto de última hora.",
        "en": "The Italian tennis player beat the Serbian in the final of the most lucrative friendly tournament in tennis despite entering as a last-minute substitute.",
        "cn": "这位意大利网球运动员尽管在最后一刻替补出场，但还是在这场最赚钱的网球友谊赛的决赛中击败了塞尔维亚人。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lorenzo Musetti se lleva los seis millones de dólares del Six Kings Slam tras imponerse en la final a Novak Djokovic",
        "en": "Lorenzo Musetti wins the six million dollars from the Six Kings Slam after beating Novak Djokovic in the final",
        "cn": "洛伦佐·穆塞蒂在决赛中击败诺瓦克·德约科维奇，赢得六大满贯六百万美元奖金",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lorenzo",
        "pos": "voc.",
        "cn": "洛伦佐",
        "en": "Lorenzo",
        "example": "El tenista italiano se impuso al serbio en la final del torneo amistoso más lucrativo del tenis a pesar de ingresar como sustituto de última hora.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "musetti",
        "pos": "voc.",
        "cn": "穆塞蒂",
        "en": "musetti",
        "example": "Lorenzo Musetti se lleva los seis millones de dólares del Six Kings Slam tras imponerse en la final a Novak Djokovic",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-31",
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
    "date": "2026-12-31",
    "title": {
      "es": "Descienden las visitas a los museos estatales por segundo año consecutivo: han recibido a 2.726.944 visitantes",
      "en": "Visits to state museums decrease for the second consecutive year: they have received 2,726,944 visitors",
      "cn": "07. 州立博物馆的参观人数连续第二年下降：共接待游客 2,726,944 人次"
    },
    "intro": "参观人数最多的仍然是马德里的国家考古博物馆。",
    "sentences": [
      {
        "id": 1,
        "es": "El más visitado ha sido, un año más, el Arqueológico Nacional, en Madrid.",
        "en": "The most visited has been, once again, the National Archaeological Museum, in Madrid.",
        "cn": "参观人数最多的仍然是马德里的国家考古博物馆。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Descienden las visitas a los museos estatales por segundo año consecutivo: han recibido a 2.726.944 visitantes",
        "en": "Visits to state museums decrease for the second consecutive year: they have received 2,726,944 visitors",
        "cn": "州立博物馆的参观人数连续第二年下降：共接待游客 2,726,944 人次",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "descienden",
        "pos": "voc.",
        "cn": "他们下降",
        "en": "they descend",
        "example": "El más visitado ha sido, un año más, el Arqueológico Nacional, en Madrid.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "visitas",
        "pos": "voc.",
        "cn": "访问",
        "en": "visits",
        "example": "Descienden las visitas a los museos estatales por segundo año consecutivo: han recibido a 2.726.944 visitantes",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「descienden」在文中的表达",
      "detail": "「descienden」在本文语境下表示“他们下降”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「descienden」在文中的中文含义是？",
      "options": [
        "A. 他们下降",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「descienden」在此处意为：他们下降。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-31",
    "title": {
      "es": "¿Cuál es el origen de la pandereta?",
      "en": "What is the origin of the tambourine?",
      "cn": "08. 手鼓的起源是什么？"
    },
    "intro": "虽然我们将它与圣诞节联系在一起，但它的起源可以追溯到基督教诞生前的几千年。",
    "sentences": [
      {
        "id": 1,
        "es": "Aunque lo asociamos con la Navidad, su origen se remonta a varios milenios antes del nacimiento del cristianismo.",
        "en": "Although we associate it with Christmas, its origin dates back to several millennia before the birth of Christianity.",
        "cn": "虽然我们将它与圣诞节联系在一起，但它的起源可以追溯到基督教诞生前的几千年。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "¿Cuál es el origen de la pandereta?",
        "en": "What is the origin of the tambourine?",
        "cn": "手鼓的起源是什么？",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "origen",
        "pos": "voc.",
        "cn": "起源",
        "en": "origin",
        "example": "Aunque lo asociamos con la Navidad, su origen se remonta a varios milenios antes del nacimiento del cristianismo.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "pandereta",
        "pos": "voc.",
        "cn": "手鼓",
        "en": "tambourine",
        "example": "¿Cuál es el origen de la pandereta?",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「origen」在文中的表达",
      "detail": "「origen」在本文语境下表示“起源”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「origen」在文中的中文含义是？",
      "options": [
        "A. 起源",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「origen」在此处意为：起源。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-31",
    "title": {
      "es": "España propone que solo Cataluña acoja la sede de la gigafactoría de IA europea y aparca el proyecto de una 'doble sede' junto a Madrid",
      "en": "Spain proposes that only Catalonia host the headquarters of the European AI gigafactory and parks the project of a 'double headquarters' next to Madrid",
      "cn": "09. 西班牙提议仅加泰罗尼亚设立欧洲人工智能超级工厂总部并将“双总部”项目停放在马德里旁边"
    },
    "intro": "预计该基础设施可容纳数千个下一代处理器，以便能够训练大型模型。",
    "sentences": [
      {
        "id": 1,
        "es": "Se prevé que la infraestructura pueda alojar miles de procesadores de última generación para poder entrenar grandes modelos de inteligencia artificial.",
        "en": "The infrastructure is expected to be able to host thousands of next-generation processors to train large artificial intelligence models.",
        "cn": "该基础设施预计将能够容纳数千个下一代处理器来训练大型人工智能模型。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "España propone que solo Cataluña acoja la sede de la gigafactoría de IA europea y aparca el proyecto de una 'doble sede' junto a Madrid",
        "en": "Spain proposes that only Catalonia host the headquarters of the European AI gigafactory and parks the project of a 'double headquarters' next to Madrid",
        "cn": "西班牙提议仅加泰罗尼亚设立欧洲人工智能超级工厂总部并将“双总部”项目停放在马德里旁边",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "españa",
        "pos": "voc.",
        "cn": "西班牙",
        "en": "Spain",
        "example": "Se prevé que la infraestructura pueda alojar miles de procesadores de última generación para poder entrenar grandes modelos de inteligencia artificial.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "propone",
        "pos": "voc.",
        "cn": "提议",
        "en": "proposes",
        "example": "España propone que solo Cataluña acoja la sede de la gigafactoría de IA europea y aparca el proyecto de una 'doble sede' junto a Madrid",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-31",
    "title": {
      "es": "El acuerdo de PP y Vox, en terreno incierto: Feijóo empuja para gobernar juntos y Abascal no descarta un apoyo \"ley a ley\"",
      "en": "The PP and Vox agreement, on uncertain ground: Feijóo pushes to govern together and Abascal does not rule out \"law by law\" support",
      "cn": "10. PP 和 Vox 协议的基础不确定：Feijóo 推动共同治理，Abascal 不排除“依法治国”的支持"
    },
    "intro": "就职前两周，费约保证阿巴斯卡在辩论中的支持，但他们尚未达成协议",
    "sentences": [
      {
        "id": 1,
        "es": "A dos semanas de la investidura, Feijóo se garantiza el apoyo de Abascal en el debate pero aún no han cerrado el acuerdo programático; el presidente de Vox asegura que todos los escenarios están abiertos.",
        "en": "Two weeks before the investiture, Feijóo guarantees Abascal's support in the debate but they have not yet closed the programmatic agreement; The president of Vox assures that all scenarios are open.",
        "cn": "就职前两周，费约保证阿巴斯卡在辩论中的支持，但他们尚未达成纲领性协议； Vox 总裁保证所有场景都是开放的。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "El acuerdo de PP y Vox, en terreno incierto: Feijóo empuja para gobernar juntos y Abascal no descarta un apoyo \"ley a ley\"",
        "en": "The PP and Vox agreement, on uncertain ground: Feijóo pushes to govern together and Abascal does not rule out \"law by law\" support",
        "cn": "PP 和 Vox 协议的基础不确定：Feijóo 推动共同治理，Abascal 不排除“依法治国”的支持",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "acuerdo",
        "pos": "voc.",
        "cn": "协议",
        "en": "agreement",
        "example": "A dos semanas de la investidura, Feijóo se garantiza el apoyo de Abascal en el debate pero aún no han cerrado el acuerdo programático; el presidente de Vox asegura que todos los escenarios están abiertos.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "terreno",
        "pos": "voc.",
        "cn": "土地",
        "en": "land",
        "example": "El acuerdo de PP y Vox, en terreno incierto: Feijóo empuja para gobernar juntos y Abascal no descarta un apoyo \"ley a ley\"",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「acuerdo」在文中的表达",
      "detail": "「acuerdo」在本文语境下表示“协议”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「acuerdo」在文中的中文含义是？",
      "options": [
        "A. 协议",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「acuerdo」在此处意为：协议。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
