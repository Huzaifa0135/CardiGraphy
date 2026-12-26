"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BUILT_IN_TUNES, TEMPLATES, draftFromTemplate, paletteByName } from "@/lib/templates";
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

const PETALS = [
  { left: "8%", delay: "1.6s" }, { left: "18%", delay: "2.4s" },
  { left: "30%", delay: "1.9s" }, { left: "44%", delay: "2.9s" },
  { left: "56%", delay: "2.1s" }, { left: "68%", delay: "3.2s" },
  { left: "80%", delay: "1.7s" }, { left: "90%", delay: "2.6s" },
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

  useEffect(() => stop, [stop]);
  return { playing, start, stop };
}

function formatDateLine(card: ShareCard): string {
  const when = eventDateTime(card.date, card.time);
  if (!when) return "";
  const datePart = when.toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  return card.time
    ? `${datePart} · ${when.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`
    : datePart;
}

export default function GuestCard() {
  const [card, setCard] = useState<ShareCard | null>(null);
  const [checked, setChecked] = useState(false);
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [now, setNow] = useState(() => new Date());
  const dragging = useRef<{ px: number; py: number } | null>(null);
  const music = useTuneMusic(card?.musicChoice ?? "soft-piano");

  // The guest page reads ONLY the link data — no draft/localStorage needed,
  // so the same link opens correctly on any phone.
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(hash);
      setCard(decodeCard(params.get("c")));
      setChecked(true);
      setOpen(false);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const events = useMemo(() => parseEvents(card?.events ?? ""), [card]);
  const countdown = useMemo(
    () => (card ? countdownParts(eventDateTime(card.date, card.time), now) : null),
    [card, now],
  );

  if (!checked) {
    return <p className="py-20 text-center text-sm text-ink/65">Opening your card…</p>;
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

  const palette = paletteByName(card.paletteName);
  const accent = card.accent || palette.accent;
  const dateLine = formatDateLine(card);
  const ics = buildIcs(card);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
    music.start();
  };

  const replay = () => {
    setOpen(false);
    setTilt({ x: 0, y: 0 });
    window.setTimeout(() => {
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
      style={
        {
          "--sage": palette.mid,
          "--sage-deep": palette.deep,
          "--sage-paper": palette.soft,
          "--ivory": palette.paper,
          "--gold": accent,
        } as React.CSSProperties
      }
    >
      <div className="envelope-stage">
        <div
          role="button"
          tabIndex={0}
          aria-label={open ? "Opened invitation card" : "Tap anywhere to open the envelope"}
          className={`envelope ${open ? "is-open" : ""}`}
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleOpen();
          }}
        >
          {PETALS.map((p, i) => (
            <span key={i} className="petal" style={{ left: p.left, animationDelay: p.delay }} />
          ))}
          <div className="envelope-body" />
          <div className="envelope-flap" />
          <div className="wax-seal" aria-hidden="true">
            {(card.title.trim()[0] ?? "C").toUpperCase()}
          </div>

          <div
            className="arch-card"
            style={{
              fontFamily: card.font || undefined,
              transform: open
                ? `translate(-50%, -46%) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                : undefined,
            }}
            onPointerDown={(e) => {
              if (open) dragging.current = { px: e.clientX, py: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!open || !dragging.current) return;
              const dx = e.clientX - dragging.current.px;
              const dy = e.clientY - dragging.current.py;
              setTilt({
                x: Math.max(-12, Math.min(12, -dy / 6)),
                y: Math.max(-18, Math.min(18, dx / 5)),
              });
            }}
            onPointerUp={() => { dragging.current = null; }}
            onPointerLeave={() => { dragging.current = null; }}
          >
            <div className="botanical-arch" aria-hidden="true">
              {LEAVES.map((leaf, i) => (
                <span key={i} className="leaf" style={{ ...leaf, transform: `rotate(${leaf.rotate})` }} />
              ))}
            </div>
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
              {card.subtitle ? (
                <p className="reveal-line text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold-deep" style={{ transitionDelay: "2s" }}>
                  {card.subtitle}
                </p>
              ) : null}
              <h1 className="reveal-line mt-3 font-serif text-3xl leading-tight text-sage-deep sm:text-4xl" style={{ transitionDelay: "2.15s" }}>
                {card.title}
              </h1>
              <div className="reveal-line mt-4 h-px w-24 bg-gold/70" style={{ transitionDelay: "2.3s" }} />
              {card.wording ? (
                <p className="reveal-line mt-4 font-serif text-base italic text-ink/80" style={{ transitionDelay: "2.45s" }}>
                  {card.wording}
                </p>
              ) : null}
              {dateLine ? (
                <p className="reveal-line mt-3 text-sm font-semibold tracking-wide text-sage-deep" style={{ transitionDelay: "2.6s" }}>
                  {dateLine}
                </p>
              ) : null}
              {card.venue ? (
                <p className="reveal-line mt-1 text-xs text-ink/70" style={{ transitionDelay: "2.75s" }}>
                  {card.venue}
                </p>
              ) : null}
            </div>
          </div>

          {!open && (
            <div className="absolute inset-x-0 bottom-[13%] z-[6] text-center">
              <p className="font-serif text-lg italic text-ivory drop-shadow">
                {card.guest || "For our dear guest"}
              </p>
              <p className="mt-2 inline-block rounded-full bg-ink/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur">
                Tap anywhere to open · With music
              </p>
            </div>
          )}
        </div>

        <div className="mt-40 flex flex-wrap items-center justify-center gap-3 sm:mt-48">
          {open ? (
            <>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ivory px-4 py-2 text-xs font-semibold text-gold-deep">
                {music.playing ? (
                  <>
                    <span className="flex items-end gap-[3px]" aria-hidden="true">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="eq-bar" style={{ animationDelay: `${i * 0.18}s` }} />
                      ))}
                    </span>
                    Music playing
                  </>
                ) : (
                  "Music paused"
                )}
              </span>
              <button
                type="button"
                onClick={() => (music.playing ? music.stop() : music.start())}
                className="rounded-full bg-sage-deep px-5 py-2 text-sm font-semibold text-ivory transition hover:bg-sage"
              >
                {music.playing ? "Mute music" : "Play music"}
              </button>
              <button
                type="button"
                onClick={replay}
                className="rounded-full border border-sage-deep/40 px-5 py-2 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
              >
                Replay opening
              </button>
              <span className="text-xs text-ink/60">Drag the card to rotate it in 3D</span>
            </>
          ) : (
            <p className="text-sm text-ink/65">One link, no app, no account — tap the envelope.</p>
          )}
        </div>
      </div>

      {open && (countdown || card.story || events.length > 0 || card.venue) ? (
        <div className="mx-auto mt-14 max-w-3xl space-y-6 pb-4">
          {countdown ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6 text-center">
              <h2 className="font-serif text-xl text-sage-deep">
                {countdown.passed ? "The celebration has begun" : "Counting down"}
              </h2>
              {!countdown.passed ? (
                <div className="mt-4 flex justify-center gap-3">
                  {(
                    [
                      ["Days", countdown.days],
                      ["Hours", countdown.hours],
                      ["Minutes", countdown.minutes],
                      ["Seconds", countdown.seconds],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label} className="w-16 rounded-2xl bg-sage-paper/70 px-2 py-3">
                      <p className="font-serif text-2xl text-sage-deep">{value}</p>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-ink/60">{label}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              {dateLine ? <p className="mt-3 text-sm text-ink/70">{dateLine}</p> : null}
            </section>
          ) : null}

          {card.story ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6 text-center">
              <h2 className="font-serif text-xl text-sage-deep">Our story</h2>
              <p className="mx-auto mt-3 max-w-xl whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {card.story}
              </p>
            </section>
          ) : null}

          {events.length > 0 ? (
            <section className="rounded-3xl border border-sage/25 bg-white/60 p-6">
              <h2 className="text-center font-serif text-xl text-sage-deep">Functions &amp; events</h2>
              <ul className="mt-4 space-y-3">
                {events.map((event, i) => (
                  <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-sage-paper/50 px-4 py-3">
                    <span className="font-serif text-base text-sage-deep">{event.name}</span>
                    <span className="text-sm text-ink/70">
                      {[event.date, event.time, event.venue].filter(Boolean).join(" · ")}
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
                  <h2 className="font-serif text-xl text-sage-deep">Venue</h2>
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
                    Open in Maps · Directions
                  </a>
                ) : null}
                {ics ? (
                  <button
                    type="button"
                    onClick={downloadIcs}
                    className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
                  >
                    Add to calendar
                  </button>
                ) : null}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
