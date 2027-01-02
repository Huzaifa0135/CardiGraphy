"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import CardPreview from "@/components/CardPreview";
import {
  BUILT_IN_TUNES,
  CATEGORIES,
  DRAFTS_KEY,
  FONTS,
  LAST_DRAFT_KEY,
  LAYOUTS,
  OPENINGS,
  PALETTES,
  SCENES,
  TEMPLATES,
  categoryById,
  draftFromTemplate,
  normalizeCategory,
  normalizeLayout,
  type CardDraft,
} from "@/lib/templates";
import { encodeCard } from "@/lib/share.mjs";
import QRCode from "qrcode";
import {
  RSVP_LOG_KEY,
  checkCard,
  headcountTotals,
  parseRsvpLog,
  qrPayload,
  rsvpCsv,
  validateRsvp,
  type RsvpEntry,
} from "@/lib/day4.mjs";

function loadDrafts(): CardDraft[] {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    return raw ? (JSON.parse(raw) as CardDraft[]) : [];
  } catch {
    return [];
  }
}

const inputClass =
  "w-full rounded-xl border border-sage/35 bg-white/80 px-3 py-2.5 text-base text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40 sm:text-sm";
const labelClass = "block text-xs font-semibold uppercase tracking-wider text-sage-deep";

export default function StudioEditor() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");

  const [draft, setDraft] = useState<CardDraft>(() =>
    draftFromTemplate(
      TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0],
    ),
  );
  const [drafts, setDrafts] = useState<CardDraft[]>([]);
  const [previewMode, setPreviewMode] = useState<"mobile" | "desktop">("mobile");
  const [message, setMessage] = useState("");
  const [musicUrl, setMusicUrl] = useState("");
  const [playingTune, setPlayingTune] = useState("");
  const [warningsAck, setWarningsAck] = useState(false);
  const [origin, setOrigin] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [rsvpLog, setRsvpLog] = useState<RsvpEntry[]>([]);
  const [logName, setLogName] = useState("");
  const [logAttending, setLogAttending] = useState("yes");
  const [logCount, setLogCount] = useState("2");
  const [logNote, setLogNote] = useState("");

  const audioCtxRef = useRef<AudioContext | null>(null);
  const tuneTimerRef = useRef<number | null>(null);
  const restoredRef = useRef(false);

  const update = useCallback((patch: Partial<CardDraft>) => {
    setWarningsAck(false);
    setDraft((d) => ({ ...d, ...patch, updatedAt: Date.now() }));
  }, []);

  // Restore last draft (unless a template was just chosen from the gallery).
  useEffect(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    setOrigin(window.location.origin);
    try {
      setRsvpLog(parseRsvpLog(window.localStorage.getItem(RSVP_LOG_KEY)));
    } catch { /* empty log is fine */ }
    setDrafts(loadDrafts());
    if (!templateId) {
      try {
        const raw = window.localStorage.getItem(LAST_DRAFT_KEY);
        if (raw) {
          const restored = JSON.parse(raw) as CardDraft;
          setDraft({ ...draftFromTemplate(TEMPLATES[0]), ...restored, category: normalizeCategory(restored.category), layout: normalizeLayout(restored.layout), story: restored.story ?? "", events: restored.events ?? "" });
          setMessage("Your last draft was restored.");
        }
      } catch {
        /* fresh start is fine */
      }
    }
  }, [templateId]);

  // Autosave current work as the last draft.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LAST_DRAFT_KEY, JSON.stringify(draft));
      } catch {
        setMessage(
          "This device's storage is full, so the photo could not be kept in the draft. The rest of your work is still here.",
        );
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, [draft]);

  const stopTune = useCallback(() => {
    if (tuneTimerRef.current !== null) window.clearInterval(tuneTimerRef.current);
    tuneTimerRef.current = null;
    setPlayingTune("");
  }, []);

  useEffect(() => stopTune, [stopTune]);

  // Revoke the uploaded-music object URL when leaving the studio.
  const musicUrlRef = useRef("");
  musicUrlRef.current = musicUrl;
  useEffect(
    () => () => {
      if (musicUrlRef.current) URL.revokeObjectURL(musicUrlRef.current);
    },
    [],
  );

  const playTune = (tuneId: string) => {
    if (playingTune === tuneId) {
      stopTune();
      return;
    }
    stopTune();
    const tune = BUILT_IN_TUNES.find((t) => t.id === tuneId);
    if (!tune) return;
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    audioCtxRef.current ??= new Ctx();
    const ctx = audioCtxRef.current;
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
    tuneTimerRef.current = window.setInterval(playNote, tune.intervalMs);
    setPlayingTune(tuneId);
  };

  const onPhoto = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const original = String(reader.result ?? "");
      // Day 6 image optimization: shrink big phone photos (max 800px) and
      // re-encode as WebP with JPEG fallback, so drafts stop filling
      // localStorage with multi-megabyte originals. Any failure keeps the
      // original photo — the creator never loses their picture.
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, 800 / Math.max(img.naturalWidth, img.naturalHeight));
          if (scale >= 1 && file.size < 300_000) {
            update({ photo: original });
            return;
          }
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("no canvas");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const webp = canvas.toDataURL("image/webp", 0.82);
          update({
            photo: webp.startsWith("data:image/webp")
              ? webp
              : canvas.toDataURL("image/jpeg", 0.85),
          });
        } catch {
          update({ photo: original });
        }
      };
      img.onerror = () => update({ photo: original });
      img.src = original;
    };
    reader.readAsDataURL(file);
  };

  const onMusicUpload = (file: File | undefined) => {
    if (!file) return;
    stopTune();
    if (musicUrl) URL.revokeObjectURL(musicUrl);
    setMusicUrl(URL.createObjectURL(file));
    update({ musicChoice: "upload", musicFileName: file.name });
    setMessage(
      "Your music is ready to preview. It stays on this device for now — permanent music storage comes with accounts in a later phase.",
    );
  };

  const removeMusic = () => {
    if (musicUrl) URL.revokeObjectURL(musicUrl);
    setMusicUrl("");
    update({ musicChoice: "soft-piano", musicFileName: "" });
  };

  const saveDraft = () => {
    const saved: CardDraft = {
      ...draft,
      id: draft.id || `draft-${Date.now()}`,
      name: draft.name.trim() || "Untitled card",
      updatedAt: Date.now(),
    };
    const next = [saved, ...drafts.filter((d) => d.id !== saved.id)];
    try {
      window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
      setDrafts(next);
      setDraft({ ...draftFromTemplate(TEMPLATES[0]), ...saved, story: saved.story ?? "", events: saved.events ?? "" });
      setMessage(`Draft "${saved.name}" saved on this device.`);
    } catch {
      setMessage(
        "Could not save: this device's storage is full. Try removing the photo or an old draft.",
      );
    }
  };

  const loadDraft = (saved: CardDraft) => {
    stopTune();
    if (musicUrl) URL.revokeObjectURL(musicUrl);
    setDraft({ ...draftFromTemplate(TEMPLATES[0]), ...saved, story: saved.story ?? "", events: saved.events ?? "" });
    setMusicUrl("");
    setMessage(
      saved.musicChoice === "upload" && saved.musicFileName
        ? `Draft loaded. Re-add your music file "${saved.musicFileName}" to preview it again.`
        : `Draft "${saved.name}" loaded.`,
    );
  };

  const deleteDraft = (id: string) => {
    const next = drafts.filter((d) => d.id !== id);
    window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
    setDrafts(next);
    setMessage("Draft deleted.");
  };

  const switchTemplate = (id: string) => {
    const template = TEMPLATES.find((t) => t.id === id);
    if (!template) return;
    stopTune();
    if (musicUrl) URL.revokeObjectURL(musicUrl);
    setDraft(draftFromTemplate(template));
    setMusicUrl("");
    setMessage(`Started from the ${template.name} template.`);
  };

  const guestPath = `/card#c=${encodeCard(draft)}`;
  const personalLink = origin ? `${origin}${guestPath}` : guestPath;
  const warnings = checkCard(draft);
  const totals = headcountTotals(rsvpLog);

  // QR pass encodes exactly the personal guest link (Day 4 spec).
  useEffect(() => {
    if (!origin) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
    QRCode.toDataURL(qrPayload(personalLink), {
      width: 320,
      margin: 2,
      color: { dark: "#2f3324", light: "#fbf7ec" },
    })
      .then((url) => { if (!cancelled) setQrDataUrl(url); })
      .catch(() => { if (!cancelled) setQrDataUrl(""); });
    }, 300);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [origin, personalLink]);

  const saveRsvpLog = (next: RsvpEntry[]) => {
    setRsvpLog(next);
    try {
      window.localStorage.setItem(RSVP_LOG_KEY, JSON.stringify(next));
    } catch { /* log stays on screen */ }
  };

  const addLogEntry = () => {
    const { entry, error } = validateRsvp({
      name: logName,
      attending: logAttending,
      count: logCount,
      note: logNote,
    });
    if (error || !entry) {
      setMessage(error ?? "Please check the RSVP entry.");
      return;
    }
    saveRsvpLog([entry, ...rsvpLog]);
    setLogName("");
    setLogNote("");
    setMessage(`Headcount log updated: ${entry.name}.`);
  };

  const exportCsv = () => {
    const url = URL.createObjectURL(
      new Blob([rsvpCsv(rsvpLog)], { type: "text/csv" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "cardigraphy-rsvp-headcount.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyGuestLink = async () => {
    // Mistake checker: warn first, never block after the creator confirms.
    if (warnings.length > 0 && !warningsAck) {
      setWarningsAck(true);
      setMessage(
        `Please check: ${warnings.map((w) => w.message).join(" ")} Press "Copy anyway" if this is correct.`,
      );
      return;
    }
    const link = personalLink;
    try {
      await navigator.clipboard.writeText(link);
      setMessage("Guest link copied — send it to your guest on WhatsApp or anywhere.");
    } catch {
      setMessage(`Copy this guest link: ${link}`);
    }
  };

  return (
    <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_420px]">
      {/* ---------- Editor ---------- */}
      <div className="space-y-6">
        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Template</h2>
          <div className="mt-3">
            <label className={labelClass} htmlFor="template">Start from</label>
            <select
              id="template"
              className={`${inputClass} mt-1`}
              value={draft.templateId}
              onChange={(e) => switchTemplate(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <optgroup key={c.id} label={c.name}>
                  {TEMPLATES.filter((t) => t.category === c.id).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} — {t.type}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <p className="mt-2 text-xs text-ink/70">
              Switching template starts fresh wording for that card type.{" "}
              <Link href="/templates" className="font-semibold text-gold-deep underline">
                Browse the gallery
              </Link>
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Words on the card</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="title">Names / title</label>
              <input id="title" className={`${inputClass} mt-1`} value={draft.title}
                onChange={(e) => update({ title: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="subtitle">Second line</label>
              <input id="subtitle" className={`${inputClass} mt-1`} value={draft.subtitle}
                onChange={(e) => update({ subtitle: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="wording">Wording</label>
              <textarea id="wording" rows={3} className={`${inputClass} mt-1`} value={draft.wording}
                onChange={(e) => update({ wording: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="guest">Guest greeting</label>
              <input id="guest" className={`${inputClass} mt-1`} value={draft.guest}
                onChange={(e) => update({ guest: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="guestName">Personal guest name</label>
              <input id="guestName" className={`${inputClass} mt-1`} value={draft.guestName}
                placeholder="e.g. Ahmed Family — envelope greets them by name"
                onChange={(e) => update({ guestName: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="venue">Venue</label>
              <input id="venue" className={`${inputClass} mt-1`} value={draft.venue}
                onChange={(e) => update({ venue: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="date">Date</label>
              <input id="date" type="date" className={`${inputClass} mt-1`} value={draft.date}
                onChange={(e) => update({ date: e.target.value })} />
            </div>
            <div>
              <label className={labelClass} htmlFor="time">Time</label>
              <input id="time" type="time" className={`${inputClass} mt-1`} value={draft.time}
                onChange={(e) => update({ time: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="story">Story (guest page)</label>
              <textarea id="story" rows={3} className={`${inputClass} mt-1`} value={draft.story}
                placeholder="How you met, or a few warm lines for your guests…"
                onChange={(e) => update({ story: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="events">Functions / events (one per line)</label>
              <textarea id="events" rows={3} className={`${inputClass} mt-1`} value={draft.events}
                placeholder={"Mehndi | 2027-02-12 | 18:00 | Family home lawn\nWedding | 2027-02-14 | 19:00 | Rose Garden Hall"}
                onChange={(e) => update({ events: e.target.value })} />
              <p className="mt-1 text-xs text-ink/70">Format: Name | date | time | venue — extra parts are optional.</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Look &amp; photo</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="scene">Theme / scene</label>
              <select id="scene" className={`${inputClass} mt-1`} value={draft.scene}
                onChange={(e) => update({ scene: e.target.value })}>
                {SCENES.map((scene) => (
                  <option key={scene} value={scene}>{scene}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="font">Font</label>
              <select id="font" className={`${inputClass} mt-1`} value={draft.font}
                onChange={(e) => update({ font: e.target.value })}>
                {FONTS.map((font) => (
                  <option key={font.value} value={font.value}>{font.name}</option>
                ))}
              </select>
            </div>
          </div>

          <p className={`${labelClass} mt-5`}>Colour palette</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PALETTES.map((palette) => (
              <button
                key={palette.name}
                type="button"
                aria-pressed={draft.paletteName === palette.name}
                onClick={() =>
                  update({ paletteName: palette.name, accent: palette.accent })
                }
                className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                  draft.paletteName === palette.name
                    ? "border-gold bg-cream text-sage-deep"
                    : "border-sage/35 bg-white/70 text-ink/75 hover:border-gold"
                }`}
              >
                <span aria-hidden className="flex -space-x-1">
                  {[palette.paper, palette.deep, palette.mid, palette.accent].map((hex) => (
                    <span key={hex} className="h-4 w-4 rounded-full border border-white"
                      style={{ background: hex }} />
                  ))}
                </span>
                {palette.name}{palette.dark ? " · rich" : ""}
              </button>
            ))}
            <label className="flex items-center gap-2 rounded-full border border-sage/35 bg-white/70 px-3 py-2 text-xs font-semibold text-ink/75">
              Accent
              <input
                type="color"
                aria-label="Custom accent colour"
                value={draft.accent}
                onChange={(e) => update({ accent: e.target.value })}
                className="h-6 w-8 cursor-pointer rounded border-none bg-transparent"
              />
            </label>
          </div>


          <p className={`${labelClass} mt-6`}>Card category</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Card category">
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" aria-pressed={draft.category === c.id}
                onClick={() => update({ category: c.id, layout: c.id === "static" ? "ornate-portrait" : c.id === "simple" ? "simple-list" : c.id === "photo" ? "photo-full" : c.id === "business" ? "business-split" : draft.layout })}
                className={`rounded-2xl border p-3 text-left transition ${draft.category === c.id ? "border-gold bg-cream ring-2 ring-gold/40" : "border-sage/35 bg-white/70 hover:border-gold"}`}>
                <span className={`category-badge category-badge-${c.id}`}>{c.badge}</span>
                <span className="mt-2 block text-xs font-bold text-sage-deep">{c.name}</span>
                <span className="block text-[0.68rem] leading-snug text-ink/75">{c.note}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink/70" aria-live="polite">
            Selected: {categoryById(draft.category).name}. The preview and guest link use this category structure.
          </p>

          {draft.category === "moving" ? (
            <>
          <p className={`${labelClass} mt-6`}>Opening style — how your guest opens it</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Opening style">
            {OPENINGS.map((opening) => (
              <button key={opening.id} type="button" aria-pressed={draft.opening === opening.id}
                onClick={() => update({ opening: opening.id })}
                className={`rounded-2xl border p-2 text-left transition ${draft.opening === opening.id ? "border-gold bg-cream ring-2 ring-gold/40" : "border-sage/35 bg-white/70 hover:border-gold"}`}>
                <span aria-hidden className={`picker-mini opening-mini opening-mini-${opening.id}`}><i /><i /><i /></span>
                <span className="mt-1.5 block text-xs font-bold text-sage-deep">{opening.name}</span>
                <span className="block text-[0.68rem] leading-snug text-ink/75">{opening.note}</span>
              </button>
            ))}
          </div>

            </>
          ) : (
            <p className="mt-6 rounded-2xl border border-gold/40 bg-cream/70 px-4 py-3 text-sm text-ink/75">
              Opening styles belong to Moving Cards. {categoryById(draft.category).name} open
              directly for your guest — no envelope animation — so the opening picker is hidden.
            </p>
          )}

          <p className={`${labelClass} mt-6`}>Card layout</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Card layout">
            {LAYOUTS.map((layout) => (
              <button key={layout.id} type="button" aria-pressed={draft.layout === layout.id}
                onClick={() => update({ layout: layout.id })}
                className={`rounded-2xl border p-2 text-left transition ${draft.layout === layout.id ? "border-gold bg-cream ring-2 ring-gold/40" : "border-sage/35 bg-white/70 hover:border-gold"}`}>
                <span aria-hidden className={`picker-mini layout-mini layout-mini-${layout.id}`}><i /><i /><i /></span>
                <span className="mt-1.5 block text-xs font-bold text-sage-deep">{layout.name}</span>
                <span className="block text-[0.68rem] leading-snug text-ink/75">{layout.note}</span>
              </button>
            ))}
          </div>

          <div className="mt-5">
            <label className={labelClass} htmlFor="photo">Photo</label>
            <input id="photo" type="file" accept="image/*"
              className={`${inputClass} mt-1`}
              onChange={(e) => onPhoto(e.target.files?.[0])} />
            {draft.photo ? (
              <button type="button" onClick={() => update({ photo: "" })}
                className="mt-2 text-sm font-semibold text-gold-deep underline">
                Remove photo
              </button>
            ) : null}
          </div>
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Soft music</h2>
          <p className="mt-1 text-sm text-ink/70">
            Upload your own soft music, or choose a built-in tune. It will
            start when your guest taps the envelope.
          </p>

          <div className="mt-4 space-y-2">
            {BUILT_IN_TUNES.map((tune) => (
              <div key={tune.id}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
                  draft.musicChoice === tune.id
                    ? "border-gold bg-cream"
                    : "border-sage/30 bg-white/70"
                }`}>
                <div>
                  <p className="text-sm font-semibold text-sage-deep">{tune.name}</p>
                  <p className="text-xs text-ink/70">{tune.note}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" aria-pressed={playingTune === tune.id}
                    aria-label={`${playingTune === tune.id ? "Stop" : "Preview"} ${tune.name}`}
                    onClick={() => playTune(tune.id)}
                    className="rounded-full border border-sage/40 px-3 py-1.5 text-xs font-semibold text-sage-deep hover:border-gold">
                    {playingTune === tune.id ? "Stop" : "Preview"}
                  </button>
                  <button type="button" aria-pressed={draft.musicChoice === tune.id}
                    aria-label={`Choose ${tune.name} as card music`}
                    onClick={() => update({ musicChoice: tune.id, musicFileName: "" })}
                    className="rounded-full bg-sage-deep px-3 py-1.5 text-xs font-semibold text-ivory hover:bg-sage">
                    {draft.musicChoice === tune.id ? "Chosen" : "Choose"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <label className={labelClass} htmlFor="music">Your own music file</label>
            <input id="music" type="file" accept="audio/*"
              className={`${inputClass} mt-1`}
              onChange={(e) => onMusicUpload(e.target.files?.[0])} />
            {draft.musicChoice === "upload" && draft.musicFileName ? (
              <div className="mt-3">
                <p className="text-sm text-ink/75">
                  Chosen: <span className="break-all font-semibold">{draft.musicFileName}</span>
                </p>
                {musicUrl ? (
                  <audio controls src={musicUrl} className="mt-2 w-full">
                    Your browser cannot play this audio file.
                  </audio>
                ) : null}
                <button type="button" onClick={removeMusic}
                  className="mt-2 text-sm font-semibold text-gold-deep underline">
                  Remove my music
                </button>
              </div>
            ) : null}
          </div>
        </section>

        <section className="rounded-3xl border border-gold/50 bg-cream/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Guest link</h2>
          <p className="mt-1 text-sm text-ink/70">
            Send this one link to your guest. It opens the sealed envelope on
            any phone — the card details travel inside the link itself, so no
            account is needed.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copyGuestLink}
              className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
              {warnings.length > 0 && warningsAck ? "Copy anyway" : "Copy guest link"}
            </button>
            <a href={guestPath} target="_blank" rel="noreferrer"
              className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">
              Open guest preview
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink/70">
            Honest note: your uploaded photo and uploaded music file stay on
            this device for now and cannot travel inside a link. The shared
            link uses the template art and{" "}
            {draft.musicChoice === "upload"
              ? "the Soft Piano built-in tune"
              : "your chosen built-in tune"}
            . Photo/music sharing comes with accounts in a later phase.
          </p>

          {warnings.length > 0 ? (
            <div className="mt-4 rounded-2xl border border-gold/50 bg-white/70 px-4 py-3">
              <p className="text-sm font-semibold text-sage-deep">Mistake checker</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink/75">
                {warnings.map((w) => (
                  <li key={w.code}>{w.message}</li>
                ))}
              </ul>
              <p className="mt-1 text-xs text-ink/70">
                Warnings only — you can still copy the link after confirming.
              </p>
            </div>
          ) : (
            <p className="mt-4 text-sm font-semibold text-sage-deep">
              Mistake checker: no problems found.
            </p>
          )}

          <div className="qr-pass mt-5 rounded-3xl border border-gold/50 bg-ivory px-5 py-5 text-center">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold-deep">
              QR pass
            </p>
            <p className="card-text-wrap mt-2 font-serif text-xl text-sage-deep">{draft.title || "Your card"}</p>
            {draft.guestName ? (
              <p className="mt-1 font-serif italic text-ink/75">For {draft.guestName}</p>
            ) : null}
            {draft.date || draft.venue ? (
              <p className="mt-1 text-sm text-ink/70">
                {[draft.date, draft.time, draft.venue].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt={`QR code opening the personal card link${draft.guestName ? ` for ${draft.guestName}` : ""}`}
                width={176}
                height={176}
                loading="lazy"
                decoding="async"
                className="mx-auto mt-4 h-40 w-40 max-w-full rounded-2xl sm:h-44 sm:w-44 border border-sage/30"
              />
            ) : (
              <p className="mt-4 text-sm text-ink/70">Preparing QR pass…</p>
            )}
            <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-ink/70">
              Scanning this QR opens {draft.guestName ? `${draft.guestName}'s` : "the guest's"}{" "}
              personal card link. It is not a door check-in yet — check-in
              comes with accounts in a later phase.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {qrDataUrl ? (
                <a
                  href={qrDataUrl}
                  download="cardigraphy-qr-pass.png"
                  className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage"
                >
                  Download QR pass
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper"
              >
                Print pass
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">RSVP headcount log</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            Manual log on this device: add replies you receive by phone or
            WhatsApp yourself. Guest replies do not sync here yet — real
            RSVP sync comes with accounts in a later phase.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="log-name">Guest name</label>
              <input id="log-name" className={`${inputClass} mt-1`} value={logName}
                onChange={(e) => setLogName(e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="log-attending">Attending?</label>
              <select id="log-attending" className={`${inputClass} mt-1`} value={logAttending}
                onChange={(e) => setLogAttending(e.target.value)}>
                <option value="yes">Yes, attending</option>
                <option value="no">Not attending</option>
              </select>
            </div>
            {logAttending === "yes" ? (
              <div>
                <label className={labelClass} htmlFor="log-count">Number of guests</label>
                <input id="log-count" type="number" min={1} max={50}
                  className={`${inputClass} mt-1`} value={logCount}
                  onChange={(e) => setLogCount(e.target.value)} />
              </div>
            ) : null}
            <div>
              <label className={labelClass} htmlFor="log-note">Note (optional)</label>
              <input id="log-note" className={`${inputClass} mt-1`} value={logNote}
                onChange={(e) => setLogNote(e.target.value)} />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={addLogEntry}
              className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
              Add to headcount
            </button>
            <button type="button" onClick={exportCsv} disabled={rsvpLog.length === 0}
              className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper disabled:opacity-50">
              Export CSV
            </button>
          </div>
          <p className="mt-4 text-sm font-semibold text-sage-deep">
            Headcount: {totals.totalGuests} guests coming · {totals.attendingParties}{" "}
            attending {totals.attendingParties === 1 ? "party" : "parties"} ·{" "}
            {totals.declinedParties} not attending
          </p>
          {rsvpLog.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {rsvpLog.map((entry) => (
                <li key={entry.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-sage/30 bg-white/70 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-sage-deep">
                      {entry.name} — {entry.attending ? `coming (${entry.count})` : "not attending"}
                    </p>
                    {entry.note ? <p className="text-xs text-ink/70">{entry.note}</p> : null}
                  </div>
                  <button type="button"
                    onClick={() => saveRsvpLog(rsvpLog.filter((e) => e.id !== entry.id))}
                    className="shrink-0 text-sm font-semibold text-ink/70 underline">
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink/70">No replies logged yet.</p>
          )}
        </section>

        <section className="rounded-3xl border border-sage/25 bg-white/60 p-5">
          <h2 className="font-serif text-lg text-sage-deep">Drafts</h2>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <div className="min-w-0 flex-1 basis-52">
              <label className={labelClass} htmlFor="draft-name">Draft name</label>
              <input id="draft-name" className={`${inputClass} mt-1`} value={draft.name}
                onChange={(e) => update({ name: e.target.value })} />
            </div>
            <button type="button" onClick={saveDraft}
              className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">
              Save draft
            </button>
          </div>
          <p className="mt-2 text-xs text-ink/70">
            Drafts are saved on this device. Your current work also autosaves
            and comes back when you return.
          </p>
          {drafts.length > 0 ? (
            <ul className="mt-4 space-y-2">
              {drafts.map((saved) => (
                <li key={saved.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-sage/30 bg-white/70 px-4 py-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-sage-deep">{saved.name}</p>
                    <p className="text-xs text-ink/70">
                      {saved.type} ·{" "}
                      {new Date(saved.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-3 text-sm font-semibold">
                    <button type="button" onClick={() => loadDraft(saved)}
                      className="text-gold-deep underline">Open</button>
                    <button type="button" onClick={() => deleteDraft(saved.id)}
                      className="text-ink/70 underline">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-ink/70">No saved drafts yet.</p>
          )}
        </section>

        {message ? (
          <p aria-live="polite"
            className="rounded-2xl border border-gold/40 bg-cream px-4 py-3 text-sm text-sage-deep">
            {message}
          </p>
        ) : null}
      </div>

      {/* ---------- Preview ---------- */}
      <div className="lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-3xl border border-sage/25 bg-sage-paper/50 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg text-sage-deep">Preview</h2>
            <div className="flex rounded-full border border-sage/40 bg-white/70 p-1"
              role="group" aria-label="Preview size">
              {(["mobile", "desktop"] as const).map((mode) => (
                <button key={mode} type="button"
                  aria-pressed={previewMode === mode}
                  onClick={() => setPreviewMode(mode)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition ${
                    previewMode === mode
                      ? "bg-sage-deep text-ivory"
                      : "text-sage-deep hover:text-gold-deep"
                  }`}>
                  {mode}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <CardPreview draft={draft} wide={previewMode === "desktop"} />
          </div>
          <p className="mt-4 text-center text-xs text-ink/70">
            This arch card is what rises out of the sealed envelope on your
            guest&apos;s link.
          </p>
        </div>
      </div>
    </div>
  );
}
