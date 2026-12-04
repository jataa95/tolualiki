"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { works, themes, img, type Theme, type Work } from "@/content/site";
import { onSectionClick } from "./Nav";

type Filter = "All" | Theme;

export function WorksGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = filter === "All" ? works : works.filter((w) => w.theme === filter);

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter works">
        {(["All", ...themes] as Filter[]).map((f) => {
          const count = f === "All" ? works.length : works.filter((w) => w.theme === f).length;
          return (
            <button key={f} className={`chip ${filter === f ? "is-active" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f} <sup>{count}</sup>
            </button>
          );
        })}
      </div>

      <ul className="grid" key={filter}>
        {list.map((w, n) => (
          <li key={w.slug} className={`card card--${shape(w)}`} style={{ "--accent": w.accent, "--on": w.on, "--n": n } as CSSProperties}>
            <button className="card__frame" onClick={() => setOpen(n)} aria-label={`Open ${w.title} larger`}>
              <Image src={img("works", w.slug, true)} alt={w.alt} width={w.w} height={w.h} sizes="(max-width: 700px) 92vw, 40vw" />
              <span className="card__zoom" aria-hidden="true">
                View
              </span>
            </button>
            <div className="card__meta">
              <Link href={`/works/${w.slug}`} className="card__title">
                {w.title}
              </Link>
              <span>
                {w.year}
                {w.size ? ` · ${w.size}` : ""}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {open !== null && <Lightbox list={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

const shape = (w: Work) => (w.w / w.h > 1.15 ? "wide" : w.h / w.w > 1.15 ? "tall" : "square");

function Lightbox({ list, index, onIndex, onClose }: { list: Work[]; index: number; onIndex: (n: number) => void; onClose: () => void }) {
  const w = list[index];
  const dialog = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const go = useCallback((d: number) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("locked");
    const prev = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    return () => {
      html.classList.remove("locked");
      prev?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${w.title}, ${w.year}`}
      ref={dialog}
      tabIndex={-1}
      style={{ "--accent": w.accent, "--on": w.on } as CSSProperties}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button className="lightbox__close" onClick={onClose}>
        Close <span aria-hidden="true">✕</span>
      </button>
      <figure className="lightbox__fig">
        <div className="lightbox__img" key={w.slug}>
          <Image src={img("works", w.slug)} alt={w.alt} width={w.w} height={w.h} sizes="90vw" />
        </div>
        <figcaption className="lightbox__cap">
          <span className="lightbox__count">
            {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
          </span>
          <h3>{w.title}</h3>
          <p>{[w.year, w.medium, w.size].filter(Boolean).join(" · ")}</p>
          <p className="lightbox__story">{w.story[0]}</p>
          <div className="lightbox__actions">
            <Link className="btn btn--ink btn--sm" href={`/works/${w.slug}`}>
              Read the story
            </Link>
            <Link
              className="btn btn--ghost btn--sm"
              href={`/?work=${w.slug}#enquire`}
              onClick={(e) => {
                window.dispatchEvent(new CustomEvent("enquire-work", { detail: w.slug }));
                onSectionClick(e, "enquire", onClose);
              }}
            >
              Enquire
            </Link>
          </div>
        </figcaption>
      </figure>
      <button className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous work">
        ←
      </button>
      <button className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next work">
        →
      </button>
    </div>
  );
}
