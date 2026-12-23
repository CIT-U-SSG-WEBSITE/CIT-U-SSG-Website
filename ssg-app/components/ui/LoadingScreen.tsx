import React from "react";
import Image from "next/image";

interface LoadingScreenProps {
  fullscreen?: boolean;
}

/**
 * Branded loading screen highlighting the CIT-U SSG crest.
 */
export default function LoadingScreen({ fullscreen = false }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading CIT-U Supreme Student Government"
      className={
        fullscreen
          ? "flex min-h-screen w-full flex-col items-center justify-center bg-background px-6 text-center"
          : "flex min-h-[calc(100vh-120px)] w-full flex-col items-center justify-center bg-background px-6 pb-16 text-center"
      }
    >
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="animate-ring-pulse absolute h-36 w-36 rounded-full bg-gradient-to-tr from-maroon/20 via-gold/25 to-maroon-light/20 blur-md"
        />
        <div
          aria-hidden="true"
          className="animate-ring-spin absolute h-32 w-32 rounded-full border-2 border-gold/25 border-t-maroon border-r-gold"
        />
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-gold/30 bg-near-white shadow-lg">
          <Image
            src="/logo.png"
            alt="CIT-U Supreme Student Government Logo"
            width={88}
            height={88}
            priority
            className="animate-logo-float h-16 w-16 object-contain md:h-20 md:w-20"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col items-center gap-1.5">
        <span className="font-serif text-lg font-medium tracking-tight text-maroon md:text-xl">
          CIT-U Supreme Student Government
        </span>
        <span className="text-xs font-medium tracking-wide text-dark-neutral/65 md:text-sm">
          For the Technologians, Always
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 h-1 w-32 overflow-hidden rounded-full bg-maroon/10"
      >
        <div className="animate-bar-slide h-full w-1/2 rounded-full bg-gradient-to-r from-maroon via-gold to-maroon-light" />
      </div>
    </div>
  );
}
