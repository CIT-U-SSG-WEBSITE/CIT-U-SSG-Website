import React from 'react';
import {fetchOfficersByCommission} from "@/backend/controllers/officerController";
import MeetTheTeam from "@/components/Government/MeetTheTeam";
import {OfficerModel} from "@/backend/models/officerModel";

export const revalidate = 300;

async function Page() {
  const order = [
    "Chief Justice",
    "Associate Justice",
    "Puisne Justice",
  ];
  let judiciaryOfficers: OfficerModel[] = [];
  try {
    judiciaryOfficers = await fetchOfficersByCommission("SSC", order);
  } catch (error) {
    console.error("Error loading judiciary page data:", error);
  }
  
  return (
    <div className="flex flex-col w-full h-fit gap-16">
      <div className="w-full flex flex-col gap-10">
        <div className="flex h-[180px] sm:h-[240px] md:h-[360px] lg:h-[420px] rounded-3xl object-cover w-full justify-center items-start overflow-hidden bg-near-white">
          <img
            src="/banner-judiciary.png"
            alt="Judicial Branch banner"
            loading="lazy"
            className="h-full w-full  object-cover rounded-3xl"
          />
        </div>
      
        <div className="flex flex-col gap-5 w-full">
          <div className="flex flex-col w-full gap-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium">Judicial Branch</h1>
            <span className="text-lg">Upholding Justice and Integrity</span>
          </div>
          <p>The Judicial Branch, embodied by the Student Supreme Court, ensures the fair interpretation and application of the SSG Constitution and by-laws. It resolves disputes, safeguards student rights, and upholds the rule of law within the university community.</p>
        </div>
      </div>
      
      <MeetTheTeam
        officers={judiciaryOfficers}
        title="Student Supreme Court"
        subtitle="Meet the stewards of justice and integrity in student governance."
      />
    </div>
  );
}

export default Page;