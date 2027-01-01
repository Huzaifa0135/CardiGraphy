import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v12 = css.slice(css.indexOf("OPENING V12"));
test("v12 eyebrow contained inside arch, leaves clear of text", () => {
  assert.ok(v12.includes(".card-eyebrow{font-size:.54rem;letter-spacing:.16em;max-width:72%"));
  assert.ok(v12.includes("text-wrap:balance"));
  assert.ok(v12.includes(".botanical-arch .leaf{scale:.58;opacity:.72}"));
  assert.ok(v12.includes(".arch-content{max-width:100%;overflow:hidden}"));
});
test("v12 flap peel slow with visible bend, sequence trimmed", () => {
  assert.ok(v12.includes("flap-v12 1.85s linear .35s both"));
  assert.ok(v12.includes("flap-bend-front-v12") && v12.includes("flap-bend-back-v12"));
  assert.ok(v12.includes("polygon(0 0,100% 0,64% 78%,50% 100%,36% 78%)"), "curved tip lag");
  assert.ok(v12.includes("cover-open-v10 1.1s cubic-bezier(.45,.05,.25,1) 3.25s both"), "total ~4.35s");
});
test("v12 one seal splits, no remnant duplicate", () => {
  assert.ok(v12.includes(".seal-remnant{display:none!important}"));
  assert.ok(v12.includes("seal-l-v12") && v12.includes("seal-r-v12"));
});
test("v12 settle tucked, crisp, no tilt blur", () => {
  assert.ok(v12.includes("translate(-50%,-54%) scale(1) rotateZ(0) rotateX(0) rotateY(0)"));
  assert.ok(v12.includes("clip-path:inset(0 0 5% 0 round 12px)"));
  assert.ok(v12.includes(".arch-content,.arch-content p{text-shadow:none;filter:none}"));
  assert.ok(css.includes(".envelope-flap{box-shadow:none}"), "no gold band");
});
