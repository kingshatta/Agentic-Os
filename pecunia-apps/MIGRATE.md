# MIGRATE — Turn this folder into the standalone `pecunia-apps` repo

The Claude session that built this couldn't create a new GitHub repo (its access is
scoped to Agentic-Os- only), so everything is parked in this `pecunia-apps/` folder.
It is fully self-contained. Two minutes from your iPad:

## Option A — GitHub web upload (same way you made Agentic-Os-)
1. github.com → New repository → name it `pecunia-apps`.
   - **Public** if you want free GitHub Pages hosting for the Sho app (recommended —
     there's nothing secret in here). Private requires GitHub Pro for Pages.
2. In the new repo: Add file → Upload files → upload the CONTENTS of this
   `pecunia-apps/` folder (not the folder itself) — so `CLAUDE.md`, `apps/`,
   `skills/`, `projects/`, `.github/` sit at the repo root.
   (iPad tip: use the Working Copy app to copy the folder contents between repos —
   Safari upload can't do folders.)
3. Delete this MIGRATE.md from the new repo, and delete the whole `pecunia-apps/`
   folder from Agentic-Os-.

## Option B — Tell Claude
Create the empty `pecunia-apps` repo on github.com, give the Claude GitHub app access
to it (github.com → Settings → Applications → Claude → Repository access), then start
a session and say: "move the pecunia-apps folder from Agentic-Os- into the
pecunia-apps repo." Claude does the rest.

## After migrating
Follow `apps/sho/DEPLOY.md` to put the Sho app live (Supabase + GitHub Pages setup,
~30 minutes, all from iPad Safari).
