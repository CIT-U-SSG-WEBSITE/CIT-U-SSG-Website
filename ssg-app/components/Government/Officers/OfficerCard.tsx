import React from 'react';
import { OfficerModel } from "@/backend/models/officerModel";
import { UserRound as UserIcon } from "lucide-react";

type Props = {
  officer: OfficerModel;
  isMobile?: boolean;
  stripCommissionPrefix?: boolean;
};

function formatDisplayPosition(
  position: string,
  initials?: string | null,
  strip?: boolean
): string {
  if (!strip || !position) return position;

  const prefixes = [initials, initials === "IAU" ? "IA" : null].filter(
    (p): p is string => Boolean(p)
  );

  for (const prefix of prefixes) {
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`^${escaped}\\s+`, "i");
    if (regex.test(position)) {
      const stripped = position.replace(regex, "").trim();
      if (stripped) return stripped;
    }
  }

  return position;
}

function OfficerCard({ officer, stripCommissionPrefix = false }: Props) {
  const initials = officer.commission?.initials;
  const fullName = [officer.firstname, officer.lastname].filter(Boolean).join(" ").trim();
  const displayPosition = formatDisplayPosition(
    officer.position,
    initials,
    stripCommissionPrefix
  );
  const photoSrc = officer.photo ? `/api/images?filename=${encodeURIComponent(officer.photo)}` : null;

  return (
    <>
      {/* Mobile layout (< md) */}
      <div className="ssg-card-hover flex md:hidden w-full rounded-4xl bg-near-white gap-4 p-2 items-center border border-light-neutral">
        {photoSrc ? (
          <div className="flex h-20 w-20 shrink-0 justify-center items-start rounded-3xl bg-maroon_gradient overflow-hidden">
            <img
              src={photoSrc}
              alt={fullName || displayPosition}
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
              <span className="font-serif text-lg font-medium text-dark-neutral">
                {fullName}
              </span>
              <span className="font-sans text-sm text-dark-neutral opacity-70">
                {displayPosition}
                {!stripCommissionPrefix && initials ? ` • ${initials}` : ""}
              </span>
            </>
          ) : (
            <>
              <span className="font-serif text-lg font-medium text-dark-neutral">
                {displayPosition}
              </span>
              {!stripCommissionPrefix && initials && (
                <span className="font-sans text-sm text-dark-neutral opacity-70">
                  {initials}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Desktop / tablet layout (>= md) */}
      <div className="ssg-card-hover hidden md:flex flex-col gap-4 w-full h-fit">
        {photoSrc ? (
          <div className="flex h-[256px] w-full justify-center items-start rounded-3xl bg-maroon_gradient overflow-hidden">
            <img
              src={photoSrc}
              alt={fullName || displayPosition}
              className="w-full object-cover mt-1/2"
            />
          </div>
        ) : (
          <div className="flex h-[256px] w-full px-3 justify-center items-center rounded-3xl bg-maroon_gradient overflow-hidden">
            <UserIcon className="w-full h-full text-light-neutral/80" strokeWidth={1} />
          </div>
        )}
        <div className="px-3 flex flex-col gap-1">
          <span className="font-serif font-bold">{displayPosition}</span>
          {fullName && <span className="text-sm">{fullName}</span>}
        </div>
      </div>
    </>
  );
}

export default OfficerCard;
