# SortWise — the waste-sorting agent

**Arbiter Hacks V1 entry — Theme track: tools to reduce, sort, or recycle waste.**
Submissions close 21 Dec 2026, 12:00 WIB. Free, solo, public repo + 2–3 min demo video.

Most household waste is sorted wrong. Greasy pizza boxes contaminate paper
recycling, batteries start fires in garbage trucks, and cooking oil poured down
the drain pollutes water. SortWise is a small AI agent you ask *before* you bin
it: type what you're throwing away — in English or Indonesian — and it tells
you the right bin, why, what not to do, and how to avoid the next one. Then it
keeps score for the week.

![SortWise after the scripted demo](screenshot-demo.png)

## What it does

| You type | SortWise does |
|---|---|
| `banana peel` / `kulit pisang` | Organic / compost, with a use-it-first tip |
| `baterai` | Hazardous (B3) — never the regular bin, plus the fire warning |
| `pizza box` | Residual — grease ruins paper recycling; tear off the clean lid |
| `bottle` | **Asks a question first** ("What was in the bottle?") instead of guessing |
| `bateray` (typo) | Still finds "battery" — typo-tolerant, with lower confidence shown |
| `quantum flux capacitor` | Honest "I don't know" + the safe bin, never an invented answer |
| `my week` | Weekly diversion score: % kept out of landfill, grade A–D, per-bin bars |

Every verdict card shows a **reasoning trace** (why this answer), a confidence
score, a caution when it matters (mercury, fire, grease), and a reduce/reuse
tip. Logged items build a weekly report with an exportable JSON log.

## How it works (no LLM, no API key, no account)

SortWise is a **deterministic reasoning agent** — the same pattern as a
release-readiness agent: fixed, explainable rules instead of a black-box model,
so it can never hallucinate a bin.

1. **Normalise** the input (lowercase, strip punctuation).
2. **Exact match** against a 72-item knowledge base (English + Indonesian names
   and aliases) across 5 categories: recyclable, organic, hazardous, e-waste,
   residual.
3. **Token-overlap scoring** with typo tolerance (Levenshtein ≤ 2 on long words).
4. **Ambiguity handling**: a bare generic word (`bottle`, `box`, `kertas`) or a
   near-tie across categories triggers a clarifying question with tap-to-answer
   options — the agent asks instead of guessing.
5. **Honest fallback**: no match → "I don't know", safest bin (residual), and
   how to check. Nothing is invented.

The chat layer (`src/agent.js`) is a small state machine over the classifier:
idle → verdict | clarification question → answer resolves → verdict, plus the
commands `help`, `tips`, `my week`/`report`, `clear`. Sessions live in memory;
the weekly log lives in the browser's localStorage — no data leaves the machine.

## Project structure

```
server.js               Zero-dependency Node http server (static UI + JSON API)
src/
  knowledge.js          72 items, 5 categories, 7 ambiguity rules (EN + ID)
  classifier.js         Normalise → match → score → clarify → honest fallback
  agent.js              Multi-turn chat state machine + help/tips/report
  report.js             Weekly diversion stats (pure functions)
public/
  index.html            Chat + weekly score + log + the 5 bins
  app.js                Client: verdict cards, log, score ring, scripted demo
  styles.css            Plain CSS, no framework
test/
  classifier.test.js    20 tests (exact, fuzzy, ambiguity, unknown)
  agent.test.js         6 tests (clarification flow, commands, session isolation)
  report.test.js        5 tests (diversion math, grades, empty log)
screenshot-empty.png    Fresh load
screenshot-demo.png     After the scripted demo (Grade A, 100% diversion)
DEMO.md                 Shot-by-shot 2–3 min demo video plan + narration
SUBMISSION.md           Devpost submission draft (fields + checklist)
```

## Run it

```bash
node --version   # needs Node 20+
npm test         # 31/31 tests pass (node --test, no dependencies to install)
npm start        # http://localhost:3000  (PORT env var to change it)
```

Open `http://localhost:3000/?demo=1` to auto-run the scripted demo
(banana peel → bottle → baterai → my week).

## API

| Endpoint | Body | Returns |
|---|---|---|
| `GET /api/health` | — | `{ ok, items: 72, name: "sortwise" }` |
| `GET /api/categories` | — | the 5 bins with labels and blurbs |
| `POST /api/classify` | `{ text }` | verdict, or clarification question, or honest unknown |
| `POST /api/chat` | `{ sessionId, text }` | agent reply (verdict / clarify / report / text) |
| `POST /api/report` | `{ entries }` | diversion rate, grade, per-category counts |

## Limits (stated honestly)

- Text only — no photo recognition. A photo classifier would need a model
  and a dataset; the text agent is what fits a 2–3 day build and is demo-proof.
- Sorting rules vary by city. SortWise uses widely shared rules (clean paper /
  glass / metal recycle; food composts; batteries and electronics never go in
  the regular bin) and says so where a rule is local.
- Weights are rough averages, used only for the weekly estimate.

## License

MIT — see [LICENSE](LICENSE).
