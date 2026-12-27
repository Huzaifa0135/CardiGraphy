# Spec 004 — RSVP, QR pass, personal guest link, Urdu, checker, lite mode (Day 4, Sun 27 Dec 2026)

Traces to: specs/001-cardigraphy/spec.md, 7-day plan Day 4.
Branch: `feat/day4-rsvp-qr-urdu`. Approved look unchanged: sage/ivory/gold,
closed sealed envelope, tap anywhere, seal breaks, 3D flap opens, arch card
rises/unfolds, botanical arch scene, petals, light, soft music, drag rotate.

## Honest RSVP route (no backend/accounts yet)
There is no accounts/database phase yet, so a guest reply submitted on the
guest's phone cannot reach a dashboard on the creator's device. Building it
as if it syncs would be a fake-working feature.

huzaifa was asked on 26 Dec evening to choose between WhatsApp RSVP and a
clearly labelled local-only demo; no answer was recorded before the Day 4
build, so Day 4 builds the **clearly labelled local-only demo** route:
- Guest RSVP form (name / attending / guest count / note) saves only on the
  guest's own phone and says plainly it does not reach the host yet; real
  RSVP arrives with the accounts phase. No WhatsApp number is exposed.
- Owner headcount is a manual on-device log in Studio (add entries received
  by phone/WhatsApp in person), with totals and CSV export, labelled manual
  and never live sync.
- Form fields, validation, totals and CSV are shared code, so switching to
  WhatsApp or accounts RSVP later is a small change, not a rebuild.
- QR pass encodes the guest's personal card link, so scanning opens their
  card. No door check-in sync is claimed — no backend exists yet.

## Features
1. **Personal guest link** — Studio takes a personal guest name; it travels
   in the Day 3 link-encoded card data and the envelope greets that guest by
   name. A link without a guest name still opens cleanly with the general
   greeting.
2. **QR pass** — QR encodes that guest's personal card link; pass view in
   Studio shows guest name, card title/date and the QR, downloadable as PNG
   and printable.
3. **Urdu / English mode** — toggle on the guest page switches UI labels;
   Urdu renders RTL without breaking the envelope/arch layout; choice
   persists on the device.
4. **Mistake checker** — before copying a guest link, warn on empty names,
   missing date/venue, a past date, and placeholder-looking text. Warnings
   only: after the creator confirms, copying is never blocked.
5. **Lite mode** — toggle (defaulting on when the device prefers reduced
   motion) disables petals/heavy 3D while keeping envelope tap-to-open, card
   content, music control, countdown, events, maps and RSVP reachable on
   slow phones/internet. Choice persists on the device.

## Acceptance criteria (Day 4)
- [x] Personal-link encode/decode round-trip preserves an Urdu guest name;
      a link without a guest name decodes and greets cleanly.
- [x] QR payload is exactly the personal guest link; QR renders (visually
      checked) and the pass is downloadable/printable; no check-in claim.
- [x] Urdu toggle switches labels, sets RTL, persists; English restores LTR.
- [x] Checker warnings fire on empty name / missing date / missing venue /
      past date / placeholder text, do not fire on a complete card, and
      never block copying after confirmation.
- [x] RSVP form validation, headcount totals and CSV export rows correct;
      honest local-only/manual labels present in UI copy.
- [x] Lite mode disables petals/heavy 3D, keeps opening/content/music/
      countdown/events/maps/RSVP; respects prefers-reduced-motion.
- [x] Typecheck, tests and build pass; rendered HTML verified; branch
      pushed, PR created, merged only after checks pass; report 8 PM PKT.
