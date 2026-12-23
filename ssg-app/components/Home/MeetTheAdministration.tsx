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
          <span className="font-serif text-2xl sm:text-3xl font-medium leading-[120%]">Meet the administration</span>
          <span>Get to know the student leaders behind the Supreme Student Government — united in purpose, driven by service.</span>
        </div>
        <Link href="/government/officers">
          <Button variant="default" className="w-fit">
            Learn more
            <ArrowRight />
          </Button>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row md:flex-wrap md:justify-center gap-3 md:gap-4 lg:gap-6">
        {officers.slice(0, 7).map((officer, index) => (
          <div
            key={officer.id || index}
            className="w-full md:w-[calc((100%-2rem-1px)/3)] lg:w-[calc((100%-3rem-1px)/3)] xl:w-[calc((100%-6rem-1px)/5)]"
          >
            <OfficerCard officer={officer} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default MeetTheAdministration;
