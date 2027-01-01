import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v8 = css.slice(css.indexOf("OPENING V8"), css.indexOf("OPENING V9"));

test("opening v8: legacy flap-parent inset shadow (gold band) removed", () => {
  assert.ok(v8.length > 0, "v8 section exists");
  // Root cause present earlier in file: unclipped parent box (full width
  // x 39% height) with bottom inset gold-brown shadow at seal height.
  assert.ok(css.includes("box-shadow: inset 0 -10px 18px rgba(138, 100, 20, 0.22)"),
    "legacy parent shadow identified");
  assert.ok(v8.includes(".envelope-flap{box-shadow:none}"),
    "parent shadow removed, band gone while closed");
  // v8 must come after the legacy rule so it wins the cascade.
  assert.ok(css.indexOf("OPENING V8") > css.indexOf("rgba(138, 100, 20, 0.22)"),
    "v8 override is last");
});

test("opening v8: flap faces/mouth/card untouched", () => {
  assert.ok(!v8.includes(".flap-front{") && !v8.includes(".flap-back{"),
    "clipped face shading unchanged");
  assert.ok(!v8.includes(".env-interior") && !v8.includes(".mouth-liner"),
    "open mouth/liner unchanged");
  assert.ok(css.includes("animation:flap-v6 1.05s cubic-bezier(.42,.04,.16,1) .55s"),
    "flap beat unchanged");
});
