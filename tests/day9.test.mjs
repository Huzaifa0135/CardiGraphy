import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const css = read("src/app/globals.css");

test("responsive: no horizontal overflow guard", () => {
  assert.match(css, /overflow-x: clip/);
  assert.match(css, /\.grid > \*,\s*\.flex > \* \{\s*min-width: 0/);
  assert.match(css, /img,\s*video,\s*audio/);
});
test("responsive: envelope/card viewport-capped and centred", () => {
  assert.match(css, /\.envelope \{\s*width: min\(100%, 560px\)/);
  assert.match(css, /\.arch-card \{\s*width: min\(80%, 400px, 76vw\)/);
  assert.match(css, /@media \(max-width: 480px\)/);
  assert.match(css, /@media \(min-width: 1440px\)/);
});
test("responsive: card text and tracking scale down on phones", () => {
  assert.match(css, /\.arch-card h1,\s*\.arch-card h2 \{\s*font-size: clamp/);
  assert.match(css, /tracking-\[0\.35em\][\s\S]*letter-spacing: 0\.18em/);
});
test("responsive: 16px inputs and 44px tap targets", () => {
  assert.match(css, /input,\s*select,\s*textarea \{\s*max-width: 100%;\s*font-size: 16px/);
  assert.match(css, /@media \(max-width: 768px\), \(pointer: coarse\)[\s\S]*min-height: 44px/);
});
test("responsive: home nav visible and wrapping on mobile", () => {
  const home = read("src/app/page.tsx");
  assert.doesNotMatch(home, /hidden gap-7/);
  assert.match(home, /order-3 flex w-full flex-wrap/);
  assert.match(home, /text-\[clamp\(1\.85rem,7\.5vw,3rem\)\]/);
});
test("responsive: studio/chat grids shrink, chat bubbles fit", () => {
  assert.match(read("src/components/StudioEditor.tsx"), /lg:grid-cols-\[minmax\(0,1fr\)_360px\]/);
  const chat = read("src/components/SmartPrompt.tsx");
  assert.match(chat, /lg:grid-cols-\[minmax\(0,1fr\)_340px\]/);
  assert.match(chat, /max-w-\[92%\] break-words/);
  assert.match(chat, /min-w-0 flex-1 resize-none/);
});
