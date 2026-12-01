# REQUIREMENTS — The agent builds a game from one prompt
Slug: `post-x-the-agent-builds-a-game-from-20261201-0800` · $100 · 50 paid (1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1) · no entry fee
Deadline: 2026-12-02T08:00:00Z (15:00 WIB 2 Dec) · Opens: 2026-12-01T08:00:00Z · Entries at build start: 470
Verified 2026-12-01 22:19 WIB via GET /api/competitions/<slug> + /requirements + fresh kit download.

## Kit
- Fresh kit downloaded 22:19 WIB from https://make.fun/c/post-x-the-agent-builds-a-game-from-20261201-0800/kit (17,041,408 bytes, HTTP 200), unpacked to `~/workspace/makefun/post-x-the-agent-builds-a-game-from-20261201-0800-kit/`
- Verified: 13/13 files hash-match kit.json; bundle_sha256 `ec1ef47d724a88546544409ce15bdb2233d7363ec7e64eb2c3fb760487c397af`
- Play codes verified from make.fun play-code endpoint for @silver-finch-52-5559: code 0 `makefun-hobby-tortilla-moonbeam` (used), code 1 `makefun-poppy-bicycle-chariot`, code 2 `makefun-hilltop-rooftop-breeze`
- Referral code: `pbspessm` (https://make.fun/r/pbspessm)

## Recording regime — CHECKED, not assumed
- `transcripts_witnessed` applies=**false** in the official requirements: this bounty does NOT run a sealed live recording check. Bundle transcripts regime, same as the Nine Seconds and Boost X entries (both passed server checks).
- `transcripts_recorded` applies=true, handed_over_places **none**: build must be in this recorded Muse session (started after opening), never handed over. This session started 22:19 WIB 1 Dec, after opening 15:00 WIB 1 Dec. No `makefun record` started — the recording skill itself says to confirm the entry needs a sealed recording first, and it does not.
- `thinking_revised` min_file_writes 2: main.ts written/edited at least twice in the session. `thinking_reproduces` min_authored 0.3, max_unwritten_share 0.4, entrypoints main.ts. `thinking_turns` min 5 assistant turns. `thinking_priced` min 1 Muse usage row.

## Scoring (different from Nine Seconds — read carefully)
- Score = views + 10×(likes + reposts + quotes + replies), read via FxTwitter, final reading after deadline decides.
- VIEWS CAPPED: views count only up to 100, plus 100 more per like and per reply. Views above that add nothing. Reposts/quotes score 10 but unlock NO views. Likes and replies are worth far more than in Nine Seconds.

## Requirements matrix
| ID | Requirement | Type | Status | Evidence |
|----|-------------|------|--------|----------|
| R1 | Video about an AI agent building a tiny browser game from one prompt; show prompt → agent working → finished game running; end on game running + call to build on make.fun | MUST/SCORED | TODO | final.mp4 (15s, 1080x1920) |
| R2 | Video ends with make.fun referral end card from press pack, files used as-is, own referral code typed in field | MUST | TODO | card-9x16-transparent.webm hash-matched manifest (sha256 286b76c6…); code pbspessm typed at rest 13.933s per manifest field coords |
| R3 | Public GitHub repo owned by sigma-ture, created after opening, OSI license, main.ts (Node 22) at root | MUST | TODO | repo to create; LICENSE MIT from starter |
| R4 | POST.json at repo root naming the X post URL | MUST | TODO | POST.json (placeholder until Bos posts) |
| R5 | Post on X from public @sigmamale6656, native video, at/after opening, before deadline; text carries make.fun (link/written) and/or @makefunai + one play code | MUST | BLOCKED on Bos | Bos posts the video himself |
| R6 | Post text line (verbatim): "Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800" + play code makefun-hobby-tortilla-moonbeam | MUST | TODO | post text handed to Bos |
| R7 | main.ts stdlib only, no network, deterministic (2 runs same bytes) | MUST | TODO | `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts` twice, diff |
| R8 | Transcripts bundle of sessions that decided creative, made/rendered video, wrote repo (kit bundle + --muse-usage) | MUST | TODO | transcripts.tar.gz via kit CLI bundle |
| R9 | Repo README + About (website bounty page + topics) | MUST | TODO | README.md; About set via browser after push |
| R10 | Post stays public until results out (15 Dec) | MUST | — | Bos keeps post up |
| R11 | Max 10 submits/day, 20 total; last submit before deadline counts; submit ONLY on Bos's word | MUST | — | no submit yet |
| R12 | No secrets in repo/history; play code is public by design, not a secret | MUST | TODO | scan before push |

## The one prompt (the game brief, shown in the video)
"Build me a tiny browser game: a neon snake that eats glowing orbs, arrow keys to steer, score + speed up each orb, game over screen with restart — one HTML file, no dependencies."
Game: `game.html` — Neon Snake, canvas, arrow keys/WASD + swipe, score, best (localStorage), speed-up per orb, game-over + R restart, `?auto=1` autoplay brain (same steering rules as the video's gameplay sim).

## Ambiguity log
- Q: "sealed recording" in Bos's prompt vs bundle regime? A: Official requirements win — transcripts_witnessed applies=false, so this bounty takes bundle transcripts. Build in this recorded Muse session; bundle --dry-run to verify. No `makefun record` started.
- Q: Is the video's gameplay "real"? A: The gameplay frames are rendered by running the same snake logic as game.html (same auto-steer rules, deterministic seed 7) frame by frame; game.html itself is playable in any browser and ships in the repo.
