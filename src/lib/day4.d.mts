export const LANG_KEY: string;
export const LITE_KEY: string;
export const RSVP_LOG_KEY: string;
export const RSVP_DEMO_KEY: string;

export type Lang = "en" | "ur";

export interface Labels {
  tapToOpen: string;
  dearGuest: string;
  forGuest: (name: string) => string;
  oneLink: string;
  musicPlaying: string;
  musicPaused: string;
  muteMusic: string;
  playMusic: string;
  replay: string;
  dragHint: string;
  countingDown: string;
  celebrationBegun: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  ourStory: string;
  functionsEvents: string;
  venue: string;
  openMaps: string;
  addToCalendar: string;
  rsvpTitle: string;
  rsvpDemoNote: string;
  yourName: string;
  attending: string;
  yesAttending: string;
  notAttending: string;
  guestCount: string;
  note: string;
  saveRsvp: string;
  rsvpSaved: string;
  liteMode: string;
  liteOn: string;
  liteOff: string;
  language: string;
}

export function normalizeLang(value: unknown): Lang;
export function dirForLang(lang: unknown): "rtl" | "ltr";
export const LABELS: Record<Lang, Labels>;
export function labelsFor(lang: unknown): Labels;
export function resolveLite(
  stored: string | null | undefined,
  prefersReducedMotion: boolean,
): boolean;

export interface CardWarning {
  code: string;
  message: string;
}

export function checkCard(
  draft:
    | {
        title?: string;
        venue?: string;
        date?: string;
        time?: string;
        wording?: string;
        guest?: string;
        guestName?: string;
      }
    | null
    | undefined,
  now?: Date,
): CardWarning[];

export function qrPayload(personalLink: string): string;

export interface RsvpEntry {
  id: string;
  name: string;
  attending: boolean;
  count: number;
  note: string;
  at: number;
}

export function validateRsvp(input: {
  id?: string;
  name?: string;
  attending?: boolean | string;
  count?: number | string;
  note?: string;
  at?: number;
}): { entry: RsvpEntry; error?: undefined } | { entry?: undefined; error: string };

export function headcountTotals(entries: RsvpEntry[]): {
  parties: number;
  attendingParties: number;
  declinedParties: number;
  totalGuests: number;
};

export function rsvpCsv(entries: RsvpEntry[]): string;
export function parseRsvpLog(raw: string | null | undefined): RsvpEntry[];
