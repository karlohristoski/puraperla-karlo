// The client's questionnaire (Pura Perla), in the order the app asks it.
// gender is our addition (not from the client) and does not change the routine;
// it can be used for the catalogue filter. age is the client's question 11, asked early.
// clientNo = the question number in the client's document.
// decidesRoutine = true if getRoutine() uses this answer.
// Client data: read it, do not edit it.
const QUESTIONS = [
  {
    "id": "gender",
    "clientNo": null,
    "group": "За вас",
    "text": "Кој е вашиот пол?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "female",
        "label": "Женски"
      },
      {
        "value": "male",
        "label": "Машки"
      },
      {
        "value": "other",
        "label": "Не сакам да кажам"
      }
    ]
  },
  {
    "id": "age",
    "clientNo": 11,
    "group": "За вас",
    "text": "Во која возрасна група припаѓате?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "under-14",
        "label": "Под 14 години."
      },
      {
        "value": "14-20",
        "label": "14-20 години."
      },
      {
        "value": "20-29",
        "label": "20–29 години."
      },
      {
        "value": "30-39",
        "label": "30–39 години."
      },
      {
        "value": "40-49",
        "label": "40–49 години."
      },
      {
        "value": "50-59",
        "label": "50–59 години."
      },
      {
        "value": "60-plus",
        "label": "Над 60 години."
      }
    ]
  },
  {
    "id": "skinType",
    "clientNo": 1,
    "group": "Запознај ја својата кожа",
    "text": "Како би го опишале вашиот тип на кожа?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "normal",
        "label": "Нормална – не е ниту премногу сува ниту мрсна."
      },
      {
        "value": "dry",
        "label": "Сува – често чувствувам затегнатост и недостаток на хидратација."
      },
      {
        "value": "oily",
        "label": "Масна – кожата брзо добива сјај и има зголемено лачење себум."
      },
      {
        "value": "combination",
        "label": "Комбинирана – масна Т-зона, а нормални или суви образи."
      },
      {
        "value": "unsure",
        "label": "Не сум сигурен/сигурна."
      }
    ]
  },
  {
    "id": "afterWash",
    "clientNo": 2,
    "group": "Запознај ја својата кожа",
    "text": "Како се чувствува вашата кожа по миење на лицето?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "tight",
        "label": "Затегната и сува."
      },
      {
        "value": "comfortable",
        "label": "Мека и комфорна."
      },
      {
        "value": "oily",
        "label": "Брзо станува мрсна."
      },
      {
        "value": "partly-tight",
        "label": "Чувствувам затегнатост на одредени делови, а на други е нормална."
      }
    ]
  },
  {
    "id": "sensitivity",
    "clientNo": 3,
    "group": "Запознај ја својата кожа",
    "text": "Како би ја опишале чувствителноста на вашата кожа?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "not-sensitive",
        "label": "Не е чувствителна, добро ги поднесува производите."
      },
      {
        "value": "sometimes",
        "label": "Понекогаш реагира на нови производи."
      },
      {
        "value": "often",
        "label": "Често имам црвенило, пецкање или иритации."
      },
      {
        "value": "very",
        "label": "Многу е чувствителна и внимавам што нанесувам."
      }
    ]
  },
  {
    "id": "problems",
    "clientNo": 4,
    "group": "Што најмногу ве загрижува кај вашата кожа?",
    "text": "Кои се вашите главни проблеми со кожата?",
    "multiple": true,
    "decidesRoutine": true,
    "options": [
      {
        "value": "acne",
        "label": "Акни и неправилности."
      },
      {
        "value": "pores",
        "label": "Проширени пори."
      },
      {
        "value": "sebum",
        "label": "Прекумерно лачење себум."
      },
      {
        "value": "dehydrated",
        "label": "Дехидрирана кожа."
      },
      {
        "value": "dry-peeling",
        "label": "Сувост и лупење."
      },
      {
        "value": "redness",
        "label": "Црвенило и чувствителност."
      },
      {
        "value": "pigment-spots",
        "label": "Пигментациски дамки."
      },
      {
        "value": "fine-lines",
        "label": "Фини линии и брчки."
      },
      {
        "value": "dull",
        "label": "Недостаток на сјај и уморен изглед."
      },
      {
        "value": "acne-marks",
        "label": "Дамки од стари акни"
      }
    ]
  },
  {
    "id": "goal",
    "clientNo": 5,
    "group": "Што најмногу ве загрижува кај вашата кожа?",
    "text": "Што најмногу сакате да подобрите кај вашата кожа?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "hydrated",
        "label": "Да биде подобро хидрирана."
      },
      {
        "value": "fewer-blemishes",
        "label": "Да има помалку неправилности."
      },
      {
        "value": "less-oily",
        "label": "Да биде помалку мрсна."
      },
      {
        "value": "smoother",
        "label": "Да биде помазна и поеластична."
      },
      {
        "value": "even-tone",
        "label": "Да има порамномерен тен."
      },
      {
        "value": "fresher",
        "label": "Да изгледа посвежо и посјајно."
      }
    ]
  },
  {
    "id": "blackheads",
    "clientNo": 6,
    "group": "Што најмногу ве загрижува кај вашата кожа?",
    "text": "Дали имате проблем со затнати пори и црнки?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "very-often",
        "label": "Да, многу често."
      },
      {
        "value": "sometimes",
        "label": "Повремено."
      },
      {
        "value": "t-zone",
        "label": "Само во Т-зоната."
      },
      {
        "value": "no",
        "label": "Не, немам таков проблем."
      }
    ]
  },
  {
    "id": "acne",
    "clientNo": 7,
    "group": "Што најмногу ве загрижува кај вашата кожа?",
    "text": "Доколку имате акни",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "red",
        "label": "Црвени се и иритирани и чувствувам болка"
      },
      {
        "value": "white",
        "label": "Бели се по боја и не се воспалени"
      },
      {
        "value": "none",
        "label": "Немам акни"
      }
    ]
  },
  {
    "id": "dehydration",
    "clientNo": 8,
    "group": "Хидратација и заштита",
    "text": "Дали чувствувате дека вашата кожа е дехидрирана?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "constantly",
        "label": "Да, речиси постојано."
      },
      {
        "value": "winter",
        "label": "Повремено, особено во зима."
      },
      {
        "value": "after-washing",
        "label": "Само по миење на лицето."
      },
      {
        "value": "no",
        "label": "Не."
      }
    ]
  },
  {
    "id": "seasons",
    "clientNo": 9,
    "group": "Хидратација и заштита",
    "text": "Како реагира вашата кожа на временските промени?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "dry-winter",
        "label": "Се суши во зима."
      },
      {
        "value": "oily-summer",
        "label": "Станува помасна во лето."
      },
      {
        "value": "irritated",
        "label": "Лесно се иритира од ветер и студ."
      },
      {
        "value": "no-change",
        "label": "Не забележувам значајни промени."
      }
    ]
  },
  {
    "id": "spf",
    "clientNo": 10,
    "group": "Хидратација и заштита",
    "text": "Дали секојдневно користите крема со SPF?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "daily",
        "label": "Да, секој ден."
      },
      {
        "value": "sun-only",
        "label": "Само кога сум изложен/а на сонце."
      },
      {
        "value": "sometimes",
        "label": "Повремено."
      },
      {
        "value": "never",
        "label": "Не користам."
      }
    ]
  },
  {
    "id": "priority",
    "clientNo": 12,
    "group": "Возраст и цели на негата",
    "text": "Кој е вашиот главен приоритет во негата на кожата?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "prevention",
        "label": "Превенција и одржување здрава кожа."
      },
      {
        "value": "hydration",
        "label": "Хидратација и зајакнување на кожната бариера."
      },
      {
        "value": "acne-control",
        "label": "Контрола на акни и неправилности."
      },
      {
        "value": "anti-age",
        "label": "Анти-ејџ нега."
      },
      {
        "value": "brightening",
        "label": "Осветлување и изедначување на тенот."
      },
      {
        "value": "calming",
        "label": "Смирување на чувствителна кожа."
      }
    ]
  },
  {
    "id": "currentRoutine",
    "clientNo": 13,
    "group": "Вашите навики за нега",
    "text": "Колку чекори во негата на лицето практикувате моментално?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "wash-only",
        "label": "Само миење на лицето."
      },
      {
        "value": "wash-cream",
        "label": "Миење и хидратантна крема."
      },
      {
        "value": "wash-serum-cream",
        "label": "Миење, серум и крема."
      },
      {
        "value": "full-routine",
        "label": "Комплетна утринска и вечерна рутина."
      }
    ]
  },
  {
    "id": "texture",
    "clientNo": 14,
    "group": "Вашите навики за нега",
    "text": "Каква текстура на производи преферирате?",
    "multiple": false,
    "decidesRoutine": false,
    "options": [
      {
        "value": "light-gel",
        "label": "Лесни, водени текстури и гелови."
      },
      {
        "value": "silky-serum",
        "label": "Свиленкасти серуми и лесни емулзии."
      },
      {
        "value": "rich-cream",
        "label": "Богати креми и хранливи балсами."
      },
      {
        "value": "no-preference",
        "label": "Немам посебна преференција."
      }
    ]
  },
  {
    "id": "routineTime",
    "clientNo": 15,
    "group": "Вашите навики за нега",
    "text": "Колку време сакате да посветувате на дневната нега?",
    "multiple": false,
    "decidesRoutine": true,
    "options": [
      {
        "value": "2-3-min",
        "label": "2–3 минути – сакам едноставна рутина."
      },
      {
        "value": "5-min",
        "label": "5 минути – неколку внимателно избрани производи."
      },
      {
        "value": "10-min",
        "label": "10 минути или повеќе – уживам во ритуалот на нега."
      }
    ]
  }
];
