# CardiGraphy

CardiGraphy is a platform to create a **3D motion card of any type** —
wedding, birthday, Eid, greeting, business/logo, Mehndi and more — with
services like Invitaki and Daawat: templates, interactive 3D scenes, soft
music, personalized card webpages, event information, RSVP, QR passes, maps
and mobile-friendly sharing.

The main feature: a sent card link opens showing a **closed sealed
envelope**. Pressing/tapping anywhere plays the opening animation — the seal
breaks, the flap opens in 3D, and the arch card rises and unfolds like a
real card into a botanical arch scene with petals, light and soft music.
The creator can manually add soft music in the studio.

Built in one week (24–30 Dec 2026) with SDD (Spec-Driven Development):
specs first in `specs/`, then code, then build/tests, one branch and pull
request per day, all merged into `main`.

## Run it locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000

Other commands:

```bash
npm run build      # production build
npm start          # run the production build
npm test           # full test suite (Day 1–7)
npm run typecheck  # TypeScript check
```

No environment variables are needed for the current build (see
`.env.example`).

## Pages

| Route        | What it does |
| ------------ | ------------ |
| `/`          | Home: closed-envelope opening hero (tap anywhere, seal breaks, 3D flap, arch card rises/unfolds, petals, soft music, drag to rotate, replay), templates/features/plans preview |
| `/templates` | Template gallery for any card type (8 templates, filter by type) |
| `/studio`    | Studio editor: names, wording, date, time, venue, guest, theme/scene, fonts, colors, photo upload, manual soft-music upload + 3 built-in tunes, drafts on device, mobile/desktop preview, copy guest link, QR pass, mistake checker, Urdu/English, lite mode |
| `/card`      | Guest page: closed sealed envelope greeted by guest name, tap anywhere to open, music on tap with mute, countdown, story, events, maps/directions, add-to-calendar, RSVP demo |
| `/create`    | Smart Prompt builder: describe a card in words (English or Roman Urdu) and get an editable card from approved templates, with 4 design variations |
| `/plans`     | Token plans: free service first, then token-based usage, then weekly / monthly / yearly token plans |

## How the guest link works

Card data travels **inside the share link itself** (URL hash), so the link
opens correctly on any guest phone with no account and no database. A
personal link can greet the guest by name, and the QR pass encodes exactly
that personal link (downloadable/printable).

Honest limits of this design:

- An uploaded photo or uploaded music file stays on the creator's device
  and cannot travel inside a link yet; the shared link uses template art
  and a built-in tune until the accounts phase.
- RSVP is a clearly labelled local-only demo (it saves only on the guest's
  phone and says it does not reach the host), plus a manual on-device
  headcount log with totals and CSV export. There is no fake sync.
- Smart Prompt is a labelled keyword builder over approved templates, not
  real AI generation. Real AI comes later when an AI service is chosen.
- The token wallet is an on-device demo (30 free tokens; build 10,
  variations 5, premium publish 20, costs shown before spending). Plan
  prices on `/plans` are draft/test prices — Weekly Rs 299 / 100 tokens,
  Monthly Rs 799 / 400, Yearly Rs 4,999 / 6,000. No real payment is taken.

## Monetization plan

1. Free service first.
2. Then token-based usage.
3. Then weekly / monthly / yearly token purchase plans for a small amount.

Real online payments, cloud accounts/database and permanent uploaded-music
storage need chosen accounts/services and will be connected as the next
phase; the token wallet and plans are built ready for that connection.

## Deployment

The app is a standard Next.js app and deploys on Vercel with the included
`vercel.json`:

1. Sign in to Vercel with the owner's account and verify it is the right
   account before creating anything.
2. Import the GitHub repository `Huzaifa0135/CardiGraphy`.
3. Framework preset: Next.js (build command `npm run build`, install
   command `npm ci` — already set in `vercel.json`).
4. No environment variables are required; deploy.

Any other Node.js host works the same way: `npm ci`, `npm run build`,
`npm start`.

## Project structure

```
specs/          SDD specs (constitution + 001–007, one per day/feature)
src/app/        Routes: /, /templates, /studio, /card, /create, /plans
src/components/ Envelope hero, studio editor, guest card, Smart Prompt, …
src/lib/        Templates, share-link encode/decode, RSVP/QR, prompt logic
tests/          Day-by-day test suites (node --test)
```

Design: sage / ivory / gold, elegant serif type, original design and assets
only. Urdu/English mode with RTL, lite mode for slow phones, and
reduced-motion support are built in.

<!-- deploy -->

<!-- deploy v7 -->
