import type { Metadata } from "next";
import Link from "next/link";
import PlansWallet from "@/components/PlansWallet";

export const metadata: Metadata = {
  title: "Tokens & plans — CardiGraphy",
  description:
    "Free first, then simple tokens: weekly, monthly and yearly token plans for a small amount, with every token cost shown before you spend.",
};

export default function PlansPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <Link href="/" className="font-serif text-xl font-semibold sm:text-2xl text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <nav className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] sm:gap-x-4 sm:text-sm font-medium text-ink/75">
          <Link href="/templates" className="hover:text-sage-deep">Templates</Link>
          <Link href="/create" className="hover:text-sage-deep">Smart Prompt</Link>
          <Link href="/studio" className="hover:text-sage-deep">Studio</Link>
          <Link href="/plans" className="text-sage-deep">Plans</Link>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-16 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          Tokens &amp; plans
        </p>
        <h1 className="mt-3 font-serif text-[clamp(1.7rem,6.5vw,2.25rem)] leading-[1.15] text-sage-deep">
          Free first, then simple tokens
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink/70">
          No heavy subscription for a one-time card. Start with free tokens,
          spend only on premium actions, and choose a small weekly, monthly
          or yearly token plan when you need more.
        </p>
        <div className="mt-8">
          <PlansWallet />
        </div>
      </section>
    </main>
  );
}
