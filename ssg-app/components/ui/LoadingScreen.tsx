import React from "react";
import Image from "next/image";

interface LoadingScreenProps {
  variant?: "splash" | "route";
  phase?: "loading" | "exiting";
}

/**
 * Branded loading screen highlighting the CIT-U SSG crest.
 * - "splash": matte institutional maroon charter cover with ivory crest, masked wordmark, and single gold hairline.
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
        className="relative flex min-h-screen w-full flex-col items-center justify-center border-b border-gold/45 bg-maroon px-6 text-center"
      >
        <div
          className={`flex flex-col items-center transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
            isExiting ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {/* Crisp ivory crest stamped directly on matte maroon */}
          <div className="animate-crest-enter">
            <Image
              src="/logo.png"
              alt="CIT-U Supreme Student Government Crest"
              width={160}
              height={160}
              priority
              className="h-24 w-24 object-contain brightness-0 invert opacity-95 sm:h-28 sm:w-28"
            />
          </div>

          {/* Masked editorial lockup */}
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

          {/* Single razor-thin gold hairline */}
          <div
            aria-hidden="true"
            className="mt-6 h-[1.5px] w-40 overflow-hidden bg-gold-light/20 sm:w-48"
          >
            <div className="animate-hairline-draw h-full w-full bg-gold-light" />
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
        src="/logo.png"
        alt="CIT-U Supreme Student Government Crest"
        width={160}
        height={160}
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
