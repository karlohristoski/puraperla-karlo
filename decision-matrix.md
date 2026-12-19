# Decision matrix

How the answers pick a routine. Click through it here: https://pura-perla-answer-tree.vercel.app

1. Skin type **Нормална** (normal): stop the questions, show the Basic routine.
2. Otherwise turn the answers into flags (FLAGS in rules.js).
3. Check the sets in this order: 1, 2, 3, 4, 6, 5. The first set whose `needs` are all true and `mustNot` all false wins.
4. No set fits: show the Basic routine.

| Set | For whom | needs | must not | Products |
|---|---|---|---|---|
| 1 | Oily skin, enlarged pores, blackheads, red acne, under 14 | oily, pores, blackheads, acneRed, under14 | — | САПУН ЗА ЛИЦЕ СО АКТИВЕН ЈАГЛЕН, ANTI-OXIDANT SERUM, МАСКА ЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА |
| 2 | Oily skin, enlarged pores, blackheads, white or no acne, under 14 | oily, pores, blackheads, acneWhiteOrNone, under14 | — | САПУН ЗА ЛИЦЕ СО АКТИВЕН ЈАГЛЕН, ANTI-OXIDANT SERUM, ПИЛИНГЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА, МАСКА ЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА |
| 3 | Oily skin, pores, blackheads, red acne, spots, 14+, short routine | oily, pores, blackheads, acneRed, spots, shortRoutine | under14 | САПУН ЗА ЛИЦЕ СО АКТИВЕН ЈАГЛЕН, YOUTH GLOW SERUM, ULTRA-CALMING MOISTURIZER, МАСКА ЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА |
| 4 | Oily skin, pores, blackheads, white or no acne, spots, 14+, long routine | oily, pores, blackheads, acneWhiteOrNone, spots, longRoutine | under14 | САПУН ЗА ЛИЦЕ СО АКТИВЕН ЈАГЛЕН, МАСЛЕН ОТСТРАНУВАЧ НА ШМИНКА, ПИЛИНГЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА, YOUTH GLOW SERUM, ULTRA-CALMING MOISTURIZER, ANTI-OXIDANT SERUM, МАСКА ЗА ЛИЦЕ СО ЗЕЛЕНА ГЛИНА |
| 6 | Dry skin, tight, peeling, spots and acne, 20+ | dry, tight, peeling, spots, anyAcne, over20 | — | САПУН ЗА ЛИЦЕ СО АКТИВЕН ЈАГЛЕН, МАСЛЕН ОТСТРАНУВАЧ НА ШМИНКА, ПИЛИНГ ЗА ЛИЦЕ СО БЕЛА ГЛИНА, BRIGHTENING SERUM, GLOWY SKIN SERUM, THE ULTIMATE HYALURONIC MOISTURIZER, МАСКА ЗА ЛИЦЕ СО БЕЛА ГЛИНА |
| 5 | Dry, sensitive skin, tight, peeling, 20+, short routine | dry, tight, peeling, sensitive, over20, shortRoutine | — | THE ULTIMATE HYALURONIC MOISTURIZER, GLOWY SKIN SERUM, МАСКА ЗА ЛИЦЕ СО БЕЛА ГЛИНА (+ Lavender soap (not on the shop yet)) |
| Basic | Normal skin, and any answers the 6 sets do not cover (confirmed by the client) | — | — | GLOWY SKIN SERUM, THE ULTIMATE HYALURONIC MOISTURIZER |

## Flags

| Flag | True when |
|---|---|
| oily | skinType is 'oily' |
| dry | skinType is 'dry' |
| tight | afterWash is 'tight' or 'partly-tight' |
| sensitive | sensitivity is 'often' or 'very' |
| pores | problems includes 'pores' |
| peeling | problems includes 'dry-peeling' |
| spots | problems includes 'pigment-spots' or 'acne-marks' |
| blackheads | blackheads is answered and is not 'no' |
| acneRed | acne is 'red' |
| acneWhiteOrNone | acne is 'white' or 'none' |
| anyAcne | problems includes 'acne', or acne is answered and is not 'none' |
| under14 | age is 'under-14' |
| over20 | age is answered and is not 'under-14' or '14-20' |
| shortRoutine | routineTime is '2-3-min' |
| longRoutine | routineTime is '10-min' |

Answers that do not appear in any flag (goal, dehydration, seasons, spf, priority, currentRoutine, texture, gender) do not change the routine. Use them in the result text or the customer's skin profile if you like.
