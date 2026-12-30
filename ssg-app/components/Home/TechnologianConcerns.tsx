import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  ExternalLink,
  Mail,
  MessageSquareHeart,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import CopyEmailButton from "@/components/Concerns/CopyEmailButton";
import {
  CTC_EMAIL,
  CTC_FACEBOOK_URL,
  CTC_FORM_URL,
  CTC_MAILTO_URL,
} from "@/lib/ctc";

export default function TechnologianConcerns() {
  return (
    <section className="w-full max-w-[1320px] flex flex-col gap-8 md:gap-12 px-4 md:px-10 lg:px-16">
      {/* Header + About CTC */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-5 lg:gap-8">
        <div className="flex flex-col lg:max-w-[680px] gap-2.5">
          <span className="text-xs font-medium uppercase tracking-widest text-maroon">
            Committee on Technologian Concerns &bull; Dunggon Ka, Teknoy
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium leading-[120%]">
            Have a Concern? We&apos;re Here to Listen.
          </h2>
          <p className="text-sm sm:text-base text-dark-neutral/85 leading-relaxed">
            The <strong>Committee on Technologian Concerns (CTC)</strong> handles student feedback,
            concerns, and grievances on campus life, services, and student rights — documenting
            every submission and coordinating with the proper University offices for responsive action.
          </p>
        </div>
        <Link href="/concerns" className="w-fit shrink-0">
          <Button variant="default" className="w-fit">
            About &amp; All Channels
            <ArrowRight />
          </Button>
        </Link>
      </div>

      {/* Primary Spotlight Card: Official Concerns Form */}
      <div className="bg-maroon_gradient text-light-neutral rounded-3xl p-6 sm:p-8 md:p-10 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-3 max-w-[640px] min-w-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gold/25 text-gold-light">
              <ClipboardList size={20} />
            </div>
            <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
              Primary Submission Channel
            </span>
          </div>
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

      {/* Supporting Channels: Dunggon Ka, Teknoy FB + Email Fallback */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Facebook Page */}
        <div className="ssg-card-hover bg-near-white rounded-3xl p-6 shadow-sm border border-dark-neutral/5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
                <MessageSquareHeart size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
                  Dunggon Ka, Teknoy
                </h3>
                <span className="text-xs text-dark-neutral/60">Official Facebook Page</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-dark-neutral/80 leading-relaxed">
              Follow official CTC updates, student advisories, and announcements — or reach out directly
              through our Facebook page.
            </p>
          </div>
          <a
            href={CTC_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit"
          >
            <Button variant="default" className="w-fit">
              Visit Dunggon Ka, Teknoy
              <ExternalLink />
            </Button>
          </a>
        </div>

        {/* Email Fallback */}
        <div className="ssg-card-hover bg-near-white rounded-3xl p-6 shadow-sm border border-dark-neutral/5 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-dark">
                <Mail size={20} />
              </div>
              <div className="flex flex-col min-w-0">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark-neutral break-words">
                  Can&apos;t Access the Form?
                </h3>
                <span className="text-xs text-dark-neutral/60 break-all">{CTC_EMAIL}</span>
              </div>
            </div>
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
              className="w-fit"
            >
              <Button variant="default" className="w-fit">
                Email CTC
                <Mail />
              </Button>
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </section>
  );
}
