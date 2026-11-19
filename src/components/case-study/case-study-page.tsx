import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Container, Section } from "@/components/layout/container";
import { ArchitectureDiagram, FlowDiagram } from "@/components/case-study/diagrams";
import { ProjectVisual } from "@/components/work/project-visual";
import type { CaseStudy, StatusState } from "@/lib/content/case-studies";
import type { Project } from "@/lib/content/projects";
import { services } from "@/lib/content/services";
import { whatsappUrl } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

const statusStyles: Record<StatusState, { label: string; dot: string }> = {
  live: { label: "Live", dot: "bg-success ring-4 ring-success/20" },
  built: { label: "Built", dot: "bg-success" },
  partial: { label: "In progress", dot: "bg-signal" },
  pending: { label: "Not live yet", dot: "border border-foreground/50 bg-transparent" },
  separate: { label: "Outside our scope", dot: "bg-muted-foreground/50" },
};

function SectionLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="label">
      <span className="text-foreground">({String(n).padStart(2, "0")})</span> {children}
    </p>
  );
}

function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "display mt-6 max-w-4xl text-4xl text-balance sm:text-6xl [&_em]:font-serif [&_em]:font-normal [&_em]:italic",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function CaseStudyPage({
  project,
  study,
  index,
  next,
}: {
  project: Project;
  study: CaseStudy;
  index: number;
  next?: Project;
}) {
  const related = study.relatedServices
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s) => s !== undefined);

  return (
    <>
      {/* Hero */}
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
          <p className="mt-8 max-w-3xl animate-rise text-xl leading-relaxed text-pretty text-muted-foreground [animation-delay:100ms] sm:text-2xl">
            {study.headline}
          </p>

          <dl className="mt-12 grid animate-rise gap-8 border-t border-border pt-8 [animation-delay:150ms] sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="label">Industry</dt>
              <dd className="mt-3 text-lg">{study.industry}</dd>
            </div>
            <div>
              <dt className="label">Product</dt>
              <dd className="mt-3 text-lg">{study.productCategory}</dd>
            </div>
            <div>
              <dt className="label">Our role</dt>
              <dd className="mt-3 text-lg">{study.role}</dd>
            </div>
            <div>
              <dt className="label">Status</dt>
              <dd className="mt-3 text-lg">{study.statusLabel}</dd>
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

      {/* At a glance */}
      <section aria-label="Platform at a glance" className="border-b border-border">
        <Container className="py-14 sm:py-20">
          <p className="label">Platform at a glance</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {study.atAGlance.map((f) => (
              <div key={f.label} className="flex flex-col-reverse border-t border-foreground/80 pt-5">
                <dt className="mt-3 text-muted-foreground">{f.label}</dt>
                <dd className="display text-5xl sm:text-7xl">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-muted-foreground">
            Counts taken from the platform&apos;s source code, covering the whole codebase. Not usage or business
            metrics.
          </p>
        </Container>
      </section>

      {/* 01 Overview · 02 Industry */}
      <Section>
        <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n={1}>Project overview</SectionLabel>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty sm:text-3xl">
              {study.overview[0]}
            </p>
            {study.overview.slice(1).map((p) => (
              <p key={p} className="text-xl leading-relaxed text-pretty text-muted-foreground">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 lg:col-span-4">
            <SectionLabel n={2}>Industry &amp; category</SectionLabel>
          </div>
          <div className="lg:col-span-8 lg:mt-10">
            <div className="flex flex-wrap gap-2">
              <Badge>{study.industry}</Badge>
              <Badge>{study.productCategory}</Badge>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground">{study.industryContext}</p>
          </div>
        </Container>
      </Section>

      {/* 03 Problem */}
      <Section className="border-t border-border bg-muted/60">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n={3}>The problem</SectionLabel>
            <SectionTitle className="sm:text-5xl">{study.problem.lead}</SectionTitle>
          </div>
          <ul className="border-t border-foreground lg:col-span-6 lg:col-start-7 lg:self-end">
            {study.problem.points.map((p) => (
              <li key={p} className="flex gap-4 border-b border-border py-5 text-lg leading-relaxed">
                <span className="mt-3 size-1.5 shrink-0 rounded-[2px] bg-signal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 04 Solution */}
      <Section>
        <Container>
          <SectionLabel n={4}>Product solution</SectionLabel>
          <SectionTitle className="sm:text-5xl">{study.solution.lead}</SectionTitle>
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {study.solution.audiences.map((a, i) => (
              <div key={a.name} className="border-t border-foreground/80 pt-6">
                <span className="font-serif text-4xl italic text-accent-text">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">For {a.name.toLowerCase()}</h3>
                <ul className="mt-5 space-y-3">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-foreground/60" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 05 Key functionality */}
      <Section className="theme-ink grain">
        <Container>
          <SectionLabel n={5}>Key functionality</SectionLabel>
          <SectionTitle>
            What the platform <em>does</em>
          </SectionTitle>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {study.functionality.map((f, i) => (
              <li key={f.title} className="bg-background p-6 sm:p-7">
                <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{f.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 06 Engineering challenges */}
      <Section>
        <Container>
          <SectionLabel n={6}>Engineering challenges</SectionLabel>
          <SectionTitle>
            Hard problems, <em>solved properly</em>
          </SectionTitle>
          <ol className="mt-16 border-t border-foreground/80">
            {study.challenges.map((c, i) => (
              <li key={c.title} className="grid gap-6 border-b border-border py-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-balance">{c.title}</h3>
                </div>
                <div className="lg:col-span-4">
                  <p className="label">The challenge</p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.problem}</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="label text-accent-text">How it was solved</p>
                  <p className="mt-3 leading-relaxed">{c.approach}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 07 Technical implementation */}
      <Section className="border-t border-border bg-muted/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel n={7}>Technical implementation</SectionLabel>
              <SectionTitle className="sm:text-5xl">
                How it&apos;s <em>built</em>
              </SectionTitle>
            </div>
            <div className="space-y-6 lg:col-span-8">
              {study.implementation.paragraphs.map((p) => (
                <p key={p} className="text-lg leading-relaxed text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="mt-16">
            <ArchitectureDiagram tiers={study.implementation.architecture} caption={study.implementation.architectureCaption} />
          </div>
        </Container>
      </Section>

      {/* 08 Technology stack */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n={8}>Technology stack</SectionLabel>
          </div>
          <dl className="border-t border-foreground lg:col-span-8">
            {study.stack.map((g) => (
              <div key={g.group} className="grid gap-3 border-b border-border py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-medium">{g.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <Badge key={t} variant="tech">
                      {t}
                    </Badge>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* 09 Contribution */}
      <Section className="theme-ink grain">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel n={9}>Terviq&apos;s contribution</SectionLabel>
              <SectionTitle className="sm:text-5xl">
                What <em>we</em> engineered
              </SectionTitle>
            </div>
            <p className="text-xl leading-relaxed text-pretty lg:col-span-6 lg:col-start-7 lg:self-end">
              {study.contribution.lead}
            </p>
          </div>
          <ul className="mt-16 grid gap-x-10 border-t border-foreground/80 md:grid-cols-2 lg:grid-cols-3">
            {study.contribution.areas.map((a) => (
              <li key={a.title} className="border-b border-border py-7">
                <h3 className="flex items-center gap-3 text-xl font-medium tracking-[-0.02em]">
                  <span className="size-2 shrink-0 rounded-[2px] bg-signal" aria-hidden="true" />
                  {a.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{a.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-xl border border-border p-5 sm:p-6">
            <p className="label">The wider project</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">{study.contribution.teamNote}</p>
          </div>
        </Container>
      </Section>

      {/* 10 Status */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n={10}>Project status</SectionLabel>
            <p className="mt-6 text-lg leading-relaxed text-pretty">{study.status.summary}</p>
          </div>
          <div className="lg:col-span-8">
            <table className="w-full border-t border-foreground text-left">
              <caption className="sr-only">Implementation status by area</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Status</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {study.status.items.map((s) => (
                  <tr key={s.area} className="flex flex-col gap-2 border-b border-border py-5 sm:grid sm:grid-cols-12 sm:gap-6">
                    <th scope="row" className="font-medium sm:col-span-4">
                      {s.area}
                    </th>
                    <td className="sm:col-span-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide uppercase">
                        <span className={cn("size-2 rounded-full", statusStyles[s.state].dot)} aria-hidden="true" />
                        {statusStyles[s.state].label}
                      </span>
                    </td>
                    <td className="text-[15px] leading-relaxed text-muted-foreground sm:col-span-5">{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 11 Visual evidence */}
      <Section className="border-t border-border bg-muted/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionLabel n={11}>Diagrams &amp; visual evidence</SectionLabel>
              <SectionTitle className="sm:text-5xl">{study.workflow.title}</SectionTitle>
            </div>
            <div className="space-y-4 lg:col-span-6 lg:col-start-7 lg:self-end">
              <p className="text-lg leading-relaxed text-pretty">{study.workflow.intro}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {study.screenshots?.length
                  ? `The screenshots below are taken from public pages of the live product. Admin and account screens aren't shown because they contain customer data.`
                  : `Product screenshots aren't shown because the product's screens contain private data.`}{" "}
                The diagrams are drawn from the source code, and the image at the top of the page is an illustration,
                not a screenshot.
              </p>
            </div>
          </div>

          {study.screenshots && study.screenshots.length > 0 && (
            <div className="mt-16 space-y-12">
              {study.screenshots.map((s) => (
                <figure key={s.src}>
                  <div className="overflow-hidden rounded-2xl border border-border bg-[#1a1a18] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                    <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-[#232321] px-4">
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-white/50">
                        {s.url}
                      </span>
                    </div>
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 1360px) 1264px, 100vw"
                      className="h-auto w-full bg-white"
                    />
                  </div>
                  <figcaption className="mt-4 flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="label shrink-0 text-accent-text">Live</span>
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="mt-16">
            <FlowDiagram steps={study.workflow.steps} branches={study.workflow.branches} caption={study.workflow.caption} />
          </div>
        </Container>
      </Section>

      {/* 12 Summary */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel n={12}>Project summary</SectionLabel>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty sm:text-3xl">{study.summary[0]}</p>
            {study.summary.slice(1).map((p) => (
              <p key={p} className="text-xl leading-relaxed text-pretty text-muted-foreground">
                {p}
              </p>
            ))}

            {related.length > 0 && (
              <div className="pt-8">
                <p className="label">Related services</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services#${s.slug}`}
                        className="inline-flex items-center gap-1.5 border-b border-foreground/30 pb-0.5 transition-colors hover:border-signal"
                      >
                        {s.title} <ArrowUpRight className="size-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="pt-6 text-sm text-muted-foreground">
              {project.name} is a product of its respective owner. This case study describes the work we contributed
              and is shared with permission.
            </p>
          </div>
        </Container>
      </Section>

      {/* 13 Let's work together */}
      <section className="theme-ink grain border-t border-border">
        <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label">(13) Let&apos;s work together</p>
            <h2 className="display mt-6 text-4xl text-balance sm:text-6xl">
              Building something this <em className="font-serif font-normal italic">demanding?</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We build marketplaces, payment flows, real-time systems and safety-critical workflows. Tell us about your
              product and we&apos;ll give you an honest view of how we&apos;d approach it.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button asChild size="lg">
              <Link href="/contact">
                Discuss your project <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappUrl(`Hi Terviq, I read the ${project.name} case study and I'd like to discuss a project.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-4.5" /> WhatsApp us
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Button>
          </div>
        </Container>
      </section>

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
    </>
  );
}
