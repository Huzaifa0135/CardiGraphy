import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parsePrompt, refinePrompt } from "../src/lib/day5.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("chatbot refinement changes colour only, keeps other fields", () => {
  const r = refinePrompt("make it pink please");
  assert.equal(r.changed, true);
  assert.equal(r.patch.paletteName, "Rose Garden");
  assert.equal(r.patch.title, undefined);
  assert.equal(r.patch.date, undefined);
});

test("chatbot refinement: Roman Urdu colour + music + date", () => {
  const r = refinePrompt("gulabi colour kar do, bells music, date 20 March 2027 at 8 pm");
  assert.equal(r.patch.paletteName, "Rose Garden");
  assert.equal(r.patch.musicChoice, "garden-bells");
  assert.equal(r.patch.date, "2027-03-20");
  assert.equal(r.patch.time, "20:00");
});

test("chatbot refinement: name, venue, wording, font", () => {
  assert.equal(refinePrompt("change name to Ahmed and Sara").patch.title, "Ahmed & Sara");
  assert.equal(refinePrompt("venue is Crystal Marquee").patch.venue, "Crystal Marquee");
  assert.match(refinePrompt("wording: We warmly invite you all").patch.wording, /warmly invite/);
  assert.match(refinePrompt("use script font").patch.font, /Segoe Script/);
});

test("chatbot refinement: type switch only when asked to convert", () => {
  assert.equal(refinePrompt("add lanterns").patch.type, undefined);
  const r = refinePrompt("make it a birthday card instead");
  assert.equal(r.patch.type, "Birthday");
  assert.equal(r.patch.templateId, "balloon-rise");
});

test("chatbot refinement: unknown follow-up changes nothing, honestly", () => {
  const r = refinePrompt("hmm something else");
  assert.equal(r.changed, false);
  assert.deepEqual(r.patch, {});
});

test("Roman Urdu names parse in first prompt", () => {
  assert.equal(parsePrompt("meri beti Zara ki salgirah ka gulabi card banao").title, "Happy Birthday Zara!");
  assert.equal(parsePrompt("Ayesha aur Bilal ki shaadi ka card").title, "Ayesha & Bilal");
});

test("realistic 3D CSS present with lite/reduced fallbacks", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /paper-grain|feTurbulence/);
  assert.match(css, /--glare-x/);
  assert.match(css, /translateZ\(/);
  assert.match(css, /card-rise-settle/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.lite-mode \.envelope\.is-open \.arch-card/);
});

test("chat UI present and honestly labelled, no real-AI claim", () => {
  const ui = read("src/components/SmartPrompt.tsx");
  assert.match(ui, /chat/i);
  assert.match(ui, /Smart Prompt engine/);
  assert.match(ui, /real AI model connects when/);
  assert.doesNotMatch(ui, /powered by (real )?AI|AI-generated/i);
});
