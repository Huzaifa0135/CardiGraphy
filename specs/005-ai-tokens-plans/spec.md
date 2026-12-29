# Spec 005 — Smart Prompt, variations, tokens and plans (Day 5, Mon 28 Dec 2026)

Traces to: specs/001-cardigraphy/spec.md, 7-day plan Day 5.
Branch: `feat/day5-ai-tokens-plans`. Approved look unchanged: sage/ivory/gold,
closed sealed envelope, tap anywhere, seal breaks, 3D flap opens, arch card
rises/unfolds, botanical arch scene, petals/light/soft music, drag rotate.

## Honest AI route (no AI service chosen yet)
Real AI generation needs huzaifa to choose an AI service/key; no choice was
recorded before the Day 5 build. Day 5 therefore builds a clearly labelled
**Smart Prompt builder (not real AI)**: it reads the words in the prompt
(card type incl. Roman Urdu like shaadi/salgirah, names, date, time, venue,
colour, scene, music), picks an approved template, and produces a fully
editable card. The UI says plainly it is not real AI generation, shows what
it understood, and never claims a model generated anything. When huzaifa
chooses an AI service, real generation replaces the parser behind the same
screen.

## Honest token route (no payments/accounts yet)
Monetization per huzaifa: free service first, then token-based usage, then
weekly/monthly/yearly token plans for a small amount. No payment/account
service is chosen yet, so the wallet is a clearly labelled **on-device demo
wallet**: balance and ledger live in this browser only, plan buttons add
demo tokens and say no payment is taken. Prices below are **draft/test
prices** proposed 27 Dec with no reply recorded; final prices are huzaifa's
decision and the UI labels them draft.

- Free: 30 tokens to start.
- Costs shown before spending: Smart Prompt build 10, new set of 4 design
  variations 5, premium publish 20 (premium publish itself arrives with the
  accounts/payments phase; basic guest-link sharing stays free now).
- Draft plans: Weekly Rs 299 / 100 tokens, Monthly Rs 799 / 400 tokens,
  Yearly Rs 4,999 / 6,000 tokens.

## Features
1. **Smart Prompt page `/create`** — prompt box, token cost and balance shown
   before building, editable result (title/subtitle/wording/date/time/venue)
   with live arch-card preview, "what I understood" list, save-and-open in
   Studio, free basic guest-link copy + WhatsApp share (publish/share).
2. **Four design variations** — first set included with the build; a new set
   costs 5 tokens (cost shown first); applying a variation is free and only
   changes palette/scene/font, never the user's words.
3. **Token wallet** — free 30 tokens, spend only with enough balance (never
   negative, refusal explains and links to plans), ledger of every spend/
   grant, persisted on device.
4. **Plans page `/plans`** — Free/Weekly/Monthly/Yearly cards with draft
   prices labelled, token amounts, cost table, wallet balance + ledger,
   demo-token grant buttons labelled no payment taken.

## Acceptance criteria (Day 5)
- [x] Prompt parsing: wedding/birthday/Eid/Mehndi/business/greeting incl.
      Roman Urdu keywords; names, date, time, venue, colour/scene/music
      hints extracted; unknown prompt still yields an editable card with an
      honest "could not detect" note; UI labels it not real AI.
- [x] Four distinct variations per set; new set differs from previous;
      applying one keeps title/wording unchanged.
- [x] Wallet starts at 30 free tokens; spends deduct exact cost and record
      ledger; insufficient balance refuses without going negative; plan
      grant adds exact tokens; wallet survives reload (persisted parse).
- [x] Plans page shows draft prices labelled draft, no payment claim;
      costs shown before every spend.
- [x] Publish/share: built card copies a working guest link (encode/decode
      round-trip) and can be opened in Studio as the last draft.
- [x] Typecheck, tests and build pass; rendered HTML verified for /,
      /create, /plans; branch pushed, PR created, merged only after checks
      pass; report 8 PM PKT.
