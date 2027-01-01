import type { Metadata } from "next";
import Link from "next/link";
import TemplateGallery from "@/components/TemplateGallery";

export const metadata: Metadata = {
  title: "Templates — CardiGraphy",
  description:
    "3D motion card templates for any card type: wedding, birthday, Eid, greeting, business/logo and Mehndi.",
};

export default function TemplatesPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <Link href="/" className="font-serif text-xl font-semibold sm:text-2xl text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </Link>
        <nav className="flex gap-5 text-sm font-medium text-ink/75">
          <Link href="/templates" className="text-sage-deep">Templates</Link>
          <Link href="/studio" className="hover:text-sage-deep">Studio</Link>
        </nav>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-16 pt-4">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          Templates for any card type
        </p>
        <h1 className="mx-auto mt-3 max-w-2xl text-center font-serif text-[clamp(1.7rem,6.5vw,2.25rem)] leading-[1.15] text-sage-deep">
          Pick a design, make it yours
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink/70">
          Every template opens like a real card — sealed envelope, tap
          anywhere, arch card rising with petals and soft music. Choose one
          and edit it in the studio.
        </p>
        <div className="mt-10">
          <TemplateGallery />
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-ink/70">
        CardiGraphy — a 3D motion card of any type, shared by one link.
      </footer>
    </main>
  );
}
