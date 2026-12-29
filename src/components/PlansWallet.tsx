"use client";

import Link from "next/link";
import { useState } from "react";
import { useWallet } from "@/components/useWallet";
import { PLANS, TOKEN_COSTS, grantPlan } from "@/lib/day5.mjs";

const COST_ROWS = [
  { action: "Smart Prompt card build", cost: TOKEN_COSTS.smartPrompt },
  { action: "New set of 4 design variations", cost: TOKEN_COSTS.variations },
  {
    action: "Premium publish (arrives with accounts & payments)",
    cost: TOKEN_COSTS.premiumPublish,
  },
];

/**
 * Day 5 token plans + demo wallet. Prices are draft/test prices (final
 * prices are huzaifa's decision) and no payment is taken anywhere here.
 */
export default function PlansWallet() {
  const { wallet, setWallet, loaded } = useWallet();
  const [message, setMessage] = useState("");

  function addDemoTokens(planId: string) {
    const grant = grantPlan(wallet, planId);
    if (!grant.ok || !grant.plan) return;
    setWallet(grant.wallet);
    setMessage(
      `${grant.plan.tokens} demo tokens added for the ${grant.plan.name} plan preview. No payment was taken — real buying arrives with the payments phase.`,
    );
  }

  return (
    <div>
      <div className="rounded-3xl border border-gold/40 bg-cream/70 p-5 text-sm leading-relaxed text-ink/80">
        <strong className="text-sage-deep">Draft prices, demo wallet.</strong>{" "}
        CardiGraphy is free first, then token-based, with small weekly /
        monthly / yearly token plans. The prices below are draft/test prices
        (final prices are still to be decided) and this wallet lives only on
        this device — no payment is taken anywhere on this page.
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-3xl border border-sage/25 bg-white/60 p-5">
        <p className="font-serif text-2xl text-sage-deep">
          {loaded ? wallet.balance : "…"} tokens
        </p>
        <p className="text-sm text-ink/70">
          Current plan: <strong>{wallet.plan}</strong> · demo wallet on this
          device ·{" "}
          <Link href="/create" className="font-semibold text-gold-deep underline">
            Build a card with Smart Prompt
          </Link>
        </p>
      </div>
      {message ? (
        <p role="status" className="mt-3 text-sm font-medium text-sage-deep">
          {message}
        </p>
      ) : null}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((plan) => (
          <article
            key={plan.id}
            className={`rounded-3xl border p-6 ${
              plan.id === "monthly"
                ? "border-gold bg-cream/80 shadow-sm"
                : "border-sage/25 bg-white/60"
            }`}
          >
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-deep">
              {plan.name}
              {plan.draft ? " · draft price" : ""}
            </p>
            <p className="mt-2 font-serif text-3xl text-sage-deep">
              {plan.priceRs === 0 ? "Free" : `Rs ${plan.priceRs.toLocaleString("en-PK")}`}
            </p>
            <p className="text-xs text-ink/70">{plan.period}</p>
            <p className="mt-3 text-sm font-semibold text-ink/85">
              {plan.tokens.toLocaleString("en-PK")} tokens
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{plan.note}</p>
            {plan.id === "free" ? (
              <p className="mt-4 text-xs font-medium text-sage-deep">
                Included when you start — already in your wallet.
              </p>
            ) : (
              <button
                type="button"
                onClick={() => addDemoTokens(plan.id)}
                className="mt-4 rounded-full border border-gold px-4 py-2 text-sm font-semibold text-gold-deep transition hover:bg-ivory"
              >
                Preview plan · add demo tokens
              </button>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-xl text-sage-deep">What tokens cost</h2>
          <p className="mt-1 text-xs text-ink/70">
            Every cost is shown before you spend. Creating, editing,
            previewing and basic guest-link sharing stay free.
          </p>
          <ul className="mt-3 divide-y divide-sage/15 text-sm">
            {COST_ROWS.map((row) => (
              <li key={row.action} className="flex items-center justify-between py-2.5">
                <span className="text-ink/80">{row.action}</span>
                <strong className="text-sage-deep">{row.cost} tokens</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-xl text-sage-deep">Wallet history</h2>
          {wallet.ledger.length === 0 ? (
            <p className="mt-2 text-sm text-ink/70">No token activity yet.</p>
          ) : (
            <ul className="mt-3 max-h-64 divide-y divide-sage/15 overflow-y-auto text-sm">
              {wallet.ledger.map((entry, i) => (
                <li
                  key={`${entry.at}-${i}`}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <span className="min-w-0 break-words text-ink/80">{entry.label}</span>
                  <strong className={entry.delta >= 0 ? "text-sage-deep" : "text-gold-deep"}>
                    {entry.delta >= 0 ? "+" : ""}
                    {entry.delta}
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
