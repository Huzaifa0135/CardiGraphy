import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v4 = css.slice(css.indexOf("OPENING V4"));
const hero = readFileSync(new URL("../src/components/EnvelopeHero.tsx", import.meta.url), "utf8");
const guest = readFileSync(new URL("../src/components/GuestCard.tsx", import.meta.url), "utf8");

test("beats sequence: seal 0-.5, flap .55-1.45, pause, card 1.65-3.0", () => {
  assert.ok(v4.includes("animation:seal-v4 .5s"));
  assert.ok(v4.includes("animation:flap-v4 .9s cubic-bezier(.42,.04,.16,1) .55s"));
  assert.ok(v4.includes("animation:card-emerge-v4 1.35s cubic-bezier(.3,.68,.28,1) 1.65s"));
  assert.ok(!/scale\(1\.[1-9]/.test(v4.slice(v4.indexOf("@keyframes seal-v4"), v4.indexOf("/* Card window"))), "seal never balloons");
});
test("flap hinged, tip up/back, envelope never recedes, no black corners", () => {
  assert.ok(v4.includes("height:39%") && v4.includes("rotateX(188deg)"));
  assert.ok(v4.includes(".envelope.is-open .env-interior,.envelope.is-open .env-pocket{transform:none}"));
  assert.ok(v4.includes("clip-path:polygon(0 0,50% 34%,100% 0"));
});
test("card clipped to envelope until rise, constant stage reserve, no scene outline", () => {
  assert.ok(v4.includes("clip-path:inset(27.6% 0 11% 0"));
  assert.ok(v4.includes("padding-block:clamp(7rem,32vw,10rem) clamp(4.2rem,13vw,5.4rem)"));
  assert.ok(v4.includes(".envelope:focus,.envelope:focus-visible{outline:none}"));
  for (const src of [hero, guest]) {
    assert.ok(src.includes('className="card-window"'));
    assert.ok(src.includes("key={runId}"), "replay remounts cleanly");
  }
});
