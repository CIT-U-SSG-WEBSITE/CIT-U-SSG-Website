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
      className="w-full rounded-4xl bg-near-white flex gap-4 py-3 px-3 items-center border border-light-neutral"
    >
      {photoSrc ? (
        <div className="flex h-20 w-20 shrink-0 justify-center items-start rounded-3xl bg-maroon_gradient overflow-hidden">
          <img
            src={photoSrc}
            alt={fullName || officer.position}
            className="w-full object-cover mt-1/2"
          />
        </div>
      ) : (
        <div className="flex h-20 w-20 shrink-0 pt-2 px-3 justify-center items-center rounded-3xl bg-maroon_gradient overflow-hidden">
          <UserIcon className="w-20 h-20 text-light-neutral/80" />
        </div>
      )}
      <div className="flex flex-col">
        {fullName ? (
          <>
            <span className="font-serif text-lg font-bold text-dark-neutral">
              {fullName}
            </span>
            <span className="font-sans text-base text-dark-neutral opacity-70">
              {officer.position}{initials ? ` • ${initials}` : ""}
            </span>
          </>
        ) : (
          <>
            <span className="font-serif text-lg font-bold text-dark-neutral">
              {officer.position}
            </span>
            {initials && (
              <span className="font-sans text-base text-dark-neutral opacity-70">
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
