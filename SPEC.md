# Pura Perla – Clean Skin Ritual Advisor

One-page spec. You can paste it to the AI agent as context.

## Goal
A small, mobile-friendly web app for puraperla.mk (natural cosmetics, Skopje).
The customer answers a few questions about their skin and gets a skin-care routine
made of real Pura Perla products, with links to the shop.

## Must have
1. Question screens, one question at a time, taken from `questions.js`
   (16 questions: gender, age, skin type, then the client's other questions).
   - Back button and "Question 3 of 16" progress.
   - You can't go on without an answer. Show a clear message if nothing is picked.
   - Question `problems` allows several answers (`multiple: true`).
2. Early stop: if skin type is **normal** ("Нормална"), stop the questions
   and show the Basic routine right away (the client asked for this).
3. `getFlags(answers)` turns the answers into true/false flags (see `FLAGS` in `rules.js`).
4. `getRoutine(answers)` returns the routine:
   - the first set in `ROUTINE_SETS` whose `needs` flags are all true
     and whose `mustNot` flags are all false
   - otherwise `BASIC_ROUTINE` (Glowy Skin Serum + The Ultimate Hyaluronic Moisturizer)
   - it must pass every case in `test-cases.js`
5. Result screen: one card per product with name, collection, orientation price,
   "out of stock" label if needed, and a link to the product page on puraperla.mk.
   Plus the disclaimer and a "Start again" button.
6. Disclaimer on the result screen, exactly:
   "Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог."
   (English: "This advisor gives general care suggestions, not medical advice. For skin conditions, consult a dermatologist.")
7. Works on a phone (360 px wide), deployed on Netlify, linked from your portfolio as `app.html`.

## Prices
Prices in `products.js` were copied from puraperla.mk on 2026-12-15 and can be outdated.
The shop page is always right. Either leave prices out, or label them clearly as an
orientation price ("ориентациона цена") next to the "View on puraperla.mk" link.

## Nice to have (hints, not required)
Pick one small extra to make your app stand out. For example:
- Skin-weather tip: city input, live weather from Open-Meteo (no API key),
  one tip from your own if/else rules, sample data from `data.js` if the API fails.
  Credit: "Weather data by Open-Meteo.com".
- Catalogue: all products with a search box and filters (collection, gender).
- Your own idea: print/share the routine, dark mode, a short "why this product" text…

## Files
```
app.html      the page
styles.css    your design
app.js        your code: screens, getFlags, getRoutine, result
products.js   PRODUCTS (client data, do not edit)
questions.js  QUESTIONS (client data, do not edit)
rules.js      FLAGS, ROUTINE_SETS, BASIC_ROUTINE (client data, do not edit)
data.js       SAMPLE_WEATHER (only for the weather tip)
test-cases.js TEST_CASES + runTests() to check getRoutine
README.md     live URL, how the routine logic works
```
Load order in app.html: products.js, questions.js, rules.js, data.js, test-cases.js, app.js.

## Rules
- Plain HTML, CSS and JavaScript only. No React, TypeScript, npm or build tools.
- Show data with `createElement` + `textContent`. Never `innerHTML`.
- No shop, cart, checkout, login. Don't save or send the customer's answers.
- No API keys or passwords in code or in AI chats.
- Use only real product names, links and texts from the data. No invented reviews or medical claims.
- Customer-facing text in Macedonian, code in English.
- Commit after each step with a clear message.
- Use AI piece by piece. You must be able to explain every function, line by line.
  Log what AI helped with in your AI Usage Report.

## Done when
- [ ] All 16 questions work on a phone, with Back and validation
- [ ] Normal skin stops early with the Basic routine
- [ ] `runTests(getRoutine)` shows every test as passed
- [ ] Result cards link to the right product pages, with disclaimer
- [ ] Live on Netlify, linked from the portfolio, README filled in
