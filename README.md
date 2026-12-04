# Tolu Aliki — portfolio

Portfolio and enquiry site for Tolu Aliki, contemporary artist (painter & sculptor), Lagos.

Next.js 16 (App Router, Cache Components) · React 19 · Lenis smooth scroll · plain CSS.

## Run

```bash
npm install
npm run dev
```

## Where things live

- `src/content/site.ts`: every word, work, caption and FAQ. Edit here to add a painting.
- `public/works/<slug>.webp` + `<slug>-sm.webp`: each painting at full size (≤1440px) and as an 800px thumbnail.
- `public/studio/`, `public/media/`: studio photos and the exhibition clip.
- `src/app/works/[slug]`: a statically generated page per work (own URL, OG image and metadata).

Images skip the Vercel image optimiser (`images.unoptimized` in `next.config.ts`).
They are already pre-sized WebP, so add new ones the same way:

```bash
convert source.jpg -resize '1440x1440>' -strip -quality 82 public/works/my-work.webp
convert public/works/my-work.webp -resize '800x800>' -quality 78 public/works/my-work-sm.webp
```

## Before launch

- [ ] Add the studio email in `site.email`. Until then the enquiry form copies the message and opens an Instagram DM.
- [ ] Confirm titles marked as working titles: *Na Man You Be* (from the book cover) and *Summer Memoirs* (one piece of the series).
- [ ] Confirm years for *The Victor* and *The Navigator*: the captions say 2026, the canvases are signed 2025.
- [ ] Add medium and size for *Guarded Peace*, *Presence*, *Na Man You Be* and *Summer Memoirs*.
- [ ] Confirm the exhibition details (Presence, Abuja, June 2026; the 41 Luxe evening).
- [ ] Set `site.url` if the domain changes.
