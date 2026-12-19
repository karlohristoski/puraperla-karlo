# Test cases for getRoutine()

Load test-cases.js in app.html, then type `runTests(getRoutine)` in the Console.

| # | Case | Answers | Expected |
|---|---|---|---|
| 1 | Normal skin stops early | gender: female; age: 30-39; skinType: normal | Basic routine |
| 2 | Combination skin | gender: female; age: 40-49; skinType: combination; afterWash: partly-tight; problems: dull; acne: none; routineTime: 5-min | Basic routine |
| 3 | Set 1 | gender: male; age: under-14; skinType: oily; afterWash: oily; problems: acne, pores; blackheads: very-often; acne: red; routineTime: 5-min | Set 1 |
| 4 | Set 2 | gender: female; age: under-14; skinType: oily; problems: pores; blackheads: sometimes; acne: white; routineTime: 2-3-min | Set 2 |
| 5 | Set 3 | gender: female; age: 20-29; skinType: oily; problems: acne, pores, pigment-spots; blackheads: t-zone; acne: red; routineTime: 2-3-min | Set 3 |
| 6 | Set 4 | gender: male; age: 30-39; skinType: oily; problems: pores, acne-marks; blackheads: sometimes; acne: none; routineTime: 10-min | Set 4 |
| 7 | Set 5 | gender: female; age: 40-49; skinType: dry; afterWash: tight; sensitivity: very; problems: dry-peeling, redness; acne: none; routineTime: 2-3-min | Set 5 |
| 8 | Set 6 | gender: female; age: 30-39; skinType: dry; afterWash: tight; problems: dry-peeling, pigment-spots, acne; acne: white; routineTime: 5-min | Set 6 |
| 9 | Set 6 is checked before Set 5 | gender: female; age: 50-59; skinType: dry; afterWash: partly-tight; sensitivity: often; problems: dry-peeling, acne-marks; acne: red; routineTime: 2-3-min | Set 6 |
| 10 | Oily without enlarged pores | gender: female; age: 20-29; skinType: oily; problems: acne, sebum; blackheads: sometimes; acne: red; routineTime: 2-3-min | Basic routine |
| 11 | Oily with no blackheads | gender: male; age: 14-20; skinType: oily; problems: pores, pigment-spots; blackheads: no; acne: red; routineTime: 2-3-min | Basic routine |
| 12 | Oily 14+, red acne, 5 minutes | gender: female; age: 20-29; skinType: oily; problems: pores, pigment-spots; blackheads: sometimes; acne: red; routineTime: 5-min | Basic routine |
| 13 | Dry skin, 14–20 | gender: female; age: 14-20; skinType: dry; afterWash: tight; sensitivity: very; problems: dry-peeling; acne: none; routineTime: 2-3-min | Basic routine |
| 14 | Dry skin, not sensitive | gender: male; age: 30-39; skinType: dry; afterWash: tight; sensitivity: sometimes; problems: dry-peeling, fine-lines; acne: none; routineTime: 2-3-min | Basic routine |
