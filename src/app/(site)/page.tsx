import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getContent, findWork } from "@/content/cms";
import { Hero } from "@/components/Hero";
import { WorksGallery } from "@/components/WorksGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { InViewVideo } from "@/components/InViewVideo";
import { Reveal } from "@/components/Reveal";
import { EnquireLink } from "@/components/EnquireLink";

export default async function Home() {
  const content = await getContent();
  const { site, works, themes, home, studio, process, exhibitions, faqs } = content;
  const words = home.words;
  const featured = findWork(content, home.featured)!;
  const guarded = findWork(content, home.pullQuoteWork)!;
  const years = new Set(works.map((w) => w.year));

  return (
    <>
      <Hero site={site} works={works} lede={home.heroLede} />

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
          <WorksGallery works={works} themes={themes} />
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="feature" style={{ "--accent": featured.accent, "--on": featured.on } as CSSProperties} aria-labelledby="feature-title">
        <div className="wrap feature__inner">
          <Reveal className="feature__art">
            <Image src={featured.image} alt={featured.alt} width={featured.w} height={featured.h} sizes="(max-width: 900px) 90vw, 45vw" />
          </Reveal>
          <div className="feature__copy">
            <Reveal as="p" className="eyebrow">
              <span className="n">02</span> A commission, in focus
            </Reveal>
            <Reveal as="h2" id="feature-title" className="h2" delay={80}>
              {featured.title}
            </Reveal>
            <Reveal as="blockquote" className="feature__quote" delay={160}>
              “{home.featuredQuote}”
            </Reveal>
            <Reveal as="p" delay={220}>
              {home.featuredText}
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
            <Image src={home.artistPhoto.image} alt={home.artistPhoto.alt} width={home.artistPhoto.w} height={home.artistPhoto.h} sizes="(max-width: 900px) 90vw, 40vw" />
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
              {home.artistLead}
            </Reveal>
            {home.artistBio.map((para, n) => (
              <Reveal as="p" key={n} delay={220 + n * 40}>
                {para}
              </Reveal>
            ))}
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
            “{home.pullQuote} <em>{home.pullQuoteHighlight}</em>”
          </p>
          <Link href={`/works/${guarded.slug}`} className="pull__cite">
            <Image src={guarded.thumb} alt="" width={64} height={74} />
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
              <Reveal as="li" key={`${p.n}-${p.title}`} className="step" delay={n * 100}>
                <span className="step__n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="strip" tabIndex={0} aria-label="Studio photographs, scroll sideways">
          {studio.map((s) => (
            <figure key={s.key} className="strip__item">
              <Image src={s.image} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 700px) 80vw, 34vw" />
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
                <Reveal as="li" key={`${e.title}-${n}`} delay={120 + n * 80}>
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
                src={home.exhibitionPhoto.image}
                alt={home.exhibitionPhoto.alt}
                width={home.exhibitionPhoto.w}
                height={home.exhibitionPhoto.h}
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
              <Reveal as="details" key={`${f.q}-${n}`} className="qa" delay={n * 60}>
                <summary>
                  <span className="qa__n">{String(n + 1).padStart(2, "0")}</span>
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
            <EnquiryForm site={site} works={works} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
