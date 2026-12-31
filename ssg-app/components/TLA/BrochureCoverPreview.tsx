"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * View-only framed Season 14 Cover preview for the Homepage TLA section.
 * Links directly to /tla#brochure and blocks casual drag/right-click saving.
 */
export default function BrochureCoverPreview() {
  return (
    <Link
      href="/tla#brochure"
      onContextMenu={(e) => e.preventDefault()}
      aria-label="Read the 10-page TLA Season 14 interactive brochure"
      className="group mx-auto sm:mx-0 flex flex-col items-center sm:items-start gap-2.5 w-[184px] sm:w-[176px] shrink-0 select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-lg"
    >
      <div className="relative w-full aspect-[361/553] overflow-hidden rounded-lg border border-dark-neutral/15 bg-near-white shadow-md transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-maroon/40 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none">
        <img
          src="/tla/brochure-cover.png"
          alt="Technologian Leaders Academy Season 14 Official Cover"
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover pointer-events-none select-none"
        />
      </div>

      <span className="inline-flex items-center gap-1 text-xs font-semibold text-maroon group-hover:text-maroon-light transition-colors">
        <span>Read 10-Page Brochure</span>
        <ArrowRight
          size={13}
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
