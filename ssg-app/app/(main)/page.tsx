import BranchesOfGovernment from "@/components/Home/BranchesOfGovernment";
import MeetTheAdministration from "@/components/Home/MeetTheAdministration";
import PresidentialMessage from "@/components/Home/PresidentialMessage";
import ReadConstitution from "@/components/Home/ReadConstitution";
import HeroSection from "@/components/Home/HeroSection";
import TechnologianConcerns from "@/components/Home/TechnologianConcerns";
import TechnologianLeadersAcademy from "@/components/Home/TechnologianLeadersAcademy";
import { fetchExecomOfficers } from "@/backend/controllers/officerController";
import { OfficerModel } from "@/backend/models/officerModel";

export const revalidate = 300;

export default async function Home() {
  let execomOfficers: OfficerModel[] = [];

  try {
    execomOfficers = await fetchExecomOfficers();
  } catch (error) {
    console.error("Error loading EXECOM officers:", error);
  }

  return (
    <div className="w-full h-fit flex flex-col gap-14 sm:gap-20 md:gap-32 items-center pt-4 md:pt-10 pb-16 md:pb-32">
      <HeroSection />
      <PresidentialMessage />
      <MeetTheAdministration officers={execomOfficers} />
      <BranchesOfGovernment />
      <TechnologianLeadersAcademy />
      <ReadConstitution />
      <TechnologianConcerns />
    </div>
  );
}
