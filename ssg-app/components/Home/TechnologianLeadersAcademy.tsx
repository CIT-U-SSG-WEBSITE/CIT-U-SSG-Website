import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import BrochureCoverPreview from "@/components/TLA/BrochureCoverPreview";
import {
  TLA_ACADEMIC_YEAR,
  TLA_FACEBOOK_URL,
  TLA_SEASON,
  TLA_SLOGAN,
  TLA_THEME,
} from "@/lib/tla";

/**
 * Homepage editorial prospectus section for the Technologian Leaders Academy (Season 14).
 */
export default function TechnologianLeadersAcademy() {
  return (
    <section
      aria-labelledby="tla-heading"
      className="w-full max-w-[1320px] flex flex-col gap-10 md:gap-12 px-4 md:px-10 lg:px-16"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 lg:gap-8">
        <div className="flex flex-col lg:max-w-[680px] gap-2.5 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            Commission on Internal Affairs &bull; {TLA_SEASON} &bull; {TLA_ACADEMIC_YEAR}
          </span>
          <h2
            id="tla-heading"
            className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral break-words"
          >
            Technologian Leaders Academy
          </h2>
          <p className="font-serif italic text-sm sm:text-base text-dark-neutral/75">
            &ldquo;{TLA_SLOGAN}&rdquo;
          </p>
        </div>

        <Link href="/tla" className="w-full sm:w-fit shrink-0">
          <Button variant="default" className="w-full sm:w-fit min-h-[44px]">
            Explore Season 14
            <ArrowRight />
          </Button>
        </Link>
      </div>

      {/* Asymmetric Editorial Prospectus Split */}
      <div className="border-t border-dark-neutral/15 pt-8 md:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Overview, Provenance & Subtle Cover Preview */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start min-w-0">
          <BrochureCoverPreview />

          <div className="flex flex-col gap-4 min-w-0">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                Theme: {TLA_THEME.title}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-neutral leading-snug break-words">
                A one-year leadership and character formation academy for Technologians.
              </h3>
            </div>

            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              Inspired by the Ramon Aboitiz Foundation Inc. (RAFI) Young Minds Academy Program,
              TLA guides student fellows from orientation and six formation modules through project
              defense, community implementation, and graduation — inspiring partner student leadership
              academies across Cebu.
            </p>

            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              {TLA_THEME.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              <Link href="/tla" className="group w-fit">
                <Button variant="ghost" className="!px-0 min-h-[44px] text-maroon hover:text-maroon-light">
                  Read Full Prospectus
                  <ArrowRight className="transition-transform duration-150 group-hover:translate-x-1" />
                </Button>
              </Link>
              <span aria-hidden="true" className="hidden sm:inline text-dark-neutral/25">|</span>
              <a
                href={TLA_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-dark-neutral/80 transition-colors hover:text-maroon active:scale-[0.97] touch-manipulation"
              >
                <span>TLA Facebook Page</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Gold-Ruled Fields of Focus Index */}
        <div className="lg:col-span-5 border-l-2 border-gold pl-5 sm:pl-6 flex flex-col gap-3 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-dark-neutral/60">
            Four Fields of Focus
          </span>

          <ol className="divide-y divide-dark-neutral/10">
            {TLA_THEME.fieldsOfFocus.map((field, idx) => (
              <li key={field.title} className="py-3.5 first:pt-1 last:pb-0 flex gap-3.5 items-baseline">
                <span className="font-serif text-sm font-bold text-maroon shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-serif text-base font-bold text-dark-neutral break-words">
                    {field.title}
                  </span>
                  <span className="text-xs sm:text-sm text-dark-neutral/70 leading-relaxed">
                    {field.description}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
