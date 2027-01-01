"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PETALS = [
  { left: "14%", delay: "3.45s" },
  { left: "28%", delay: "3.7s" },
  { left: "42%", delay: "3.55s" },
  { left: "58%", delay: "3.85s" },
  { left: "72%", delay: "3.95s" },
  { left: "86%", delay: "3.95s" },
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

/** Soft generated piano-like arpeggio; no audio file needed. */
function useSoftMusic() {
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
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    ctxRef.current ??= new Ctx();
    const ctx = ctxRef.current;
    void ctx.resume();
    // Gentle C major add9 arpeggio, slow and quiet.
    const notes = [261.63, 329.63, 392.0, 587.33, 523.25, 392.0];
    let i = 0;
    const playNote = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[i % notes.length];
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
    timerRef.current = window.setInterval(playNote, 950);
    setPlaying(true);
  }, []);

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

export default function EnvelopeHero() {
  const [open, setOpen] = useState(false);
  const [runId, setRunId] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const dragging = useRef<{ px: number; py: number } | null>(null);
  const tiltRaf = useRef<number | null>(null);
  const replayTimer = useRef<number | null>(null);
  const music = useSoftMusic();

  useEffect(
    () => () => {
      if (replayTimer.current !== null) window.clearTimeout(replayTimer.current);
    },
    [],
  );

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

  return (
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
        className={`envelope opening-classic-envelope ${open ? "is-open" : ""}`}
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
        {PETALS.map((p, i) => (
          <span
            key={i}
            className="petal"
            style={{ left: p.left, animationDelay: p.delay }}
          />
        ))}

        <div className="env-interior" aria-hidden="true"><span className="mouth-liner" /><span className="mouth-wall mouth-wall-l" /><span className="mouth-wall mouth-wall-r" /><span className="mouth-shadow" /></div>

        <div className="card-window">
        <div
          className="arch-card layout-arch"
          style={{
            ["--tilt-x" as string]: `${tilt.x}deg`,
            ["--tilt-y" as string]: `${tilt.y}deg`,
            ["--tilt-x-num" as string]: tilt.x,
            ["--tilt-y-num" as string]: tilt.y,
            ["--glare-x" as string]: `${50 + tilt.y * 2.2}%`,
            ["--glare-y" as string]: `${22 - tilt.x * 2}%`,
          }}
          onPointerDown={(e) => {
            if (!open) return;
            dragging.current = { px: e.clientX, py: e.clientY };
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
          onPointerUp={() => {
            dragging.current = null;
          }}
          onPointerLeave={() => {
            dragging.current = null;
          }}
        >
          <div className="card-cover" aria-hidden="true">
            <span className="cover-face cover-front">
              <span className="cover-monogram">A &amp; B</span>
              <span className="cover-names">Ayesha &amp; Bilal</span>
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
              <span
                key={i}
                className="leaf"
                style={{ ...leaf, transform: `rotate(${leaf.rotate})` }}
              />
            ))}
          </div>
          <div className="arch-content relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            <p
              className="reveal-line text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold-deep"
              >
              Together with their families
            </p>
            <h2
              className="reveal-line mt-3 font-serif text-3xl leading-tight text-sage-deep sm:text-4xl"
              >
              Ayesha
              <span className="mx-2 font-serif italic text-gold">&amp;</span>
              Bilal
            </h2>
            <div
              className="reveal-line mt-4 h-px w-24 bg-gold/70"
              />
            <p
              className="reveal-line mt-4 font-serif text-base italic text-ink/80"
              >
              request the honour of your presence
            </p>
            <p
              className="reveal-line mt-3 text-sm font-semibold tracking-wide text-sage-deep"
              >
              Saturday · 14 February 2027 · 7:00 PM
            </p>
            <p
              className="reveal-line mt-1 text-xs text-ink/70"
              >
              Rosewood Gardens, Lahore
            </p>
          </div>
        </div>
        </div>

        <div className="wax-seal" aria-hidden="true">
          <span className="seal-half seal-half-l" /><span className="seal-half seal-half-r" /><span className="seal-crack-line" />C<span className="seal-shard shard-1" aria-hidden="true" /><span className="seal-shard shard-2" aria-hidden="true" /><span className="seal-shard shard-3" aria-hidden="true" /><span className="seal-shard shard-4" aria-hidden="true" />
        </div>
        <div className="env-pocket" aria-hidden="true" />
        <div className="envelope-flap" aria-hidden="true">
          <span className="flap-face flap-front"><span className="seal-remnant" /></span>
          <span className="flap-face flap-back" />
        </div>

        {!open && (
          <div className="absolute inset-x-0 bottom-[11%] z-[8] text-center">
            <p className="font-serif text-lg italic text-ivory drop-shadow">
              For our dear guest
            </p>
            <p className="mt-2 inline-block rounded-full bg-ink/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur">
              Tap anywhere to open · With music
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
                      <span
                        key={i}
                        className="eq-bar"
                        style={{ animationDelay: `${i * 0.18}s` }}
                      />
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
              aria-pressed={music.playing}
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
            <span className="text-xs text-ink/70">
              Drag the card to rotate it in 3D, or focus it and use arrow keys
            </span>
          </>
        ) : (
          <p className="text-sm text-ink/70">
            This is how your guest receives the card — one link, no app, no account.
          </p>
        )}
      </div>
    </div>
  );
}
