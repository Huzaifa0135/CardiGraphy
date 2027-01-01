import type { Metadata } from "next";
import Link from "next/link";
import GuestCard from "@/components/GuestCard";

export const metadata: Metadata = {
  title: "Your card — CardiGraphy",
  description:
    "A 3D motion card shared by link: tap the sealed envelope to open it with music, story, countdown, events and directions.",
};

export default function CardPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <Link href="/" className="font-serif text-xl font-semibold sm:text-2xl text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <Link
          href="/templates"
          className="rounded-full border border-sage-deep/40 px-4 py-2 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
        >
          Create your own card
        </Link>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-16 pt-6">
        <GuestCard />
      </section>

      <footer className="py-8 text-center text-xs text-ink/70">
        CardiGraphy — a 3D motion card of any type, shared by one link.
      </footer>
    </main>
  );
}
