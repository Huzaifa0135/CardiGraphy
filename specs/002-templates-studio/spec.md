# Feature 002 — Templates + Studio Editor (Day 2, Fri 25 Dec 2026)

Traces to Feature 001 requirements 1 (templates for any card type),
3 (studio editor) and 4 (manual soft music). Branch:
`feat/day2-templates-studio`.

## User stories
- As a creator, I browse templates for any card type — wedding, birthday,
  Eid, greeting, business/logo (plus Mehndi) — filter by type, and open one
  in the studio.
- As a creator, I edit names, wording, date, time, venue and guest name,
  choose theme/scene, font and colours, add a photo, and see the arch card
  update live in mobile and desktop preview.
- As a creator, I upload my own soft music file and preview/remove it, or
  pick a built-in soft tune and preview it.
- As a creator, I save drafts on this device, reopen them later, and delete
  drafts I no longer need.

## Functional requirements
1. **Template gallery** (`/templates`): every template shows its card type,
   name, note and a sage/ivory/gold arch preview in its own palette; type
   filter chips (All, Wedding, Birthday, Eid, Greeting, Business / Logo,
   Mehndi); "Use this template" opens `/studio?template=<id>`.
2. **Studio editor** (`/studio`): fields for title/names, second name,
   wording, date, time, venue and guest greeting; theme/scene select;
   font select (Playfair Display, Georgia, Inter, cursive script fallback);
   colour palette swatches plus a custom accent colour picker; photo upload
   with preview and remove. The live preview is the approved arch card in
   the chosen palette/font, with the photo when added.
3. **Manual soft music**: upload an audio file (audio/*), preview it with a
   player, remove it; or choose one of three built-in soft tunes
   (generated, no audio file) and play/stop a preview. Uploaded music is
   previewed from the device; permanent storage is a later phase (Day 5+
   accounts), stated honestly in the UI — the draft keeps the file name so
   the creator knows what to re-add.
4. **Drafts**: save named drafts to local storage on this device, list,
   load and delete them; the current work autosaves as "last draft" and is
   restored on return. Photo is kept in the draft when it fits storage;
   if storage is full the UI says so instead of failing silently.
5. **Preview modes**: mobile (phone-width arch card) and desktop (wide
   card) toggle, no horizontal overflow on a small screen.

## Acceptance criteria (Day 2)
- [x] `/templates` lists wedding, birthday, Eid, greeting and
      business/logo templates and filters by type.
- [x] Choosing a template opens the studio pre-filled from that template.
- [x] Studio edits names/wording/date/time/venue/guest/theme/font/colours/
      photo and the preview updates live.
- [x] Music upload previews and removes; built-in tunes preview play/stop.
- [x] Draft save/load/delete works; last draft restores after reload.
- [x] Mobile/desktop preview toggle works; sage/ivory/gold look kept.
- [x] Build, typecheck and tests pass; PR created and merged after checks.
