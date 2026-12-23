import React from 'react';
import {CommissionModel} from "@/backend/models/commissionModel";
import Link from "next/link";

interface Props {
  commission: CommissionModel;
}

function CommissionCard({ commission }: Props) {
  // Determine the route based on commission type
  const getCommissionRoute = (type: string) => {
    switch (type) {
      case "CABINET-LEVEL COMMISSION":
        return `/government/commissions/executive/${commission.id}`;
      case "LEGISLATIVE COMMITTEE":
        return `/government/commissions/legislative/${commission.id}`;
      default:
        return `/government/commissions/executive/${commission.id}`; // fallback
    }
  };

  return (
    <Link href={getCommissionRoute(commission.type)} className="block">
      <div key={commission.name} className="ssg-card-hover flex gap-4 sm:gap-6 rounded-3xl p-4 sm:p-6 justify-between items-start shadow-lg bg-near-white hover:shadow-xl cursor-pointer">
        <div className="flex max-md:flex-col gap-4 min-w-0">
          {commission.photo && (
            <img src={`/api/images?filename=${encodeURIComponent(commission.photo)}`} alt="" className="rounded-full w-16 h-16 sm:w-20 sm:h-20 shrink-0 object-cover"/>
          )}
          <div className="md:px-3 flex flex-col gap-1 min-w-0">
            <span className="font-serif font-medium text-base sm:text-lg break-words">{commission.name}</span>
            <span className="text-sm text-dark-neutral/80 break-words">{commission.brief_description}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default CommissionCard;