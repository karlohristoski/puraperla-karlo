# Prompts for Antigravity

Use them in order, one step at a time. Before each step pick the mode shown (Planning or Fast).
In Planning mode: read the Implementation Plan, comment if something is wrong, then Proceed.
After each step: test it in the browser, run /explain, then /commit. Log what AI did in your AI Usage Report.

## Check the agent read the rules  (Fast mode)

```
Read AGENTS.md and SPEC.md in this folder.
In 5 short bullets, tell me what we are building and which rules you must follow.
Do not write any code yet.
```

## Step 1 · Project skeleton  (Planning mode)

```
Create the project skeleton for the Pura Perla advisor described in SPEC.md.
- app.html: a header with the title, an empty <main id="app"> and a footer.
  Load products.js, questions.js, rules.js, data.js, test-cases.js and app.js in that order.
- styles.css: simple mobile-first base styles (360 px wide first).
- app.js: only a start() function that shows a welcome screen with a heading,
  one sentence in Macedonian and a "Започни" button. Use createElement and textContent.
Show me the plan first. After the change, explain each file in 2 lines
and tell me how to open the page in the browser.
```

## Step 2 · Question screens  (Planning mode)

```
Build the question screens in app.js using QUESTIONS from questions.js.
- Show one question at a time: group name, question text and one button per option.
- Keep all answers in one object called answers, for example
  { gender: 'female', age: '30-39', problems: ['acne', 'pores'] }.
- Single-choice question: clicking an option saves it and goes to the next question.
- Question with multiple: true: options toggle on and off, and a "Продолжи" button goes next.
- Show "Прашање 3 од 16" and a "Назад" button that keeps my earlier answer.
- If nothing is picked, show a short message in Macedonian instead of going on.
- If skinType is 'normal', stop asking and call showResult(answers).
  For now showResult can just console.log(answers).
Plan first. Then explain how the answers object changes when I click.
```

## Step 3 · getFlags()  (Planning mode)

```
Write getFlags(answers) in app.js.
It returns an object with one true/false value for every flag in FLAGS (rules.js),
following the rule written next to each flag. Don't change rules.js.
Add a temporary console.log(getFlags(answers)) when the questions end.
Explain each line using this example:
{ skinType: 'oily', blackheads: 'sometimes', problems: ['pores'], age: 'under-14', acne: 'white' }
```

## Step 4 · getRoutine()  (Planning mode)

```
Write getRoutine(answers) in app.js:
1. If answers.skinType is 'normal', return the Basic routine.
2. Otherwise call getFlags(answers).
3. Find the first set in ROUTINE_SETS where every flag in needs is true
   and no flag in mustNot is true. Keep the order of ROUTINE_SETS.
4. If no set matches, use BASIC_ROUTINE.
5. Return { id, products, missing }: id of the set (or 'basic'), the full product
   objects from PRODUCTS looked up by id, and the set's missing list (or []).
Use find, every, some and map. Don't change rules.js or test-cases.js.
Then tell me to run runTests(getRoutine) in the console.
If a test fails, explain why before you fix anything.
```

## Step 5 · Result screen  (Planning mode)

```
Build showResult(answers) in app.js:
- Call getRoutine(answers). Show a title and one card per product: name, collection,
  "ориентациона цена" with the price in ден, an "out of stock" label if inStock is false,
  and a link "Види на puraperla.mk" that opens product.url in a new tab.
- If the routine has missing items, show them as a short note.
- Show the disclaimer from SPEC.md and a "Почни одново" button that clears answers
  and goes back to the start.
- createElement and textContent only.
Plan first. Then tell me how to test it with two different sets of answers.
```

## Extra · Skin-weather tip  (Planning mode)

```
Optional extra: add a skin-weather tip to the result screen.
- An input for the city (e.g. Скопје) and a button.
- getWeather(city) with async/await:
  1. https://geocoding-api.open-meteo.com/v1/search?name=CITY&count=1&language=mk
  2. https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m,relative_humidity_2m&daily=uv_index_max&timezone=auto
- Show "Се вчитува…" while loading, check response.ok, use try…catch, and use
  SAMPLE_WEATHER from data.js with a short note if anything fails.
- getSkinTip(weather) with my own if/else rules for cold, dry, humid, hot and high UV.
  No medical claims.
- Show the credit "Weather data by Open-Meteo.com".
Plan first. Explain what await does on each line.
```

## Extra · Catalogue with search  (Planning mode)

```
Optional extra: add a catalogue screen with all PRODUCTS as cards.
- A search box that filters by name as I type.
- Two filters: collection and gender. With gender 'female', show 'female' and 'any'
  products; with 'male', show 'male' and 'any'.
- A message "Нема производи" when nothing matches.
- Use filter() and createElement/textContent.
Plan first. Then explain the filter function line by line.
```

## Step 6 · Finish and deploy  (Planning mode)

```
Help me finish and deploy:
1. Check the page at 360 px wide and fix anything that doesn't fit.
2. Write README.md: what the app does, the live URL (leave a placeholder),
   how getRoutine works in 5 lines, and the credit line if I used Open-Meteo.
3. Check that app.html is linked from my portfolio navigation.
4. List the steps to deploy on Netlify from my GitHub repo.
   Don't run anything that needs my passwords.
Then run the /check workflow.
```

## When you're stuck  (Fast mode)

```
I get this error: [paste the error and the line].
Don't fix it yet. Explain in simple words what it means, give me the 2 most likely
causes in my code, and how to check each one in Chrome DevTools.
```

## Make sure you understand it  (Fast mode)

```
Explain getRoutine line by line using the answers from test case 5 in test-cases.js.
Then ask me one question to check that I understood.
```
