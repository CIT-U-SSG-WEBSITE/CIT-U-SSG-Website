import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Mail } from "lucide-react";
import { fetchOfficersByCommission } from "@/backend/controllers/officerController";
import { OfficerModel } from "@/backend/models/officerModel";
import OfficerCard from "@/components/Government/Officers/OfficerCard";
import CopyEmailButton from "@/components/Concerns/CopyEmailButton";
import BrochureShelf from "@/components/TLA/BrochureShelf";
import { Button } from "@/components/ui/Button";
import {
  CIA_COMMISSION_ID,
  TLA_ABOUT,
  TLA_ACADEMIC_YEAR,
  TLA_BROCHURE_URL,
  TLA_EMAIL_OFFICIAL,
  TLA_EMAIL_SEASON14,
  TLA_FACEBOOK_URL,
  TLA_GOALS,
  TLA_INSPIRED_SCHOOLS,
  TLA_JOURNEY,
  TLA_MISSION,
  TLA_SEASON,
  TLA_SLOGAN,
  TLA_THEME,
  TLA_VISION,
} from "@/lib/tla";

export const revalidate = 300;

export const metadata = {
  title: "Technologian Leaders Academy (TLA) | CIT-U SSG",
  description:
    "Technologian Leaders Academy Season 14 (A.Y. 2026–2027) — leadership and character development under the CIT-U Supreme Student Government Commission on Internal Affairs.",
};

const romanNumerals = ["I", "II", "III", "IV"];

export default async function TlaPage() {
  let ciaOfficers: OfficerModel[] = [];

  try {
    ciaOfficers = await fetchOfficersByCommission("CIA", [
      "CIA TLA Headmaster",
      "CIA TLA Asst. Headmaster",
      "CIA TLA Executive Secretary",
    ]);
  } catch (error) {
    console.error("Error loading TLA officers:", error);
  }

  const tlaOfficers = ciaOfficers.filter((officer) =>
    officer.position?.toLowerCase().includes("tla")
  );
  const displayedOfficers = tlaOfficers.length > 0 ? tlaOfficers : ciaOfficers;

  const journey2026 = TLA_JOURNEY.filter((item) => item.year === "2026");
  const journey2027 = TLA_JOURNEY.filter((item) => item.year === "2027");

  return (
    <div className="w-full h-fit flex flex-col gap-16 md:gap-24 pb-20 md:pb-28">
      {/* 1. Full-Bleed Architectural Masthead */}
      <header className="w-full bg-maroon_gradient text-light-neutral">
        <div className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 py-10 sm:py-14 md:py-16 flex flex-col gap-6">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-medium text-light-neutral/80 transition-colors hover:text-gold-light"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col gap-3 max-w-[820px] min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">
              Commission on Internal Affairs &bull; {TLA_SEASON} &bull; {TLA_ACADEMIC_YEAR}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[115%] break-words">
              Technologian Leaders Academy
            </h1>
            <div className="w-16 h-0.5 bg-gold my-1" />
            <p className="font-serif italic text-base sm:text-lg text-light-neutral/90">
              &ldquo;{TLA_SLOGAN}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={TLA_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit"
            >
              <Button variant="secondary" size="lg" className="w-full sm:w-fit font-semibold">
                Follow TLA on Facebook
                <ExternalLink />
              </Button>
            </a>
            <a
              href={`mailto:${TLA_EMAIL_OFFICIAL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-fit border-light-neutral/35 bg-transparent text-light-neutral hover:bg-white/10 hover:text-near-white"
              >
                <Mail size={16} />
                <span>{TLA_EMAIL_OFFICIAL}</span>
              </Button>
            </a>
            <Link
              href={`/government/commissions/executive/${CIA_COMMISSION_ID}`}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-light-neutral/85 transition-colors hover:text-gold-light"
            >
              <span>CIA Commission</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. About & Regional Reach */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            About the Academy
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
            Values-Driven Formation Since Day One
          </h2>
          <div className="flex flex-col gap-4 text-sm sm:text-base text-dark-neutral/80 leading-relaxed pt-1">
            {TLA_ABOUT.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5 border-l-2 border-gold pl-5 sm:pl-6 flex flex-col gap-3 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-dark-neutral/60">
            Inspired Academies Across Cebu
          </span>
          <p className="text-sm text-dark-neutral/75 leading-relaxed">
            TLA’s model has encouraged sister universities and secondary schools to launch their own
            student leadership academies:
          </p>
          <ul className="divide-y divide-dark-neutral/10 pt-1">
            {TLA_INSPIRED_SCHOOLS.map((school) => (
              <li key={school} className="py-2.5 text-sm font-medium text-dark-neutral">
                {school}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* 3. Vision, Mission & Goals (Brochure Page 3-Inspired Typographic Ledger) */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="border-t-2 border-maroon pt-5 flex flex-col gap-3 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
              Our Vision
            </span>
            <p className="font-serif text-lg sm:text-xl text-dark-neutral leading-relaxed">
              {TLA_VISION}
            </p>
          </div>

          <div className="border-t-2 border-gold pt-5 flex flex-col gap-3 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
              Our Mission
            </span>
            <p className="font-serif text-lg sm:text-xl text-dark-neutral leading-relaxed">
              {TLA_MISSION}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
              Guiding Mandate
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
              Goals &amp; Objectives
            </h2>
          </div>

          <ol className="border-t border-b border-dark-neutral/15 divide-y divide-dark-neutral/15">
            {TLA_GOALS.map((goal, index) => (
              <li
                key={index}
                className="py-4 sm:py-5 flex items-baseline gap-5 sm:gap-8 min-w-0"
              >
                <span className="font-serif text-xl sm:text-2xl font-bold text-maroon shrink-0 w-9">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm sm:text-base text-dark-neutral/85 leading-relaxed">
                  {goal}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Season 14 Theme (Full-Bleed Maroon Gradient) */}
      <section className="w-full bg-maroon_gradient text-light-neutral py-12 sm:py-16">
        <div className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-10">
          <div className="flex flex-col gap-2.5 max-w-[740px] min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">
              {TLA_SEASON} Theme
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-medium leading-[115%]">
              {TLA_THEME.title}
            </h2>
            <p className="text-sm sm:text-base text-light-neutral/85 leading-relaxed">
              {TLA_THEME.description}
            </p>
          </div>

          <div className="border-t border-light-neutral/20 pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-light-neutral/20">
            {TLA_THEME.fieldsOfFocus.map((field, idx) => (
              <div
                key={field.title}
                className="flex flex-col gap-2.5 lg:px-6 lg:first:pl-0 lg:last:pr-0 min-w-0"
              >
                <span className="font-serif text-sm font-bold text-gold-light">
                  {romanNumerals[idx]}.
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug break-words">
                  {field.title}
                </h3>
                <p className="text-xs sm:text-sm text-light-neutral/80 leading-relaxed">
                  {field.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Unified Season 14 Roadmap (Brochure Page 6-Inspired Prospectus Rail) */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-[720px]">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            {TLA_ACADEMIC_YEAR} Curriculum &amp; Schedule
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
            Season 14 Journey
          </h2>
          <p className="text-sm sm:text-base text-dark-neutral/75 leading-relaxed">
            Every milestone from cohort recruitment and orientation to the six formation modules,
            capstone defense, community implementation, and graduation.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {[
            { year: "2026", label: "First Semester · Foundation", items: journey2026 },
            { year: "2027", label: "Second Semester · Capstone & Action", items: journey2027 },
          ].map((chapter) => (
            <div
              key={chapter.year}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-3 flex flex-col gap-1 lg:sticky lg:top-28">
                <span className="font-serif text-5xl sm:text-6xl font-bold text-maroon/15 leading-none select-none">
                  {chapter.year}
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
                  {chapter.label}
                </span>
              </div>

              <ol className="lg:col-span-9 border-l border-maroon/25 pl-5 sm:pl-8 divide-y divide-dark-neutral/10">
                {chapter.items.map((item) => (
                  <li
                    key={`${item.date}-${item.title}`}
                    className="relative py-5 first:pt-1 last:pb-1 flex flex-col gap-1.5 min-w-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] sm:-left-[37px] top-6 first:top-2 h-2.5 w-2.5 rounded-full bg-maroon ring-4 ring-background"
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-semibold text-maroon">{item.date}</span>
                      <span aria-hidden="true" className="text-dark-neutral/25">&bull;</span>
                      <span className="font-semibold uppercase tracking-wider text-gold-dark">
                        {item.phase}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
                      {item.title}
                    </h3>
                    <p className="text-sm text-dark-neutral/80 leading-relaxed max-w-[680px]">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Official Season 14 Prospectus Shelf */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-8 border-t border-dark-neutral/15 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
              Official Brochure
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
              Season 14 Prospectus Spreads
            </h2>
            <p className="text-sm sm:text-base text-dark-neutral/75">
              Select any page below to inspect the official brochure spread in detail.
            </p>
          </div>

          <a
            href={TLA_BROCHURE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit shrink-0"
          >
            <Button variant="outline" className="gap-2">
              <span>View Full Brochure</span>
              <ExternalLink size={15} />
            </Button>
          </a>
        </div>

        <BrochureShelf />
      </section>

      {/* 7. TLA Leadership Team */}
      {displayedOfficers.length > 0 && (
        <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-8 border-t border-dark-neutral/15 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
                Commission on Internal Affairs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
                TLA Leadership Team
              </h2>
              <p className="text-sm sm:text-base text-dark-neutral/75">
                Student leaders stewarding {TLA_SEASON} under the Supreme Student Government.
              </p>
            </div>
            <Link
              href={`/government/commissions/executive/${CIA_COMMISSION_ID}`}
              className="w-fit shrink-0"
            >
              <Button variant="outline" size="sm" className="gap-1.5">
                <span>View CIA Commission</span>
                <ArrowRight size={14} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {displayedOfficers.map((officer) => (
              <OfficerCard
                key={officer.id}
                officer={officer}
                stripCommissionPrefix
              />
            ))}
          </div>
        </section>
      )}

      {/* 8. Official TLA Channels */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-6 border-t border-dark-neutral/15 pt-12">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            Inquiries &amp; Partnerships
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
            Connect with TLA
          </h2>
        </div>

        <div className="border-t border-b border-dark-neutral/15 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dark-neutral/15">
          <div className="py-5 md:pr-6 flex flex-col justify-between gap-4 min-w-0">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-dark-neutral/60">
                Facebook Page
              </span>
              <span className="font-serif text-base font-bold text-dark-neutral">
                /TechnologianLeadersAcademy
              </span>
            </div>
            <a
              href={TLA_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit"
            >
              <Button variant="default" size="sm" className="gap-1.5">
                <span>Visit Page</span>
                <ExternalLink size={14} />
              </Button>
            </a>
          </div>

          <div className="py-5 md:px-6 flex flex-col justify-between gap-4 min-w-0">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-dark-neutral/60">
                Official TLA Email
              </span>
              <span className="font-serif text-base font-bold text-dark-neutral break-all">
                {TLA_EMAIL_OFFICIAL}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${TLA_EMAIL_OFFICIAL}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Mail size={14} />
                  <span>Send Email</span>
                </Button>
              </a>
              <CopyEmailButton email={TLA_EMAIL_OFFICIAL} label="Copy" />
            </div>
          </div>

          <div className="py-5 md:pl-6 flex flex-col justify-between gap-4 min-w-0">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-dark-neutral/60">
                Season 14 Secretariat
              </span>
              <span className="font-serif text-base font-bold text-dark-neutral break-all">
                {TLA_EMAIL_SEASON14}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${TLA_EMAIL_SEASON14}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Mail size={14} />
                  <span>Send Email</span>
                </Button>
              </a>
              <CopyEmailButton email={TLA_EMAIL_SEASON14} label="Copy" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
