import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { getProject, publishedProjects } from "@/lib/content/projects";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} Case Study: ${project.category}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid mask-fade-b absolute inset-0" />
          <div className="absolute -top-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.65_0.19_262/0.22),transparent)] blur-2xl" />
        </div>
        <Container className="relative">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> All work
          </Link>
          <p className="mt-8 font-mono text-xs tracking-[0.18em] text-primary uppercase">Case study · {project.category}</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">{project.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{project.summary}</p>

          <dl className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Our scope</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.scope.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Technology</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <Badge key={t} variant="tech">
                    {t}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{project.overview}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">The challenge</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{project.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Our engineering contributions</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.contributions.map((c) => (
                  <div key={c.title} className="rounded-2xl border border-border bg-card/40 p-6">
                    <h3 className="font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card/50 p-8 lg:sticky lg:top-32">
              <h2 className="text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Engineering highlights
              </h2>
              <ul className="mt-6 space-y-4">
                {project.engineeringHighlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
                {project.name} is a product of its respective owner. This case study describes the
                engineering work we contributed and is shared with permission.
              </p>
            </div>
          </aside>
        </Container>
      </Section>

      {next && next.slug !== project.slug && (
        <Container>
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-center justify-between rounded-3xl border border-border bg-card/40 p-8 transition-colors hover:border-white/20"
          >
            <div>
              <p className="text-sm text-muted-foreground">Next case study</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{next.name}</p>
            </div>
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" />
          </Link>
        </Container>
      )}

      <CtaBand title="Have a complex platform to build?" />
    </>
  );
}
