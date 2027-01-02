/**
 * CardiGraphy template catalogue + studio draft model (Day 2).
 * Traces to specs/002-templates-studio/spec.md.
 * CardiGraphy is a platform to create a 3D motion card of any type.
 */

export type CardType =
  | "Wedding"
  | "Birthday"
  | "Eid"
  | "Greeting"
  | "Business / Logo"
  | "Mehndi";

export interface Palette {
  name: string;
  /** Deep colour for headings / envelope body */
  deep: string;
  /** Mid colour for scenes */
  mid: string;
  /** Soft tint for backgrounds */
  soft: string;
  /** Accent (gold family by default) */
  accent: string;
  /** Card paper */
  paper: string;
  /** Rich dark paper: card text must be light for contrast. */
  dark?: boolean;
  /** Main readable text colour on the card paper. */
  ink?: string;
}

export const PALETTES: Palette[] = [
  {
    name: "Sage & Gold",
    deep: "#55663f",
    mid: "#7d8f69",
    soft: "#e7ead9",
    accent: "#b98a2f",
    paper: "#fbf7ec",
  },
  {
    name: "Rose Garden",
    deep: "#7a4453",
    mid: "#b07a8a",
    soft: "#f3e3e6",
    accent: "#b98a2f",
    paper: "#fdf6f0",
  },
  {
    name: "Midnight Gold",
    deep: "#23283d",
    mid: "#3d4566",
    soft: "#e3e5ef",
    accent: "#d9b45b",
    paper: "#fbf7ec",
  },
  {
    name: "Terracotta",
    deep: "#7c3f21",
    mid: "#b26a45",
    soft: "#f2e2d5",
    accent: "#8a6414",
    paper: "#fdf8ef",
  },
  {
    name: "Teal Pearl",
    deep: "#1f4d4a",
    mid: "#3d7a74",
    soft: "#ddeae6",
    accent: "#b98a2f",
    paper: "#fbfaf2",
  },
  {
    name: "Emerald Royal",
    deep: "#063d2e", mid: "#0a6b4f", soft: "#cfe6d8",
    accent: "#d9b45b", paper: "#07382a", dark: true, ink: "#f4ecd9",
  },
  {
    name: "Midnight Sapphire",
    deep: "#0d1b3e", mid: "#1d3a7a", soft: "#d3ddf2",
    accent: "#c9d4ea", paper: "#101f45", dark: true, ink: "#eef2fb",
  },
  {
    name: "Royal Maroon",
    deep: "#4a0e18", mid: "#7a1f2b", soft: "#f0d9d4",
    accent: "#d9b45b", paper: "#500f1c", dark: true, ink: "#f7ead9",
  },
  {
    name: "Plum Velvet",
    deep: "#38122e", mid: "#5e2450", soft: "#ecd9e6",
    accent: "#e3b7d4", paper: "#3d1533", dark: true, ink: "#f6e9f1",
  },
  {
    name: "Teal Jewel",
    deep: "#04333a", mid: "#0b5e66", soft: "#cfe8e6",
    accent: "#e8c97a", paper: "#053a40", dark: true, ink: "#e9f4ec",
  },
  {
    name: "Charcoal Rose Gold",
    deep: "#232022", mid: "#453a3e", soft: "#e8dcd9",
    accent: "#e0a899", paper: "#282224", dark: true, ink: "#f5e9e4",
  },
  {
    name: "Sunset Terracotta",
    deep: "#6e2410", mid: "#b44a22", soft: "#f6ddc8",
    accent: "#f2c063", paper: "#7a2c14", dark: true, ink: "#fdf0dd",
  },
  {
    name: "Ivory Gold",
    deep: "#5c4a1f", mid: "#a8894a", soft: "#f3ead2",
    accent: "#b98a2f", paper: "#fffdf4", ink: "#4a3d22",
  },
  {
    name: "Bright Celebration",
    deep: "#b4234d", mid: "#f06423", soft: "#ffe9c9",
    accent: "#0e9594", paper: "#fffaf0", ink: "#5c1a2e",
  },
  {
    name: "Emerald Ivory",
    deep: "#0b4d33", mid: "#178a5b", soft: "#dff2e4",
    accent: "#c6a15b", paper: "#fffdf2", ink: "#123d2a",
  },
];

export const FONTS = [
  { name: "Playfair Display (elegant serif)", value: "'Playfair Display', Georgia, serif" },
  { name: "Georgia (classic serif)", value: "Georgia, 'Times New Roman', serif" },
  { name: "Script (handwritten feel)", value: "'Segoe Script', 'Brush Script MT', cursive" },
  { name: "Inter (clean modern)", value: "Inter, system-ui, sans-serif" },
] as const;

export const SCENES = [
  "Botanical arch",
  "Golden lanterns",
  "Balloon rise",
  "Rose letter",
  "Monogram seal",
  "Mehndi garden",
  "Petals & light",
] as const;

/** Opening styles the guest sees; user-selectable in Studio/chat. */
export const OPENINGS = [
  { id: "classic-envelope", name: "Classic Envelope", note: "Sealed envelope, flap lifts, card slides out" },
  { id: "royal-doors", name: "Royal Doors", note: "Ornate double doors swing open" },
  { id: "arch-reveal", name: "Arch Reveal", note: "Arch curtains part to reveal the card" },
  { id: "lantern-glow", name: "Lantern Glow", note: "Warm lantern light blooms open" },
  { id: "balloon-rise", name: "Balloon Rise", note: "Balloons lift the card up" },
  { id: "rose-unfold", name: "Rose Unfold", note: "Rose petals unfold around the card" },
] as const;
export type OpeningId = (typeof OPENINGS)[number]["id"];

/** Overall card layouts; user-selectable in Studio/chat. */
export const LAYOUTS = [
  { id: "arch", name: "Arch", note: "Classic arched invitation" },
  { id: "royal-frame", name: "Royal Frame", note: "Ornate rectangular frame" },
  { id: "minimal-modern", name: "Minimal Modern", note: "Clean left-aligned modern card" },
  { id: "photo-hero", name: "Photo Hero", note: "Big hero band on top" },
  { id: "split", name: "Split Panel", note: "Two-panel colour split" },
  { id: "ornate-portrait", name: "Ornate Portrait", note: "Layered borders, corner ornaments, portrait card" },
  { id: "minimal-serif", name: "Minimal Serif", note: "Quiet ivory card, fine rules, elegant type" },
  { id: "simple-list", name: "Simple List", note: "Clean invitation details in a clear list" },
  { id: "photo-full", name: "Photo Full-Bleed", note: "Photo fills the top, words overlap below" },
  { id: "business-split", name: "Business Split", note: "Logo band, services and contact strip" },
] as const;
export type LayoutId = (typeof LAYOUTS)[number]["id"];

export function normalizeOpening(value: string | undefined): OpeningId {
  return (OPENINGS.find((o) => o.id === value)?.id ?? "classic-envelope") as OpeningId;
}
export function normalizeLayout(value: string | undefined): LayoutId {
  return (LAYOUTS.find((l) => l.id === value)?.id ?? "arch") as LayoutId;
}

/** Card categories: moving is the original 3D category, others added 2027-01-03. */
export const CATEGORIES = [
  { id: "moving", name: "Moving Cards", badge: "3D Moving", note: "Sealed envelope opens like a real card, with music and petals." },
  { id: "static", name: "Static Cards", badge: "Static", note: "Elegant flat printable-style card, shown directly — no envelope." },
  { id: "simple", name: "Simple Invitation Cards", badge: "Simple Invitation", note: "Clean, fast WhatsApp-friendly invitation with clear details." },
  { id: "photo", name: "Photo Cards", badge: "Photo", note: "Your photo leads the card in a full-bleed hero design." },
  { id: "business", name: "Business & Logo Cards", badge: "Business", note: "Professional logo, services and contact card for your brand." },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]["id"];
export function normalizeCategory(value: string | undefined): CategoryId {
  return (CATEGORIES.find((c) => c.id === value)?.id ?? "moving") as CategoryId;
}
export function categoryById(id: string | undefined) {
  return CATEGORIES.find((c) => c.id === normalizeCategory(id)) ?? CATEGORIES[0];
}

export const MOTIFS = [
  "botanical","crescent","balloons","lantern","rose","crest","mehndi","pearl",
  "ornate","minimal","eid-crescent","simple-arch","simple-stripe","simple-confetti",
  "photo-arch","photo-story","photo-frame","business-center","business-split","business-menu",
] as const;
export type MotifId = (typeof MOTIFS)[number];
export function normalizeMotif(value: string | undefined, templateId?: string): MotifId {
  const byTemplate = TEMPLATES.find((t) => t.id === templateId)?.motif;
  return ((MOTIFS as readonly string[]).includes(value ?? "") ? value : byTemplate ?? "botanical") as MotifId;
}

export interface CardTemplate {
  id: string;
  name: string;
  type: CardType;
  note: string;
  scene: (typeof SCENES)[number];
  palette: Palette;
  category: CategoryId;
  motif: MotifId;
  opening?: OpeningId;
  layout?: LayoutId;
  defaults: {
    title: string;
    subtitle: string;
    wording: string;
    venue: string;
    date: string;
    time: string;
  };
}

export const TEMPLATES: CardTemplate[] = [
  {
    id: "botanical-arch",
    name: "Botanical Arch 3D",
    type: "Wedding",
    note: "Sealed envelope, arch scene, petals and soft music.",
    category: "moving",
    motif: "botanical",
    scene: "Botanical arch",
    palette: PALETTES[0],
    defaults: {
      title: "Ayesha & Bilal",
      subtitle: "Together with their families",
      wording:
        "Request the honour of your presence as they begin their new life together.",
      venue: "Rose Garden Hall, Bhakkar",
      date: "2027-02-14",
      time: "19:00",
    },
  },
  {
    id: "midnight-nikkah",
    name: "Midnight Nikkah",
    type: "Wedding",
    note: "Deep navy and gold arch with a light sweep opening.",
    category: "moving",
    motif: "crescent",
    scene: "Petals & light",
    palette: PALETTES[6],
    opening: "royal-doors",
    layout: "royal-frame",
    defaults: {
      title: "Fatima & Usman",
      subtitle: "Nikkah ceremony",
      wording:
        "With the blessings of Allah, we invite you to witness our Nikkah.",
      venue: "Pearl Continental Hall",
      date: "2027-02-20",
      time: "18:30",
    },
  },
  {
    id: "balloon-rise",
    name: "Balloon Rise",
    type: "Birthday",
    note: "Balloons lift the card open with a happy tune.",
    category: "moving",
    motif: "balloons",
    scene: "Balloon rise",
    palette: PALETTES[13],
    opening: "balloon-rise",
    layout: "minimal-modern",
    defaults: {
      title: "Zainab turns 10!",
      subtitle: "Birthday celebration",
      wording: "Join us for cake, games and lots of laughter.",
      venue: "Home garden, Model Town",
      date: "2027-03-06",
      time: "16:00",
    },
  },
  {
    id: "golden-lantern",
    name: "Golden Lantern",
    type: "Eid",
    note: "Lantern glow opening with Urdu and English wording.",
    category: "moving",
    motif: "lantern",
    scene: "Golden lanterns",
    palette: PALETTES[9],
    opening: "lantern-glow",
    layout: "arch",
    defaults: {
      title: "Eid Mubarak",
      subtitle: "With love from our family",
      wording:
        "May Allah bless you and your family with health, peace and happiness.",
      venue: "Family home, Bhakkar",
      date: "2027-03-20",
      time: "19:30",
    },
  },
  {
    id: "rose-letter",
    name: "Rose Letter",
    type: "Greeting",
    note: "A folded letter that unfolds like real paper.",
    category: "moving",
    motif: "rose",
    scene: "Rose letter",
    palette: PALETTES[1],
    opening: "rose-unfold",
    layout: "split",
    defaults: {
      title: "Thank You",
      subtitle: "For being there",
      wording:
        "Some people make the world special just by being in it. Thank you.",
      venue: "Rose Garden Hall, Bhakkar",
      date: "2027-02-28",
      time: "17:00",
    },
  },
  {
    id: "monogram-card",
    name: "Monogram Card",
    type: "Business / Logo",
    note: "Your logo, QR opening the card link, clean motion.",
    category: "moving",
    motif: "crest",
    scene: "Monogram seal",
    palette: PALETTES[10],
    opening: "arch-reveal",
    layout: "minimal-modern",
    defaults: {
      title: "Your Business Name",
      subtitle: "Quality you can trust",
      wording: "Tap to see our services, location and contact details.",
      venue: "Main Bazaar Road",
      date: "2027-03-01",
      time: "10:00",
    },
  },
  {
    id: "mehndi-garden",
    name: "Mehndi Garden",
    type: "Mehndi",
    note: "Colourful garden scene for Mehndi and Dholki nights.",
    category: "moving",
    motif: "mehndi",
    scene: "Mehndi garden",
    palette: PALETTES[11],
    opening: "arch-reveal",
    layout: "photo-hero",
    defaults: {
      title: "Mehndi of Ayesha",
      subtitle: "Dholki & Mehndi night",
      wording: "Colours, dholki songs and henna — come ready to celebrate!",
      venue: "Family home lawn",
      date: "2027-02-12",
      time: "18:00",
    },
  },
  {
    id: "teal-walima",
    name: "Teal Pearl Walima",
    type: "Wedding",
    note: "Calm teal arch, pearl light, elegant serif wording.",
    category: "moving",
    motif: "pearl",
    scene: "Botanical arch",
    palette: PALETTES[4],
    opening: "royal-doors",
    layout: "royal-frame",
    defaults: {
      title: "Hira & Ahmed",
      subtitle: "Walima reception",
      wording: "We would be honoured by your presence at our Walima.",
      venue: "Crystal Marquee",
      date: "2027-02-21",
      time: "19:00",
    },
  },
  {
    id: "royal-ornate-portrait",
    name: "Royal Ornate Portrait",
    type: "Wedding",
    note: "Static portrait card with layered gold borders and corner ornaments.",
    category: "static",
    motif: "ornate",
    scene: "Botanical arch",
    palette: PALETTES[5],
    layout: "ornate-portrait",
    defaults: { title: "Ayesha & Bilal", subtitle: "Wedding Invitation", wording: "Together with their families, request the honour of your presence.", venue: "Rose Garden Hall, Bhakkar", date: "2027-02-14", time: "19:00" },
  },
  {
    id: "ivory-minimal-serif",
    name: "Ivory Minimal Serif",
    type: "Greeting",
    note: "Quiet static ivory card, fine rules and elegant serif type.",
    category: "static",
    motif: "minimal",
    scene: "Rose letter",
    palette: PALETTES[12],
    layout: "minimal-serif",
    defaults: { title: "With Gratitude", subtitle: "A note of thanks", wording: "For your love, duas and presence on our special day — thank you.", venue: "Rose Garden Hall, Bhakkar", date: "2027-02-28", time: "17:00" },
  },
  {
    id: "midnight-static-eid",
    name: "Midnight Static Eid",
    type: "Eid",
    note: "Rich sapphire static Eid card with ornate frame, no animation.",
    category: "static",
    motif: "eid-crescent",
    scene: "Golden lanterns",
    palette: PALETTES[6],
    layout: "ornate-portrait",
    defaults: { title: "Eid Mubarak", subtitle: "With love from our family", wording: "May Allah bless you with health, peace and happiness.", venue: "Family home, Bhakkar", date: "2027-03-20", time: "19:30" },
  },
  {
    id: "simple-nikkah-invite",
    name: "Simple Nikkah Invitation",
    type: "Wedding",
    note: "Clean invitation page: names, date, venue, map and RSVP — fast on WhatsApp.",
    category: "simple",
    motif: "simple-arch",
    scene: "Botanical arch",
    palette: PALETTES[14],
    layout: "simple-list",
    defaults: { title: "Fatima & Usman", subtitle: "Nikkah Ceremony", wording: "With the blessings of Allah, we invite you to our Nikkah.", venue: "Pearl Continental Hall", date: "2027-02-20", time: "18:30" },
  },
  {
    id: "simple-walima-invite",
    name: "Simple Walima Invitation",
    type: "Wedding",
    note: "Minimal teal invitation with clear details list and countdown.",
    category: "simple",
    motif: "simple-stripe",
    scene: "Petals & light",
    palette: PALETTES[4],
    layout: "simple-list",
    defaults: { title: "Hira & Ahmed", subtitle: "Walima Reception", wording: "We would be honoured by your presence at our Walima.", venue: "Crystal Marquee", date: "2027-02-21", time: "19:00" },
  },
  {
    id: "simple-birthday-invite",
    name: "Simple Birthday Invitation",
    type: "Birthday",
    note: "Bright, simple birthday invitation guests can read in seconds.",
    category: "simple",
    motif: "simple-confetti",
    scene: "Balloon rise",
    palette: PALETTES[13],
    layout: "simple-list",
    defaults: { title: "Zainab turns 10!", subtitle: "Birthday Celebration", wording: "Join us for cake, games and lots of laughter.", venue: "Home garden, Model Town", date: "2027-03-06", time: "16:00" },
  },
  {
    id: "photo-wedding-hero",
    name: "Photo Wedding Hero",
    type: "Wedding",
    note: "Couple photo fills the top, names overlap in an elegant panel.",
    category: "photo",
    motif: "photo-arch",
    scene: "Botanical arch",
    palette: PALETTES[1],
    layout: "photo-full",
    defaults: { title: "Ayesha & Bilal", subtitle: "Our Wedding Day", wording: "Two hearts, one beautiful beginning. Join us to celebrate.", venue: "Rose Garden Hall, Bhakkar", date: "2027-02-14", time: "19:00" },
  },
  {
    id: "photo-birthday-story",
    name: "Photo Birthday Story",
    type: "Birthday",
    note: "Full-bleed photo birthday card with bold celebration panel.",
    category: "photo",
    motif: "photo-story",
    scene: "Balloon rise",
    palette: PALETTES[11],
    layout: "photo-full",
    defaults: { title: "Happy Birthday Zainab!", subtitle: "A day to celebrate", wording: "Cake, colours and everyone she loves — come join the party.", venue: "Home garden, Model Town", date: "2027-03-06", time: "16:00" },
  },
  {
    id: "photo-eid-family",
    name: "Photo Eid Family",
    type: "Eid",
    note: "Family photo hero with jewel-teal Eid greeting panel.",
    category: "photo",
    motif: "photo-frame",
    scene: "Golden lanterns",
    palette: PALETTES[9],
    layout: "photo-full",
    defaults: { title: "Eid Mubarak", subtitle: "From our family to yours", wording: "Wishing you a blessed Eid filled with love and laughter.", venue: "Family home, Bhakkar", date: "2027-03-20", time: "19:30" },
  },
  {
    id: "business-logo-pro",
    name: "Logo Monogram Pro",
    type: "Business / Logo",
    note: "Charcoal and rose-gold business card: logo band, services, contact strip.",
    category: "business",
    motif: "business-center",
    scene: "Monogram seal",
    palette: PALETTES[10],
    layout: "business-split",
    defaults: { title: "Your Business Name", subtitle: "Quality you can trust", wording: "Our services, location and contact details — all in one link.", venue: "Main Bazaar Road", date: "2027-03-01", time: "10:00" },
  },
  {
    id: "business-salon-clinic",
    name: "Salon & Clinic Card",
    type: "Business / Logo",
    note: "Clean split business card for salons, clinics and institutes.",
    category: "business",
    motif: "business-split",
    scene: "Monogram seal",
    palette: PALETTES[4],
    layout: "business-split",
    defaults: { title: "Glow Salon & Clinic", subtitle: "Beauty · Care · Confidence", wording: "Book your visit, see our services and find us on the map.", venue: "Main Bazaar Road, Bhakkar", date: "2027-03-02", time: "11:00" },
  },
  {
    id: "business-restaurant-gold",
    name: "Restaurant Gold Card",
    type: "Business / Logo",
    note: "Rich maroon and gold restaurant card with menu-style wording.",
    category: "business",
    motif: "business-menu",
    scene: "Golden lanterns",
    palette: PALETTES[7],
    layout: "business-split",
    defaults: { title: "Royal Dastarkhwan", subtitle: "Taste of tradition", wording: "Family dining, BBQ and desi specials. Visit us or order today.", venue: "College Road, Bhakkar", date: "2027-03-03", time: "19:00" },
  },
];

export const CARD_TYPES: ("All" | CardType)[] = [
  "All",
  "Wedding",
  "Birthday",
  "Eid",
  "Greeting",
  "Business / Logo",
  "Mehndi",
];

/** Built-in soft tunes: generated note sequences, no audio file needed. */
export interface BuiltInTune {
  id: string;
  name: string;
  note: string;
  notes: number[];
  intervalMs: number;
}

export const BUILT_IN_TUNES: BuiltInTune[] = [
  {
    id: "soft-piano",
    name: "Soft Piano",
    note: "Gentle C-major arpeggio, calm and elegant.",
    notes: [261.63, 329.63, 392.0, 587.33, 523.25, 392.0],
    intervalMs: 950,
  },
  {
    id: "garden-bells",
    name: "Garden Bells",
    note: "Light bell-like notes for Eid and greetings.",
    notes: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33],
    intervalMs: 800,
  },
  {
    id: "happy-day",
    name: "Happy Day",
    note: "Brighter, playful tune for birthdays.",
    notes: [392.0, 523.25, 659.25, 523.25, 587.33, 783.99],
    intervalMs: 650,
  },
];

export interface CardDraft {
  id: string;
  name: string;
  templateId: string;
  category: CategoryId;
  type: CardType;
  title: string;
  subtitle: string;
  wording: string;
  date: string;
  time: string;
  venue: string;
  guest: string;
  /** personal guest name for the personal link / QR pass (Day 4) */
  guestName: string;
  /** guest page story text (Day 3) */
  story: string;
  /** one function per line: Name | date | time | venue (Day 3) */
  events: string;
  scene: string;
  motif: MotifId;
  opening: OpeningId;
  layout: LayoutId;
  font: string;
  paletteName: string;
  accent: string;
  /** data URL when a photo is added, else "" */
  photo: string;
  /** built-in tune id, "upload", or "" for none */
  musicChoice: string;
  /** uploaded file name (file itself stays on the creator's device) */
  musicFileName: string;
  updatedAt: number;
}

export function draftFromTemplate(template: CardTemplate): CardDraft {
  return {
    id: "",
    name: `${template.name} draft`,
    templateId: template.id,
    category: template.category,
    type: template.type,
    title: template.defaults.title,
    subtitle: template.defaults.subtitle,
    wording: template.defaults.wording,
    date: template.defaults.date,
    time: template.defaults.time,
    venue: template.defaults.venue,
    guest: "Dear Guest",
    guestName: "",
    story: "",
    events: "",
    scene: template.scene,
    motif: template.motif,
    opening: template.opening ?? "classic-envelope",
    layout: template.layout ?? "arch",
    font: FONTS[0].value,
    paletteName: template.palette.name,
    accent: template.palette.accent,
    photo: "",
    musicChoice: template.category === "moving" ? "soft-piano" : "",
    musicFileName: "",
    updatedAt: Date.now(),
  };
}

export function paletteByName(name: string): Palette {
  return PALETTES.find((p) => p.name === name) ?? PALETTES[0];
}

export const DRAFTS_KEY = "cardigraphy-drafts-v1";
export const LAST_DRAFT_KEY = "cardigraphy-last-draft-v1";
