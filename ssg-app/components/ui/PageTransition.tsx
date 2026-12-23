"use client";

import React from "react";
import { usePathname } from "next/navigation";

/**
 * Applies a subtle GPU-composited entrance animation on route changes.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-enter">
      {children}
    </div>
  );
}
