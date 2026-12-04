"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { heroWorks, img, site } from "@/content/site";
import { onSectionClick } from "./Nav";

const INTERVAL = 4200;

/**
 * Full-bleed hero. A painting rotates inside the black circle that recurs across
 * Aliki's portraits, and the whole wall takes on that painting's ground colour.
 */
export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const work = heroWorks[i];

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % heroWorks.length), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section className="hero" style={{ "--accent": work.accent, "--on": work.on } as CSSProperties} aria-label="Introduction">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span>Contemporary Artist</span>
            <span>Painter &amp; Sculptor</span>
            <span>{site.city}</span>
          </p>
          <h1 className="hero__title">
            <span className="hero__line">Tolu</span>
            <span className="hero__line hero__line--2">Aliki</span>
          </h1>
          <p className="hero__lede">
            Big colour for <em>quiet moments.</em> Portraits of love, family and ambition, painted in bold acrylic at {site.studio} in Lagos.
          </p>
          <div className="hero__ctas">
            <Link className="btn btn--ink" href="/#works" onClick={(e) => onSectionClick(e, "works")}>
              View the works
            </Link>
            <Link className="btn btn--ghost" href="/#enquire" onClick={(e) => onSectionClick(e, "enquire")}>
              Collect or commission
            </Link>
          </div>
        </div>

        <div className="hero__stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Link href={`/works/${work.slug}`} className="hero__circle" aria-label={`View ${work.title}, ${work.year}`}>
            {heroWorks.map((w, n) => (
              <Image
                key={w.slug}
                src={img("works", w.slug)}
                alt={n === i ? w.alt : ""}
                aria-hidden={n !== i}
                fill
                sizes="(max-width: 900px) 86vw, 46vw"
                className={n === i ? "is-active" : ""}
                loading={n === 0 ? "eager" : "lazy"}
                fetchPriority={n === 0 ? "high" : "auto"}
              />
            ))}
          </Link>
          <svg className="hero__ring" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path id="ring" d="M50,50 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text>
              <textPath href="#ring">Aliki · Lagos · Acrylic on canvas · Colour · Presence · Family · Ambition · Aliki · Lagos · </textPath>
            </text>
          </svg>
        </div>
      </div>

      <div className="hero__now" aria-live="polite">
        <span className="hero__label">Now showing</span>
        <Link href={`/works/${work.slug}`} className="hero__work">
          <strong>{work.title}</strong>
          <span>
            {work.year}
            {work.size ? ` · ${work.size}` : ""}
          </span>
        </Link>
        <div className="hero__dots" role="tablist" aria-label="Choose painting">
          {heroWorks.map((w, n) => (
            <button
              key={w.slug}
              role="tab"
              aria-selected={n === i}
              aria-label={w.title}
              className={n === i ? "is-active" : ""}
              onClick={() => {
                setI(n);
                setPaused(true);
              }}
            >
              <span style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
