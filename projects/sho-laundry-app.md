# Project: The Sho — Camp Cho-Yeh Laundry App

## What & where
Free PWA for the Pines/Timbers Sho laundry rooms: live machine board, load-done +
displaced-load notifications, busyness meter, camp events with notify-all.
All app code lives in the `pecunia-apps/` folder of this repo, which is a
self-contained repo-in-waiting — see `pecunia-apps/MIGRATE.md` for the two-minute
move to its own GitHub repo (the Claude session couldn't create repos with its
current GitHub access).

## Current State
Built and verified 2026-07-12. Frontend (Vite+React+TS PWA) passes a 14-check
Playwright end-to-end run in demo mode; Supabase schema smoke-tested on a local
Postgres 16 (displacement, permission guards, busyness aggregation all pass).
Deploy workflow, DEPLOY.md (iPad, ~30 min, $0) and printable QR poster included.

Waiting on Sheen: (1) migrate pecunia-apps to its own public repo, (2) confirm
real washer/dryer counts per sho (placeholder: 4+4 each), (3) run DEPLOY.md,
(4) go-live approval. Nothing is deployed or public yet.
