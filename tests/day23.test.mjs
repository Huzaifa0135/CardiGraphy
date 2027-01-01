import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v14 = css.slice(css.indexOf("OPENING V14"));
test("v14 corner spikes clipped, flap inset inside envelope width", () => {
  assert.ok(v14.includes(".envelope-flap{left:6px;right:6px}"));
  assert.ok(v14.includes(".flap-front{clip-path:polygon(2% 0,98% 0,100% 8%,50% 100%,0 8%)}"));
  assert.ok(v14.includes(".flap-back{clip-path:polygon(0 92%,50% 0,100% 92%,98% 100%,2% 100%)}"));
  assert.ok(v14.includes(".env-interior{overflow:hidden;border-radius:12px}"));
});
test("v14 seal one disc: base off exactly as clipped halves on", () => {
  assert.ok(v14.includes("animation:seal-base-v14 .45s ease .08s both"));
  assert.ok(v14.includes("56%,100%{transform:translate(-50%,-50%) scale(1) rotate(0);\n    background:transparent;box-shadow:none}"));
  assert.ok(v14.includes(".seal-half-l{clip-path:polygon(0 0,50% 0,44% 30%,54% 52%,43% 74%,50% 100%,0 100%)}"));
  assert.ok(v14.includes(".seal-half-r{clip-path:polygon(50% 0,100% 0,100% 100%,50% 100%,43% 74%,54% 52%,44% 30%)}"));
  assert.ok(v14.includes("seal-l-v14 1.05s cubic-bezier(.3,.7,.4,1) .33s both"));
  assert.ok(v14.includes("6%{opacity:1;visibility:visible;transform:translate(0,0) rotate(0)}"));
});
test("v14 flap bend stronger, skew gentle, corners inside", () => {
  assert.ok(v14.includes("animation:flap-v14 1.85s linear .35s both"));
  assert.ok(!/skewX\(-?[2-9]/.test(v14), "no large skew pushing corners out");
  assert.ok(v14.includes("68% 70%,57% 95%,46% 100%,35% 70%"), "visible bend curve");
  assert.ok(v14.includes("100%{z-index:0;transform:perspective(1150px) rotateX(-162deg) skewX(0) scale(1,1)}"));
});
test("v14 controls below settled envelope, crisp settle kept", () => {
  assert.ok(v14.includes("padding-block:clamp(7rem,32vw,10rem) clamp(7rem,18vw,8.5rem)"));
  assert.ok(v14.includes(".envelope-stage .mt-8{margin-top:3.75rem}"));
  assert.ok(css.includes("100%{opacity:1;will-change:auto;transform:translate(-50%,-54%) scale(1)}"), "v13 scale(1) settle untouched");
});
