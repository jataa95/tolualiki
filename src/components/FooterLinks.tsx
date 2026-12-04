"use client";

import Link from "next/link";
import { links, onSectionClick } from "./Nav";

export function FooterLinks() {
  return (
    <div>
      <h3>Explore</h3>
      <ul>
        {[...links, { id: "enquire", label: "Enquire" }].map((l) => (
          <li key={l.id}>
            <Link href={`/#${l.id}`} onClick={(e) => onSectionClick(e, l.id)}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <a href="#top" onClick={(e) => onSectionClick(e, "top")}>
            Back to top ↑
          </a>
        </li>
      </ul>
    </div>
  );
}
