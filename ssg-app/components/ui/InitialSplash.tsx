"use client";

import React, { useEffect, useState } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";

type SplashPhase = "loading" | "complete" | "exiting" | "done";

/**
 * Ceremonial branded splash overlay shown on initial site visit or full reload.
 * Runs a determinate 0%->100% crest animation, pauses briefly at 100%, then lifts cleanly.
 */
export default function InitialSplash() {
  const [phase, setPhase] = useState<SplashPhase>("loading");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const exitTimer = window.setTimeout(() => {
        setPhase("exiting");
      }, 220);

      const doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 420);

      return () => {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    let minElapsed = false;
    let docReady = document.readyState === "complete";
    let sequenceStarted = false;

    const timers: number[] = [];

    const startCompletion = () => {
      if (sequenceStarted || !minElapsed || !docReady) return;
      sequenceStarted = true;
      setPhase("complete");

      timers.push(
        window.setTimeout(() => {
          setPhase("exiting");
        }, 220)
      );

      timers.push(
        window.setTimeout(() => {
          setPhase("done");
        }, 760)
      );
    };

    const handleLoad = () => {
      docReady = true;
      startCompletion();
    };

    if (!docReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    timers.push(
      window.setTimeout(() => {
        minElapsed = true;
        startCompletion();
      }, 1180)
    );

    // Safety cap so slow external assets never stall the splash reveal
    timers.push(
      window.setTimeout(() => {
        minElapsed = true;
        docReady = true;
        startCompletion();
      }, 2400)
    );

    return () => {
      window.removeEventListener("load", handleLoad);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      aria-hidden={phase === "exiting"}
      className={`fixed inset-0 z-[100] will-change-[clip-path,opacity] transition-[clip-path,opacity] duration-[520ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-opacity motion-reduce:duration-200 ${
        phase === "exiting"
          ? "pointer-events-none opacity-0 [clip-path:inset(0_0_100%_0)] motion-reduce:[clip-path:none]"
          : "opacity-100 [clip-path:inset(0_0_0_0)]"
      }`}
    >
      <LoadingScreen variant="splash" phase={phase} />
    </div>
  );
}
