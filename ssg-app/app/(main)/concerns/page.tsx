import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Mail,
  MessageSquareHeart,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import CopyEmailButton from "@/components/Concerns/CopyEmailButton";
import {
  CTC_COMMISSION_ID,
  CTC_EMAIL,
  CTC_FACEBOOK_URL,
  CTC_FORM_URL,
  CTC_MAILTO_URL,
} from "@/lib/ctc";

export const metadata: Metadata = {
  title: "Technologian Concerns | CIT-U Supreme Student Government",
  description:
    "Dunggon Ka, Teknoy — Official student concern and grievance channels of the CIT-U SSG Committee on Technologian Concerns (CTC).",
};

export const revalidate = 300;

const processSteps = [
  {
    step: "01",
    title: "Submit Your Concern",
    description:
      "Fill out the official Microsoft Form (or email CTC directly if you cannot open the form) with clear details and supporting context.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Review & Documentation",
    description:
      "The Committee on Technologian Concerns verifies, logs, and routes your submission while safeguarding student privacy.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Coordination & Action",
    description:
      "Findings are endorsed to the appropriate SSG branch or University office for follow-up, resolution, and student support.",
    icon: CheckCircle2,
  },
];

export default function TechnologianConcernsPage() {
  return (
    <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-10 md:py-14 flex flex-col gap-10 sm:gap-14">
      {/* Hero Banner */}
      <header className="bg-maroon_gradient text-light-neutral rounded-3xl p-7 sm:p-10 md:p-12 shadow-md flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
            Committee on Technologian Concerns &bull; 42nd Administration
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Dunggon Ka, Teknoy
          </h1>
          <p className="text-sm sm:text-base text-light-neutral/85 max-w-[680px] leading-relaxed">
            Every Technologian deserves to be heard. Whether it&apos;s campus facilities, academic
            coordination, student services, or welfare rights, submit your concern through our official
            channels below.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={CTC_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-fit"
          >
            <Button variant="secondary" size="lg" className="w-full sm:w-fit font-semibold">
              Fill Out the Concerns Form
              <ExternalLink />
            </Button>
          </a>
          <a
            href={CTC_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-fit"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-fit border-light-neutral/35 bg-transparent text-light-neutral hover:bg-white/10 hover:text-near-white"
            >
              Visit Dunggon Ka, Teknoy
              <ExternalLink />
            </Button>
          </a>
        </div>
      </header>

      {/* Primary Submission Card */}
      <section className="bg-near-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm border border-maroon/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-[680px] min-w-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
              <ClipboardList size={20} />
            </div>
            <span className="text-xs font-medium uppercase tracking-widest text-maroon">
              Recommended Channel
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-dark-neutral">
            Official Technologian Concerns Form
          </h2>
          <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
            Use the official Microsoft Form to formally log academic concerns, campus facility issues,
            student service feedback, or welfare grievances so the committee can track and act on them promptly.
          </p>
        </div>

        <a
          href={CTC_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-fit shrink-0"
        >
          <Button variant="default" size="lg" className="w-full md:w-fit">
            Open Concerns Form
            <ExternalLink />
          </Button>
        </a>
      </section>

      {/* Facebook + Email Fallback */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <div className="ssg-card-hover bg-near-white rounded-3xl p-6 sm:p-8 shadow-sm border border-dark-neutral/5 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
                <MessageSquareHeart size={22} />
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-serif text-xl font-bold text-dark-neutral">
                  Dunggon Ka, Teknoy
                </h2>
                <span className="text-xs text-dark-neutral/60">Official Facebook Page</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              Follow community announcements, student welfare advisories, and committee updates, or
              send a message on Facebook if you need quick guidance.
            </p>
          </div>
          <a
            href={CTC_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit"
          >
            <Button variant="default" className="w-fit">
              Go to Facebook Page
              <ExternalLink />
            </Button>
          </a>
        </div>

        <div className="ssg-card-hover bg-near-white rounded-3xl p-6 sm:p-8 shadow-sm border border-dark-neutral/5 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-dark">
                <Mail size={22} />
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-serif text-xl font-bold text-dark-neutral">
                  Can&apos;t Access the Form?
                </h2>
                <span className="text-xs text-dark-neutral/60 break-all">{CTC_EMAIL}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              If you experience trouble opening the Microsoft Forms link, you can email your concern
              directly to <strong className="font-medium text-maroon break-all">{CTC_EMAIL}</strong>{" "}
              with your name, department, and concern details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CTC_MAILTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit"
            >
              <Button variant="default" className="w-fit">
                Email {CTC_EMAIL}
                <Mail />
              </Button>
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </section>

      {/* About CTC + How It Works */}
      <section className="flex flex-col gap-6 sm:gap-8">
        <div className="bg-near-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm border border-dark-neutral/5 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium uppercase tracking-widest text-maroon">
                About the Committee
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-dark-neutral">
                Committee on Technologian Concerns (CTC)
              </h2>
            </div>
            <Link
              href={`/government/commissions/legislative/${CTC_COMMISSION_ID}`}
              className="w-fit shrink-0"
            >
              <Button variant="outline" className="w-fit">
                <Users size={16} />
                Meet the CTC Officers
                <ArrowRight />
              </Button>
            </Link>
          </div>

          <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
            The <strong>Committee on Technologian Concerns (CTC)</strong> is the legislative
            committee of the CIT-U Supreme Student Government dedicated to handling student feedback,
            concerns, and grievances regarding campus life, student services, and student rights.
            Through its flagship platform <em>Dunggon Ka, Teknoy</em> (&ldquo;You are heard,
            Teknoy&rdquo;), the committee bridges the student body with University offices through
            digital channels, face-to-face correspondence, and departmental representatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-near-white rounded-3xl p-6 shadow-sm border border-dark-neutral/5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
                    <Icon size={20} />
                  </div>
                  <span className="font-serif text-sm font-bold text-gold-dark">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-dark-neutral">
                  {item.title}
                </h3>
                <p className="text-sm text-dark-neutral/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
