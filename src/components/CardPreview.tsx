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

  return (
    <div
      className="card-preview mx-auto w-full overflow-hidden text-center"
      style={{
        maxWidth: wide ? 560 : 340,
        borderRadius: wide ? "220px 220px 22px 22px" : "999px 999px 20px 20px",
        background: `radial-gradient(90% 55% at 50% 6%, ${palette.soft} 0%, transparent 65%), linear-gradient(180deg, #fffdf4 0%, ${palette.paper} 55%, ${palette.soft} 100%)`,
        boxShadow: `0 24px 44px -14px rgba(47,51,36,0.45), inset 0 0 0 1px ${accent}88, inset 0 0 0 7px ${palette.paper}, inset 0 0 0 8px ${accent}55`,
        fontFamily: draft.font,
        transition: "max-width 0.45s ease, border-radius 0.45s ease",
      }}
    >
      <div
        className="relative px-6 pb-8 pt-10"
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

        <p className="card-text-wrap mt-4 text-sm italic" style={{ color: palette.deep }}>
          {draft.guest || "Dear Guest"}
        </p>
        <h3
          className="card-text-wrap mt-1 text-3xl font-semibold leading-tight"
          style={{ color: palette.deep }}
        >
          {draft.title || "Your names here"}
        </h3>
        {draft.subtitle ? (
          <p className="card-text-wrap mt-1 text-sm italic" style={{ color: palette.deep }}>
            {draft.subtitle}
          </p>
        ) : null}

        <div
          aria-hidden
          className="mx-auto my-4 h-px w-24"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />

        <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed text-ink/80">
          {draft.wording}
        </p>

        {dateLine ? (
          <p className="mt-4 text-base font-semibold" style={{ color: palette.deep }}>
            {dateLine}
          </p>
        ) : null}
        {draft.venue ? (
          <p className="card-text-wrap mt-1 text-sm text-ink/70">{draft.venue}</p>
        ) : null}

        <p
          className="mt-5 text-[0.62rem] uppercase tracking-[0.3em] text-ink/70"
          style={{ fontFamily: "Inter, system-ui, sans-serif" }}
        >
          {draft.scene} · CardiGraphy
        </p>
      </div>
    </div>
  );
}
