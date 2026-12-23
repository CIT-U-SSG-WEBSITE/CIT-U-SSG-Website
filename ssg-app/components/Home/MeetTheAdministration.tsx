import React from 'react';
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { OfficerModel } from "@/backend/models/officerModel";
import OfficerCard from "@/components/Government/Officers/OfficerCard";
import Link from "next/link";

type Props = {
  officers: OfficerModel[];
};

function MeetTheAdministration({ officers }: Props) {
  return (
    <section className="w-full max-w-[1320px] flex flex-col gap-10 md:gap-16 px-4 md:px-10 lg:px-16">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 lg:gap-0">
        <div className="flex flex-col lg:max-w-[600px] gap-2">
          <span className="font-serif text-3xl font-medium leading-[120%]">Meet the administration</span>
          <span>Get to know the student leaders behind the Supreme Student Government — united in purpose, driven by service.</span>
        </div>
        <Link href="/government/officers">
          <Button variant="default" className="w-fit">
            Learn more
            <ArrowRight />
          </Button>
        </Link>
      </div>

      <div className="flex md:grid xl:flex gap-3 md:gap-4 lg:gap-6 max-md:flex-col grid-cols-3 xl:flex-row max-md:items-end">
        {officers.slice(0, 7).map((officer, index) => {
          const visibilityClass =
            index === 5 ? "xl:hidden" : index === 6 ? "md:hidden" : "";
          return (
            <div key={officer.id || index} className={`w-full ${visibilityClass}`}>
              <OfficerCard officer={officer} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MeetTheAdministration;
