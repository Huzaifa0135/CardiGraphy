import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v10 = css.slice(css.indexOf("OPENING V10"));
test("v10 cover opaque spine swing, no crossfade", () => {
  assert.ok(v10.includes("cover-open-v10"));
  assert.ok(v10.includes("80%{transform:perspective(1300px) rotateY(-158deg);opacity:1}"));
  assert.ok(v10.includes("cover-front-v10") && v10.includes("cover-inside-v10"));
  assert.ok(!/cover-open-v10[\s\S]*?opacity:\.5/.test(v10));
});
test("v10 seal, straight mouth, stick-slip, flap bend", () => {
  assert.ok(v10.includes(".seal-crack-line{opacity:0"));
  assert.ok(v10.includes("seal-l-v10") && v10.includes("seal-r-v10"));
  assert.ok(v10.includes("polygon(0 23%,25% 24.2%,50% 24.8%"));
  assert.ok(v10.includes("card-emerge-v10") && v10.includes("env-recede-v10"));
  assert.ok(v10.includes("flap-v10") && v10.includes("scaleY(.965)"));
  assert.ok(css.includes(".envelope-flap{box-shadow:none}"), "no gold band");
});
