// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-27",
    "title": {
      "es": "Tu horóscopo diario: domingo 27 de diciembre de 2026",
      "en": "Your daily horoscope: Sunday, December 27, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 27 日星期日"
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
        "es": "Tu horóscopo diario: domingo 27 de diciembre de 2026",
        "en": "Your daily horoscope: Sunday, December 27, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 27 日星期日",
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
        "example": "Tu horóscopo diario: domingo 27 de diciembre de 2026",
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
    "date": "2026-12-27",
    "title": {
      "es": "Anabel Alonso habla de su hijo y confiesa cómo afronta la Navidad: \"Me está dando una vida\"",
      "en": "Anabel Alonso talks about her son and confesses how she faces Christmas: \"He is giving me a life\"",
      "cn": "02. 安娜贝尔·阿隆索谈论她的儿子并坦白她如何面对圣诞节：“他给了我生命”"
    },
    "intro": "自从成为母亲后，这位女演员又恢复了对圣诞节的热情。",
    "sentences": [
      {
        "id": 1,
        "es": "La actriz ha recuperado la ilusión por la Navidad desde que es madre.",
        "en": "The actress has regained her enthusiasm for Christmas since she became a mother.",
        "cn": "自从成为母亲后，这位女演员又恢复了对圣诞节的热情。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Anabel Alonso habla de su hijo y confiesa cómo afronta la Navidad: \"Me está dando una vida\"",
        "en": "Anabel Alonso talks about her son and confesses how she faces Christmas: \"He is giving me a life\"",
        "cn": "安娜贝尔·阿隆索谈论她的儿子并坦白她如何面对圣诞节：“他给了我生命”",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "anabel",
        "pos": "voc.",
        "cn": "安娜贝尔",
        "en": "Anabel",
        "example": "La actriz ha recuperado la ilusión por la Navidad desde que es madre.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "alonso",
        "pos": "voc.",
        "cn": "阿隆索",
        "en": "alonso",
        "example": "Anabel Alonso habla de su hijo y confiesa cómo afronta la Navidad: \"Me está dando una vida\"",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「anabel」在文中的表达",
      "detail": "「anabel」在本文语境下表示“安娜贝尔”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「anabel」在文中的中文含义是？",
      "options": [
        "A. 安娜贝尔",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「anabel」在此处意为：安娜贝尔。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-27",
    "title": {
      "es": "Amador Mohedano desvela con quién ha pasado la Navidad: \"Yo nunca estoy solo\"",
      "en": "Amador Mohedano reveals who he spent Christmas with: \"I am never alone\"",
      "cn": "03. 阿马多尔·莫赫达诺 (Amador Mohedano) 透露与谁一起度过圣诞节：“我从不孤单”"
    },
    "intro": "罗西奥·胡拉多 (Rocío Jurado) 的兄弟这些天与儿子和杰奎琳 (Jacqueline) 在一起。",
    "sentences": [
      {
        "id": 1,
        "es": "El hermano de Rocío Jurado está pasando estos días junto a su hijo y a Jacqueline.",
        "en": "Rocío Jurado's brother is spending these days with his son and Jacqueline.",
        "cn": "罗西奥·胡拉多 (Rocío Jurado) 的兄弟这些天与儿子和杰奎琳 (Jacqueline) 在一起。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Amador Mohedano desvela con quién ha pasado la Navidad: \"Yo nunca estoy solo\"",
        "en": "Amador Mohedano reveals who he spent Christmas with: \"I am never alone\"",
        "cn": "阿马多尔·莫赫达诺 (Amador Mohedano) 透露与谁一起度过圣诞节：“我从不孤单”",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "amador",
        "pos": "voc.",
        "cn": "情人",
        "en": "lover",
        "example": "El hermano de Rocío Jurado está pasando estos días junto a su hijo y a Jacqueline.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "mohedano",
        "pos": "voc.",
        "cn": "莫希丹人",
        "en": "mohedan",
        "example": "Amador Mohedano desvela con quién ha pasado la Navidad: \"Yo nunca estoy solo\"",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「amador」在文中的表达",
      "detail": "「amador」在本文语境下表示“情人”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「amador」在文中的中文含义是？",
      "options": [
        "A. 情人",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「amador」在此处意为：情人。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-27",
    "title": {
      "es": "La defensa de Óscar Freire recurre el auto de prisión y pide su salida de la cárcel",
      "en": "Óscar Freire's defense appeals the prison order and asks for his release from prison",
      "cn": "04. 奥斯卡·弗莱雷的辩护律师对监狱命令提出上诉，并要求将他释放出狱"
    },
    "intro": "通过某种控制措施，可以释放这名前自行车手。",
    "sentences": [
      {
        "id": 1,
        "es": "El exciclista podría salir en libertad con algún tipo de medida de control.",
        "en": "The ex-cyclist could be released with some type of control measure.",
        "cn": "通过某种控制措施，可以释放这名前自行车手。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "La defensa de Óscar Freire recurre el auto de prisión y pide su salida de la cárcel",
        "en": "Óscar Freire's defense appeals the prison order and asks for his release from prison",
        "cn": "奥斯卡·弗莱雷的辩护律师对监狱命令提出上诉，并要求将他释放出狱",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "defensa",
        "pos": "voc.",
        "cn": "防御",
        "en": "defense",
        "example": "El exciclista podría salir en libertad con algún tipo de medida de control.",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "óscar",
        "pos": "voc.",
        "cn": "奥斯卡",
        "en": "oscar",
        "example": "La defensa de Óscar Freire recurre el auto de prisión y pide su salida de la cárcel",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「defensa」在文中的表达",
      "detail": "「defensa」在本文语境下表示“防御”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「defensa」在文中的中文含义是？",
      "options": [
        "A. 防御",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「defensa」在此处意为：防御。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-27",
    "title": {
      "es": "LeBron y Bronny James, primer duelo padre-hijo en la historia de la NBA: \"Uno ni siquiera sueña con algo así\"",
      "en": "LeBron and Bronny James, first father-son duel in NBA history: \"You don't even dream of something like that\"",
      "cn": "05. 勒布朗和布朗尼·詹姆斯，NBA历史上第一场父子对决：“你做梦也想不到这样的事情”"
    },
    "intro": "两人在湖人队与76人队比赛的第四节在场上短暂相遇。",
    "sentences": [
      {
        "id": 1,
        "es": "Ambos coincidieron brevemente en la pista en el último cuarto del partido entre los Lakers y los 76ers.",
        "en": "The two met briefly on the court in the fourth quarter of the game between the Lakers and the 76ers.",
        "cn": "两人在湖人队与76人队比赛的第四节在场上短暂相遇。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "LeBron y Bronny James, primer duelo padre-hijo en la historia de la NBA: \"Uno ni siquiera sueña con algo así\"",
        "en": "LeBron and Bronny James, first father-son duel in NBA history: \"You don't even dream of something like that\"",
        "cn": "勒布朗和布朗尼·詹姆斯，NBA历史上第一场父子对决：“你做梦也想不到这样的事情”",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "lebron",
        "pos": "voc.",
        "cn": "勒布朗",
        "en": "lebron",
        "example": "Ambos coincidieron brevemente en la pista en el último cuarto del partido entre los Lakers y los 76ers.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "bronny",
        "pos": "voc.",
        "cn": "布朗尼",
        "en": "bronny",
        "example": "LeBron y Bronny James, primer duelo padre-hijo en la historia de la NBA: \"Uno ni siquiera sueña con algo así\"",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「lebron」在文中的表达",
      "detail": "「lebron」在本文语境下表示“勒布朗”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「lebron」在文中的中文含义是？",
      "options": [
        "A. 勒布朗",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「lebron」在此处意为：勒布朗。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-27",
    "title": {
      "es": "Luis de la Fuente: \"El valor de este 2026 está en los éxitos y en el camino que nos ha llevado hasta ello\"",
      "en": "Luis de la Fuente: \"The value of 2026 is in the successes and the path that has led us to it\"",
      "cn": "06. Luis de la Fuente：“2026 年的价值在于成功以及引导我们走向成功的道路”"
    },
    "intro": "国家队主帅回顾夺冠后的国家队一年，畅谈挑战",
    "sentences": [
      {
        "id": 1,
        "es": "El seleccionador nacional repasa el año del combinado nacional tras proclamarse campeón del mundo y habla sobre los retos futuros.",
        "en": "The national coach reviews the year of the national team after becoming world champion and talks about future challenges.",
        "cn": "国家队主教练回顾了获得世界冠军后的国家队一年并谈论了未来的挑战。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Luis de la Fuente: \"El valor de este 2026 está en los éxitos y en el camino que nos ha llevado hasta ello\"",
        "en": "Luis de la Fuente: \"The value of 2026 is in the successes and the path that has led us to it\"",
        "cn": "Luis de la Fuente：“2026 年的价值在于成功以及引导我们走向成功的道路”",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "fuente",
        "pos": "voc.",
        "cn": "喷泉",
        "en": "fountain",
        "example": "El seleccionador nacional repasa el año del combinado nacional tras proclamarse campeón del mundo y habla sobre los retos futuros.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "valor",
        "pos": "voc.",
        "cn": "值得",
        "en": "worth",
        "example": "Luis de la Fuente: \"El valor de este 2026 está en los éxitos y en el camino que nos ha llevado hasta ello\"",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「fuente」在文中的表达",
      "detail": "「fuente」在本文语境下表示“喷泉”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「fuente」在文中的中文含义是？",
      "options": [
        "A. 喷泉",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「fuente」在此处意为：喷泉。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-27",
    "title": {
      "es": "Polvo, Nebraska y misterio en 'La antídoto' de Karen Russell",
      "en": "Dust, Nebraska and mystery in 'The Antidote' by Karen Russell",
      "cn": "07. 凯伦·拉塞尔《解毒剂》中的灰尘、内布拉斯加和神秘"
    },
    "intro": "四个人物沉浸在内布拉斯加州的尘土飞扬、大萧条和散落的魔力中。 “愤怒的葡萄”被发现",
    "sentences": [
      {
        "id": 1,
        "es": "Cuatro personajes sumidos en el polvo de Nebraska, la gran depresión y la magia dispersa.",
        "en": "Four characters immersed in the dust of Nebraska, the great depression and scattered magic.",
        "cn": "四个人物沉浸在内布拉斯加州的尘土飞扬、大萧条和散落的魔力中。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "'Las uvas de la ira' se encuentra con 'Carrie'.",
        "en": "'The Grapes of Wrath' meets 'Carrie'.",
        "cn": "“愤怒的葡萄”遇见“嘉莉”。",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "polvo",
        "pos": "voc.",
        "cn": "灰尘",
        "en": "dust",
        "example": "Cuatro personajes sumidos en el polvo de Nebraska, la gran depresión y la magia dispersa.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "nebraska",
        "pos": "voc.",
        "cn": "内布拉斯加州",
        "en": "Nebraska",
        "example": "'Las uvas de la ira' se encuentra con 'Carrie'.",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-27",
    "title": {
      "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
      "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'",
      "cn": "08. 爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬"
    },
    "intro": "爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬",
    "sentences": [
      {
        "id": 1,
        "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'.",
        "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'.",
        "cn": "爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
        "en": "The Irish Guards pay tribute to Clint Eastwood with the unforgettable music of 'The Good, the Bad and the Ugly'",
        "cn": "爱尔兰卫兵用令人难忘的音乐《善恶丑》向克林特·伊斯特伍德致敬",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "irish",
        "pos": "voc.",
        "cn": "爱尔兰语的",
        "en": "irish",
        "example": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "guards",
        "pos": "voc.",
        "cn": "守卫",
        "en": "guards",
        "example": "Los Irish Guards homenajean a Clint Eastwood con la inolvidable música de 'El bueno, el feo y el malo'",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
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
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-27",
    "title": {
      "es": "Repunte de la gripe en varias comunidades: suben las hospitalizaciones y se recomienda recuperar el uso de mascarilla",
      "en": "Resurgence of flu in several communities: hospitalizations increase and it is recommended to recover the use of masks",
      "cn": "09. 多个社区流感死灰复燃：住院人数增加，建议恢复使用口罩"
    },
    "intro": "在安达卢西亚和巴伦西亚社区等社区，已经发布了建议使用口罩的命令。",
    "sentences": [
      {
        "id": 1,
        "es": "En comunidades como Andalucía y la Comunidad Valenciana se han publicado órdenes que recomiendan el uso de mascarilla.",
        "en": "In communities such as Andalusia and the Valencian Community, orders have been published that recommend the use of a mask.",
        "cn": "在安达卢西亚和巴伦西亚社区等社区，已经发布了建议使用口罩的命令。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "Repunte de la gripe en varias comunidades: suben las hospitalizaciones y se recomienda recuperar el uso de mascarilla",
        "en": "Resurgence of flu in several communities: hospitalizations increase and it is recommended to recover the use of masks",
        "cn": "多个社区流感死灰复燃：住院人数增加，建议恢复使用口罩",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "repunte",
        "pos": "voc.",
        "cn": "好转",
        "en": "upturn",
        "example": "En comunidades como Andalucía y la Comunidad Valenciana se han publicado órdenes que recomiendan el uso de mascarilla.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "gripe",
        "pos": "voc.",
        "cn": "流感",
        "en": "flu",
        "example": "Repunte de la gripe en varias comunidades: suben las hospitalizaciones y se recomienda recuperar el uso de mascarilla",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「repunte」在文中的表达",
      "detail": "「repunte」在本文语境下表示“好转”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「repunte」在文中的中文含义是？",
      "options": [
        "A. 好转",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「repunte」在此处意为：好转。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-27",
    "title": {
      "es": "Los contagios de gripe siguen propagándose por Madrid con el doble de ingresos entre los mayores de 80 años que hace una semana",
      "en": "Flu infections continue to spread in Madrid with double the number of admissions among those over 80 years of age than a week ago",
      "cn": "10. 流感感染在马德里继续蔓延，80岁以上的入院人数比一周前增加了一倍"
    },
    "intro": "感染率为每10万居民76.14例。在老年人口中，有 d",
    "sentences": [
      {
        "id": 1,
        "es": "La tasa de contagios se sitúa en 76,14 casos por cada 100.",
        "en": "The infection rate stands at 76.14 cases per 100.",
        "cn": "感染率为每100人76.14例。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "000 habitantes.",
        "en": "000 inhabitants.",
        "cn": "000 名居民。",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "contagios",
        "pos": "voc.",
        "cn": "感染",
        "en": "infections",
        "example": "La tasa de contagios se sitúa en 76,14 casos por cada 100.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "gripe",
        "pos": "voc.",
        "cn": "流感",
        "en": "flu",
        "example": "000 habitantes.",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「contagios」在文中的表达",
      "detail": "「contagios」在本文语境下表示“感染”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「contagios」在文中的中文含义是？",
      "options": [
        "A. 感染",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「contagios」在此处意为：感染。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
