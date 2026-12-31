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
      (/, /create, /plans); screenshot check still pending huzaifa/Day 6
- [x] Branch pushed, PR created and merged — done late 29 Dec with the
      owner approving live: commit 74a4c36, PR #5 merged (f8d9cb0),
      GitHub-verified

## Day 6 — Tue 29 Dec · feat/day6-polish-qa
- [x] SDD spec specs/006-polish-qa/spec.md with acceptance criteria
- [x] Responsive fixes by code audit (envelope fits padded container,
      headers wrap, countdown fits 320px, long names/Urdu wrap, 44px
      coarse-pointer targets, 16px phone form text); viewport/theme-color/
      OG metadata. Screenshot check NOT done — no headless browser in
      the build environment; visual verification still pending huzaifa
- [x] Animation/replay robustness (replay timer cleared, music context
      closed on unmount, new guest link resets tilt/music) and
      prefers-reduced-motion covering petals/light-sweep/equalizer/scroll;
      timing sequence itself unchanged from the approved version
- [x] Accessibility: focus-visible outlines, skip link + main landmarks,
      envelope aria-expanded + Space without scroll + arrow-key tilt,
      music aria-live/aria-pressed, small-text contrast to AA within the
      approved palette (gold logo/headline 2.91:1 left for huzaifa's
      decision — see spec 006)
- [x] Image optimization: uploaded photo downscaled (max 800px) to WebP
      with JPEG fallback; img width/height/lazy/async; QR debounced;
      countdown timer only while open; music object URLs revoked
- [x] Bug fix: Smart Prompt share link was missing the #c= payload and
      opened the "damaged link" page; regression-tested in day6 tests
- [x] PR created and merged — done night 29/30 Dec with the owner
      approving live: commit 4fd8998, PR #6 merged (175068f, 00:03 PKT
      30 Dec, just after the 11:59 PM deadline), GitHub-verified

## Day 7 — Wed 30 Dec · feat/day7-completion
- [x] Final acceptance check against every spec criterion (specs/007-completion;
      honest limits listed there: screenshot visual check still pending the
      owner's look, gold logo/headline contrast 2.91:1 owner's decision,
      RSVP local-only demo, Smart Prompt not real AI, demo wallet/draft
      prices, uploaded photo/music not in guest link, not deployed yet)
- [x] README setup/run instructions, deployment configuration
      (README.md, vercel.json, .env.example — no env vars needed)
- [x] Final PR merged into main; all daily PRs merged (PRs #1-#7,
      GitHub-verified 30 Dec 2026, main 68f745b). Merged day branches
      still exist on GitHub; deleting them needs the owner's one click
      each (no delete-branch tool available to Muse)
- [x] Completion report 8 PM, final push before 11:59 PM
      (report delivered 30 Dec 8 PM PKT; PR #7 merged 11:20 PM PKT)
- [ ] huzaifa tests completed version; feedback fixes via branch/PR flow
