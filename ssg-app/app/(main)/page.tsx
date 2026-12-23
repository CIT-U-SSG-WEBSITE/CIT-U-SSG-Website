import BranchesOfGovernment from "@/components/Home/BranchesOfGovernment";
import MeetTheAdministration from "@/components/Home/MeetTheAdministration";
import PresidentialMessage from "@/components/Home/PresidentialMessage";
import ReadConstitution from "@/components/Home/ReadConstitution";
import HeroSection from "@/components/Home/HeroSection";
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
    <div className="w-full h-fit flex flex-col gap-24 md:gap-36 items-center md:pt-10 pb-24 md:pb-36 max-md:pt-4">
      <HeroSection />
      <PresidentialMessage />
      <MeetTheAdministration officers={execomOfficers} />
      <BranchesOfGovernment />
      <ReadConstitution />
    </div>
  );
}
