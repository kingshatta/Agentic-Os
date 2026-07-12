# SETUP — Wiring the Agentic OS (iPad-first)

## 1. GitHub (the source of truth)
GitHub is the OS's hard drive. Obsidian and Claude Code are just windows into it.

1. Create a PRIVATE repo: `agentic-os`.
2. Upload this folder's contents (GitHub web/app works fine from iPad: repo → Add file → Upload files).
3. Repo layout you're committing to:

```
agentic-os/
├── CLAUDE.md              ← kernel: read first, every session
├── SETUP.md               ← this file
├── skills/
│   ├── prospect-research/
│   │   ├── SKILL.md
│   │   └── references/ (icp.md, suppression.csv, scoring-examples.md)
│   ├── outreach-personalization/SKILL.md
│   └── reply-handler/SKILL.md
├── projects/              ← one .md per project, capped Current State section
├── notes/                 ← raw captures
├── frameworks/            ← idea-evaluation framework, proof.md
└── archive/
```

## 2. How SKILL.md files actually work
- **Frontmatter (name + description)** is the trigger. Claude sees ALL skill descriptions all the time and decides which to open. Write descriptions "pushy" — list the exact phrases you'd naturally say ("build my list," "prep today's batch") so the skill fires when you talk like yourself.
- **Body** loads only when triggered. Keep under ~500 lines.
- **references/** files load only when the skill tells Claude to read them. Put big, changing data (ICP, suppression list) there — not in the body.
- In Claude Code, project skills live in `.claude/skills/<name>/SKILL.md`. Easiest move: keep skills in `/skills/` for portability and symlink or copy into `.claude/skills/` — or just tell Claude Code in CLAUDE.md to read `/skills/` (which the kernel already does).

## 3. Claude Code wiring
1. In a Claude Code session (cloud/scheduled task on your plan): clone the repo. It auto-reads CLAUDE.md at session start — that's why the kernel holds the session protocol and hard rules.
2. Scheduled task prompt is now tiny, e.g.:
   > "Run the prospect-research skill for the [offer] campaign. Then run outreach-personalization on today's batch. Queue drafts, do not send. Commit all outputs."
3. Every session ends with a commit — that commit IS your memory. Next session reads the updated project file and picks up where the last one stopped.

## 4. Obsidian (the human window)
- Install Obsidian (iPad) → open a vault pointed at a synced copy of the repo.
- iPad Git sync options: **Working Copy** app (clone repo → share folder into Obsidian via Files) is the cleanest. Pull in the morning to read what agents did overnight; edit ICP/notes; push.
- Obsidian adds zero magic for the agents — Claude reads raw markdown from GitHub either way. Obsidian is purely YOUR reading/editing layer. Don't let plugins create formats Claude can't parse (keep it plain markdown, no proprietary embeds).

## 5. Order of operations (this week)
1. Push repo (today).
2. Fill in `icp.md` — ONE offer, committed. Everything downstream depends on this.
3. Buy 3 lookalike domains + inboxes, start warmup in Instantly/Smartlead (clock starts now, ~2–3 weeks).
4. While warming: run prospect-research daily as a scheduled task, banking scored batches.
5. Warmup done → outreach-personalization goes live at 25/day, you approve every send, scale to 100+/day only after reply data confirms the offer.
