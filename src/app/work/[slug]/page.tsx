import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { ProjectVisual } from "@/components/work/project-visual";
import { getCaseStudy } from "@/lib/content/case-studies";
import { getProject, publishedProjects } from "@/lib/content/projects";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const study = getCaseStudy(project.slug);
  return {
    title: `${project.name} Case Study: ${project.category}`,
    description: study?.headline ?? project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];

  const study = getCaseStudy(project.slug);
  if (study) return <CaseStudyPage project={project} study={study} index={index} next={next} />;

  return (
    <>
      <section className="grain overflow-hidden pt-32 sm:pt-40">
        <Container>
          <div className="flex items-center justify-between gap-6 border-b border-border pb-5">
            <Link href="/work" className="label inline-flex items-center gap-2 hover:text-foreground">
              <ArrowLeft className="size-3.5" /> All work
            </Link>
            <p className="label">(Case study {String(index + 1).padStart(2, "0")})</p>
          </div>

          <h1 className="display mt-10 animate-rise text-[clamp(3.5rem,13vw,12rem)] sm:mt-14">
            {project.name}
            <span className="text-signal">.</span>
          </h1>

          <dl className="mt-12 grid animate-rise gap-8 border-t border-border pt-8 [animation-delay:150ms] sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <dt className="label">Category</dt>
              <dd className="mt-3 text-lg">
                {project.category}
                {project.tag && <span className="mt-2 block text-sm text-muted-foreground">{project.tag}</span>}
              </dd>
            </div>
            <div className="lg:col-span-4">
              <dt className="label">Our scope</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.scope.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-5">
              <dt className="label">Technology</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <Badge key={t} variant="tech">
                    {t}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[15px] font-medium transition-colors hover:border-signal"
            >
              Visit live site <ArrowUpRight className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}

          <ProjectVisual project={project} priority className="mt-12 aspect-[4/3] sm:aspect-[16/9]" />
        </Container>
      </section>

      <Section>
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">
              <span className="text-foreground">(01)</span> Overview
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty sm:text-3xl">{project.overview}</p>
          </div>

          <div className="lg:col-span-4">
            <p className="label">
              <span className="text-foreground">(02)</span> The challenge
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-pretty text-muted-foreground">{project.challenge}</p>
          </div>
        </Container>
      </Section>

      <Section className="theme-ink grain">
        <Container>
          <p className="label">
            <span className="text-foreground">(03)</span> Engineering contributions
          </p>
          <h2 className="display mt-6 max-w-4xl text-4xl sm:text-6xl">
            What we <em className="font-serif font-normal italic">engineered</em>
          </h2>
          <ol className="mt-16 border-t border-foreground/80">
            {project.contributions.map((c, i) => (
              <li key={c.title} className="grid gap-4 border-b border-border py-9 lg:grid-cols-12 lg:gap-8">
                <span className="font-mono text-sm text-muted-foreground lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl lg:col-span-5">{c.title}</h3>
                <p className="leading-relaxed text-muted-foreground lg:col-span-6">{c.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">
              <span className="text-foreground">(04)</span> Engineering highlights
            </p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {project.engineeringHighlights.map((h) => (
              <li key={h} className="flex items-center gap-4 border-b border-border py-5 text-lg">
                <span className="size-2 shrink-0 rounded-[2px] bg-signal" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground lg:col-span-8 lg:col-start-5">
            {project.name} is a product of its respective owner. This case study describes the work we
            contributed and is shared with permission.{" "}
            {project.image ? "Screenshot taken from the live site." : "Visuals are illustrative."}
          </p>
        </Container>
      </Section>

      {next && next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="group block border-t border-border">
          <Container className="flex items-center justify-between gap-6 py-16 sm:py-20">
            <div className="min-w-0">
              <p className="label">Next case study</p>
              <p className="display mt-4 text-4xl break-words transition-colors group-hover:text-accent-text sm:text-8xl">{next.name}</p>
            </div>
            <span className="grid size-16 shrink-0 place-items-center rounded-full border border-foreground/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal sm:size-24">
              <ArrowUpRight className="size-7 sm:size-10" />
            </span>
          </Container>
        </Link>
      )}

      <CtaBand eyebrow="Have a complex platform to build?" />
    </>
  );
}
