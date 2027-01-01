import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const v15 = css.slice(css.indexOf("OPENING V15"));
test("v15 crack draws before split, base off as halves on at .55s", () => {
  assert.ok(v15.includes("animation:crack-draw-v15 .37s ease .18s both"));
  assert.ok(v15.includes("animation:seal-base-v15 .5s ease .05s both"));
  assert.ok(v15.includes("animation:seal-l-v15 1.85s cubic-bezier(.3,.7,.4,1) .55s both"));
  assert.ok(v15.includes("animation:seal-r-v15 1.85s cubic-bezier(.3,.7,.4,1) .55s both"));
});
test("v15 halves separate slowly then HOLD attached ~.6s opaque", () => {
  // separate by 38% (1.25s), identical hold transform at 70% (1.85s)
  assert.ok(v15.includes("38%{opacity:1;transform:translate(-8px,5px) rotate(-8deg)}\n  70%{opacity:1;transform:translate(-8px,5px) rotate(-8deg)}"));
  assert.ok(v15.includes("38%{opacity:1;transform:translate(8px,-6px) rotate(8deg)}\n  70%{opacity:1;transform:translate(8px,-6px) rotate(8deg)}"));
  assert.ok(v15.includes("100%{opacity:0;visibility:hidden;transform:translate(-17px,36px) rotate(-24deg)}"));
});
test("v15 flap starts after held split, total sequence ~4.8s", () => {
  assert.ok(v15.includes("animation:flap-v14 1.35s linear 1.85s both"));
  assert.ok(v15.includes("animation:card-emerge-v13 1.15s cubic-bezier(.3,.68,.28,1) 2.75s backwards"));
  assert.ok(v15.includes("animation:cover-open-v10 1s cubic-bezier(.45,.05,.25,1) 3.8s both"));
});
test("v15 solid closed seal and v14 passes kept", () => {
  assert.ok(css.includes(".seal-half{opacity:0;visibility:hidden}"));
  assert.ok(v15.includes(".lite-mode .envelope.is-open .wax-seal{background:transparent;box-shadow:none;opacity:0}"));
});
