# Migration, preservation, and blockers

## Preserve exactly
- cheroy13 — owner, binary head/root, default sponsor/referral, Pi username.
- bryllv — cheroy13 Left.
- anne09 — bryllv Left.
- cheroy13 Right, bryllv Right, anne09 Left/Right start empty.
- Sponsor/inviter is separate from placement parent.
- Existing Supabase accounts/progress and the 5 Monetag placements + 1 CPAgrip
  offer are preserved; endpoints are consolidated in `wcb-config.js`.
  (Repo audit found duplicated/alternate endpoint spellings; owner must verify
  the active zones in the Monetag/CPAgrip dashboards before merge.)

## Rules carried into integration
- 1 user / 1 name / 1 device as far as realistically enforceable; KYC +
  30 successive check-ins + active gameplay + fraud review before qualified
  invite/binary credit (500 Left + 500 Right pairing design).
- Seasons 1–5 at 1,000 / 3,000 / 5,000 / 7,000 / 10,000 active users;
  withdrawals only from a funded pool at the approved milestone, USD 5 min.
- Owner/test account excluded from prize leaderboards, draws and payout pool.
- No fake scores/players/balances; CPU opponents labeled CPU.
- Ads: passive capped Monetag outside gameplay; Featured Ads / Watch &
  Unlock rewards are in-game items only, never withdrawable points for ad
  views/clicks; no "Optional" wording on user-facing reward cards.
- Pi Hub only inside Pi Browser for registered/authenticated Pi users.

## Exact blockers before live merge
1. Supabase admin access (owner secure login) to inspect schema/RLS, back up,
   reconcile `users` vs `players` vs `game_scores`, and apply migration.
2. Wire shell auth to Supabase Auth + server functions; remove any client-side
   balance/qualification authority; set admin secret code server-side only.
3. Verify Monetag zones + CPAgrip offer/completion in owner dashboards.
4. Owner phone test of branch preview: Welcome, login, all 10 game links,
   landscape, result screens, FM Radio, ads not mid-gameplay.
5. Only then merge PR to `main`; keep backup branch for rollback.


## Update 2026-12-19
Supabase resumed by owner; players=3, auth.users=0, duplicates=0. Backup players_backup_20261219 (3 rows, RLS). Created game_scores, points_ledger, daily_checkins (RLS on) + unique lower(name) index. players RLS on, 'Allow all access' ALL/public policy still present until secure cutover. Candidate updated to 17 games; do not merge before owner phone test.
