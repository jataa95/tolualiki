import Link from "next/link";
import { getContent } from "@/content/cms";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "lenis/dist/lenis.css";
import "./globals.css";

export default async function NotFound() {
  const { site, works } = await getContent();
  return (
    <>
      <Nav site={site} />
      <main id="main">
        <section className="notfound">
          <p className="eyebrow">404</p>
          <h1 className="h2">
            This wall is <em>empty.</em>
          </h1>
          <Link className="btn btn--ink" href="/#works">
            See the works
          </Link>
        </section>
      </main>
      <Footer site={site} works={works} />
    </>
  );
}
