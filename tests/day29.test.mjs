import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { MOTIF_IDS, decodeCard, encodeCard, shareableCard } from "../src/lib/share.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const templates = read("src/lib/templates.ts");

test("20 templates each have a distinct motif and populated date/time", () => {
  const motifs = [...templates.matchAll(/motif: "([a-z-]+)",/g)].map((m) => m[1]);
  assert.equal(motifs.length, 20);
  assert.equal(new Set(motifs).size, 20);
  for (const m of motifs) assert.ok(MOTIF_IDS.includes(m), m);
  assert.equal((templates.match(/date: "2027-/g) || []).length, 20);
  assert.equal((templates.match(/time: "\d{2}:\d{2}"/g) || []).length, 20);
  assert.match(templates, /date: template\.defaults\.date/);
});

test("palette names match rendering: midnight navy, ivory, bright", () => {
  assert.match(templates, /name: "Ivory Gold"[\s\S]*?paper: "#fffdf4"/);
  assert.match(templates, /name: "Bright Celebration"[\s\S]*?deep: "#b4234d", mid: "#f06423"/);
  // Midnight Nikkah + Midnight Static Eid use dark sapphire palette index 6
  assert.match(templates, /id: "midnight-nikkah"[\s\S]*?palette: PALETTES\[6\]/);
  assert.match(templates, /id: "midnight-static-eid"[\s\S]*?palette: PALETTES\[6\]/);
  assert.match(templates, /id: "ivory-minimal-serif"[\s\S]*?palette: PALETTES\[12\]/);
  assert.match(templates, /id: "simple-birthday-invite"[\s\S]*?palette: PALETTES\[13\]/);
});

test("motif travels in guest link; non-moving music empty unless chosen", () => {
  const card = decodeCard(encodeCard({ title: "A & B", category: "static", motif: "ornate", musicChoice: "" }));
  assert.equal(card.motif, "ornate");
  assert.equal(card.musicChoice, "");
  const chosen = decodeCard(encodeCard({ title: "A & B", category: "simple", motif: "simple-arch", musicChoice: "garden-bells" }));
  assert.equal(chosen.musicChoice, "garden-bells");
  const moving = decodeCard(encodeCard({ title: "A & B", category: "moving", motif: "balloons" }));
  assert.equal(moving.musicChoice, "soft-piano");
  assert.equal(shareableCard({ title: "X", motif: "bogus" }).motif, "");
  assert.match(templates, /musicChoice: template\.category === "moving" \? "soft-piano" : ""/);
});

test("motif artwork exists for every motif; preview is portrait-aware", () => {
  const art = read("src/components/MotifArt.tsx");
  for (const m of MOTIF_IDS) assert.ok(art.includes(`case "${m}"`), m);
  const preview = read("src/components/CardPreview.tsx");
  assert.match(preview, /MotifArt/);
  assert.match(preview, /card-portrait/);
  assert.match(preview, /initialsOf/);
  assert.match(preview, /Add your photo in the Studio/);
  assert.match(preview, /business-title/);
  const css = read("src/app/globals.css");
  assert.match(css, /CATEGORIES V2/);
  assert.match(css, /\.card-preview\.card-portrait\{aspect-ratio:3\/4\.05/);
  assert.match(css, /\.category-mini/);
  assert.match(css, /OPENING V18/);
});

test("guest: Dear Guest/maps once, lite+music clean on non-moving", () => {
  const guest = read("src/components/GuestCard.tsx");
  // Dear Guest heading above card removed; card itself shows guestLine once
  assert.equal((guest.match(/t\.dearGuest/g) || []).length, 1); // moving envelope only
  assert.equal((guest.match(/t\.openMaps/g) || []).length, 1); // venue section only
  assert.match(guest, /category === "moving" \? \(\s*<button[\s\S]*?toggleLite/);
  assert.match(guest, /card\.musicChoice \? \(/);
  assert.match(guest, /normalizeMotif\(card\.motif, card\.templateId\)/);
});

test("home category tiles have mini preview imagery", () => {
  const home = read("src/app/page.tsx");
  assert.match(home, /category-mini/);
  assert.match(home, /MotifArt motif=\{c\.motif\}/);
  assert.match(home, /category-cta/);
});
