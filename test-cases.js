// Test cases for getRoutine(). expected = the set id, or 'basic' for the Basic routine.
// Run in the browser console: runTests(getRoutine)
const TEST_CASES = [
  {
    "name": "Normal skin stops early",
    "answers": {
      "gender": "female",
      "age": "30-39",
      "skinType": "normal"
    },
    "expected": "basic"
  },
  {
    "name": "Combination skin",
    "answers": {
      "gender": "female",
      "age": "40-49",
      "skinType": "combination",
      "afterWash": "partly-tight",
      "problems": [
        "dull"
      ],
      "acne": "none",
      "routineTime": "5-min"
    },
    "expected": "basic"
  },
  {
    "name": "Set 1",
    "answers": {
      "gender": "male",
      "age": "under-14",
      "skinType": "oily",
      "afterWash": "oily",
      "problems": [
        "acne",
        "pores"
      ],
      "blackheads": "very-often",
      "acne": "red",
      "routineTime": "5-min"
    },
    "expected": 1
  },
  {
    "name": "Set 2",
    "answers": {
      "gender": "female",
      "age": "under-14",
      "skinType": "oily",
      "problems": [
        "pores"
      ],
      "blackheads": "sometimes",
      "acne": "white",
      "routineTime": "2-3-min"
    },
    "expected": 2
  },
  {
    "name": "Set 3",
    "answers": {
      "gender": "female",
      "age": "20-29",
      "skinType": "oily",
      "problems": [
        "acne",
        "pores",
        "pigment-spots"
      ],
      "blackheads": "t-zone",
      "acne": "red",
      "routineTime": "2-3-min"
    },
    "expected": 3
  },
  {
    "name": "Set 4",
    "answers": {
      "gender": "male",
      "age": "30-39",
      "skinType": "oily",
      "problems": [
        "pores",
        "acne-marks"
      ],
      "blackheads": "sometimes",
      "acne": "none",
      "routineTime": "10-min"
    },
    "expected": 4
  },
  {
    "name": "Set 5",
    "answers": {
      "gender": "female",
      "age": "40-49",
      "skinType": "dry",
      "afterWash": "tight",
      "sensitivity": "very",
      "problems": [
        "dry-peeling",
        "redness"
      ],
      "acne": "none",
      "routineTime": "2-3-min"
    },
    "expected": 5
  },
  {
    "name": "Set 6",
    "answers": {
      "gender": "female",
      "age": "30-39",
      "skinType": "dry",
      "afterWash": "tight",
      "problems": [
        "dry-peeling",
        "pigment-spots",
        "acne"
      ],
      "acne": "white",
      "routineTime": "5-min"
    },
    "expected": 6
  },
  {
    "name": "Set 6 is checked before Set 5",
    "answers": {
      "gender": "female",
      "age": "50-59",
      "skinType": "dry",
      "afterWash": "partly-tight",
      "sensitivity": "often",
      "problems": [
        "dry-peeling",
        "acne-marks"
      ],
      "acne": "red",
      "routineTime": "2-3-min"
    },
    "expected": 6
  },
  {
    "name": "Oily without enlarged pores",
    "answers": {
      "gender": "female",
      "age": "20-29",
      "skinType": "oily",
      "problems": [
        "acne",
        "sebum"
      ],
      "blackheads": "sometimes",
      "acne": "red",
      "routineTime": "2-3-min"
    },
    "expected": "basic"
  },
  {
    "name": "Oily with no blackheads",
    "answers": {
      "gender": "male",
      "age": "14-20",
      "skinType": "oily",
      "problems": [
        "pores",
        "pigment-spots"
      ],
      "blackheads": "no",
      "acne": "red",
      "routineTime": "2-3-min"
    },
    "expected": "basic"
  },
  {
    "name": "Oily 14+, red acne, 5 minutes",
    "answers": {
      "gender": "female",
      "age": "20-29",
      "skinType": "oily",
      "problems": [
        "pores",
        "pigment-spots"
      ],
      "blackheads": "sometimes",
      "acne": "red",
      "routineTime": "5-min"
    },
    "expected": "basic"
  },
  {
    "name": "Dry skin, 14–20",
    "answers": {
      "gender": "female",
      "age": "14-20",
      "skinType": "dry",
      "afterWash": "tight",
      "sensitivity": "very",
      "problems": [
        "dry-peeling"
      ],
      "acne": "none",
      "routineTime": "2-3-min"
    },
    "expected": "basic"
  },
  {
    "name": "Dry skin, not sensitive",
    "answers": {
      "gender": "male",
      "age": "30-39",
      "skinType": "dry",
      "afterWash": "tight",
      "sensitivity": "sometimes",
      "problems": [
        "dry-peeling",
        "fine-lines"
      ],
      "acne": "none",
      "routineTime": "2-3-min"
    },
    "expected": "basic"
  }
];

function runTests(getRoutine) {
  const rows = TEST_CASES.map((test, i) => {
    let got;
    try {
      const result = getRoutine(test.answers);
      got = result && result.id;
    } catch (error) {
      got = 'error: ' + error.message;
    }
    return { case: i + 1, name: test.name, expected: test.expected, got, passed: got === test.expected };
  });
  console.table(rows);
  const passed = rows.filter(row => row.passed).length;
  console.log(passed + ' of ' + rows.length + ' tests passed');
  return passed === rows.length;
}
