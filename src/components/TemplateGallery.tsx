"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import CardPreview from "@/components/CardPreview";
import {
  CARD_TYPES,
  CATEGORIES,
  TEMPLATES,
  categoryById,
  draftFromTemplate,
  normalizeCategory,
  type CardType,
  type CategoryId,
} from "@/lib/templates";
import { encodeCard } from "@/lib/share.mjs";

export default function TemplateGallery() {
  const searchParams = useSearchParams();
  const initialCategory = normalizeCategory(searchParams.get("category") ?? undefined);
  const [category, setCategory] = useState<"all" | CategoryId>(
    searchParams.get("category") ? initialCategory : "all",
  );
  const [filter, setFilter] = useState<"All" | CardType>("All");
  const [previewId, setPreviewId] = useState<string>("");

  const shown = useMemo(
    () =>
      TEMPLATES.filter(
        (t) =>
          (category === "all" || t.category === category) &&
          (filter === "All" || t.type === filter),
      ),
    [category, filter],
  );
  const preview = TEMPLATES.find((t) => t.id === previewId);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter templates by card category">
        <button type="button" onClick={() => setCategory("all")} aria-pressed={category === "all"}
          className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-bold transition ${category === "all" ? "bg-gold text-ink" : "border border-sage/40 bg-white/60 text-sage-deep hover:border-gold"}`}>
          All Categories
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" onClick={() => setCategory(c.id)} aria-pressed={category === c.id}
            className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-bold transition ${category === c.id ? "bg-sage-deep text-ivory" : "border border-sage/40 bg-white/60 text-sage-deep hover:border-gold"}`}>
            {c.name}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink/70">
        {category === "all"
          ? "Moving 3D cards, static cards, simple invitations, photo cards and business cards — pick a category."
          : categoryById(category).note}
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter templates by occasion">
        {CARD_TYPES.map((type) => (
          <button key={type} type="button" onClick={() => setFilter(type)} aria-pressed={filter === type}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === type ? "bg-sage-deep text-ivory" : "border border-sage/40 bg-white/60 text-sage-deep hover:border-gold"}`}>
            {type}
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-sm text-ink/70" aria-live="polite">
        {shown.length} template{shown.length === 1 ? "" : "s"}
        {category !== "all" ? ` in ${categoryById(category).name}` : ""}
        {filter === "All" ? "" : ` for ${filter}`}
      </p>

      {preview ? (
        <section aria-label={`Preview of ${preview.name}`} className="mx-auto mt-8 max-w-2xl rounded-3xl border border-gold/40 bg-cream/70 p-6 text-center">
          <span className={`category-badge category-badge-${preview.category}`}>{categoryById(preview.category).badge}</span>
          <h3 className="mt-3 font-serif text-2xl text-sage-deep">{preview.name}</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink/70">{preview.note}</p>
          <div className="mt-6"><CardPreview draft={draftFromTemplate(preview)} wide /></div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={`/studio?template=${preview.id}`} className="rounded-full bg-sage-deep px-5 py-2.5 text-sm font-semibold text-ivory transition hover:bg-sage">Use this template</Link>
            <a href={`/card#c=${encodeCard(draftFromTemplate(preview))}`} className="rounded-full border border-sage-deep/40 px-5 py-2.5 text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">Preview as guest</a>
            <button type="button" onClick={() => setPreviewId("")} className="rounded-full border border-sage/40 px-5 py-2.5 text-sm font-semibold text-ink/75 transition hover:border-gold">Close preview</button>
          </div>
        </section>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((template) => (
          <article key={template.id} className="rounded-3xl border border-gold/30 bg-ivory p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className={`category-badge category-badge-${template.category}`}>{categoryById(template.category).badge}</span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold-deep">{template.type}</span>
            </div>
            <CardPreview draft={draftFromTemplate(template)} />
            <h3 className="mt-5 text-center font-serif text-xl text-sage-deep">{template.name}</h3>
            <p className="mt-2 text-center text-sm text-ink/70">{template.note}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setPreviewId(template.id)} aria-expanded={previewId === template.id}
                className="rounded-full border border-sage-deep/40 px-4 py-2.5 text-center text-sm font-semibold text-sage-deep transition hover:bg-sage-paper">
                Preview
              </button>
              <Link href={`/studio?template=${template.id}`}
                className="rounded-full bg-sage-deep px-4 py-2.5 text-center text-sm font-semibold text-ivory transition hover:bg-sage">
                Use template
              </Link>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mt-10 text-center text-sm text-ink/70">No templates in this category and occasion yet — try another occasion.</p>
      ) : null}
    </div>
  );
}
