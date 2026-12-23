import React from 'react';
import { OfficerModel } from "@/backend/models/officerModel";
import OfficerCard from "@/components/Government/Officers/OfficerCard";

interface Props {
  officers: OfficerModel[];
  title?: string;
  subtitle?: string;
  stripCommissionPrefix?: boolean;
}

export default function MeetTheTeam({
  officers,
  title,
  subtitle,
  stripCommissionPrefix = false,
}: Props) {
  return (
    <section className="w-full max-w-[1320px] flex flex-col gap-5">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 lg:gap-0">
        <div className="flex flex-col w-full gap-1">
          {title && <h2 className="font-serif text-2xl font-medium">{title}</h2>}
          {subtitle && <span>{subtitle}</span>}
        </div>
      </div>

      <div className="max-md:flex max-md:flex-col md:grid grid-cols-3 xl:grid-cols-4 gap-3 md:gap-x-4 md:gap-y-6">
        {officers.map((officer, index) => (
          <OfficerCard
            key={officer.id || index}
            officer={officer}
            stripCommissionPrefix={stripCommissionPrefix}
          />
        ))}
      </div>
    </section>
  );
}
