import Link from "next/link";
import EnvelopeHero from "@/components/EnvelopeHero";
import MotifArt from "@/components/MotifArt";
import type { MotifId } from "@/lib/templates";

const TEMPLATES = [
  { name: "Botanical Arch 3D", type: "Wedding", note: "Sealed envelope, arch scene, petals and soft music." },
  { name: "Golden Lantern", type: "Eid", note: "Lantern glow opening with Urdu and English wording." },
  { name: "Balloon Rise", type: "Birthday", note: "Balloons lift the card open with a happy tune." },
  { name: "Rose Letter", type: "Greeting", note: "A folded letter that unfolds like real paper." },
  { name: "Monogram Card", type: "Business / Logo", note: "Your logo, QR opening the card link, clean motion." },
  { name: "Mehndi Garden", type: "Mehndi", note: "Colourful garden scene for Mehndi and Dholki nights." },
];

const CATEGORIES = [
  { id: "moving", motif: "botanical" as MotifId, colors: ["#b98a2f","#55663f","#7d8f69","#e7ead9"], name: "Moving Cards", badge: "3D Moving", note: "Sealed envelope, seal cracks, flap peels, card opens like real — with music.", mark: "Tap to open" },
  { id: "static", motif: "ornate" as MotifId, colors: ["#d9b45b","#063d2e","#0a6b4f","#07382a"], name: "Static Cards", badge: "Static", note: "Elegant flat printable-style cards with ornate borders, shown directly.", mark: "Print ready" },
  { id: "simple", motif: "simple-arch" as MotifId, colors: ["#c6a15b","#0b4d33","#178a5b","#dff2e4"], name: "Simple Invitation Cards", badge: "Simple Invitation", note: "Clean, fast WhatsApp invitation: date, venue, map, countdown, RSVP.", mark: "WhatsApp ready" },
  { id: "photo", motif: "photo-arch" as MotifId, colors: ["#b98a2f","#7a4453","#b07a8a","#f3e3e6"], name: "Photo Cards", badge: "Photo", note: "Your photo fills the card in a full-bleed hero design.", mark: "Your photo here" },
  { id: "business", motif: "business-center" as MotifId, colors: ["#e0a899","#232022","#453a3e","#282224"], name: "Business & Logo Cards", badge: "Business", note: "Professional logo, services and contact card for shops and brands.", mark: "Logo + contact" },
];

const FEATURES = [
  {
    title: "Studio editor",
    text: "Names, wording, date, time, venue, guest, photo, fonts and colours — edited live, saved as drafts, previewed on phone and desktop.",
  },
  {
    title: "Your own soft music",
    text: "Upload your music file or choose a built-in soft tune. It starts when your guest taps the envelope, with a mute control.",
  },
  {
    title: "Guest page",
    text: "Story, countdown, every function, maps and directions, add-to-calendar — all inside the one link you send on WhatsApp.",
  },
  {
    title: "RSVP and QR pass",
    text: "Guests reply coming or not, with number of people and a dua. You see the headcount, and a QR pass checks entry.",
  },
  {
    title: "Urdu and English",
    text: "Correct Urdu shaping with Urdu, Roman Urdu and English versions, plus a mistake checker for dates and spelling.",
  },
  {
    title: "Smart Prompt and variations",
    text: "Describe your card and get an editable design from approved templates, with four variations to choose from. (Smart Prompt builder — real AI generation arrives when an AI service is connected.)",
  },
];

const PLANS = [
  {
    name: "Free · 30 tokens",
    text: "Start free: create, edit and preview cards with 30 free tokens and basic templates.",
  },
  {
    name: "Tokens",
    text: "Spend tokens only on premium actions — Smart Prompt build 10, new variations 5, premium publish 20. Cost is shown before you spend.",
  },
  {
    name: "Weekly · Monthly · Yearly",
    text: "Draft prices: Weekly Rs 299 / 100 tokens, Monthly Rs 799 / 400, Yearly Rs 4,999 / 6,000 — final prices still to be decided.",
  },
];

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-5 py-5">
        <p className="font-serif text-2xl font-semibold text-sage-deep">
          Cardi<span className="text-gold">Graphy</span>
        </p>
        <nav className="order-3 flex w-full flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] font-medium text-ink/75 sm:order-none sm:w-auto sm:justify-start sm:gap-x-5 sm:text-sm lg:gap-7">
          <Link href="/templates" className="hover:text-sage-deep">Templates</Link>
          <Link href="/create" className="hover:text-sage-deep">Smart Prompt</Link>
          <Link href="/studio" className="hover:text-sage-deep">Studio</Link>
          <Link href="/card" className="hover:text-sage-deep">Guest card</Link>
          <a href="#features" className="hover:text-sage-deep">Features</a>
          <Link href="/plans" className="hover:text-sage-deep">Tokens &amp; plans</Link>
        </nav>
        <Link
          href="/templates"
          className="rounded-full bg-sage-deep px-4 py-2 text-sm font-semibold text-ivory transition hover:bg-sage"
        >
          Create a card
        </Link>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-5 pb-10 pt-4 text-center sm:pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-deep">
          3D motion cards for every occasion
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(1.85rem,7.5vw,3rem)] leading-[1.12] text-sage-deep">
          Send a card that opens
          <span className="italic text-gold"> like a real card</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-ink/75">
          CardiGraphy creates a 3D motion card of any type — wedding, birthday,
          Eid, greeting or business. Your guest opens one link, taps the sealed
          envelope, and the card unfolds with music. Try it:
        </p>
        <div className="mt-8">
          <EnvelopeHero />
        </div>
      </section>

      <section id="categories" className="py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
          <h2 className="text-center font-serif text-[clamp(1.45rem,5.5vw,1.875rem)] leading-tight text-sage-deep">
            Card categories for every need
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink/70">
            Moving cards are our 3D signature. Now also choose static cards,
            simple invitations, photo cards and business cards.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <article key={c.id} className="category-home-card rounded-3xl border border-gold/30 bg-ivory p-6 pt-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className={`category-mini category-mini-${c.id}`} style={{ background: `linear-gradient(160deg, ${c.colors[2]}, ${c.colors[1]})` }} aria-hidden>
                  <MotifArt motif={c.motif} accent={c.colors[0]} deep={c.colors[1]} mid={c.colors[2]} soft={c.colors[3]} fit={c.id === "photo" ? "slice" : "meet"} />
                  <span className="category-mini-mark">{c.mark}</span>
                </div>
                <span className={`category-badge category-badge-${c.id}`}>{c.badge}</span>
                <h3 className="mt-4 font-serif text-xl text-sage-deep">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{c.note}</p>
                <p className="category-cta">
                  <Link href={`/templates?category=${c.id}`} className="inline-block rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
                    Browse {c.name}
                  </Link>
                </p>
              </article>
            ))}
            <article className="category-home-card rounded-3xl border border-gold/30 bg-sage-deep p-6 pt-7 text-ivory shadow-sm">
              <div className="category-mini" style={{ background: "linear-gradient(160deg,#0b5e66,#04333a)" }} aria-hidden>
                <MotifArt motif="lantern" accent="#e8c97a" deep="#04333a" mid="#0b5e66" soft="#cfe8e6" />
              </div>
              <span className="category-badge category-badge-moving">20 Templates</span>
              <h3 className="mt-4 font-serif text-xl">All categories, one studio</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/85">Edit words, colours, layouts and music, then share one guest link on WhatsApp.</p>
              <p className="category-cta"><Link href="/templates" className="inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-light">Browse all templates</Link></p>
            </article>
          </div>
        </div>
      </section>

      <section id="templates" className="bg-sage-paper/60 py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
          <h2 className="text-center font-serif text-[clamp(1.45rem,5.5vw,1.875rem)] leading-tight text-sage-deep">
            Templates for any card type
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink/70">
            Moving templates open with animated 3D scenes; other categories open directly in rich designs. Pick one,
            make it yours in the studio, and share the link.
          </p>
          <p className="mt-5 text-center">
            <Link
              href="/templates"
              className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
            >
              Browse all templates
            </Link>
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((t) => (
              <article
                key={t.name}
                className="rounded-3xl border border-gold/30 bg-ivory p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mx-auto h-28 w-24 rounded-t-full border border-gold/50 bg-gradient-to-b from-sage-soft/60 to-cream" />
                <p className="mt-5 text-center text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-deep">
                  {t.type}
                </p>
                <h3 className="mt-1 text-center font-serif text-xl text-sage-deep">
                  {t.name}
                </h3>
                <p className="mt-2 text-center text-sm text-ink/70">{t.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
          <h2 className="text-center font-serif text-[clamp(1.45rem,5.5vw,1.875rem)] leading-tight text-sage-deep">
            Everything inside one link
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="rounded-3xl border border-sage/25 bg-white/60 p-6"
              >
                <h3 className="font-serif text-lg text-sage-deep">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="bg-sage-deep py-16 text-ivory">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
          <h2 className="text-center font-serif text-[clamp(1.45rem,5.5vw,1.875rem)] leading-tight">
            Free first, then simple tokens
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ivory/80">
            No heavy subscription for a one-time card. Start free, use tokens
            for premium actions, and choose a small weekly, monthly or yearly
            token plan when you need more.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PLANS.map((p) => (
              <article
                key={p.name}
                className="rounded-3xl border border-gold-light/40 bg-white/5 p-6"
              >
                <h3 className="font-serif text-xl text-gold-light">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/85">{p.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link
              href="/plans"
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-light"
            >
              See token plans &amp; your wallet
            </Link>
          </p>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-ink/70">
        CardiGraphy — a 3D motion card of any type, shared by one link.
      </footer>
    </main>
  );
}
