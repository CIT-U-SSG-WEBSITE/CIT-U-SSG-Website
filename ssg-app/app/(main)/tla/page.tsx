import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Compass,
  ExternalLink,
  HeartHandshake,
  Mail,
  Sparkles,
  Target,
} from "lucide-react";
import { fetchOfficersByCommission } from "@/backend/controllers/officerController";
import { OfficerModel } from "@/backend/models/officerModel";
import OfficerCard from "@/components/Government/Officers/OfficerCard";
import CopyEmailButton from "@/components/Concerns/CopyEmailButton";
import BackButton from "@/components/ui/BackButton";
import { Button } from "@/components/ui/Button";
import {
  CIA_COMMISSION_ID,
  TLA_ABOUT,
  TLA_ACADEMIC_YEAR,
  TLA_CORE_PROGRAMS,
  TLA_EMAIL_OFFICIAL,
  TLA_EMAIL_SEASON14,
  TLA_FACEBOOK_URL,
  TLA_GOALS,
  TLA_INSPIRED_SCHOOLS,
  TLA_MISSION,
  TLA_SEASON,
  TLA_SLOGAN,
  TLA_THEME,
  TLA_TIMELINE,
  TLA_VISION,
} from "@/lib/tla";

export const revalidate = 300;

export const metadata = {
  title: "Technologian Leaders Academy (TLA) | CIT-U SSG",
  description:
    "Technologian Leaders Academy Season 14 (A.Y. 2026–2027) — leadership and character development under the CIT-U Supreme Student Government Commission on Internal Affairs.",
};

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

  return (
    <div className="w-full h-fit flex flex-col gap-12 sm:gap-16 pt-4 md:pt-8 pb-16 md:pb-24">
      <BackButton fallbackHref="/" label="Back to Home" />

      {/* Hero Section */}
      <section className="rounded-3xl bg-near-white border border-dark-neutral/10 p-6 sm:p-10 md:p-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            <Sparkles size={13} />
            {TLA_SEASON} · {TLA_ACADEMIC_YEAR}
          </span>
          <Link
            href={`/government/commissions/executive/${CIA_COMMISSION_ID}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-dark-neutral/15 bg-background px-3.5 py-1 text-xs font-semibold text-dark-neutral transition-colors hover:border-maroon/40 hover:text-maroon"
          >
            <span>Commission on Internal Affairs (CIA)</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="flex flex-col gap-3 min-w-0">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark-neutral leading-tight break-words">
            Technologian Leaders Academy
          </h1>
          <p className="text-base sm:text-lg font-medium text-maroon">
            “{TLA_SLOGAN}”
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-3 text-sm sm:text-base text-dark-neutral/85 leading-relaxed">
            {TLA_ABOUT.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-dark-neutral/10 bg-background p-5 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
              Inspired Academies Across Cebu
            </p>
            <ul className="flex flex-col gap-2 text-sm text-dark-neutral/85">
              {TLA_INSPIRED_SCHOOLS.map((school) => (
                <li key={school} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-maroon shrink-0" />
                  <span>{school}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={TLA_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="gap-2">
              <span>Follow TLA on Facebook</span>
              <ExternalLink size={15} />
            </Button>
          </a>
          <a
            href={`mailto:${TLA_EMAIL_OFFICIAL}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="gap-2">
              <Mail size={15} />
              <span>{TLA_EMAIL_OFFICIAL}</span>
            </Button>
          </a>
          <CopyEmailButton email={TLA_EMAIL_OFFICIAL} label="Copy tla@cit.edu" />
        </div>
      </section>

      {/* Vision, Mission & Goals */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl sm:text-3xl font-bold">Vision, Mission &amp; Goals</h2>
          <p className="text-sm sm:text-base text-dark-neutral/75">
            The guiding principles shaping every Technologian Leader.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-dark-neutral/10 bg-near-white p-6 sm:p-7 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
              <Compass size={16} />
              <span>Our Vision</span>
            </div>
            <p className="font-serif text-lg sm:text-xl text-dark-neutral leading-relaxed">
              {TLA_VISION}
            </p>
          </div>

          <div className="rounded-3xl border border-dark-neutral/10 bg-near-white p-6 sm:p-7 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
              <HeartHandshake size={16} />
              <span>Our Mission</span>
            </div>
            <p className="font-serif text-lg sm:text-xl text-dark-neutral leading-relaxed">
              {TLA_MISSION}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-dark-neutral/10 bg-background p-6 sm:p-8 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
            <Target size={16} />
            <span>Goals &amp; Objectives</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TLA_GOALS.map((goal, index) => (
              <div
                key={index}
                className="rounded-2xl border border-dark-neutral/10 bg-near-white p-4 sm:p-5 flex gap-3 items-start"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-maroon text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-sm text-dark-neutral/85 leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Season 14 Theme & Fields of Focus */}
      <section className="rounded-3xl bg-maroon p-6 sm:p-10 text-white flex flex-col gap-6">
        <div className="flex flex-col gap-2 max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
            {TLA_SEASON} Theme
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold">
            {TLA_THEME.title}
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            {TLA_THEME.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TLA_THEME.fieldsOfFocus.map((field) => (
            <div
              key={field.title}
              className="rounded-2xl bg-white/10 border border-white/15 p-5 flex flex-col gap-2"
            >
              <h3 className="font-serif text-lg font-bold">{field.title}</h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {field.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline of Activities */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
            <Calendar size={15} />
            <span>{TLA_ACADEMIC_YEAR}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">Timeline of Activities</h2>
          <p className="text-sm sm:text-base text-dark-neutral/75">
            Key milestones from application and onboarding to project implementation and graduation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TLA_TIMELINE.map((item, idx) => (
            <div
              key={`${item.date}-${item.title}`}
              className="rounded-2xl border border-dark-neutral/10 bg-near-white p-5 flex flex-col gap-2 min-w-0"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-maroon">
                  {item.date}, {item.year}
                </span>
                <span className="rounded-full bg-background px-2.5 py-0.5 font-medium text-dark-neutral/70 border border-dark-neutral/10">
                  {item.phase}
                </span>
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark-neutral break-words">
                {idx + 1}. {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Core Events & Programs */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maroon">
            <Award size={15} />
            <span>Curriculum &amp; Formation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">Core Events &amp; Programs</h2>
          <p className="text-sm sm:text-base text-dark-neutral/75">
            Ten structured learning experiences designed to build leadership competence and community impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {TLA_CORE_PROGRAMS.map((program) => (
            <div
              key={program.title}
              className="rounded-2xl border border-dark-neutral/10 bg-background p-5 sm:p-6 flex flex-col gap-2.5 min-w-0"
            >
              <span className="inline-flex w-fit rounded-full bg-maroon/10 px-3 py-0.5 text-xs font-semibold text-maroon">
                {program.tag}
              </span>
              <h3 className="font-serif text-lg font-bold text-dark-neutral break-words">
                {program.title}
              </h3>
              <p className="text-sm text-dark-neutral/80 leading-relaxed">
                {program.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TLA Leadership Team */}
      {displayedOfficers.length > 0 && (
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl sm:text-3xl font-bold">TLA Leadership Team</h2>
              <p className="text-sm sm:text-base text-dark-neutral/75">
                Student leaders under the Commission on Internal Affairs stewarding {TLA_SEASON}.
              </p>
            </div>
            <Link
              href={`/government/commissions/executive/${CIA_COMMISSION_ID}`}
              className="w-fit"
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

      {/* Contact TLA */}
      <section className="rounded-3xl border border-dark-neutral/10 bg-near-white p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl sm:text-2xl font-bold">Connect with TLA</h2>
          <p className="text-sm sm:text-base text-dark-neutral/75">
            Have questions about {TLA_SEASON} applications, partnerships, or modules? Reach out through our official channels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={TLA_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="gap-2">
              <span>Facebook Page</span>
              <ExternalLink size={15} />
            </Button>
          </a>
          <a
            href={`mailto:${TLA_EMAIL_OFFICIAL}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="gap-2">
              <Mail size={15} />
              <span>{TLA_EMAIL_OFFICIAL}</span>
            </Button>
          </a>
          <CopyEmailButton email={TLA_EMAIL_OFFICIAL} label="Copy tla@cit.edu" />
          <a
            href={`mailto:${TLA_EMAIL_SEASON14}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="gap-2">
              <Mail size={15} />
              <span>{TLA_EMAIL_SEASON14}</span>
            </Button>
          </a>
          <CopyEmailButton email={TLA_EMAIL_SEASON14} label="Copy season14tla@gmail.com" />
        </div>
      </section>
    </div>
  );
}
