import type { Metadata } from "next";

import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectCard } from "@/components/sections/project-card";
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
        eyebrow="Our work"
        title="Case studies in thoughtful engineering"
        description="Selected platforms we have contributed engineering to. Each case study focuses on the technical challenges involved and the engineering work we delivered."
      />

      <Section>
        <Container>
          {publishedProjects.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {publishedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">Case studies are coming soon.</p>
          )}
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Product names and trademarks belong to their respective owners. Case studies describe
            our engineering contributions and are shared with permission.
          </p>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
