/**
 * One-off import of the site's current content into Sanity.
 *
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx SANITY_WRITE_TOKEN=xxxx npx tsx scripts/seed-sanity.ts
 *
 * Safe to re-run: documents are replaced by fixed IDs and images are de-duplicated by Sanity.
 */
import { createReadStream } from "node:fs";
import { createClient } from "@sanity/client";
import { works, studio, process as steps, exhibitions, faqs, site, home, exhibitionPhoto } from "../src/content/site";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN");

const client = createClient({ projectId, dataset, token, apiVersion: "2025-02-19", useCdn: false });

const upload = async (path: string) => {
  const asset = await client.assets.upload("image", createReadStream(`public${path}`), { filename: path.split("/").pop() });
  console.log("  uploaded", path);
  return { _type: "image" as const, asset: { _type: "reference" as const, _ref: asset._id } };
};
const ref = (id: string) => ({ _type: "reference" as const, _ref: id });
const key = (n: number) => `k${n}`;

async function main() {
  const tx = client.transaction();

  for (const w of works) {
    const image = await upload(`/works/${w.slug}.webp`);
    tx.createOrReplace({
      _id: `artwork-${w.slug}`,
      _type: "artwork",
      title: w.title,
      slug: { _type: "slug", current: w.slug },
      image: { ...image, alt: w.alt },
      year: w.year,
      theme: w.theme,
      medium: w.medium,
      size: w.size,
      note: w.note,
      story: w.story,
      accent: w.accent,
      textColor: w.on,
    });
  }

  const studioPhotos = [];
  for (const [n, s] of studio.entries()) studioPhotos.push({ ...(await upload(`/studio/${s.slug}.webp`)), _key: key(n), caption: s.caption, alt: s.alt });
  const artist = studio[0];
  const artistPhoto = { ...(await upload(`/studio/${artist.slug}.webp`)), alt: artist.alt };
  const showPhoto = { ...(await upload(`/studio/${exhibitionPhoto.slug}.webp`)), alt: exhibitionPhoto.alt };

  tx.createOrReplace({
    _id: "homepage",
    _type: "homepage",
    heroLede: home.heroLede,
    marqueeWords: home.words,
    galleryOrder: works.map((w, n) => ({ ...ref(`artwork-${w.slug}`), _key: key(n) })),
    featuredWork: ref(`artwork-${home.featured}`),
    featuredQuote: home.featuredQuote,
    featuredText: home.featuredText,
    artistLead: home.artistLead,
    artistBio: home.artistBio,
    artistPhoto,
    pullQuote: home.pullQuote,
    pullQuoteHighlight: home.pullQuoteHighlight,
    pullQuoteWork: ref(`artwork-${home.pullQuoteWork}`),
    process: steps.map((p, n) => ({ _type: "step", _key: key(n), title: p.title, body: p.body })),
    studioPhotos,
    exhibitions: exhibitions.map((e, n) => ({ _type: "exhibition", _key: key(n), ...e })),
    exhibitionPhoto: showPhoto,
    faqs: faqs.map((f, n) => ({ _type: "faq", _key: key(n), ...f })),
  });

  tx.createOrReplace({
    _id: "settings",
    _type: "settings",
    email: site.email,
    instagram: site.instagram,
    instagramDm: site.instagramDm,
    threads: site.threads,
    wikipedia: site.wikipedia,
    studio: site.studio,
    city: site.city,
  });

  await tx.commit();
  console.log(`Done: ${works.length} artworks, homepage and contact settings imported.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
