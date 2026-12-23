"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref: string;
  label?: string;
}

/**
 * Navigates back to the previous history entry, or falls back to a parent route on direct entry.
 */
export default function BackButton({
  fallbackHref,
  label = "Back",
}: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-dark-neutral/10 bg-near-white px-4 py-2 text-sm font-medium text-dark-neutral shadow-xs transition-[transform,color,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-maroon/30 hover:text-maroon hover:shadow-sm active:scale-[0.97]"
    >
      <ArrowLeft
        size={16}
        className="transition-transform duration-200 group-hover:-translate-x-1"
      />
      <span>{label}</span>
    </button>
  );
}
