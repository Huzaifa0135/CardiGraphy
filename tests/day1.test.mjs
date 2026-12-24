import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("SDD specs exist with acceptance criteria", () => {
  for (const p of [
    "specs/constitution.md",
    "specs/001-cardigraphy/spec.md",
    "specs/001-cardigraphy/plan.md",
    "specs/001-cardigraphy/tasks.md",
  ]) {
    assert.ok(existsSync(new URL(`../${p}`, import.meta.url)), p);
  }
  const spec = read("specs/001-cardigraphy/spec.md");
  assert.match(spec, /Templates for any card type/);
  assert.match(spec, /Acceptance criteria/);
  assert.match(spec, /weekly, monthly and/);
  assert.match(spec, /yearly token purchase plans/);
});

test("approved sage/ivory/gold tokens are in the theme", () => {
  const config = read("tailwind.config.ts");
  for (const hex of ["#7d8f69", "#fbf7ec", "#b98a2f"]) {
    assert.ok(config.includes(hex), hex);
  }
});

test("envelope hero implements tap-anywhere opening and music", () => {
  const hero = read("src/components/EnvelopeHero.tsx");
  assert.match(hero, /Tap anywhere to open/);
  assert.match(hero, /onClick=\{handleOpen\}/);
  assert.match(hero, /AudioContext/);
  assert.match(hero, /petal/);
});
