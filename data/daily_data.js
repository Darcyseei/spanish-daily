// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "tag": "Cultura Pop",
    "title": {
      "es": "Shakira lanza nuevo álbum y rompe récords",
      "en": "Shakira releases a new album and breaks records",
      "cn": "01. 夏奇拉发布新专辑并打破纪录"
    },
    "intro": "哥伦比亚天后夏奇拉又出新歌了，全球歌迷都非常兴奋。",
    "sentences": [
      {
        "id": 1,
        "es": "Shakira ha publicado su nuevo álbum esta semana.",
        "en": "Shakira has released her new album this week.",
        "cn": "夏奇拉本周发布了她的新专辑。",
        "audio": "./assets/audios/story_1_s1.mp3"
      },
      {
        "id": 2,
        "es": "Sus canciones son muy populares en todas las radios.",
        "en": "Her songs are very popular on all the radio stations.",
        "cn": "她的歌在所有电台都很受欢迎。",
        "audio": "./assets/audios/story_1_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "publicar",
        "pos": "v.",
        "cn": "发布，出版",
        "en": "to publish/release",
        "example": "Ella va a publicar un libro pronto.",
        "audio": "./assets/audios/vocab_story_1_1.mp3"
      },
      {
        "word": "popular",
        "pos": "adj.",
        "cn": "受欢迎的",
        "en": "popular",
        "example": "Es un cantante muy popular.",
        "audio": "./assets/audios/vocab_story_1_2.mp3"
      }
    ],
    "grammar": {
      "point": "现在完成时 (Pretérito Perfecto)",
      "detail": "用于描述最近发生的动作，结构为 haber + 过去分词。"
    },
    "quiz": {
      "question": "¿Qué ha hecho Shakira esta semana?",
      "options": [
        "A. Ha publicado un álbum",
        "B. Ha comido pizza",
        "C. Ha viajado a China"
      ],
      "correct_index": 0,
      "explanation": "文中明确提到她发布了新专辑。"
    },
    "id": "story_1",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_1_normal.mp3",
    "audio_full_slow": "./assets/audios/story_1_slow.mp3"
  },
  {
    "tag": "Deportes",
    "title": {
      "es": "Carlos Alcaraz gana un torneo importante",
      "en": "Carlos Alcaraz wins a major tournament",
      "cn": "02. 卡洛斯·阿尔卡拉斯赢得重要赛事"
    },
    "intro": "西班牙网球小天才阿尔卡拉斯又赢了一场精彩的比赛。",
    "sentences": [
      {
        "id": 1,
        "es": "Carlos Alcaraz juega al tenis de forma increíble.",
        "en": "Carlos Alcaraz plays tennis in an incredible way.",
        "cn": "卡洛斯·阿尔卡拉斯打网球的方式令人难以置信。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Él quiere ser el número uno del mundo.",
        "en": "He wants to be the world number one.",
        "cn": "他想成为世界第一。",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "tenis",
        "pos": "n.m.",
        "cn": "网球",
        "en": "tennis",
        "example": "Juego al tenis los sábados.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "ganar",
        "pos": "v.",
        "cn": "赢，获得",
        "en": "to win",
        "example": "Quiero ganar el partido hoy.",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "动词 querer + inf.",
      "detail": "querer 后接动词原形表示“想做某事”。"
    },
    "quiz": {
      "question": "¿Qué deporte practica Carlos Alcaraz?",
      "options": [
        "A. Tenis",
        "B. Fútbol",
        "C. Baloncesto"
      ],
      "correct_index": 0,
      "explanation": "阿尔卡拉斯是一位著名的职业网球运动员。"
    },
    "id": "story_2",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "tag": "Gastronomía",
    "title": {
      "es": "La hora de la merienda: churros con chocolate",
      "en": "Snack time: churros with chocolate",
      "cn": "03. 下午茶时间：西班牙油条配巧克力"
    },
    "intro": "在西班牙，下午吃油条蘸巧克力是大家最喜欢的传统。",
    "sentences": [
      {
        "id": 1,
        "es": "A los españoles les encantan los churros con chocolate.",
        "en": "Spaniards love churros with chocolate.",
        "cn": "西班牙人非常喜欢吃巧克力油条。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Es una merienda deliciosa para el invierno.",
        "en": "It is a delicious snack for winter.",
        "cn": "这是冬季美味的下午茶。",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "merienda",
        "pos": "n.f.",
        "cn": "下午茶，点心",
        "en": "afternoon snack",
        "example": "Tomo una merienda a las cinco.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "delicioso",
        "pos": "adj.",
        "cn": "美味的",
        "en": "delicious",
        "example": "Este pastel está delicioso.",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "Gustar 的用法",
      "detail": "A + 人称代词 + les + encantan + 名词复数。"
    },
    "quiz": {
      "question": "¿Cuándo se comen churros tradicionalmente?",
      "options": [
        "A. En la merienda",
        "B. En el desayuno solo",
        "C. Nunca"
      ],
      "correct_index": 0,
      "explanation": "油条通常作为下午茶或早餐食用。"
    },
    "id": "story_3",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "tag": "Cultura",
    "title": {
      "es": "El éxito de las series españolas en Netflix",
      "en": "The success of Spanish series on Netflix",
      "cn": "04. 西班牙剧集在网飞的热度"
    },
    "intro": "你知道吗？很多西班牙电视剧在全世界都很火！",
    "sentences": [
      {
        "id": 1,
        "es": "Las series españolas tienen muchos fans en todo el mundo.",
        "en": "Spanish series have many fans all over the world.",
        "cn": "西班牙剧集在全世界拥有很多粉丝。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "La gente ve estas series para practicar español.",
        "en": "People watch these series to practice Spanish.",
        "cn": "人们看这些剧集来练习西班牙语。",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "serie",
        "pos": "n.f.",
        "cn": "电视剧",
        "en": "series",
        "example": "Mi serie favorita es muy larga.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "mundo",
        "pos": "n.m.",
        "cn": "世界",
        "en": "world",
        "example": "Viajo por todo el mundo.",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "Para + Infinitivo",
      "detail": "表示目的，意为“为了做某事”。"
    },
    "quiz": {
      "question": "¿Para qué ve la gente series?",
      "options": [
        "A. Para practicar español",
        "B. Para dormir",
        "C. Para cocinar"
      ],
      "correct_index": 0,
      "explanation": "看剧是练习外语的一种好方法。"
    },
    "id": "story_4",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "tag": "Tradiciones",
    "title": {
      "es": "La fiesta de las tapas en Madrid",
      "en": "The tapas festival in Madrid",
      "cn": "05. 马德里的塔帕斯节"
    },
    "intro": "去西班牙旅游一定要尝试各种各样的塔帕斯（Tapas）。",
    "sentences": [
      {
        "id": 1,
        "es": "Ir de tapas es una tradición muy divertida.",
        "en": "Going for tapas is a very fun tradition.",
        "cn": "去吃塔帕斯是一种非常有趣的传统。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Puedes probar comida diferente en cada bar.",
        "en": "You can try different food in every bar.",
        "cn": "你可以在每家酒吧品尝不同的食物。",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "probar",
        "pos": "v.",
        "cn": "尝试，品尝",
        "en": "to try/taste",
        "example": "Quiero probar esta carne.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "tradición",
        "pos": "n.f.",
        "cn": "传统",
        "en": "tradition",
        "example": "Es una tradición familiar.",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "Poder + Infinitivo",
      "detail": "表示“能够做某事”。"
    },
    "quiz": {
      "question": "¿Qué puedes hacer en los bares?",
      "options": [
        "A. Probar comida",
        "B. Dormir",
        "C. Correr"
      ],
      "correct_index": 0,
      "explanation": "Tapas 是一种西班牙小吃，适合在酒吧品尝。"
    },
    "id": "story_5",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "tag": "Música",
    "title": {
      "es": "Rosalía y su nuevo estilo musical",
      "en": "Rosalía and her new musical style",
      "cn": "06. 罗莎莉亚与她的新音乐风格"
    },
    "intro": "罗莎莉亚改变了弗拉门戈音乐，让它变得更现代。",
    "sentences": [
      {
        "id": 1,
        "es": "Rosalía mezcla música moderna con flamenco tradicional.",
        "en": "Rosalía mixes modern music with traditional flamenco.",
        "cn": "罗莎莉亚将现代音乐与传统弗拉门戈混合在一起。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Su voz es única y muy especial.",
        "en": "Her voice is unique and very special.",
        "cn": "她的声音独特且非常特别。",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "voz",
        "pos": "n.f.",
        "cn": "嗓音",
        "en": "voice",
        "example": "Tiene una voz muy bonita.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "mezclar",
        "pos": "v.",
        "cn": "混合",
        "en": "to mix",
        "example": "Mezclo agua con azúcar.",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "形容词位置",
      "detail": "形容词通常放在名词后面（如 música moderna）。"
    },
    "quiz": {
      "question": "¿Qué mezcla Rosalía?",
      "options": [
        "A. Música moderna y flamenco",
        "B. Agua y aceite",
        "C. Libros y música"
      ],
      "correct_index": 0,
      "explanation": "罗莎莉亚的音乐特色是融合了传统与现代元素。"
    },
    "id": "story_6",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "tag": "Vida cotidiana",
    "title": {
      "es": "El horario de los españoles: ¿tarde o temprano?",
      "en": "The Spanish schedule: late or early?",
      "cn": "07. 西班牙人的作息：晚还是早？"
    },
    "intro": "西班牙人的生活节奏比其他国家要晚一些。",
    "sentences": [
      {
        "id": 1,
        "es": "En España, la gente cena tarde, a las nueve o diez.",
        "en": "In Spain, people eat dinner late, at nine or ten.",
        "cn": "在西班牙，人们吃晚餐很晚，在九点或十点。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "Es un horario diferente al de otros países.",
        "en": "It is a different schedule from other countries.",
        "cn": "这是一个不同于其他国家的作息时间。",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "cenar",
        "pos": "v.",
        "cn": "吃晚餐",
        "en": "to eat dinner",
        "example": "Ceno con mi familia.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "horario",
        "pos": "n.m.",
        "cn": "时间表，作息",
        "en": "schedule",
        "example": "Tengo un horario apretado.",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "时间表达",
      "detail": "使用 'a las' + 时间来表示具体的时刻。"
    },
    "quiz": {
      "question": "¿A qué hora cenan los españoles?",
      "options": [
        "A. Tarde",
        "B. Temprano",
        "C. Al mediodía"
      ],
      "correct_index": 0,
      "explanation": "西班牙的晚餐时间通常在晚上9点之后。"
    },
    "id": "story_7",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "tag": "Curiosidades",
    "title": {
      "es": "El jamón ibérico: un tesoro español",
      "en": "Iberian ham: a Spanish treasure",
      "cn": "08. 伊比利亚火腿：西班牙的瑰宝"
    },
    "intro": "西班牙的火腿闻名世界，尝过的人都说好。",
    "sentences": [
      {
        "id": 1,
        "es": "El jamón ibérico es muy famoso en todo el mundo.",
        "en": "Iberian ham is very famous all over the world.",
        "cn": "伊比利亚火腿在全世界都非常出名。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Es un producto de muy alta calidad.",
        "en": "It is a very high quality product.",
        "cn": "这是一种高质量的产品。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "famoso",
        "pos": "adj.",
        "cn": "著名的",
        "en": "famous",
        "example": "Madrid es una ciudad famosa.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "calidad",
        "pos": "n.f.",
        "cn": "质量",
        "en": "quality",
        "example": "Esta fruta tiene mucha calidad.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "Ser 的用法",
      "detail": "用于描述事物的本质属性（如：火腿是著名的）。"
    },
    "quiz": {
      "question": "¿Qué es el jamón ibérico?",
      "options": [
        "A. Un producto de calidad",
        "B. Una fruta",
        "C. Un coche"
      ],
      "correct_index": 0,
      "explanation": "火腿是西班牙著名的美食产品。"
    },
    "id": "story_8",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "tag": "Tecnología",
    "title": {
      "es": "Las redes sociales en Latinoamérica",
      "en": "Social media in Latin America",
      "cn": "09. 拉丁美洲的社交媒体"
    },
    "intro": "拉美人非常喜欢使用社交媒体分享生活。",
    "sentences": [
      {
        "id": 1,
        "es": "En Latinoamérica, todos usan las redes sociales.",
        "en": "In Latin America, everyone uses social media.",
        "cn": "在拉丁美洲，每个人都使用社交媒体。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Es la mejor forma de conectar con amigos.",
        "en": "It is the best way to connect with friends.",
        "cn": "这是与朋友联系的最佳方式。",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "redes sociales",
        "pos": "n.f.pl.",
        "cn": "社交媒体",
        "en": "social media",
        "example": "Uso las redes sociales cada día.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "conectar",
        "pos": "v.",
        "cn": "连接，联系",
        "en": "to connect",
        "example": "Quiero conectar con mis amigos.",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "定冠词用法",
      "detail": "Las redes sociales (复数名词前加定冠词)。"
    },
    "quiz": {
      "question": "¿Para qué usan las redes sociales?",
      "options": [
        "A. Para conectar con amigos",
        "B. Para estudiar matemáticas",
        "C. Para nadar"
      ],
      "correct_index": 0,
      "explanation": "社交媒体的主要功能是人际沟通。"
    },
    "id": "story_9",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "tag": "Vida cotidiana",
    "title": {
      "es": "Aprender español es una aventura",
      "en": "Learning Spanish is an adventure",
      "cn": "10. 学习西班牙语是一场冒险"
    },
    "intro": "学习一门新语言会让你打开新世界的大门。",
    "sentences": [
      {
        "id": 1,
        "es": "Aprender español es divertido y útil.",
        "en": "Learning Spanish is fun and useful.",
        "cn": "学习西班牙语既有趣又有用。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Puedes hablar con muchas personas nuevas.",
        "en": "You can talk with many new people.",
        "cn": "你可以和许多新朋友聊天。",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "aprender",
        "pos": "v.",
        "cn": "学习",
        "en": "to learn",
        "example": "Quiero aprender español bien.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "útil",
        "pos": "adj.",
        "cn": "有用的",
        "en": "useful",
        "example": "Este libro es muy útil.",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "动词原形作主语",
      "detail": "Aprender (学习) 放在句首作为主语。"
    },
    "quiz": {
      "question": "¿Cómo es aprender español?",
      "options": [
        "A. Divertido y útil",
        "B. Aburrido",
        "C. Difícil siempre"
      ],
      "correct_index": 0,
      "explanation": "学习语言是一个积极且有益的过程。"
    },
    "id": "story_10",
    "date": "2026-12-16",
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
