# Tasks — CardiGraphy 7-Day Build

Mark a task done only when verified (build/tests/visual/GitHub state).

## Day 1 — Thu 24 Dec · feat/day1-sdd-foundation
- [x] GitHub write access checked (branch created on Huzaifa0135/CardiGraphy)
- [x] SDD specs: constitution, spec, plan, tasks with acceptance criteria
- [x] Next.js + TypeScript + Tailwind scaffold (App Router)
- [x] Sage/ivory/gold design tokens, elegant serif type
- [x] Home page: closed-envelope opening hero (tap anywhere, seal breaks,
      3D flap, arch card rises/unfolds, petals, soft music toggle, drag
      rotate, replay) + templates/studio/guest/tokens preview sections
- [ ] Responsive phone/desktop, no overflow (visual check) — Day 1: rendered HTML verified locally; screenshot check blocked in build environment, visual verification pending huzaifa/Day 6 QA
- [x] Build, typecheck and tests pass
- [x] Branch pushed (commit 54bfb69), PR to main created; merged only if
      checks pass and GitHub shows mergeable

## Day 2 — Fri 25 Dec · feat/day2-templates-studio
- [x] Template gallery: wedding, birthday, Eid, greeting, business/logo
      (+ Mehndi), type filter, /templates
- [x] Studio editor: names, wording, date, time, venue, guest, photo,
      fonts, colors, theme/scene, live arch-card preview, /studio
- [x] Manual soft-music upload with preview/remove + 3 built-in soft tunes
      (uploaded file stays on device until accounts phase; UI says so)
- [x] Save drafts (local storage, load/delete, last-draft restore),
      mobile/desktop preview
- [x] .gitignore secret rule widened to .env* except .env.example
- [x] Build, typecheck and tests pass (8/8); rendered HTML verified for
      /, /templates, /studio; screenshot check still pending huzaifa/Day 6
- [x] Branch pushed, PR created, merged only after checks pass

## Day 3 — Sat 26 Dec · feat/day3-guest-experience
- [x] Guest link: closed envelope → tap anywhere → full opening sequence
      (card data encoded in the link itself, opens on any phone with no
      draft/account; damaged link shows a clear message + sample card)
- [x] Botanical arch scene, petals, light sweep, drag-to-rotate 3D card
- [x] Music starts on tap (chosen built-in tune), mute control, playing
      indicator; uploaded photo/music honestly noted as not in the link
- [x] Story, countdown, events/functions, maps/directions, add-to-calendar
      (.ics); Studio story/events fields + copy guest link
- [x] Build/typecheck/tests pass (14/14), rendered HTML verified
      (/, /card, /studio, /templates); screenshot check still pending
      huzaifa/Day 6; PR created, merged only after checks pass

## Day 4 — Sun 27 Dec · feat/day4-rsvp-qr-urdu
- [x] RSVP form + owner headcount/dashboard + export (honest route: no
      backend yet and no RSVP-route answer recorded, so guest form is a
      clearly labelled local-only demo and owner headcount is a manual
      on-device log with totals + CSV export; no fake sync)
- [x] QR pass and QR opening the card link (QR encodes the personal guest
      link; rendered QR visually checked and decoded back to the exact
      link; downloadable/printable pass; no door check-in claim)
- [x] Personal guest link greeted by name (Urdu guest name round-trips in
      the link; link without a guest name still opens cleanly)
- [x] Urdu/English mode (RTL, persisted), mistake checker (warnings only,
      never blocks after confirm), lite mode (persisted, respects
      prefers-reduced-motion)
- [x] Build/typecheck/tests pass (23/23), rendered HTML verified
      (/, /card, /studio, /templates); full-page screenshot check still
      pending huzaifa/Day 6; PR created, merged only after checks pass

## Day 5 — Mon 28 Dec · feat/day5-ai-tokens-plans
- [x] Smart Prompt prompt-to-card producing an editable card (honest route:
      no AI service chosen yet, so clearly labelled Smart Prompt builder —
      keyword parser incl. Roman Urdu over approved templates, not real AI;
      shows what it understood, /create)
- [x] Four design variations (first set included, new set 5 tokens,
      applying free and never changes the user's words)
- [x] Free tokens (30), token costs shown before premium actions
      (build 10 / variations 5 / premium publish 20), on-device demo token
      wallet with ledger (no payments/accounts yet, labelled demo)
- [x] Weekly/monthly/yearly token plans page /plans (draft/test prices
      Rs 299/100, Rs 799/400, Rs 4,999/6,000 labelled draft; final prices
      huzaifa's decision; demo-token preview, no payment taken)
- [x] Publish/share card link (free basic guest link + WhatsApp share from
      /create, open-in-Studio; premium publish arrives with accounts phase)
- [x] Build/typecheck/tests pass (35/35), rendered HTML verified
      (/, /create, /plans); screenshot check still pending huzaifa/Day 6;
      PR created, merged only after checks pass

## Day 6 — Tue 29 Dec · feat/day6-polish-qa
- [ ] Responsive check phone/tablet/desktop, animation timing polish
- [ ] Accessibility, image optimization, performance
- [ ] Full test pass and bug fixes
- [ ] PR, report 8 PM, push before 11:59 PM

## Day 7 — Wed 30 Dec · feat/day7-completion
- [ ] Final acceptance check against every spec criterion
- [ ] README setup/run instructions, deployment configuration
- [ ] Final PR merged into main; all daily PRs merged, merged branches
      cleaned up, clean complete project verified on main with no
      unmerged day branches left
- [ ] Completion report 8 PM, final push before 11:59 PM
- [ ] huzaifa tests completed version; feedback fixes via branch/PR flow
