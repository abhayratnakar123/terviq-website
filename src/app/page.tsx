import { AiSpotlight } from "@/components/sections/ai-spotlight";
import { ContactSection } from "@/components/sections/contact-section";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { SelectedWork } from "@/components/sections/selected-work";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { WhyChoose } from "@/components/sections/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ServicesOverview />
      <WhyChoose />
      <AiSpotlight />
      <SelectedWork />
      <Process className="border-t border-border bg-[oklch(0.16_0.013_265)]" />
      <ContactSection />
    </>
  );
}
