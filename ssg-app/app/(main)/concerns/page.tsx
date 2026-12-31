import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Mail,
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
    numeral: "I",
    title: "Submit Your Concern",
    description:
      "Fill out the official Microsoft Form (or email CTC directly if you cannot open the form) with clear details and supporting context.",
    icon: ClipboardList,
  },
  {
    numeral: "II",
    title: "Review & Documentation",
    description:
      "The Committee on Technologian Concerns verifies, logs, and routes your submission while safeguarding student privacy.",
    icon: ShieldCheck,
  },
  {
    numeral: "III",
    title: "Coordination & Action",
    description:
      "Findings are endorsed to the appropriate SSG branch or University office for follow-up, resolution, and student support.",
    icon: CheckCircle2,
  },
];

export default function TechnologianConcernsPage() {
  return (
    <div className="w-full h-fit flex flex-col gap-10 sm:gap-14 md:gap-20 pb-16 md:pb-28">
      {/* 1. Full-Bleed Architectural Masthead + Primary Form CTA */}
      <header className="w-full bg-maroon_gradient text-light-neutral">
        <div className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 py-8 sm:py-14 md:py-16 flex flex-col gap-6">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-medium text-light-neutral/80 transition-colors hover:text-gold-light"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col gap-3 max-w-[760px] min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">
              Committee on Technologian Concerns &bull; 42nd Administration
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[115%]">
              Dunggon Ka, Teknoy
            </h1>
            <div className="w-16 h-0.5 bg-gold my-1" />
            <p className="text-sm sm:text-base text-light-neutral/85 leading-relaxed">
              Every Technologian deserves to be heard. Whether it&apos;s campus facilities, academic
              coordination, student services, or welfare rights, log your concern through the official
              Microsoft Form so our committee can document, endorse, and track your case.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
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
        </div>
      </header>

      {/* 2. Alternative Channels Ledger (Hairline-Divided, Zero Card Stack) */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16">
        <div className="border-t border-b border-dark-neutral/15 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-dark-neutral/15">
          {/* Official Facebook Page */}
          <div className="py-7 md:pr-8 flex flex-col justify-between gap-5 min-w-0">
            <div className="flex flex-col gap-2 min-w-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
                Official Facebook Page
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-dark-neutral">
                Dunggon Ka, Teknoy
              </h2>
              <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
                Follow community announcements, student welfare advisories, and committee updates, or
                send a message on Facebook if you need quick guidance.
              </p>
            </div>
            <a
              href={CTC_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit"
            >
              <Button variant="outline" className="w-full sm:w-fit min-h-[44px]">
                Go to Facebook Page
                <ExternalLink />
              </Button>
            </a>
          </div>

          {/* Direct Email Fallback */}
          <div className="py-7 md:pl-8 flex flex-col justify-between gap-5 min-w-0">
            <div className="flex flex-col gap-2 min-w-0">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                Email Fallback &bull; <span className="break-all">{CTC_EMAIL}</span>
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-dark-neutral">
                Can&apos;t Access the Form?
              </h2>
              <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
                If you experience trouble opening the Microsoft Forms link, email your concern
                directly to <strong className="font-medium text-maroon break-all">{CTC_EMAIL}</strong>{" "}
                with your name, department, and concern details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CTC_MAILTO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none sm:w-fit"
              >
                <Button variant="outline" className="w-full sm:w-fit min-h-[42px]">
                  <Mail size={16} />
                  <span>Email CTC</span>
                </Button>
              </a>
              <CopyEmailButton className="flex-1 sm:flex-none min-h-[42px]" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. How CTC Handles Concerns & About CTC (Native SSG Open Columns) */}
      <section className="w-full max-w-[1320px] mx-auto px-4 md:px-10 lg:px-16 flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-2 max-w-[680px]">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            Process &amp; Accountability
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
            How Your Concern Is Handled
          </h2>
        </div>

        <div className="flex gap-8 md:gap-12 lg:gap-16 w-full flex-col lg:flex-row">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.numeral} className="flex flex-col gap-4 md:gap-6 w-full items-start">
                <div className="flex items-center gap-4">
                  <div className="flex rounded-full w-12 h-12 md:w-14 md:h-14 p-3 bg-gold text-light-neutral justify-center items-center shrink-0">
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <span className="font-serif text-sm font-bold uppercase tracking-widest text-maroon">
                    Step {item.numeral}
                  </span>
                </div>
                <div className="flex flex-col gap-2.5 w-full">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-neutral">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-dark-neutral/15 pt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[780px] min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
              About the Committee
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral">
              Committee on Technologian Concerns (CTC)
            </h2>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              The <strong>Committee on Technologian Concerns (CTC)</strong> is the legislative
              committee of the CIT-U Supreme Student Government dedicated to handling student feedback,
              concerns, and grievances regarding campus life, student services, and student rights.
              Through its flagship platform <em>Dunggon Ka, Teknoy</em> (&ldquo;You are heard,
              Teknoy&rdquo;), the committee bridges the student body with University offices through
              digital channels, face-to-face correspondence, and departmental representatives.
            </p>
          </div>

          <Link
            href={`/government/commissions/legislative/${CTC_COMMISSION_ID}`}
            className="w-full sm:w-fit shrink-0"
          >
            <Button variant="default" className="w-full sm:w-fit min-h-[44px]">
              <Users size={16} />
              Meet the CTC Officers
              <ArrowRight />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
