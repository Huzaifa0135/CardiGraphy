import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { encodeCard, decodeCard, OPENING_IDS, LAYOUT_IDS } from "../src/lib/share.mjs";
import { parsePrompt, refinePrompt } from "../src/lib/day5.mjs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const templates = readFileSync(new URL("../src/lib/templates.ts", import.meta.url), "utf8");
const studio = readFileSync(new URL("../src/components/StudioEditor.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");

test("at least 4 opening styles + 4 layouts defined and styled", () => {
  assert.ok(OPENING_IDS.length >= 4 && LAYOUT_IDS.length >= 4);
  for (const id of OPENING_IDS) assert.ok(css.includes(`opening-${id}`), id);
  for (const id of LAYOUT_IDS) assert.ok(css.includes(`layout-${id}`), id);
  assert.ok(guest.includes("opening-overlay"));
});
test("opening/layout travel in guest link; old links default classic/arch", () => {
  const card = decodeCard(encodeCard({ title: "A & B", opening: "royal-doors", layout: "split" }));
  assert.equal(card.opening, "royal-doors");
  assert.equal(card.layout, "split");
  const old = Buffer.from(JSON.stringify({ v: 1, title: "Old Card" })).toString("base64url");
  const decoded = decodeCard(old);
  assert.equal(decoded.opening, "classic-envelope");
  assert.equal(decoded.layout, "arch");
  const bad = decodeCard(encodeCard({ title: "X", opening: "nope", layout: "nope" }));
  assert.equal(bad.opening, "classic-envelope");
  assert.equal(bad.layout, "arch");
});
test("rich dark palettes with light ink", () => {
  for (const name of ["Emerald Royal","Midnight Sapphire","Royal Maroon","Plum Velvet","Teal Jewel","Charcoal Rose Gold","Sunset Terracotta"])
    assert.ok(templates.includes(name), name);
  assert.ok((templates.match(/dark: true/g) || []).length >= 7);
  assert.ok(css.includes('.arch-card[data-dark="true"]'));
});
test("chatbot sets opening/layout/rich palette from prompt words", () => {
  const p = parsePrompt("Ayesha aur Bilal ki shaadi, emerald royal doors opening, royal frame layout");
  assert.equal(p.paletteName, "Emerald Royal");
  assert.equal(p.opening, "royal-doors");
  assert.equal(p.layout, "royal-frame");
  const r = refinePrompt("make it maroon with lantern glow opening and split layout");
  assert.equal(r.patch.paletteName, "Royal Maroon");
  assert.equal(r.patch.opening, "lantern-glow");
  assert.equal(r.patch.layout, "split");
});
test("studio pickers with visual mini previews", () => {
  assert.ok(studio.includes("Opening style"));
  assert.ok(studio.includes("Card layout"));
  assert.ok(studio.includes("picker-mini"));
  assert.ok(css.includes(".opening-mini-royal-doors"));
  assert.ok(css.includes(".layout-mini-split"));
});
