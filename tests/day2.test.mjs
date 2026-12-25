import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Day 2 SDD spec exists with acceptance criteria", () => {
  assert.ok(existsSync(new URL("../specs/002-templates-studio/spec.md", import.meta.url)));
  const spec = read("specs/002-templates-studio/spec.md");
  assert.match(spec, /Template gallery/);
  assert.match(spec, /Acceptance criteria \(Day 2\)/);
});

test("templates cover any card type", () => {
  const lib = read("src/lib/templates.ts");
  for (const type of ["Wedding", "Birthday", "Eid", "Greeting", "Business / Logo", "Mehndi"]) {
    assert.ok(lib.includes(`type: "${type}"`), type);
  }
  assert.match(lib, /BUILT_IN_TUNES/);
  assert.match(lib, /draftFromTemplate/);
});

test("gallery filters by type and opens the studio", () => {
  const gallery = read("src/components/TemplateGallery.tsx");
  assert.match(gallery, /CARD_TYPES/);
  assert.match(gallery, /\/studio\?template=/);
  assert.match(gallery, /Use this template/);
  assert.ok(existsSync(new URL("../src/app/templates/page.tsx", import.meta.url)));
});

test("studio edits card, music upload, drafts and preview modes", () => {
  const studio = read("src/components/StudioEditor.tsx");
  for (const needle of [
    "Names / title",
    "Wording",
    "Venue",
    "Guest greeting",
    'accept="image/*"',
    'accept="audio/*"',
    "Remove my music",
    "Save draft",
    "localStorage",
    '"mobile"',
    '"desktop"',
    "Colour palette",
  ]) {
    assert.ok(studio.includes(needle), needle);
  }
  assert.ok(existsSync(new URL("../src/app/studio/page.tsx", import.meta.url)));
});

test("home links to templates and studio; secrets stay ignored", () => {
  const home = read("src/app/page.tsx");
  assert.match(home, /href="\/templates"/);
  assert.match(home, /href="\/studio"/);
  const gitignore = read(".gitignore");
  assert.match(gitignore, /^\.env\*$/m);
  assert.match(gitignore, /^!\.env\.example$/m);
});
