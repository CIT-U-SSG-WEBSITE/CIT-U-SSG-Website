import React from 'react';
import {fetchCommissionsFiltered} from "@/backend/controllers/commissionController";
import {fetchOfficersByCommission} from "@/backend/controllers/officerController";
import MeetTheTeam from "@/components/Government/MeetTheTeam";
import CommissionsList from "@/components/Government/CommissionsList";
import {CommissionModel} from "@/backend/models/commissionModel";
import {OfficerModel} from "@/backend/models/officerModel";

export const revalidate = 300;

async function Page() {
  // Fetch the legislative committees from the controller
  let commissions: CommissionModel[] = [];
  let legislativeCore: OfficerModel[] = [];
  
  try {
    const order = [
      "House Speaker",
      "Speaker pro Tempore",
      "Legislative Secretary",
      "Asst. Legislative Secretary",
    ];
    [commissions, legislativeCore] = await Promise.all([
      fetchCommissionsFiltered("LEGISLATIVE COMMITTEE", ["LEGISCORE"]),
      fetchOfficersByCommission("LEGISCORE", order),
    ]);
  } catch (error) {
    console.error("Error loading legislative page data:", error);
    // Continue with empty arrays if database is not available
  }
  
  return (
    <div className="flex flex-col w-full h-fit gap-16">
      <div className="w-full flex flex-col gap-10">
        <div className="flex h-[180px] sm:h-[240px] md:h-[360px] lg:h-[420px] rounded-3xl object-cover w-full justify-center items-start overflow-hidden bg-near-white">
          <img
            src="/banner-legislative.png"
            alt="Legislative Branch banner"
            loading="lazy"
            className="h-full w-full  object-cover rounded-3xl"
          />
        </div>
      
        <div className="flex flex-col gap-5 w-full">
          <div className="flex flex-col w-full gap-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium">Legislative Branch</h1>
            <span className="text-lg">Voices United for Progress</span>
          </div>
          <p>The Legislative Branch, embodied by the Student Congress and led by the House Speaker, represents the voice of every college and department. Through its <i>committees</i> and sessions, it crafts student policies, passes resolutions, and exercises oversight to advance Technologian welfare.</p>
        </div>
      </div>
      
      <MeetTheTeam
        officers={legislativeCore}
        title="Legislative Core"
        subtitle="Meet the student leaders driving policy and representation."
      />
      
      <CommissionsList
        commissions={commissions}
        title="Legislative Committees"
        subtitle="Oversight, policy-making, and student representation in action."
      />
    </div>
  );
}

export default Page;