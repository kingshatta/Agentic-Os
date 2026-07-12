# Project: The Sho — Camp Cho-Yeh Laundry App

## What & where
Free PWA for the Pines/Timbers Sho laundry rooms: live machine board, load-done +
displaced-load notifications, busyness meter, camp events with notify-all.
All app code lives in the `pecunia-apps/` folder of this repo, which is a
self-contained repo-in-waiting — see `pecunia-apps/MIGRATE.md` for the two-minute
move to its own GitHub repo (the Claude session couldn't create repos with its
current GitHub access).

## Current State
Built, branded, and verified 2026-07-12. Full Camp Cho-Yeh branding (official logo,
greens #004712/#387c2b, "Nature That Nurtures", mission statement), animated UI,
6 washers + 6 dryers per sho, live-only busyness meter (history strip removed per
Sheen). 17-check Playwright e2e passes; Supabase schema smoke-tested on local
Postgres 16. Deploy workflow, DEPLOY.md (iPad, ~30 min, $0), branded QR poster.

Waiting on Sheen: (1) migrate pecunia-apps to its own public repo (MIGRATE.md),
(2) run DEPLOY.md, (3) go-live approval. Nothing is deployed or public yet.
