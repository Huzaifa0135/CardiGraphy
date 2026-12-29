# Spec 006 — Day 6 Polish & QA (Tue 29 Dec 2026)

Traced to the 7-day plan Day 6 (`feat/day6-polish-qa`): responsive check
phone/tablet/desktop, animation timing polish, accessibility, image
optimization, performance, full test pass and bug fixes. No redesign:
the approved sage/ivory/gold look, closed-envelope tap-anywhere opening,
and every honest label (Smart Prompt is not real AI, draft plan prices,
local-only RSVP demo, demo token wallet) stay exactly as approved.
No PNG/PDF export (huzaifa's choice still pending).

## Acceptance criteria

### Responsive (phone / tablet / desktop)
- [ ] No horizontal overflow at ~320–360px phone widths: the envelope
      fits its padded container, page headers wrap instead of squeezing,
      the countdown row fits its card, long names/venues/guest names
      (incl. Urdu RTL) wrap inside the arch card instead of spilling.
- [ ] Tap targets are at least ~44px on coarse pointers (buttons, nav
      links); form fields use 16px text on phones so iOS does not
      auto-zoom on focus.
- [ ] Viewport + theme-color metadata are explicit; Open Graph basics
      present without inventing a domain (no fake metadataBase/URL).

### Animation timing / real-card feel
- [ ] Opening sequence order unchanged (seal breaks → flap opens → arch
      card rises → lines reveal → light sweep/petals), timings stay in
      the approved range; replay resets cleanly and cannot get stuck
      (rapid replay / unmount / new guest link leave no orphan timers
      or music playing over a closed envelope).
- [ ] `prefers-reduced-motion` calms every decorative animation (petals,
      seal pulse, light sweep, music equalizer, smooth scroll), not
      only the flap/card transitions; lite mode keeps working.

### Accessibility
- [ ] Visible `:focus-visible` outline on every interactive element,
      including the envelope and RSVP fields (no bare `outline-none`).
- [ ] Envelope opens with Enter/Space without scrolling the page,
      exposes `aria-expanded`, and the opened card can be tilted with
      arrow keys as a keyboard alternative to drag-rotate.
- [ ] Music/replay/language/lite controls keep clear text labels;
      music state is announced (`aria-live`) and mute exposes pressed
      state; skip-to-content link reaches the main landmark.
- [ ] Small text meets WCAG AA contrast (4.5:1) using only the approved
      palette (e.g. gold-deep instead of gold for small text, ink at
      ≥70% instead of 50–65% for small hints/footers). Known exception
      left for huzaifa's decision (Day 7): approved gold (#b98a2f) on
      ivory is 2.91:1, just under the 3:1 large-text bar, in the logo
      and hero headline — darkening it to gold-deep would change the
      approved look, so Day 6 does not change it unilaterally.
- [ ] Images carry meaningful alt text plus width/height, async
      decoding and lazy loading where below the fold.

### Image optimization & performance
- [ ] Uploaded card photos are downscaled on-device (max ~800px) and
      re-encoded as WebP with JPEG fallback before storage, so drafts
      stop filling localStorage with multi-megabyte originals; failure
      falls back to the original file, never loses the photo.
- [ ] Object URLs (uploaded music) are revoked on replace/remove/
      draft-switch/unmount; QR generation is debounced instead of
      re-rendering on every keystroke; the guest countdown timer only
      runs while the card is open and the event is still ahead.
- [ ] Fonts keep `display=swap` + preconnect (already present, verified
      in Day 6 audit; self-hosting via next/font deferred because it
      downloads fonts at build time and must not break offline builds).

### Bug fixes found in the Day 6 audit
- [ ] Smart Prompt share link must open the guest card (it must carry
      the same `#c=` payload the guest page reads — regression-tested).
- [ ] Opening a different guest link resets tilt/music/open state.
- [ ] Full test suite, typecheck and production build pass; route
      sizes recorded. Screenshot/visual verification is claimed only
      if a headless browser is actually available in the environment.

## Out of scope
- GitHub push/PR for Day 5 or Day 6 (write approval still pending;
  code stays local and ready).
- PNG/PDF card export, real AI, payments, accounts, RSVP sync.
- Any colour/theme/purpose change.
