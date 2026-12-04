"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { onSectionClick } from "./Nav";

/** Link to the enquiry form with a work (or "commission") pre-selected. */
export function EnquireLink({ work, className, children }: { work: string; className?: string; children: ReactNode }) {
  return (
    <Link
      className={className}
      href={`/?work=${work}#enquire`}
      onClick={(e) => {
        window.dispatchEvent(new CustomEvent("enquire-work", { detail: work }));
        onSectionClick(e, "enquire");
      }}
    >
      {children}
    </Link>
  );
}
