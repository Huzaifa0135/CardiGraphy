import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v16 = css.slice(css.indexOf("OPENING V16"), css.indexOf("OPENING V17"));
test("v16 parent seal opacity 1 overrides legacy is-open opacity 0", () => {
  assert.ok(css.indexOf("OPENING V16") > css.indexOf(".envelope.is-open .wax-seal {\n  opacity: 0;"));
  assert.ok(v16.includes(".envelope.is-open .wax-seal{opacity:1;visibility:visible;"));
  assert.ok(v16.includes("animation:seal-base-v16 .5s ease .05s both"));
  // every keyframe keeps opacity 1 so halves (children) stay visible
  assert.equal((v16.match(/opacity:1;visibility:visible;transform:translate\(-50%/g) || []).length, 4);
  assert.ok(!v16.includes("0%{opacity:0"));
});
test("v16 halves hold and crack timing kept from v15", () => {
  assert.ok(v16.includes("animation:seal-l-v15 1.85s cubic-bezier(.3,.7,.4,1) .55s both"));
  assert.ok(v16.includes("animation:crack-draw-v15 .37s ease .18s both"));
  assert.ok(v16.includes(".lite-mode .envelope.is-open .wax-seal{animation:none;background:transparent;box-shadow:none;opacity:0}"));
});
