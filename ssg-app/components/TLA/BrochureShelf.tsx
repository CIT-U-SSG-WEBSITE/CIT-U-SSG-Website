"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { TLA_BROCHURE_SPREADS, TLA_BROCHURE_URL, type TlaBrochureSpread } from "@/lib/tla";

/**
 * Editorial prospectus shelf displaying curated Season 14 brochure spreads at sharp native scale
 * with an accessible click-to-inspect lightbox modal.
 */
export default function BrochureShelf() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeSpread: TlaBrochureSpread | null =
    activeIndex !== null ? TLA_BROCHURE_SPREADS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % TLA_BROCHURE_SPREADS.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + TLA_BROCHURE_SPREADS.length) % TLA_BROCHURE_SPREADS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + TLA_BROCHURE_SPREADS.length) % TLA_BROCHURE_SPREADS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % TLA_BROCHURE_SPREADS.length
    );
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {TLA_BROCHURE_SPREADS.map((spread, index) => (
          <button
            key={spread.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group flex flex-col gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-lg active:scale-[0.98] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
            aria-label={`Inspect ${spread.title} (Page ${spread.pageNumber})`}
          >
            <div className="relative w-full max-w-[260px] aspect-[361/553] overflow-hidden rounded-lg border border-dark-neutral/15 bg-near-white shadow-xs transition-[border-color,box-shadow] duration-200 group-hover:border-maroon/50 group-hover:shadow-md">
              <img
                src={spread.src}
                alt={`TLA Season 14 Brochure — ${spread.title}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-dark-neutral/75 text-light-neutral opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              >
                <ZoomIn size={14} />
              </span>
            </div>

            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-maroon">
                Page {String(spread.pageNumber).padStart(2, "0")}
              </span>
              <span className="font-serif text-sm font-bold text-dark-neutral group-hover:text-maroon transition-colors break-words">
                {spread.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeSpread && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSpread.title} — TLA Season 14 Brochure`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-neutral/80 p-4 sm:p-6 backdrop-blur-[2px]"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-[780px] flex-col gap-5 rounded-2xl border border-dark-neutral/15 bg-background p-5 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-dark-neutral/10 pb-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
                  Prospectus Spread {String(activeSpread.pageNumber).padStart(2, "0")} of{" "}
                  {String(TLA_BROCHURE_SPREADS.length).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
                  {activeSpread.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close brochure preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dark-neutral/15 text-dark-neutral transition-colors hover:border-maroon hover:text-maroon"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 flex justify-center bg-near-white rounded-xl p-3 border border-dark-neutral/10">
                <img
                  src={activeSpread.src}
                  alt={`TLA Season 14 Brochure — ${activeSpread.title}`}
                  className="w-full max-w-[361px] aspect-[361/553] object-contain rounded-md shadow-sm"
                />
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-0.5 bg-gold" />
                  <p className="text-sm sm:text-base text-dark-neutral/85 leading-relaxed">
                    {activeSpread.caption}
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-2 border-t border-dark-neutral/10">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dark-neutral/15 bg-near-white px-3 py-2 text-xs font-semibold text-dark-neutral transition-colors hover:border-maroon/40 hover:text-maroon active:scale-[0.97]"
                    >
                      <ChevronLeft size={15} />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dark-neutral/15 bg-near-white px-3 py-2 text-xs font-semibold text-dark-neutral transition-colors hover:border-maroon/40 hover:text-maroon active:scale-[0.97]"
                    >
                      <span>Next</span>
                      <ChevronRight size={15} />
                    </button>
                  </div>

                  <a
                    href={TLA_BROCHURE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-maroon px-4 py-2.5 text-sm font-medium text-light-neutral transition-opacity hover:opacity-90 active:scale-[0.97]"
                  >
                    <span>Open Full Brochure on Canva</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
