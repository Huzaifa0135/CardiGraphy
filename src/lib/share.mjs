/**
 * CardiGraphy guest share-link codec + guest helpers (Day 3).
 * Traces to specs/003-guest-experience/spec.md.
 *
 * The card data travels inside the link itself (URL hash), because drafts
 * live only on the creator's device until the accounts phase. Uploaded
 * photo/music files cannot travel in a link and are excluded on purpose.
 * Plain .mjs so node tests import the exact code the browser runs.
 */

export const SHARE_VERSION = 1;

const TEXT_FIELDS = [
  "templateId", "category", "type", "title", "subtitle", "wording", "date", "time",
  "venue", "guest", "guestName", "story", "events", "scene", "opening", "layout", "font", "paletteName",
  "accent", "musicChoice", "motif",
];

const BUILT_IN_TUNE_IDS = ["soft-piano", "garden-bells", "happy-day"];
export const OPENING_IDS = ["classic-envelope", "royal-doors", "arch-reveal", "lantern-glow", "balloon-rise", "rose-unfold"];
export const LAYOUT_IDS = ["arch", "royal-frame", "minimal-modern", "photo-hero", "split", "ornate-portrait", "minimal-serif", "simple-list", "photo-full", "business-split"];
export const CATEGORY_IDS = ["moving", "static", "simple", "photo", "business"];
export const MOTIF_IDS = ["botanical","crescent","balloons","lantern","rose","crest","mehndi","pearl","ornate","minimal","eid-crescent","simple-arch","simple-stripe","simple-confetti","photo-arch","photo-story","photo-frame","business-center","business-split","business-menu"];
/** Old links (no category/opening/layout) default to moving + classic envelope + arch. */
function normalizeStyle(card) {
  if (!CATEGORY_IDS.includes(card.category)) card.category = "moving";
  if (!MOTIF_IDS.includes(card.motif)) card.motif = "";
  if (!OPENING_IDS.includes(card.opening)) card.opening = "classic-envelope";
  if (!LAYOUT_IDS.includes(card.layout)) card.layout = "arch";
  return card;
}

/** Keep only shareable fields; uploaded music falls back to Soft Piano. */
export function shareableCard(draft) {
  const card = { v: SHARE_VERSION };
  for (const field of TEXT_FIELDS) {
    card[field] = typeof draft?.[field] === "string" ? draft[field] : "";
  }
  normalizeStyle(card);
  if (!BUILT_IN_TUNE_IDS.includes(card.musicChoice)) {
    card.musicChoice = card.category === "moving" ? "soft-piano" : "";
  }
  return card;
}

function bytesToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(text) {
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function encodeCard(draft) {
  const json = JSON.stringify(shareableCard(draft));
  return bytesToBase64Url(new TextEncoder().encode(json));
}

/** Returns the card, or null for an empty/damaged/foreign link. */
export function decodeCard(encoded) {
  if (!encoded || typeof encoded !== "string") return null;
  try {
    const parsed = JSON.parse(
      new TextDecoder().decode(base64UrlToBytes(encoded.trim())),
    );
    if (!parsed || parsed.v !== SHARE_VERSION) return null;
    if (typeof parsed.title !== "string" || !parsed.title.trim()) return null;
    const card = { v: SHARE_VERSION };
    for (const field of TEXT_FIELDS) {
      card[field] = typeof parsed[field] === "string" ? parsed[field] : "";
    }
    normalizeStyle(card);
    if (!BUILT_IN_TUNE_IDS.includes(card.musicChoice)) {
      card.musicChoice = card.category === "moving" ? "soft-piano" : "";
    }
    return card;
  } catch {
    return null;
  }
}

/** "Name | date | time | venue" per line; extra parts optional. */
export function parseEvents(text) {
  if (!text) return [];
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name = "", date = "", time = "", venue = ""] = line
        .split("|")
        .map((part) => part.trim());
      return { name, date, time, venue };
    })
    .filter((event) => event.name);
}

export function eventDateTime(date, time) {
  if (!date) return null;
  const parsed = new Date(`${date}T${time || "12:00"}:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function countdownParts(target, now = new Date()) {
  if (!target) return null;
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    passed: false,
  };
}

export function mapsUrl(venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
}

function icsEscape(text) {
  return String(text ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function icsStamp(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Add-to-calendar file content; null when the card has no valid date. */
export function buildIcs(card, now = new Date()) {
  const start = eventDateTime(card?.date, card?.time);
  if (!start) return null;
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CardiGraphy//Guest Card//EN",
    "BEGIN:VEVENT",
    `UID:cardigraphy-${start.getTime()}@cardigraphy`,
    `DTSTAMP:${icsStamp(now)}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${icsEscape(card.title)}`,
    `DESCRIPTION:${icsEscape(card.wording)}`,
    card.venue ? `LOCATION:${icsEscape(card.venue)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n");
}
