"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CTC_EMAIL } from "@/lib/ctc";

interface CopyEmailButtonProps {
  className?: string;
  email?: string;
  label?: string;
}

/**
 * One-tap clipboard copy button for an email address (useful when page text selection is disabled).
 */
export default function CopyEmailButton({
  className = "",
  email = CTC_EMAIL,
  label = "Copy email",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains available.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${email}`}
      className={`inline-flex min-h-[40px] touch-manipulation cursor-pointer items-center justify-center gap-2 rounded-md border border-dark-neutral/15 bg-background px-3.5 py-2 text-sm font-medium text-dark-neutral transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-maroon/40 hover:text-maroon active:scale-[0.97] ${className}`}
    >
      {copied ? <Check size={15} className="text-maroon" /> : <Copy size={15} />}
      <span>{copied ? "Copied!" : label}</span>
    </button>
  );
}
