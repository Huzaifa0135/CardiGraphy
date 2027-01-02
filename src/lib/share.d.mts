import type { CardDraft } from "./templates";

export interface ShareCard {
  v: number;
  templateId: string;
  category: string;
  type: string;
  title: string;
  subtitle: string;
  wording: string;
  date: string;
  time: string;
  venue: string;
  guest: string;
  guestName: string;
  story: string;
  events: string;
  scene: string;
  opening: string;
  layout: string;
  font: string;
  paletteName: string;
  accent: string;
  musicChoice: string;
  motif: string;
}

export interface CardEvent {
  name: string;
  date: string;
  time: string;
  venue: string;
}

export const SHARE_VERSION: number;
export const OPENING_IDS: string[];
export const LAYOUT_IDS: string[];
export const CATEGORY_IDS: string[];
export const MOTIF_IDS: string[];
export function shareableCard(draft: Partial<CardDraft>): ShareCard;
export function encodeCard(draft: Partial<CardDraft>): string;
export function decodeCard(encoded: string | null | undefined): ShareCard | null;
export function parseEvents(text: string): CardEvent[];
export function eventDateTime(date: string, time: string): Date | null;
export function countdownParts(
  target: Date | null,
  now?: Date,
): { days: number; hours: number; minutes: number; seconds: number; passed: boolean } | null;
export function mapsUrl(venue: string): string;
export function buildIcs(card: Partial<ShareCard>, now?: Date): string | null;
