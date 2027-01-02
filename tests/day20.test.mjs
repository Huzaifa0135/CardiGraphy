import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v11 = css.slice(css.indexOf("OPENING V11"), css.indexOf("CARD CATEGORIES"));
test("v11 closed seal is one solid disc, halves only after tap", () => {
  assert.ok(v11.includes(".seal-half{opacity:0;visibility:hidden}"));
  assert.ok(v11.includes("background:radial-gradient(circle at 34% 26%"));
  assert.ok(v11.includes("seal-l-v11") && v11.includes("seal-r-v11"));
  assert.ok(v11.includes("polygon(0 0,56% 0,46% 30%,58% 52%,45% 74%,54% 100%,0 100%)"), "halves overlap");
});
test("v11 flap peel is slow continuous rotation with bend", () => {
  assert.ok(v11.includes("flap-v11 1.35s linear .5s both"));
  for (const a of ["rotateX(-20deg)","rotateX(-55deg)","rotateX(-98deg)","rotateX(-140deg)","rotateX(-162deg)"])
    assert.ok(v11.includes(a), a);
  assert.ok(v11.includes("skewX(-2.2deg) scaleY(.968)"), "peel bend");
});
test("v11 pocket fully opaque, card hidden behind front during slide", () => {
  assert.ok(v11.includes(".env-pocket{opacity:1;background-color:#71855c;z-index:4}"));
  assert.ok(v11.includes("env-recede-v11") && !/env-recede-v11[\s\S]*?opacity:\.9/.test(v11));
});
test("v11 final card lifted clear, sharp upright centre", () => {
  assert.ok(v11.includes("card-emerge-v11"));
  assert.ok(v11.includes("translate(-50%,-58%) scale(1.01) rotateZ(0)"));
  assert.ok(css.includes(".envelope-flap{box-shadow:none}"), "no gold band");
  assert.ok(v11.includes(".lite-mode .card-cover{display:none}"));
});
