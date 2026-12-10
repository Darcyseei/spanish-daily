// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-10",
    "title": {
      "es": "Así es la vida de Jon Indurain, el hijo de Miguel Indurain: vende áticos y pisos de lujo en Madrid por más de un millón de euros",
      "en": "This is the life of Jon Indurain, the son of Miguel Indurain: he sells luxury penthouses and apartments in Madrid for more than a million euros",
      "cn": "01. 这就是米格尔·安杜兰 (Miguel Indurain) 的儿子乔恩·安杜兰 (Jon Indurain) 的生活：他在马德里以超过 100 万欧元的价格出售豪华顶层公寓和公寓"
    },
    "intro": "这位28岁的年轻人，在房地产领域奉献了两年，远离父亲的自行车，并取得了成就",
    "sentences": [
      {
        "id": 1,
        "es": "El joven, de 28 años, se dedica desde hace dos años al sector inmobiliario, lejos del ciclismo de su padre, y ha conseguido comprarse su primer piso.",
        "en": "The young man, 28 years old, has been working in the real estate sector for two years, away from his father's cycling, and has managed to buy his first apartment.",
        "cn": "这位28岁的年轻人已经在房地产行业工作了两年，远离父亲的自行车，并成功购买了他的第一套公寓。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Así es la vida de Jon Indurain, el hijo de Miguel Indurain: vende áticos y pisos de lujo en Madrid por más de un millón de euros",
        "en": "This is the life of Jon Indurain, the son of Miguel Indurain: he sells luxury penthouses and apartments in Madrid for more than a million euros",
        "cn": "这就是米格尔·安杜兰 (Miguel Indurain) 的儿子乔恩·安杜兰 (Jon Indurain) 的生活：他在马德里以超过 100 万欧元的价格出售豪华顶层公寓和公寓",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "indurain",
        "pos": "voc.",
        "cn": "靛兰",
        "en": "indurain",
        "example": "El joven, de 28 años, se dedica desde hace dos años al sector inmobiliario, lejos del ciclismo de su padre, y ha conseguido comprarse su primer piso.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "miguel",
        "pos": "voc.",
        "cn": "米格尔",
        "en": "Miguel",
        "example": "Así es la vida de Jon Indurain, el hijo de Miguel Indurain: vende áticos y pisos de lujo en Madrid por más de un millón de euros",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「indurain」在文中的表达",
      "detail": "「indurain」在本文语境下表示“靛兰”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「indurain」在文中的中文含义是？",
      "options": [
        "A. 靛兰",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「indurain」在此处意为：靛兰。"
    },
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "id": "story_2",
    "tag": "八卦 / 名人",
    "date": "2026-12-10",
    "title": {
      "es": "Dime tu signo del Zodiaco y te diré con qué famoso español pasarías una Nochevieja inolvidable",
      "en": "Tell me your zodiac sign and I will tell you which famous Spaniard you would spend an unforgettable New Year's Eve with.",
      "cn": "02. 告诉我你的星座，我会告诉你你会和哪位著名的西班牙人一起度过一个难忘的除夕夜。"
    },
    "intro": "拉明·亚马尔 (Lamine Yamal)、艾塔娜 (Aitana) 和大卫·布朗卡诺 (David Broncano) 都在告别这一年的名人名单上。本次选择是基于",
    "sentences": [
      {
        "id": 1,
        "es": "Lamine Yamal, Aitana y David Broncano figuran en la lista de famosos para despedir el año.",
        "en": "Lamine Yamal, Aitana and David Broncano are on the list of celebrities to say goodbye to the year.",
        "cn": "拉明·亚马尔 (Lamine Yamal)、艾塔娜 (Aitana) 和大卫·布朗卡诺 (David Broncano) 都在告别这一年的名人名单上。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Esta selección se ha basado en los rasgos tradicionalmente atribuidos a cada signo, los cuales ha tenido en cuenta la IA.",
        "en": "This selection has been based on the traits traditionally attributed to each sign, which the AI ​​has taken into account.",
        "cn": "这种选择是基于传统上每个星座的特征，人工智能也考虑到了这一点。",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "signo",
        "pos": "voc.",
        "cn": "符号",
        "en": "sign",
        "example": "Lamine Yamal, Aitana y David Broncano figuran en la lista de famosos para despedir el año.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "zodiaco",
        "pos": "voc.",
        "cn": "十二生肖",
        "en": "zodiac",
        "example": "Esta selección se ha basado en los rasgos tradicionalmente atribuidos a cada signo, los cuales ha tenido en cuenta la IA.",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「signo」在文中的表达",
      "detail": "「signo」在本文语境下表示“符号”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「signo」在文中的中文含义是？",
      "options": [
        "A. 符号",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「signo」在此处意为：符号。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-10",
    "title": {
      "es": "Judit Mascó denuncia que su hija recibió un ataque racista en las elecciones del 29N: \"No sabía que los negros podían votar\"",
      "en": "Judit Mascó denounces that her daughter received a racist attack in the 29N elections: \"I didn't know that black people could vote\"",
      "cn": "03. 朱迪特·马斯科谴责女儿在29N选举中受到种族主义攻击：“我不知道黑人也可以投票”"
    },
    "intro": "前模特透露了这些发生在选举日期间的事件。",
    "sentences": [
      {
        "id": 1,
        "es": "La exmodelo ha revelado estos hechos, ocurridos durante la jornada electoral.",
        "en": "The former model has revealed these events, which occurred during election day.",
        "cn": "前模特透露了这些发生在选举日期间的事件。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Judit Mascó denuncia que su hija recibió un ataque racista en las elecciones del 29N: \"No sabía que los negros podían votar\"",
        "en": "Judit Mascó denounces that her daughter received a racist attack in the 29N elections: \"I didn't know that black people could vote\"",
        "cn": "朱迪特·马斯科谴责女儿在29N选举中受到种族主义攻击：“我不知道黑人也可以投票”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "judit",
        "pos": "voc.",
        "cn": "朱迪特",
        "en": "judit",
        "example": "La exmodelo ha revelado estos hechos, ocurridos durante la jornada electoral.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "mascó",
        "pos": "voc.",
        "cn": "咀嚼过的",
        "en": "chewed",
        "example": "Judit Mascó denuncia que su hija recibió un ataque racista en las elecciones del 29N: \"No sabía que los negros podían votar\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「judit」在文中的表达",
      "detail": "「judit」在本文语境下表示“朱迪特”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「judit」在文中的中文含义是？",
      "options": [
        "A. 朱迪特",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「judit」在此处意为：朱迪特。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-10",
    "title": {
      "es": "El Atlético no levanta cabeza: no pasa del empate ante el PSV y se aleja del 'top-ocho' en Champions",
      "en": "Atlético does not raise its head: it does not go beyond the draw against PSV and moves away from the 'top-eight' in the Champions League",
      "cn": "04. 马竞不抬头：不超越与埃因霍温的平局，远离欧冠“八强”"
    },
    "intro": "西蒙尼的球队在客场战平埃因霍温后，仍然没有在客场取得胜利。",
    "sentences": [
      {
        "id": 1,
        "es": "Los de Simeone siguen sin sumar la victoria a domicilio en esta Champions tras sumar un empate ante el PSV.",
        "en": "Simeone's men still have not won away from home in this Champions League after a draw against PSV.",
        "cn": "西蒙尼的球队在客场战平埃因霍温后，仍然没有在客场取得胜利。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Atlético no levanta cabeza: no pasa del empate ante el PSV y se aleja del 'top-ocho' en Champions",
        "en": "Atlético does not raise its head: it does not go beyond the draw against PSV and moves away from the 'top-eight' in the Champions League",
        "cn": "马竞不抬头：不超越与埃因霍温的平局，远离欧冠“八强”",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "atlético",
        "pos": "voc.",
        "cn": "运动的",
        "en": "athletic",
        "example": "Los de Simeone siguen sin sumar la victoria a domicilio en esta Champions tras sumar un empate ante el PSV.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "levanta",
        "pos": "voc.",
        "cn": "举起",
        "en": "lift",
        "example": "El Atlético no levanta cabeza: no pasa del empate ante el PSV y se aleja del 'top-ocho' en Champions",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-10",
    "title": {
      "es": "Golpe de autoridad del Real Madrid en Champions: exhibición ante el Arsenal y primera victoria en el Emirates",
      "en": "Real Madrid's coup of authority in the Champions League: exhibition against Arsenal and first victory at the Emirates",
      "cn": "05. 皇马在欧冠联赛中的绝妙政变：对阵阿森纳的表演和酋长球场的首场胜利"
    },
    "intro": "白军在酋长球场占据统治地位，取得了对阵枪手的首场胜利，全取三分。",
    "sentences": [
      {
        "id": 1,
        "es": "Los blancos dominaron en el Emirates, donde consiguió su primera victoria ante los 'gunners', y se llevó los tres puntos para seguir líder en solitario de la máxima competición continental.",
        "en": "The whites dominated at the Emirates, where they achieved their first victory against the Gunners, and took the three points to remain the sole leader of the top continental competition.",
        "cn": "白军在酋长球场占据统治地位，取得了对阵枪手的首场胜利，并全取三分，继续保持大陆顶级赛事的唯一领先地位。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Golpe de autoridad del Real Madrid en Champions: exhibición ante el Arsenal y primera victoria en el Emirates",
        "en": "Real Madrid's coup of authority in the Champions League: exhibition against Arsenal and first victory at the Emirates",
        "cn": "皇马在欧冠联赛中的绝妙政变：对阵阿森纳的表演和酋长球场的首场胜利",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "golpe",
        "pos": "voc.",
        "cn": "砰",
        "en": "bang",
        "example": "Los blancos dominaron en el Emirates, donde consiguió su primera victoria ante los 'gunners', y se llevó los tres puntos para seguir líder en solitario de la máxima competición continental.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "autoridad",
        "pos": "voc.",
        "cn": "权威",
        "en": "authority",
        "example": "Golpe de autoridad del Real Madrid en Champions: exhibición ante el Arsenal y primera victoria en el Emirates",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「golpe」在文中的表达",
      "detail": "「golpe」在本文语境下表示“砰”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「golpe」在文中的中文含义是？",
      "options": [
        "A. 砰",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「golpe」在此处意为：砰。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-10",
    "title": {
      "es": "El Betis araña un polémico punto ante el Como de Fábregas y mantiene la esperanza de meterse en octavos de la Champions",
      "en": "Betis scratches a controversial point against Como de Fábregas and maintains the hope of reaching the round of 16 of the Champions League",
      "cn": "06. 贝蒂斯在对阵科莫德法布雷加斯的比赛中扳回一分，保住欧冠16强的希望"
    },
    "intro": "贝蒂克队在冠军联赛第6轮比赛中与拉卡图哈队互交白卷，因此他们的排名稍高一些",
    "sentences": [
      {
        "id": 1,
        "es": "El cuadro bético empató sin goles en La Cartuja en la jornada 6 de la Champions League, por lo que se sitúa un poco más cerca del ansiado top-8.",
        "en": "The Betic team drew goalless at La Cartuja on matchday 6 of the Champions League, so they are a little closer to the coveted top-8.",
        "cn": "贝蒂克队在冠军联赛第 6 场比赛中与拉卡图哈队互交白卷，因此他们离令人垂涎的前八名更近了一些。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Betis araña un polémico punto ante el Como de Fábregas y mantiene la esperanza de meterse en octavos de la Champions",
        "en": "Betis scratches a controversial point against Como de Fábregas and maintains the hope of reaching the round of 16 of the Champions League",
        "cn": "贝蒂斯在对阵科莫德法布雷加斯的比赛中扳回一分，保住欧冠16强的希望",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "betis",
        "pos": "voc.",
        "cn": "贝蒂斯",
        "en": "betis",
        "example": "El cuadro bético empató sin goles en La Cartuja en la jornada 6 de la Champions League, por lo que se sitúa un poco más cerca del ansiado top-8.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "araña",
        "pos": "voc.",
        "cn": "蜘蛛",
        "en": "spider",
        "example": "El Betis araña un polémico punto ante el Como de Fábregas y mantiene la esperanza de meterse en octavos de la Champions",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「betis」在文中的表达",
      "detail": "「betis」在本文语境下表示“贝蒂斯”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「betis」在文中的中文含义是？",
      "options": [
        "A. 贝蒂斯",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「betis」在此处意为：贝蒂斯。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-10",
    "title": {
      "es": "¿De dónde proviene la expresión ‘Entre bobos anda el juego’?",
      "en": "Where does the expression 'Between fools the game walks' come from?",
      "cn": "07. “傻瓜之间的游戏行走”这句话出自哪里？"
    },
    "intro": "“傻瓜与游戏之间”这句古老的西班牙谚语的起源、含义和历史",
    "sentences": [
      {
        "id": 1,
        "es": "Origen, significado e historia de la expresión «Entre bobos anda el juego», un antiguo refrán español popularizado por la comedia de Francisco de Rojas Zorrilla.",
        "en": "Origin, meaning and history of the expression \"Between fools and the game\", an old Spanish saying popularized by the comedy by Francisco de Rojas Zorrilla.",
        "cn": "“傻瓜与游戏之间”这句古老的西班牙谚语的起源、含义和历史，因弗朗西斯科·德·罗哈斯·索里利亚的喜剧而流行。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "¿De dónde proviene la expresión ‘Entre bobos anda el juego’?",
        "en": "Where does the expression 'Between fools the game walks' come from?",
        "cn": "“傻瓜之间的游戏行走”这句话出自哪里？",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "dónde",
        "pos": "voc.",
        "cn": "在哪里",
        "en": "where",
        "example": "Origen, significado e historia de la expresión «Entre bobos anda el juego», un antiguo refrán español popularizado por la comedia de Francisco de Rojas Zorrilla.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "proviene",
        "pos": "voc.",
        "cn": "来了",
        "en": "comes",
        "example": "¿De dónde proviene la expresión ‘Entre bobos anda el juego’?",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「dónde」在文中的表达",
      "detail": "「dónde」在本文语境下表示“在哪里”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「dónde」在文中的中文含义是？",
      "options": [
        "A. 在哪里",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「dónde」在此处意为：在哪里。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-10",
    "title": {
      "es": "Carlos Santana, Becky G y Maluma, entre los artistas favoritos de Barack Obama este 2026",
      "en": "Carlos Santana, Becky G and Maluma, among Barack Obama's favorite artists this 2026",
      "cn": "08. 卡洛斯·桑塔纳 (Carlos Santana)、贝基·G (Becky G) 和马鲁玛 (Maluma) 跻身巴拉克·奥巴马 (Barack Obama) 2026 年最喜欢的艺术家之列"
    },
    "intro": "这位美国前总统分享了他一生中留下深刻印象的传统歌曲清单。",
    "sentences": [
      {
        "id": 1,
        "es": "El expresidente de Estados Unidos ha compartido su tradicional listado de las canciones que le han marcado a lo largo del año.",
        "en": "The former president of the United States has shared his traditional list of the songs that have marked him throughout the year.",
        "cn": "这位美国前总统分享了他全年对他影响深远的传统歌曲清单。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Carlos Santana, Becky G y Maluma, entre los artistas favoritos de Barack Obama este 2026",
        "en": "Carlos Santana, Becky G and Maluma, among Barack Obama's favorite artists this 2026",
        "cn": "卡洛斯·桑塔纳 (Carlos Santana)、贝基·G (Becky G) 和马鲁玛 (Maluma) 跻身巴拉克·奥巴马 (Barack Obama) 2026 年最喜欢的艺术家之列",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "carlos",
        "pos": "voc.",
        "cn": "卡洛斯",
        "en": "Carlos",
        "example": "El expresidente de Estados Unidos ha compartido su tradicional listado de las canciones que le han marcado a lo largo del año.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "santana",
        "pos": "voc.",
        "cn": "桑塔纳",
        "en": "santana",
        "example": "Carlos Santana, Becky G y Maluma, entre los artistas favoritos de Barack Obama este 2026",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-10",
    "title": {
      "es": "El PP llama a Vox a entender \"el mandato\" de las urnas y asegura que no habrá \"ningún problema\" para compartir Gobierno",
      "en": "The PP calls on Vox to understand \"the mandate\" of the polls and assures that there will be \"no problem\" in sharing the Government",
      "cn": "09. 人民党呼吁 Vox 了解民意调查的“使命”，并保证分享政府信息“不会有任何问题”"
    },
    "intro": "Ester Muñoz 认为“直到最后一刻”仍有空间在 12 月 23 日 Vox 成立之前完成与 Vox 的协议。",
    "sentences": [
      {
        "id": 1,
        "es": "Ester Muñoz ve margen \"hasta última hora\" para cerrar los acuerdos con Vox de cara al 23 de diciembre, cuando se constituyen las Cortes y se eligen las presidencias del Congreso y el Senado.",
        "en": "Ester Muñoz sees room \"until the last minute\" to close the agreements with Vox ahead of December 23, when the Cortes are constituted and the presidencies of the Congress and the Senate are elected.",
        "cn": "Ester Muñoz 认为“直到最后一刻”仍有空间在 12 月 23 日之前与 Vox 达成协议，届时议会将组成，国会和参议院主席将被选举。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El PP llama a Vox a entender \"el mandato\" de las urnas y asegura que no habrá \"ningún problema\" para compartir Gobierno",
        "en": "The PP calls on Vox to understand \"the mandate\" of the polls and assures that there will be \"no problem\" in sharing the Government",
        "cn": "人民党呼吁 Vox 了解民意调查的“使命”，并保证分享政府信息“不会有任何问题”",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "llama",
        "pos": "voc.",
        "cn": "来电",
        "en": "calls",
        "example": "Ester Muñoz ve margen \"hasta última hora\" para cerrar los acuerdos con Vox de cara al 23 de diciembre, cuando se constituyen las Cortes y se eligen las presidencias del Congreso y el Senado.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "entender",
        "pos": "voc.",
        "cn": "理解",
        "en": "understand",
        "example": "El PP llama a Vox a entender \"el mandato\" de las urnas y asegura que no habrá \"ningún problema\" para compartir Gobierno",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「llama」在文中的表达",
      "detail": "「llama」在本文语境下表示“来电”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「llama」在文中的中文含义是？",
      "options": [
        "A. 来电",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「llama」在此处意为：来电。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-10",
    "title": {
      "es": "El \"veremos\" de Moncloa sobre el indulto a García Ortiz tensa la reunión entre Sánchez y Feijóo para el traspaso de poderes",
      "en": "Moncloa's \"we will see\" about the pardon for García Ortiz strains the meeting between Sánchez and Feijóo for the transfer of powers",
      "cn": "10. 蒙克洛亚对加西亚·奥尔蒂斯的赦免表示“我们拭目以待”，这让桑切斯和费约之间的权力移交会议变得紧张"
    },
    "intro": "费乔将在会议上提出热诺瓦向蒙克洛亚转会提出的 93 项要求，包括要求不要",
    "sentences": [
      {
        "id": 1,
        "es": "Feijóo llevará a la reunión las 93 exigencias que Génova remitió a Moncloa para el traspaso, incluida la petición de no aprobar indultos.",
        "en": "Feijóo will bring to the meeting the 93 demands that Génova sent to Moncloa for the transfer, including the request not to approve pardons.",
        "cn": "费乔将在会议上提出热诺瓦向蒙克洛亚提出的 93 项转会要求，其中包括不批准赦免的请求。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "El Gobierno las ha rechazado y acusa al PP de querer gobernar de forma \"anticipada\".",
        "en": "The Government has rejected them and accuses the PP of wanting to govern \"in advance.\"",
        "cn": "政府拒绝了他们的要求，并指责人民党想要“提前”执政。",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "veremos",
        "pos": "voc.",
        "cn": "我们会看到",
        "en": "we will see",
        "example": "Feijóo llevará a la reunión las 93 exigencias que Génova remitió a Moncloa para el traspaso, incluida la petición de no aprobar indultos.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "moncloa",
        "pos": "voc.",
        "cn": "蒙克洛亚",
        "en": "moncloa",
        "example": "El Gobierno las ha rechazado y acusa al PP de querer gobernar de forma \"anticipada\".",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「veremos」在文中的表达",
      "detail": "「veremos」在本文语境下表示“我们会看到”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「veremos」在文中的中文含义是？",
      "options": [
        "A. 我们会看到",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「veremos」在此处意为：我们会看到。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
