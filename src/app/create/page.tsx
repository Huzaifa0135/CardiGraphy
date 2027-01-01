import type { Metadata } from "next";
import Link from "next/link";
import SmartPrompt from "@/components/SmartPrompt";

export const metadata: Metadata = {
  title: "Card Chat — CardiGraphy",
  description:
    "Chat with CardiGraphy Card Chat: describe your card in English or Roman Urdu and generate an editable 3D motion card, refine it by chatting, and share the guest link.",
};

export default function CreatePage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <Link href="/" className="font-serif text-xl font-semibold sm:text-2xl text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <nav className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] sm:gap-x-4 sm:text-sm font-medium text-ink/75">
          <Link href="/templates" className="hover:text-sage-deep">Templates</Link>
          <Link href="/create" className="text-sage-deep">Card Chat</Link>
          <Link href="/studio" className="hover:text-sage-deep">Studio</Link>
          <Link href="/plans" className="hover:text-sage-deep">Plans</Link>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-16 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          Card Chat generator
        </p>
        <h1 className="mt-3 font-serif text-[clamp(1.7rem,6.5vw,2.25rem)] leading-[1.15] text-sage-deep">
          Chat, generate, send your card
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink/70">
          Describe your occasion in the chat — English or Roman Urdu — and
          your 3D card is generated beside it. Keep chatting to change
          colours, names, date or music, then share the guest link.
        </p>
        <div className="mt-8">
          <SmartPrompt />
        </div>
      </section>
    </main>
  );
}
