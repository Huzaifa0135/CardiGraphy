import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v6 = css.slice(css.indexOf("OPENING V6"), css.indexOf("OPENING V7"));

test("flap v6: no translateY fold-down anywhere in the final opening", () => {
  assert.ok(v6.length > 0, "v6 section exists");
  assert.ok(!v6.includes("translateY("), "translateY fold-down removed entirely");
  assert.ok(!v6.includes("rotateX(-176deg)"), "no folded-flat final angle");
});

test("flap v6: hinge planted full width, corners at envelope top corners", () => {
  assert.ok(v6.includes("left:0;right:0;top:0"), "base spans the full top edge, never beyond");
  assert.ok(v6.includes("transform-origin:50% 0"), "hinge = envelope top edge");
});

test("flap v6: stands open behind card, settle bounce -165 -> -158 -> -162", () => {
  assert.ok(v6.includes("animation:flap-v6 1.05s cubic-bezier(.42,.04,.16,1) .55s"),
    "flap beat starts after seal crack, ends before card rise");
  for (const a of ["rotateX(0deg)", "rotateX(-68deg)", "rotateX(-112deg)",
                   "rotateX(-165deg)", "rotateX(-158deg)", "rotateX(-162deg)"])
    assert.ok(v6.includes(a), a);
  assert.ok(v6.indexOf("rotateX(-165deg)") < v6.indexOf("rotateX(-158deg)"), "overshoot then rebound");
  assert.ok(v6.indexOf("rotateX(-158deg)") < v6.lastIndexOf("rotateX(-162deg)"), "settles at -162");
  assert.ok(v6.includes("100%{z-index:0;transform:perspective(1150px) rotateX(-162deg)}"),
    "final: behind card/interior, tip up above top edge, attached at hinge");
  assert.ok(!/rotateX\((?!-|0deg)/.test(v6), "no positive (toward-viewer) flap rotation");
});

test("liner/backface hidden while closed: no tan band across closed flap", () => {
  assert.ok(v6.includes(".flap-back{") && v6.includes("opacity:0;visibility:hidden"),
    "flap liner fully hidden when closed");
  assert.ok(v6.includes(".envelope.is-open .flap-back{") && v6.includes("visibility:visible"),
    "liner revealed only after flap passes vertical");
  assert.ok(v6.includes(".mouth-liner{opacity:0"), "mouth liner hidden while closed");
  assert.ok(v6.includes(".envelope.is-open .mouth-liner{opacity:.92"), "mouth liner fades in on open");
});

test("seal crack clipped inside seal bounds, no spike", () => {
  assert.ok(v6.includes(".wax-seal{overflow:hidden}"), "crack/halves clipped to seal");
  assert.ok(v6.includes(".seal-crack-line{left:50%;top:9%;height:82%}"),
    "crack line stays inside seal height");
  assert.ok(v6.includes("crack-draw-v6"), "crack animation redrawn inside bounds");
});

test("lite/reduced-motion flap final matches v6 standing-open position", () => {
  const finals = v6.match(/transform:perspective\(1150px\) rotateX\(-162deg\)/g) || [];
  assert.ok(finals.length >= 3, "animation final + reduced + lite all -162deg, no translateY");
});
