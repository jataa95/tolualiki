import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Content } from "@/content/cms";
import { SectionLink } from "./SectionLink";


/**
 * Gallery-wall hero: the name set full-width like vinyl lettering on a gallery
 * wall, above a slowly drifting hang of framed paintings with wall labels.
 */
export function Hero({ site, works: hang, lede }: Pick<Content, "site" | "works"> & { lede: string }) {
  const [before, after] = splitLede(lede);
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
          {before}
          {after && <em>{after}</em>}
          {lede.slice(before.length + after.length)}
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
                    <Image src={w.thumb} alt={copy === 0 ? w.alt : ""} width={w.w} height={w.h} sizes="320px" loading={copy === 0 ? "eager" : "lazy"} />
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

/** Shows "Big colour for quiet moments." with the second half in italics, as designed. */
function splitLede(lede: string): [string, string] {
  const m = /^(Big colour for )(quiet moments\.)/.exec(lede);
  return m ? [m[1], m[2]] : [lede, ""];
}
