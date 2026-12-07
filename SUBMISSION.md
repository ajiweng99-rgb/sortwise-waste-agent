# SortWise — Devpost submission draft (Arbiter Hacks V1)

> DRAFT — not submitted. Parent/browser steps are at the bottom.

## Track

**Theme track** — tools to reduce, sort, or recycle waste.
(Eligible for Theme 1st $2,100 / 2nd $1,550; General prizes are the same
amounts but the theme track fits the idea exactly.)

## Project name

**SortWise — the waste-sorting agent**

## Tagline

Ask it before you bin it — the agent that tells you the right bin, why, and
how much of your week stayed out of landfill.

## Description (Devpost "About" — paste-ready)

Most household waste is sorted wrong. Greasy pizza boxes contaminate paper
recycling, batteries start fires in garbage trucks, and cooking oil poured
down the drain pollutes water. SortWise is a small AI agent you ask before you
bin it: type what you're throwing away — in English or Indonesian — and it
tells you the right bin, why, what not to do, and how to avoid the next one.

What makes it an agent, not a lookup table:

- **It asks back.** Type "bottle" and it asks what was in it — a drink bottle
  is recycling, an oil bottle is hazardous. It clarifies instead of guessing.
- **It shows its reasoning.** Every verdict carries a reasoning trace and a
  confidence score, so you can check the answer instead of trusting a black box.
- **It is honest when it doesn't know.** An unknown item gets "I don't know"
  plus the safest bin — never an invented answer.
- **It keeps score.** Everything you sort is logged; "my week" gives a
  diversion rate, a grade from A to D, and per-bin bars. Sorting becomes a
  number you can improve.

Under the hood it is a deterministic reasoning agent: a 72-item bilingual
knowledge base (English + Indonesian) across 5 categories — recyclable,
organic, hazardous (B3), e-waste, residual — with exact matching, typo-tolerant
token scoring, and ambiguity rules. No LLM call, no API key, no account, no
data leaving your machine. The whole thing is zero-dependency Node.js with
31 passing tests, and it runs with `npm start`.

Built for the real world: sorting rules vary by city, so SortWise uses widely
shared rules and says where a rule is local. Text-only by design — a photo
classifier would need a model and a dataset; the text agent is what fits in
2–3 days and is demo-proof.

## Built with

Node.js (zero dependencies), vanilla JavaScript + HTML/CSS, `node --test`.

## Try it out

- Repo: `<GITHUB_REPO_URL>` (public repo — parent/browser step)
- Demo video (2:30, YouTube): `<YOUTUBE_URL>` (record per DEMO.md, then upload)
- Run locally: `npm test` then `npm start` → http://localhost:3000
  (or `http://localhost:3000/?demo=1` for the one-click scripted demo)

## Checklist

- [x] App built and tested: 31/31 tests pass, server smoke-tested, screenshots taken
- [x] README with run instructions, DEMO.md shot-by-shot script, screenshots in repo
- [ ] **Parent/browser:** create public GitHub repo (e.g. `sortwise-waste-agent`), push `~/workspace/arbiter-hacks-2026/`
- [ ] **Parent/browser:** record demo video per DEMO.md (screen recording + FFmpeg), upload to YouTube (public/unlisted)
- [ ] **Parent/browser:** register on Devpost as Apollo_0x696, submit with the fields above, repo URL + video URL, before 21 Dec 2026 12:00 WIB
- [ ] Target: everything submitted by 19 Dec 2026 (2 days of buffer)
