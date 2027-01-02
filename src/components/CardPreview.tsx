"use client";

import MotifArt from "@/components/MotifArt";
import type { CardDraft } from "@/lib/templates";
import { categoryById, normalizeCategory, normalizeMotif, paletteByName } from "@/lib/templates";

function formatDateLine(date: string, time: string): string {
  if (!date) return time || "";
  const parsed = new Date(`${date}T${time || "12:00"}:00`);
  if (Number.isNaN(parsed.getTime())) return [date, time].filter(Boolean).join(" · ");
  const datePart = parsed.toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  return time
    ? `${datePart} · ${parsed.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}`
    : datePart;
}

function initialsOf(title: string): string {
  const clean = title.replace(/[!.,]/g, " ").trim();
  const amp = clean.split(/\s*(?:&|\band\b)\s*/i).map((x) => x.trim()).filter(Boolean);
  // Couple: "Ayesha & Bilal" -> "A & B" (each side is one name).
  if (amp.length >= 2 && amp.every((part) => part.split(/\s+/).length === 1)) {
    return `${amp[0][0].toUpperCase()} & ${amp[1][0].toUpperCase()}`;
  }
  const stop = new Set(["of", "the", "for", "a", "an"]);
  const words = clean.split(/[\s&]+/).filter((w) => w && !stop.has(w.toLowerCase()));
  if (words.length >= 2) return `${words[0][0].toUpperCase()}${words[1][0].toUpperCase()}`;
  return (words[0]?.[0] ?? "C").toUpperCase();
}

/**
 * Rich category-aware card preview (v2): every template has its own
 * motif artwork + composition. Preview modal, studio, grid and guest
 * all render this same component, so colours/layout/orientation match.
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
  const motif = normalizeMotif(draft.motif, draft.templateId);
  const dateLine = formatDateLine(draft.date, draft.time);
  const ink = palette.ink ?? (palette.dark ? "#f4ecd9" : palette.deep);
  const initials = initialsOf(draft.title || "CardiGraphy");
  const guestLine = draft.guestName ? `For ${draft.guestName}` : draft.guest || "Dear Guest";
  const isPortrait = motif === "ornate" || motif === "eid-crescent" ||
    (category === "static" && draft.layout === "ornate-portrait");
  const art = <MotifArt motif={motif} accent={accent} deep={palette.deep} mid={palette.mid} soft={palette.soft} />;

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
    ? `radial-gradient(95% 50% at 50% 0%, ${palette.mid} 0%, transparent 62%), linear-gradient(172deg, ${palette.mid} 0%, ${palette.paper} 52%, ${palette.deep} 100%)`
    : `radial-gradient(95% 50% at 50% 0%, ${palette.soft} 0%, transparent 62%), linear-gradient(180deg, #fffdf4 0%, ${palette.paper} 55%, ${palette.soft} 100%)`;

  const radius =
    category === "static" ? "12px"
    : category === "simple" ? "22px"
    : category === "photo" ? "26px"
    : category === "business" ? "18px"
    : motif === "crest" || motif === "mehndi" ? "20px"
    : motif === "rose" ? "16px 16px 20px 20px"
    : draft.layout === "royal-frame" ? "18px"
    : draft.layout === "minimal-modern" ? "26px"
    : draft.layout === "split" ? "20px"
    : wide ? "220px 220px 22px 22px" : "999px 999px 20px 20px";

  const ornament = (
    <div aria-hidden className="card-ornament" style={{ color: accent }}>
      <span className="orn-line" /><span className="orn-diamond" /><span className="orn-dot" /><span className="orn-diamond" /><span className="orn-line" />
    </div>
  );

  const monogram = (size = "h-16 w-16 text-xl") => (
    <div aria-hidden className={`mx-auto grid ${size} shrink-0 place-items-center rounded-full font-serif font-semibold`}
      style={{ background: `radial-gradient(circle at 35% 28%, ${palette.mid}, ${palette.deep} 72%)`, color: "#f7e7bd", boxShadow: `inset 0 0 0 2px ${accent}, inset 0 0 0 5px rgba(247,231,189,.28), 0 10px 22px -10px rgba(20,24,16,.65)`, letterSpacing: "0.04em" }}>
      {initials}
    </div>
  );

  const photoCircle = draft.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={draft.photo} alt={`Photo on the card for ${draft.title || "the occasion"}`} width={112} height={112} loading="lazy" decoding="async" className="mx-auto h-24 w-24 shrink-0 rounded-full object-cover" style={{ boxShadow: `0 0 0 3px ${palette.paper}, 0 0 0 5px ${accent}` }} />
  ) : null;

  const eyebrow = (text: string) => (
    <p className="card-eyebrow font-bold uppercase" style={{ color: palette.dark ? accent : palette.deep, fontFamily: "Inter, system-ui, sans-serif" }}>{text}</p>
  );
  const wording = (
    <p className="card-text-wrap mx-auto max-w-sm text-[0.95rem] leading-relaxed" style={{ color: ink, opacity: 0.96 }}>{draft.wording}</p>
  );
  const whenWhere = (
    <>
      {dateLine ? <p className="mt-4 text-base font-bold tracking-wide" style={{ color: ink }}>{dateLine}</p> : null}
      {draft.venue ? <p className="card-text-wrap mt-1 text-sm font-medium" style={{ color: ink, opacity: 0.88 }}>{draft.venue}</p> : null}
    </>
  );

  let body: React.ReactNode;

  if (category === "static") {
    body = (
      <div className={`static-frame static-${motif} relative`}>
        <span aria-hidden className="corner corner-tl" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-tr" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-bl" style={{ borderColor: accent }} />
        <span aria-hidden className="corner corner-br" style={{ borderColor: accent }} />
        <div className="static-art" style={{ background: `linear-gradient(165deg, ${palette.soft}33, transparent 70%)` }}>{art}</div>
        {eyebrow(draft.subtitle || draft.type)}
        <div className="mt-3">{photoCircle ?? monogram(isPortrait ? "h-[4.5rem] w-[4.5rem] text-2xl" : "h-14 w-14 text-lg")}</div>
        <p className="card-text-wrap mt-3 text-sm italic" style={{ color: ink, opacity: 0.92 }}>{guestLine}</p>
        <h3 className="card-text-wrap mt-1 text-[1.95rem] font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
        {ornament}
        {wording}
        <div className="static-footer">
          {whenWhere}
          <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.3em]" style={{ fontFamily: "Inter, system-ui, sans-serif", color: palette.dark ? accent : palette.deep }}>Static Card · CardiGraphy</p>
        </div>
      </div>
    );
  } else if (category === "simple") {
    body = (
      <div className={`simple-body simple-${motif}`}>
        <div className="simple-art" style={{ background: `linear-gradient(165deg, ${palette.soft}, ${palette.paper} 78%)`, borderBottom: `2px solid ${accent}66` }}>{art}</div>
        <div className="px-6 pb-7 pt-2 text-left">
          <div className="flex items-center justify-between gap-3">
            {eyebrow(`${draft.type} Invitation`)}
            <span aria-hidden className="grid h-10 min-w-10 shrink-0 place-items-center whitespace-nowrap rounded-full px-2 font-serif text-[0.72rem] font-bold" style={{ background: palette.deep, color: "#f7e7bd", boxShadow: `inset 0 0 0 1.5px ${accent}` }}>{initials.replace(/\s/g, "")}</span>
          </div>
          <h3 className="card-text-wrap mt-2 text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
          {draft.subtitle ? <p className="card-text-wrap mt-1 text-base italic" style={{ color: ink, opacity: 0.9 }}>{draft.subtitle}</p> : null}
          <p className="card-text-wrap mt-3 text-sm leading-relaxed" style={{ color: ink, opacity: 0.96 }}>{draft.wording}</p>
          <dl className="simple-details mt-5" style={{ borderColor: `${accent}88` }}>
            {dateLine ? (<div><dt style={{ color: palette.deep }}>When</dt><dd style={{ color: ink }}>{dateLine}</dd></div>) : null}
            {draft.venue ? (<div><dt style={{ color: palette.deep }}>Where</dt><dd style={{ color: ink }}>{draft.venue}</dd></div>) : null}
            <div><dt style={{ color: palette.deep }}>Guest</dt><dd style={{ color: ink }}>{guestLine}</dd></div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
            <span className="rounded-full px-4 py-2 text-xs font-bold" style={{ background: palette.deep, color: "#fff8e6" }}>RSVP below</span>
            {draft.date ? <span className="rounded-full border px-4 py-2 text-xs font-bold" style={{ borderColor: accent, color: ink }}>Add to Calendar below</span> : null}
          </div>
        </div>
      </div>
    );
  } else if (category === "photo") {
    body = (
      <div className={`photo-full-body photo-${motif}`}>
        <div className="photo-hero-band" style={{ background: draft.photo ? undefined : `linear-gradient(160deg, ${palette.mid}, ${palette.deep} 80%)` }}>
          {draft.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={draft.photo} alt={`Photo on the card for ${draft.title || "the occasion"}`} loading="lazy" decoding="async" className="photo-hero-img" />
          ) : (
            <>
              <div className="photo-hero-art" aria-hidden>{art}</div>
              <p className="photo-hero-cta" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
                <span aria-hidden>▣</span> Add your photo in the Studio
              </p>
            </>
          )}
          <span aria-hidden className="photo-hero-shade" />
        </div>
        <div className="photo-overlap px-6 pb-8" style={{ background: palette.dark ? `linear-gradient(180deg, ${palette.paper}, ${palette.deep})` : "#fffdf4" }}>
          {eyebrow(draft.subtitle || draft.type)}
          <h3 className="card-text-wrap mt-1 text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
          <p className="card-text-wrap mt-1 text-sm italic" style={{ color: ink, opacity: 0.9 }}>{guestLine}</p>
          {ornament}
          {wording}
          {whenWhere}
        </div>
      </div>
    );
  } else if (category === "business") {
    const logo = draft.photo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={draft.photo} alt={`Logo for ${draft.title || "the business"}`} width={72} height={72} loading="lazy" decoding="async" className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-2xl object-cover" style={{ boxShadow: `0 0 0 2px ${accent}` }} />
    ) : (
      <span aria-hidden className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-2xl font-serif text-2xl font-bold" style={{ background: `radial-gradient(circle at 35% 28%, ${palette.mid}, ${palette.deep} 74%)`, color: "#f7e7bd", boxShadow: `inset 0 0 0 2px ${accent}` }}>{initials}</span>
    );
    const chips = (
      <div className="mt-4 flex flex-wrap gap-2" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        {["Services", "Location", "Contact"].map((chip) => (
          <span key={chip} className="rounded-full border px-3.5 py-1.5 text-xs font-bold" style={{ borderColor: `${accent}aa`, color: ink }}>{chip}</span>
        ))}
      </div>
    );
    if (motif === "business-center") {
      body = (
        <div className="business-center-body px-6 pb-0 pt-6 text-center">
          <div className="business-art">{art}</div>
          <div className="relative z-10 -mt-5 flex justify-center">{logo}</div>
          <p className="mt-3 text-[0.62rem] font-bold uppercase tracking-[0.28em]" style={{ color: palette.dark ? accent : palette.deep, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type}</p>
          <h3 className="business-title mt-1 text-[1.7rem] font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your Business Name"}</h3>
          {draft.subtitle ? <p className="card-text-wrap mt-0.5 text-sm italic" style={{ color: ink, opacity: 0.9 }}>{draft.subtitle}</p> : null}
          <p className="card-text-wrap mx-auto mt-3 max-w-sm text-sm leading-relaxed" style={{ color: ink, opacity: 0.96 }}>{draft.wording}</p>
          <div className="flex justify-center">{chips}</div>
          <div className="business-strip -mx-6 mt-5 px-6 py-3.5" style={{ background: `${accent}2b`, borderTop: `1px solid ${accent}77`, fontFamily: "Inter, system-ui, sans-serif" }}>
            <p className="card-text-wrap text-xs font-bold" style={{ color: ink }}>{draft.venue || "Your address here"}</p>
          </div>
        </div>
      );
    } else if (motif === "business-menu") {
      body = (
        <div className="business-menu-body px-6 py-6 text-center">
          <div className="business-menu-frame" style={{ borderColor: accent }}>
            <div className="business-art">{art}</div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.3em]" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type}</p>
            <h3 className="business-title mt-1 text-[1.8rem] font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your Business Name"}</h3>
            {draft.subtitle ? <p className="card-text-wrap mt-0.5 text-sm italic" style={{ color: ink, opacity: 0.92 }}>{draft.subtitle}</p> : null}
            {ornament}
            <p className="card-text-wrap mx-auto max-w-sm text-sm leading-relaxed" style={{ color: ink, opacity: 0.96 }}>{draft.wording}</p>
            <div className="flex justify-center">{chips}</div>
            <p className="card-text-wrap mt-4 text-xs font-bold" style={{ color: ink, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.venue || "Your address here"}</p>
          </div>
        </div>
      );
    } else {
      body = (
        <div className="text-left">
          <div className="business-band" style={{ background: `linear-gradient(135deg, ${palette.deep}, ${palette.mid})` }}>
            <div className="business-art business-art-split">{art}</div>
            <div className="relative flex items-center gap-4 px-6 pb-6 pt-1">
              {logo}
              <div className="min-w-0">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.28em]" style={{ color: accent, fontFamily: "Inter, system-ui, sans-serif" }}>{draft.type}</p>
                <h3 className="business-title mt-1 text-2xl font-semibold leading-tight text-[#fff8e6]">{draft.title || "Your Business Name"}</h3>
                {draft.subtitle ? <p className="card-text-wrap mt-0.5 text-sm italic text-[#fff8e6]/90">{draft.subtitle}</p> : null}
              </div>
            </div>
          </div>
          <div className="px-6 py-5">
            <p className="card-text-wrap text-sm leading-relaxed" style={{ color: ink, opacity: 0.96 }}>{draft.wording}</p>
            {chips}
          </div>
          <div className="business-strip px-6 py-3.5" style={{ background: `${accent}2b`, borderTop: `1px solid ${accent}77`, fontFamily: "Inter, system-ui, sans-serif" }}>
            <p className="card-text-wrap text-xs font-bold" style={{ color: ink }}>{draft.venue || "Your address here"}</p>
          </div>
        </div>
      );
    }
  } else {
    body = (
      <div className={`arch-content moving-${motif} relative px-6 pb-8`}>
        <div className="moving-art" aria-hidden style={{ background: `linear-gradient(165deg, ${palette.soft}55, transparent 72%)` }}>{art}</div>
        {eyebrow(draft.subtitle || draft.type)}
        <div className="mt-3">{photoCircle ?? monogram()}</div>
        <p className="card-text-wrap mt-3 text-sm italic" style={{ color: ink, opacity: 0.92 }}>{guestLine}</p>
        <h3 className="card-text-wrap mt-1 text-3xl font-semibold leading-tight" style={{ color: ink }}>{draft.title || "Your names here"}</h3>
        {ornament}
        {wording}
        {whenWhere}
        <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.3em]" style={{ fontFamily: "Inter, system-ui, sans-serif", color: palette.dark ? accent : palette.deep }}>{draft.scene} · CardiGraphy</p>
      </div>
    );
  }

  return (
    <div
      className={`card-preview category-${category} layout-${draft.layout ?? "arch"} motif-card-${motif} ${isPortrait ? "card-portrait" : ""} mx-auto w-full ${category === "simple" || category === "business" ? "text-left" : "text-center"}`}
      data-dark={palette.dark ? "true" : undefined}
      data-category={category}
      data-motif={motif}
      aria-label={`${categoryById(category).name} preview`}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      style={{
        maxWidth: isPortrait ? (wide ? 460 : 330) : wide ? 560 : 340,
        borderRadius: radius,
        background: paperBg,
        boxShadow: `calc(var(--tilt-y-num, 0) * -1.2px) calc(28px + var(--tilt-x-num, 0) * 1px) 48px -16px rgba(20,24,16,0.55), inset 0 1px 0 rgba(255,255,255,0.55), inset 0 0 0 1px ${accent}99, inset 0 0 0 7px ${palette.dark ? "rgba(255,248,230,.14)" : palette.paper}, inset 0 0 0 8px ${accent}66`,
        fontFamily: draft.font,
      }}
    >
      {body}
    </div>
  );
}
