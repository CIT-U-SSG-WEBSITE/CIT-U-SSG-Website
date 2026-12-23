import type { Metadata } from "next";
import React from "react";
import { FolderKanban } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | CIT-U Supreme Student Government",
  description:
    "Implemented projects and initiatives of the 42nd CIT-U Supreme Student Government.",
};

export const revalidate = 300;

export default function ProjectsPage() {
  return (
    <div className="flex flex-col w-full h-fit min-h-[60vh] gap-8">
      <header className="bg-maroon_gradient text-light-neutral rounded-3xl p-8 md:p-10 shadow-md flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-widest text-gold-light">
          42nd Administration &bull; A.Y. 2026&ndash;2027
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold">
          Implemented Projects
        </h1>
        <p className="text-sm md:text-base text-light-neutral/85 max-w-[620px]">
          Programs, initiatives, and student-centered projects carried out by the CIT-U Supreme Student Government.
        </p>
      </header>

      <section className="rounded-3xl bg-near-white p-8 md:p-12 shadow-sm border border-dark-neutral/5 flex flex-col items-center text-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon/10 text-maroon">
          <FolderKanban size={28} />
        </div>
        <h2 className="font-serif text-xl md:text-2xl font-medium text-dark-neutral">
          Project Directory Initialized
        </h2>
        <p className="text-sm md:text-base text-dark-neutral/70 max-w-[520px] leading-relaxed">
          Details of implemented projects and initiatives for the 42nd Administration are currently being compiled and will be published here soon.
        </p>
      </section>
    </div>
  );
}
