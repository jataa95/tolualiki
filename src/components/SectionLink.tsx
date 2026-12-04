"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { onSectionClick } from "./Nav";

/** Link to a home-page section that scrolls in place when already on the home page. */
export function SectionLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <Link href={`/#${id}`} className={className} onClick={(e) => onSectionClick(e, id)}>
      {children}
    </Link>
  );
}
