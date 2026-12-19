// The client's decision matrix. Client data: read it, do not edit it.

// Each flag is true or false. The rule says how to get it from the answers.
const FLAGS = [
  {
    "flag": "oily",
    "rule": "skinType is 'oily'"
  },
  {
    "flag": "dry",
    "rule": "skinType is 'dry'"
  },
  {
    "flag": "tight",
    "rule": "afterWash is 'tight' or 'partly-tight'"
  },
  {
    "flag": "sensitive",
    "rule": "sensitivity is 'often' or 'very'"
  },
  {
    "flag": "pores",
    "rule": "problems includes 'pores'"
  },
  {
    "flag": "peeling",
    "rule": "problems includes 'dry-peeling'"
  },
  {
    "flag": "spots",
    "rule": "problems includes 'pigment-spots' or 'acne-marks'"
  },
  {
    "flag": "blackheads",
    "rule": "blackheads is answered and is not 'no'"
  },
  {
    "flag": "acneRed",
    "rule": "acne is 'red'"
  },
  {
    "flag": "acneWhiteOrNone",
    "rule": "acne is 'white' or 'none'"
  },
  {
    "flag": "anyAcne",
    "rule": "problems includes 'acne', or acne is answered and is not 'none'"
  },
  {
    "flag": "under14",
    "rule": "age is 'under-14'"
  },
  {
    "flag": "over20",
    "rule": "age is answered and is not 'under-14' or '14-20'"
  },
  {
    "flag": "shortRoutine",
    "rule": "routineTime is '2-3-min'"
  },
  {
    "flag": "longRoutine",
    "rule": "routineTime is '10-min'"
  }
];

// Routine sets, in the order to check them (6 before 5 on purpose).
// A set fits when every flag in needs is true and no flag in mustNot is true.
// products = product ids from PRODUCTS. missing = products the shop does not sell yet.
const ROUTINE_SETS = [
  {
    "id": 1,
    "who": "Oily skin, enlarged pores, blackheads, red acne, under 14",
    "needs": [
      "oily",
      "pores",
      "blackheads",
      "acneRed",
      "under14"
    ],
    "mustNot": [],
    "products": [
      21,
      2,
      14
    ],
    "missing": []
  },
  {
    "id": 2,
    "who": "Oily skin, enlarged pores, blackheads, white or no acne, under 14",
    "needs": [
      "oily",
      "pores",
      "blackheads",
      "acneWhiteOrNone",
      "under14"
    ],
    "mustNot": [],
    "products": [
      21,
      2,
      15,
      14
    ],
    "missing": []
  },
  {
    "id": 3,
    "who": "Oily skin, pores, blackheads, red acne, spots, 14+, short routine",
    "needs": [
      "oily",
      "pores",
      "blackheads",
      "acneRed",
      "spots",
      "shortRoutine"
    ],
    "mustNot": [
      "under14"
    ],
    "products": [
      21,
      3,
      23,
      14
    ],
    "missing": []
  },
  {
    "id": 4,
    "who": "Oily skin, pores, blackheads, white or no acne, spots, 14+, long routine",
    "needs": [
      "oily",
      "pores",
      "blackheads",
      "acneWhiteOrNone",
      "spots",
      "longRoutine"
    ],
    "mustNot": [
      "under14"
    ],
    "products": [
      21,
      39,
      15,
      3,
      23,
      2,
      14
    ],
    "missing": []
  },
  {
    "id": 6,
    "who": "Dry skin, tight, peeling, spots and acne, 20+",
    "needs": [
      "dry",
      "tight",
      "peeling",
      "spots",
      "anyAcne",
      "over20"
    ],
    "mustNot": [],
    "products": [
      21,
      39,
      17,
      4,
      1,
      24,
      16
    ],
    "missing": []
  },
  {
    "id": 5,
    "who": "Dry, sensitive skin, tight, peeling, 20+, short routine",
    "needs": [
      "dry",
      "tight",
      "peeling",
      "sensitive",
      "over20",
      "shortRoutine"
    ],
    "mustNot": [],
    "products": [
      24,
      1,
      16
    ],
    "missing": [
      "Lavender soap (not on the shop yet)"
    ]
  }
];

// Used when skinType is 'normal' (the questions stop early) and when no set fits.
// The client chose: GLOWY SKIN SERUM + THE ULTIMATE HYALURONIC MOISTURIZER.
const BASIC_ROUTINE = {
  "id": "basic",
  "who": "Normal skin, and any answers the 6 sets do not cover (confirmed by the client)",
  "products": [
    1,
    24
  ],
  "missing": []
};
