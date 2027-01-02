/**
 * CardiGraphy Day 5 — Smart Prompt builder, variations, token wallet, plans.
 * Traces to specs/005-ai-tokens-plans/spec.md.
 *
 * Honest scope: this is NOT real AI generation. parsePrompt reads keywords
 * (English + Roman Urdu) and fills an approved template; real AI arrives
 * when huzaifa chooses an AI service/key. The wallet is an on-device demo
 * wallet (no payments/accounts yet) and plan prices are draft/test prices.
 * Plain .mjs so node tests import the exact code the browser runs.
 */

export const WALLET_KEY = "cardigraphy-wallet-v1";
export const FREE_TOKENS = 30;

export const TOKEN_COSTS = {
  smartPrompt: 10,
  variations: 5,
  premiumPublish: 20,
};

/** Draft/test prices proposed 27 Dec 2026 — final prices are huzaifa's call. */
export const PLANS = [
  {
    id: "free",
    name: "Free",
    priceRs: 0,
    tokens: FREE_TOKENS,
    period: "to start",
    note: "Create, edit and preview cards with basic templates and free tokens.",
    draft: false,
  },
  {
    id: "weekly",
    name: "Weekly",
    priceRs: 299,
    tokens: 100,
    period: "per week",
    note: "For one event: a wedding, birthday or Eid card done properly.",
    draft: true,
  },
  {
    id: "monthly",
    name: "Monthly",
    priceRs: 799,
    tokens: 400,
    period: "per month",
    note: "For designers and families making cards every week.",
    draft: true,
  },
  {
    id: "yearly",
    name: "Yearly",
    priceRs: 4999,
    tokens: 6000,
    period: "per year",
    note: "For shops and businesses sending cards all year.",
    draft: true,
  },
];

/* ---------------- Token wallet (on-device demo) ---------------- */

export function createWallet(at = Date.now()) {
  return {
    balance: FREE_TOKENS,
    plan: "Free",
    ledger: [{ label: "Free starter tokens", delta: FREE_TOKENS, at }],
  };
}

/** Parse a persisted wallet; anything damaged falls back to a fresh one. */
export function parseWallet(raw, at = Date.now()) {
  try {
    const w = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!w || typeof w.balance !== "number" || !Array.isArray(w.ledger)) {
      return createWallet(at);
    }
    return {
      balance: Math.max(0, Math.floor(w.balance)),
      plan: typeof w.plan === "string" ? w.plan : "Free",
      ledger: w.ledger.filter(
        (e) => e && typeof e.label === "string" && typeof e.delta === "number",
      ),
    };
  } catch {
    return createWallet(at);
  }
}

/** Spend tokens. Refuses (balance unchanged) when the balance is too low. */
export function spendTokens(wallet, cost, label, at = Date.now()) {
  if (cost <= 0) return { ok: true, wallet, message: "" };
  if (wallet.balance < cost) {
    return {
      ok: false,
      wallet,
      message: `You need ${cost} tokens but your wallet has ${wallet.balance}. See token plans to add more.`,
    };
  }
  return {
    ok: true,
    wallet: {
      ...wallet,
      balance: wallet.balance - cost,
      ledger: [{ label, delta: -cost, at }, ...wallet.ledger],
    },
    message: "",
  };
}

/** Demo grant for a plan — no payment exists yet, UI must say so. */
export function grantPlan(wallet, planId, at = Date.now()) {
  const plan = PLANS.find((p) => p.id === planId);
  if (!plan || plan.id === "free") return { ok: false, wallet, plan: null };
  return {
    ok: true,
    plan,
    wallet: {
      balance: wallet.balance + plan.tokens,
      plan: plan.name,
      ledger: [
        { label: `${plan.name} plan demo tokens (no payment taken)`, delta: plan.tokens, at },
        ...wallet.ledger,
      ],
    },
  };
}

/* ---------------- Smart Prompt builder (keyword parser, not AI) -------- */

const TYPE_RULES = [
  {
    type: "Mehndi",
    templateId: "mehndi-garden",
    words: ["mehndi", "dholki", "henna"],
    subtitle: "Dholki & Mehndi night",
    wording: "Colours, dholki songs and henna — come ready to celebrate!",
  },
  {
    type: "Eid",
    templateId: "golden-lantern",
    words: ["eid", "ramadan", "ramzan", "iftar"],
    subtitle: "With love from our family",
    wording: "May Allah bless you and your family with health, peace and happiness.",
  },
  {
    type: "Birthday",
    templateId: "balloon-rise",
    words: ["birthday", "salgirah", "turns", "cake party"],
    subtitle: "Birthday celebration",
    wording: "Join us for cake, games and lots of laughter.",
  },
  {
    type: "Business / Logo",
    templateId: "monogram-card",
    words: ["business", "logo", "shop", "dukaan", "store", "salon", "clinic", "restaurant", "brand"],
    subtitle: "Quality you can trust",
    wording: "Tap to see our services, location and contact details.",
  },
  {
    type: "Wedding",
    templateId: "botanical-arch",
    words: ["wedding", "shaadi", "shadi", "nikkah", "walima", "baraat", "marriage", "engagement", "mangni"],
    subtitle: "Together with their families",
    wording: "Request the honour of your presence as they begin their new life together.",
  },
  {
    type: "Greeting",
    templateId: "rose-letter",
    words: ["thank", "greeting", "congratulations", "mubarak ho", "welcome", "sorry", "get well"],
    subtitle: "With warm wishes",
    wording: "Sending you warm wishes on this special day.",
  },
];

const PALETTE_HINTS = [
  ["Emerald Royal", ["emerald", "deep green", "royal green", "sabz"]],
  ["Midnight Sapphire", ["sapphire", "midnight blue", "royal blue"]],
  ["Royal Maroon", ["maroon", "burgundy", "wine red", "gehra lal"]],
  ["Plum Velvet", ["plum", "purple", "violet", "jamni"]],
  ["Teal Jewel", ["teal jewel", "jewel teal", "dark teal"]],
  ["Charcoal Rose Gold", ["charcoal", "rose gold", "black card", "kala"]],
  ["Sunset Terracotta", ["sunset", "burnt orange"]],
  ["Rose Garden", ["rose colour", "rose color", "pink", "gulabi"]],
  ["Midnight Gold", ["midnight", "navy", "dark blue", "black and gold"]],
  ["Teal Pearl", ["teal", "turquoise", "sea green"]],
  ["Terracotta", ["terracotta", "orange", "rust", "mehndi colour", "mehndi color"]],
  ["Sage & Gold", ["sage", "green and gold", "green", "gold"]],
];

const OPENING_HINTS = [
  ["royal-doors", ["royal doors", "double doors", "doors opening", "darwaza", "doors"]],
  ["arch-reveal", ["arch reveal", "curtain", "arch opening", "parda"]],
  ["lantern-glow", ["lantern opening", "lantern glow", "fanoos opening"]],
  ["balloon-rise", ["balloon opening", "balloons lift", "balloon rise opening"]],
  ["rose-unfold", ["rose unfold", "petals unfold", "flower opening", "gulab"]],
  ["classic-envelope", ["classic envelope", "envelope opening", "lifafa"]],
];

const CATEGORY_HINTS = [
  ["simple", ["simple invitation", "simple invite", "sada dawat", "clean invitation", "whatsapp invitation"]],
  ["static", ["static card", "static", "printable", "flat card", "no animation", "bina animation"]],
  ["photo", ["photo card", "photo invitation", "tasveer wala", "with our photo", "family photo"]],
  ["business", ["business card", "logo card", "visiting card", "dukaan ka card", "shop card"]],
  ["moving", ["moving card", "3d card", "animated card", "envelope card", "lifafa wala"]],
];

const LAYOUT_HINTS = [
  ["ornate-portrait", ["ornate portrait", "ornate border", "portrait card", "layered border"]],
  ["minimal-serif", ["minimal serif", "ivory card", "quiet card"]],
  ["simple-list", ["simple list", "details list"]],
  ["photo-full", ["full bleed photo", "photo full", "full photo"]],
  ["business-split", ["business split", "logo band"]],
  ["royal-frame", ["royal frame", "ornate frame", "frame layout", "rectangular"]],
  ["minimal-modern", ["minimal", "modern layout", "clean layout", "simple layout"]],
  ["photo-hero", ["photo hero", "photo layout", "big photo", "photo on top"]],
  ["split", ["split layout", "two panel", "two-panel", "split panel"]],
  ["arch", ["arch layout", "arched card"]],
];

const SCENE_HINTS = [
  ["Golden lanterns", ["lantern", "fanoos"]],
  ["Balloon rise", ["balloon"]],
  ["Rose letter", ["rose letter", "letter"]],
  ["Monogram seal", ["monogram", "logo seal"]],
  ["Mehndi garden", ["mehndi garden"]],
  ["Petals & light", ["petals", "light sweep"]],
  ["Botanical arch", ["arch", "botanical"]],
];

const MUSIC_HINTS = [
  ["garden-bells", ["bells", "bell"]],
  ["happy-day", ["happy tune", "fun music", "playful"]],
  ["soft-piano", ["piano", "soft music", "slow music"]],
];

const MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9,
  oct: 10, nov: 11, dec: 12,
};

function pad(n) {
  return String(n).padStart(2, "0");
}

function extractDate(text) {
  const named = text.match(
    /\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\s+(\d{4})\b/i,
  );
  if (named) {
    return `${named[3]}-${pad(MONTHS[named[2].toLowerCase()])}-${pad(Number(named[1]))}`;
  }
  const namedUs = text.match(
    /\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/i,
  );
  if (namedUs) {
    return `${namedUs[3]}-${pad(MONTHS[namedUs[1].toLowerCase()])}-${pad(Number(namedUs[2]))}`;
  }
  const numeric = text.match(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{4})\b/);
  if (numeric) {
    // Pakistan writes day/month/year.
    return `${numeric[3]}-${pad(Number(numeric[2]))}-${pad(Number(numeric[1]))}`;
  }
  return "";
}

function extractTime(text) {
  const m = text.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  if (!m) return "";
  let hour = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") hour += 12;
  return `${pad(hour)}:${m[2] ?? "00"}`;
}

function extractVenue(text) {
  const m = text.match(
    /\b(?:venue is|venue:|at the|at)\s+([A-Z][A-Za-z' ]*(?:Hall|Marquee|Hotel|Lawn|Garden|Restaurant|Club|House))\b/,
  );
  return m ? m[1].trim() : "";
}

function extractNames(text, type) {
  const pair =
    text.match(/\bfor\s+([A-Z][a-zA-Z'-]+)\s+(?:and|&|aur)\s+([A-Z][a-zA-Z'-]+)/) ||
    text.match(/\b([A-Z][a-zA-Z'-]+)\s+(?:and|&|aur)\s+([A-Z][a-zA-Z'-]+)(?:'s)?\s+(?:wedding|shaadi|shadi|nikkah|walima|mehndi|ki\s+shaadi|ki\s+shadi)/i) ||
    text.match(/\b([A-Z][a-zA-Z'-]+)\s+aur\s+([A-Z][a-zA-Z'-]+)\s+ki\s+(?:shaadi|shadi|mehndi)/i);
  if (pair) return `${pair[1]} & ${pair[2]}`;
  const turns = text.match(/\b([A-Z][a-zA-Z'-]+)\s+turns\s+(\d{1,3})\b/);
  if (turns) return `${turns[1]} turns ${turns[2]}!`;
  if (type === "Birthday") {
    const single =
      text.match(/\bfor\s+([A-Z][a-zA-Z'-]+)/) ||
      text.match(/\b([A-Z][a-zA-Z'-]+)\s+ki\s+salgirah/i) ||
      text.match(/\b(?:beti|beta|daughter|son)\s+([A-Z][a-zA-Z'-]+)/i);
    if (single) return `Happy Birthday ${single[1]}!`;
  }
  if (type === "Mehndi") {
    const single = text.match(/\b(?:mehndi of|for)\s+([A-Z][a-zA-Z'-]+)/i);
    if (single) return `Mehndi of ${single[1]}`;
  }
  if (type === "Eid") return "Eid Mubarak";
  if (type === "Greeting" && /thank/i.test(text)) return "Thank You";
  return "";
}

/**
 * Read a prompt and return editable card fields + what was understood.
 * Never throws; an unmatched prompt still returns a greeting card draft
 * with an honest note instead of pretending it understood.
 */
export function parsePrompt(prompt) {
  const text = typeof prompt === "string" ? prompt.trim() : "";
  const lower = ` ${text.toLowerCase()} `;
  const understood = [];

  const rule =
    TYPE_RULES.find((r) => r.words.some((w) => lower.includes(w))) ?? null;
  const type = rule?.type ?? "Greeting";
  if (rule) understood.push(`Card type: ${type}`);
  else understood.push("Card type not detected — started with a greeting card you can change");

  const title = extractNames(text, type);
  if (title) understood.push(`Title: ${title}`);

  const date = extractDate(text);
  if (date) understood.push(`Date: ${date}`);
  const time = extractTime(text);
  if (time) understood.push(`Time: ${time}`);
  const venue = extractVenue(text);
  if (venue) understood.push(`Venue: ${venue}`);

  const palette = PALETTE_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (palette) understood.push(`Colours: ${palette[0]}`);
  const scene = SCENE_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (scene) understood.push(`Scene: ${scene[0]}`);
  const music = MUSIC_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (music) understood.push("Music choice noted");
  const category = CATEGORY_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (category) understood.push(`Card category: ${category[0]}`);
  const opening = OPENING_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (opening) understood.push(`Opening style: ${opening[0]}`);
  const layout = LAYOUT_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (layout) understood.push(`Card layout: ${layout[0]}`);

  return {
    type,
    templateId: rule?.templateId ?? "rose-letter",
    title: title || (type === "Eid" ? "Eid Mubarak" : "Your Special Day"),
    subtitle: rule?.subtitle ?? "With warm wishes",
    wording: rule?.wording ?? "Sending you warm wishes on this special day.",
    date,
    time,
    venue,
    paletteName: palette?.[0] ?? "",
    category: category?.[0] ?? "",
    opening: opening?.[0] ?? "",
    layout: layout?.[0] ?? "",
    scene: scene?.[0] ?? "",
    musicChoice: music?.[0] ?? "",
    understood,
    detectedType: Boolean(rule),
  };
}

/* ---------------- Design variations ---------------- */

/**
 * Four distinct design variations from the approved catalogues.
 * `offset` shifts the set so a new set differs from the previous one.
 * Variations only carry palette/scene/font — never the user's words.
 */
export function makeVariations(catalog, offset = 0) {
  const { palettes, scenes, fonts } = catalog;
  const pick = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length];
  return [0, 1, 2, 3].map((i) => {
    const paletteName = pick(palettes, offset + i);
    return {
      name: `${paletteName} look`,
      paletteName,
      scene: pick(scenes, offset + i * 2),
      font: pick(fonts, offset + i),
    };
  });
}

/* ---------------- Chat follow-up refinement ---------------- */

const FONT_HINTS = [
  ["'Segoe Script', 'Brush Script MT', cursive", ["script font", "handwritten", "calligraphy font"]],
  ["Inter, system-ui, sans-serif", ["modern font", "clean font", "sans"]],
  ["Georgia, 'Times New Roman', serif", ["classic font", "georgia"]],
  ["'Playfair Display', Georgia, serif", ["elegant font", "playfair", "serif font"]],
];

/**
 * Read a follow-up chat message and return a patch for the current card.
 * Only fields the user actually mentioned are patched; everything else on
 * the card is left untouched. Pure + testable, same engine as parsePrompt.
 */
export function refinePrompt(prompt) {
  const text = typeof prompt === "string" ? prompt.trim() : "";
  const lower = ` ${text.toLowerCase()} `;
  const patch = {};
  const understood = [];

  const palette = PALETTE_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (palette) {
    patch.paletteName = palette[0];
    understood.push(`Colours changed to ${palette[0]}`);
  }
  const scene = SCENE_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (scene) {
    patch.scene = scene[0];
    understood.push(`Scene changed to ${scene[0]}`);
  }
  const music = MUSIC_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (music) {
    patch.musicChoice = music[0];
    understood.push("Music changed");
  }
  const category = CATEGORY_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (category) {
    patch.category = category[0];
    understood.push(`Card category changed to ${category[0]}`);
  }
  const opening = OPENING_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (opening) {
    patch.opening = opening[0];
    understood.push(`Opening style changed to ${opening[0]}`);
  }
  const layout = LAYOUT_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (layout) {
    patch.layout = layout[0];
    understood.push(`Card layout changed to ${layout[0]}`);
  }
  const font = FONT_HINTS.find(([, words]) =>
    words.some((w) => lower.includes(w)),
  );
  if (font) {
    patch.font = font[0];
    understood.push("Font changed");
  }

  const date = extractDate(text);
  if (date) {
    patch.date = date;
    understood.push(`Date changed to ${date}`);
  }
  const time = extractTime(text);
  if (time) {
    patch.time = time;
    understood.push(`Time changed to ${time}`);
  }
  const venue =
    extractVenue(text) ||
    (text.match(/\bvenue\s*(?:is|:|to)?\s+([A-Z][A-Za-z' ,-]{2,60})/)?.[1] ?? "")
      .replace(/\s+(please|plz)$/i, "")
      .trim();
  if (venue) {
    patch.venue = venue;
    understood.push(`Venue changed to ${venue}`);
  }

  const wording = text.match(/\b(?:wording|message|text)\s*(?:is|:|to)\s+"?([^"]{3,200})"?$/i);
  if (wording) {
    patch.wording = wording[1].trim();
    understood.push("Wording updated");
  }

  const explicitTitle = text.match(
    /\b(?:change (?:the )?(?:name|title)|name|title)\s*(?:is|:|to)\s+([A-Z][A-Za-z'& -]{1,60})/,
  );
  const rule = TYPE_RULES.find((r) => r.words.some((w) => lower.includes(w)));
  const title =
    (explicitTitle
      ? explicitTitle[1].trim().replace(/\s+(?:and|aur)\s+/i, " & ")
      : "") ||
    extractNames(text, rule?.type ?? "Greeting");
  if (title) {
    patch.title = title;
    understood.push(`Title changed to ${title}`);
  }

  // Only switch card type when the user clearly asks to convert it, so a
  // follow-up like "add lanterns" never rebuilds the whole card.
  if (rule && /\b(make it|change it to|convert|turn it into|instead)\b/i.test(text)) {
    patch.type = rule.type;
    patch.templateId = rule.templateId;
    patch.subtitle = rule.subtitle;
    if (!patch.wording) patch.wording = rule.wording;
    understood.push(`Card type changed to ${rule.type}`);
  }

  return { patch, understood, changed: understood.length > 0 };
}
