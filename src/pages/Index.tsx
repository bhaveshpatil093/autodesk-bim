import HeroSection from "@/components/HeroSection";
import RevitSection from "@/components/RevitSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ImpactMetrics from "@/components/ImpactMetrics";
import TechnologyStack from "@/components/TechnologyStack";
import ProcessFlow from "@/components/ProcessFlow";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { MeetTheTeam } from "@/components/MeetTeam";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <RevitSection />
      <ProblemSection />
      <SolutionSection />
      <ImpactMetrics />
      <TechnologyStack />
      <MeetTheTeam/>
      <ProcessFlow />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
