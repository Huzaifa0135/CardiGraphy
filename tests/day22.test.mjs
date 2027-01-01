import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v13 = css.slice(css.indexOf("OPENING V13"));
test("v13 envelope ancestor ends exact scale(1), no retained perspective", () => {
  assert.ok(v13.includes("animation:env-lift-v13 4.6s cubic-bezier(.3,.7,.3,1) backwards"));
  assert.ok(v13.includes("100%{transform:translateY(7px) scale(1) rotateX(0) rotateZ(0)}"));
  assert.ok(!v13.includes("scale(.994)"), "no 99.4% raster scale at rest");
});
test("v13 card settles scale(1) no perspective, fill released, will-change auto", () => {
  assert.ok(v13.includes("animation:card-emerge-v13 1.25s cubic-bezier(.3,.68,.28,1) 2.05s backwards"));
  assert.ok(v13.includes("100%{opacity:1;will-change:auto;transform:translate(-50%,-54%) scale(1)}"));
  assert.ok(v13.includes("will-change:auto;filter:none"));
  assert.ok(v13.includes("card-present-v13"), "other openings crisp too");
});
test("v13 drag tilt from crisp base, returns 0deg scale(1)", () => {
  assert.ok(v13.includes("rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))"));
  assert.ok(v13.includes("transition:transform .18s ease-out"));
});
test("v13 grain behind text, no text-shadow softening", () => {
  assert.ok(v13.includes(".arch-card::after{z-index:1;opacity:.04"));
  assert.ok(v13.includes(".arch-content{z-index:2}"));
  assert.ok(v13.includes("text-shadow:none;filter:none"));
});
