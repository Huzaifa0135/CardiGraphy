import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const hero = readFileSync(new URL("../src/components/EnvelopeHero.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");

test("realistic sequence choreography present", () => {
  for (const k of ["seal-crack","shard-fall","flap-shadow-sweep","flap-light","card-realistic-rise","petal-fall-real","envelope-lining"])
    assert.ok(css.includes(k), k);
  assert.ok(css.includes("animation: card-realistic-rise 2.6s"));
  assert.ok(css.includes("translate(-50%,18%) scale(1.05)"), "centre settle kept");
});
test("seal shards + lining in home and guest", () => {
  for (const src of [hero, guest]) {
    assert.equal((src.match(/seal-shard/g) || []).length, 4);
    assert.ok(src.includes("envelope-lining"));
    assert.ok(src.includes('transitionDelay: "3.55s"'), "reveal after settle");
  }
});
test("flap never covers message + lite/reduced fallbacks", () => {
  assert.ok(css.includes("visibility: hidden"));
  assert.ok(css.includes(".lite-mode .seal-shard"));
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
});
test("foil frame + letterpress + depth of field", () => {
  assert.ok(css.includes("botanical-arch::after"));
  assert.ok(css.includes("blur(1.1px)"));
  assert.ok(css.includes("card-preview .arch-content::before"));
});
