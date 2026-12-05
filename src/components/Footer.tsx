import Link from "next/link";
import type { Content } from "@/content/cms";
import { FooterLinks } from "./FooterLinks";

export function Footer({ site, works }: Pick<Content, "site" | "works">) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <p className="footer__lede">
            Big colour for <em>quiet moments.</em>
          </p>
          <div className="footer__cols">
            <FooterLinks />
            <div>
              <h3>Selected works</h3>
              <ul>
                {works.slice(0, 5).map((w) => (
                  <li key={w.slug}>
                    <Link href={`/works/${w.slug}`}>{w.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Elsewhere</h3>
              <ul>
                <li>
                  <a href={site.instagram} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={site.threads} target="_blank" rel="noreferrer">
                    Threads
                  </a>
                </li>
                <li>
                  <a href={site.wikipedia} target="_blank" rel="noreferrer">
                    Wikipedia
                  </a>
                </li>
                <li>{site.city}</li>
              </ul>
            </div>
          </div>
        </div>
        <p className="footer__word" aria-hidden="true">
          Tolu Aliki
        </p>
        <div className="footer__base">
          <span>© 2026 Tolu Aliki. All works and images © the artist.</span>
          <span>
            Built by{" "}
            <a href={site.builtBy.href} target="_blank" rel="noreferrer">
              {site.builtBy.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
