import React from "react";
import Image from "next/image";

interface LoadingScreenProps {
  variant?: "splash" | "route";
  phase?: "loading" | "complete" | "exiting";
}

/**
 * Branded loading screen highlighting the CIT-U SSG crest.
 * - "splash": ceremonial maroon-and-gold screen with determinate 0%->100% progress and forward crest zoom reveal.
 * - "route": light canvas loader for Next.js route suspense transitions.
 */
export default function LoadingScreen({
  variant = "route",
  phase = "loading",
}: LoadingScreenProps) {
  if (variant === "splash") {
    const isComplete = phase === "complete";
    const isExiting = phase === "exiting";

    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading CIT-U Supreme Student Government"
        className="ssg-splash-backdrop relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(232,206,146,0.16)_0%,transparent_55%)]"
        />

        {/* Concentric architectural gold rings for depth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-gold-light/[0.06] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isExiting ? "scale-110 opacity-0" : "scale-100 opacity-100"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute h-[520px] w-[520px] rounded-full border border-gold-light/[0.06] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isExiting ? "scale-110 opacity-0" : "scale-100 opacity-100"
          }`}
        />

        <div className="relative flex flex-col items-center">
          {/* Outer Zoom Wrapper (isolated from entrance animation) */}
          <div
            className={
              isExiting
                ? "animate-logo-zoom-forward will-change-[transform,opacity]"
                : `transition-transform duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isComplete ? "scale-[1.04]" : "scale-100"
                  }`
            }
          >
            {/* Inner Entrance Wrapper */}
            <div className="animate-crest-enter relative flex h-[180px] w-[180px] items-center justify-center">
              {/* Ambient gold halo */}
              <div
                aria-hidden="true"
                className={`animate-halo-breathe absolute h-44 w-44 rounded-full bg-gold-light/20 blur-2xl transition-opacity duration-300 ${
                  isComplete ? "opacity-90" : "opacity-55"
                }`}
              />

              {/* Outer hairline gold ring / golden burst on exit */}
              <div
                aria-hidden="true"
                className={
                  isExiting
                    ? "animate-ring-burst absolute inset-1 rounded-full border border-gold-light/55"
                    : `absolute inset-1 rounded-full border transition-[transform,opacity,border-color] duration-300 ${
                        isComplete
                          ? "scale-[1.04] border-gold-light/45 opacity-100"
                          : "scale-100 border-gold-light/20 opacity-80"
                      }`
                }
              />

              {/* Determinate 0% -> 100% Gold Progress Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className={`absolute inset-0 h-full w-full -rotate-90 transition-opacity duration-[180ms] ${
                  isExiting ? "opacity-0" : "opacity-100"
                }`}
              >
                <defs>
                  <linearGradient
                    id="ssg-splash-gold-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#c9a45c" />
                    <stop offset="50%" stopColor="#f0d799" />
                    <stop offset="100%" stopColor="#b68d40" />
                  </linearGradient>
                </defs>
                <circle
                  cx="90"
                  cy="90"
                  r="84"
                  fill="none"
                  stroke="rgba(232, 206, 146, 0.18)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="84"
                  fill="none"
                  stroke="url(#ssg-splash-gold-gradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="528"
                  className="animate-ring-fill"
                />
              </svg>

              {/* Ivory Crest Medallion */}
              <div
                className={`relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border transition-[border-color,box-shadow,background-color] duration-200 md:h-36 md:w-36 ${
                  isExiting
                    ? "border-transparent bg-near-white/95 shadow-none"
                    : "border-gold-light/40 bg-near-white shadow-[0_24px_64px_-16px_rgba(0,0,0,0.5)]"
                }`}
              >
                <Image
                  src="/logo.png"
                  alt="CIT-U Supreme Student Government Logo"
                  width={512}
                  height={512}
                  priority
                  className="relative z-10 h-24 w-24 object-contain md:h-28 md:w-28"
                />
                <div
                  aria-hidden="true"
                  className="animate-crest-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Staggered Editorial Typography & Synchronized Bar (dissolve cleanly before forward zoom) */}
          <div
            className={`flex flex-col items-center transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isExiting ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            <div className="mt-7 flex flex-col items-center gap-1.5">
              <span
                className="animate-text-enter text-[10px] font-medium uppercase tracking-[0.28em] text-gold-light/85 md:text-[11px]"
                style={{ animationDelay: "80ms" }}
              >
                42nd Administration &bull; Est. 1984
              </span>
              <span
                className="animate-text-enter font-serif text-xl font-bold tracking-tight text-near-white md:text-2xl"
                style={{ animationDelay: "140ms" }}
              >
                CIT-U Supreme Student Government
              </span>
              <span
                className="animate-text-enter text-xs italic text-light-neutral/75 md:text-sm"
                style={{ animationDelay: "200ms" }}
              >
                For the Technologians, Always
              </span>
            </div>

            {/* Synchronized Determinate Gold Bar */}
            <div
              aria-hidden="true"
              className="mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-light-neutral/15 md:w-52"
            >
              <div className="animate-bar-fill h-full w-full rounded-full bg-gradient-to-r from-gold via-gold-light to-gold" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default route-level loader
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading CIT-U Supreme Student Government"
      className="flex min-h-[calc(100vh-120px)] w-full flex-col items-center justify-center bg-background px-6 pb-16 text-center"
    >
      <div className="animate-crest-enter relative flex h-36 w-36 items-center justify-center">
        <div
          aria-hidden="true"
          className="animate-halo-breathe absolute h-36 w-36 rounded-full bg-gradient-to-tr from-maroon/15 via-gold/25 to-maroon-light/15 blur-lg"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 144 144"
          className="animate-ring-spin absolute inset-0 h-full w-full"
        >
          <circle
            cx="72"
            cy="72"
            r="66"
            fill="none"
            stroke="rgba(128, 0, 0, 0.12)"
            strokeWidth="2.5"
          />
          <circle
            cx="72"
            cy="72"
            r="66"
            fill="none"
            stroke="var(--maroon)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="130 290"
          />
        </svg>
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-gold/35 bg-near-white shadow-lg">
          <Image
            src="/logo.png"
            alt="CIT-U Supreme Student Government Logo"
            width={160}
            height={160}
            priority
            className="h-20 w-20 object-contain"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-1">
        <span className="font-serif text-lg font-bold tracking-tight text-maroon md:text-xl">
          CIT-U Supreme Student Government
        </span>
        <span className="text-xs italic text-dark-neutral/65 md:text-sm">
          For the Technologians, Always
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-5 h-[2px] w-36 overflow-hidden rounded-full bg-maroon/15"
      >
        <div className="animate-bar-slide h-full w-1/2 rounded-full bg-gradient-to-r from-maroon via-gold to-maroon-light" />
      </div>
    </div>
  );
}
