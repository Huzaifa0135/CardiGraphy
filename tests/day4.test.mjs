import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import QRCode from "qrcode";
import { encodeCard, decodeCard } from "../src/lib/share.mjs";
import {
  checkCard,
  dirForLang,
  headcountTotals,
  labelsFor,
  normalizeLang,
  parseRsvpLog,
  qrPayload,
  resolveLite,
  rsvpCsv,
  validateRsvp,
} from "../src/lib/day4.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

const draft = {
  templateId: "botanical-arch",
  type: "Wedding",
  title: "Ayesha & Bilal",
  subtitle: "Together with their families",
  wording: "Request the honour of your presence.",
  date: "2027-02-14",
  time: "19:00",
  venue: "Rose Garden Hall, Bhakkar",
  guest: "Dear Guest",
  guestName: "احمد خاندان",
  story: "",
  events: "",
  scene: "Botanical arch",
  font: "Georgia, serif",
  paletteName: "Sage & Gold",
  accent: "#b98a2f",
  musicChoice: "soft-piano",
};

test("Day 4 SDD spec exists with honest RSVP route and acceptance criteria", () => {
  assert.ok(existsSync(new URL("../specs/004-rsvp-qr-urdu/spec.md", import.meta.url)));
  const spec = read("specs/004-rsvp-qr-urdu/spec.md");
  assert.match(spec, /Acceptance criteria \(Day 4\)/);
  assert.match(spec, /local-only demo/);
  assert.match(spec, /No door check-in sync is claimed/);
});

test("personal guest link round-trips an Urdu guest name", () => {
  const decoded = decodeCard(encodeCard(draft));
  assert.equal(decoded.guestName, "احمد خاندان");
  assert.equal(decoded.title, "Ayesha & Bilal");
});

test("link without a guest name still decodes cleanly", () => {
  const decoded = decodeCard(encodeCard({ ...draft, guestName: "" }));
  assert.equal(decoded.guestName, "");
  assert.equal(decoded.guest, "Dear Guest");
  // Old Day 3 links (no guestName field at all) also open.
  const { guestName, ...oldDraft } = draft;
  assert.equal(decodeCard(encodeCard(oldDraft)).guestName, "");
});

test("QR payload is exactly the personal guest link and renders", async () => {
  const link = `https://cardigraphy.example/card#c=${encodeCard(draft)}`;
  assert.equal(qrPayload(link), link);
  const svg = await QRCode.toString(qrPayload(link), { type: "svg" });
  assert.match(svg, /<svg/);
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(studio, /QRCode\.toDataURL\(qrPayload\(personalLink\)/);
  assert.match(studio, /not a door check-in yet/);
});

test("mistake checker warns on empty/missing/past/placeholder, not on complete", () => {
  const now = new Date("2026-12-27T10:00:00");
  assert.deepEqual(checkCard(draft, now), []);
  const codes = checkCard(
    { title: "", guest: "", guestName: "", date: "2026-12-01", time: "19:00", venue: "", wording: "Lorem ipsum, your name here" },
    now,
  ).map((w) => w.code);
  assert.ok(codes.includes("empty-name"));
  assert.ok(codes.includes("empty-guest"));
  assert.ok(codes.includes("past-date"));
  assert.ok(codes.includes("missing-venue"));
  assert.ok(codes.includes("placeholder-text"));
  assert.ok(
    checkCard({ ...draft, date: "" }, now).some((w) => w.code === "missing-date"),
  );
  // Warnings never block: Studio offers Copy anyway after confirmation.
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(studio, /Copy anyway/);
  assert.match(studio, /Warnings only/);
});

test("RSVP validation, headcount totals and CSV rows", () => {
  assert.ok(validateRsvp({ name: "  " }).error);
  const a = validateRsvp({ name: "Ahmed", attending: "yes", count: "4", note: "With family, dua", at: 1 }).entry;
  const b = validateRsvp({ name: "Fatima", attending: "no", count: "3", at: 2 }).entry;
  const c = validateRsvp({ name: "Usman", attending: true, count: 2, at: 3 }).entry;
  assert.equal(b.count, 0);
  assert.deepEqual(headcountTotals([a, b, c]), {
    parties: 3,
    attendingParties: 2,
    declinedParties: 1,
    totalGuests: 6,
  });
  const csv = rsvpCsv([a, b]);
  const lines = csv.split("\r\n");
  assert.equal(lines[0], "Name,Attending,Guests,Note,Recorded");
  assert.match(lines[1], /^Ahmed,Yes,4,"With family, dua",/);
  assert.match(lines[2], /^Fatima,No,0,,/);
  assert.deepEqual(parseRsvpLog("damaged{"), []);
  assert.equal(parseRsvpLog(JSON.stringify([a])).length, 1);
});

test("Urdu/English labels, direction and persistence keys", () => {
  assert.equal(normalizeLang("ur"), "ur");
  assert.equal(normalizeLang("xx"), "en");
  assert.equal(dirForLang("ur"), "rtl");
  assert.equal(dirForLang("en"), "ltr");
  assert.match(labelsFor("ur").tapToOpen, /[\u0600-\u06FF]/);
  assert.equal(labelsFor("ur").forGuest("احمد"), "احمد کے لیے");
  assert.equal(labelsFor("en").forGuest("Ahmed"), "For Ahmed");
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /dir=\{dirForLang\(lang\)\}/);
  assert.match(guest, /localStorage\.setItem\(LANG_KEY/);
});

test("lite mode resolves from stored choice, else reduced motion", () => {
  assert.equal(resolveLite("on", false), true);
  assert.equal(resolveLite("off", true), false);
  assert.equal(resolveLite(null, true), true);
  assert.equal(resolveLite(null, false), false);
  const css = read("src/app/globals.css");
  assert.match(css, /\.lite-mode \.petal/);
  const guest = read("src/components/GuestCard.tsx");
  assert.match(guest, /prefers-reduced-motion/);
  assert.match(guest, /lite-mode/);
});

test("honest RSVP labels in guest and studio UI, no fake sync claim", () => {
  const guest = read("src/components/GuestCard.tsx");
  const studio = read("src/components/StudioEditor.tsx");
  assert.match(labelsFor("en").rsvpDemoNote, /does not reach the host yet/);
  assert.match(studio, /Manual log on this device/);
  assert.match(studio, /do not sync here yet/);
  assert.doesNotMatch(guest + studio, /replies sync|live sync|check-in sync/);
});
