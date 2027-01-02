import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { CATEGORY_IDS, LAYOUT_IDS, decodeCard, encodeCard, shareableCard } from "../src/lib/share.mjs";
import { parsePrompt, refinePrompt } from "../src/lib/day5.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const templates = read("src/lib/templates.ts");

test("five card categories exist, moving first", () => {
  assert.deepEqual(CATEGORY_IDS, ["moving", "static", "simple", "photo", "business"]);
  for (const name of ["Moving Cards", "Static Cards", "Simple Invitation Cards", "Photo Cards", "Business & Logo Cards"]) {
    assert.ok(templates.includes(name), name);
  }
});

test("20 templates: 8 moving + 3 per new category, distinct layouts", () => {
  assert.equal((templates.match(/category: "moving"/g) || []).length, 8);
  for (const c of ["static", "simple", "photo", "business"]) {
    assert.equal((templates.match(new RegExp(`category: "${c}"`, "g")) || []).length, 3, c);
  }
  for (const layout of ["ornate-portrait", "minimal-serif", "simple-list", "photo-full", "business-split"]) {
    assert.ok(LAYOUT_IDS.includes(layout), layout);
    assert.ok(templates.includes(`"${layout}"`), layout);
  }
});

test("category travels in guest link; old links default moving", () => {
  const card = decodeCard(encodeCard({ title: "A & B", category: "static", layout: "ornate-portrait" }));
  assert.equal(card.category, "static");
  assert.equal(card.layout, "ornate-portrait");
  const old = decodeCard(encodeCard({ title: "A & B" }));
  assert.equal(old.category, "moving");
  assert.equal(old.opening, "classic-envelope");
  assert.equal(shareableCard({ title: "X", category: "bogus" }).category, "moving");
  for (const c of CATEGORY_IDS) {
    assert.equal(decodeCard(encodeCard({ title: "T", category: c })).category, c);
  }
});

test("Smart Prompt understands category words (labelled builder, not AI)", () => {
  assert.equal(parsePrompt("make a static card for Eid").category, "static");
  assert.equal(parsePrompt("simple invitation for Ahmed and Sara wedding").category, "simple");
  assert.equal(parsePrompt("photo card for birthday").category, "photo");
  assert.equal(parsePrompt("business card for my shop").category, "business");
  assert.equal(parsePrompt("moving card wedding").category, "moving");
  assert.equal(refinePrompt("make it a static card").patch.category, "static");
  assert.equal(refinePrompt("change to simple invitation").patch.category, "simple");
});

test("guest renders non-moving directly, moving envelope unchanged", () => {
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /category !== "moving"/);
  assert.match(guest, /guest-category/);
  assert.match(guest, /showDetails/);
  assert.match(guest, /envelope-stage/);
  assert.match(guest, /wax-seal/);
  const css = read("src/app/globals.css");
  assert.match(css, /OPENING V18/);
  assert.match(css, /CARD CATEGORIES/);
  assert.match(css, /\.category-static \.static-frame/);
  assert.match(css, /\.simple-details/);
  assert.match(css, /\.photo-hero-band/);
  assert.match(css, /\.business-band/);
});

test("templates gallery, studio and home expose categories", () => {
  const gallery = read("src/components/TemplateGallery.tsx");
  assert.match(gallery, /All Categories/);
  assert.match(gallery, /category-badge-/);
  assert.match(gallery, /Preview as guest/);
  assert.match(gallery, /Use template/);
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(studio, /Card category/);
  assert.match(studio, /Opening styles belong to Moving Cards/);
  const home = read("src/app/page.tsx");
  assert.match(home, /Card categories for every need/);
  assert.match(home, /\/templates\?category=/);
  const preview = read("src/components/CardPreview.tsx");
  for (const cls of ["static-frame", "simple-details", "photo-hero-band", "business-band", "card-ornament"]) {
    assert.ok(preview.includes(cls), cls);
  }
});
