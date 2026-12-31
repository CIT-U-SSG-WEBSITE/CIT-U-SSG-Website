import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import CopyEmailButton from "@/components/Concerns/CopyEmailButton";
import {
  CTC_EMAIL,
  CTC_FACEBOOK_URL,
  CTC_FORM_URL,
  CTC_MAILTO_URL,
} from "@/lib/ctc";

/**
 * Homepage section for the Committee on Technologian Concerns (Dunggon Ka, Teknoy).
 */
export default function TechnologianConcerns() {
  return (
    <section
      aria-labelledby="concerns-heading"
      className="w-full max-w-[1320px] flex flex-col gap-8 md:gap-10 px-4 md:px-10 lg:px-16"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-5 lg:gap-8">
        <div className="flex flex-col lg:max-w-[680px] gap-2.5 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
            Committee on Technologian Concerns &bull; Dunggon Ka, Teknoy
          </span>
          <h2
            id="concerns-heading"
            className="font-serif text-2xl sm:text-3xl font-medium leading-[120%] text-dark-neutral break-words"
          >
            Have a Concern? We&apos;re Here to Listen.
          </h2>
          <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
            The <strong>Committee on Technologian Concerns (CTC)</strong> handles student feedback,
            concerns, and grievances on campus life, services, and student rights — documenting
            every submission and coordinating with University offices for responsive action.
          </p>
        </div>

        <Link href="/concerns" className="w-full sm:w-fit shrink-0">
          <Button variant="default" className="w-full sm:w-fit min-h-[44px]">
            About &amp; All Channels
            <ArrowRight />
          </Button>
        </Link>
      </div>

      {/* Primary Appeal Band */}
      <div className="bg-maroon_gradient text-light-neutral rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-[660px] min-w-0">
          <div className="w-12 h-0.5 bg-gold" />
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-light">
            Primary Submission Channel
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
            Submit a Concern via Official Microsoft Form
          </h3>
          <p className="text-sm sm:text-base text-light-neutral/85 leading-relaxed">
            Need assistance with academics, campus facilities, student services, or welfare concerns?
            Fill out the official Technologian Concerns form so our committee can track and endorse your case.
          </p>
        </div>

        <a
          href={CTC_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-fit shrink-0"
        >
          <Button variant="secondary" size="lg" className="w-full sm:w-fit font-semibold">
            Fill Out the Concerns Form
            <ExternalLink />
          </Button>
        </a>
      </div>

      {/* Hairline-Divided Supporting Channels Ledger */}
      <div className="border-t border-b border-dark-neutral/15 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-dark-neutral/15">
        {/* Dunggon Ka, Teknoy Facebook */}
        <div className="py-6 md:pr-8 flex flex-col justify-between gap-4 min-w-0">
          <div className="flex flex-col gap-2 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-maroon">
              Official Facebook Page
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
              Dunggon Ka, Teknoy
            </h3>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              Follow official CTC updates, student advisories, and announcements — or reach out directly
              through our Facebook page.
            </p>
          </div>

          <a
            href={CTC_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-fit"
          >
            <Button variant="outline" className="w-full sm:w-fit min-h-[44px]">
              Visit Dunggon Ka, Teknoy
              <ExternalLink />
            </Button>
          </a>
        </div>

        {/* Direct Email Fallback */}
        <div className="py-6 md:pl-8 flex flex-col justify-between gap-4 min-w-0">
          <div className="flex flex-col gap-2 min-w-0">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
              Alternative Channel &bull; <span className="break-all">{CTC_EMAIL}</span>
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
              Can&apos;t Access the Form?
            </h3>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              If the Microsoft Forms link is inaccessible on your device or account, email your concern
              directly to <strong className="font-medium text-maroon break-all">{CTC_EMAIL}</strong>.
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
                Email CTC
              </Button>
            </a>
            <CopyEmailButton className="flex-1 sm:flex-none min-h-[42px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
