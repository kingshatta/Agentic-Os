# Project: The Sho — Camp Cho-Yeh Laundry Tracker

## What it is
Free PWA for Camp Cho-Yeh's two laundry rooms (Pines Sho, Timbers Sho). Live machine board (who's using what, minutes left), push notification when your load is done, displaced-load tracking when someone pulls your clothes out, Planet-Fitness-style busyness meter, and a camp events board (watch parties) with notify-all.

## Key decisions (confirmed with Sheen 2026-07-12)
- PWA, not app store — $0, QR-code distribution, iOS 16.4+ Add-to-Home-Screen for push.
- Name-only identity, no login. Device UUID in localStorage.
- Anyone can create events; creator can delete, anyone can report.
- Backend: Supabase free tier. Hosting: GitHub Pages.
- Machine counts are PLACEHOLDERS (4 washers + 4 dryers per sho) until Sheen confirms real counts.

## Current State
App built at `apps/sho/` with full demo mode (LocalDemoAdapter) and SupabaseAdapter. Supabase schema, push edge function, deploy workflow, DEPLOY.md, and printable QR poster included. Verified end-to-end with Playwright in demo mode. NOT deployed — waiting on: (1) Sheen to create the standalone pecunia-apps repo (see MIGRATE.md), (2) real machine counts per sho, (3) Supabase project creation per DEPLOY.md, (4) explicit go-live approval.
