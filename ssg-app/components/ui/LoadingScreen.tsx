import React from "react";
import Image from "next/image";

interface LoadingScreenProps {
  variant?: "splash" | "route";
  phase?: "loading" | "exiting";
}

/**
 * Branded loading screen highlighting the CIT-U SSG crest.
 * - "splash": matte institutional maroon surface with pure ivory crest, masked wordmark, gold hairline, and smooth forward crest zoom outro.
 * - "route": quiet institutional paper canvas loader for Next.js route suspense transitions.
 */
export default function LoadingScreen({
  variant = "route",
  phase = "loading",
}: LoadingScreenProps) {
  if (variant === "splash") {
    const isExiting = phase === "exiting";

    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading CIT-U Supreme Student Government"
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-maroon px-6 text-center"
      >
        <div className="flex flex-col items-center">
          {/* Pure transparent ivory crest with pre-promoted GPU forward zoom layer */}
          <div className="animate-crest-enter">
            <div
              className={
                isExiting
                  ? "animate-logo-zoom-forward will-change-[transform,opacity] [backface-visibility:hidden]"
                  : "will-change-[transform,opacity] [backface-visibility:hidden]"
              }
            >
              <Image
                src="/logo-ivory.png"
                alt="CIT-U Supreme Student Government Crest"
                width={1080}
                height={1080}
                priority
                className="h-28 w-28 object-contain sm:h-32 sm:w-32"
              />
            </div>
          </div>

          {/* Masked editorial lockup & hairline (dissolve cleanly as the crest zooms forward) */}
          <div
            className={`flex flex-col items-center transition-[opacity,transform] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
              isExiting ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            <div className="mt-6 flex flex-col items-center gap-1.5">
              <div className="overflow-hidden">
                <span
                  className="animate-wordmark-reveal block font-serif text-xl font-medium tracking-tight text-near-white sm:text-2xl"
                  style={{ animationDelay: "80ms" }}
                >
                  CIT-U Supreme Student Government
                </span>
              </div>
              <div className="overflow-hidden">
                <span
                  className="animate-wordmark-reveal block text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light/85"
                  style={{ animationDelay: "140ms" }}
                >
                  42nd Administration &bull; Est. 1984
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="mt-6 h-[1.5px] w-40 overflow-hidden bg-gold-light/20 sm:w-48"
            >
              <div className="animate-hairline-draw h-full w-full bg-gold-light" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default quiet institutional paper route loader
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading CIT-U Supreme Student Government"
      className="flex min-h-[calc(100vh-120px)] w-full flex-col items-center justify-center bg-background px-6 pb-16 text-center"
    >
      <Image
        src="/logo-maroon.png"
        alt="CIT-U Supreme Student Government Crest"
        width={512}
        height={512}
        priority
        className="h-20 w-20 object-contain sm:h-24 sm:w-24"
      />

      <span className="mt-5 font-serif text-base font-medium tracking-tight text-maroon sm:text-lg">
        CIT-U Supreme Student Government
      </span>

      <div
        aria-hidden="true"
        className="mt-4 h-[1.5px] w-32 overflow-hidden bg-maroon/15"
      >
        <div className="animate-hairline-glide h-full w-2/5 bg-maroon" />
      </div>
    </div>
  );
}
