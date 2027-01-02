export const WALLET_KEY: string;
export const FREE_TOKENS: number;
export const TOKEN_COSTS: {
  smartPrompt: number;
  variations: number;
  premiumPublish: number;
};

export interface TokenPlan {
  id: string;
  name: string;
  priceRs: number;
  tokens: number;
  period: string;
  note: string;
  draft: boolean;
}
export const PLANS: TokenPlan[];

export interface LedgerEntry {
  label: string;
  delta: number;
  at: number;
}
export interface Wallet {
  balance: number;
  plan: string;
  ledger: LedgerEntry[];
}

export function createWallet(at?: number): Wallet;
export function parseWallet(raw: string | null | undefined, at?: number): Wallet;
export function spendTokens(
  wallet: Wallet,
  cost: number,
  label: string,
  at?: number,
): { ok: boolean; wallet: Wallet; message: string };
export function grantPlan(
  wallet: Wallet,
  planId: string,
  at?: number,
): { ok: boolean; wallet: Wallet; plan: TokenPlan | null };

export interface ParsedPrompt {
  type: string;
  templateId: string;
  title: string;
  subtitle: string;
  wording: string;
  date: string;
  time: string;
  venue: string;
  paletteName: string;
  category: string;
  opening: string;
  layout: string;
  scene: string;
  musicChoice: string;
  understood: string[];
  detectedType: boolean;
}
export function parsePrompt(prompt: string): ParsedPrompt;

export interface Variation {
  name: string;
  paletteName: string;
  category: string;
  opening: string;
  layout: string;
  scene: string;
  font: string;
}
export function makeVariations(
  catalog: { palettes: string[]; scenes: string[]; fonts: string[] },
  offset?: number,
): Variation[];

export interface RefineResult {
  patch: {
    title?: string;
    subtitle?: string;
    wording?: string;
    date?: string;
    time?: string;
    venue?: string;
    paletteName?: string;
    category?: string;
    opening?: string;
    layout?: string;
    scene?: string;
    musicChoice?: string;
    font?: string;
    type?: string;
    templateId?: string;
  };
  understood: string[];
  changed: boolean;
}
export function refinePrompt(prompt: string): RefineResult;
