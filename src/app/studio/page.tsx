import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import StudioEditor from "@/components/StudioEditor";

export const metadata: Metadata = {
  title: "Studio — CardiGraphy",
  description:
    "Edit your 3D motion card: names, wording, date, venue, photo, fonts, colours and soft music, with mobile and desktop preview.",
};

export default function StudioPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <Link href="/" className="font-serif text-xl font-semibold sm:text-2xl text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <nav className="flex gap-5 text-sm font-medium text-ink/75">
          <Link href="/templates" className="hover:text-sage-deep">Templates</Link>
          <Link href="/studio" className="text-sage-deep">Studio</Link>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-16 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          Studio editor
        </p>
        <h1 className="mt-3 font-serif text-[clamp(1.7rem,6.5vw,2.25rem)] leading-[1.15] text-sage-deep">
          Make the card yours
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink/70">
          Edit the names, wording, date, venue, photo, fonts and colours, add
          your own soft music, and watch the arch card update live. Save
          drafts on this device and preview on mobile or desktop.
        </p>
        <div className="mt-8">
          <Suspense fallback={<p className="text-sm text-ink/70">Loading studio…</p>}>
            <StudioEditor />
          </Suspense>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-ink/70">
        CardiGraphy — a 3D motion card of any type, shared by one link.
      </footer>
    </main>
  );
}
