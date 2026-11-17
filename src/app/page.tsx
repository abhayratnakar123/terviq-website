import { AiSpotlight } from "@/components/sections/ai-spotlight";
import { CapabilityTicker } from "@/components/sections/capability-ticker";
import { ContactSection } from "@/components/sections/contact-section";
import { Hero } from "@/components/sections/hero";
import { IntroStatement } from "@/components/sections/intro-statement";
import { Process } from "@/components/sections/process";
import { SelectedWork } from "@/components/sections/selected-work";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyChoose } from "@/components/sections/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityTicker />
      <IntroStatement />
      <ServicesOverview />
      <SelectedWork />
      <AiSpotlight />
      <WhyChoose />
      <Process />
      <ContactSection />
    </>
  );
}
