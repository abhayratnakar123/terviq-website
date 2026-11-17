import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { ProjectCard } from "@/components/sections/project-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { publishedProjects } from "@/lib/content/projects";

export function SelectedWork() {
  if (publishedProjects.length === 0) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected projects"
            title="Engineering work across complex domains"
            description="A look at platforms we have contributed engineering to, from marketplace bookings and payments to real-time safety systems."
          />
          <Button asChild variant="outline" className="self-start lg:self-auto">
            <Link href="/work">
              View all work <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {publishedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
