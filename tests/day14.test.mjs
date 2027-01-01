import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v5 = css.slice(css.indexOf("OPENING V5"));

test("flap geometry: hinge origin top, negative rotation, tip up/back", () => {
  assert.ok(v5.includes("transform-origin:50% 0"), "hinge = top edge (flap base)");
  assert.ok(v5.includes("animation:flap-v5 .9s cubic-bezier(.42,.04,.16,1) .55s"), "flap beat .55-1.45 kept");
  for (const a of ["rotateX(0deg)", "rotateX(-68deg)", "rotateX(-112deg)", "rotateX(-158deg)", "rotateX(-176deg)"])
    assert.ok(v5.includes(a), a);
  assert.ok(!/rotateX\((?!-|0deg)/.test(v5), "no positive (toward-viewer) flap rotation in v5");
});

test("flap settled behind envelope, width within envelope, slim tip peek", () => {
  assert.ok(v5.includes("left:1px;right:1px"), "corners inset, never beyond envelope width");
  assert.ok(v5.includes("100%{z-index:0;transform:perspective(1150px) translateY(84%) rotateX(-176deg)}"),
    "final: z behind envelope, folded down behind body, tip peeks above top edge");
  assert.ok(v5.includes("55%{z-index:0"), "drops behind envelope past vertical");
});

test("seal monogram splits with halves, no ghost bridge or spike", () => {
  assert.ok(v5.includes('.seal-half::before') && v5.includes('content:"C"'));
  assert.ok(v5.includes(".wax-seal{color:transparent"), "parent monogram hidden");
  assert.ok(v5.includes(".wax-seal::before{opacity:0}"), "parent ring hidden");
  assert.ok(v5.includes("100%{opacity:0;transform:rotate(4deg) scaleY(1)}"), "crack line fades, no spike");
});

test("card hairline clipped tighter during rise", () => {
  assert.ok(v5.includes("clip-path:inset(27.6% 0 11.5% 0"));
  assert.ok(v5.includes("45%{z-index:2;clip-path:inset(4% 0 11.5% 0"));
});
