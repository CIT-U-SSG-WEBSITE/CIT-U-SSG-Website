import Link from "next/link";
import { ArrowRight, Calendar, Compass, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  TLA_ACADEMIC_YEAR,
  TLA_FACEBOOK_URL,
  TLA_SEASON,
  TLA_SLOGAN,
  TLA_THEME,
} from "@/lib/tla";

/**
 * Homepage spotlight section for the Technologian Leaders Academy (TLA Season 14).
 */
export default function TechnologianLeadersAcademy() {
  return (
    <section
      aria-labelledby="tla-heading"
      className="flex w-full flex-col gap-6 sm:gap-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1.5 min-w-0">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-maroon/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-maroon">
            <Sparkles size={13} />
            {TLA_SEASON} · {TLA_ACADEMIC_YEAR}
          </span>
          <h2 id="tla-heading" className="text-2xl sm:text-3xl font-bold break-words">
            Technologian Leaders Academy
          </h2>
          <p className="text-sm sm:text-base text-dark-neutral/75 max-w-2xl">
            {TLA_SLOGAN}
          </p>
        </div>

        <Link href="/tla" className="w-fit shrink-0">
          <Button variant="outline" className="gap-2">
            <span>Explore TLA</span>
            <ArrowRight size={16} />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6 rounded-3xl border border-dark-neutral/10 bg-near-white p-6 sm:p-8">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
              <Compass size={15} />
              <span>Commission on Internal Affairs</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-neutral break-words">
              Theme: {TLA_THEME.title}
            </h3>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              {TLA_THEME.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TLA_THEME.fieldsOfFocus.map((field) => (
              <span
                key={field.title}
                className="rounded-full border border-dark-neutral/10 bg-background px-3 py-1.5 text-xs sm:text-sm font-medium text-dark-neutral"
              >
                {field.title}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/tla">
              <Button className="gap-2">
                <span>View Season 14 Program</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
            <a
              href={TLA_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-dark-neutral/15 bg-background px-4 py-2 text-sm font-medium text-dark-neutral transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-maroon/40 hover:text-maroon active:scale-[0.97]"
            >
              <span>TLA Facebook</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-3xl bg-maroon p-6 sm:p-8 text-white">
          <div className="flex flex-col gap-3">
            <div className="inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
              <Calendar size={15} />
              <span>One-Year Formation Journey</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
              Values-driven leadership &amp; character development.
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              Inspired by RAFI’s Young Minds Academy Program, TLA guides Technologians from Ignition and core leadership modules through project defense, implementation, and graduation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-2xl bg-white/10 p-3.5">
              <p className="font-serif text-2xl font-bold">6</p>
              <p className="text-xs text-white/80 mt-0.5">Core Modules + Micro-Module</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5">
              <p className="font-serif text-2xl font-bold">4</p>
              <p className="text-xs text-white/80 mt-0.5">Fields of Focus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
