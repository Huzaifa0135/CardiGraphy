import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const hero = readFileSync(new URL("../src/components/EnvelopeHero.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");

test("rebuilt opening choreography ~2.5s overlapping", () => {
  for (const k of ["seal-crack-new","shard-fall","card-emerge-settle","glint-clipped","petal-drift","env-pocket","env-interior","flap-front","flap-back"])
    assert.ok(css.includes(k), k);
  assert.ok(css.includes("animation: card-emerge-settle 1.6s cubic-bezier(.25,.75,.3,1) .52s both"));
  assert.ok(css.includes("transform: translate(-50%,-50%) scale(1.03)"), "centre settle");
});
test("real hinged flap, same sage paper, subtle lining back", () => {
  assert.ok(css.includes("transform: rotateX(-176deg)"), "hinge rotation");
  assert.ok(css.includes("backface-visibility: hidden"));
  assert.ok(css.includes("#879a6e"), "flap sage like body");
  assert.ok(!css.split("REBUILT OPENING")[1].includes("repeating-linear-gradient(45deg"), "no checker lining");
});
test("seal shards + pocket/interior in home and guest, text printed from start", () => {
  for (const src of [hero, guest]) {
    assert.equal((src.match(/seal-shard/g) || []).length, 4);
    assert.ok(src.includes("env-pocket") && src.includes("env-interior"));
    assert.ok(!src.includes('transitionDelay: "3.55s"'), "no slow text fade");
  }
  assert.ok(css.includes(".reveal-line { opacity: 1;"));
});
test("glare clipped inside card and ends invisible", () => {
  assert.ok(css.includes("@keyframes glint-clipped"));
  assert.ok(/100% \{ opacity: 0; transform: translateX\(130%\); \}/.test(css));
});
test("flap never covers message + lite/reduced fallbacks", () => {
  assert.ok(css.includes("visibility: hidden"));
  assert.ok(css.includes(".lite-mode .seal-shard"));
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
});
