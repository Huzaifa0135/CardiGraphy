import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  encodeCard,
  decodeCard,
  parseEvents,
  countdownParts,
  mapsUrl,
  buildIcs,
} from "../src/lib/share.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

const draft = {
  templateId: "botanical-arch",
  type: "Wedding",
  title: "Ayesha & Bilal — عائشہ",
  subtitle: "Together with their families",
  wording: "Request the honour of your presence.",
  date: "2027-02-14",
  time: "19:00",
  venue: "Rose Garden Hall, Bhakkar",
  guest: "Dear Ahmed Family",
  story: "Two families, one beginning.",
  events: "Mehndi | 2027-02-12 | 18:00 | Family home lawn\nWedding | 2027-02-14 | 19:00 | Rose Garden Hall, Bhakkar",
  scene: "Botanical arch",
  font: "'Playfair Display', Georgia, serif",
  paletteName: "Sage & Gold",
  accent: "#b98a2f",
  musicChoice: "garden-bells",
  photo: "data:image/png;base64,SHOULD_NOT_TRAVEL",
  musicFileName: "my-song.mp3",
};

test("Day 3 SDD spec exists with acceptance criteria and honest link model", () => {
  assert.ok(existsSync(new URL("../specs/003-guest-experience/spec.md", import.meta.url)));
  const spec = read("specs/003-guest-experience/spec.md");
  assert.match(spec, /Acceptance criteria \(Day 3\)/);
  assert.match(spec, /not cloud sharing/);
});

test("guest link round-trip preserves exact card data incl. Urdu, drops photo/upload", () => {
  const encoded = encodeCard(draft);
  assert.ok(!encoded.includes("SHOULD_NOT_TRAVEL"));
  const card = decodeCard(encoded);
  assert.equal(card.title, draft.title);
  assert.equal(card.date, "2027-02-14");
  assert.equal(card.venue, draft.venue);
  assert.equal(card.story, draft.story);
  assert.equal(card.events, draft.events);
  assert.equal(card.musicChoice, "garden-bells");
  assert.equal(card.photo, undefined);
  // Uploaded music cannot travel in a link: falls back to a built-in tune.
  assert.equal(decodeCard(encodeCard({ ...draft, musicChoice: "upload" })).musicChoice, "soft-piano");
});

test("damaged or empty link decodes to null, not a crash", () => {
  assert.equal(decodeCard(""), null);
  assert.equal(decodeCard(null), null);
  assert.equal(decodeCard("!!!not-a-card!!!"), null);
  assert.equal(decodeCard(encodeCard({ title: "  " })), null);
});

test("events, countdown, maps and calendar helpers work from link data", () => {
  const events = parseEvents(draft.events);
  assert.equal(events.length, 2);
  assert.deepEqual(events[0], {
    name: "Mehndi", date: "2027-02-12", time: "18:00", venue: "Family home lawn",
  });
  assert.deepEqual(parseEvents(""), []);
  const parts = countdownParts(new Date("2027-02-14T19:00:00"), new Date("2027-02-13T18:00:00"));
  assert.deepEqual(parts, { days: 1, hours: 1, minutes: 0, seconds: 0, passed: false });
  assert.equal(countdownParts(new Date("2020-01-01"), new Date("2027-01-01")).passed, true);
  assert.match(mapsUrl(draft.venue), /google\.com\/maps\/search.*Rose%20Garden/);
  const ics = buildIcs(decodeCard(encodeCard(draft)), new Date("2026-12-26T05:00:00Z"));
  assert.match(ics, /BEGIN:VEVENT/);
  assert.match(ics, /SUMMARY:Ayesha & Bilal/);
  assert.match(ics, /LOCATION:Rose Garden Hall\\, Bhakkar/);
  assert.equal(buildIcs({ title: "No date" }), null);
});

test("guest page: envelope sequence, music, sections, damaged-link state", () => {
  // Day 4 moved UI labels into the Urdu/English dictionary (day4.mjs).
  const guest = read("src/components/GuestCard.tsx") + read("src/lib/day4.mjs");
  for (const needle of [
    "Tap anywhere to open",
    "wax-seal",
    "envelope-flap",
    "arch-card",
    "petal",
    "Drag the card to rotate it in 3D",
    "Mute music",
    "Music playing",
    "Replay opening",
    "Counting down",
    "Our story",
    "Functions & events",
    "Open in Maps",
    "Add to calendar",
    "empty or damaged",
    "Open a sample card",
    "decodeCard",
  ]) {
    assert.ok(guest.includes(needle), needle);
  }
  assert.ok(existsSync(new URL("../src/app/card/page.tsx", import.meta.url)));
});

test("studio creates guest link with honest photo/music note", () => {
  const studio = read("src/components/StudioEditor.tsx");
  for (const needle of [
    "Guest link",
    "Copy guest link",
    "Open guest preview",
    "cannot travel inside a link",
    "Story (guest page)",
    "Functions / events (one per line)",
    "encodeCard",
  ]) {
    assert.ok(studio.includes(needle), needle);
  }
});
