"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from "lucide-react";
import { TLA_BROCHURE_SPREADS, type TlaBrochureSpread } from "@/lib/tla";

// Desktop two-page book spreads: [Cover], [2,3], [4,5], [6,7], [8,9], [Back Cover]
const BOOK_SPREADS: number[][] = [[0], [1, 2], [3, 4], [5, 6], [7, 8], [9]];

/**
 * View-only interactive magazine spread reader for all 10 pages of the TLA Season 14 brochure.
 * Displays facing two-page spreads on desktop and swipeable single pages on mobile,
 * with a clickable 10-page rail and fullscreen view-only zoom modal.
 */
export default function BrochureShelf() {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [zoomPageIndex, setZoomPageIndex] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);

  const totalPages = TLA_BROCHURE_SPREADS.length;
  const activePage = TLA_BROCHURE_SPREADS[activePageIndex] ?? TLA_BROCHURE_SPREADS[0];

  const currentSpreadIdx = Math.max(
    0,
    BOOK_SPREADS.findIndex((spread) => spread.includes(activePageIndex))
  );
  const currentSpread = BOOK_SPREADS[currentSpreadIdx] ?? [0];
  const isFacingSpread = currentSpread.length === 2;

  const zoomSpread: TlaBrochureSpread | null =
    zoomPageIndex !== null ? TLA_BROCHURE_SPREADS[zoomPageIndex] ?? null : null;

  const desktopSpreadTitle =
    isFacingSpread &&
    TLA_BROCHURE_SPREADS[currentSpread[0]] &&
    TLA_BROCHURE_SPREADS[currentSpread[1]]
      ? `${TLA_BROCHURE_SPREADS[currentSpread[0]].title} · ${TLA_BROCHURE_SPREADS[currentSpread[1]].title}`
      : activePage.title;

  useEffect(() => {
    if (zoomPageIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomPageIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (zoomPageIndex !== null) {
        if (event.key === "Escape") {
          setZoomPageIndex(null);
        } else if (event.key === "ArrowRight") {
          setZoomPageIndex((prev) =>
            prev === null ? null : (prev + 1) % totalPages
          );
        } else if (event.key === "ArrowLeft") {
          setZoomPageIndex((prev) =>
            prev === null ? null : (prev - 1 + totalPages) % totalPages
          );
        }
        return;
      }

      // Only handle keyboard arrows on the main stage when focus is inside the reader
      if (readerRef.current && readerRef.current.contains(document.activeElement)) {
        if (event.key === "ArrowRight") {
          setActivePageIndex((prev) => Math.min(totalPages - 1, prev + 1));
        } else if (event.key === "ArrowLeft") {
          setActivePageIndex((prev) => Math.max(0, prev - 1));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomPageIndex, totalPages]);

  const goToSpread = (spreadIdx: number) => {
    const clamped = Math.max(0, Math.min(BOOK_SPREADS.length - 1, spreadIdx));
    const firstPage = BOOK_SPREADS[clamped]?.[0] ?? 0;
    setActivePageIndex(firstPage);
  };

  const goToPage = (pageIdx: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, pageIdx));
    setActivePageIndex(clamped);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleStageTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStart.current = null;
      return;
    }
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
      return;
    }
    if (deltaX < 0) {
      goToPage(activePageIndex + 1);
    } else {
      goToPage(activePageIndex - 1);
    }
  };

  const handleModalTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const touch = e.changedTouches[0];
    if (!touch) {
      touchStart.current = null;
      return;
    }
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) {
      return;
    }
    setZoomPageIndex((prev) => {
      if (prev === null) return null;
      return deltaX < 0 ? (prev + 1) % totalPages : (prev - 1 + totalPages) % totalPages;
    });
  };

  const preventSave = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const desktopSpreadLabel =
    currentSpread.length === 2
      ? `Pages ${String(currentSpread[0] + 1).padStart(2, "0")}–${String(
          currentSpread[1] + 1
        ).padStart(2, "0")} of ${totalPages}`
      : `Page ${String(currentSpread[0] + 1).padStart(2, "0")} of ${totalPages}`;

  const progressScale = (activePageIndex + 1) / totalPages;

  return (
    <div
      ref={readerRef}
      className="flex flex-col gap-5 select-none"
      onContextMenu={preventSave}
    >
      {/* Dark Maroon Architectural Reading Stage */}
      <div className="bg-maroon_gradient text-light-neutral rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-md flex flex-col gap-6">
        {/* Stage Header & Progress */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-gold-light">
                <span className="md:hidden">
                  Page {String(activePageIndex + 1).padStart(2, "0")} of {totalPages}
                </span>
                <span className="hidden md:inline">{desktopSpreadLabel}</span>
                {" "}&bull; View-Only Prospectus
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-light-neutral break-words">
                <span className="md:hidden">{activePage.title}</span>
                <span className="hidden md:inline">{desktopSpreadTitle}</span>
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setZoomPageIndex(activePageIndex)}
              className="inline-flex w-full sm:w-auto min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-md border border-light-neutral/25 bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-light-neutral transition-colors hover:bg-white/20 active:scale-[0.97] touch-manipulation"
            >
              <Maximize2 size={14} />
              <span>Inspect Page</span>
            </button>
          </div>

          {/* Gold Reading Progress Bar (GPU transform scaleX) */}
          <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full w-full origin-left bg-gold transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ transform: `scaleX(${progressScale})` }}
            />
          </div>
        </div>

        {/* Desktop Facing Two-Page Spread Stage (md+) */}
        <div className="hidden md:flex items-center justify-between gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => goToSpread(currentSpreadIdx - 1)}
            disabled={currentSpreadIdx === 0}
            aria-label="Previous spread"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-light-neutral/25 bg-black/15 text-light-neutral transition-colors hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed active:scale-[0.96]"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            className={`flex-1 flex items-center justify-center ${
              isFacingSpread ? "gap-0" : ""
            }`}
          >
            {currentSpread.map((pageIdx, pos) => {
              const page = TLA_BROCHURE_SPREADS[pageIdx];
              if (!page) return null;
              const isLeftPage = isFacingSpread && pos === 0;
              const isRightPage = isFacingSpread && pos === 1;

              return (
                <button
                  key={page.src}
                  type="button"
                  onClick={() => setZoomPageIndex(pageIdx)}
                  onContextMenu={preventSave}
                  aria-label={`Inspect Page ${page.pageNumber}: ${page.title}`}
                  className={`group relative w-full max-w-[340px] aspect-[361/553] overflow-hidden bg-near-white shadow-2xl cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:scale-[1.01] motion-reduce:transition-none motion-reduce:transform-none ${
                    isLeftPage
                      ? "rounded-l-lg border-r border-black/15"
                      : isRightPage
                      ? "rounded-r-lg"
                      : "rounded-lg"
                  }`}
                >
                  <img
                    src={page.src}
                    alt={`TLA Season 14 Brochure — Page ${page.pageNumber}: ${page.title}`}
                    draggable={false}
                    className="h-full w-full object-cover pointer-events-none select-none"
                  />

                  {/* Subtle center book-gutter spine shadow */}
                  {isLeftPage && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/25 via-black/5 to-transparent"
                    />
                  )}
                  {isRightPage && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/25 via-black/5 to-transparent"
                    />
                  )}

                  {/* Protective view-only overlay + subtle zoom cue */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-end justify-end p-2.5 bg-transparent"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-dark-neutral/75 text-light-neutral opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <ZoomIn size={15} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToSpread(currentSpreadIdx + 1)}
            disabled={currentSpreadIdx === BOOK_SPREADS.length - 1}
            aria-label="Next spread"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-light-neutral/25 bg-black/15 text-light-neutral transition-colors hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed active:scale-[0.96]"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Mobile Single-Page Swipeable Stage (< md) */}
        <div
          className="flex md:hidden flex-col items-center gap-4 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleStageTouchEnd}
        >
          <button
            type="button"
            onClick={() => setZoomPageIndex(activePageIndex)}
            onContextMenu={preventSave}
            aria-label={`Inspect Page ${activePage.pageNumber}: ${activePage.title}`}
            className="relative w-full max-w-[300px] aspect-[361/553] overflow-hidden rounded-lg bg-near-white shadow-2xl cursor-zoom-in touch-manipulation"
          >
            <img
              src={activePage.src}
              alt={`TLA Season 14 Brochure — Page ${activePage.pageNumber}: ${activePage.title}`}
              draggable={false}
              className="h-full w-full object-cover pointer-events-none select-none"
            />
            <span
              aria-hidden="true"
              className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-dark-neutral/75 text-light-neutral"
            >
              <ZoomIn size={15} />
            </span>
          </button>

          <div className="flex items-center justify-between w-full max-w-[300px] gap-2">
            <button
              type="button"
              onClick={() => goToPage(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              aria-label="Previous page"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-light-neutral/25 bg-black/15 px-4 py-2.5 text-sm font-medium text-light-neutral transition-transform active:scale-[0.97] disabled:opacity-30 touch-manipulation"
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </button>
            <span className="text-xs text-light-neutral/80 text-center">Swipe or tap</span>
            <button
              type="button"
              onClick={() => goToPage(activePageIndex + 1)}
              disabled={activePageIndex === totalPages - 1}
              aria-label="Next page"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-light-neutral/25 bg-black/15 px-4 py-2.5 text-sm font-medium text-light-neutral transition-transform active:scale-[0.97] disabled:opacity-30 touch-manipulation"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Spread Caption */}
        <p className="text-xs sm:text-sm text-light-neutral/85 text-center max-w-[680px] mx-auto leading-relaxed">
          {activePage.caption}
        </p>
      </div>

      {/* Clickable 10-Page Thumbnail Rail */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-dark-neutral/65">
          <span className="font-semibold uppercase tracking-wider">
            Jump to Any Page (01–10)
          </span>
          <span className="md:hidden">Tap a page above to enlarge</span>
          <span className="hidden md:inline">Click a page on the stage above to enlarge</span>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-2.5">
          {TLA_BROCHURE_SPREADS.map((spread, index) => {
            const isSelected = index === activePageIndex;
            const isInDesktopSpread = currentSpread.includes(index);

            return (
              <button
                key={spread.src}
                type="button"
                onClick={() => setActivePageIndex(index)}
                onContextMenu={preventSave}
                aria-label={`Go to Page ${spread.pageNumber}: ${spread.title}`}
                aria-current={isSelected ? "page" : undefined}
                className={`group flex flex-col gap-1 text-left cursor-pointer rounded-md p-1.5 transition-[border-color,background-color,transform] duration-150 active:scale-[0.97] touch-manipulation ${
                  isSelected
                    ? "bg-maroon/10 ring-2 ring-maroon"
                    : isInDesktopSpread
                    ? "bg-gold/15 ring-1 ring-gold"
                    : "hover:bg-near-white"
                }`}
              >
                <div className="relative w-full aspect-[361/553] overflow-hidden rounded border border-dark-neutral/15 bg-near-white">
                  <img
                    src={spread.src}
                    alt={`Thumbnail of Page ${spread.pageNumber}`}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover pointer-events-none select-none"
                  />
                </div>
                <span
                  className={`text-[11px] font-semibold text-center ${
                    isSelected ? "text-maroon" : "text-dark-neutral/70"
                  }`}
                >
                  {String(spread.pageNumber).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* View-Only Fullscreen Inspect Modal (Zero Canva Links) */}
      {zoomSpread && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Page ${zoomSpread.pageNumber}: ${zoomSpread.title} — TLA Season 14 Brochure`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-neutral/85 p-3 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-[2px]"
          onClick={() => setZoomPageIndex(null)}
          onContextMenu={preventSave}
        >
          <div
            className="animate-page-enter relative flex w-full max-w-[780px] flex-col gap-4 sm:gap-5 rounded-2xl border border-dark-neutral/15 bg-background p-3.5 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-dark-neutral/10 pb-3">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
                  Page {String(zoomSpread.pageNumber).padStart(2, "0")} of {totalPages} &bull; View-Only
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
                  {zoomSpread.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setZoomPageIndex(null)}
                aria-label="Close brochure preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dark-neutral/15 text-dark-neutral transition-colors hover:border-maroon hover:text-maroon touch-manipulation"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
              <div
                className="md:col-span-7 flex justify-center bg-near-white rounded-xl p-2.5 sm:p-3 border border-dark-neutral/10 touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleModalTouchEnd}
              >
                <img
                  src={zoomSpread.src}
                  alt={`TLA Season 14 Brochure — Page ${zoomSpread.pageNumber}: ${zoomSpread.title}`}
                  draggable={false}
                  className="w-full max-w-[420px] aspect-[361/553] object-contain rounded-md shadow-sm pointer-events-none select-none"
                />
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-4 sm:gap-6 h-full">
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-0.5 bg-gold" />
                  <p className="text-sm sm:text-base text-dark-neutral/85 leading-relaxed">
                    {zoomSpread.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2.5 pt-3 border-t border-dark-neutral/10">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomPageIndex((prev) =>
                        prev === null ? null : (prev - 1 + totalPages) % totalPages
                      )
                    }
                    className="flex-1 md:flex-none inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-dark-neutral/15 bg-near-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-dark-neutral transition-colors hover:border-maroon/40 hover:text-maroon active:scale-[0.97] touch-manipulation"
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomPageIndex((prev) =>
                        prev === null ? null : (prev + 1) % totalPages
                      )
                    }
                    className="flex-1 md:flex-none inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-dark-neutral/15 bg-near-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-dark-neutral transition-colors hover:border-maroon/40 hover:text-maroon active:scale-[0.97] touch-manipulation"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
