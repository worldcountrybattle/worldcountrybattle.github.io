# World Country Battle — integration branch (updated 2026-12-19)

Draft candidate for owner phone test. **Do not merge to `main` yet.**

## Included — 17 games
- `index.html` — latest app preview shell: hero banner, huge TAP HERE TO
  ENTER PREVIEW (Guest), Welcome Back Pi/Non-Pi separation, Dashboard,
  Games (17 numbered), Community/binary, Leaderboards (17 games, Pi/Non-Pi
  separate), Wallet, Secure System Rules. Play buttons link to `games/`.
- `games/` — Arena Brawl, Dragon Wings v10 (Double Bullets, side notices),
  Block Craft, Bubble Epic, Jam Bus Sandfall, Math & Algebra, Candy Kingdom
  v7, Country Legends MOBA v22 (far follow camera, no battlefield drag),
  Hero Rescue, Snake Arena.io, Social Club Hub (Tongits + Poker + Mahjong +
  8-Ball Billiards, invite seats first-come, BOT after 10s, AUTO-FILE),
  Zombie Dash 3D v2, Zombie Survival 3D, Jump Hero Adventure 3D.
  Social Club's 4 games bring the total to 17.
- `wcb-config.js` — preserved existing public Supabase config (project ref
  sruxmkbwlgrpfxcpztud) and existing Monetag/CPAgrip endpoints, consolidated.
  5 Monetag placements: Dashboard/check-in, Games menu/level start,
  Result/between levels, Community/Leaderboards, Wallet/Bonus. Verify zones
  in Monetag dashboard before merge; never print full ad URLs in chat.
- `wcb-ads.js` — passive frequency-capped Monetag (max 6/hour, 5-min
  cooldown), never mid-gameplay, no points for Monetag views/clicks.
- `wcb-supabase.js` — Supabase client, read-only health check.

## Supabase state verified 2026-12-19 (owner Chrome SQL Editor)
- Project was paused; owner resumed it (free, no Pro upgrade).
- Only public table originally: `players` (20 columns), 3 players, no
  duplicate names, auth.users = 0.
- Backup created: `players_backup_20261219` (3 rows, RLS enabled).
- Secure tables created with RLS: `game_scores`, `points_ledger`,
  `daily_checkins`; unique index on lower(players.name).
- `players` RLS is ON but policy "Allow all access" (ALL, public) is still
  present — unsafe, but removing it before the new shell/auth is live would
  break the current live app. Remove only at secure cutover.
- Qualified invite = 30 successive check-ins + KYC + 1 user/name/device.
  Binary automatic Left/Right placement, cheroy13 head. Milestones
  20k/40k/60k/80k/100k, Season 6+ Mega Promo to 1,000,000, Grand 500k
  overall-points withdrawal unlock in funded windows only.

## Blockers before merge/live
1. Owner phone test of this candidate (all 17 game links).
2. Supabase Auth wiring (auth users still 0; legacy players preserved,
   nobody re-registers), server check-in/points RPCs, then remove
   "Allow all access" policy at cutover.
3. Monetag zone + CPAgrip verification by owner secure login.
4. Admin secret code server-side hash flow (owner sets it, never in chat).
5. Pi Developer Portal/SDK last. No Pi spent.
