"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";

type SplashPhase = "loading" | "exiting" | "done";

const SPLASH_SESSION_KEY = "ssg_splash_seen";

function subscribeEmpty() {
  return () => {};
}

function getSplashSeenSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Institutional opening curtain shown once per browser session on initial site arrival.
 * Lifts smoothly upward like an editorial cover once assets and the ~0.7s beat complete.
 */
export default function InitialSplash() {
  const alreadySeen = useSyncExternalStore(
    subscribeEmpty,
    getSplashSeenSnapshot,
    () => false
  );
  const [phase, setPhase] = useState<SplashPhase>("loading");

  useEffect(() => {
    if (alreadySeen) return;

    const prevOverflow = document.body.style.overflow;
    if (phase === "loading") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = prevOverflow;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [alreadySeen, phase]);

  useEffect(() => {
    if (alreadySeen) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const markSeen = () => {
      try {
        window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
      } catch {
        // Ignore sessionStorage restrictions in private/sandboxed contexts.
      }
    };

    if (prefersReducedMotion) {
      const exitTimer = window.setTimeout(() => {
        markSeen();
        setPhase("exiting");
      }, 260);

      const doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 480);

      return () => {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    let minElapsed = false;
    let docReady = document.readyState === "complete";
    let sequenceStarted = false;
    const timers: number[] = [];

    const startLift = () => {
      if (sequenceStarted || !minElapsed || !docReady) return;
      sequenceStarted = true;
      markSeen();
      setPhase("exiting");

      timers.push(
        window.setTimeout(() => {
          setPhase("done");
        }, 500)
      );
    };

    const handleLoad = () => {
      docReady = true;
      startLift();
    };

    if (!docReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    timers.push(
      window.setTimeout(() => {
        minElapsed = true;
        startLift();
      }, 700)
    );

    // Safety cap so slow external resources never block site entry
    timers.push(
      window.setTimeout(() => {
        minElapsed = true;
        docReady = true;
        startLift();
      }, 1600)
    );

    return () => {
      window.removeEventListener("load", handleLoad);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [alreadySeen]);

  if (alreadySeen || phase === "done") {
    return null;
  }

  return (
    <div
      aria-hidden={phase === "exiting"}
      className={
        phase === "exiting"
          ? "fixed inset-0 z-[100] overflow-hidden pointer-events-none will-change-transform animate-curtain-lift"
          : "fixed inset-0 z-[100] overflow-hidden will-change-transform"
      }
    >
      <LoadingScreen variant="splash" phase={phase} />
    </div>
  );
}
