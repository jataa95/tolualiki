import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site, works, studio, process, exhibitions, words, faqs, getWork, img } from "@/content/site";
import { Hero } from "@/components/Hero";
import { WorksGallery } from "@/components/WorksGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { InViewVideo } from "@/components/InViewVideo";
import { Reveal } from "@/components/Reveal";
import { EnquireLink } from "@/components/EnquireLink";

export default function Home() {
  const featured = getWork("crude-strategy")!;
  const guarded = getWork("guarded-peace")!;
  const years = new Set(works.map((w) => w.year));

  return (
    <>
      <Hero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {words.map((w) => (
                <span key={w} className="marquee__word">
                  {w}
                  <i />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* WORKS */}
      <section id="works" className="section works">
        <div className="wrap">
          <header className="head">
            <Reveal as="p" className="eyebrow">
              <span className="n">01</span> Selected works
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Faces that <em>hold the room</em>
            </Reveal>
            <Reveal as="p" className="head__lede" delay={160}>
              {works.length} paintings from {Math.min(...years)} to {Math.max(...years)}. Tap any work to see it larger, read its story, or ask about it.
            </Reveal>
          </header>
          <WorksGallery />
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="feature" style={{ "--accent": featured.accent, "--on": featured.on } as CSSProperties} aria-labelledby="feature-title">
        <div className="wrap feature__inner">
          <Reveal className="feature__art">
            <Image src={img("works", featured.slug)} alt={featured.alt} width={featured.w} height={featured.h} sizes="(max-width: 900px) 90vw, 45vw" />
          </Reveal>
          <div className="feature__copy">
            <Reveal as="p" className="eyebrow">
              <span className="n">02</span> A commission, in focus
            </Reveal>
            <Reveal as="h2" id="feature-title" className="h2" delay={80}>
              {featured.title}
            </Reveal>
            <Reveal as="blockquote" className="feature__quote" delay={160}>
              “Behind every accomplished person is a younger version of themselves who once imagined what they might become.”
            </Reveal>
            <Reveal as="p" delay={220}>
              {featured.story[1]}
            </Reveal>
            <Reveal as="dl" className="specs" delay={280}>
              <div>
                <dt>Year</dt>
                <dd>{featured.year}</dd>
              </div>
              <div>
                <dt>Medium</dt>
                <dd>{featured.medium}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{featured.size}</dd>
              </div>
            </Reveal>
            <Reveal className="feature__ctas" delay={320}>
              <EnquireLink className="btn btn--ink" work="commission">
                Commission a portrait
              </EnquireLink>
              <Link className="link" href={`/works/${featured.slug}`}>
                Read the full story →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ARTIST */}
      <section id="artist" className="section artist">
        <div className="wrap artist__inner">
          <Reveal className="artist__photo">
            <Image src={img("studio", "artist-at-work")} alt={studio[0].alt} width={studio[0].w} height={studio[0].h} sizes="(max-width: 900px) 90vw, 40vw" />
            <span className="artist__tag">At work · {site.studio}</span>
          </Reveal>
          <div className="artist__copy">
            <Reveal as="p" className="eyebrow">
              <span className="n">03</span> The artist
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Simple, beautiful moments, <em>painted loud</em>
            </Reveal>
            <Reveal as="p" className="lead" delay={160}>
              Tolu Aliki is a contemporary Nigerian painter and sculptor working from {site.studio} in Lagos.
            </Reveal>
            <Reveal as="p" delay={220}>
              Aliki’s figures are instantly recognisable: heavy-lidded, oversized eyes, clean black outlines, and grounds of saturated red, orange, pink and sky blue. Out of that bold language come quiet subjects — a couple before a journey, a family at a doorway, a woman doing absolutely nothing on a summer afternoon, a collector holding the book of his life&apos;s work.
            </Reveal>
            <Reveal as="p" delay={260}>
              Across more than a decade of painting, the themes return: love and the boundaries that protect it, family and the effort to stay connected, ambition and the long road to it. The colour is joyful; the feeling underneath is tender.
            </Reveal>
            <Reveal as="dl" className="specs specs--light" delay={300}>
              <div>
                <dt>Practice</dt>
                <dd>Painting &amp; sculpture</dd>
              </div>
              <div>
                <dt>Medium</dt>
                <dd>Acrylic on canvas</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>{site.city}</dd>
              </div>
              <div>
                <dt>Signs as</dt>
                <dd className="sig">Aliki</dd>
              </div>
            </Reveal>
            <Reveal className="artist__links" delay={340}>
              <a className="link" href={site.wikipedia} target="_blank" rel="noreferrer">
                Wikipedia ↗
              </a>
              <a className="link" href={site.instagram} target="_blank" rel="noreferrer">
                @tolualiki ↗
              </a>
            </Reveal>
          </div>
        </div>
        <Reveal className="wrap pull" style={{ "--accent": guarded.accent } as CSSProperties}>
          <p>
            “Love can exist alongside <em>healthy boundaries.</em>”
          </p>
          <Link href={`/works/${guarded.slug}`} className="pull__cite">
            <Image src={img("works", guarded.slug, true)} alt="" width={64} height={74} />
            <span>
              From <strong>{guarded.title}</strong>, {guarded.year}
            </span>
          </Link>
        </Reveal>
      </section>

      {/* STUDIO */}
      <section id="studio" className="section studio">
        <div className="wrap">
          <header className="head">
            <Reveal as="p" className="eyebrow">
              <span className="n">04</span> In the studio
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              From a black line <em>to a wall of colour</em>
            </Reveal>
          </header>
          <ol className="steps">
            {process.map((p, n) => (
              <Reveal as="li" key={p.n} className="step" delay={n * 100}>
                <span className="step__n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="strip" tabIndex={0} aria-label="Studio photographs, scroll sideways">
          {studio.map((s) => (
            <figure key={s.slug} className="strip__item">
              <Image src={img("studio", s.slug)} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 700px) 80vw, 34vw" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* EXHIBITIONS */}
      <section id="exhibitions" className="section shows">
        <div className="wrap shows__inner">
          <div className="shows__copy">
            <Reveal as="p" className="eyebrow">
              <span className="n">05</span> Exhibitions
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Pieces <em>finding new homes</em>
            </Reveal>
            <ul className="shows__list">
              {exhibitions.map((e, n) => (
                <Reveal as="li" key={e.title} delay={120 + n * 80}>
                  <div className="shows__row">
                    <h3>{e.title}</h3>
                    <span>{[e.place, e.date].filter(Boolean).join(" · ")}</span>
                  </div>
                  <p>{e.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="shows__media">
            <Reveal className="shows__gallery">
              <Image
                src={img("studio", "exhibition-gallery")}
                alt="A white-walled gallery with track lighting showing four large Aliki paintings and three sculpted heads on plinths."
                width={1440}
                height={1440}
                sizes="(max-width: 900px) 90vw, 36vw"
              />
            </Reveal>
            <Reveal className="shows__video" delay={120}>
              <InViewVideo src="/media/exhibition.mp4" poster="/media/exhibition-poster.webp" label="A guest looks at an Aliki portrait at the exhibition evening with 41 Luxe." />
              <span>With 41 Luxe</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section faq">
        <div className="wrap faq__inner">
          <header className="head">
            <Reveal as="p" className="eyebrow">
              <span className="n">06</span> Collecting
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Before you <em>begin</em>
            </Reveal>
          </header>
          <div className="faq__list">
            {faqs.map((f, n) => (
              <Reveal as="details" key={f.q} className="qa" delay={n * 60}>
                <summary>
                  <span className="qa__n">0{n + 1}</span>
                  {f.q}
                  <i aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRE */}
      <section id="enquire" className="section enquire">
        <div className="wrap enquire__inner">
          <div className="enquire__copy">
            <Reveal as="p" className="eyebrow">
              <span className="n">07</span> Enquire
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Let&apos;s put your story <em>in colour</em>
            </Reveal>
            <Reveal as="p" delay={160}>
              Collect a painting, commission a portrait, or bring the work to your space. Tell the studio what you have in mind.
            </Reveal>
            <Reveal className="enquire__direct" delay={220}>
              <span>Or message directly</span>
              <a href={site.instagramDm} target="_blank" rel="noreferrer">
                @tolualiki on Instagram ↗
              </a>
            </Reveal>
          </div>
          <Reveal className="enquire__form" delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
