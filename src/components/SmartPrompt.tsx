"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import CardPreview from "@/components/CardPreview";
import { useWallet } from "@/components/useWallet";
import {
  FONTS,
  LAST_DRAFT_KEY,
  PALETTES,
  SCENES,
  TEMPLATES,
  draftFromTemplate,
  paletteByName,
  type CardDraft,
} from "@/lib/templates";
import { encodeCard } from "@/lib/share.mjs";
import {
  TOKEN_COSTS,
  makeVariations,
  parsePrompt,
  spendTokens,
  type Variation,
} from "@/lib/day5.mjs";

const inputClass =
  "w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40 sm:text-sm";
const labelClass =
  "block text-xs font-semibold uppercase tracking-wider text-sage-deep";

const CATALOG = {
  palettes: PALETTES.map((p) => p.name),
  scenes: [...SCENES],
  fonts: FONTS.map((f) => f.value),
};

/**
 * Day 5 Smart Prompt builder. Honestly labelled: keyword parser over
 * approved templates, NOT real AI generation (no AI service chosen yet).
 */
export default function SmartPrompt() {
  const { wallet, setWallet, loaded } = useWallet();
  const [prompt, setPrompt] = useState("");
  const [draft, setDraft] = useState<CardDraft | null>(null);
  const [understood, setUnderstood] = useState<string[]>([]);
  const [variations, setVariations] = useState<Variation[]>([]);
  const [varOffset, setVarOffset] = useState(0);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const shareLink = useMemo(() => {
    if (!draft || typeof window === "undefined") return "";
    return `${window.location.origin}/card#c=${encodeCard(draft)}`;
  }, [draft]);

  function build() {
    if (!prompt.trim()) {
      setMessage("Write a line about your card first — no tokens spent.");
      return;
    }
    const spend = spendTokens(
      wallet,
      TOKEN_COSTS.smartPrompt,
      "Smart Prompt card build",
    );
    if (!spend.ok) {
      setMessage(spend.message);
      return;
    }
    setWallet(spend.wallet);

    const parsed = parsePrompt(prompt);
    const template =
      TEMPLATES.find((t) => t.id === parsed.templateId) ?? TEMPLATES[0];
    const base = draftFromTemplate(template);
    const palette = parsed.paletteName
      ? paletteByName(parsed.paletteName)
      : template.palette;
    setDraft({
      ...base,
      name: `${parsed.title} card`,
      title: parsed.title,
      subtitle: parsed.subtitle,
      wording: parsed.wording,
      date: parsed.date,
      time: parsed.time,
      venue: parsed.venue || base.venue,
      paletteName: palette.name,
      accent: palette.accent,
      scene: parsed.scene || base.scene,
      musicChoice: parsed.musicChoice || base.musicChoice,
    });
    setUnderstood(parsed.understood);
    setVariations(makeVariations(CATALOG, 0));
    setVarOffset(0);
    setCopied(false);
    setMessage(
      `Card built for ${TOKEN_COSTS.smartPrompt} tokens. Everything below is editable.`,
    );
  }

  function newVariations() {
    const spend = spendTokens(
      wallet,
      TOKEN_COSTS.variations,
      "New set of 4 design variations",
    );
    if (!spend.ok) {
      setMessage(spend.message);
      return;
    }
    setWallet(spend.wallet);
    const next = varOffset + 1;
    setVarOffset(next);
    setVariations(makeVariations(CATALOG, next));
    setMessage(`New variation set for ${TOKEN_COSTS.variations} tokens.`);
  }

  function applyVariation(v: Variation) {
    if (!draft) return;
    const palette = paletteByName(v.paletteName);
    // Only the look changes — the user's words are never touched.
    setDraft({
      ...draft,
      paletteName: palette.name,
      accent: palette.accent,
      scene: v.scene,
      font: v.font,
      updatedAt: Date.now(),
    });
    setMessage(`Applied “${v.name}” — free, your words unchanged.`);
  }

  function update(patch: Partial<CardDraft>) {
    setDraft((d) => (d ? { ...d, ...patch, updatedAt: Date.now() } : d));
    setCopied(false);
  }

  async function copyLink() {
    if (!shareLink) return;
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      setMessage("Guest link copied — basic sharing is free.");
    } catch {
      setMessage("Copy failed on this browser — long-press the link to copy it.");
    }
  }

  function saveToStudio() {
    if (!draft) return;
    try {
      window.localStorage.setItem(LAST_DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* studio will still open with its own last draft */
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="rounded-3xl border border-gold/40 bg-cream/70 p-5 text-sm leading-relaxed text-ink/80">
          <strong className="text-sage-deep">Smart Prompt builder — not real AI yet.</strong>{" "}
          It reads the words in your prompt (card type, names, date, venue,
          colours — English or Roman Urdu like “shaadi” / “salgirah”) and
          builds an editable card from approved templates. Real AI generation
          arrives when an AI service is connected; nothing here is generated
          by an AI model.
        </div>

        <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
          <label className={labelClass} htmlFor="smart-prompt">
            Describe your card
          </label>
          <textarea
            id="smart-prompt"
            className={`${inputClass} mt-2 min-h-24`}
            placeholder="e.g. Wedding card for Ayesha and Bilal on 14 February 2027 at 7 pm at Rose Garden Hall, sage and gold with soft piano music"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={build}
              className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
            >
              Build my card · {TOKEN_COSTS.smartPrompt} tokens
            </button>
            <p className="text-sm text-ink/70">
              Wallet:{" "}
              <strong className="text-sage-deep">
                {loaded ? wallet.balance : "…"} tokens
              </strong>{" "}
              (demo wallet on this device) ·{" "}
              <Link href="/plans" className="font-semibold text-gold-deep underline">
                Token plans
              </Link>
            </p>
          </div>
          <p className="mt-2 text-xs text-ink/70">
            Cost is shown before you spend. New accounts start with 30 free
            tokens. No real money is involved yet.
          </p>
          {message ? (
            <p role="status" className="mt-3 text-sm font-medium text-sage-deep">
              {message}
            </p>
          ) : null}
        </div>

        {draft ? (
          <>
            <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <h2 className="font-serif text-xl text-sage-deep">What I understood</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/75">
                {understood.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink/70">
                Anything missed or wrong? Edit it below or in the Studio —
                the card is fully yours.
              </p>
            </div>

            <div className="mt-6 grid gap-4 rounded-3xl border border-sage/25 bg-white/60 p-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="sp-title">Title / names</label>
                <input id="sp-title" className={`${inputClass} mt-1`} value={draft.title}
                  onChange={(e) => update({ title: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="sp-subtitle">Subtitle</label>
                <input id="sp-subtitle" className={`${inputClass} mt-1`} value={draft.subtitle}
                  onChange={(e) => update({ subtitle: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="sp-wording">Wording</label>
                <textarea id="sp-wording" className={`${inputClass} mt-1 min-h-20`} value={draft.wording}
                  onChange={(e) => update({ wording: e.target.value })} />
              </div>
              <div>
                <label className={labelClass} htmlFor="sp-date">Date</label>
                <input id="sp-date" type="date" className={`${inputClass} mt-1`} value={draft.date}
                  onChange={(e) => update({ date: e.target.value })} />
              </div>
              <div>
                <label className={labelClass} htmlFor="sp-time">Time</label>
                <input id="sp-time" type="time" className={`${inputClass} mt-1`} value={draft.time}
                  onChange={(e) => update({ time: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="sp-venue">Venue</label>
                <input id="sp-venue" className={`${inputClass} mt-1`} value={draft.venue}
                  onChange={(e) => update({ venue: e.target.value })} />
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-xl text-sage-deep">Four design variations</h2>
                <button
                  type="button"
                  onClick={newVariations}
                  className="rounded-full border border-gold px-4 py-2 text-sm font-semibold text-gold-deep transition hover:bg-cream"
                >
                  New set · {TOKEN_COSTS.variations} tokens
                </button>
              </div>
              <p className="mt-1 text-xs text-ink/70">
                First set included with your build. Applying a variation is
                free and never changes your words.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {variations.map((v) => {
                  const p = paletteByName(v.paletteName);
                  const active = draft.paletteName === v.paletteName && draft.scene === v.scene;
                  return (
                    <button
                      key={`${v.paletteName}-${v.scene}-${v.font}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => applyVariation(v)}
                      className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 ${
                        active ? "border-gold bg-cream" : "border-sage/25 bg-ivory"
                      }`}
                    >
                      <span className="flex gap-1.5" aria-hidden>
                        {[p.deep, p.mid, p.soft, p.accent].map((c) => (
                          <span key={c} className="h-5 w-5 rounded-full border border-black/10"
                            style={{ background: c }} />
                        ))}
                      </span>
                      <span className="mt-2 block font-serif text-base text-sage-deep">{v.name}</span>
                      <span className="block text-xs text-ink/70">{v.scene}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <h2 className="font-serif text-xl text-sage-deep">Publish / share</h2>
              <p className="mt-1 text-sm text-ink/70">
                Basic guest-link sharing is free. Premium publish (
                {TOKEN_COSTS.premiumPublish} tokens) arrives with the
                accounts &amp; payments phase — it is not charged now.
              </p>
              <p className="mt-3 break-all rounded-xl bg-cream/80 px-3 py-2 text-xs text-ink/70">
                {shareLink}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={copyLink}
                  className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
                  {copied ? "Link copied ✓" : "Copy guest link (free)"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`You are invited! Open your card: ${shareLink}`)}`}
                  target="_blank" rel="noreferrer"
                  className="rounded-full border border-sage px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
                >
                  Share on WhatsApp
                </a>
                <Link href="/studio" onClick={saveToStudio}
                  className="rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold-deep transition hover:bg-cream">
                  Open in Studio to finish
                </Link>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <aside className="lg:sticky lg:top-6 lg:self-start">
        {draft ? (
          <CardPreview draft={draft} />
        ) : (
          <div className="mx-auto grid min-h-80 w-full max-w-[340px] place-items-center rounded-t-full border border-dashed border-gold/50 bg-cream/50 px-8 text-center text-sm text-ink/70">
            Your arch card preview will appear here after you build it.
          </div>
        )}
      </aside>
    </div>
  );
}
