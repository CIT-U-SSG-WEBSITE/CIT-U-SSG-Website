import React from 'react';
import {UserRound as UserIcon} from "lucide-react";
import Link from "next/link";
import {ExecutiveOrderModel} from "@/backend/models/executiveOrderModel";

interface Props {
  executiveOrder: ExecutiveOrderModel;
}

function ExecutiveOrderCard({ executiveOrder}: Props) {
  return (
    <div className="ssg-card-hover flex flex-col gap-5 sm:gap-6 p-4 sm:p-5 md:p-6 rounded-3xl bg-near-white shadow-3xl shadow-lxl shadow-dark-neutral/10 hover:shadow-lg">
      <Link href={`/actions/eo/${executiveOrder.id}`} className="font-serif font-medium text-base md:text-lg italic leading-[160%] transition-colors duration-150 hover:text-maroon break-words">
        {executiveOrder.title}
      </Link>
      <div className="w-full flex flex-col md:flex-row gap-6 md:gap-8 justify-between md:items-end">
        {executiveOrder.officer && (
          <div className="flex gap-3 items-center min-w-0">
            <div className="w-14 h-14 sm:w-15 sm:h-15 shrink-0 rounded-full bg-gold_gradient">
              {executiveOrder.officer.photo ? (
                <div className="flex w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gold_gradient justify-center items-start overflow-hidden">
                  <img
                    src={`/api/images?filename=${encodeURIComponent(executiveOrder.officer.photo)}`}
                    alt="officer photo"
                    className="w-full object-cover mt-1/2" />
                </div>
              ) : (
                <div className="flex w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-gold_gradient px-3 justify-center items-center overflow-hidden">
                  <UserIcon className="w-20 h-20 text-light-neutral/80" />
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="text-base sm:text-lg font-semibold break-words">
                Hon. {executiveOrder.officer.firstname} {executiveOrder.officer.lastname}
              </span>
              <span className="italic font-medium text-sm sm:text-base text-dark-neutral/80">SSG President, &apos;{executiveOrder.series}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExecutiveOrderCard;