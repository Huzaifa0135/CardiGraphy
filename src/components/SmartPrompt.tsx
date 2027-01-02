"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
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
  type CardType,
} from "@/lib/templates";
import { encodeCard } from "@/lib/share.mjs";
import {
  TOKEN_COSTS,
  makeVariations,
  parsePrompt,
  refinePrompt,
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

const EXAMPLES = [
  "Wedding card for Ayesha and Bilal on 14 February 2027 at 7 pm at Rose Garden Hall, sage and gold, soft piano",
  "Meri beti Zara ki salgirah ka gulabi card banao",
  "Eid Mubarak card with golden lanterns and bells music",
  "Mehndi of Fatima, terracotta colours, dholki night",
];

const REFINE_CHIPS = [
  "Make it pink",
  "Midnight navy and gold",
  "Add bells music",
  "Use script font",
  "Make it a birthday card instead",
];

interface ChatMessage {
  id: number;
  from: "bot" | "user";
  text: string;
  understood?: string[];
}

/**
 * Chatbot card generator. Honest scope: generation runs on the
 * CardiGraphy Smart Prompt engine (keyword understanding over approved
 * templates, English + Roman Urdu). No AI API key is connected, so the
 * UI says plainly that a real AI model connects when the owner adds an
 * AI service/key. Generation itself is fully working end-to-end:
 * prompt -> card -> follow-up refinement -> guest link / Studio.
 */
export default function SmartPrompt() {
  const { wallet, setWallet, loaded } = useWallet();
  const [input, setInput] = useState("");
  const [draft, setDraft] = useState<CardDraft | null>(null);
  const [variations, setVariations] = useState<Variation[]>([]);
  const [varOffset, setVarOffset] = useState(0);
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      from: "bot",
      text: "Assalam-o-Alaikum! Tell me about your card — type, names, date, venue, colours, music — in English or Roman Urdu, and I will generate it for you. Example: “Ayesha aur Bilal ki shaadi ka card, sage and gold”.",
    },
  ]);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  const shareLink = useMemo(() => {
    if (!draft || typeof window === "undefined") return "";
    return `${window.location.origin}/card#c=${encodeCard(draft)}`;
  }, [draft]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function push(msg: Omit<ChatMessage, "id">) {
    setMessages((m) => [...m, { ...msg, id: idRef.current++ }]);
  }

  function botReply(delayMs: number, fn: () => void) {
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setTyping(false);
      fn();
    }, delayMs);
  }

  function generate(prompt: string) {
    const spend = spendTokens(
      wallet,
      TOKEN_COSTS.smartPrompt,
      "Chatbot card generation",
    );
    if (!spend.ok) {
      botReply(500, () =>
        push({
          from: "bot",
          text: `${spend.message} Your card was not generated and no tokens were spent.`,
        }),
      );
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
    const next: CardDraft = {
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
      category: (parsed.category || base.category) as CardDraft["category"],
      layout: (parsed.category === "static" && !parsed.layout ? "ornate-portrait" : parsed.category === "simple" && !parsed.layout ? "simple-list" : parsed.category === "photo" && !parsed.layout ? "photo-full" : parsed.category === "business" && !parsed.layout ? "business-split" : parsed.layout || base.layout) as CardDraft["layout"],
      opening: (parsed.opening || base.opening) as CardDraft["opening"],
      musicChoice: parsed.musicChoice || base.musicChoice,
      updatedAt: Date.now(),
    };
    botReply(900, () => {
      setDraft(next);
      setVariations(makeVariations(CATALOG, 0));
      setVarOffset(0);
      setCopied(false);
      push({
        from: "bot",
        text: `Your card is ready — “${next.title}” (${TOKEN_COSTS.smartPrompt} tokens used). See the preview, pick a design variation below, or just tell me what to change, like “make it pink” or “date 20 March 2027”.`,
        understood: parsed.understood,
      });
    });
  }

  function refine(prompt: string, current: CardDraft) {
    const { patch, understood, changed } = refinePrompt(prompt);
    if (!changed) {
      botReply(600, () =>
        push({
          from: "bot",
          text: "I could not find a change in that message, so your card is unchanged and no tokens were spent. Try: “make it pink”, “change name to Ahmed and Sara”, “venue is Crystal Marquee”, “date 20 March 2027 at 8 pm”, “add bells music”, or “use script font”.",
        }),
      );
      return;
    }
    const spend = spendTokens(
      wallet,
      TOKEN_COSTS.variations,
      "Chatbot card refinement",
    );
    if (!spend.ok) {
      botReply(500, () =>
        push({
          from: "bot",
          text: `${spend.message} Your card was not changed.`,
        }),
      );
      return;
    }
    setWallet(spend.wallet);
    const palette = patch.paletteName
      ? paletteByName(patch.paletteName)
      : null;
    const next: CardDraft = {
      ...current,
      ...(patch.title ? { title: patch.title, name: `${patch.title} card` } : {}),
      ...(patch.subtitle ? { subtitle: patch.subtitle } : {}),
      ...(patch.wording ? { wording: patch.wording } : {}),
      ...(patch.date ? { date: patch.date } : {}),
      ...(patch.time ? { time: patch.time } : {}),
      ...(patch.venue ? { venue: patch.venue } : {}),
      ...(patch.scene ? { scene: patch.scene } : {}),
      ...(patch.category ? { category: patch.category as CardDraft["category"], layout: (patch.layout || (patch.category === "static" ? "ornate-portrait" : patch.category === "simple" ? "simple-list" : patch.category === "photo" ? "photo-full" : patch.category === "business" ? "business-split" : current.layout)) as CardDraft["layout"] } : {}),
      ...(patch.opening ? { opening: patch.opening as CardDraft["opening"] } : {}),
      ...(patch.layout ? { layout: patch.layout as CardDraft["layout"] } : {}),
      ...(patch.musicChoice ? { musicChoice: patch.musicChoice } : {}),
      ...(patch.font ? { font: patch.font } : {}),
      ...(patch.type ? { type: patch.type as CardType } : {}),
      ...(patch.templateId ? { templateId: patch.templateId } : {}),
      ...(palette
        ? { paletteName: palette.name, accent: palette.accent }
        : {}),
      updatedAt: Date.now(),
    };
    botReply(800, () => {
      setDraft(next);
      setCopied(false);
      push({
        from: "bot",
        text: `Done — card updated (${TOKEN_COSTS.variations} tokens). Anything else? You can also copy the guest link or open it in the Studio below.`,
        understood,
      });
    });
  }

  function send(raw?: string) {
    const prompt = (raw ?? input).trim();
    if (!prompt || typing) return;
    push({ from: "user", text: prompt });
    setInput("");
    if (draft) refine(prompt, draft);
    else generate(prompt);
  }

  function newVariations() {
    const spend = spendTokens(
      wallet,
      TOKEN_COSTS.variations,
      "New set of 4 design variations",
    );
    if (!spend.ok) {
      push({ from: "bot", text: spend.message });
      return;
    }
    setWallet(spend.wallet);
    const next = varOffset + 1;
    setVarOffset(next);
    setVariations(makeVariations(CATALOG, next));
    push({
      from: "bot",
      text: `New variation set ready (${TOKEN_COSTS.variations} tokens). Tap one to apply it — free, your words stay unchanged.`,
    });
  }

  function applyVariation(v: Variation) {
    if (!draft) return;
    const palette = paletteByName(v.paletteName);
    setDraft({
      ...draft,
      paletteName: palette.name,
      accent: palette.accent,
      scene: v.scene,
      font: v.font,
      updatedAt: Date.now(),
    });
    setCopied(false);
    push({
      from: "bot",
      text: `Applied “${v.name}” — free, your words unchanged.`,
    });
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
      push({
        from: "bot",
        text: "Guest link copied — send it on WhatsApp and your guest taps the envelope to open the card. Basic sharing is free.",
      });
    } catch {
      push({
        from: "bot",
        text: "Copy failed on this browser — long-press the link below to copy it.",
      });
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

  const nextCost = draft ? TOKEN_COSTS.variations : TOKEN_COSTS.smartPrompt;

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
      <div>
        {/* Chat panel */}
        <section
          aria-label="Card generator chat"
          className="overflow-hidden rounded-3xl border border-sage/25 bg-white/70 shadow-[0_24px_50px_-24px_rgba(47,51,36,0.45)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sage/20 bg-cream/70 px-5 py-3">
            <p className="font-serif text-lg text-sage-deep">
              CardiGraphy <span className="text-gold-deep">Card Chat</span>
            </p>
            <p className="text-xs text-ink/70">
              Wallet:{" "}
              <strong className="text-sage-deep">
                {loaded ? wallet.balance : "…"} tokens
              </strong>{" "}
              ·{" "}
              <Link href="/plans" className="font-semibold text-gold-deep underline">
                Token plans
              </Link>
            </p>
          </div>

          <div
            ref={scrollRef}
            className="max-h-[480px] space-y-3 overflow-y-auto px-4 py-4 sm:px-5"
            aria-live="polite"
          >
            {messages.map((m) =>
              m.from === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[92%] break-words rounded-2xl sm:max-w-[85%] rounded-br-md bg-sage-deep px-4 py-2.5 text-sm leading-relaxed text-ivory shadow">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="flex justify-start">
                  <div className="max-w-[94%] break-words rounded-2xl sm:max-w-[88%] rounded-bl-md border border-gold/35 bg-ivory px-4 py-2.5 text-sm leading-relaxed text-ink/85 shadow-sm">
                    <p>{m.text}</p>
                    {m.understood && m.understood.length > 0 ? (
                      <ul className="mt-2 list-disc space-y-0.5 pl-5 text-xs text-ink/70">
                        {m.understood.map((u) => (
                          <li key={u}>{u}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              ),
            )}
            {typing ? (
              <div className="flex justify-start" aria-label="Card Chat is typing">
                <p className="chat-typing flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-gold/35 bg-ivory px-4 py-3 shadow-sm">
                  <span />
                  <span />
                  <span />
                </p>
              </div>
            ) : null}
          </div>

          <div className="border-t border-sage/20 px-4 py-3 sm:px-5">
            <div className="flex flex-wrap gap-2">
              {(draft ? REFINE_CHIPS : EXAMPLES).map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={typing}
                  onClick={() => send(chip)}
                  className="rounded-full border border-sage/35 bg-white/80 px-3 py-1.5 text-left text-xs font-medium text-sage-deep transition hover:border-gold hover:bg-cream disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
            <form
              className="mt-3 flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <label className="sr-only" htmlFor="card-chat-input">
                {draft ? "Tell the chat what to change" : "Describe your card"}
              </label>
              <textarea
                id="card-chat-input"
                rows={2}
                className={`${inputClass} min-h-12 min-w-0 flex-1 resize-none`}
                placeholder={
                  draft
                    ? "Tell me what to change… e.g. make it pink, date 20 March 2027"
                    : "Describe your card… e.g. shaadi card for Ayesha and Bilal, sage and gold"
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                className="shrink-0 rounded-full bg-sage-deep px-5 py-3 text-sm font-semibold text-ivory shadow transition hover:bg-sage disabled:opacity-50"
              >
                {draft ? "Update" : "Generate"} · {nextCost} tokens
              </button>
            </form>
            <p className="mt-2 text-xs leading-relaxed text-ink/70">
              Cost is shown before you spend ({TOKEN_COSTS.smartPrompt} tokens
              to generate, {TOKEN_COSTS.variations} to refine; demo wallet on
              this device, no real money yet). Generation uses the CardiGraphy
              Smart Prompt engine over approved templates (not real AI yet) — a real AI model
              connects when the owner adds an AI service/key.
            </p>
          </div>
        </section>

        {draft ? (
          <>
            <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-xl text-sage-deep">
                  Four design variations
                </h2>
                <button
                  type="button"
                  onClick={newVariations}
                  className="rounded-full border border-gold px-4 py-2 text-sm font-semibold text-gold-deep transition hover:bg-cream"
                >
                  New set · {TOKEN_COSTS.variations} tokens
                </button>
              </div>
              <p className="mt-1 text-xs text-ink/70">
                First set included with your card. Applying a variation is
                free and never changes your words.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {variations.map((v) => {
                  const p = paletteByName(v.paletteName);
                  const active =
                    draft.paletteName === v.paletteName &&
                    draft.scene === v.scene;
                  return (
                    <button
                      key={`${v.paletteName}-${v.scene}-${v.font}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => applyVariation(v)}
                      className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 ${
                        active
                          ? "border-gold bg-cream"
                          : "border-sage/25 bg-ivory"
                      }`}
                    >
                      <span className="flex gap-1.5" aria-hidden>
                        {[p.deep, p.mid, p.soft, p.accent].map((c) => (
                          <span
                            key={c}
                            className="h-5 w-5 rounded-full border border-black/10"
                            style={{ background: c }}
                          />
                        ))}
                      </span>
                      <span className="mt-2 block font-serif text-base text-sage-deep">
                        {v.name}
                      </span>
                      <span className="block text-xs text-ink/70">
                        {v.scene}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <h2 className="font-serif text-xl text-sage-deep">
                Share your card
              </h2>
              <p className="mt-1 text-sm text-ink/70">
                Basic guest-link sharing is free. Premium publish (
                {TOKEN_COSTS.premiumPublish} tokens) arrives with the
                accounts &amp; payments phase — it is not charged now.
              </p>
              <p className="mt-3 break-all rounded-xl bg-cream/80 px-3 py-2 text-xs text-ink/70">
                {shareLink}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copyLink}
                  className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
                >
                  {copied ? "Link copied ✓" : "Copy guest link (free)"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`You are invited! Open your card: ${shareLink}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-sage px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
                >
                  Share on WhatsApp
                </a>
                <Link
                  href="/studio"
                  onClick={saveToStudio}
                  className="rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold-deep transition hover:bg-cream"
                >
                  Open in Studio to finish
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(null);
                    setVariations([]);
                    push({
                      from: "bot",
                      text: "Starting fresh — describe your next card and I will generate it.",
                    });
                  }}
                  className="rounded-full border border-sage/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
                >
                  New card
                </button>
              </div>
            </div>

            <details className="mt-6 rounded-3xl border border-sage/25 bg-white/60 p-5">
              <summary className="cursor-pointer font-serif text-xl text-sage-deep">
                Edit details manually
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="sp-title">
                    Title / names
                  </label>
                  <input
                    id="sp-title"
                    className={`${inputClass} mt-1`}
                    value={draft.title}
                    onChange={(e) => update({ title: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="sp-subtitle">
                    Subtitle
                  </label>
                  <input
                    id="sp-subtitle"
                    className={`${inputClass} mt-1`}
                    value={draft.subtitle}
                    onChange={(e) => update({ subtitle: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="sp-wording">
                    Wording
                  </label>
                  <textarea
                    id="sp-wording"
                    className={`${inputClass} mt-1 min-h-20`}
                    value={draft.wording}
                    onChange={(e) => update({ wording: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sp-date">
                    Date
                  </label>
                  <input
                    id="sp-date"
                    type="date"
                    className={`${inputClass} mt-1`}
                    value={draft.date}
                    onChange={(e) => update({ date: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sp-time">
                    Time
                  </label>
                  <input
                    id="sp-time"
                    type="time"
                    className={`${inputClass} mt-1`}
                    value={draft.time}
                    onChange={(e) => update({ time: e.target.value })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor="sp-venue">
                    Venue
                  </label>
                  <input
                    id="sp-venue"
                    className={`${inputClass} mt-1`}
                    value={draft.venue}
                    onChange={(e) => update({ venue: e.target.value })}
                  />
                </div>
              </div>
            </details>
          </>
        ) : null}
      </div>

      <aside className="lg:sticky lg:top-6 lg:self-start">
        {draft ? (
          <>
            <CardPreview draft={draft} />
            <p className="mt-3 text-center text-xs text-ink/70">
              Move your pointer over the card — the gold foil shine follows.
              Your guest sees it rise out of the sealed envelope.
            </p>
          </>
        ) : (
          <div className="mx-auto grid min-h-72 w-full max-w-[340px] px-6 sm:min-h-80 sm:px-8 place-items-center rounded-t-full border border-dashed border-gold/50 bg-cream/50 px-8 text-center text-sm text-ink/70">
            Your generated 3D card will appear here. Just describe it in the
            chat.
          </div>
        )}
      </aside>
    </div>
  );
}
