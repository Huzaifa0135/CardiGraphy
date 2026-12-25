"use client";

import Link from "next/link";
import { useState } from "react";
import CardPreview from "@/components/CardPreview";
import {
  CARD_TYPES,
  TEMPLATES,
  draftFromTemplate,
  type CardType,
} from "@/lib/templates";

export default function TemplateGallery() {
  const [filter, setFilter] = useState<"All" | CardType>("All");
  const shown =
    filter === "All" ? TEMPLATES : TEMPLATES.filter((t) => t.type === filter);

  return (
    <div>
      <div
        className="flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter templates by card type"
      >
        {CARD_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setFilter(type)}
            aria-pressed={filter === type}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === type
                ? "bg-sage-deep text-ivory"
                : "border border-sage/40 bg-white/60 text-sage-deep hover:border-gold"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <p className="mt-4 text-center text-sm text-ink/65" aria-live="polite">
        {shown.length} template{shown.length === 1 ? "" : "s"}
        {filter === "All" ? " for any card type" : ` for ${filter}`}
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((template) => (
          <article
            key={template.id}
            className="rounded-3xl border border-gold/30 bg-ivory p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <CardPreview draft={draftFromTemplate(template)} />
            <p className="mt-5 text-center text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold-deep">
              {template.type}
            </p>
            <h3 className="mt-1 text-center font-serif text-xl text-sage-deep">
              {template.name}
            </h3>
            <p className="mt-2 text-center text-sm text-ink/70">{template.note}</p>
            <Link
              href={`/studio?template=${template.id}`}
              className="mt-4 block rounded-full bg-sage-deep px-4 py-2.5 text-center text-sm font-semibold text-ivory transition hover:bg-sage"
            >
              Use this template
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
