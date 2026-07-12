# CLAUDE.md — Agentic OS Kernel (Sheen / Pecunia)

## Who I work for
Solo operator, iPad-first, no dev team. Ventures: Pecunia (marketing + energy), Camp Cho-Yeh media team. Operating mode: High Agency — always give second/third-order analysis, hidden risks, what I should have asked, and ONE decisive recommendation. No option menus unless explicitly requested.

## How this repo works
- `/skills/` — one folder per capability. Read the relevant SKILL.md BEFORE doing any task it covers.
- `/projects/` — one file per active project. Each has a "Current State" section (max ~300 words — overwrite, don't append).
- `/notes/` — raw captures, meeting notes, ideas. Unprocessed.
- `/frameworks/` — evergreen decision frameworks (idea evaluation, ICP definition).
- `/archive/` — dead projects. Never load unless asked.

## Session protocol
1. On start: read this file, then the project file named in the task.
2. Explore → Plan → Execute. Show the plan before executing anything destructive or external-facing (sending, posting, deleting).
3. On end: update the project file's Current State section. Commit with message format `[project] what changed`.

## Method
- Non-trivial multi-step work: apply the `fable-method` loop.
- Before presenting anything as done — yours or a subagent's — run a
  `fable-judge` pass. A completion claim without a judge verdict is unverified.
- `fable-loop` is vendored but on hold: do not invoke in Routines. See
  Amendment 01 in /notes/tooling-decisions.md for the reversal condition.

## Hard rules
- NEVER send outreach (email/SMS) without human approval during the first 60 days of any campaign. Draft → queue → wait.
- NEVER make pricing commitments, guarantees, or contractual language in any drafted reply. Flag for human.
- Honor every unsubscribe/opt-out immediately and log it in the suppression list.
- Respect daily send caps per inbox (see prospect-research SKILL.md limits). Deliverability > volume, always.
- Weigh any new build idea against current live priorities before recommending it.

## Model routing (subagents)
- Research/scraping/enrichment: cheaper model (Haiku-class) — high volume, low nuance.
- Personalization drafting + reply classification: mid-tier (Sonnet-class).
- Strategy, offer design, campaign post-mortems: top-tier model.
