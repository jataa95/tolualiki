"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { site } from "@/content/site";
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

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__bar">
        <Link href="/" className="nav__logo" aria-label={`${site.name} — home`} onClick={close}>
          <span className="nav__dot" aria-hidden="true" />
          Tolu <em>Aliki</em>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.id} href={`/#${l.id}`} onClick={(e) => onSectionClick(e, l.id)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="btn btn--sm nav__cta" href="/#enquire" onClick={(e) => onSectionClick(e, "enquire")}>
          Enquire
        </Link>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="nav__burger" />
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
            Instagram
          </a>
          <span>{site.city}</span>
        </div>
      </div>
    </header>
  );
}
