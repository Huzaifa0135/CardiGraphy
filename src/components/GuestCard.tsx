"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CardPreview from "@/components/CardPreview";
import { BUILT_IN_TUNES, TEMPLATES, categoryById, draftFromTemplate, normalizeCategory, normalizeLayout, normalizeMotif, normalizeOpening, paletteByName, type CardDraft } from "@/lib/templates";
import {
  buildIcs,
  countdownParts,
  decodeCard,
  encodeCard,
  eventDateTime,
  mapsUrl,
  parseEvents,
  type ShareCard,
} from "@/lib/share.mjs";
import {
  LANG_KEY,
  LITE_KEY,
  RSVP_DEMO_KEY,
  dirForLang,
  labelsFor,
  normalizeLang,
  resolveLite,
  validateRsvp,
  type Lang,
} from "@/lib/day4.mjs";

const PETALS = [
  { left: "14%", delay: "3.45s" }, { left: "28%", delay: "3.7s" },
  { left: "42%", delay: "3.55s" }, { left: "58%", delay: "3.85s" },
  { left: "72%", delay: "3.95s" }, { left: "86%", delay: "3.95s" },
];

const LEAVES = [
  { top: "6%", left: "10%", rotate: "-38deg" },
  { top: "3%", left: "26%", rotate: "-14deg" },
  { top: "2%", left: "44%", rotate: "8deg" },
  { top: "3%", right: "26%", rotate: "22deg" },
  { top: "6%", right: "10%", rotate: "44deg" },
  { top: "16%", left: "4%", rotate: "-58deg" },
  { top: "16%", right: "4%", rotate: "62deg" },
] as const;

function useTuneMusic(tuneId: string) {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setPlaying(false);
  }, []);

  const start = useCallback(() => {
    if (timerRef.current !== null) return;
    const tune = BUILT_IN_TUNES.find((t) => t.id === tuneId) ?? BUILT_IN_TUNES[0];
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    ctxRef.current ??= new Ctx();
    const ctx = ctxRef.current;
    void ctx.resume();
    let i = 0;
    const playNote = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = tune.notes[i % tune.notes.length];
      i += 1;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2);
    };
    playNote();
    timerRef.current = window.setInterval(playNote, tune.intervalMs);
    setPlaying(true);
  }, [tuneId]);

  useEffect(
    () => () => {
      stop();
      void ctxRef.current?.close().catch(() => undefined);
      ctxRef.current = null;
    },
    [stop],
  );
  return { playing, start, stop };
}

function formatDateLine(card: ShareCard): string {
  const when = eventDateTime(card.date, card.time);
  if (!when) return "";
  const datePart = when.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  return card.time
    ? `${datePart} · ${when.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}`
    : datePart;
}

export default function GuestCard() {
  const [card, setCard] = useState<ShareCard | null>(null);
  const [checked, setChecked] = useState(false);
  const [open, setOpen] = useState(false);
  const [runId, setRunId] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [now, setNow] = useState(() => new Date());
  const [lang, setLang] = useState<Lang>("en");
  const [lite, setLite] = useState(false);
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpAttending, setRsvpAttending] = useState("yes");
  const [rsvpCount, setRsvpCount] = useState("2");
  const [rsvpNote, setRsvpNote] = useState("");
  const [rsvpMessage, setRsvpMessage] = useState("");
  const t = labelsFor(lang);
  const dragging = useRef<{ px: number; py: number } | null>(null);
  const tiltRaf = useRef<number | null>(null);
  const replayTimer = useRef<number | null>(null);
  const music = useTuneMusic(card?.musicChoice ?? "soft-piano");

  useEffect(
    () => () => {
      if (replayTimer.current !== null) window.clearTimeout(replayTimer.current);
    },
    [],
  );

  // The guest page reads ONLY the link data — no draft/localStorage needed,
  // so the same link opens correctly on any phone.
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(hash);
      const decoded = decodeCard(params.get("c"));
      setCard(decoded);
      if (decoded?.guestName) setRsvpName(decoded.guestName);
      setChecked(true);
      setOpen(false);
      setTilt({ x: 0, y: 0 });
      music.stop();
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // Urdu/English + lite preferences persist on this device; lite defaults
  // on when the device prefers reduced motion (slow phones, Day 4).
  useEffect(() => {
    try {
      setLang(normalizeLang(window.localStorage.getItem(LANG_KEY)));
      setLite(
        resolveLite(
          window.localStorage.getItem(LITE_KEY),
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        ),
      );
    } catch {
      /* defaults are fine */
    }
  }, []);

  const isMoving = !card || normalizeCategory(card.category) === "moving";
  useEffect(() => {
    if (!open && isMoving) return;
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, [open, isMoving]);

  const events = useMemo(() => parseEvents(card?.events ?? ""), [card]);
  const countdown = useMemo(
    () => (card ? countdownParts(eventDateTime(card.date, card.time), now) : null),
    [card, now],
  );

  const toggleLang = () => {
    const next: Lang = lang === "ur" ? "en" : "ur";
    setLang(next);
    try { window.localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
  };

  const toggleLite = () => {
    const next = !lite;
    setLite(next);
    if (next) setTilt({ x: 0, y: 0 });
    try { window.localStorage.setItem(LITE_KEY, next ? "on" : "off"); } catch { /* ignore */ }
  };

  const submitRsvp = () => {
    const { entry, error } = validateRsvp({
      name: rsvpName,
      attending: rsvpAttending,
      count: rsvpCount,
      note: rsvpNote,
    });
    if (error || !entry) {
      setRsvpMessage(error ?? "");
      return;
    }
    try {
      window.localStorage.setItem(RSVP_DEMO_KEY, JSON.stringify(entry));
    } catch { /* still show the honest message */ }
    setRsvpMessage(t.rsvpSaved);
  };

  if (!checked) {
    return <p className="py-20 text-center text-sm text-ink/70">Opening your card…</p>;
  }

  if (!card) {
    const sample = draftFromTemplate(TEMPLATES[0]);
    sample.date = "2027-02-14";
    sample.time = "19:00";
    sample.story = "Two families, one beautiful beginning — this is a sample story.";
    sample.events = "Mehndi | 2027-02-12 | 18:00 | Family home lawn\nWedding | 2027-02-14 | 19:00 | Rose Garden Hall, Bhakkar";
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <div aria-hidden className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage-paper font-serif text-3xl text-gold-deep">C</div>
        <h1 className="mt-6 font-serif text-3xl text-sage-deep">This card link is empty or damaged</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          The link may have been copied incompletely. Please ask the sender to
          share the full link again — or see how a CardiGraphy card opens:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`/card#c=${encodeCard(sample)}`}
            className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
          >
            Open a sample card
          </a>
          <Link href="/templates" className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">
            Create your own card
          </Link>
        </div>
      </div>
    );
  }

  const category = normalizeCategory(card.category);
  const showDetails = open || category !== "moving";
  const palette = paletteByName(card.paletteName);
  const accent = card.accent || palette.accent;
  const dateLine = formatDateLine(card);
  const ics = buildIcs(card);
  const isBusiness = category === "business";
  const shareCardLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: card.title, url });
      else await navigator.clipboard.writeText(url);
    } catch { /* guest cancelled share */ }
  };

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    music.start();
  };

  const replay = () => {
    if (replayTimer.current !== null) window.clearTimeout(replayTimer.current);
    setOpen(false);
    setTilt({ x: 0, y: 0 });
    setRunId((n) => n + 1); // remount: every opening element resets cleanly, no ghost flap
    replayTimer.current = window.setTimeout(() => {
      replayTimer.current = null;
      setOpen(true);
      music.start();
    }, 650);
  };

  const downloadIcs = () => {
    if (!ics) return;
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "cardigraphy-event.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      dir={dirForLang(lang)}
      className={lite ? "lite-mode" : undefined}
      style={
        {
          "--sage": palette.mid,
          "--sage-deep": palette.deep,
          "--sage-paper": palette.soft,
          "--ivory": palette.paper,
          "--gold": accent,
          "--card-paper": palette.paper,
          "--card-ink": palette.ink ?? "#2f3324",
          "--palette-deep": palette.deep,
          "--palette-mid": palette.mid,
        } as React.CSSProperties
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Switch language / زبان بدلیں"
          className="rounded-full border border-sage-deep/40 bg-white/70 px-4 py-2 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
        >
          {t.language}
        </button>
        {category === "moving" ? (
        <button
          type="button"
          onClick={toggleLite}
          aria-pressed={lite}
          className="rounded-full border border-sage-deep/40 bg-white/70 px-4 py-2 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
        >
          {lite ? t.liteOn : t.liteOff}
        </button>
        ) : null}
      </div>

      {category !== "moving" ? (
        <div className="guest-category mx-auto max-w-2xl text-center">
          <span className={`category-badge category-badge-${category}`}>{categoryById(category).badge}</span>
          <div className="mt-5">
            <CardPreview
              wide
              draft={{
                ...draftFromTemplate(TEMPLATES[0]),
                templateId: card.templateId,
                category,
                type: (card.type || "Greeting") as CardDraft["type"],
                title: card.title,
                subtitle: card.subtitle,
                wording: card.wording,
                date: card.date,
                time: card.time,
                venue: card.venue,
                guest: card.guest,
                guestName: card.guestName,
                story: card.story,
                events: card.events,
                scene: card.scene,
                motif: normalizeMotif(card.motif, card.templateId),
                opening: normalizeOpening(card.opening),
                layout: normalizeLayout(card.layout),
                font: card.font,
                paletteName: card.paletteName,
                accent: card.accent,
                photo: "",
                musicChoice: card.musicChoice,
              }}
            />
          </div>
          {card.musicChoice ? (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button type="button" aria-pressed={music.playing}
                onClick={() => (music.playing ? music.stop() : music.start())}
                className="rounded-full bg-sage-deep px-5 py-2 text-sm font-semibold text-ivory transition hover:bg-sage">
                {music.playing ? t.muteMusic : t.playMusic}
              </button>
            </div>
          ) : null}
          <p className="mt-3 text-xs text-ink/70">{categoryById(category).note}</p>
        </div>
      ) : (
      <div className="envelope-stage">
        <div
          key={runId}
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-label={
            open
              ? "Opened invitation card. Use arrow keys to tilt the card."
              : "Tap anywhere to open the envelope"
          }
          className={`envelope opening-${normalizeOpening(card.opening)} ${open ? "is-open" : ""}`}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault(); // Space must open, not scroll the page
              handleOpen();
            }
            // Keyboard alternative to drag-rotate once the card is open.
            if (open && e.key.startsWith("Arrow")) {
              e.preventDefault();
              setTilt((t) => ({
                x: Math.max(-12, Math.min(12, t.x + (e.key === "ArrowUp" ? 3 : e.key === "ArrowDown" ? -3 : 0))),
                y: Math.max(-18, Math.min(18, t.y + (e.key === "ArrowRight" ? 4 : e.key === "ArrowLeft" ? -4 : 0))),
              }));
            }
          }}
        >
          {!lite && PETALS.map((p, i) => (
            <span key={i} className="petal" style={{ left: p.left, animationDelay: p.delay }} />
          ))}
          <div className="env-interior" aria-hidden="true"><span className="mouth-liner" /><span className="mouth-wall mouth-wall-l" /><span className="mouth-wall mouth-wall-r" /><span className="mouth-shadow" /></div>

          <div className="card-window">
          <div
            className={`arch-card layout-${normalizeLayout(card.layout)}`}
            data-dark={palette.dark ? "true" : undefined}
            style={{
              fontFamily: card.font || undefined,
              ["--tilt-x" as string]: `${lite ? 0 : tilt.x}deg`,
              ["--tilt-y" as string]: `${lite ? 0 : tilt.y}deg`,
              ["--tilt-x-num" as string]: lite ? 0 : tilt.x,
              ["--tilt-y-num" as string]: lite ? 0 : tilt.y,
              ["--glare-x" as string]: `${50 + (lite ? 0 : tilt.y) * 2.2}%`,
              ["--glare-y" as string]: `${22 - (lite ? 0 : tilt.x) * 2}%`,
            }}
            onPointerDown={(e) => {
              if (open && !lite) dragging.current = { px: e.clientX, py: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!open || !dragging.current) return;
              const dx = e.clientX - dragging.current.px;
              const dy = e.clientY - dragging.current.py;
              if (tiltRaf.current !== null) return;
              tiltRaf.current = requestAnimationFrame(() => { tiltRaf.current = null; setTilt({
                x: Math.max(-12, Math.min(12, -dy / 6)),
                y: Math.max(-18, Math.min(18, dx / 5)),
              }); });
            }}
            onPointerUp={() => { dragging.current = null; }}
            onPointerLeave={() => { dragging.current = null; }}
          >
            <div className="card-cover" aria-hidden="true">
              <span className="cover-face cover-front">
                <span className="cover-monogram">{(card.title.trim()[0] ?? "C").toUpperCase()}</span>
                <span className="cover-names">{card.title}</span>
                <span className="cover-rule" />
                <span className="cover-note">With love, for you</span>
              </span>
              <span className="cover-face cover-inside">
                <span className="cover-inside-note">You are warmly invited…</span>
              </span>
              <span className="cover-spine" />
            </div>
            <div className="botanical-arch" aria-hidden="true">
              {LEAVES.map((leaf, i) => (
                <span key={i} className="leaf" style={{ ...leaf, transform: `rotate(${leaf.rotate})` }} />
              ))}
            </div>
            <div className="arch-content relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
              {card.subtitle ? (
                <p className="reveal-line card-text-wrap card-eyebrow max-w-full font-semibold uppercase text-gold-deep">
                  {card.subtitle}
                </p>
              ) : null}
              <h1 className="reveal-line card-text-wrap mt-3 max-w-full font-serif text-3xl leading-tight text-sage-deep sm:text-4xl">
                {card.title}
              </h1>
              <div className="reveal-line mt-4 h-px w-24 bg-gold/70" />
              {card.wording ? (
                <p className="reveal-line card-text-wrap mt-4 max-w-full font-serif text-base italic text-ink/80">
                  {card.wording}
                </p>
              ) : null}
              {dateLine ? (
                <p className="reveal-line mt-3 text-sm font-semibold tracking-wide text-sage-deep">
                  {dateLine}
                </p>
              ) : null}
              {card.venue ? (
                <p className="reveal-line card-text-wrap mt-1 max-w-full text-xs text-ink/70">
                  {card.venue}
                </p>
              ) : null}
            </div>
          </div>
          </div>

          <div className="wax-seal" aria-hidden="true">
            <span className="seal-half seal-half-l" /><span className="seal-half seal-half-r" /><span className="seal-crack-line" />{(card.title.trim()[0] ?? "C").toUpperCase()}<span className="seal-shard shard-1" aria-hidden="true" /><span className="seal-shard shard-2" aria-hidden="true" /><span className="seal-shard shard-3" aria-hidden="true" /><span className="seal-shard shard-4" aria-hidden="true" />
          </div>
          <div className="env-pocket" aria-hidden="true" />
          <div className="envelope-flap" aria-hidden="true">
            <span className="flap-face flap-front"><span className="seal-remnant" /></span>
            <span className="flap-face flap-back" />
          </div>
          <div className="opening-overlay" aria-hidden="true">
            <span className="ov ov-a" /><span className="ov ov-b" />
            <span className="ov ov-c" /><span className="ov ov-d" />
            <span className="ov ov-e" />
          </div>

          {!open && (
            <div className="absolute inset-x-0 bottom-[11%] z-[8] text-center">
              <p className="card-text-wrap px-4 font-serif text-lg italic text-ivory drop-shadow">
                {card.guestName ? t.forGuest(card.guestName) : card.guest || t.dearGuest}
              </p>
              <p className="mt-2 inline-block rounded-full bg-ink/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur">
                {t.tapToOpen}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {open ? (
            <>
              <span aria-live="polite" className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory px-4 py-2 text-xs font-semibold text-gold-deep">
                {music.playing ? (
                  <>
                    <span className="flex items-end gap-[3px]" aria-hidden="true">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="eq-bar" style={{ animationDelay: `${i * 0.18}s` }} />
                      ))}
                    </span>
                    {t.musicPlaying}
                  </>
                ) : (
                  t.musicPaused
                )}
              </span>
              <button
                type="button"
                aria-pressed={music.playing}
                onClick={() => (music.playing ? music.stop() : music.start())}
                className="rounded-full bg-sage-deep px-5 py-2 text-sm font-semibold text-ivory transition hover:bg-sage"
              >
                {music.playing ? t.muteMusic : t.playMusic}
              </button>
              <button
                type="button"
                onClick={replay}
                className="rounded-full border border-sage-deep/40 px-5 py-2 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
              >
                {t.replay}
              </button>
              {!lite && <span className="text-xs text-ink/70">{t.dragHint}</span>}
            </>
          ) : (
            <p className="text-sm text-ink/70">{t.oneLink}</p>
          )}
        </div>
      </div>
      )}

      {showDetails ? (
        <div className="mx-auto mt-14 max-w-3xl space-y-6 pb-4">
          {countdown && !isBusiness ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6 text-center">
              <h2 className="font-serif text-xl text-sage-deep">
                {countdown.passed ? t.celebrationBegun : t.countingDown}
              </h2>
              {!countdown.passed ? (
                <div className="mt-4 flex justify-center gap-2 sm:gap-3">
                  {(
                    [
                      [t.days, countdown.days],
                      [t.hours, countdown.hours],
                      [lang === "ur" ? t.minutes : "Min", countdown.minutes],
                      [lang === "ur" ? t.seconds : "Sec", countdown.seconds],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="w-[3.4rem] min-w-0 rounded-2xl bg-sage-paper/70 px-1 py-3 min-[375px]:w-14 sm:w-16 sm:px-2">
                      <p className="font-serif text-2xl text-sage-deep">{value}</p>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-ink/70">{label}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}

          {card.story && !isBusiness ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6 text-center">
              <h2 className="font-serif text-xl text-sage-deep">{t.ourStory}</h2>
              <p className="mx-auto mt-3 max-w-xl whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {card.story}
              </p>
            </section>
          ) : null}

          {events.length > 0 && !isBusiness ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6">
              <h2 className="text-center font-serif text-xl text-sage-deep">{t.functionsEvents}</h2>
              <ul className="mt-4 space-y-3">
                {events.map((event, i) => (
                  <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-sage-paper/50 px-4 py-3">
                    <span className="font-serif text-base text-sage-deep">{event.name}</span>
                    <span className="text-sm text-ink/70">
                      {[event.date, event.time ? new Date(`2000-01-01T${event.time}:00`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }) : "", event.venue].filter(Boolean).join(" · ")}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {card.venue || ics ? (
            <section className="rounded-3xl border border-gold/40 bg-cream/60 p-6 text-center">
              {card.venue ? (
                <>
                  <h2 className="font-serif text-xl text-sage-deep">{isBusiness ? "Visit / Contact" : t.venue}</h2>
                  <p className="mt-2 text-sm text-ink/75">{card.venue}</p>
                </>
              ) : null}
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {card.venue ? (
                  <a
                    href={mapsUrl(card.venue)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
                  >
                    {t.openMaps}
                  </a>
                ) : null}
                {isBusiness ? (
                  <>
                    <button type="button" onClick={shareCardLink}
                      className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">
                      Share this card
                    </button>
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${card.title} — ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                      target="_blank" rel="noreferrer"
                      className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">
                      WhatsApp
                    </a>
                  </>
                ) : null}
                {ics && !isBusiness ? (
                  <button
                    type="button"
                    onClick={downloadIcs}
                    className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
                  >
                    {t.addToCalendar}
                  </button>
                ) : null}
              </div>
            </section>
          ) : null}

          {!isBusiness ? (
          <section className="rounded-3xl border border-gold/40 bg-white/60 p-6">
            <h2 className="text-center font-serif text-xl text-sage-deep">{t.rsvpTitle}</h2>
            <p className="mx-auto mt-2 max-w-xl text-center text-xs leading-relaxed text-ink/70">
              {t.rsvpDemoNote}
            </p>
            <div className="mx-auto mt-4 grid max-w-xl gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-sage-deep" htmlFor="rsvp-name">{t.yourName}</label>
                <input id="rsvp-name" value={rsvpName} onChange={(e) => setRsvpName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink sm:text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/40" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-sage-deep" htmlFor="rsvp-attending">{t.attending}</label>
                <select id="rsvp-attending" value={rsvpAttending} onChange={(e) => setRsvpAttending(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink sm:text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/40">
                  <option value="yes">{t.yesAttending}</option>
                  <option value="no">{t.notAttending}</option>
                </select>
              </div>
              {rsvpAttending === "yes" ? (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-sage-deep" htmlFor="rsvp-count">{t.guestCount}</label>
                  <input id="rsvp-count" type="number" min={1} max={50} value={rsvpCount}
                    onChange={(e) => setRsvpCount(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink sm:text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/40" />
                </div>
              ) : null}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-sage-deep" htmlFor="rsvp-note">{t.note}</label>
                <textarea id="rsvp-note" rows={2} value={rsvpNote} onChange={(e) => setRsvpNote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink sm:text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/40" />
              </div>
            </div>
            <div className="mt-4 text-center">
              <button type="button" onClick={submitRsvp}
                className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
                {t.saveRsvp}
              </button>
              {rsvpMessage ? (
                <p aria-live="polite" className="mt-3 text-sm font-semibold text-sage-deep">{rsvpMessage}</p>
              ) : null}
            </div>
          </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
