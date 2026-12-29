import type { Metadata } from "next";
import Link from "next/link";
import SmartPrompt from "@/components/SmartPrompt";

export const metadata: Metadata = {
  title: "Smart Prompt — CardiGraphy",
  description:
    "Describe your card and build an editable 3D motion card from approved templates, with four design variations and token costs shown before you spend.",
};

export default function CreatePage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-5">
        <Link href="/" className="font-serif text-2xl font-semibold text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-ink/75">
          <Link href="/templates" className="hover:text-sage-deep">Templates</Link>
          <Link href="/create" className="text-sage-deep">Smart Prompt</Link>
          <Link href="/studio" className="hover:text-sage-deep">Studio</Link>
          <Link href="/plans" className="hover:text-sage-deep">Plans</Link>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          Smart Prompt builder
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-sage-deep">
          Describe it, then make it yours
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink/70">
          One line about your occasion becomes an editable arch card with four
          design variations — then publish the guest link or finish it in the
          Studio.
        </p>
        <div className="mt-8">
          <SmartPrompt />
        </div>
      </section>
    </main>
  );
}
