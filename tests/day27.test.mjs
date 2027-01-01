import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v18 = css.slice(css.indexOf("OPENING V18"));
test("v18 halves exit solid, clipped behind pocket bottom, never fade", () => {
  assert.ok(v18.includes("animation:seal-l-v18 3.4s cubic-bezier(.3,.7,.4,1) .55s both"));
  assert.ok(v18.includes("animation:seal-r-v18 3.4s cubic-bezier(.3,.7,.4,1) .55s both"));
  // clip at receded pocket bottom edge
  assert.ok(v18.includes("clip-path:inset(-140px -60cqw calc(-41.65cqw - 9px) -60cqw)"));
  // arc out past card edges, fall below clip, solid at 99%
  assert.ok(v18.includes("80%{opacity:1;transform:translate(-34cqw,72px)"));
  assert.ok(v18.includes("80%{opacity:1;transform:translate(34cqw,-44px)"));
  assert.ok(v18.includes("99%{opacity:1;visibility:visible;transform:translate(-37cqw,calc(46cqw + 95px))"));
  assert.ok(v18.includes("99%{opacity:1;visibility:visible;transform:translate(37cqw,calc(46cqw + 95px))"));
  // no translucent values and no opacity fade-out at end
  assert.ok(!/opacity:0\.\d/.test(v18));
  assert.ok(!v18.includes("100%{opacity:0"));
});
test("v18 lite/reduced hide halves", () => {
  assert.ok(v18.includes(".lite-mode .envelope.is-open .seal-half-l"));
  assert.ok(v18.includes("@media (prefers-reduced-motion:reduce)"));
});
