import React from 'react';
import { UserRound as UserIcon } from 'lucide-react';
import { OfficerModel } from "@/backend/models/officerModel";

type Props = {
  officer: OfficerModel;
};

function OfficerProfileCard({ officer }: Props) {
  const fullName = [officer.firstname, officer.lastname].filter(Boolean).join(" ").trim();
  const initials = officer.commission?.initials;
  const photoSrc = officer.photo ? `/api/images?filename=${encodeURIComponent(officer.photo)}` : null;

  return (
    <div
      key={officer.id}
      className="w-full rounded-3xl sm:rounded-4xl bg-near-white flex gap-3.5 sm:gap-4 p-2.5 sm:p-3 items-center border border-light-neutral"
    >
      {photoSrc ? (
        <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 justify-center items-start rounded-2xl sm:rounded-3xl bg-maroon_gradient overflow-hidden">
          <img
            src={photoSrc}
            alt={fullName || officer.position}
            className="w-full object-cover mt-1/2"
          />
        </div>
      ) : (
        <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 pt-2 px-2.5 sm:px-3 justify-center items-center rounded-2xl sm:rounded-3xl bg-maroon_gradient overflow-hidden">
          <UserIcon className="w-full h-full text-light-neutral/80" />
        </div>
      )}
      <div className="flex flex-col min-w-0">
        {fullName ? (
          <>
            <span className="font-serif text-base sm:text-lg font-bold text-dark-neutral break-words">
              {fullName}
            </span>
            <span className="font-sans text-xs sm:text-sm md:text-base text-dark-neutral opacity-70 break-words">
              {officer.position}{initials ? ` • ${initials}` : ""}
            </span>
          </>
        ) : (
          <>
            <span className="font-serif text-base sm:text-lg font-bold text-dark-neutral break-words">
              {officer.position}
            </span>
            {initials && (
              <span className="font-sans text-xs sm:text-sm md:text-base text-dark-neutral opacity-70 break-words">
                {initials}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default OfficerProfileCard;
