import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const hero = readFileSync(new URL("../src/components/EnvelopeHero.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8");

test("beat order: seal splits before flap, pause, then card", () => {
  assert.ok(css.includes("seal-split-l .62s"));
  assert.ok(css.includes("transition:transform .92s cubic-bezier(.42,.04,.16,1) .6s"), "flap hinge after seal");
  assert.ok(css.includes("card-emerge-v3 1.35s cubic-bezier(.28,.72,.26,1) 1.65s"), "card after pause beat");
  assert.ok(css.includes("rotateX(-163deg)"), "flap rests visible behind");
  assert.ok(!css.slice(css.indexOf("OPENING V3")).includes("envelope-flap{\n  transform:perspective(1150px) rotateX(-163deg);\n  opacity:0"));
});
test("card contained, flat parent, no selection/focus rectangle", () => {
  assert.ok(css.includes("width:min(62cqw,348px)"));
  assert.ok(css.includes("transform-style:flat"));
  assert.ok(css.includes("user-select:none"));
  assert.ok(css.includes(".envelope:focus-visible{outline:2px"));
});
test("mouth depth + seal halves in both components", () => {
  for (const src of [hero, guest]) {
    for (const k of ["mouth-liner","mouth-wall-l","mouth-shadow","seal-half-l","seal-crack-line","seal-remnant"])
      assert.ok(src.includes(k), k);
    assert.ok(src.includes("requestAnimationFrame"), "rAF tilt");
  }
});
test("performance: next/font swap, containment, content-visibility", () => {
  assert.ok(layout.includes("next/font/google") && layout.includes('display: "swap"'));
  assert.ok(css.includes("content-visibility:auto"));
  assert.ok(css.includes("contain:layout style"));
});
