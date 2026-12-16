# Zero to One

A 14-day structured system that takes a solo founder from idea to first paying customer.
Single-page React app — no backend, no accounts. Everything you enter and everything the
LLM generates is cached in your browser's `localStorage`.

## What it does

1. **Idea intake** — describe the idea, target customer and price. The LLM asks 3 clarifying
   questions that force specificity; you must answer them before the playbook unlocks.
2. **Personalized 14-day playbook** — each day has a task, a success metric, and a template
   written by the LLM for *your* idea and customer. Fixed template days: Day 1 problem
   validation script, Day 3 landing page copy, Day 5 outreach email, Day 7 customer interview
   guide, Day 10 sales conversation framework, Day 14 post-mortem. Templates are generated
   lazily the first time you open a day, then cached.
3. **Daily execution log** — per-day "mark complete" toggle plus "What happened?" and
   "What's the specific blocker if incomplete?" (150 characters each).
4. **Decision tree** — 8 common sticking points; pick one and get the 3 likeliest causes for
   your specific business, each expandable into diagnosis, fix and success signal.
5. **Launch readiness score** — 0–100 composite, always visible in the header:
   days completed (50 pts, target 14) + outreach sent (30 pts, target 50) +
   conversations held (20 pts, target 8).
6. **Day 14 post-mortem** — guided reflection (worked / failed / next 14 days) that the LLM
   turns into a one-page summary with a persevere-pivot-stop verdict.

## Setup

```bash
cd zero-to-one
npm install
cp .env.example .env   # then add your key
npm run dev            # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## LLM provider and API key

Provider: **Anthropic (Claude)**, called directly from the browser via the Messages API.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_LLM_API_KEY` | Anthropic API key (`sk-ant-...`) | none |
| `VITE_LLM_MODEL` | Model id | `claude-sonnet-4-5` |

The key can also be pasted into **Settings → LLM provider** in the UI, which stores it in
`localStorage` and takes precedence over the env var. This is a client-side-only app, so the
key is visible to anyone using that browser — use a scoped, disposable key.

### Swapping providers

All LLM traffic goes through `src/services/llm.js`. Reimplement the single `callProvider`
function (and `PROVIDER_NAME`) for OpenAI or anything else; `complete` / `completeJson` and
every caller stay unchanged. Prompt construction lives separately in `src/lib/generate.js`.

## Structure

```
src/
  services/llm.js       provider adapter (the only file that talks to an LLM API)
  lib/generate.js       prompts: clarifiers, day templates, decision branches, post-mortem
  lib/playbook.js       the 14-day skeleton + the 8 sticking points
  lib/score.js          launch readiness scoring
  lib/storage.js        namespaced localStorage helpers
  state/AppState.jsx    single persisted app store (profile, logs, templates, counters)
  components/           ProgressHeader, IdeaIntake, Playbook, DayCard, DayDetail,
                        Counters, DecisionTree, PostMortem, Settings, Markdown
```

## Data and privacy

Nothing leaves the browser except the prompts sent to Anthropic. **Settings → Start over**
clears all stored data.
