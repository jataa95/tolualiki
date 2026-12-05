import { cacheLife, cacheTag } from "next/cache";
import * as local from "./site";
import { projectId, dataset, apiVersion } from "@/sanity/env";

/**
 * Every page reads its content through getContent().
 *
 * When a Sanity project is configured, content comes from the CMS (edited at
 * /studio) and refreshes on the live site about a minute after publishing.
 * Without one, or if the CMS can't be reached, the site falls back to the
 * content in ./site.ts so it never renders empty.
 */

export type Theme = string;

export type Work = Omit<local.Work, "theme"> & {
  theme: Theme;
  /** Full-size image URL. */
  image: string;
  /** Thumbnail image URL. */
  thumb: string;
};

export type Photo = { key: string; image: string; w: number; h: number; alt: string; caption?: string };

export type Content = {
  site: typeof local.site;
  works: Work[];
  themes: Theme[];
  home: {
    heroLede: string;
    words: string[];
    featured: string;
    featuredQuote: string;
    featuredText: string;
    artistLead: string;
    artistBio: string[];
    artistPhoto: Photo;
    pullQuote: string;
    pullQuoteHighlight: string;
    pullQuoteWork: string;
    exhibitionPhoto: Photo;
  };
  studio: Photo[];
  process: { n: string; title: string; body: string }[];
  exhibitions: { title: string; place: string; date: string; body: string }[];
  faqs: { q: string; a: string }[];
};

/* ---------------- local fallback ---------------- */

const localPhoto = (slug: string, w: number, h: number, alt: string, caption?: string): Photo => ({ key: slug, image: local.img("studio", slug), w, h, alt, caption });

function localContent(): Content {
  const artist = local.studio[0];
  return {
    site: local.site,
    works: local.works.map((w) => ({ ...w, image: local.img("works", w.slug), thumb: local.img("works", w.slug, true) })),
    themes: [...local.themes],
    home: {
      ...local.home,
      artistPhoto: localPhoto(artist.slug, artist.w, artist.h, artist.alt),
      exhibitionPhoto: localPhoto(local.exhibitionPhoto.slug, local.exhibitionPhoto.w, local.exhibitionPhoto.h, local.exhibitionPhoto.alt),
    },
    studio: local.studio.map((s) => localPhoto(s.slug, s.w, s.h, s.alt, s.caption)),
    process: local.process,
    exhibitions: local.exhibitions,
    faqs: local.faqs,
  };
}

/* ---------------- Sanity ---------------- */

type SanityImage = { url?: string; w?: number; h?: number; alt?: string; caption?: string; key?: string; dominant?: { background?: string; foreground?: string } } | null;

const IMG = `{ "key": _key, "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height, alt, caption, "dominant": asset->metadata.palette.vibrant }`;

const QUERY = `{
  "settings": *[_id == "settings"][0],
  "home": *[_id == "homepage"][0]{
    ..., "featured": featuredWork->slug.current, "pullQuoteWork": pullQuoteWork->slug.current,
    "order": galleryOrder[]->_id,
    "artistPhoto": artistPhoto${IMG}, "exhibitionPhoto": exhibitionPhoto${IMG}, "studioPhotos": studioPhotos[]${IMG}
  },
  "works": *[_type == "artwork" && defined(slug.current)] | order(year desc){
    _id, title, "slug": slug.current, year, medium, size, theme, note, story, accent, textColor, "photo": image${IMG}
  }
}`;

type Raw = {
  settings?: Partial<typeof local.site> & { email?: string };
  home?: Record<string, unknown> & { order?: string[]; studioPhotos?: SanityImage[]; artistPhoto?: SanityImage; exhibitionPhoto?: SanityImage };
  works?: {
    _id: string;
    title?: string;
    slug: string;
    year?: number;
    medium?: string;
    size?: string;
    theme?: string;
    note?: string;
    story?: string[];
    accent?: string;
    textColor?: string;
    photo?: SanityImage;
  }[];
};

const sized = (url: string, w: number) => `${url}?w=${w}&fm=webp&q=82&fit=max`;

const toPhoto = (p: SanityImage, fallback: Photo): Photo =>
  p?.url ? { key: p.key || p.url, image: sized(p.url, 1600), w: p.w || fallback.w, h: p.h || fallback.h, alt: p.alt || "", caption: p.caption } : fallback;

/** Picks readable text (light or dark) for a background colour. */
const textOn = (hex: string) => {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!m) return "#FFF4EC";
  const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#1A0E0A" : "#FFF4EC";
};

async function fetchRaw(): Promise<Raw | null> {
  if (!projectId) return null;
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(QUERY)}`;
  try {
    const res = await fetch(url, { headers: { accept: "application/json" } });
    if (!res.ok) return null;
    return (await res.json()).result as Raw;
  } catch {
    return null;
  }
}

function merge(raw: Raw, base: Content): Content {
  const s = raw.settings ?? {};
  const site = { ...base.site, ...Object.fromEntries(Object.entries(s).filter(([k, v]) => k in base.site && typeof v === "string" && v)) };
  if (typeof s.email === "string") site.email = s.email;

  let works: Work[] = base.works;
  if (raw.works?.length) {
    const order = raw.home?.order ?? [];
    const sorted = [...raw.works].sort((a, b) => {
      const ia = order.indexOf(a._id), ib = order.indexOf(b._id);
      return (ia < 0 ? 1e6 : ia) - (ib < 0 ? 1e6 : ib);
    });
    works = sorted
      .filter((w) => w.photo?.url && w.title)
      .map((w) => {
        const accent = w.accent || w.photo?.dominant?.background || "#C9191E";
        return {
          slug: w.slug,
          title: w.title!,
          year: w.year ?? new Date().getFullYear(),
          medium: w.medium || undefined,
          size: w.size || undefined,
          theme: w.theme || "Portraits",
          note: w.note || undefined,
          story: w.story?.length ? w.story : [""],
          accent,
          on: w.textColor || textOn(accent),
          w: w.photo!.w || 1080,
          h: w.photo!.h || 1080,
          alt: w.photo!.alt || w.title!,
          image: sized(w.photo!.url!, 1600),
          thumb: sized(w.photo!.url!, 720),
        };
      });
  }
  const themes = [...new Set([...base.themes.filter((t) => works.some((w) => w.theme === t)), ...works.map((w) => w.theme)])];

  const h = raw.home ?? {};
  const str = (k: string, d: string) => (typeof h[k] === "string" && h[k] ? (h[k] as string) : d);
  const arr = <T,>(k: string, d: T[]) => (Array.isArray(h[k]) && (h[k] as T[]).length ? (h[k] as T[]) : d);
  const has = (slug: string) => works.some((w) => w.slug === slug);

  return {
    site,
    works,
    themes,
    home: {
      heroLede: str("heroLede", base.home.heroLede),
      words: arr("marqueeWords", base.home.words),
      featured: has(str("featured", "")) ? str("featured", "") : has(base.home.featured) ? base.home.featured : works[0].slug,
      featuredQuote: str("featuredQuote", base.home.featuredQuote),
      featuredText: str("featuredText", base.home.featuredText),
      artistLead: str("artistLead", base.home.artistLead),
      artistBio: arr("artistBio", base.home.artistBio),
      artistPhoto: toPhoto(h.artistPhoto ?? null, base.home.artistPhoto),
      pullQuote: str("pullQuote", base.home.pullQuote),
      pullQuoteHighlight: str("pullQuoteHighlight", base.home.pullQuoteHighlight),
      pullQuoteWork: has(str("pullQuoteWork", "")) ? str("pullQuoteWork", "") : has(base.home.pullQuoteWork) ? base.home.pullQuoteWork : works[0].slug,
      exhibitionPhoto: toPhoto(h.exhibitionPhoto ?? null, base.home.exhibitionPhoto),
    },
    studio: h.studioPhotos?.length ? h.studioPhotos.filter((p) => p?.url).map((p, i) => toPhoto(p, base.studio[i] ?? base.studio[0])) : base.studio,
    process: arr<{ title: string; body: string }>("process", base.process).map((p, i) => ({ n: String(i + 1).padStart(2, "0"), title: p.title, body: p.body })),
    exhibitions: arr<{ title: string; place?: string; date?: string; body?: string }>("exhibitions", base.exhibitions).map((e) => ({
      title: e.title,
      place: e.place ?? "",
      date: e.date ?? "",
      body: e.body ?? "",
    })),
    faqs: arr<{ q: string; a: string }>("faqs", base.faqs),
  };
}

export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  const base = localContent();
  const raw = await fetchRaw();
  return raw ? merge(raw, base) : base;
}

export const findWork = (c: Content, slug: string) => c.works.find((w) => w.slug === slug);
