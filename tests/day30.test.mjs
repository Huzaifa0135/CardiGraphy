import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("v3 motifs distinct: pearl shell, cake not balloons, 3 photo scenes, business marks", () => {
  const art = read("src/components/MotifArt.tsx");
  assert.match(art, /case "pearl"[\s\S]*?a58 48/); // shell
  assert.doesNotMatch(art, /case "pearl"[\s\S]{0,900}leaves\(/);
  const confetti = art.slice(art.indexOf('case "simple-confetti"'), art.indexOf('case "photo-arch"'));
  assert.doesNotMatch(confetti, /balloon\(/);
  assert.match(confetti, /rect x="82" y="126"/); // cake
  assert.match(art, /variant === "story"[\s\S]*?d64570/); // birthday party scene
  assert.match(art, /variant === "frame"[\s\S]*?crescent\(160,74/); // Eid arch scene
  assert.match(art, /M160 18 l62 62/); // business diamond
  assert.match(art, /M92 118 a68 52/); // restaurant cloche
  assert.match(art, /fit \?\? \(motif\.startsWith\("photo-"\)/); // meet-fit, no crop
});

test("v3 monograms: couple, business initials, contrast medallion", () => {
  const preview = read("src/components/CardPreview.tsx");
  assert.match(preview, /amp\.every/); // A & B only for one-name sides
  assert.match(preview, /stop = new Set/); // Glow Salon -> GS, Royal Dastarkhwan -> RD
  assert.match(preview, /color: "#f7e7bd"/); // light gold on deep medallion
  assert.match(preview, /initials\.replace/); // compact simple badge, no clipping
  assert.match(preview, /hour12: true/); // 7:00 PM formal
  assert.doesNotMatch(preview, /venue \|\| "Your address here"\}\{dateLine/); // business strip no date
});

test("v3 guest: date once, Min/Sec, business contact not event clutter", () => {
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /countdown && !isBusiness/);
  assert.match(guest, /"Min"/);
  assert.match(guest, /"Sec"/);
  assert.doesNotMatch(guest, /countdown\.passed \?[\s\S]{0,1200}dateLine \? <p className="mt-3/);
  assert.match(guest, /events\.length > 0 && !isBusiness/);
  assert.match(guest, /ics && !isBusiness/);
  assert.match(guest, /Visit \/ Contact/);
  assert.match(guest, /Share this card/);
  assert.match(guest, /hour12: true/);
});

test("v3 css/home: no first-paint fade, ornate fit, distinct tiles, photo pill", () => {
  const css = read("src/app/globals.css");
  assert.match(css, /CATEGORIES V3/);
  assert.match(css, /\.guest-category\{animation:none\}/);
  assert.match(css, /\.card-preview\.card-portrait\{aspect-ratio:auto\}/);
  assert.match(css, /\.photo-hero-cta\{bottom:3\.4rem;max-width:86%/);
  assert.match(css, /\.category-mini-photo::after/);
  assert.match(css, /\.category-mini-business::after/);
  assert.match(css, /OPENING V18/);
  const home = read("src/app/page.tsx");
  for (const mark of ["Tap to open", "Print ready", "WhatsApp ready", "Your photo here", "Logo + contact"]) {
    assert.ok(home.includes(mark), mark);
  }
});
