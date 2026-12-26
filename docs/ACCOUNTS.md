# Accounts, profile, admin (since 2026-12-21)

Login is required for the lessons (`/a0`, `/a1`, `/a2`), `/profile`, `/admin` and the paid APIs (`/api/pronunciation`, `/api/tts`, `/api/check-writing`, `/api/progress`). Open: `/`, `/lernweg`, `/login`, `/register`, `/forgot-password`, `/reset-password`, `/privacy`, `/api/auth/*`, `/api/health`.

- **Stack:** Next.js route handlers + SQLite (`better-sqlite3`). Code: `src/lib/server/` (db, auth, mail, progress-store, step-info, admin), `src/middleware.ts`, `src/components/auth/`, pages `login register forgot-password reset-password profile admin privacy`.
- **Database:** `ALIF_DB_PATH` (server: `/var/lib/alif/alif.db`, outside the project so deployments keep it; local default `./data/alif.db`, git-ignored). Back it up (a copy of the file; `sqlite3 alif.db ".backup file"` while running).
- **Environment** (server: `/opt/alif/.env.production`, created/extended by `Update-Alif-Server.bat`, secrets by `Set-Alif-Secrets.bat`):
  `SESSION_SECRET` (required in production, auto-generated once), `ALIF_DB_PATH`, `APP_URL`, `RESEND_API_KEY`, `MAIL_FROM` (a domain verified at Resend), `ADMIN_EMAILS` (comma separated).
  `ALIF_REQUIRE_LOGIN=0` switches the login requirement off (the e2e tests do).
- **Roles:** `user` and `admin`. An address in `ADMIN_EMAILS` becomes admin once its e-mail is confirmed (confirmation link or password reset). Without `RESEND_API_KEY` mails are written to the server log (`pm2 logs alif`) – the link can be copied from there.
- **Progress:** the browser keeps its localStorage progress; `ProgressSync` merges it with the account (nothing is lost) and sends later changes. Per page (`step_results`): best score, last score, attempts. Score = passed items / items of the page (A1/A2 pages whose progress is one entry per item), 100 when the page is completed. "Neu starten" (profile) clears the page, keeps the best score, adds an attempt.
- **Payment (not built):** `users.plan` / `plan_expires_at` exist; nothing checks them yet. Put the check in one place (the middleware / a `canAccess(user, level)` helper) when the plans are decided.
- **Google login:** postponed.

## Payment (since 2026-12-22)

- **Plans** (`src/lib/billing.ts`): A0 20 €, A1 40 €, VAT included, one payment per level = 2 months of access (buying again while open adds 2 months after the end). Free: the letters Alif and Ba (`FREE_LETTERS`) + a limit on speech services.
- **Switch:** `ALIF_PAYWALL=1` (server env). Off = everything open (development, tests). On: `/a1/[unit]/*`, `/a0/words/[lesson]/*` and the letters except Alif/Ba show the "locked" page (`src/components/billing/locked.tsx`); administrators see everything.
- **Free limit:** `FREE_LIMIT_SPEECH` (default 30 evaluations, for good) and `FREE_LIMIT_TTS` (100 spoken texts). Over the limit `/api/pronunciation` and `/api/tts` answer 402 `free_limit`; the page shows "Du hast das kostenlose Nutzungslimit erreicht" (`limit-watcher.tsx`). Paying learners: `PAID_DAILY_LIMIT` (300 a day). Counted in the `usage` table.
- **Stripe:** Checkout (`/api/billing/checkout`), one-time `price_data` payments with metadata `app=alif`; the webhook `/api/stripe/webhook` (events `checkout.session.completed`, `checkout.session.async_payment_succeeded`) opens the level once per session id. Env: `STRIPE_SECRET` (the same Stripe account as the soot site – live keys: a real payment is a real payment), `STRIPE_WEBHOOK_SECRET` (a webhook endpoint for THIS site must be added in the Stripe dashboard). soot's own webhook ignores these payments (it only handles subscriptions).
- **Administration:** `/admin/purchases` (all purchases, total, "Zugang freischalten" for cash payments or gifts) and the same form on a learner's page.
- **Terms:** `/agb` is a DRAFT; Impressum / operator data and a lawyer's review are still needed before selling.
- `Set-Alif-Secrets.bat` asks for the Stripe key (it can take it from `E:\xampp\htdocs\soot\.env` without showing it), the webhook secret and the paywall switch.

## Azure usage (since 2026-12-25)

- **What:** `/admin/azure` (link and a card "Azure diesen Monat" on `/admin`) shows what the Alif site sent to Azure Speech: per month the pronunciation checks, audio minutes, characters of speech output, failed requests, the estimated cost in USD and the average per learner; a table of the last 30 days; the learners who used the most.
- **Meter:** `src/lib/server/azure-usage.ts`, table `azure_usage` (one row per day, service and learner; user 0 = not logged in). `/api/pronunciation` adds the length of the WAV it sends to Azure (`stt`), `/api/tts` the spoken characters of the SSML without its tags (`tts`). A failed request is counted as a failure only. Administrators are counted too. Nothing before 2026-12-25 is in it.
- **Prices** (Azure Speech S0, Germany West Central, USD): `AZURE_PRICE_STT_PER_HOUR` (default 1) and `AZURE_PRICE_TTS_PER_MILLION` (default 15) in the server environment.
- **Not counted:** the old Masaar platform (same server, same Azure key), scripts and tests on a local computer, the intro-video script. The exact bill is in the Azure portal (resource `masaar-speech` → Cost analysis / Metrics).
