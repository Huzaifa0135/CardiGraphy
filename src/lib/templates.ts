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
] as const;
export type LayoutId = (typeof LAYOUTS)[number]["id"];

export function normalizeOpening(value: string | undefined): OpeningId {
  return (OPENINGS.find((o) => o.id === value)?.id ?? "classic-envelope") as OpeningId;
}
export function normalizeLayout(value: string | undefined): LayoutId {
  return (LAYOUTS.find((l) => l.id === value)?.id ?? "arch") as LayoutId;
}

export interface CardTemplate {
  id: string;
  name: string;
  type: CardType;
  note: string;
  scene: (typeof SCENES)[number];
  palette: Palette;
  opening?: OpeningId;
  layout?: LayoutId;
  defaults: {
    title: string;
    subtitle: string;
    wording: string;
    venue: string;
  };
}

export const TEMPLATES: CardTemplate[] = [
  {
    id: "botanical-arch",
    name: "Botanical Arch 3D",
    type: "Wedding",
    note: "Sealed envelope, arch scene, petals and soft music.",
    scene: "Botanical arch",
    palette: PALETTES[0],
    defaults: {
      title: "Ayesha & Bilal",
      subtitle: "Together with their families",
      wording:
        "Request the honour of your presence as they begin their new life together.",
      venue: "Rose Garden Hall, Bhakkar",
    },
  },
  {
    id: "midnight-nikkah",
    name: "Midnight Nikkah",
    type: "Wedding",
    note: "Deep navy and gold arch with a light sweep opening.",
    scene: "Petals & light",
    palette: PALETTES[2],
    opening: "royal-doors",
    layout: "royal-frame",
    defaults: {
      title: "Fatima & Usman",
      subtitle: "Nikkah ceremony",
      wording:
        "With the blessings of Allah, we invite you to witness our Nikkah.",
      venue: "Pearl Continental Hall",
    },
  },
  {
    id: "balloon-rise",
    name: "Balloon Rise",
    type: "Birthday",
    note: "Balloons lift the card open with a happy tune.",
    scene: "Balloon rise",
    palette: PALETTES[1],
    opening: "balloon-rise",
    layout: "minimal-modern",
    defaults: {
      title: "Zainab turns 10!",
      subtitle: "Birthday celebration",
      wording: "Join us for cake, games and lots of laughter.",
      venue: "Home garden, Model Town",
    },
  },
  {
    id: "golden-lantern",
    name: "Golden Lantern",
    type: "Eid",
    note: "Lantern glow opening with Urdu and English wording.",
    scene: "Golden lanterns",
    palette: PALETTES[0],
    opening: "lantern-glow",
    layout: "arch",
    defaults: {
      title: "Eid Mubarak",
      subtitle: "With love from our family",
      wording:
        "May Allah bless you and your family with health, peace and happiness.",
      venue: "",
    },
  },
  {
    id: "rose-letter",
    name: "Rose Letter",
    type: "Greeting",
    note: "A folded letter that unfolds like real paper.",
    scene: "Rose letter",
    palette: PALETTES[1],
    opening: "rose-unfold",
    layout: "split",
    defaults: {
      title: "Thank You",
      subtitle: "For being there",
      wording:
        "Some people make the world special just by being in it. Thank you.",
      venue: "",
    },
  },
  {
    id: "monogram-card",
    name: "Monogram Card",
    type: "Business / Logo",
    note: "Your logo, QR opening the card link, clean motion.",
    scene: "Monogram seal",
    palette: PALETTES[4],
    opening: "arch-reveal",
    layout: "minimal-modern",
    defaults: {
      title: "Your Business Name",
      subtitle: "Quality you can trust",
      wording: "Tap to see our services, location and contact details.",
      venue: "Main Bazaar Road",
    },
  },
  {
    id: "mehndi-garden",
    name: "Mehndi Garden",
    type: "Mehndi",
    note: "Colourful garden scene for Mehndi and Dholki nights.",
    scene: "Mehndi garden",
    palette: PALETTES[3],
    opening: "arch-reveal",
    layout: "photo-hero",
    defaults: {
      title: "Mehndi of Ayesha",
      subtitle: "Dholki & Mehndi night",
      wording: "Colours, dholki songs and henna — come ready to celebrate!",
      venue: "Family home lawn",
    },
  },
  {
    id: "teal-walima",
    name: "Teal Pearl Walima",
    type: "Wedding",
    note: "Calm teal arch, pearl light, elegant serif wording.",
    scene: "Botanical arch",
    palette: PALETTES[4],
    opening: "royal-doors",
    layout: "royal-frame",
    defaults: {
      title: "Hira & Ahmed",
      subtitle: "Walima reception",
      wording: "We would be honoured by your presence at our Walima.",
      venue: "Crystal Marquee",
    },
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
    type: template.type,
    title: template.defaults.title,
    subtitle: template.defaults.subtitle,
    wording: template.defaults.wording,
    date: "",
    time: "",
    venue: template.defaults.venue,
    guest: "Dear Guest",
    guestName: "",
    story: "",
    events: "",
    scene: template.scene,
    opening: template.opening ?? "classic-envelope",
    layout: template.layout ?? "arch",
    font: FONTS[0].value,
    paletteName: template.palette.name,
    accent: template.palette.accent,
    photo: "",
    musicChoice: "soft-piano",
    musicFileName: "",
    updatedAt: Date.now(),
  };
}

export function paletteByName(name: string): Palette {
  return PALETTES.find((p) => p.name === name) ?? PALETTES[0];
}

export const DRAFTS_KEY = "cardigraphy-drafts-v1";
export const LAST_DRAFT_KEY = "cardigraphy-last-draft-v1";
