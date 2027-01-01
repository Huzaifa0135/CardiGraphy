import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v7 = css.slice(css.indexOf("OPENING V7"), css.indexOf("OPENING V8"));

test("flap v7: back-face clip pre-inverted so rotateX(180) maps base to hinge", () => {
  assert.ok(v7.length > 0, "v7 section exists");
  // rotateX(180) about centre maps (x,y)->(x,100-y):
  // (0,100)->(0,0) (100,100)->(100,0) (50,0)->(50,100): base top edge, tip down closed / up at -162.
  assert.ok(v7.includes(".flap-back{clip-path:polygon(0 100%,100% 100%,50% 0)}"),
    "back face pre-inverted polygon");
  assert.ok(!v7.includes(".flap-front{clip-path"), "front face clip unchanged");
});

test("flap v7: interior hidden while closed, no gold band; reveals as flap lifts", () => {
  assert.ok(v7.includes(".env-interior,.mouth-liner,.mouth-wall,.mouth-shadow{"),
    "interior group selector");
  assert.ok(v7.includes("opacity:0;visibility:hidden"), "fully hidden while closed");
  assert.ok(v7.includes(".envelope.is-open .env-interior{") &&
            v7.includes("transition:opacity .35s ease .9s,visibility 0s linear .9s"),
    "interior reveals from ~0.9s as flap lifts, not during seal split");
  for (const s of [".envelope.is-open .mouth-liner{", ".envelope.is-open .mouth-wall{",
                   ".envelope.is-open .mouth-shadow{"])
    assert.ok(v7.includes(s), s + " revealed on open");
  assert.ok(v7.includes("background:linear-gradient(165deg,#8ba176,var(--sage) 48%,var(--sage-deep))"),
    "closed envelope body is clean sage paper under hidden interior");
});

test("flap v7: v6 hinge/sequencing kept, lite/reduced reveal without delay", () => {
  assert.ok(css.includes("animation:flap-v6 1.05s cubic-bezier(.42,.04,.16,1) .55s"),
    "v6 flap beat unchanged");
  assert.ok(css.includes("100%{z-index:0;transform:perspective(1150px) rotateX(-162deg)}"),
    "v6 standing-open final unchanged");
  assert.ok(v7.includes(".lite-mode .envelope.is-open .env-interior"), "lite reveal no delay");
  assert.ok(v7.includes("prefers-reduced-motion"), "reduced-motion reveal no delay");
});
