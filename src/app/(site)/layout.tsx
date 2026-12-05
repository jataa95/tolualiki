import type { Metadata, Viewport } from "next";
import { INTRO_KEY } from "@/content/site";
import { getContent } from "@/content/cms";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import "lenis/dist/lenis.css";
import "../globals.css";

const title = "Tolu Aliki — Contemporary Artist, Painter & Sculptor, Lagos";
const description =
  "The studio of Tolu Aliki, a contemporary Nigerian painter and sculptor in Lagos. Bold colour, oversized eyes and quiet stories of love, family and ambition. View the works and enquire about collecting or commissions.";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: "%s — Tolu Aliki" },
    description,
    keywords: ["Tolu Aliki", "Aliki", "Nigerian artist", "contemporary African art", "Lagos painter", "acrylic on canvas", "art commission", "The Art Studio"],
    authors: [{ name: site.name }],
    openGraph: { title, description, url: site.url, siteName: site.name, type: "website", locale: "en_NG", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Tolu Aliki — The Victor, Arrival and The Navigator" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
    alternates: { canonical: "/" },
  };
}

export const viewport: Viewport = { themeColor: "#F3EEE6" };

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { site, works, faqs } = await getContent();
  const abs = (u: string) => (u.startsWith("http") ? u : `${site.url}${u}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#artist`,
        name: site.name,
        jobTitle: "Contemporary Artist, Painter & Sculptor",
        url: site.url,
        address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        sameAs: [site.instagram, site.threads, site.wikipedia],
      },
      ...works.map((w) => ({
        "@type": "VisualArtwork",
        name: w.title,
        dateCreated: String(w.year),
        artform: "Painting",
        ...(w.medium ? { artMedium: "Acrylic", artworkSurface: "Canvas" } : {}),
        image: abs(w.image),
        url: `${site.url}/works/${w.slug}`,
        creator: { "@id": `${site.url}/#artist` },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(!sessionStorage.getItem("${INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("preloading")}catch(e){}`,
        }}
      />
      <Preloader />
      <span id="top" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SmoothScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav site={site} />
      <main id="main">{children}</main>
      <Footer site={site} works={works} />
    </>
  );
}
