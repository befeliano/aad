import { Hero } from "@/components/marketing/Hero";
import { KunyeSection } from "@/components/marketing/KunyeSection";
import { FleetSection } from "@/components/marketing/FleetSection";
import { MissionSection } from "@/components/marketing/MissionSection";
import { AchievementsSection } from "@/components/marketing/AchievementsSection";
import { ProcessSection } from "@/components/marketing/ProcessSection";
import { DepartmentsSection } from "@/components/marketing/DepartmentsSection";
import { AtaturkBand } from "@/components/marketing/AtaturkBand";
import { SponsorCTA } from "@/components/marketing/SponsorCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <KunyeSection />
      <FleetSection />
      <MissionSection />
      <AchievementsSection />
      <ProcessSection />
      <DepartmentsSection />
      <AtaturkBand />
      <SponsorCTA />
    </>
  );
}
