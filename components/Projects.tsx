"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PROJECTS, PROJECT_FILTERS, img, type ProjectCategory } from "@/lib/site";

type Filter = "all" | ProjectCategory;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null); // index into `visible`

  const visible = useMemo(() => PROJECTS.filter((p) => filter === "all" || p.cat === filter), [filter]);
  const usedCats = useMemo(() => new Set(PROJECTS.map((p) => p.cat)), []);
  const filters = (Object.keys(PROJECT_FILTERS) as Filter[]).filter((k) => k === "all" || usedCats.has(k));

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const current = open !== null ? visible[open] : null;

  return (
    <>
      <div className="filters" role="tablist">
        {filters.map((k) => (
          <button key={k} type="button" role="tab" aria-selected={filter === k} className={filter === k ? "is-active" : undefined} onClick={() => setFilter(k)}>
            {PROJECT_FILTERS[k]}
          </button>
        ))}
      </div>

      <div className="projects">
        {visible.map((p, i) => (
          <figure key={p.img + p.title} className="project" onClick={() => setOpen(i)}>
            <Image src={img(p.img)} alt={p.title} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
            <figcaption>
              <small>{PROJECT_FILTERS[p.cat]}</small>
              {p.title}
            </figcaption>
          </figure>
        ))}
      </div>

      {current && (
        <div className="lightbox open" role="dialog" aria-modal="true" aria-label={current.title} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}>&times;</button>
          <button className="lightbox__nav lightbox__prev" aria-label="Previous" onClick={() => step(-1)}>&#8249;</button>
          <figure>
            <Image src={img(current.img)} alt={current.title} width={1400} height={1000} sizes="90vw" style={{ width: "auto", height: "auto" }} />
            <figcaption>{current.title}</figcaption>
          </figure>
          <button className="lightbox__nav lightbox__next" aria-label="Next" onClick={() => step(1)}>&#8250;</button>
        </div>
      )}
    </>
  );
}
