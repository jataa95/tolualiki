"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import type { Content } from "@/content/cms";
import { scrollToId } from "./SmoothScroll";

export const links = [
  { id: "works", label: "Works" },
  { id: "artist", label: "The Artist" },
  { id: "studio", label: "Studio" },
  { id: "exhibitions", label: "Exhibitions" },
  { id: "faq", label: "FAQ" },
];

/** If the section is on this page, scroll to it in place; otherwise let the link navigate to /#id. */
export function onSectionClick(e: MouseEvent, id: string, after?: () => void) {
  after?.();
  if (!document.getElementById(id)) return;
  e.preventDefault();
  // Wait for the menu to close (and scrolling to unlock) before moving.
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
}

/** Masthead: hides while scrolling down, returns on the way up. */
export function Nav({ site }: { site: Content["site"] }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"top" | "shown" | "hidden">("top");
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last.current;
      last.current = y;
      setState(y < 60 ? "top" : down && y > 240 ? "hidden" : "shown");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav is-${open ? "shown" : state} ${open ? "is-open" : ""}`}>
      <div className="nav__bar">
        <Link href="/" className="nav__logo" aria-label={`${site.name} — home`} onClick={close}>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" />
            <ellipse cx="10.5" cy="16" rx="4.6" ry="3.4" />
            <ellipse cx="21.5" cy="16" rx="4.6" ry="3.4" />
            <circle cx="10.5" cy="16.6" r="2" />
            <circle cx="21.5" cy="16.6" r="2" />
          </svg>
          <span>
            Tolu Aliki
            <small>Painter &amp; Sculptor</small>
          </span>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l, i) => (
            <Link key={l.id} href={`/#${l.id}`} onClick={(e) => onSectionClick(e, l.id)}>
              <sup>{String(i + 1).padStart(2, "0")}</sup>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="btn btn--sm btn--ink nav__cta" href="/#enquire" onClick={(e) => onSectionClick(e, "enquire")}>
          Enquire
        </Link>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </div>

      <div id="menu" className="menu" hidden={!open}>
        <ol className="menu__list">
          {[...links, { id: "enquire", label: "Enquire" }].map((l, i) => (
            <li key={l.id} style={{ "--i": i } as React.CSSProperties}>
              <Link href={`/#${l.id}`} onClick={(e) => onSectionClick(e, l.id, close)}>
                <span className="menu__n">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ol>
        <div className="menu__foot">
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <span>{site.city}</span>
        </div>
      </div>
    </header>
  );
}
