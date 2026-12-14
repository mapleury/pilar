# Mathematics Explorer (draft)
npm install
npm run dev     # http://localhost:3000
npm run build

## Changes in this iteration

- **Progress saving:** topics visited, quiz best scores, current subject and topic are saved in `localStorage` (`lib/storage.ts`). Saved data is validated on load. A "Continue where you left off" card appears on the home page, and the footer has a "Reset progress" link.
- **Algebra:** new topics *Exponents & Logs* (base and x sliders, bˣ and log_b(x) mirrored across y = x) and *Systems of Equations* (two lines, live intersection, parallel and identical cases).
- **Quiz bank:** 25 → 37 questions. Every topic now has at least one question.
- **Math helpers:** `lib/math.ts` (binomial pmf, mean, median, quadratic roots, system solver, logBase), moved out of the scenes.
- **Tests:** `npm test` runs `tests/math.test.ts` (helpers plus a content-integrity check: 4 options, 4 explanations, valid answer index and topic index, no duplicate options, every topic has a question).
# pilar
