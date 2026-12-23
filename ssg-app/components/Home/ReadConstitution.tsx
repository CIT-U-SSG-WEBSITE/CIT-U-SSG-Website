import React from 'react';
import {Button} from "@/components/ui/Button";
import {ArrowRight} from "lucide-react";
import Link from "next/link";

function ReadConstitution() {
  return (
    <section className="flex w-full bg-maroon_gradient text-light-neutral justify-center">
      <div className="flex flex-col lg:flex-row px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-10 gap-8 md:gap-14 w-full max-w-[1320px] items-center justify-between">
        <div className="flex flex-col gap-5 sm:gap-6">
          <h2 className="text-2xl sm:text-3xl font-medium leading-[120%] font-serif">The Supreme Student Government Constitution</h2>
          <p className="text-sm sm:text-base">
            The Constitution of the CIT University Supreme Student Government is the guiding document that outlines our
            principles, structure, and operations. It serves as the foundation for our governance and ensures transparency,
            accountability, and representation for all Technologians.
          </p>
          <Link href="/government/constitution">
            <Button variant="secondary" className="w-fit">
              Read now
              <ArrowRight />
            </Button>
          </Link>
        </div>
        <img
          src="/banner-constitution.png"
          alt="Artistic representation of the CIT University Supreme Student Government"
          className="h-[210px] sm:h-[260px] lg:h-[320px] w-full lg:w-1/2 rounded-3xl object-cover"
        />
      </div>
    </section>
  );
}

export default ReadConstitution;