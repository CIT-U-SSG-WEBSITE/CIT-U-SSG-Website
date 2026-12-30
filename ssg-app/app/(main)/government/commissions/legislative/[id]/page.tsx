import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ExternalLink, FileText, Mail, MessageSquareHeart } from 'lucide-react';
import {fetchCommissionById} from "@/backend/controllers/commissionController";
import {fetchOfficersByCommissionId} from "@/backend/controllers/officerController";
import MeetTheTeam from "@/components/Government/MeetTheTeam";
import BackButton from "@/components/ui/BackButton";
import { Button } from "@/components/ui/Button";
import {CommissionModel} from "@/backend/models/commissionModel";
import {OfficerModel} from "@/backend/models/officerModel";
import {
  CTC_COMMISSION_ID,
  CTC_EMAIL,
  CTC_FACEBOOK_URL,
  CTC_FORM_URL,
  CTC_MAILTO_URL,
} from "@/lib/ctc";

export const revalidate = 300;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let commission: CommissionModel | null = null;
  let officers: OfficerModel[] = [];

  try {
    commission = await fetchCommissionById(id);

    if (commission) {
      officers = await fetchOfficersByCommissionId(commission.id);
    }
  } catch (error) {
    console.error("Error loading commission data:", error);
  }

  if (!commission) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full h-fit gap-12">
      <BackButton fallbackHref="/government/legislative" label="Back" />

      <div className="flex h-[180px] sm:h-[240px] md:h-[360px] lg:h-[420px] rounded-3xl object-cover w-full justify-center items-start overflow-hidden bg-near-white">
        <img
          src="/banner-legislative.png"
          alt="commission banner"
          loading="lazy"
          className="h-full w-full object-cover rounded-3xl"
        />
      </div>

      <div className="flex flex-col gap-5 w-full">
        <div className="flex flex-col w-full gap-1">
          <div className="flex items-center gap-3 sm:gap-4">
            <img src="/logo.png" alt="Logo" className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 object-contain" />
            <h1 className="font-serif text-2xl sm:text-3xl font-bold">{commission.name}</h1>
          </div>
        </div>
        <p>{commission.full_description}</p>
      </div>

      {(commission.id === CTC_COMMISSION_ID || commission.initials === "CTC") && (
        <section className="w-full rounded-3xl bg-maroon_gradient text-light-neutral p-6 sm:p-8 shadow-md flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
              Dunggon Ka, Teknoy
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold">
              Submit a Technologian Concern
            </h2>
            <p className="text-sm sm:text-base text-light-neutral/85 max-w-[680px]">
              Fill out the official Microsoft Form, visit our Facebook page, or email{" "}
              <strong className="font-medium">{CTC_EMAIL}</strong> if you cannot access the form link.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CTC_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit"
            >
              <Button variant="secondary" className="w-full sm:w-fit font-semibold">
                Fill Out Concerns Form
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
                className="w-full sm:w-fit border-light-neutral/35 bg-transparent text-light-neutral hover:bg-white/10 hover:text-near-white"
              >
                <MessageSquareHeart size={16} />
                Dunggon Ka, Teknoy
                <ExternalLink />
              </Button>
            </a>
            <a
              href={CTC_MAILTO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit"
            >
              <Button
                variant="outline"
                className="w-full sm:w-fit border-light-neutral/35 bg-transparent text-light-neutral hover:bg-white/10 hover:text-near-white"
              >
                <Mail size={16} />
                Email CTC
              </Button>
            </a>
            <Link href="/concerns" className="w-full sm:w-fit">
              <Button
                variant="ghost"
                className="w-full sm:w-fit text-gold-light hover:bg-white/10 hover:text-gold-light"
              >
                Concerns Hub
                <ArrowRight />
              </Button>
            </Link>
          </div>
        </section>
      )}

      <MeetTheTeam
        officers={officers}
        title="Committee Members"
        subtitle="Meet the dedicated officers serving this committee."
        stripCommissionPrefix
      />

      <section className="w-full rounded-3xl bg-near-white p-6 md:p-8 shadow-sm border border-dark-neutral/5 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
            <FileText size={20} />
          </div>
          <div className="flex flex-col">
            <h2 className="font-serif text-2xl font-medium">Accomplishment Report</h2>
            <span className="text-xs uppercase tracking-wider text-dark-neutral/60">
              42nd Administration &bull; A.Y. 2026&ndash;2027
            </span>
          </div>
        </div>
        <p className="text-sm md:text-base text-dark-neutral/75 leading-relaxed">
          Official accomplishment reports for the {commission.name} will be published here once finalized for the current term.
        </p>
      </section>
    </div>
  );
}
