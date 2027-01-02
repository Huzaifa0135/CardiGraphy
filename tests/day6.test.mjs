import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { encodeCard, decodeCard } from "../src/lib/share.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Day 6 SDD spec exists, traced to the plan, with honest scope", () => {
  assert.ok(existsSync(new URL("../specs/006-polish-qa/spec.md", import.meta.url)));
  const spec = read("specs/006-polish-qa/spec.md");
  assert.match(spec, /Acceptance criteria/);
  assert.match(spec, /responsive/i);
  assert.match(spec, /accessibility/i);
  assert.match(spec, /No PNG\/PDF export/);
});

test("Smart Prompt share link carries the #c= payload the guest page reads (Day 6 bug fix)", () => {
  const src = read("src/components/SmartPrompt.tsx");
  assert.match(src, /\/card#c=\$\{encodeCard\(draft\)\}/);
  assert.doesNotMatch(src, /\/card#\$\{encodeCard/);
  // And the payload itself round-trips through the guest codec.
  const link = `/card#c=${encodeCard({
    title: "Ayesha & Bilal", subtitle: "", wording: "Join us", guest: "",
    guestName: "", date: "2027-02-14", time: "19:00", venue: "Rose Garden Hall",
    story: "", events: "", type: "Wedding", templateId: "botanical-arch",
    scene: "Botanical arch", font: "", paletteName: "Sage & Gold",
    accent: "", musicChoice: "soft-piano",
  })}`;
  const decoded = decodeCard(new URLSearchParams(link.split("#")[1]).get("c"));
  assert.equal(decoded.title, "Ayesha & Bilal");
});

test("viewport, theme-color and OG basics present; no invented domain", () => {
  const layout = read("src/app/layout.tsx");
  assert.match(layout, /export const viewport/);
  assert.match(layout, /width: "device-width"/);
  assert.match(layout, /themeColor: "#fbf7ec"/);
  assert.match(layout, /openGraph/);
  assert.doesNotMatch(layout, /metadataBase\s*:/);
  // Fonts: display=swap + preconnect (verified, kept).
  assert.match(layout, /display: "swap"/);
  assert.match(layout, /next\/font\/google/);
});

test("skip link targets a main landmark on every page", () => {
  assert.match(read("src/app/layout.tsx"), /href="#main-content"/);
  for (const page of ["page", "card/page", "create/page", "plans/page", "studio/page", "templates/page"]) {
    assert.match(read(`src/app/${page}.tsx`), /<main id="main-content"/, page);
  }
});

test("envelope is keyboard-operable: no Space scroll, aria-expanded, arrow-key tilt", () => {
  for (const file of ["src/components/EnvelopeHero.tsx", "src/components/GuestCard.tsx"]) {
    const src = read(file);
    assert.match(src, /aria-expanded=\{open\}/, file);
    assert.match(src, /e\.preventDefault\(\); \/\/ Space must open/, file);
    assert.match(src, /e\.key\.startsWith\("Arrow"\)/, file);
    assert.match(src, /aria-pressed=\{music\.playing\}/, file);
    assert.match(src, /aria-live="polite"/, file);
    // Replay cannot stick: pending reopen timer is cleared first.
    assert.match(src, /clearTimeout\(replayTimer\.current\)/, file);
  }
});

test("focus-visible, coarse-pointer tap targets and long-word wrapping in CSS", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /:focus-visible \{/);
  assert.match(css, /@media \(pointer: coarse\)/);
  assert.match(css, /min-height: 44px/);
  assert.match(css, /\.card-text-wrap \{[^}]*overflow-wrap: anywhere/);
  // Envelope fits its padded container instead of 92vw + padding.
  assert.match(css, /width: min\(100%, 560px\)/);
  assert.doesNotMatch(css, /92vw/);
});

test("prefers-reduced-motion calms petals, light sweep, equalizer and smooth scroll", () => {
  const css = read("src/app/globals.css");
  const block = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
  assert.match(block, /scroll-behavior: auto/);
  assert.match(block, /\.petal/);
  assert.match(block, /arch-card::before/);
  assert.match(block, /\.eq-bar/);
  // Lite mode still present alongside it.
  assert.match(css, /\.lite-mode \.petal/);
});

test("no small text below AA contrast ink levels remain", () => {
  for (const file of [
    "src/app/page.tsx", "src/components/GuestCard.tsx",
    "src/components/StudioEditor.tsx", "src/components/CardPreview.tsx",
    "src/components/SmartPrompt.tsx", "src/components/PlansWallet.tsx",
    "src/components/TemplateGallery.tsx", "src/components/EnvelopeHero.tsx",
  ]) {
    assert.doesNotMatch(read(file), /text-ink\/(50|60|65)\b/, file);
  }
});

test("uploaded photo is downscaled to WebP with JPEG fallback; images carry attrs", () => {
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(studio, /800 \/ Math\.max\(img\.naturalWidth/);
  assert.match(studio, /toDataURL\("image\/webp", 0\.82\)/);
  assert.match(studio, /toDataURL\("image\/jpeg", 0\.85\)/);
  assert.match(studio, /img\.onerror = \(\) => update\(\{ photo: original \}\)/);
  const preview = read("src/components/CardPreview.tsx");
  assert.match(preview, /width=\{112\}/);
  assert.match(preview, /loading="lazy"/);
  assert.match(preview, /decoding="async"/);
  assert.match(studio, /width=\{176\}/);
});

test("performance guards: QR debounced, countdown only while open, object URLs revoked", () => {
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(studio, /\}, 300\);/);
  assert.ok((studio.match(/revokeObjectURL\(musicUrl\)/g) ?? []).length >= 4);
  assert.match(studio, /revokeObjectURL\(musicUrlRef\.current\)/);
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /if \(!open && isMoving\) return;\n    setNow\(new Date\(\)\);/);
  // New guest link resets previous card state.
  assert.match(guest, /setTilt\(\{ x: 0, y: 0 \}\);\n      music\.stop\(\);/);
});

test("form fields use 16px text on phones (no iOS focus zoom) and visible focus rings", () => {
  for (const file of ["src/components/StudioEditor.tsx", "src/components/SmartPrompt.tsx", "src/components/GuestCard.tsx"]) {
    const src = read(file);
    assert.match(src, /text-base text-ink[^"]*sm:text-sm|text-base text-ink sm:text-sm/, file);
    assert.match(src, /focus:ring-2 focus:ring-gold\/40/, file);
  }
});

test("countdown row fits a narrow phone", () => {
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /w-\[3.4rem\] min-w-0 rounded-2xl bg-sage-paper\/70 px-1 py-3 min-\[375px\]:w-14 sm:w-16/);
});

test("honest labels unchanged by Day 6 polish", () => {
  assert.match(read("src/components/SmartPrompt.tsx"), /not real AI yet/);
  assert.match(read("src/components/PlansWallet.tsx"), /Draft prices, demo wallet/);
  assert.match(read("src/lib/day4.mjs"), /rsvpDemoNote|demo/i);
});
