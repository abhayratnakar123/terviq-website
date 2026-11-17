import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { ProjectFeature } from "@/components/work/project-feature";
import { publishedProjects } from "@/lib/content/projects";

export function SelectedWork() {
  if (publishedProjects.length === 0) return null;

  return (
    <Section className="theme-ink grain">
      <Container>
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-14 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Selected projects"
            title={
              <>
                Work that <em>holds up</em> in production
              </>
            }
          />
          <Button asChild variant="outline" className="self-start lg:self-auto">
            <Link href="/work">
              All case studies <ArrowUpRight />
            </Link>
          </Button>
        </div>

        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {publishedProjects.map((project, i) => (
            <ProjectFeature key={project.slug} project={project} index={i} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
