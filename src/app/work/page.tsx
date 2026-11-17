import type { Metadata } from "next";

import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectFeature } from "@/components/work/project-feature";
import { publishedProjects } from "@/lib/content/projects";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Engineering case studies from Terviq Technologies covering backend platforms, marketplace payments, geospatial search and real-time safety systems.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        label="Our work"
        title={
          <>
            Case studies in <em>thoughtful</em> engineering
          </>
        }
        description="Selected platforms we have contributed engineering to. Each case study focuses on the technical challenges involved and the engineering work we delivered."
      />

      <Section className="theme-ink grain">
        <Container>
          {publishedProjects.length > 0 ? (
            <div className="space-y-24 sm:space-y-32">
              {publishedProjects.map((project, i) => (
                <ProjectFeature key={project.slug} project={project} index={i} reverse={i % 2 === 1} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">Case studies are coming soon.</p>
          )}
          <p className="mt-24 border-t border-border pt-8 text-sm text-muted-foreground">
            Product names and trademarks belong to their respective owners. Case studies describe our
            engineering contributions and are shared with permission. Visuals are illustrative.
          </p>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
