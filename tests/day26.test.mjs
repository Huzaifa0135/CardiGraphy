import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v17 = css.slice(css.indexOf("OPENING V17"));
test("v17 halves stay solid through flap peel, fade only at end", () => {
  assert.ok(v17.includes("animation:seal-l-v17 2.9s cubic-bezier(.3,.7,.4,1) .55s both"));
  assert.ok(v17.includes("animation:seal-r-v17 2.9s cubic-bezier(.3,.7,.4,1) .55s both"));
  // right rides up/back with flap tip, left drops down pocket, both opacity 1 at 92%
  assert.ok(v17.includes("92%{opacity:1;visibility:visible;transform:translate(20px,-92px)"));
  assert.ok(v17.includes("92%{opacity:1;visibility:visible;transform:translate(-19px,70px)"));
  // no translucent mid values: opacity only 0 (swap-on/end) or 1
  assert.ok(!/opacity:0\.\d/.test(v17));
});
test("v17 crack leaves with split; lite/reduced hide halves", () => {
  assert.ok(v17.includes("animation:crack-draw-v17 .95s ease .18s both"));
  assert.ok(v17.includes(".lite-mode .envelope.is-open .seal-half-l"));
  assert.ok(v17.includes("@media (prefers-reduced-motion:reduce)"));
});
