/**
 * CardiGraphy Day 4 helpers: mistake checker, RSVP/headcount, Urdu/English
 * labels, lite mode. Traces to specs/004-rsvp-qr-urdu/spec.md.
 *
 * Honest model: no backend/accounts yet. Guest RSVP saves only on the
 * guest's phone (labelled demo); the owner headcount is a manual on-device
 * log. Nothing here claims live sync or door check-in.
 * Plain .mjs so node tests import the exact code the browser runs.
 */

export const LANG_KEY = "cardigraphy-lang-v1";
export const LITE_KEY = "cardigraphy-lite-v1";
export const RSVP_LOG_KEY = "cardigraphy-rsvp-log-v1";
export const RSVP_DEMO_KEY = "cardigraphy-rsvp-demo-v1";

export function normalizeLang(value) {
  return value === "ur" ? "ur" : "en";
}

export function dirForLang(lang) {
  return normalizeLang(lang) === "ur" ? "rtl" : "ltr";
}

export const LABELS = {
  en: {
    tapToOpen: "Tap anywhere to open · With music",
    dearGuest: "For our dear guest",
    forGuest: (name) => `For ${name}`,
    oneLink: "One link, no app, no account — tap the envelope.",
    musicPlaying: "Music playing",
    musicPaused: "Music paused",
    muteMusic: "Mute music",
    playMusic: "Play music",
    replay: "Replay opening",
    dragHint: "Drag the card to rotate it in 3D",
    countingDown: "Counting down",
    celebrationBegun: "The celebration has begun",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    ourStory: "Our story",
    functionsEvents: "Functions & events",
    venue: "Venue",
    openMaps: "Open in Maps · Directions",
    addToCalendar: "Add to calendar",
    rsvpTitle: "RSVP",
    rsvpDemoNote:
      "Demo RSVP: this reply is saved only on your phone and does not reach the host yet. Real RSVP comes with CardiGraphy accounts.",
    yourName: "Your name",
    attending: "Will you attend?",
    yesAttending: "Yes, I will attend",
    notAttending: "Sorry, I cannot attend",
    guestCount: "Number of guests (including you)",
    note: "Note / dua (optional)",
    saveRsvp: "Save my reply on this phone",
    rsvpSaved: "Saved on this phone. Please also tell the host directly for now.",
    liteMode: "Lite mode",
    liteOn: "Lite mode on — light animation for slow phones",
    liteOff: "Lite mode off — full animation",
    language: "اردو",
  },
  ur: {
    tapToOpen: "کھولنے کے لیے کہیں بھی دبائیں · موسیقی کے ساتھ",
    dearGuest: "ہمارے پیارے مہمان کے لیے",
    forGuest: (name) => `${name} کے لیے`,
    oneLink: "ایک لنک، نہ ایپ، نہ اکاؤنٹ — لفافہ دبائیں۔",
    musicPlaying: "موسیقی چل رہی ہے",
    musicPaused: "موسیقی رکی ہوئی ہے",
    muteMusic: "موسیقی بند کریں",
    playMusic: "موسیقی چلائیں",
    replay: "دوبارہ کھولیں",
    dragHint: "کارڈ کو گھمانے کے لیے کھینچیں",
    countingDown: "الٹی گنتی",
    celebrationBegun: "تقریب شروع ہو چکی ہے",
    days: "دن",
    hours: "گھنٹے",
    minutes: "منٹ",
    seconds: "سیکنڈ",
    ourStory: "ہماری کہانی",
    functionsEvents: "تقریبات",
    venue: "مقام",
    openMaps: "نقشے میں کھولیں · راستہ",
    addToCalendar: "کیلنڈر میں شامل کریں",
    rsvpTitle: "جواب دیں (RSVP)",
    rsvpDemoNote:
      "یہ آزمائشی جواب ہے: یہ صرف آپ کے فون میں محفوظ ہوتا ہے اور ابھی میزبان تک نہیں پہنچتا۔ اصل RSVP اکاؤنٹس کے ساتھ آئے گا۔",
    yourName: "آپ کا نام",
    attending: "کیا آپ آئیں گے؟",
    yesAttending: "جی ہاں، میں آؤں گا/گی",
    notAttending: "معذرت، میں نہیں آ سکتا/سکتی",
    guestCount: "مہمانوں کی تعداد (آپ سمیت)",
    note: "پیغام / دعا (اختیاری)",
    saveRsvp: "میرا جواب اس فون میں محفوظ کریں",
    rsvpSaved: "اس فون میں محفوظ ہو گیا۔ فی الحال میزبان کو براہِ راست بھی بتا دیں۔",
    liteMode: "ہلکا موڈ",
    liteOn: "ہلکا موڈ آن — سست فون کے لیے ہلکی حرکت",
    liteOff: "ہلکا موڈ آف — مکمل حرکت",
    language: "English",
  },
};

export function labelsFor(lang) {
  return LABELS[normalizeLang(lang)];
}

/** Stored choice wins; otherwise lite defaults on for reduced-motion. */
export function resolveLite(stored, prefersReducedMotion) {
  if (stored === "on") return true;
  if (stored === "off") return false;
  return Boolean(prefersReducedMotion);
}

const PLACEHOLDER_PATTERNS = [
  /lorem/i,
  /your name/i,
  /placeholder/i,
  /\bxxx+\b/i,
  /\btbd\b/i,
  /example\.com/i,
  /sample text/i,
];

/**
 * Mistake checker: warnings only, never blocks. Returns [{code, message}].
 * `now` injectable for tests.
 */
export function checkCard(draft, now = new Date()) {
  const warnings = [];
  const title = String(draft?.title ?? "").trim();
  const venue = String(draft?.venue ?? "").trim();
  const date = String(draft?.date ?? "").trim();
  const wording = String(draft?.wording ?? "");
  const guest = String(draft?.guest ?? "").trim();

  if (!title) {
    warnings.push({ code: "empty-name", message: "Names / title is empty." });
  }
  if (!guest && !String(draft?.guestName ?? "").trim()) {
    warnings.push({
      code: "empty-guest",
      message: "Guest greeting is empty — the envelope will use a general greeting.",
    });
  }
  if (!date) {
    warnings.push({ code: "missing-date", message: "No date is set on the card." });
  } else {
    const when = new Date(`${date}T${draft?.time || "23:59"}:00`);
    if (!Number.isNaN(when.getTime()) && when.getTime() < now.getTime()) {
      warnings.push({
        code: "past-date",
        message: `The card date (${date}) is in the past.`,
      });
    }
  }
  if (!venue) {
    warnings.push({ code: "missing-venue", message: "No venue is set on the card." });
  }
  const haystack = [title, venue, wording, guest].join(" ");
  if (PLACEHOLDER_PATTERNS.some((p) => p.test(haystack))) {
    warnings.push({
      code: "placeholder-text",
      message: "Some text still looks like placeholder/sample text.",
    });
  }
  return warnings;
}

/** QR payload is exactly the personal guest link — scanning opens the card. */
export function qrPayload(personalLink) {
  return String(personalLink ?? "");
}

/** Validate/normalize one RSVP entry; returns {entry} or {error}. */
export function validateRsvp(input) {
  const name = String(input?.name ?? "").trim();
  if (!name) return { error: "Please write your name." };
  const attending = input?.attending === true || input?.attending === "yes";
  let count = Number.parseInt(String(input?.count ?? "1"), 10);
  if (Number.isNaN(count) || count < 1) count = 1;
  if (count > 50) count = 50;
  return {
    entry: {
      id: String(input?.id ?? "") || `rsvp-${Date.now()}`,
      name,
      attending,
      count: attending ? count : 0,
      note: String(input?.note ?? "").trim(),
      at: Number(input?.at) || Date.now(),
    },
  };
}

export function headcountTotals(entries) {
  const list = Array.isArray(entries) ? entries : [];
  const attendingParties = list.filter((e) => e?.attending).length;
  const declinedParties = list.filter((e) => e && !e.attending).length;
  const totalGuests = list.reduce(
    (sum, e) => sum + (e?.attending ? Number(e.count) || 0 : 0),
    0,
  );
  return { parties: list.length, attendingParties, declinedParties, totalGuests };
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function rsvpCsv(entries) {
  const rows = [["Name", "Attending", "Guests", "Note", "Recorded"]];
  for (const e of Array.isArray(entries) ? entries : []) {
    rows.push([
      e?.name ?? "",
      e?.attending ? "Yes" : "No",
      e?.attending ? String(Number(e.count) || 0) : "0",
      e?.note ?? "",
      e?.at ? new Date(e.at).toISOString() : "",
    ]);
  }
  return rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}

/** Parse a stored RSVP log defensively; damaged storage = empty log. */
export function parseRsvpLog(raw) {
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => validateRsvp(item).entry)
      .filter(Boolean);
  } catch {
    return [];
  }
}
