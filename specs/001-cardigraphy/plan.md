# Technical Plan — CardiGraphy (24–30 Dec 2026)

## Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS with sage / ivory / gold design tokens, elegant serif type
- CSS 3D transforms for the envelope/arch opening (lightweight, phone-safe);
  richer 3D scenes layered in during the week
- Web Audio generated soft tones for built-in music; creator-uploaded audio
  via file input (permanent storage connects with huzaifa's chosen service)
- Local persistence first (drafts, RSVP, token wallet) behind a data layer,
  ready to connect cloud accounts/database and real payments as next phase

## Design tokens (approved test-space look)
- Sage: `#7d8f69` deep `#55663f` soft `#aebc9c` paper `#e7ead9`
- Ivory: `#fbf7ec` · Cream: `#f4ecd9`
- Gold: `#b98a2f` light `#d9b45b` deep `#8a6414`
- Ink: `#2f3324`
- Serif display: Playfair Display (fallback Georgia, serif)
- Sans body: Inter (fallback system sans)

## Daily branches
| Day | Date | Branch | Scope |
| --- | --- | --- | --- |
| 1 | Thu 24 Dec | feat/day1-sdd-foundation | SDD specs, scaffold, tokens, envelope hero home page |
| 2 | Fri 25 Dec | feat/day2-templates-studio | Template gallery, studio editor, music upload, drafts |
| 3 | Sat 26 Dec | feat/day3-guest-experience | Guest link scene, story/countdown/events/maps/calendar |
| 4 | Sun 27 Dec | feat/day4-rsvp-qr-urdu | RSVP/dashboard, QR, guest name link, Urdu, checker, lite |
| 5 | Mon 28 Dec | feat/day5-ai-tokens-plans | AI prompt, variations, tokens/wallet, plans, publish/share |
| 6 | Tue 29 Dec | feat/day6-polish-qa | Responsive/animation polish, a11y, performance, QA |
| 7 | Wed 30 Dec | feat/day7-completion | Final acceptance, README, deploy config, completion PR |

## Verification per day
Build + typecheck + tests, visual check at phone and desktop widths against
the approved test-space checklist, PR created same day, merge only when
checks pass and GitHub shows mergeable, report 8:00 PM PKT, push before
11:59 PM PKT. Daily PRs merge only after checks pass; at the end (Day 7)
all PRs are merged into `main`, merged branches are cleaned up, and the
clean complete project is verified on `main` with no unmerged day branches
left behind.

## Honest scope note
One week completes the working product as a deployable web app. Real online
payments, cloud accounts/database and permanent uploaded-music storage need
huzaifa's chosen accounts/services and connect as the next phase; the token
wallet and plans are built ready for that connection, with no fake claim.
