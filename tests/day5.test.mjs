import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { encodeCard, decodeCard } from "../src/lib/share.mjs";
import {
  FREE_TOKENS,
  PLANS,
  TOKEN_COSTS,
  createWallet,
  grantPlan,
  makeVariations,
  parsePrompt,
  parseWallet,
  spendTokens,
} from "../src/lib/day5.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Day 5 SDD spec exists with honest AI/token routes and acceptance criteria", () => {
  assert.ok(existsSync(new URL("../specs/005-ai-tokens-plans/spec.md", import.meta.url)));
  const spec = read("specs/005-ai-tokens-plans/spec.md");
  assert.match(spec, /Acceptance criteria \(Day 5\)/);
  assert.match(spec, /not real AI/);
  assert.match(spec, /draft\/test/);
});

test("Smart Prompt parses a full wedding prompt", () => {
  const p = parsePrompt(
    "Wedding card for Ayesha and Bilal on 14 February 2027 at 7 pm at Rose Garden Hall, sage and gold with soft piano music",
  );
  assert.equal(p.type, "Wedding");
  assert.equal(p.templateId, "botanical-arch");
  assert.equal(p.title, "Ayesha & Bilal");
  assert.equal(p.date, "2027-02-14");
  assert.equal(p.time, "19:00");
  assert.equal(p.venue, "Rose Garden Hall");
  assert.equal(p.paletteName, "Sage & Gold");
  assert.equal(p.musicChoice, "soft-piano");
  assert.equal(p.detectedType, true);
});

test("Smart Prompt understands Roman Urdu and other card types", () => {
  assert.equal(parsePrompt("shaadi card for Fatima and Usman").type, "Wedding");
  assert.equal(parsePrompt("salgirah card, Zainab turns 10").title, "Zainab turns 10!");
  assert.equal(parsePrompt("Eid Mubarak card with lanterns").type, "Eid");
  assert.equal(parsePrompt("mehndi of Ayesha, dholki night").title, "Mehndi of Ayesha");
  assert.equal(parsePrompt("business logo card for my shop").type, "Business / Logo");
  assert.equal(parsePrompt("thank you card").title, "Thank You");
});

test("unknown prompt still yields an editable card with an honest note", () => {
  const p = parsePrompt("something nice please");
  assert.equal(p.detectedType, false);
  assert.ok(p.title.length > 0);
  assert.match(p.understood.join(" "), /not detected/);
});

test("numeric date reads day/month/year (Pakistan order)", () => {
  assert.equal(parsePrompt("birthday on 05/03/2027").date, "2027-03-05");
});

test("four distinct variations; a new set differs", () => {
  const catalog = {
    palettes: ["Sage & Gold", "Rose Garden", "Midnight Gold", "Terracotta", "Teal Pearl"],
    scenes: ["Botanical arch", "Golden lanterns", "Balloon rise", "Rose letter", "Monogram seal", "Mehndi garden", "Petals & light"],
    fonts: ["serif-a", "serif-b", "script", "sans"],
  };
  const first = makeVariations(catalog, 0);
  assert.equal(first.length, 4);
  assert.equal(new Set(first.map((v) => v.paletteName)).size, 4);
  const second = makeVariations(catalog, 1);
  assert.notDeepEqual(
    second.map((v) => v.paletteName),
    first.map((v) => v.paletteName),
  );
  // Variations carry look only, never words.
  for (const v of first) assert.equal(v.title, undefined);
});

test("wallet starts with 30 free tokens and spends exactly", () => {
  const w = createWallet(1000);
  assert.equal(w.balance, FREE_TOKENS);
  const spend = spendTokens(w, TOKEN_COSTS.smartPrompt, "Smart Prompt card build", 2000);
  assert.equal(spend.ok, true);
  assert.equal(spend.wallet.balance, 20);
  assert.equal(spend.wallet.ledger[0].delta, -10);
});

test("insufficient balance refuses and never goes negative", () => {
  const w = { balance: 3, plan: "Free", ledger: [] };
  const spend = spendTokens(w, TOKEN_COSTS.smartPrompt, "build");
  assert.equal(spend.ok, false);
  assert.equal(spend.wallet.balance, 3);
  assert.match(spend.message, /need 10 tokens/);
});

test("plan grant adds exact demo tokens; draft prices are the proposed ones", () => {
  const weekly = PLANS.find((p) => p.id === "weekly");
  assert.deepEqual([weekly.priceRs, weekly.tokens, weekly.draft], [299, 100, true]);
  assert.deepEqual(
    PLANS.filter((p) => p.draft).map((p) => [p.priceRs, p.tokens]),
    [[299, 100], [799, 400], [4999, 6000]],
  );
  const grant = grantPlan(createWallet(), "monthly");
  assert.equal(grant.ok, true);
  assert.equal(grant.wallet.balance, FREE_TOKENS + 400);
  assert.match(grant.wallet.ledger[0].label, /no payment taken/);
});

test("wallet survives persistence round-trip; damaged data resets safely", () => {
  const w = spendTokens(createWallet(1), 5, "variations", 2).wallet;
  const restored = parseWallet(JSON.stringify(w));
  assert.equal(restored.balance, 25);
  assert.equal(restored.ledger.length, w.ledger.length);
  assert.equal(parseWallet("not json").balance, FREE_TOKENS);
  assert.equal(parseWallet(null).balance, FREE_TOKENS);
});

test("built card publish/share link round-trips through the guest codec", () => {
  const p = parsePrompt("Wedding card for Ayesha and Bilal on 14 February 2027");
  const decoded = decodeCard(
    encodeCard({
      templateId: p.templateId, type: p.type, title: p.title,
      subtitle: p.subtitle, wording: p.wording, date: p.date, time: p.time,
      venue: p.venue, guest: "Dear Guest", guestName: "", story: "",
      events: "", scene: "Botanical arch", font: "Georgia, serif",
      paletteName: "Sage & Gold", accent: "#b98a2f", musicChoice: "soft-piano",
    }),
  );
  assert.equal(decoded.title, "Ayesha & Bilal");
  assert.equal(decoded.date, "2027-02-14");
});

test("UI labels are honest: not real AI, draft prices, no payment", () => {
  const smart = read("src/components/SmartPrompt.tsx");
  assert.match(smart, /not real AI yet/);
  assert.match(smart, /Cost is shown before you spend/);
  const plans = read("src/components/PlansWallet.tsx");
  assert.match(plans, /Draft prices, demo wallet/);
  assert.match(plans, /no payment is taken/);
  assert.ok(existsSync(new URL("../src/app/create/page.tsx", import.meta.url)));
  assert.ok(existsSync(new URL("../src/app/plans/page.tsx", import.meta.url)));
});
