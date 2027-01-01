"use client";

import type { CardDraft } from "@/lib/templates";
import { paletteByName } from "@/lib/templates";

/**
 * Live arch-card preview in the approved sage/ivory/gold style.
 * Used by the template gallery and the studio editor.
 */
export default function CardPreview({
  draft,
  wide = false,
}: {
  draft: CardDraft;
  wide?: boolean;
}) {
  const palette = paletteByName(draft.paletteName);
  const accent = draft.accent || palette.accent;
  const dateLine = [draft.date, draft.time].filter(Boolean).join(" · ");

  function handlePointer(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const el = e.currentTarget;
    el.style.setProperty("--tilt-y-num", String(((px - 0.5) * 14).toFixed(2)));
    el.style.setProperty("--tilt-x-num", String(((0.5 - py) * 10).toFixed(2)));
    el.style.setProperty("--glare-x", `${Math.round(px * 100)}%`);
    el.style.setProperty("--glare-y", `${Math.round(py * 100)}%`);
  }
  function resetPointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    el.style.setProperty("--tilt-y-num", "0");
    el.style.setProperty("--tilt-x-num", "0");
    el.style.setProperty("--glare-x", "50%");
    el.style.setProperty("--glare-y", "15%");
  }

  return (
    <div
      className={`card-preview layout-${draft.layout ?? "arch"} mx-auto w-full text-center`}
      data-dark={palette.dark ? "true" : undefined}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      style={{
        maxWidth: wide ? 560 : 340,
        borderRadius: draft.layout === "royal-frame" ? "18px" : draft.layout === "minimal-modern" ? "26px" : draft.layout === "split" ? "20px" : draft.layout === "photo-hero" ? "28px 28px 20px 20px" : wide ? "220px 220px 22px 22px" : "999px 999px 20px 20px",
        background: palette.dark
          ? `radial-gradient(90% 55% at 50% 6%, ${palette.mid} 0%, transparent 65%), linear-gradient(170deg, ${palette.mid} 0%, ${palette.paper} 55%, ${palette.deep} 100%)`
          : `radial-gradient(90% 55% at 50% 6%, ${palette.soft} 0%, transparent 65%), linear-gradient(180deg, #fffdf4 0%, ${palette.paper} 55%, ${palette.soft} 100%)`,
        boxShadow: `calc(var(--tilt-y-num, 0) * -1.2px) calc(28px + var(--tilt-x-num, 0) * 1px) 48px -16px rgba(47,51,36,0.55), 1px 1px 0 #e8dcbc, 2px 2px 0 #e0d0a8, 3px 3px 0 #d5c193, 4px 4px 0 #c9b07e, inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px ${accent}88, inset 0 0 0 7px ${palette.paper}, inset 0 0 0 8px ${accent}55, inset 0 0 34px ${accent}22`,
        fontFamily: draft.font,
      }}
    >
      <div
        className="arch-content relative px-6 pb-8 pt-10"
        style={{
          background: `radial-gradient(60% 40% at 50% 22%, ${palette.mid}33, transparent 70%)`,
        }}
      >
        {/* botanical arch leaves */}
        <span className="leaf" style={{ top: "4%", left: "12%", transform: "rotate(-38deg)" }} />
        <span className="leaf" style={{ top: "2%", left: "30%", transform: "rotate(-14deg)" }} />
        <span className="leaf" style={{ top: "2%", right: "30%", transform: "rotate(14deg)" }} />
        <span className="leaf" style={{ top: "4%", right: "12%", transform: "rotate(38deg)" }} />

        <p
          className="text-[0.62rem] font-semibold uppercase tracking-[0.35em]"
          style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}
        >
          {draft.type}
        </p>

        {draft.photo ? (
          // Creator-uploaded photo preview (data URL from their device).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={draft.photo}
            alt={`Photo on the card for ${draft.title || "the occasion"}`}
            width={112}
            height={112}
            loading="lazy"
            decoding="async"
            className="mx-auto mt-4 h-28 w-28 rounded-full object-cover"
            style={{ boxShadow: `0 0 0 3px ${palette.paper}, 0 0 0 5px ${accent}` }}
          />
        ) : (
          <div
            aria-hidden
            className="mx-auto mt-4 grid h-16 w-16 place-items-center rounded-full text-2xl"
            style={{
              background: `radial-gradient(circle at 35% 30%, ${accent}cc, ${accent} 60%, ${palette.deep})`,
              color: "#fff8e6",
              boxShadow: `inset 0 0 0 3px ${palette.paper}88`,
            }}
          >
            {(draft.title.trim()[0] ?? "C").toUpperCase()}
          </div>
        )}

        <p className="card-text-wrap mt-4 text-sm italic" style={{ color: palette.dark ? palette.ink : palette.deep }}>
          {draft.guest || "Dear Guest"}
        </p>
        <h3
          className="card-text-wrap mt-1 text-3xl font-semibold leading-tight"
          style={{ color: palette.dark ? palette.ink : palette.deep }}
        >
          {draft.title || "Your names here"}
        </h3>
        {draft.subtitle ? (
          <p className="card-text-wrap mt-1 text-sm italic" style={{ color: palette.dark ? palette.ink : palette.deep }}>
            {draft.subtitle}
          </p>
        ) : null}

        <div
          aria-hidden
          className="mx-auto my-4 h-px w-24"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />

        <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.88 : undefined }}>
          {draft.wording}
        </p>

        {dateLine ? (
          <p className="mt-4 text-base font-semibold" style={{ color: palette.dark ? palette.ink : palette.deep }}>
            {dateLine}
          </p>
        ) : null}
        {draft.venue ? (
          <p className="card-text-wrap mt-1 text-sm" style={{ color: palette.dark ? palette.ink : undefined, opacity: 0.75 }}>{draft.venue}</p>
        ) : null}

        <p
          className="mt-5 text-[0.62rem] uppercase tracking-[0.3em]"
          style={{ fontFamily: "Inter, system-ui, sans-serif" }}
        >
          {draft.scene} · CardiGraphy
        </p>
      </div>
    </div>
  );
}
