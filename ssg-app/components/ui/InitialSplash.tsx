"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";

/**
 * Brief branded splash overlay shown on initial site visit or full reload.
 */
export default function InitialSplash() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const holdMs = prefersReducedMotion ? 120 : 550;
    const fadeMs = prefersReducedMotion ? 180 : 380;

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, holdMs + fadeMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-[100] bg-background transition-[opacity,transform] duration-[350ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
        phase === "fading"
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "opacity-100"
      }`}
    >
      <LoadingScreen fullscreen />
    </div>
  );
}
