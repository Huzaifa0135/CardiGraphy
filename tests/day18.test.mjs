import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v9 = css.slice(css.indexOf("OPENING V9"), css.indexOf("OPENING V10"));
const hero = readFileSync(new URL("../src/components/EnvelopeHero.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");

test("opening v9: detailed beats in order", () => {
  assert.ok(v9.includes("env-lift-v9 4.4s"), "envelope lift");
  assert.ok(v9.includes("seal-v9 .75s ease .08s"), "seal strain/crack");
  assert.ok(v9.includes("flap-v9 1.25s cubic-bezier(.42,.04,.16,1) .7s"), "flap peel");
  assert.ok(v9.includes("card-emerge-v9 1.45s cubic-bezier(.3,.68,.28,1) 2.0s"), "peek+slide");
  assert.ok(v9.includes("cover-open-v9 1.05s cubic-bezier(.45,.05,.25,1) 3.4s"), "cover opens last");
  assert.ok(v9.includes("rotateX(-162deg)"), "flap settles standing behind");
});

test("opening v9: card cover swings on left spine, message ends readable", () => {
  assert.ok(v9.includes("transform-origin:0 50%"), "left spine hinge");
  assert.ok(v9.includes("rotateY(-172deg)") && v9.includes("rotateY(-166deg);opacity:0;visibility:hidden"),
    "overshoot then edge-on hidden, message uncovered");
  assert.ok(v9.includes(".cover-inside") && v9.includes("rotateY(180deg)"), "inside face");
  assert.ok(hero.includes("card-cover") && hero.includes("A &amp; B"), "hero cover");
  assert.ok(guest.includes("card-cover") && guest.includes("cover-monogram"), "guest cover");
});

test("opening v9: no regressions, lite/reduced short version", () => {
  assert.ok(css.includes(".envelope-flap{box-shadow:none}"), "no gold band");
  assert.ok(css.includes("clip-path:polygon(0 100%,100% 100%,50% 0)"), "liner geometry");
  assert.ok(v9.includes(".lite-mode .card-cover{display:none}"), "lite no cover");
  assert.ok(v9.includes("@media (prefers-reduced-motion:reduce)"), "reduced motion");
  assert.ok(hero.includes('delay: "3.45s"') && guest.includes('delay: "3.45s"'),
    "petals after card clears");
});
