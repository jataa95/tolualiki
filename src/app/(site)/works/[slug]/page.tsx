import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, findWork } from "@/content/cms";
import { EnquireLink } from "@/components/EnquireLink";

export async function generateStaticParams() {
  const { works } = await getContent();
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = findWork(await getContent(), slug);
  if (!w) return {};
  const description = `${w.title} (${w.year})${w.medium ? `, ${w.medium.toLowerCase()}` : ""}${w.size ? `, ${w.size}` : ""} by Tolu Aliki. ${w.story[0]}`;
  return {
    title: `${w.title}, ${w.year}`,
    description,
    alternates: { canonical: `/works/${w.slug}` },
    openGraph: { title: `${w.title} — Tolu Aliki`, description, images: [{ url: w.image, width: w.w, height: w.h, alt: w.alt }] },
    twitter: { card: "summary_large_image", images: [w.image] },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const { works } = await getContent();
  const i = works.findIndex((w) => w.slug === slug);
  if (i < 0) notFound();
  const w = works[i];
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const more = works.filter((x) => x.slug !== w.slug && x.theme === w.theme).slice(0, 3);

  return (
    <article className="work" style={{ "--accent": w.accent, "--on": w.on } as CSSProperties}>
      <div className="work__stage">
        <div className="work__art">
          <Image src={w.image} alt={w.alt} width={w.w} height={w.h} sizes="(max-width: 900px) 92vw, 52vw" loading="eager" fetchPriority="high" />
        </div>
        <div className="work__copy">
          <Link href="/#works" className="work__back">
            ← All works
          </Link>
          <p className="eyebrow">
            {w.theme} · {String(i + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
          </p>
          <h1 className="work__title">{w.title}</h1>
          <dl className="specs">
            <div>
              <dt>Year</dt>
              <dd>{w.year}</dd>
            </div>
            {w.medium && (
              <div>
                <dt>Medium</dt>
                <dd>{w.medium}</dd>
              </div>
            )}
            {w.size && (
              <div>
                <dt>Size</dt>
                <dd>{w.size}</dd>
              </div>
            )}
            {w.note && (
              <div>
                <dt>Status</dt>
                <dd>{w.note}</dd>
              </div>
            )}
          </dl>
          <div className="work__story">
            {w.story.map((p, n) => (
              <p key={n}>{p}</p>
            ))}
          </div>
          <div className="work__ctas">
            <EnquireLink className="btn btn--ink" work={w.note ? "commission" : w.slug}>
              {w.note ? "Commission something similar" : "Enquire about this work"}
            </EnquireLink>
          </div>
        </div>
      </div>

      <nav className="work__pager wrap" aria-label="More works">
        <Link href={`/works/${prev.slug}`} className="pager pager--prev">
          <span>← Previous</span>
          <strong>{prev.title}</strong>
        </Link>
        <Link href={`/works/${next.slug}`} className="pager pager--next">
          <span>Next →</span>
          <strong>{next.title}</strong>
        </Link>
      </nav>

      {more.length > 0 && (
        <section className="wrap work__more" aria-labelledby="more-title">
          <h2 id="more-title" className="eyebrow">
            More {w.theme.toLowerCase()}
          </h2>
          <ul>
            {more.map((m) => (
              <li key={m.slug} style={{ "--accent": m.accent } as CSSProperties}>
                <Link href={`/works/${m.slug}`}>
                  <Image src={m.thumb} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 700px) 45vw, 28vw" />
                  <span>
                    <strong>{m.title}</strong> {m.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
