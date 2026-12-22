# Pura Perla starter kit

Everything you need to start the Pura Perla Clean Skin Ritual Advisor (Module 3).

## Start here
1. Unzip this folder into your portfolio project (or open it as a new workspace in Antigravity).
2. Read SPEC.md: what to build, the rules, and "Done when".
3. Antigravity reads AGENTS.md by itself. It tells the agent how to help you.
4. Open prompts.md and go step by step. Use Planning mode for the build steps.
5. After each step: test in the browser, run /explain, then /commit.

## What's inside
| File | What it is |
|---|---|
| SPEC.md | One-page spec. Paste it to the agent if it needs context. |
| AGENTS.md | Rules the agent follows in this folder (plain JS, no innerHTML, small steps, explain). |
| prompts.md | Copy-ready prompts, in order. |
| .agents/workflows/ | Slash commands for Antigravity: /explain, /check, /commit. |
| products.js | `PRODUCTS`: the 43 products from puraperla.mk, with a `gender` field. |
| products.json | The same products as JSON. |
| questions.js | `QUESTIONS`: the client's questions, gender and age first. |
| rules.js | `FLAGS`, `ROUTINE_SETS`, `BASIC_ROUTINE`: the client's decision matrix. |
| test-cases.js | `TEST_CASES` and `runTests(getRoutine)` to check your logic. |
| data.js | `SAMPLE_WEATHER` for the optional weather tip. |
| decision-matrix.md, test-cases.md, client-questions.md | The same data, easy to read. |

Click through the decision matrix: https://pura-perla-answer-tree.vercel.app

## Good to know
- Prices were copied from puraperla.mk on 2026-12-15 and can be outdated. The shop page is
  always right. Show them as "ориентациона цена" next to the link, or leave them out.
- `gender` does not change the routine. It is there for a catalogue filter or extras.
- The weather tip and the catalogue are optional. One small, well-made extra makes your app stand out.
- Don't edit products.js, questions.js, rules.js or test-cases.js. Your code goes in app.js.

## AI photo analysis
Photo analysis remains disabled until SKINIC's official API documentation, image-retention and
deletion terms, age requirements, and a secure backend are verified. The AI entry point explains
this and does not request or send a photograph. Both questionnaire paths start with the existing
age, sex, and skin-type questions.
