import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { works, img, site } from "@/content/site";
import { SectionLink } from "./SectionLink";

/** Paintings for the hang, in an order that alternates colour and format. */
const hang = ["the-victor", "arrival", "summer-memoirs", "crude-strategy", "presence", "na-man-you-be", "dreams", "the-navigator", "the-new-phase", "guarded-peace", "the-billionaires-club"].map(
  (s) => works.find((w) => w.slug === s)!,
);

/**
 * Gallery-wall hero: the name set full-width like vinyl lettering on a gallery
 * wall, above a slowly drifting hang of framed paintings with wall labels.
 */
export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__top wrap">
        <p className="hero__meta">
          <span>Contemporary Artist</span>
          <span>Painter &amp; Sculptor</span>
        </p>
        <p className="hero__meta hero__meta--right">
          <span>{site.studio}</span>
          <span>{site.city}</span>
        </p>
      </div>

      <h1 className="hero__name wrap" aria-label="Tolu Aliki">
        {"Tolu Aliki".split("").map((c, i) => (
          <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties} className={c === " " ? "sp" : ""}>
            {c}
          </span>
        ))}
      </h1>

      <div className="hero__row wrap">
        <p className="hero__lede">
          Big colour for <em>quiet moments.</em> Portraits of love, family and ambition — oversized eyes, clean black lines and grounds of red, pink and
          sky blue, painted in acrylic in Lagos.
        </p>
        <div className="hero__ctas">
          <SectionLink id="works" className="btn btn--ink">
            View the works
          </SectionLink>
          <SectionLink id="enquire" className="btn btn--ghost">
            Collect or commission
          </SectionLink>
        </div>
      </div>

      <div className="hang" aria-label="A selection of paintings">
        <div className="hang__rail" />
        <ul className="hang__track">
          {[0, 1].map((copy) =>
            hang.map((w) => (
              <li key={`${copy}-${w.slug}`} className="hang__item" aria-hidden={copy === 1} style={{ "--accent": w.accent, "--ar": `${w.w} / ${w.h}` } as CSSProperties}>
                <Link href={`/works/${w.slug}`} tabIndex={copy === 1 ? -1 : undefined}>
                  <span className="hang__frame">
                    <Image src={img("works", w.slug, true)} alt={copy === 0 ? w.alt : ""} width={w.w} height={w.h} sizes="320px" loading={copy === 0 ? "eager" : "lazy"} />
                  </span>
                  <span className="hang__label">
                    <strong>{w.title}</strong>
                    <span>
                      {w.year}
                      {w.medium ? `, ${w.medium.toLowerCase()}` : ""}
                    </span>
                  </span>
                </Link>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
