"use client";

import type { CardDraft } from "@/lib/templates";
import { categoryById, normalizeCategory, paletteByName } from "@/lib/templates";

/**
 * Rich category-aware card preview.
 * moving = arch 3D card; static = ornate/minimal portrait;
 * simple = clean details list; photo = full-bleed hero;
 * business = logo band + contact strip.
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
  const category = normalizeCategory(draft.category);
  const dateLine = [draft.date, draft.time].filter(Boolean).join(" · ");
  const ink = palette.dark ? palette.ink : palette.deep;
  const initial = (draft.title.trim()[0] ?? "C").toUpperCase();

  function handlePointer(e: React.PointerEvent<HTMLDivElement>) {
    if (category !== "moving") return;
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

  const paperBg = palette.dark
    ? `radial-gradient(90% 55% at 50% 6%, ${palette.mid} 0%, transparent 65%), linear-gradient(170deg, ${palette.mid} 0%, ${palette.paper} 55%, ${palette.deep} 100%)`
    : `radial-gradient(90% 55% at 50% 6%, ${palette.soft} 0%, transparent 65%), linear-gradient(180deg, #fffdf4 0%, ${palette.paper} 55%, ${palette.soft} 100%)`;

  const radius =
    category === "static" ? "10px"
    : category === "simple" ? "22px"
    : category === "photo" ? "26px"
    : category === "business" ? "18px"
    : draft.layout === "royal-frame" ? "18px"
    : draft.layout === "minimal-modern" ? "26px"
    : draft.layout === "split" ? "20px"
    : draft.layout === "photo-hero" ? "28px 28px 20px 20px"
    : wide ? "220px 220px 22px 22px" : "999px 999px 20px 20px";

  const ornament = (
    <div aria-hidden className="card-ornament" style={{ color: accent }}>
      <span className="orn-line" /><span className="orn-diamond" /><span className="orn-dot" /><span className="orn-diamond" /><span className="orn-line" />
    </div>
  );

  const monogram = (size = "h-16 w-16 text-2xl") => (
    <div aria-hidden className={`mx-auto grid ${size} place-items-center rounded-full font-serif`}
      style={{ background: `radial-gradient(circle at 35% 30%, ${accent}cc, ${accent} 60%, ${palette.deep})`, color: "#fff8e6", boxShadow: `inset 0 0 0 3px ${palette.paper}88, 0 10px 22px -10px rgba(47,51,36,.6)` }}>
      {initial}
    </div>
  );

  let body: React.ReactNode;

  if (category === "static") {
    body = (
      <div className="static-frame relative px-7 pb-9 pt-9">
        <span aria-hidden className="corner corner-tl" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-tr" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-bl" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-br" style={{ borderColor: accent }} />
        <p className="card-eyebrow font-semibold uppercase" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.subtitle || draft.type}</p>
        <div className="mt-5">{draft.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={draft.photo} alt={`Photo on the card for ${draft.title || "the occasion"}`} width={112} height={112} loading="lazy" decoding="async" className="mx-auto h-24 w-24 rounded-full object-cover" style={{ boxShadow: `0 0 0 3px ${palette.paper}, 0 0 0 5px ${accent}` }} />
        ) : monogram()}</div>
        <p className="card-text-wrap mt-5 text-sm italic" style={{ color: ink }}>{draft.guest || "Dear Guest"}</p>
        <h3 className="card-text-wrap mt-2 text-[1.9rem] font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
        {ornament}
        <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.9 : undefined }}>{draft.wording}</p>
        {dateLine ? <p className="mt-5 text-base font-semibold tracking-wide" style={{ color: ink }}>{dateLine}</p> : null}
        {draft.venue ? <p className="card-text-wrap mt-1 text-sm" style={{ color: ink, opacity: 0.8 }}>{draft.venue}</p> : null}
        <p className="mt-6 text-[0.62rem] uppercase tracking-[0.3em]" style={{ fontFamily: "Inter, system-ui, sans-serif", color: accent }}>Static Card · CardiGraphy</p>
      </div>
    );
  } else if (category === "simple") {
    body = (
      <div className="px-6 pb-7 pt-7 text-left">
        <div className="flex items-center justify-between gap-3">
          <p className="card-eyebrow font-semibold uppercase" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type} Invitation</p>
          <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-serif text-lg" style={{ background: palette.deep, color: "#fff8e6" }}>{initial}</span>
        </div>
        <h3 className="card-text-wrap mt-3 text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
        {draft.subtitle ? <p className="card-text-wrap mt-1 text-base italic" style={{ color: ink, opacity: 0.85 }}>{draft.subtitle}</p> : null}
        <p className="card-text-wrap mt-3 text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.9 : undefined }}>{draft.wording}</p>
        <dl className="simple-details mt-5" style={{ borderColor: `${accent}66` }}>
          {dateLine ? (<div><dt style={{ color: accent }}>When</dt><dd style={{ color: ink }}>{dateLine}</dd></div>) : null}
          {draft.venue ? (<div><dt style={{ color: accent }}>Where</dt><dd style={{ color: ink }}>{draft.venue}</dd></div>) : null}
          <div><dt style={{ color: accent }}>Guest</dt><dd style={{ color: ink }}>{draft.guestName || draft.guest || "Dear Guest"}</dd></div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-2" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
          <span className="rounded-full px-4 py-2 text-xs font-bold" style={{ background: palette.deep, color: "#fff8e6" }}>Open in Maps</span>
          <span className="rounded-full border px-4 py-2 text-xs font-bold" style={{ borderColor: accent, color: ink }}>RSVP</span>
          <span className="rounded-full border px-4 py-2 text-xs font-bold" style={{ borderColor: `${accent}88`, color: ink }}>Add to Calendar</span>
        </div>
      </div>
    );
  } else if (category === "photo") {
    body = (
      <div className="photo-full-body">
        <div className="photo-hero-band" style={{ background: draft.photo ? undefined : `radial-gradient(80% 90% at 50% 10%, ${accent}55, transparent 60%), linear-gradient(160deg, ${palette.mid}, ${palette.deep} 75%)` }}>
          {draft.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photo} alt={`Photo on the card for ${draft.title || "the occasion"}`} loading="lazy" decoding="async" className="photo-hero-img" />
          ) : (
            <div aria-hidden className="photo-hero-placeholder">
              <span className="font-serif">{initial}</span>
              <small>Add your photo in the Studio</small>
            </div>
          )}
          <span aria-hidden className="photo-hero-shade" />
          <p className="photo-hero-eyebrow" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>{draft.subtitle || draft.type}</p>
        </div>
        <div className="photo-overlap px-6 pb-8" style={{ background: palette.dark ? palette.paper : "#fffdf4" }}>
          <h3 className="card-text-wrap text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
          {ornament}
          <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.9 : undefined }}>{draft.wording}</p>
          {dateLine ? <p className="mt-4 text-base font-semibold" style={{ color: ink }}>{dateLine}</p> : null}
          {draft.venue ? <p className="card-text-wrap mt-1 text-sm" style={{ color: ink, opacity: 0.8 }}>{draft.venue}</p> : null}
        </div>
      </div>
    );
  } else if (category === "business") {
    body = (
      <div className="text-left">
        <div className="business-band px-6 py-6" style={{ background: `linear-gradient(135deg, ${palette.deep}, ${palette.mid})` }}>
          <div className="flex items-center gap-4">
            {draft.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={draft.photo} alt={`Logo for ${draft.title || "the business"}`} width={72} height={72} loading="lazy" decoding="async" className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-2xl object-cover" style={{ boxShadow: `0 0 0 2px ${accent}` }} />
            ) : (
              <span aria-hidden className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-2xl font-serif text-3xl" style={{ background: `radial-gradient(circle at 35% 30%, ${accent}dd, ${accent} 65%, ${palette.deep})`, color: "#fff8e6", boxShadow: "inset 0 0 0 2px rgba(255,248,230,.55)" }}>{initial}</span>
            )}
            <div className="min-w-0">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.28em]" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type}</p>
              <h3 className="card-text-wrap mt-1 text-2xl font-semibold leading-tight text-[#fff8e6]">{draft.title || "Your Business Name"}</h3>
              {draft.subtitle ? <p className="card-text-wrap mt-0.5 text-sm italic text-[#fff8e6]/85">{draft.subtitle}</p> : null}
            </div>
          </div>
        </div>
        <div className="px-6 py-5">
          <p className="card-text-wrap text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.92 : undefined }}>{draft.wording}</p>
          <div className="mt-4 flex flex-wrap gap-2" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
            {["Services", "Location", "Contact"].map((chip) => (
              <span key={chip} className="rounded-full border px-3.5 py-1.5 text-xs font-bold" style={{ borderColor: `${accent}99`, color: ink }}>{chip}</span>
            ))}
          </div>
        </div>
        <div className="business-strip px-6 py-3.5" style={{ background: `${accent}26`, borderTop: `1px solid ${accent}66`, fontFamily: "Inter, system-ui, sans-serif" }}>
          <p className="card-text-wrap text-xs font-semibold" style={{ color: ink }}>{draft.venue || "Your address here"}{dateLine ? ` · ${dateLine}` : ""}</p>
        </div>
      </div>
    );
  } else {
    body = (
      <div className="arch-content relative px-6 pb-8 pt-10" style={{ background: `radial-gradient(60% 40% at 50% 22%, ${palette.mid}33, transparent 70%)` }}>
        <span className="leaf" style={{ top: "4%", left: "12%", transform: "rotate(-38deg)" }} />
        <span className="leaf" style={{ top: "2%", left: "30%", transform: "rotate(-14deg)" }} />
        <span className="leaf" style={{ top: "2%", right: "30%", transform: "rotate(14deg)" }} />
        <span className="leaf" style={{ top: "4%", right: "12%", transform: "rotate(38deg)" }} />
        <p className="card-eyebrow font-semibold uppercase" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type}</p>
        {draft.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={draft.photo} alt={`Photo on the card for ${draft.title || "the occasion"}`} width={112} height={112} loading="lazy" decoding="async" className="mx-auto mt-4 h-28 w-28 rounded-full object-cover" style={{ boxShadow: `0 0 0 3px ${palette.paper}, 0 0 0 5px ${accent}` }} />
        ) : <div className="mt-4">{monogram()}</div>}
        <p className="card-text-wrap mt-4 text-sm italic" style={{ color: ink }}>{draft.guest || "Dear Guest"}</p>
        <h3 className="card-text-wrap mt-1 text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
        {draft.subtitle ? <p className="card-text-wrap mt-1 text-sm italic" style={{ color: ink }}>{draft.subtitle}</p> : null}
        {ornament}
        <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed" style={{ color: palette.dark ? palette.ink : undefined, opacity: palette.dark ? 0.88 : undefined }}>{draft.wording}</p>
        {dateLine ? <p className="mt-4 text-base font-semibold" style={{ color: ink }}>{dateLine}</p> : null}
        {draft.venue ? <p className="card-text-wrap mt-1 text-sm" style={{ color: ink, opacity: 0.75 }}>{draft.venue}</p> : null}
        <p className="mt-5 text-[0.62rem] uppercase tracking-[0.3em]" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>{draft.scene} · CardiGraphy</p>
      </div>
    );
  }

  return (
    <div
      className={`card-preview category-${category} layout-${draft.layout ?? "arch"} mx-auto w-full ${category === "simple" || category === "business" ? "text-left" : "text-center"}`}
      data-dark={palette.dark ? "true" : undefined}
      data-category={category}
      aria-label={`${categoryById(category).name} preview`}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      style={{
        maxWidth: wide ? 560 : 340,
        borderRadius: radius,
        background: paperBg,
        boxShadow: `calc(var(--tilt-y-num, 0) * -1.2px) calc(28px + var(--tilt-x-num, 0) * 1px) 48px -16px rgba(47,51,36,0.55), 1px 1px 0 #e8dcbc, 2px 2px 0 #e0d0a8, 3px 3px 0 #d5c193, 4px 4px 0 #c9b07e, inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px ${accent}88, inset 0 0 0 7px ${palette.paper}, inset 0 0 0 8px ${accent}55, inset 0 0 34px ${accent}22`,
        fontFamily: draft.font,
      }}
    >
      {body}
    </div>
  );
}
