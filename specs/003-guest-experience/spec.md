# Spec 003 — Guest link experience (Day 3, Sat 26 Dec 2026)

Traces to: specs/001-cardigraphy/spec.md (guest page), 7-day plan Day 3.
Branch: `feat/day3-guest-experience`. Approved look: sage/ivory/gold test
space — closed sealed envelope, tap anywhere, seal breaks, 3D flap opens,
arch card rises/unfolds, botanical arch scene, petals, light sweep, soft
music, drag to rotate.

## Honest link model (no backend/accounts yet)
Day 2 drafts live in the creator's browser storage, so a link pointing at a
draft id would open empty on a guest's phone. Therefore the card data itself
travels inside the share link (URL hash, base64url-encoded JSON): template,
type, names/title, subtitle, wording, guest greeting, date, time, venue,
story, events, scene, font, palette, accent and chosen built-in tune.
The guest page reads only the link, so it opens correctly on any phone with
no account and no local storage. This is not cloud sharing and is never
described as such.

Uploaded photo and uploaded music files cannot travel inside a link. The
Studio says this plainly next to the share link; shared links use template
art and the chosen built-in tune (Soft Piano if an upload was chosen) until
the accounts/storage phase.

## Guest page (/card)
- Closed sealed envelope first, greeted by guest name; tap anywhere (or
  Enter/Space) opens: seal breaks, flap opens in 3D, arch card rises,
  botanical scene, petals, light sweep, drag-to-rotate 3D card, replay.
- Music starts on the opening tap (chosen built-in tune), mute/play control
  and a playing indicator (equalizer bars).
- Below the card: live countdown to date+time, story, events/functions list,
  venue with maps/directions link, add-to-calendar (.ics download).
- Damaged or empty link: clear message, link to create a card, and a sample
  card button — never a broken/blank card.

## Studio additions
- Story field and events field (one function per line:
  `Name | date | time | venue`, extra parts optional).
- "Guest link" section: generate/copy the share link, open guest preview,
  honest note about photo/uploaded music above.

## Acceptance criteria (Day 3)
- [x] Encode/decode round-trip preserves creator's exact names/date/venue/
      story/events/tune, including Urdu text; damaged/empty link decodes to
      a clear error state, not a crash.
- [x] Guest page opens from link data only (clean context, no localStorage).
- [x] Envelope sequence, petals, light sweep, drag rotate, music on tap +
      mute, replay, in approved sage/ivory/gold look.
- [x] Countdown, story, events, maps link and .ics add-to-calendar work
      from the link data; sections hide cleanly when data is absent.
- [x] Studio share link + honest photo/music note present.
- [x] Typecheck, tests and build pass; rendered HTML verified; branch
      pushed, PR created, merged only after checks pass; report 8 PM PKT.
