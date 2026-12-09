// 每日 10 篇西语早报数据包
const DAILY_STORIES = [
  {
    "id": "story_1",
    "tag": "八卦 / 名人",
    "date": "2026-12-09",
    "title": {
      "es": "Tu horóscopo diario: miércoles 9 de diciembre de 2026",
      "en": "Your daily horoscope: Wednesday, December 9, 2026",
      "cn": "01. 您的每日星座运势：2026 年 12 月 9 日星期三"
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
        "es": "Tu horóscopo diario: miércoles 9 de diciembre de 2026",
        "en": "Your daily horoscope: Wednesday, December 9, 2026",
        "cn": "您的每日星座运势：2026 年 12 月 9 日星期三",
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
        "example": "Tu horóscopo diario: miércoles 9 de diciembre de 2026",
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
    "date": "2026-12-09",
    "title": {
      "es": "Un amor contra todo diagnóstico: la emotiva historia de Marta y Joan Vicenç más allá de sus enfermedades",
      "en": "A love against all diagnosis: the emotional story of Marta and Joan Vicenç beyond their illnesses",
      "cn": "02. 反对所有诊断的爱：玛尔塔和琼·维森斯在疾病之外的情感故事"
    },
    "intro": "他们的浪漫始于圣乔治节的一朵玫瑰，从那时起他们就没有分开过。",
    "sentences": [
      {
        "id": 1,
        "es": "Su romance comenzó gracias a una rosa el día de Sant Jordi y no se han separado desde entonces.",
        "en": "Their romance began thanks to a rose on Sant Jordi's Day and they have not separated since then.",
        "cn": "他们的浪漫始于圣乔治节的一朵玫瑰，从那时起他们就没有分开过。",
        "audio": "./assets/audios/story_2_s1.mp3"
      },
      {
        "id": 2,
        "es": "Un amor contra todo diagnóstico: la emotiva historia de Marta y Joan Vicenç más allá de sus enfermedades",
        "en": "A love against all diagnosis: the emotional story of Marta and Joan Vicenç beyond their illnesses",
        "cn": "反对所有诊断的爱：玛尔塔和琼·维森斯在疾病之外的情感故事",
        "audio": "./assets/audios/story_2_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "contra",
        "pos": "voc.",
        "cn": "反对",
        "en": "against",
        "example": "Su romance comenzó gracias a una rosa el día de Sant Jordi y no se han separado desde entonces.",
        "audio": "./assets/audios/vocab_story_2_1.mp3"
      },
      {
        "word": "diagnóstico",
        "pos": "voc.",
        "cn": "诊断",
        "en": "diagnosis",
        "example": "Un amor contra todo diagnóstico: la emotiva historia de Marta y Joan Vicenç más allá de sus enfermedades",
        "audio": "./assets/audios/vocab_story_2_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「contra」在文中的表达",
      "detail": "「contra」在本文语境下表示“反对”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「contra」在文中的中文含义是？",
      "options": [
        "A. 反对",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「contra」在此处意为：反对。"
    },
    "audio_full_normal": "./assets/audios/story_2_normal.mp3",
    "audio_full_slow": "./assets/audios/story_2_slow.mp3"
  },
  {
    "id": "story_3",
    "tag": "八卦 / 名人",
    "date": "2026-12-09",
    "title": {
      "es": "Pink solicita el divorcio de Carey Hart tras casi 21 años de matrimonio y después de que él se abriera una cuenta para ligar",
      "en": "Pink files for divorce from Carey Hart after almost 21 years of marriage and after he opened a dating account",
      "cn": "03. 平克在凯里·哈特 (Carey Hart) 结婚近 21 年后提出离婚，并在凯里·哈特开设了约会账户后"
    },
    "intro": "平克向凯里·哈特提出离婚，结婚近 21 年后，凯里·哈特为她开设了账户",
    "sentences": [
      {
        "id": 1,
        "es": "Pink solicita el divorcio de Carey Hart tras casi 21 años de matrimonio y después de que él se abriera una cuenta para ligar.",
        "en": "Pink files for divorce from Carey Hart after almost 21 years of marriage and after he opened a dating account.",
        "cn": "平克与凯里·哈特 (Carey Hart) 结婚近 21 年后，在凯里·哈特开设了一个约会账户后，提出离婚。",
        "audio": "./assets/audios/story_3_s1.mp3"
      },
      {
        "id": 2,
        "es": "Pink solicita el divorcio de Carey Hart tras casi 21 años de matrimonio y después de que él se abriera una cuenta para ligar",
        "en": "Pink files for divorce from Carey Hart after almost 21 years of marriage and after he opened a dating account",
        "cn": "平克在凯里·哈特 (Carey Hart) 结婚近 21 年后提出离婚，并在凯里·哈特开设了约会账户后",
        "audio": "./assets/audios/story_3_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "solicita",
        "pos": "voc.",
        "cn": "要求",
        "en": "requests",
        "example": "Pink solicita el divorcio de Carey Hart tras casi 21 años de matrimonio y después de que él se abriera una cuenta para ligar.",
        "audio": "./assets/audios/vocab_story_3_1.mp3"
      },
      {
        "word": "divorcio",
        "pos": "voc.",
        "cn": "离婚",
        "en": "divorce",
        "example": "Pink solicita el divorcio de Carey Hart tras casi 21 años de matrimonio y después de que él se abriera una cuenta para ligar",
        "audio": "./assets/audios/vocab_story_3_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「solicita」在文中的表达",
      "detail": "「solicita」在本文语境下表示“要求”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「solicita」在文中的中文含义是？",
      "options": [
        "A. 要求",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「solicita」在此处意为：要求。"
    },
    "audio_full_normal": "./assets/audios/story_3_normal.mp3",
    "audio_full_slow": "./assets/audios/story_3_slow.mp3"
  },
  {
    "id": "story_4",
    "tag": "体育 / 赛事",
    "date": "2026-12-09",
    "title": {
      "es": "Batacazo histórico del Bayern en Múnich: el Slavia de Praga, que no había ganado ni un partido, le mete cinco goles",
      "en": "Historic failure for Bayern in Munich: Slavia Prague, who had not won a single game, scores five goals against them",
      "cn": "04. 拜仁在慕尼黑遭遇历史性失败：一场比赛未尝胜绩的布拉格斯拉维亚队对阵拜仁队攻入5球"
    },
    "intro": "尽管伤亡惨重，但实力非常弱的巴伐利亚队还是意外地遭遇了灾难性的失败（3-5）。",
    "sentences": [
      {
        "id": 1,
        "es": "Derrota inesperada y catástrofica, pese a las numerosas bajas, de un flojísimo conjunto bávaro (3-5).",
        "en": "Unexpected and catastrophic defeat, despite the numerous casualties, of a very weak Bavarian team (3-5).",
        "cn": "尽管伤亡惨重，但实力非常弱的巴伐利亚队还是意外地遭遇了灾难性的失败（3-5）。",
        "audio": "./assets/audios/story_4_s1.mp3"
      },
      {
        "id": 2,
        "es": "Batacazo histórico del Bayern en Múnich: el Slavia de Praga, que no había ganado ni un partido, le mete cinco goles",
        "en": "Historic failure for Bayern in Munich: Slavia Prague, who had not won a single game, scores five goals against them",
        "cn": "拜仁在慕尼黑遭遇历史性失败：一场比赛未尝胜绩的布拉格斯拉维亚队对阵拜仁队攻入5球",
        "audio": "./assets/audios/story_4_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "batacazo",
        "pos": "voc.",
        "cn": "撞",
        "en": "bump",
        "example": "Derrota inesperada y catástrofica, pese a las numerosas bajas, de un flojísimo conjunto bávaro (3-5).",
        "audio": "./assets/audios/vocab_story_4_1.mp3"
      },
      {
        "word": "histórico",
        "pos": "voc.",
        "cn": "历史的",
        "en": "historical",
        "example": "Batacazo histórico del Bayern en Múnich: el Slavia de Praga, que no había ganado ni un partido, le mete cinco goles",
        "audio": "./assets/audios/vocab_story_4_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「batacazo」在文中的表达",
      "detail": "「batacazo」在本文语境下表示“撞”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「batacazo」在文中的中文含义是？",
      "options": [
        "A. 撞",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「batacazo」在此处意为：撞。"
    },
    "audio_full_normal": "./assets/audios/story_4_normal.mp3",
    "audio_full_slow": "./assets/audios/story_4_slow.mp3"
  },
  {
    "id": "story_5",
    "tag": "体育 / 赛事",
    "date": "2026-12-09",
    "title": {
      "es": "Raphinha da al Barça, sin Lamine ni Pedri, una victoria de gran prestigio ante el Manchester City de Haaland",
      "en": "Raphinha gives Barça, without Lamine or Pedri, a highly prestigious victory against Haaland's Manchester City",
      "cn": "05. 拉芬哈在没有拉明和佩德里的情况下为巴萨带来了一场对哈兰德率领的曼城的高度声望的胜利"
    },
    "intro": "凭借费尔明和拉芬哈的进球，布劳格拉纳队以 2-1 击败了英格兰俱乐部。",
    "sentences": [
      {
        "id": 1,
        "es": "El conjunto blaugrana venció al club inglés por 2-1, tras los tantos de Fermín y Raphinha.",
        "en": "The Blaugrana team beat the English club 2-1, after goals from Fermín and Raphinha.",
        "cn": "凭借费尔明和拉芬哈的进球，布劳格拉纳队以 2-1 击败了英格兰俱乐部。",
        "audio": "./assets/audios/story_5_s1.mp3"
      },
      {
        "id": 2,
        "es": "Raphinha da al Barça, sin Lamine ni Pedri, una victoria de gran prestigio ante el Manchester City de Haaland",
        "en": "Raphinha gives Barça, without Lamine or Pedri, a highly prestigious victory against Haaland's Manchester City",
        "cn": "拉芬哈在没有拉明和佩德里的情况下为巴萨带来了一场对哈兰德率领的曼城的高度声望的胜利",
        "audio": "./assets/audios/story_5_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "raphinha",
        "pos": "voc.",
        "cn": "拉菲尼亚",
        "en": "raphinha",
        "example": "El conjunto blaugrana venció al club inglés por 2-1, tras los tantos de Fermín y Raphinha.",
        "audio": "./assets/audios/vocab_story_5_1.mp3"
      },
      {
        "word": "lamine",
        "pos": "voc.",
        "cn": "层压板",
        "en": "laminate",
        "example": "Raphinha da al Barça, sin Lamine ni Pedri, una victoria de gran prestigio ante el Manchester City de Haaland",
        "audio": "./assets/audios/vocab_story_5_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「raphinha」在文中的表达",
      "detail": "「raphinha」在本文语境下表示“拉菲尼亚”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「raphinha」在文中的中文含义是？",
      "options": [
        "A. 拉菲尼亚",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「raphinha」在此处意为：拉菲尼亚。"
    },
    "audio_full_normal": "./assets/audios/story_5_normal.mp3",
    "audio_full_slow": "./assets/audios/story_5_slow.mp3"
  },
  {
    "id": "story_6",
    "tag": "体育 / 赛事",
    "date": "2026-12-09",
    "title": {
      "es": "Valentino Rossi: \"Me niego a hacer las paces con Marc Márquez, pero si dice la verdad...\"",
      "en": "Valentino Rossi: \"I refuse to make peace with Marc Márquez, but if he tells the truth...\"",
      "cn": "06. 瓦伦蒂诺·罗西：“我拒绝与马克·马尔克斯和解，但如果他说实话……”"
    },
    "intro": "这位前意大利车手在播客“BSMT”上谈到了他与加泰罗尼亚人之间颇具争议的关系。",
    "sentences": [
      {
        "id": 1,
        "es": "El expiloto italiano habló sobre su relación polémica con el catalán en el podcast 'The BSMT'.",
        "en": "The former Italian driver spoke about his controversial relationship with the Catalan on the podcast 'The BSMT'.",
        "cn": "这位前意大利车手在播客“BSMT”上谈到了他与加泰罗尼亚人之间颇具争议的关系。",
        "audio": "./assets/audios/story_6_s1.mp3"
      },
      {
        "id": 2,
        "es": "Valentino Rossi: \"Me niego a hacer las paces con Marc Márquez, pero si dice la verdad...\"",
        "en": "Valentino Rossi: \"I refuse to make peace with Marc Márquez, but if he tells the truth...\"",
        "cn": "瓦伦蒂诺·罗西：“我拒绝与马克·马尔克斯和解，但如果他说实话……”",
        "audio": "./assets/audios/story_6_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "valentino",
        "pos": "voc.",
        "cn": "情人节",
        "en": "valentine",
        "example": "El expiloto italiano habló sobre su relación polémica con el catalán en el podcast 'The BSMT'.",
        "audio": "./assets/audios/vocab_story_6_1.mp3"
      },
      {
        "word": "rossi",
        "pos": "voc.",
        "cn": "罗西",
        "en": "rossi",
        "example": "Valentino Rossi: \"Me niego a hacer las paces con Marc Márquez, pero si dice la verdad...\"",
        "audio": "./assets/audios/vocab_story_6_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「valentino」在文中的表达",
      "detail": "「valentino」在本文语境下表示“情人节”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「valentino」在文中的中文含义是？",
      "options": [
        "A. 情人节",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「valentino」在此处意为：情人节。"
    },
    "audio_full_normal": "./assets/audios/story_6_normal.mp3",
    "audio_full_slow": "./assets/audios/story_6_slow.mp3"
  },
  {
    "id": "story_7",
    "tag": "文化 / 艺术",
    "date": "2026-12-09",
    "title": {
      "es": "Paranoia, vejez y COVID en lo último de Robert Crumb",
      "en": "Paranoia, old age and COVID in the latest from Robert Crumb",
      "cn": "07. 罗伯特·克拉姆 (Robert Crumb) 的最新报道中的偏执狂、老年和新冠病毒"
    },
    "intro": "罗伯特·克拉姆的偏执狂故事。北美地下漫画的神话随 Ediciones La Cúpu 回归",
    "sentences": [
      {
        "id": 1,
        "es": "Relatos de la paranoia de Robert Crumb.",
        "en": "Tales of paranoia by Robert Crumb.",
        "cn": "罗伯特·克拉姆的偏执狂故事。",
        "audio": "./assets/audios/story_7_s1.mp3"
      },
      {
        "id": 2,
        "es": "El mito del cómic underground norteamericano vuelve de mano de Ediciones La Cúpula.",
        "en": "The myth of the North American underground comic returns with Ediciones La Cúpula.",
        "cn": "北美地下漫画的神话随着《Ediciones La Cúpula》回归。",
        "audio": "./assets/audios/story_7_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "paranoia",
        "pos": "voc.",
        "cn": "偏执狂",
        "en": "paranoia",
        "example": "Relatos de la paranoia de Robert Crumb.",
        "audio": "./assets/audios/vocab_story_7_1.mp3"
      },
      {
        "word": "vejez",
        "pos": "voc.",
        "cn": "晚年",
        "en": "old age",
        "example": "El mito del cómic underground norteamericano vuelve de mano de Ediciones La Cúpula.",
        "audio": "./assets/audios/vocab_story_7_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「paranoia」在文中的表达",
      "detail": "「paranoia」在本文语境下表示“偏执狂”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「paranoia」在文中的中文含义是？",
      "options": [
        "A. 偏执狂",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「paranoia」在此处意为：偏执狂。"
    },
    "audio_full_normal": "./assets/audios/story_7_normal.mp3",
    "audio_full_slow": "./assets/audios/story_7_slow.mp3"
  },
  {
    "id": "story_8",
    "tag": "文化 / 艺术",
    "date": "2026-12-09",
    "title": {
      "es": "El ángulo del error",
      "en": "The angle of error",
      "cn": "08. 误差角度"
    },
    "intro": "克里斯蒂娜·费尔南德斯·库巴斯并没有表现出召唤怪物的必要。令人不安的事情源于熟悉的事物，源于那种教育",
    "sentences": [
      {
        "id": 1,
        "es": "Cristina Fernández Cubas no mostraba la necesidad de invocar monstruos.",
        "en": "Cristina Fernández Cubas did not show the need to summon monsters.",
        "cn": "克里斯蒂娜·费尔南德斯·库巴斯并没有表现出召唤怪物的必要。",
        "audio": "./assets/audios/story_8_s1.mp3"
      },
      {
        "id": 2,
        "es": "Lo inquietante surgía de lo familiar, de esa educación que nos obligaba a aceptar lo cotidiano.",
        "en": "The disturbing thing arose from the familiar, from that education that forced us to accept the everyday.",
        "cn": "令人不安的事情源于熟悉的事物，源于迫使我们接受日常生活的教育。",
        "audio": "./assets/audios/story_8_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "ángulo",
        "pos": "voc.",
        "cn": "角度",
        "en": "angle",
        "example": "Cristina Fernández Cubas no mostraba la necesidad de invocar monstruos.",
        "audio": "./assets/audios/vocab_story_8_1.mp3"
      },
      {
        "word": "error",
        "pos": "voc.",
        "cn": "错误",
        "en": "mistake",
        "example": "Lo inquietante surgía de lo familiar, de esa educación que nos obligaba a aceptar lo cotidiano.",
        "audio": "./assets/audios/vocab_story_8_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「ángulo」在文中的表达",
      "detail": "「ángulo」在本文语境下表示“角度”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「ángulo」在文中的中文含义是？",
      "options": [
        "A. 角度",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「ángulo」在此处意为：角度。"
    },
    "audio_full_normal": "./assets/audios/story_8_normal.mp3",
    "audio_full_slow": "./assets/audios/story_8_slow.mp3"
  },
  {
    "id": "story_9",
    "tag": "生活 / 资讯",
    "date": "2026-12-09",
    "title": {
      "es": "El ajuste de 28.000 millones de la OCDE resta margen al Gobierno para bajar impuestos y gastar más",
      "en": "The adjustment of 28,000 million from the OECD reduces room for the Government to lower taxes and spend more",
      "cn": "09. OECD 280亿的调整减少了政府减税和增加支出的空间"
    },
    "intro": "最发达经济体的“俱乐部”就该国没有利用其经济活力发出了警告。",
    "sentences": [
      {
        "id": 1,
        "es": "El 'club' de las economías más desarrolladas daba un toque de atención al país por no aprovechar el dinamismo de su economía para sanear más sus cuentas.",
        "en": "The 'club' of the most developed economies called out the country for not taking advantage of the dynamism of its economy to further clean up its accounts.",
        "cn": "最发达经济体的“俱乐部”指责该国没有利用其经济的活力来进一步清理其账户。",
        "audio": "./assets/audios/story_9_s1.mp3"
      },
      {
        "id": 2,
        "es": "El ajuste de 28.000 millones de la OCDE resta margen al Gobierno para bajar impuestos y gastar más",
        "en": "The adjustment of 28,000 million from the OECD reduces room for the Government to lower taxes and spend more",
        "cn": "OECD 280亿的调整减少了政府减税和增加支出的空间",
        "audio": "./assets/audios/story_9_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "ajuste",
        "pos": "voc.",
        "cn": "调整",
        "en": "adjustment",
        "example": "El 'club' de las economías más desarrolladas daba un toque de atención al país por no aprovechar el dinamismo de su economía para sanear más sus cuentas.",
        "audio": "./assets/audios/vocab_story_9_1.mp3"
      },
      {
        "word": "millones",
        "pos": "voc.",
        "cn": "百万",
        "en": "million",
        "example": "El ajuste de 28.000 millones de la OCDE resta margen al Gobierno para bajar impuestos y gastar más",
        "audio": "./assets/audios/vocab_story_9_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「ajuste」在文中的表达",
      "detail": "「ajuste」在本文语境下表示“调整”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「ajuste」在文中的中文含义是？",
      "options": [
        "A. 调整",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「ajuste」在此处意为：调整。"
    },
    "audio_full_normal": "./assets/audios/story_9_normal.mp3",
    "audio_full_slow": "./assets/audios/story_9_slow.mp3"
  },
  {
    "id": "story_10",
    "tag": "生活 / 资讯",
    "date": "2026-12-09",
    "title": {
      "es": "Shirin Ebadi, opositora iraní y Premio Nobel de la Paz: \"Irán es como un loco de atar que tiene un arma en las manos\"",
      "en": "Shirin Ebadi, Iranian opponent and Nobel Peace Prize winner: \"Iran is like a madman who has a weapon in his hands\"",
      "cn": "10. 伊朗反对派、诺贝尔和平奖获得者希林·伊巴迪：“伊朗就像一个手里拿着武器的疯子”"
    },
    "intro": "“已经有好几次试图攻击我，但我并不害怕。我是穆斯林，我觉得当我的时刻到来时",
    "sentences": [
      {
        "id": 1,
        "es": "\"Ha habido varios intentos de atentar contra mí, pero no tengo miedo.",
        "en": "\"There have been several attempts to attack me, but I am not afraid.",
        "cn": "“已经有好几次试图攻击我，但我并不害怕。",
        "audio": "./assets/audios/story_10_s1.mp3"
      },
      {
        "id": 2,
        "es": "Soy musulmana y siento que cuando me llegue la hora de la muerte, pues llegará\", afirma Shirin Ebadi.",
        "en": "I am Muslim and I feel that when my time to die comes, it will come,\" says Shirin Ebadi.",
        "cn": "我是穆斯林，我觉得当我的死期到来时，它就会到来，”Shirin Ebadi 说。",
        "audio": "./assets/audios/story_10_s2.mp3"
      }
    ],
    "vocabulary": [
      {
        "word": "shirin",
        "pos": "voc.",
        "cn": "希林",
        "en": "Shirin",
        "example": "\"Ha habido varios intentos de atentar contra mí, pero no tengo miedo.",
        "audio": "./assets/audios/vocab_story_10_1.mp3"
      },
      {
        "word": "ebadi",
        "pos": "voc.",
        "cn": "埃巴迪",
        "en": "ebadi",
        "example": "Soy musulmana y siento que cuando me llegue la hora de la muerte, pues llegará\", afirma Shirin Ebadi.",
        "audio": "./assets/audios/vocab_story_10_2.mp3"
      }
    ],
    "grammar": {
      "point": "核心词汇「shirin」在文中的表达",
      "detail": "「shirin」在本文语境下表示“希林”，是地道西语新闻常用表达。"
    },
    "quiz": {
      "question": "西语单词「shirin」在文中的中文含义是？",
      "options": [
        "A. 希林",
        "B. 另一个意思",
        "C. 错误含义"
      ],
      "correct_index": 0,
      "explanation": "「shirin」在此处意为：希林。"
    },
    "audio_full_normal": "./assets/audios/story_10_normal.mp3",
    "audio_full_slow": "./assets/audios/story_10_slow.mp3"
  }
];

module.exports = {
  DAILY_STORIES
};
