# GO-LIVE runbook — The Sho (execute exactly, no questions needed)

You are a Claude Code session with access to BOTH `pecuniaacqco-jpg/Agentic-Os-`
and `pecuniaacqco-jpg/pecunia-apps`. Sheen has already approved go-live. Execute:

## 1. Get the app code
- In the Agentic-Os- clone, check out branch `claude/camp-laundry-tracker-dbjekv`
  (fetch it if needed). All app code lives in its `pecunia-apps/` folder.

## 2. Populate the pecunia-apps repo
- Copy the CONTENTS of `pecunia-apps/` (so `CLAUDE.md`, `README.md`, `apps/`,
  `skills/`, `projects/`, `.github/`) to the ROOT of the pecunia-apps clone.
- EXCLUDE: `MIGRATE.md` (obsolete), any `node_modules/` or `dist/` directories.
- Commit to `main` with message `[sho-laundry] Migrate The Sho from Agentic-Os- — go live`
  and push. Retry pushes up to 4 times with backoff on network errors.

## 3. Watch the deploy
- The push triggers `.github/workflows/deploy-sho.yml`, which builds `apps/sho`
  and auto-enables + deploys GitHub Pages (`configure-pages` has `enablement: true`).
- Watch the Actions run via the GitHub MCP tools. If it fails, read the job logs,
  fix, push again. Common gotcha: repo not public → Pages enablement fails; report
  that to Sheen instead of retrying.

## 4. Verify live
- App URL: `https://pecuniaacqco-jpg.github.io/pecunia-apps/`
- Confirm the page serves, `manifest.webmanifest` and `sw.js` load, and the app
  boots (it will show a DEMO badge — correct until Supabase is configured).
- If Playwright/Chromium is available, drive the core flow once (onboard → start a
  load on a free washer → countdown shows) and screenshot it.

## 5. Report back to Sheen (in chat)
- The live app URL and the poster URL (`…/pecunia-apps/poster.html`) for printing.
- Next step reminder: Supabase setup per `apps/sho/DEPLOY.md` steps 2–5 (his
  dashboard; ~20 min) — after which he pastes supabaseUrl / anon key / VAPID public
  key into chat and you edit `apps/sho/public/config.js` on main and push
  (auto-redeploys; DEMO badge disappears).

## 6. Clean up Agentic-Os-
- On branch `claude/camp-laundry-tracker-dbjekv`: delete the `pecunia-apps/` folder
  and this GO-LIVE.md, update `projects/sho-laundry-app.md` Current State to point
  at the live URL, commit `[sho-laundry] migrated to pecunia-apps repo — live`, push.

## Hard rules that still apply
- Do not touch Supabase credentials in the repo — config.js gets only the public
  anon key and VAPID public key.
- Do not create pull requests; push directly as instructed above.
